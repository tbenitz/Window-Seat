import * as T from 'three'
import { clamp, lerp, smooth, mod, weatherKeys } from './catalog.js'
const vs = `
varying vec3 dir;
void main(){
 dir = position;
 vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.);
 gl_Position=p.xyww;
}`
const fs = `
uniform sampler2D seed;
uniform vec3 sun,haze;
uniform float time,day,cover,flash,alt,base,dist,air,moon,solar,quality,north;
varying vec3 dir;
float n(vec2 p){return texture2D(seed,p/256.).r;}
float fb(vec2 p){
 mat2 m=mat2(1.6,-1.2,1.2,1.6);
 float f=n(p)*.47;p=m*p;f+=n(p)*.255;p=m*p;f+=n(p)*.143;p=m*p;f+=n(p)*.082;p=m*p;f+=n(p)*.05;
 return f;
}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
 vec3 v=normalize(dir);
 float s=max(dot(sun,v),0.),m=max(dot(-sun,v),0.),h=max(.0,v.y),dusk=exp(-abs(sun.y)*5.);
 vec3 zen=mix(vec3(.003,.009,.027),vec3(.037,.162,.368),day);
 zen=mix(zen,vec3(.042,.083,.145),dusk*.7);
 vec3 c=mix(haze,zen,smoothstep(-.02,1.,pow(h,.48)));
 c+=vec3(.77,.33,.098)*dusk*pow(s,6.)*.82;
 c+=mix(vec3(1.,.57,.25),vec3(.9,.93,.98),smoothstep(.15,.6,sun.y))*(pow(s,105.)*.58+pow(s,12.)*.23+smoothstep(.99992,.99998,s)*4.)*solar*day;
 c+=(pow(m,140.)*.15+smoothstep(.99984,.9999,m)*.97)*vec3(.8,.92,1.)*moon*(1.-day);
 vec2 star=v.xz/(.4+h)*540.;
 c+=vec3(.78,.86,1.)*step(.997,hash(floor(star)))*smoothstep(.33,.0,length(fract(star)-.5))*(1.-day)*smoothstep(0.,.23,h);
 if(north>.0 && h>.02)c+=vec3(.025,.26,.17)*north*(1.-day)*smoothstep(.25,.64,n(vec2(v.x*8.+time*.02,9.)))*exp(-abs(h-.29-.12*sin(v.x*8.+time*.04))*10.);
 vec2 wind=vec2(time*.036, -dist*.006+time*.012);
 float side=sign(base+450.-alt);
 float u=v.y*side;
 if(u>-.06){
   vec2 p=v.xz*(abs(base+450.-alt)*.004+.66)/(.085+max(.0,u))+wind;
   float billow=fb(p*.42);
   float high=fb(p*1.93+billow*3.);
   float field=.69*billow+.31*high;
   float edge=.81-.53*cover;
   float a=smoothstep(edge-.077,edge+.128,field)*smoothstep(-.06,.08,u);
   float g=fb(p*.42+sun.xz*.6+vec2(.07));
   float trans=clamp((g-billow)*1.8+.69-(field-edge)*1.73,0.,1.);
   vec3 shade=mix(vec3(.009,.015,.033),vec3(.099,.164,.235),day)*(1.-.52*cover);
   vec3 lit=mix(vec3(.095,.13,.215),mix(vec3(.86,.885,.92),vec3(1.,.6,.334),dusk*.88),day);
   if(side<0.){shade=mix(shade,lit,.38);trans=clamp((field-.32)*2.+(billow-g)*1.3,0.,1.);}
   vec3 cloud=mix(shade,lit,trans*(1.-cover*.36));
   cloud+=vec3(1.,.57,.24)*pow(s,14.)*trans*.86*day;
   cloud+=vec3(.53,.62,1.)*flash*(high*.88+.28);
   cloud=mix(haze,cloud,smoothstep(-.07,.25,u));
   c=mix(c,cloud,a*.96);
 }
 c=mix(haze,c,smoothstep(-.09,.03,v.y)*(.98-air*.22));
 gl_FragColor=vec4(c+flash*vec3(.17,.23,.34),1.);
 #include <colorspace_fragment>
}`
const cloudVS = `
uniform float alt,base,time,dist,cover;
uniform sampler2D seed;
varying vec2 xy; varying vec3 wp; varying float billow;
float n(vec2 p){return texture2D(seed,p/256.).r;}
void main(){
 xy=position.xz;
 vec2 p=(xy+vec2(4.*time,-dist))*.00046;
 float a=n(p)*.5+n(p*2.1)*.32+n(p*4.28)*.13+n(p*8.74)*.05;
 billow=smoothstep(.16,.83,a);
 float height=base+max(0.,alt-base)*(mix(.43,.864,cover)+.129*(billow-.5));
 height=min(alt-165.,height);
 wp=vec3(xy.x,height,xy.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`
