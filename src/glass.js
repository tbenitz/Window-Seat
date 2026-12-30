import * as T from 'three'

/*
 * Window optics
 * A Lagrangian water film is simulated in pane space. The GPU rasterizes its
 * beads into a small normal atlas. The second pass intersects the eye ray
 * with the vehicle in cabin coordinates, and compares against the real depth
 * buffer, so neither the seat nor the frame gets wet as the camera moves.
 */
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n))
const frac = (n) => n - Math.floor(n)
const tau = Math.PI * 2

function film(windshield = false) {
  // Spatial hash for coalescence. Positions wrap at atlas edges only.
  const SIZE = 44,
    MAX = 3100,
    SLIPS = 2600
  const heads = new Int32Array(SIZE * SIZE),
    next = new Int32Array(MAX)
  const beads = [],
    traces = Array.from({ length: SLIPS }, () => ({ life: 0 }))
  let count = 0,
    rainBudget = 0,
    initial = true,
    seed = windshield ? 4529 : 17093,
    merges = 0
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const drop = (x, y, r, vx = 0, vy = 0) => {
    if (count >= MAX) return
    const p = beads[count] || (beads[count] = {})
    count++
    p.x = x
    p.y = y
    p.r = r
    p.vx = vx
    p.vy = vy
    p.noise = rnd() * tau
    p.mobility = 0.78 + rnd() * 0.47
    p.stick = rnd() * 0.11
    p.age = 0
    p.moving = false
    p.bend = rnd() - 0.5
  }
  let cursor = 0
  function trail(x, y, r, angle, len, life) {
    const tr = traces[cursor]
    cursor = (cursor + 1) % SLIPS
    tr.x = x
    tr.y = y
    tr.r = r
    tr.stretch = len / r
    tr.angle = angle
    tr.life = tr.maxLife = life
  }
  function clear() {
    count = rainBudget = cursor = merges = 0
    initial = true
    for (const tr of traces) tr.life = 0
  }
  function step(s, dt, sweep = null) {
    const isPlane = s.kind === 'plane'
    const rain = clamp(s.rain),
      water = rain * s.dropDensity * 2
    const air = (s.speed || 0) * (isPlane ? 1.9 : 1) + (s.wind || 0) * (s.windDir || 0) * 9
    const wind = clamp(air / 23, -1, 5)
    const dry = isPlane && (s.altitude > 1600 || air > 146) ? 8 : 1
    const repel = s.repellency
    const small = (windshield ? 0.93e-3 : 1.22e-3) * (0.43 + s.dropSize * 1.22)
    const threshold = (0.00445 * (0.45 + s.adhesion * 1.15) * (1 - repel * 0.6)) / (1 + 0.095 * wind * wind)
    const target = clamp(((water * 1700) / (1 + 0.18 * Math.abs(wind))) * (1 - 0.54 * repel), 0, MAX - 50)
    // Existing beads evaporate gradually under cover instead of vanishing.
    const dryRate = (0.000047 + 0.000055 * (1 - rain) + 0.000088 * repel) * dry
    const dtm = Math.min(0.055, dt) * (0.07 + 1.86 * s.dropSpeed)
    if (initial) {
      rainBudget = target
      initial = false
    }
    if (count < target) rainBudget += dt * ((target - count) * 0.45 + 144 * water + 15 * Math.abs(wind))
    else rainBudget = Math.min(1, rainBudget + dt * 7 * water)
    const birth = Math.min(Math.floor(rainBudget), MAX - count)
    rainBudget = frac(rainBudget)
    for (let i = 0; i < birth; i++) {
      const r = small * (0.54 + Math.pow(rnd(), 2.9) * 4.1)
      drop(rnd(), rnd(), r)
    }
    for (const tr of traces) if (tr.life > 0) tr.life -= dt * dry
    heads.fill(-1)
    const stickiness = threshold * 0.78
    const sideWind = windshield ? 0.29 * s.wind * s.windDir : wind * (1 + 0.19 * Math.abs(wind))
    const gravity = windshield ? clamp(1 - wind * wind * 1.47, -2, 1) : 1
    let end = count
    for (let i = 0; i < end; i++) {
      const p = beads[i]
      p.age += dt
      p.r -= (dryRate + 0.0003 * clamp(count / Math.max(target, 10) - 1) * (0.22 + rain)) * dt
      if (p.r < 0.00036) {
        p.r = 0
        continue
      }
      p.stick -= dt
      if (p.stick <= 0 && p.r > (p.moving ? stickiness : threshold) * p.mobility) {
        const force = clamp(p.r / 0.004, 0.1, 2.6)
        const slide = 0.084 * force * force * (0.6 + repel)
        p.moving = true
        p.noise += dtm * (6 + 5 * force)
        if (rnd() < dtm * 6) p.bend = (rnd() - 0.5) * 0.85
        const bend = p.bend + Math.sin(p.noise) * 0.085
        const a = 1 - Math.exp(-dtm * 13)
        p.vx += a * (slide * (sideWind + bend) - p.vx)
        p.vy += a * (slide * (gravity - bend * 0.48 * wind) - p.vy)
        if (rnd() < (dtm * 0.96) / (0.28 + force * force)) p.stick = 0.03 + rnd() * 0.45
      } else {
        p.vx *= Math.exp(-dtm * 38)
        p.vy *= Math.exp(-dtm * 38)
        if (p.r < stickiness * p.mobility) p.moving = false
      }
      const dx = clamp(p.vx * dtm, -0.065, 0.065),
        dy = clamp(p.vy * dtm, -0.06, 0.06)
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > 0.00017) {
        if (s.trails > 0)
          trail(
            frac(p.x + dx * 0.5),
            frac(p.y + dy * 0.5),
            p.r * (0.16 + rnd() * 0.24),
            Math.atan2(dy, dx),
            dist * 0.56 + 0.53 * p.r,
            (0.09 + s.trails * 2.2) * (0.45 + rnd()),
          )
        if (rnd() < dist * 11 && p.r > 0.003) drop(p.x, p.y, p.r * (0.12 + rnd() * 0.19))
        p.r = Math.max(0.00042, p.r - dist * 0.009)
        p.x = frac(p.x + dx)
        p.y = frac(p.y + dy)
      }
      // Windshield coordinates are normalized by pane width. The blade
      // removes the water it actually crosses, carrying a few beads ahead
      // until it reaches its return stop, where a narrow ridge forms.
      if (windshield && sweep && sweep.from !== sweep.to) {
        const yy = 0.68 - p.y
        for (let axis = 0.466; axis < 1; axis += 0.476) {
          const xx = axis - p.x,
            rad2 = xx * xx + yy * yy
          if (yy <= 0 || rad2 < 0.003 || rad2 > 0.195) continue
          const theta = Math.atan2(yy, xx)
          if (
            theta < Math.min(sweep.from, sweep.to) - 0.009 ||
            theta > Math.max(sweep.from, sweep.to) + 0.009
          )
            continue
          if (rnd() < 0.66) p.r = 0
          else {
            const angle = sweep.to + Math.sign(sweep.to - sweep.from) * 0.012
            const rad = Math.sqrt(rad2)
            p.x = frac(axis - rad * Math.cos(angle))
            p.y = frac(0.68 - rad * Math.sin(angle))
            p.r *= 0.85
          }
          break
        }
        if (p.r === 0) continue
      }
      const u = Math.floor(p.x * SIZE),
        v = Math.floor(p.y * SIZE)
      if (s.merging > 0) {
        outer: for (let x = -1; x <= 1; x++)
          for (let y = -1; y <= 1; y++) {
            const id = ((u + x + SIZE) % SIZE) + ((v + y + SIZE) % SIZE) * SIZE
            for (let n = heads[id]; n >= 0; n = next[n]) {
              const q = beads[n]
              if (q.r === 0) continue
              let dx = q.x - p.x,
                dy = q.y - p.y
              dx -= Math.round(dx)
              dy -= Math.round(dy)
              const rad = (q.r + p.r) * (0.45 + s.merging * 1.12)
              if (dx * dx + dy * dy < rad * rad) {
                // Radius cubed approximates volume for a constant contact angle.
                const V = q.r * q.r * q.r,
                  sum = V + p.r * p.r * p.r,
                  ratio = V / sum
                p.x = frac(p.x + dx * ratio)
                p.y = frac(p.y + dy * ratio)
                p.vx += (q.vx - p.vx) * ratio
                p.vy += (q.vy - p.vy) * ratio
                p.r = Math.min(0.0115, Math.cbrt(sum))
                p.stick = 0
                q.r = 0
                merges++
                break outer
              }
            }
          }
      }
      next[i] = heads[u + v * SIZE]
      heads[u + v * SIZE] = i
    }
    for (let i = count - 1; i >= 0; i--)
      if (beads[i].r <= 0) {
        const old = beads[i]
        beads[i] = beads[--count]
        beads[count] = old
      }
    s.droplets = (windshield ? s.droplets : 0) + count
    s.mergedDrops = (windshield ? s.mergedDrops : 0) + merges
  }
  // One batch for the changing film, independent of the scene complexity.
  const geo = new T.InstancedBufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  geo.setIndex([0, 1, 2, 2, 3, 0])
  const data = new T.InstancedInterleavedBuffer(new Float32Array((MAX + SLIPS + 1200) * 6), 6)
  data.setUsage(T.DynamicDrawUsage)
  geo.setAttribute('particle', new T.InterleavedBufferAttribute(data, 4, 0))
  geo.setAttribute('turn', new T.InterleavedBufferAttribute(data, 2, 4))
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      attribute vec4 particle;
      attribute vec2 turn;
      varying vec2 q,vDir;
      varying vec3 shape;
      void main(){
        q=position.xy;
        vDir=vec2(cos(turn.x),sin(turn.x));
        mat2 rot=mat2(vDir,vec2(-vDir.y,vDir.x));
        vec2 xy=particle.xy+rot*(q*vec2(particle.w,1.))*particle.z;
        shape=vec3(turn.y,particle.w,particle.z);
        gl_Position=vec4(xy*2.-1.,0.,1.);
      }`,
    fragmentShader: `
      varying vec2 q,vDir;
      varying vec3 shape;
      void main(){
        vec2 p=q;
        float run=smoothstep(1.,2.5,shape.y);
        p.y*=1.+.25*run*(.52-p.x);
        p.x+=.045*sin(p.y*5.+shape.z*1786.);
        float r2=dot(p,p);
        vec2 g=p*vec2(inversesqrt(shape.y),1.);
        vec2 n=mat2(vDir,vec2(-vDir.y,vDir.x))*g;
        float opacity=shape.x*(1.-smoothstep(.62,1.,r2));
        gl_FragColor=vec4(.5+.5*n,min(1.,shape.z*190.),opacity);
      }`,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  const scene = new T.Scene()
  scene.add(mesh)
  let k = 0
  function sprite(x, y, r, stretch, angle, opacity) {
    const a = data.array
    a[k++] = x
    a[k++] = y
    a[k++] = r
    a[k++] = stretch
    a[k++] = angle
    a[k++] = opacity
  }
  function put(x, y, r, stretch, angle, opacity) {
    sprite(x, y, r, stretch, angle, opacity)
    const e = r * stretch
    if (x < e || x > 1 - e) sprite(x < e ? x + 1 : x - 1, y, r, stretch, angle, opacity)
    if (y < e || y > 1 - e) sprite(x, y < e ? y + 1 : y - 1, r, stretch, angle, opacity)
  }
  function draw() {
    k = 0
    for (const tr of traces)
      if (tr.life > 0)
        put(tr.x, tr.y, tr.r, tr.stretch, tr.angle, 0.63 * Math.min(1, (2 * tr.life) / tr.maxLife))
    for (let i = 0; i < count; i++) {
      const p = beads[i],
        v2 = p.vx * p.vx + p.vy * p.vy
      const stretch = 1 + Math.min(4, Math.sqrt(v2) * 2.8)
      const radius = (p.r * 1.13) / Math.pow(stretch, 0.32)
      put(p.x, p.y, radius, stretch + 0.12, Math.atan2(p.vy, p.vx) + p.bend * 0.19, Math.min(1, p.r * 1270))
    }
    geo.instanceCount = k / 6
    data.clearUpdateRanges()
    data.addUpdateRange(0, k)
    data.needsUpdate = true
    return k > 0
  }
  return {
    step,
    scene,
    draw,
    clear,
    dispose() {
      mat.dispose()
      geo.dispose()
    },
  }
}

// Scratches, a little particulate matter and faint circular cleaning marks
// remain fixed to the pane. The particles themselves never use a stock image.
function grime() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = '#000'
  g.fillRect(0, 0, 512, 512)
  let n = 1987
  function rnd() {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
  for (let i = 0; i < 2700; i++) {
    const x = rnd() * 512,
      y = rnd() * 512,
      r = rnd()
    g.fillStyle = 'rgba(255,255,255,' + (0.24 + r * 0.38) + ')'
    g.fillRect(x, y, 0.35 + r * 0.7, 0.35 + r * 0.7)
    if (i < 85) {
      g.strokeStyle = 'rgba(255,255,255,.21)'
      g.lineWidth = 0.38
      g.beginPath()
      g.moveTo(x, y)
      g.lineTo(x + 30 * (rnd() - 0.5), y + 40 * (rnd() - 0.5))
      g.stroke()
    }
    if (i < 50) {
      g.beginPath()
      g.arc(40, 545, 210 + r * 280, 4.8, 6.24)
      g.lineWidth = 0.9
      g.strokeStyle = 'rgba(255,255,255,.033)'
      g.stroke()
    }
  }
  for (const [x, y] of [
    [320, 120],
    [130, 378],
    [245, 404],
  ]) {
    for (let i = 1; i < 10; i++) {
      g.beginPath()
      g.ellipse(x, y, i * 1.11, i * 1.84, 0.6, 0.12, 5.5)
      g.lineWidth = 0.6
      g.strokeStyle = 'rgba(255,255,255,.134)'
      g.stroke()
    }
  }
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping
  return t
}

const optics = `
varying vec2 vUv;
uniform sampler2D sceneMap,depthMap,filmMap,frontMap,probeMap,veilMap,dirtMap;
uniform mat4 inverseView,probeVP;
uniform vec3 eye,cabin;
uniform vec4 daylight,glass,climate,lens,design;
uniform vec4 sweep;
uniform vec4 size;
uniform vec3 clearAt;
uniform float faceProbe,faceWipe,layer;
uniform bool enabled,hasWater,frontWet;
float hash(vec2 p){
  vec3 b=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  b+=dot(b,b.yzx+33.33);
  return fract((b.x+b.y)*b.z);
}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 imageAt(vec2 uv,float lod){return textureLod(sceneMap,uv,lod).rgb;}
vec4 wiper(vec2 pos,float axis) {
  vec2 d=pos-vec2(axis,0.);
  float u=atan(d.y,-d.x);
  float reach=length(d);
  float span=1.65;
  float theta=(u-.026)/span;
  float activeZone=smoothstep(.054,.061,reach)*(1.-smoothstep(.436,.446,reach))
    *smoothstep(-.012,0.,theta)*(1.-smoothstep(1.,1.014,theta));
  float phi=clamp(theta,0.,1.);
  float pass=acos(1.-2.*phi)/6.2831853;
  float age=min(fract(sweep.x-pass),fract(sweep.x+pass));
  float swept=abs(sweep.y)*(sweep.y<0.?step(pass,sweep.x):1.);
  float moisture=mix(1.,.08+.16*phi+.045*sin(722.*reach)+age*.72,activeZone*swept);
  float yaw=sweep.z;
  vec2 arm=vec2(-cos(yaw),sin(yaw));
  float along=dot(d,arm),side=abs(d.x*arm.y-d.y*arm.x);
  float blade=(1.-smoothstep(.004,.0058,side))*smoothstep(-.001,.003,along)*(1.-smoothstep(.435,.438,along));
  float bar=(1.-smoothstep(.006,.009,side))*smoothstep(.001,.004,along)*(1.-smoothstep(.264,.267,along));
  float pivot=1.-smoothstep(.011,.013,reach);
  float mount=(1.-smoothstep(.011,.014,abs(d.x)))*(1.-smoothstep(-.005,.001,d.y));
  blade=max(blade,max(mount,pivot));
  bar=max(bar,(1.-smoothstep(.005,.008,reach)));
  float ridge=(1.-smoothstep(.006,.012,side))*activeZone*swept;
  return vec4(moisture,max(blade,bar),max(bar,blade*(smoothstep(.003,.005,side))),ridge);
}