const cloudFS =
  fs
    .slice(0, fs.indexOf('void main()'))
    .replace('varying vec3 dir;', 'varying vec2 xy;varying vec3 wp;varying float billow;') +
  `void main(){
 vec2 p=(xy+vec2(4.*time,-dist))*.00046;
 float a=fb(p*3.13+billow),b=fb(p*11.3+a);
 float t=.58*billow+.29*a+.13*b;
 float alpha=smoothstep(.8-cover*.84,.965-cover*.82,t);
 float rim=a-fb(p*3.13+billow+sun.xz*.71);
 vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
 float light=dot(normal,sun)*.08+.61+1.06*rim+.53*(a-.46)+.44*(b-.51)+.36*(t-.52);
 float gold=exp(-abs(sun.y)*3.);
 vec3 lit=mix(vec3(1.,.986,.933),vec3(1.,.64,.33),gold*.89);
 vec3 shadow=mix(vec3(.15,.26,.415),vec3(.24,.17,.235),gold);
 vec3 c=mix(shadow,lit,clamp(light,.0,1.))*(.077+.938*day);
 c+=vec3(.32,.45,1.)*flash*(b+.32);
 c=mix(c,haze,smoothstep(4500.,28500.,length(xy))*.83);
 gl_FragColor=vec4(c,alpha*(1.-smoothstep(15000.,28100.,length(xy)))*smoothstep(base+150.,base+900.,alt));
 #include <colorspace_fragment>
}`
const V = T.Vector3,
  C = T.Color