void main(){
  vec2 uv=vUv;
  vec3 col=imageAt(uv,0.);
  vec3 wide=imageAt(uv,4.55);
  float flash=daylight.z;
  if(enabled){
    // Rays are scaled to one unit of camera-space Z. The first box
    // intersection can be compared directly with reconstructed view depth.
    vec3 ray=(inverseView*vec4((uv*2.-1.)*size.xy,-1.,0.)).xyz;
    vec3 ext=vec3(.5*cabin.x,.5*cabin.y,.5*cabin.z);
    vec3 origin=eye-vec3(0.,ext.y,0.);
    vec3 farWall=(ext-sign(ray)*origin)/max(abs(ray),vec3(.000001));
    float d=min(farWall.x,min(farWall.y,farWall.z));
    vec3 p=eye+ray*d;
    float depth=texture2D(depthMap,uv).r;
    float surface=size.z/(1.-depth*(1.-size.z/size.w));
    float face=farWall.x==d?sign(ray.x):(farWall.z==d?2.*sign(ray.z):3.*sign(ray.y));
    bool side=abs(face)==1., end=abs(face)==2.,front=face==-2.;
    if(surface>d+.105/max(.28,abs(face)==1.?abs(normalize(ray).x):abs(face)==2.?abs(normalize(ray).z):abs(normalize(ray).y)) && d>0. && face!=-3. && abs(face-design.x)>.1){
      vec3 unit=normalize(ray);
      float incidence=side?abs(unit.x):(end?abs(unit.z):abs(unit.y));
      float fresnel=pow(max(0.,1.-incidence),3.);
      vec2 plane=side?vec2(p.z,-p.y):(end?vec2(p.x,-p.y):vec2(p.z,p.x));
      vec2 atlas=plane*design.z+vec2(.23,.61)*face;
      atlas+=.029*sin(plane.xy*2.4+plane.yx*1.8+face);
      // The front pane takes the air flow along its rake.
      bool windscreen=front&&sweep.w>0.;
      vec4 wipe=vec4(1.,0.,0.,0.);
      if(windscreen){
        vec2 pt=vec2(.5+p.x/cabin.x,(p.y-sweep.w)/cabin.x);
        atlas=vec2(pt.x,.68-pt.y);
        vec4 a=wiper(pt,.466),b=wiper(pt,.942);
        wipe=vec4(min(a.x,b.x),max(a.yzw,b.yzw));
      }
      vec2 screenSlope=vec2(0.);
      float masks=0.,glint=0.,fwd=side?face:(end?-sign(face):1.);
      vec2 waterNormal=vec2(0.);
      vec4 water=vec4(0.);
      float dirt=texture2D(dirtMap,plane*.94).r;
      float innerWipe=abs(face-faceWipe)<.1?texture2D(veilMap,vec2(.5)+(plane-clearAt.xy)/clearAt.z).r:0.;
      float mist=climate.x*(1.-innerWipe);
      if(windscreen?frontWet:hasWater){
        water=windscreen?texture2D(frontMap,atlas):texture2D(filmMap,atlas);
        if(side&&design.w>0.){
          vec4 spray=texture2D(filmMap,atlas*2.73+vec2(.427,.151));
          water+=spray*(1.-water.a)*.47;
        }
        // The normal field is stored in tangent space with premultiplied
        // falloff. Transform back to image space for the selected pane.
        vec2 n=water.xy*2.-water.a;
        waterNormal=n*vec2(fwd,-1.);
        float m=water.a;
        masks=clamp(m*1.24,0.,1.)*wipe.x;
        waterNormal/=max(m,.42);
        screenSlope=waterNormal*masks;
      }
      vec2 delta=vec2(size.y/size.x,1.);
      float ripple=.00024*sin(plane.y*27.+plane.x)*glass.x+dirt*.002*climate.y;
      vec2 optical=uv+delta*(ripple+screenSlope*(.017+.071*water.z)*glass.x+wipe.w*.003);
      float soften=max(mist*3.8,lens.w*3.95);
      // Reflected second pane and the cabin use a cached orthogonal-to-glass
      // pinhole view, clipped just inside the frame.
      vec3 reflection=vec3(0.);
      if(face==faceProbe){
        vec4 proj=probeVP*vec4(p,1.);
        vec2 q=proj.xy/proj.w*.5+.5+screenSlope*.015;
        vec2 edge=min(q,1.-q);
        float fade=smoothstep(.0,.046,min(edge.x,edge.y));
        reflection=textureLod(probeMap,q,.65).rgb;
        reflection+=textureLod(probeMap,q+vec2(dot(unit,vec3(.0,.0,1.)),unit.y)*(.008+.013*fresnel)+vec2(.001,-.002),1.15).rgb*layer;
        reflection*=fade;
      }
      float night=1.-daylight.x;
      vec3 seen=imageAt(optical,soften*(1.-masks*.58));
      vec3 scatter=mix(vec3(.023,.032,.036),vec3(.58,.69,.78),daylight.x);
      seen=mix(seen,scatter,clamp(.37*mist,0.,.8));
      seen*=vec3(.97,1.,.99)*(1.-glass.z*.66);
      seen+=climate.y*dirt*(.095+.38*daylight.x);
      float dark=1.-smoothstep(.03,.38,luma(seen));
      float reflectance=min(.78,(.052+.143*night+.068*dark+.39*fresnel)*glass.y*2.);
      col=seen*(1.-reflectance*.44)+reflection*reflectance;
      col+=reflection*(.056*glass.y*climate.z*dark);
      if(masks>.001){
        // A water cap refracts an inverted sliver of the scene. Rim and
        // caustic highlights follow actual sky and local passing lights.
        vec2 n=waterNormal;
        float rr=dot(n,n);
        float rim=smoothstep(.12,.88,rr);
        float skyBand=smoothstep(.33,.89,-n.y+.13*n.x);
        float catchLight=1.-smoothstep(.045,.25,length(n-vec2(-.25,.56)));
        vec3 sampleSky=imageAt(uv+vec2(0.,.15),3.45);
        vec3 underside=imageAt(uv-delta*n*(.038+.062*water.z),1.2);
        vec3 bright=max(sampleSky,wide);
        col=mix(col,underside,.26*(1.-rim));
        vec3 dayColor=vec3(.74,.82,.94)*daylight.x;
        vec3 glimmer=bright*.55+dayColor*.47+vec3(.032,.031,.032)+vec3(.51,.57,.69)*flash;
        float sparkle=skyBand*.71+catchLight*1.32;
        vec3 bead=col*(1.-rim*.74-.15)+sparkle*glimmer;
        bead+=vec3(.16,.078,.022)*climate.z*catchLight*glass.y;
        bead+=reflection*.19*rim*glass.y;
        col=mix(col,bead,masks*(.87+.13*water.z));
      }
      col=mix(col,vec3(.005,.006,.007)+vec3(.028,.03,.032)*wipe.z*daylight.x,wipe.y);
    }else if(design.w>0.&&surface<2.6){
      // Contact darkening on trim and seats using the existing scene depth.
      vec2 px=1./vec2(textureSize(depthMap,0));
      float shade=0.;
      for(int j=0;j<4;j++){
        vec2 axis=j==0?vec2(1.,.32):j==1?vec2(-.32,1.):j==2?vec2(-1.,-.32):vec2(.32,-1.);
        vec2 off=axis*px*clamp(4.2/surface,2.,12.);
        float deltaZ=surface-size.z/(1.-texture2D(depthMap,uv+off).r*(1.-size.z/size.w));
        shade+=smoothstep(.004,.024,deltaZ)*(1.-smoothstep(.05,.17,deltaZ));
      }
      col*=1.-.092*shade;
    }
  }
  // Wide glare and compact highlights use the scene mip chain. No previous
  // scene colour is accumulated, avoiding smearing during fast travel.
  vec3 blur=imageAt(uv,2.35);
  col+=max(vec3(0.),wide-.23)*lens.y*.23+max(vec3(0.),blur-.45)*lens.z*.31;
  col*=lens.x;
  col=mix(vec3(luma(col)),col,1.057);
  vec2 r=uv-.5;
  col*=1.028-.38*dot(r,r);
  col=max(vec3(0.),col);
  col=mix(col,1.-.25*exp(-(col-.75)*4.),step(.75,col));
  col+=(hash(gl_FragCoord.xy)-.5)*.0023;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}
`
export function createGlass(renderer) {
  const water = film(),
    windshield = film(true),
    buf = new T.Vector2(),
    clear = new T.Color()
  const arc = { from: 0.026, to: 0.026 }
  const qualityColor = renderer.extensions.has('EXT_color_buffer_float')
  const target = new T.WebGLRenderTarget(1, 1, {
    colorSpace: T.SRGBColorSpace,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  })
  const normals = new T.WebGLRenderTarget(1024, 1024, {
    depthBuffer: false,
    wrapS: T.RepeatWrapping,
    wrapT: T.RepeatWrapping,
  })
  const frontal = normals.clone()
  const probe = new T.WebGLRenderTarget(352, 224, {
    colorSpace: T.SRGBColorSpace,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const dirt = grime(),
    N = 384,
    ink = new Uint8Array(N * N)
  const veil = new T.DataTexture(ink, N, N, T.RedFormat)
  veil.magFilter = veil.minFilter = T.LinearFilter
  veil.needsUpdate = true
  const screen = new T.Scene(),
    quad = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const glassCam = new T.PerspectiveCamera(110, 1.58, 0.5, 50)
  const fill = new T.HemisphereLight(0xfff0df, 0x927666, 1.36)
  const props = {
    sceneMap: target.texture,
    depthMap: target.depthTexture,
    probeMap: probe.texture,
    filmMap: normals.texture,
    frontMap: frontal.texture,
    dirtMap: dirt,
    veilMap: veil,
    inverseView: new T.Matrix4(),
    probeVP: new T.Matrix4(),
    eye: new T.Vector3(),
    cabin: new T.Vector3(),
    clearAt: new T.Vector3(0, 0, 3),
    daylight: new T.Vector4(),
    glass: new T.Vector4(),
    climate: new T.Vector4(),
    lens: new T.Vector4(),
    design: new T.Vector4(),
    sweep: new T.Vector4(),
    size: new T.Vector4(),
    faceProbe: 0,
    faceWipe: 0,
    layer: 0,
    enabled: false,
    hasWater: false,
    frontWet: false,
  }
  const uniforms = {}
  for (const [key, value] of Object.entries(props)) uniforms[key] = { value }
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: optics,
    depthTest: false,
    depthWrite: false,
  })
  const pass = new T.Mesh(new T.PlaneGeometry(2, 2), material)
  pass.frustumCulled = false
  screen.add(pass)
  let cabin = null,
    group = null,
    elapsed = 0,
    lastWipe = -1,
    fadeTimer = 0
  let lastX = 0,
    lastY = 0,
    nextProbe = 0,
    probeFace = 0
  let phase = 0,
    sweepWeight = 0,
    delay = 0,
    prevQuality = -1,
    lastLayer = -1,
    firstPass = true
  const local = new T.Matrix4(),
    mirrored = new T.Vector3(),
    look = new T.Vector3()
  const dir = new T.Vector3(),
    hit = new T.Vector3(),
    prevEye = new T.Vector3()
  function setCabin(parent, model) {
    group = parent
    cabin = model
    props.cabin.set(model.width, model.height, model.length)
    nextProbe = 0
    probeFace = 0
    phase = sweepWeight = delay = 0
    firstPass = true
    water.clear()
    windshield.clear()
    clearDrawing()
    arc.from = arc.to = 0.026
  }
  function clearDrawing() {
    ink.fill(0)
    veil.needsUpdate = true
    lastWipe = -1
    uniforms.faceWipe.value = 0
  }
  function raycast(x, y) {
    const eye = props.eye,
      ext = props.cabin
    dir.set((2 * x - 1) * props.size.x, (1 - 2 * y) * props.size.y, -1).transformDirection(props.inverseView)
    const tx = (Math.sign(dir.x) * ext.x * 0.5 - eye.x) / (dir.x || 1e-9)
    const ty = ((dir.y > 0 ? ext.y : 0) - eye.y) / (dir.y || 1e-9)
    const tz = (Math.sign(dir.z) * ext.z * 0.5 - eye.z) / (dir.z || 1e-9)
    const u = dir.x === 0 ? 1e6 : tx,
      v = dir.y === 0 ? 1e6 : ty,
      w = dir.z === 0 ? 1e6 : tz
    const t = Math.min(u, v, w)
    hit.copy(eye).addScaledVector(dir, t)
    return t === u ? Math.sign(dir.x) : t === w ? 2 * Math.sign(dir.z) : 3 * Math.sign(dir.y)
  }
  function wipe(x, y) {
    if (!cabin || !uniforms.enabled.value) return
    const face = raycast(x, y),
      wall = Math.abs(face)
    const u = wall === 2 ? hit.x : hit.z,
      v = wall === 3 ? hit.x : -hit.y
    const center = props.clearAt
    if (face !== uniforms.faceWipe.value || Math.abs(center.x - u) > 1.42 || Math.abs(center.y - v) > 1.42) {
      clearDrawing()
      center.set(u, v, 3)
      uniforms.faceWipe.value = face
    }
    const i = ((u - center.x) / center.z + 0.5) * N,
      j = ((v - center.y) / center.z + 0.5) * N
    if (lastWipe < 0 || elapsed - lastWipe > 0.18) {
      lastX = i
      lastY = j
    }
    const length = Math.max(1, Math.ceil(Math.hypot(i - lastX, j - lastY) / 2.3))
    for (let q = 1; q <= length; q++) {
      const a = lastX + ((i - lastX) * q) / length,
        b = lastY + ((j - lastY) * q) / length
      for (let yy = Math.floor(b) - 7; yy <= b + 7; yy++)
        for (let xx = Math.floor(a) - 7; xx <= a + 7; xx++) {
          const dist = (yy - b) ** 2 + (xx - a) ** 2
          const k = xx + N * yy
          ink[k] = Math.max(ink[k], 255 * clamp((44 - dist) * 0.044))
        }
    }
    lastX = i
    lastY = j
    lastWipe = elapsed
    veil.needsUpdate = true
  }
  function probeCabin(s, quality) {
    const side = raycast(0.5, 0.5),
      eye = props.eye
    if (side === -3 || s.reflection <= 0) {
      uniforms.faceProbe.value = 0
      return
    }
    // Only update on an actual head shift, pane change, or slowly changing
    // cabin state. A camera rotation alone leaves local projection unchanged.
    const moved = prevEye.distanceToSquared(eye) > 0.0014
    uniforms.faceProbe.value = side
    if (probeFace === side && !moved && nextProbe > elapsed && Math.abs(s.light - lastLayer) < 0.04) return
    nextProbe = elapsed + [2.4, 1.3, 0.75, 0.48][quality]
    lastLayer = s.light
    probeFace = side
    prevEye.copy(eye)
    mirrored.copy(eye)
    const w = props.cabin,
      axis = Math.abs(side)
    if (axis === 1) mirrored.x = side * w.x - eye.x
    if (axis === 2) mirrored.z = Math.sign(side) * w.z - eye.z
    if (axis === 3) mirrored.y = 2 * w.y - eye.y
    glassCam.near = Math.max(0.035, 0.5 * mirrored.distanceTo(eye) + 0.052)
    glassCam.far = 3 * w.z + 12
    glassCam.updateProjectionMatrix()
    glassCam.position.copy(mirrored).applyMatrix4(group.matrixWorld)
    glassCam.up.set(0, axis === 3 ? 0 : 1, axis === 3 ? 1 : 0).transformDirection(group.matrixWorld)
    glassCam.lookAt(look.copy(eye).applyMatrix4(group.matrixWorld))
    glassCam.updateMatrixWorld()
    props.probeVP
      .copy(glassCam.projectionMatrix)
      .multiply(glassCam.matrixWorldInverse)
      .multiply(group.matrixWorld)
    fill.intensity = 0.19 + s.light * 1.25 + s.day * 0.24
    renderer.setRenderTarget(probe)
    renderer.setClearColor(0x000000, 1)
    group.add(fill)
    try {
      renderer.render(group, glassCam)
    } finally {
      group.remove(fill)
    }
  }
  function wipers(s, dt) {
    const equipped = s.kind === 'car' || s.kind === 'bus'
    if (!equipped) {
      props.sweep.set(0, 0, 0, 0)
      return
    }
    const enabled = s.wipers === 'auto' ? s.rain > 0.055 : s.wipers !== 'off'
    const rate =
      s.wipers === 'fast'
        ? 1.34
        : s.wipers === 'slow'
          ? 0.63
          : s.wipers === 'intermittent'
            ? 0.9
            : 0.59 + 0.64 * s.rain
    delay -= dt
    if ((enabled && delay <= 0) || phase > 0) {
      const prev = phase
      phase += dt * rate
      if (phase >= 0.5) firstPass = false
      if (phase >= 1 || (prev < 0.5 && phase >= 0.5)) s.wiperPass = (s.wiperPass || 0) + 1
      if (phase >= 1) {
        phase = 0
        delay =
          s.wipers === 'intermittent' ? 2.25 : s.wipers === 'auto' ? Math.max(0, 1.85 - s.rain * 5) : 0.04
      }
      sweepWeight = Math.min(1, sweepWeight + dt * 5)
    } else sweepWeight = Math.max(0, sweepWeight - dt * (0.25 + 1.38 * s.rain))
    if (!sweepWeight) firstPass = true
    const base = s.kind === 'bus' ? (s.seat === 'lower' ? 0.705 : cabin.height - 1.445) : cabin.height * 0.49
    arc.from = arc.to
    arc.to = 0.026 + 0.825 * (1 - Math.cos(phase * tau))
    props.sweep.set(phase, firstPass ? -sweepWeight : sweepWeight, arc.to, Math.max(0.25, base))
  }
  function render(scene, camera, s, dt) {
    dt = Math.min(0.13, Math.max(0, dt || 0))
    elapsed += dt
    renderer.getDrawingBufferSize(buf)
    const output = renderer.getRenderTarget(),
      quality = clamp(s.quality | 0, 0, 3)
    const hdr = quality >= 2 && qualityColor
    if (quality !== prevQuality) {
      const scale = [704, 1024, 1536, 2048][quality]
      normals.setSize(scale, scale)
      frontal.setSize(scale, scale)
      probe.setSize([208, 352, 464, 624][quality], [132, 224, 294, 396][quality])
      const samples = quality === 3 ? 4 : quality === 2 ? 2 : 0
      if (samples !== target.samples) {
        target.dispose()
        target.samples = samples
        target.texture.type = hdr ? T.HalfFloatType : T.UnsignedByteType
        target.texture.colorSpace = hdr ? T.LinearSRGBColorSpace : T.SRGBColorSpace
      }
      prevQuality = quality
      nextProbe = 0
    }
    const w = buf.x,
      h = buf.y
    target.setSize(w, h)
    renderer.getClearColor(clear)
    const clearAlpha = renderer.getClearAlpha()
    const active = (uniforms.enabled.value = !!(cabin && (s.camera === 'seat' || s.camera === 'window')))
    wipers(s, dt)
    const cpuStart = performance.now(),
      callsStart = renderer.info.render.calls
    water.step(s, dt)
    const present = (uniforms.hasWater.value = active && water.draw())
    const equipped = s.kind === 'car' || s.kind === 'bus'
    if (equipped) windshield.step(s, dt, arc)
    const frontWet = (uniforms.frontWet.value = active && equipped && windshield.draw())
    const cpuCost = performance.now() - cpuStart
    s.waterMS = s.waterMS == null ? cpuCost : s.waterMS * 0.94 + cpuCost * 0.06
    if (active) {
      group.updateWorldMatrix(true, false)
      camera.updateWorldMatrix(true, false)
      local.copy(group.matrixWorld).invert()
      props.inverseView.multiplyMatrices(local, camera.matrixWorld)
      props.eye.setFromMatrixPosition(props.inverseView)
      props.size.set(
        1 / camera.projectionMatrix.elements[0],
        1 / camera.projectionMatrix.elements[5],
        camera.near,
        camera.far,
      )
      probeCabin(s, quality)
      if (present) {
        renderer.setRenderTarget(normals)
        renderer.setClearColor(0x000000, 0)
        renderer.render(water.scene, quad)
      }
      if (frontWet) {
        renderer.setRenderTarget(frontal)
        renderer.setClearColor(0x000000, 0)
        renderer.render(windshield.scene, quad)
      }
      fadeTimer += dt
      if (lastWipe >= 0 && fadeTimer > 0.28) {
        const loss = fadeTimer * (4 + 9 * s.condensation)
        let alive = false
        for (let i = 0; i < ink.length; i++)
          if (ink[i] > 0) {
            ink[i] = Math.max(0, ink[i] - loss)
            alive = true
          }
        if (!alive) lastWipe = -1
        fadeTimer = 0
        veil.needsUpdate = true
      }
    }
    const day = s.day * (1 - s.tunnel)
    const car = s.kind === 'car',
      plane = s.kind === 'plane'
    const tint = clamp(s.tint + (car && s.model === 6 ? 0.17 : s.kind === 'bus' ? 0.035 : 0))
    const humid = s.condensation * clamp((31 - s.temperature) / 10 + 0.18, 0, 1.55) * (1 - s.vent)
    props.daylight.set(day, s.rain, s.flash, elapsed)
    props.glass.set(s.refraction * 1.92, s.reflection, tint, s.light)
    props.climate.set(humid, s.dirt, s.light, s.snow)
    props.design.set(
      s.open ? (s.seat === 'left' ? -1 : 1) : 0,
      s.rain,
      plane ? 1.39 : car ? 0.92 : 0.655,
      quality,
    )
    props.lens.set(s.exposure, s.glare, s.bloom, s.focus)
    uniforms.layer.value = plane ? 0.32 : car ? 0.17 : 0.093
    renderer.setClearColor(clear, clearAlpha)
    s.glassCalls = 1 + Math.max(0, renderer.info.render.calls - callsStart)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(output)
    renderer.render(screen, quad)
  }
  return {
    setCabin,
    render,
    wipe,
    dispose() {
      pass.geometry.dispose()
      material.dispose()
      water.dispose()
      windshield.dispose()
      dirt.dispose()
      frontal.dispose()
      veil.dispose()
      target.dispose()
      normals.dispose()
      probe.dispose()
      fill.dispose()
    },
  }
}