export function sky(scene, s, sound) {
  const data = new Uint8Array(256 * 256)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 256
  const tex = new T.DataTexture(data, 256, 256, T.RedFormat)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  let sun = new T.DirectionalLight(),
    hemi = new T.HemisphereLight(0xe1edff, 0x918377),
    stormLight = new T.DirectionalLight(0xc8d7ff, 0)
  scene.add(hemi, sun, stormLight)
  scene.fog = new T.FogExp2(0xa5b2bc, 0.0005)
  const u = {}
  for (const key of 'sun haze time day cover flash alt base dist air moon solar quality north seed'.split(' '))
    u[key] = { value: 0 }
  u.seed.value = tex
  u.sun.value = new V()
  u.haze.value = scene.fog.color
  const skyMesh = new T.Mesh(
    new T.SphereGeometry(300, 32, 16),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: vs,
      fragmentShader: fs,
      side: T.BackSide,
      depthWrite: false,
    }),
  )
  skyMesh.frustumCulled = false
  skyMesh.renderOrder = -20
  scene.add(skyMesh)
  const layer = new T.Mesh(
    new T.PlaneGeometry(59000, 59000, 180, 180).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: cloudVS,
      fragmentShader: cloudFS,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  layer.renderOrder = -6
  scene.add(layer)
  let bolt = new T.Group()
  scene.add(bolt)
  const core = new T.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    fog: false,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
  })
  const glow = core.clone()
  glow.color.set(0x889aff)
  let age = 1000,
    next = 8,
    energy = 0
  function strike(force = false) {
    if (!s.lightning && !force) return
    for (const child of bolt.children) child.geometry.dispose()
    bolt.clear()
    const r =
        s.altitude > 3500
          ? 5500
          : force
            ? 900
            : lerp(Math.min(s.near, s.far), Math.max(s.near, s.far), Math.random()) * 1000,
      angle = s.yaw + (s.altitude > 3500 && force ? 0.115 : (Math.random() - 0.5) * (force ? 0.46 : 2.3))
    let x = r * Math.cos(angle),
      z = -r * Math.sin(angle),
      y = s.altitude > 3500 ? s.altitude - 560 : s.cloudBase * 1.07
    let high = s.altitude > 3500
    const vertex = [],
      aura = []
    const ribbon = (from, to, w, out) => {
      const d = new V(Math.sin(angle) * w, 0, Math.cos(angle) * w),
        a = from.clone().sub(d),
        b = from.clone().add(d),
        c = to.clone().add(d),
        e = to.clone().sub(d)
      for (let p of [a, b, c, a, c, e]) out.push(p.x, p.y, p.z)
    }
    function fork(from, to, width, level) {
      let n = level ? 13 : 48,
        last = from
      for (let i = 1; i <= n; i++) {
        let v = from.clone().lerp(to, i / n),
          f = from.distanceTo(to) / n
        v.x += (Math.random() - 0.5) * 1.68 * f
        v.z += (Math.random() - 0.5) * 1.68 * f
        v.y += (Math.random() - 0.5) * f * 0.9
        ribbon(last, v, width, vertex)
        ribbon(last, v, width * 4.8, aura)
        if (level < 2 && Math.random() < s.branches * (level ? 0.12 : 0.29)) {
          fork(
            v,
            v.clone().add(new V((Math.random() - 0.5) * f * 16, -f * 7, (Math.random() - 0.5) * f * 16)),
            width * 0.48,
            level + 1,
          )
        }
        last = v
      }
    }
    if (!s.sheet)
      fork(
        new V(x, y, z),
        new V(x - r * 0.16, high ? s.altitude - 2750 : 45, z + r * 0.19),
        Math.max(1.3, r * 0.0014),
        0,
      )
    for (const [arr, mat] of [
      [vertex, core],
      [aura, glow],
    ])
      if (arr.length) {
        let g = new T.BufferGeometry()
        g.setAttribute('position', new T.Float32BufferAttribute(arr, 3))
        bolt.add(new T.Mesh(g, mat))
      }
    stormLight.position.set(x, r * 0.53, z)
    age = 0
    energy = s.brightness * (s.relax || s.reduced ? 0.13 : 1) * clamp(1.53 - r / 4200, 0.45, 1.2)
    next = s.t + ((0.5 + Math.random()) * 13) / Math.max(0.075, s.frequency * 2 * s.storm)
    const range = Math.hypot(r, Math.max(0, s.altitude - y))
    if (range < 6500 && !high) sound.thunder(range, s.delay ? range / 343 : 0, Math.sin(s.yaw - angle))
  }
  // Particles live outside a dry rectangular space around the cabin.
  const count = 4800,
    buf = new Float32Array(count * 6),
    attr = new T.BufferAttribute(buf, 3),
    geom = new T.BufferGeometry()
  for (let i = 0; i < count; i++) {
    const off = i * 6
    buf[off] = Math.random() * 60 - 30
    buf[off + 1] = Math.random() * 26 - 6
    buf[off + 2] = Math.random() * 64 - 32
  }
  geom.setAttribute('position', attr)
  const rain = new T.LineSegments(
    geom,
    new T.LineBasicMaterial({ color: 0xc8e1f6, opacity: 0.17, transparent: true, depthWrite: false }),
  )
  rain.frustumCulled = false
  scene.add(rain)
  const sg = new T.BufferGeometry()
  sg.setAttribute('position', attr)
  const flakes = new T.Points(
    sg,
    new T.PointsMaterial({ color: 0xf7fcff, size: 0.053, transparent: true, depthWrite: false }),
  )
  flakes.frustumCulled = false
  scene.add(flakes)
  const baseColor = new C(),
    sunTint = new C(),
    haze = new C()
  function update(s, dt, camera) {
    const blend = 1 - Math.exp(-dt * 0.4),
      e = s.evolve
        ? 0.88 + 0.22 * Math.sin(s.distance * 0.00091 + s.t * 0.018) + 0.09 * Math.sin(s.t * 0.034)
        : 1
    let above = smooth((s.altitude - s.cloudBase) / 1000),
      through = Math.max(0, 1 - Math.abs(s.altitude - s.cloudBase - 220) / 660)
    for (const [key, target] of [
      ['clouds', s.cloudCover],
      ['fog', s.fogLevel],
      ['wind', s.windSpeed],
      ['snow', s.snowfall],
      ['rain', s.rainfall],
    ]) {
      let goal = clamp(target * (key === 'clouds' ? 0.6 + 0.4 * e : e))
      if (key === 'rain' || key === 'snow') goal *= (1 - s.tunnel) * (1 - above)
      s[key] = lerp(
        s[key],
        goal,
        (key === 'rain' && s.tunnel > 0.3) || (above > 0.93 && ['rain', 'snow'].includes(key)) ? 1 : blend,
      )
    }
    s.wet = lerp(
      s.wet,
      s.wetness * Math.min(1, s.rainfall * 2.85 + (s.weather === 'After the storm' ? 0.64 : 0)),
      1 - Math.exp(-dt * 0.13),
    )
    if (s.t > next && s.storm > 0.06 && s.lightning && s.tunnel < 0.1) strike()
    age += dt
    s.flash =
      s.lightning || age < 0.6
        ? energy *
          (Math.exp(-age * 8) +
            0.68 * Math.exp(-Math.abs(age - 0.19) * 33) +
            0.44 * Math.exp(-Math.abs(age - 0.32) * 41))
        : 0
    bolt.visible = age < 0.65
    core.opacity = clamp(s.flash * 2.9)
    glow.opacity = core.opacity * 0.22
    stormLight.intensity = s.flash * 3.8
    const h = mod(s.hour - s.sunrise, 24),
      dayLen = s.sunset - s.sunrise,
      ang = Math.PI * (h < dayLen ? h / dayLen : 1 + (h - dayLen) / (24 - dayLen)),
      sy = Math.sin(ang)
    let day = (s.day = smooth((sy + 0.23) / 0.46)),
      gold = Math.exp(-Math.abs(sy) * 4),
      cover = s.clouds * (1 - above),
      f = s.fog * (1 - above)
    let dir = u.sun.value.set(-Math.cos(ang), sy, 0.26).normalize()
    sun.position.copy(dir).multiplyScalar(day > 0.22 ? 100 : -100)
    sun.position.y = Math.max(8, Math.abs(sun.position.y))
    sun.color.copy(
      sunTint
        .set(0xfff5db)
        .lerp(baseColor.set(0xffa45f), gold)
        .lerp(baseColor.set(0x9dc3ff), 1 - day),
    )
    sun.intensity =
      (0.19 * s.moon * (1 - day) + day * (2.25 - 1.53 * cover) * s.sun) *
      (1 - 0.94 * s.tunnel) *
      (1 - 0.58 * f) *
      (1 - 0.21 * above)
    hemi.color
      .set(0xdeecff)
      .lerp(baseColor.set(0xffe2c3), gold * 0.57)
      .lerp(baseColor.set(0x718ac3), 1 - day)
    hemi.intensity = (0.38 + 1.52 * day - 0.27 * cover * day) * (1 - s.tunnel * 0.88) + s.flash * 0.55
    haze
      .set(0xbad3ed)
      .lerp(baseColor.set(0x94a7b7), cover)
      .lerp(baseColor.set(0xfed1a9), gold * 0.88)
      .lerp(baseColor.set(0x253147), 1 - day)
    if (s.weather === 'Dust storm') haze.lerp(baseColor.set(0xe6ae79), 0.57)
    haze.lerp(baseColor.set(0xd3ddff), clamp(s.flash * 0.64))
    const density =
      (0.00028 + 0.00018 * cover + 0.004 * f * f + 0.00075 * f + 0.00195 * through * s.clouds) /
      (1 + s.altitude * 0.00045)
    scene.fog.density = density
    scene.fog.color.copy(haze)
    skyMesh.position.copy(camera.position)
    layer.visible = s.altitude > s.cloudBase - 50
    layer.position.y = s.cloudBase
    layer.frustumCulled = false
    for (let [key, value] of Object.entries({
      time: s.t,
      day,
      cover: s.clouds,
      flash: s.flash,
      alt: s.altitude,
      base: s.cloudBase,
      dist: mod(s.distance, 1e6),
      air: through * s.clouds,
      moon: s.moon,
      solar: s.sun,
      quality: s.quality,
      north: s.region === 7 ? 1 : 0,
    }))
      u[key].value = value
    const snow = s.snow > s.rain,
      amount = Math.max(s.snow, s.rain),
      n = Math.min(count, Math.floor(amount * (s.quality === 0 ? 1500 : 4200)))
    rain.visible = n > 0 && !snow
    flakes.visible = n > 0 && snow
    rain.material.opacity = 0.115 + 0.055 * day + 0.2 * s.flash
    geom.setDrawRange(0, n * 2)
    sg.setDrawRange(0, n * 2)
    s.particles = n
    if (!n) return
    const speed = Math.min(140, s.speed),
      vx = s.windDir * s.wind * 16,
      vy = snow ? 2.3 : 15
    rain.position.y = flakes.position.y = s.altitude
    for (let i = 0; i < n * 6; i += 6) {
      let x = (buf[i] += vx * dt),
        y = (buf[i + 1] -= vy * dt),
        z = (buf[i + 2] += speed * dt)
      if (y < -5) y = buf[i + 1] = 19
      if (z > 32) z = buf[i + 2] = -32
      if (Math.abs(x) > 30) x = buf[i] = -Math.sign(x) * 29.95
      if (Math.abs(x) < 2.3 && Math.abs(z) < 16)
        x = buf[i] = x < 0 ? -2.6 - Math.random() * 20 : 2.6 + Math.random() * 20
      buf[i + 3] = x + vx * 0.011
      buf[i + 4] = y - vy * 0.011
      buf[i + 5] = z + speed * 0.011
    }
    attr.needsUpdate = true
  }
  return { update, strike }
}
