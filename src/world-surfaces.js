import { maps } from './detail.js'
import * as T from 'three'
import { leaves } from './world-leaves.js'

// Three independent repeatable noise fields for surface breakup, animated
// water normals and fine-scale terrain. A single filtered, mipmapped sampler.
function field() {
  const data = new Uint8Array(256 * 256 * 4)
  let state = 941
  for (let j = 0; j < 3; j++) {
    const n = [32, 128, 256][j],
      a = new Float32Array(n * n)
    for (let i = 0; i < n * n; i++)
      a[i] = (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        const u = (x * n) / 256,
          v = (y * n) / 256,
          ix = u | 0,
          iy = v | 0,
          X = (ix + 1) % n,
          Y = (iy + 1) % n,
          t = (u - ix) ** 2 * (3 - 2 * (u - ix)),
          s = (v - iy) ** 2 * (3 - 2 * (v - iy))
        data[(x + y * 256) * 4 + j] =
          255 *
          ((a[ix + iy * n] * (1 - t) + a[X + iy * n] * t) * (1 - s) +
            (a[ix + Y * n] * (1 - t) + a[X + Y * n] * t) * s)
        data[(x + y * 256) * 4 + 3] = 255
      }
  }
  const tex = new T.DataTexture(data, 256, 256)
  tex.generateMipmaps = true
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipMapLinearFilter
  tex.needsUpdate = true
  return tex
}
function signs() {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 1024
  const g = c.getContext('2d')
  const words = [
    'SUSHI    •    鮨',
    'M O T E L',
    'ARCADIA',
    'LOTUS',
    'BISTRO  86',
    'C I N E M A',
    '夜   市',
    'LUMEN',
    'DINER',
    'PHARMACY',
    'K A R A O K E',
    'B O O K S',
    'S A K E',
    'AURORA',
    'HOTEL',
    'C A F É',
  ]
  for (let i = 0; i < 16; i++) {
    const x = (i % 2) * 512,
      y = Math.floor(i / 2) * 128
    const color = ['#ff2566', '#5eeaff', '#ff9040', '#e67aff', '#ffe45d', '#b8f7ff', '#ff2631'][i % 7]
    g.shadowBlur = 0
    g.fillStyle = '#0c0c14'
    g.fillRect(x, y, 512, 128)
    g.strokeStyle = color
    g.shadowColor = color
    g.shadowBlur = 19
    g.lineWidth = 4
    g.strokeRect(x + 12, y + 12, 488, 104)
    g.fillStyle = color
    g.font = 'bold 71px sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    for (let t = 0; t < 2; t++) g.fillText(words[i], x + 256, y + 68, 454)
    g.lineWidth = 1.3
    g.strokeStyle = '#ffffff'
    g.strokeText(words[i], x + 256, y + 68, 454)
  }
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
function shops() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 768
  const g = canvas.getContext('2d')
  let seed = 531
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const rect = (x, y, w, h, c) => {
    g.fillStyle = c
    g.fillRect(x, y, w, h)
  }
  for (let i = 0; i < 6; i++) {
    g.save()
    g.translate((i % 2) * 512, Math.floor(i / 2) * 256)
    g.beginPath()
    g.rect(0, 0, 512, 256)
    g.clip()
    const panel = g.createLinearGradient(0, 0, 0, 256)
    panel.addColorStop(0, '#201c24')
    panel.addColorStop(0.44, ['#bd8b56', '#4f5562', '#c89172', '#78462f', '#36444a', '#ae8763'][i])
    panel.addColorStop(1, '#3d2c29')
    rect(0, 0, 512, 256, panel)
    for (let j = 0; j < 4; j++) {
      const x = 12 + j * 125
      if (i === 1 || i === 3) {
        rect(x, 46, 103, 118, '#201e23')
        rect(x + 5, 51, 93, 108, i === 1 ? '#354859' : '#9b7057')
        for (let h = 0; h < 10; h++) rect(x + 6 + h * 9, 52, 4, 106, i === 1 ? '#485868' : '#815947')
        if (j % 2 === 1) {
          rect(x + 20, 63, 65, 72, '#261f21')
          rect(x + 25, 68, 55, 62, '#e2cfaf')
          g.fillStyle = i === 1 ? '#b67439' : '#ad4834'
          g.beginPath()
          g.arc(x + 53, 99, 21, 0, Math.PI * 2)
          g.fill()
        }
        continue
      }
      rect(x, 60, 103, 113, '#332527')
      for (let k = 0; k < 4; k++) {
        for (let a = 0; a < 10; a++)
          rect(
            x + 7 + a * 9,
            69 + 26 * k,
            5 + r() * 4,
            17 + r() * 5,
            'hsl(' + (25 + r() * 52) + ',52%,' + (18 + r() * 54) + '%)',
          )
        rect(x + 4, 92 + k * 26, 95, 1, '#ad855b')
      }
    }
    rect(0, 169, 512, 80, '#43322b')
    rect(0, 169, 512, 7, '#dca363')
    if (i % 2 === 0) {
      rect(146, 45, 210, 94, '#27221d')
      rect(152, 52, 198, 82, '#403a31')
      g.textAlign = 'center'
      g.font = 'bold 13px sans-serif'
      g.fillStyle = '#ead6b1'
      g.fillText(['COFFEE   &   TEA', '', 'KITCHEN', '', 'COUNTER'][i], 251, 70)
      for (let k = 0; k < 6; k++)
        for (let j = 0; j < 2; j++) {
          rect(167 + j * 90, 79 + k * 8, 26 + r() * 34, 2, '#d8c4a7')
          rect(230 + j * 90, 79 + k * 8, 8, 2, '#f9dd96')
        }
    }
    for (let j = 0; j < 4; j++) {
      const x = 60 + j * 124,
        y = 46 + r() * 31
      rect(x, 0, 2, y, '#181516')
      g.shadowBlur = 26
      g.shadowColor = '#ffc14c'
      rect(x - 13, y, 26, 7, '#ffeccc')
      g.shadowBlur = 0
      rect(x - 18, y - 6, 36, 8, '#372426')
    }
    for (let j = 0; j < 4; j++) {
      const x = r() * 484,
        y = 145 + r() * 19
      g.fillStyle = i === 1 ? '#1e2430' : '#291f21'
      g.beginPath()
      g.ellipse(x, y, 10, 12, 0, 0, 7)
      g.fill()
      rect(x - 4, y + 10, 8, 8, g.fillStyle)
      g.beginPath()
      g.ellipse(x, y + 53, 18, 40, 0, 0, 7)
      g.fill()
    }
    for (let j = 0; j < 5; j++) {
      let x = j * 104
      rect(x, 195, 82, 8, '#9d7755')
      rect(x + 39, 203, 6, 55, '#372620')
    }
    for (let j = 0; j < 3; j++) {
      g.fillStyle = 'rgba(154,196,255,.09)'
      g.beginPath()
      g.moveTo(159 * j, 0)
      g.lineTo(54 + 159 * j, 0)
      g.lineTo(124 + 159 * j, 256)
      g.lineTo(68 + 159 * j, 256)
      g.fill()
    }
    for (let j = 0; j <= 4; j++) rect(j * 128 - 4, 0, 8, 256, '#191c23')
    rect(0, 28, 512, 6, '#141824')
    rect(0, 222, 512, 34, '#181c22')
    g.restore()
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
export function createSurfaces() {
  const noise = field(),
    atlas = leaves(),
    neon = signs(),
    shopsMap = shops()
  const uniforms = {
    wsNoise: { value: noise },
    wsGround: { value: maps.ground },
    wsCliff: { value: maps.cliff },
    wsDepth: { value: 1 },
    wsTime: { value: 0 },
    wsSun: { value: 1 },
    wsWind: { value: 0 },
    wsSnow: { value: 0 },
    wsWet: { value: 0 },
    wsRain: { value: 0 },
    wsTint: { value: new T.Color(0xa7bac6) },
    wsFlash: { value: 0 },
  }
  function decorate(m, code, vert = '') {
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms)
      const header =
        'uniform float wsTime, wsSun, wsWind, wsSnow, wsRain, wsWet, wsFlash; varying vec2 wtex; varying vec3 wpos;\n'
      shader.vertexShader =
        header +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nwtex=uv;' + vert + '\nwpos=(modelMatrix*vec4(transformed,1.)).xyz;',
        )
      shader.fragmentShader =
        header +
        'uniform vec3 wsTint; uniform sampler2D wsNoise,wsGround,wsCliff; uniform float wsDepth;\n' +
        shader.fragmentShader.replace('#include <opaque_fragment>', code + '\n#include <opaque_fragment>')
    }
    m.customProgramCacheKey = () => code
    return m
  }
  const lam = (opt = {}) => new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...opt })
  const land = decorate(
    lam(),
    `
   vec2 p=wtex+vec2(wpos.y*.41,wpos.y*.27);
   vec3 mountain=texture2D(wsNoise,p/1024.).rgb;
   vec3 fields=texture2D(wsNoise,p/96.).rgb;
   vec3 grit=texture2D(wsNoise,p/9.).rgb;
   vec3 slope=normalize(cross(dFdx(wpos),dFdy(wpos)));
   float sunward=clamp(dot(slope,vec3(.7,.5,-.3)),0.,1.);
   float cliff=smoothstep(.16,.65,1.-abs(slope.y));
   vec3 soil=texture2D(wsGround,p/5.8).rgb*vec3(2.3,2.6,4.);
   vec3 stone=texture2D(wsCliff,p/10.5).rgb*vec3(2.64,3.6,5.);
   outgoingLight*=clamp(mix(soil,stone,cliff),vec3(.32),vec3(1.92));
   float stripe=smoothstep(.5,.9,mountain.y*.58+fields.x*.42);
   float fleck=.52+.46*grit.g+.30*grit.b+.25*fields.b;
   outgoingLight*=fleck*(.64+fields.r*.42+fields.g*.32)*(.54+.72*mountain.x+.24*mountain.y);
   outgoingLight*=mix(1.,.55+.68*sunward+stripe*.55,cliff);
   outgoingLight*=1.-.16*wsWet*(1.-cliff);
   float bare=smoothstep(.2,.58,abs(slope.y)+mountain.y*.32);
   float frost=smoothstep(.01,1.,wsSnow*1.5+fields.x*.20-.10)*bare;
   if(wpos.y>170.&&diffuseColor.b>diffuseColor.r*.5){
     float cap=smoothstep(287.,389.,wpos.y+52.*mountain.x+68.*mountain.y+42.*fields.r-144.*cliff);
     frost=max(frost,cap*bare);
   }
   vec3 ice=vec3(.78,.88,.98)*(.05+.99*wsSun+wsFlash)*(.53+.46*sunward+.28*mountain.z)*fleck;
   outgoingLight=mix(outgoingLight,ice*frost+.07*outgoingLight,frost);
   float mist=1.-exp(-length(wpos.xz)*.00079);
   outgoingLight=mix(outgoingLight,wsTint,mist*.47);
  `,
  )
  const foliage = decorate(
    lam({ map: atlas, alphaTest: 0.36 }),
    `
    outgoingLight*=1.44-.22*wsWet;
    float mist=1.-exp(-length(wpos.xz)*.00083);
    outgoingLight=mix(outgoingLight,wsTint,mist*.56);
    float frost=smoothstep(.24,.81,wsSnow)*smoothstep(.18,.76,texture2D(map,vMapUv).r);
    outgoingLight=mix(outgoingLight,vec3(.68,.79,.89)*(.085+.80*wsSun+wsFlash),frost);
  `,
    `
    float ph=position.x*.176+position.z*.18;
    float weight=fract(uv.y*2.)*fract(uv.y*2.);
    transformed.x+=wsWind*weight*(.18*sin(ph+wsTime*1.5)+.05*sin(ph*2.4+wsTime*3.8));
  `,
  )
  const water = decorate(
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    `
   vec3 dir=normalize(cameraPosition-wpos);
   float mu=abs(dir.y);
   vec2 w=wtex;
   vec3 wave=texture2D(wsNoise,w*vec2(.022,.006)+vec2(wsTime*.002,wsTime*.016)).rgb-.5;
   wave+=texture2D(wsNoise,w*vec2(.09,.029)-vec2(wsTime*.024,wsTime*.058)).rgb-.5;
   vec3 ripple=texture2D(wsNoise,w*vec2(.013,.012)+wave.xy*.039).rgb;
   float stretch=.15+.4*wsWind+.22*wsRain;
   float horizon=clamp(1.-mu*2.8+.62*wave.x*stretch+.24*wave.y,0.,1.);
   vec3 surface=mix(diffuseColor.rgb*(.82+.38*ripple.x),wsTint*.89,.14+.53*horizon);
   float light=.02+pow(max(0.,1.-mu),6.)*.84;
   float bank=1.-smoothstep(.03,.23,mu+stretch*wave.y*.12+.016*wave.z);
   float reflection=texture2D(wsNoise,vec2(w.y*.003+wave.y*.008,.4+wave.z*.003)).r;
   float silhouette=bank*(1.-smoothstep(.015,.13,mu+wave.z*.022-.07*reflection));
   surface*=1.-.57*silhouette;
   float glint=smoothstep(.50,.86,wave.z+.21*ripple.g);
   surface+=light*.72*glint*vec3(.97,.78,.52);
   surface*=.68+.27*wave.z+.37*ripple.b+.21*wave.y;
   outgoingLight=surface*(.085+.9*wsSun+wsFlash);
   outgoingLight=mix(outgoingLight,vec3(.68,.78,.82)*(.1+.75*wsSun),smoothstep(.64,.91,wsSnow)*.90);
 `,
  )
  // Unit room in pane coordinates. The nearest positive intersection
  // selects one of five room surfaces. Furniture sits at a shallower depth.
  const pane = `
   vec3 normalWS=normalize(cross(dFdx(wpos),dFdy(wpos)));
   vec3 viewWS=normalize(wpos-cameraPosition);
   vec3 rightWS=normalize(cross(vec3(0,1,0),normalWS)+vec3(.00001,0,0));
   float facing=abs(dot(viewWS,normalWS));
   vec2 slopeWS=vec2(dot(viewWS,rightWS),viewWS.y)/max(.08,facing);
   vec3 mirrorWS=reflect(viewWS,normalWS);
   float glareWS=.055+.41*pow(1.-min(1.,facing),3.);
   float nearWS=1.-smoothstep(60.,155.,distance(cameraPosition,wpos));
  `
  const wall = decorate(
    lam(),
    `
   vec2 cell=floor(wtex);
   vec2 f=fract(wtex);
   vec3 r=textureLod(wsNoise,(mod(cell*vec2(43.,71.),256.)+.5)/256.,0.).rgb;
   float win=step(.1,f.x)*step(.18,f.y)*step(f.x,.92)*step(f.y,.86);
   ${pane}
   float slat=smoothstep(.012,.023,abs(f.x-.5))*smoothstep(.009,.016,abs(f.y-.63));
   float lit=step(.70-.28*(1.-wsSun),r.y);
   vec3 warm=mix(vec3(1.,.54,.23),vec3(.57,.82,.96),smoothstep(.48,.56,r.x));
   vec3 tint=vec3(.065,.12,.16)*(.09+wsSun)*(.6+.66*r.z+.65*f.y);
   tint+=.13*wsTint*wsSun*clamp(wpos.y*.014,0.,1.);
   vec3 glass=mix(tint,warm*(.15+.71*r.z)*(.12+.94*(1.-wsSun)),lit);
   if(win>.5&&nearWS>.0&&wsDepth>.001){
     vec2 pt=(f-vec2(.1,.18))/vec2(.82,.68);
     vec2 dir=slopeWS*wsDepth*vec2(1.,.91);
     vec2 reach=abs(step(vec2(0.),dir)-pt)/max(abs(dir),vec2(.0001));
     float depthRoom=.93+.48*r.g;
     float hit=min(depthRoom,min(reach.x,reach.y));
     vec2 back=pt+hit*dir;
     vec2 frame=abs(back-vec2(.49,.56));
     float light=.74;
     if(hit==depthRoom){
       if(frame.x<.235&&frame.y<.146)light=frame.x<.21&&frame.y<.122?.42:.135;
     }else if(reach.x<reach.y){
       light=.37+.18*back.y+.17*hit;
       if(r.b>.58&&hit>.55&&back.y<.78)light*=.34;
     }else light=dir.y>0.?.76+.23*hit:.21+.11*step(.49,fract(back.x*8.));
     vec2 desk=pt+dir*.43;
     float lampX=abs(desk.x-(r.b>.5?.22:.78));
     if(hit>.43){
       if(r.z<.33){
         // Office desk, monitor, and chair
         if(desk.y<.32&&abs(desk.x-.51)<.39) light=.11;
         if(abs(desk.x-.46)<.024&&desk.y<.47)light=.08;
         if(abs(desk.x-.46)<.165&&abs(desk.y-.485)<.096)light=.18+.66*lit;
         if(abs(desk.x-.72)<.11&&desk.y<.39)light=.065;
       }else if(r.z<.72){
         // Sofa with a standing lamp
         if(desk.y<.26&&abs(desk.x-.5)<.42)light=.095+.12*desk.y;
         if(desk.y<.34&&abs(desk.x-.52)<.32)light=.14;
         if(lampX<.009&&desk.y<.52)light=.07;
         if(lampX<.08-.28*(desk.y-.47)&&abs(desk.y-.53)<.064)light=.68+1.92*lit;
       }else{
         if(desk.x>.57&&desk.x<.92&&desk.y<.82)
           light=.085+.23*step(.23,fract(desk.y*6.))*fract(desk.x*17.);
         float bulb=length(desk-vec2(.35,.72));
         if(abs(desk.x-.35)<.005&&desk.y>.72)light=.09;
         light+=lit*(1.7*smoothstep(.07,.08,.145-bulb)+.44*exp(-bulb*7.));
       }
     }
     light*=.76+.24*smoothstep(.0,.19,min(pt.x,1.-pt.x));
     float blind=step(pt.y,.97-.58*smoothstep(.64,1.,r.r));
     light=mix(.24+.12*step(.4,fract(pt.y*25.)),light,blind);
     vec3 room=glass*light+warm*lit*.065*max(0.,1.-length(desk-vec2(.5,.75)));
     vec3 skyGlass=wsTint*(.035+.7*wsSun)*smoothstep(-.35,.46,mirrorWS.y);
     glass=mix(glass,mix(room,skyGlass,glareWS),nearWS);
   }
   outgoingLight*=.70+.3*step(.035,f.y);
   outgoingLight=mix(outgoingLight,glass*(.19+.81*slat),win);
 `,
  )
  const solid = decorate(lam(), `outgoingLight*=1.-.19*wsWet;`)
  const sign = new T.MeshBasicMaterial({ map: neon, side: T.DoubleSide })
  const foam = decorate(
    new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }),
    `
   vec3 n=texture2D(wsNoise,wtex*vec2(.4,.1)+vec2(0.,-wsTime*.44)).rgb;
   diffuseColor.a*=.14+.88*n.r*n.g;
   outgoingLight=vec3(.79,.9,1.)*(.075+.97*wsSun+wsFlash);
 `,
  )

  // Project each far bank crown onto the water along its reflected sightline.
  // This keeps the rippled silhouette anchored when leaning around the glass.
  const reflection = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { ...uniforms, specimens: { value: atlas } },
    vertexShader: `
    varying vec2 v,bank;
    varying float sourceY;
    void main(){
     vec3 w=(modelMatrix*vec4(position,1.)).xyz;
     sourceY=w.y;
     w.y=-4.32-w.y;
     float t=clamp((cameraPosition.y+2.142)/max(.01,cameraPosition.y-w.y),.001,1.);
     vec3 surface=mix(cameraPosition,w,t);
     bank=surface.xz;v=uv;
     gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
    }`,
    fragmentShader: `
    uniform sampler2D wsNoise,specimens;
    uniform float wsTime,wsSun,wsSnow,wsRain,wsWind,wsFlash;
    varying vec2 v,bank;
    varying float sourceY;
    void main(){
     vec3 wave=texture2D(wsNoise,bank*vec2(.12,.013)+vec2(wsTime*.082,wsTime*.011)).rgb-.5;
     vec2 uv=v+wave.rg*(.024+.054*wsRain+.047*wsWind);
     float leaf=texture2D(specimens,uv).a;
     float strength=clamp(1.-sourceY/25.,0.,1.)*(1.-wsSnow);
     float fade=1.-smoothstep(20.,95.,cameraPosition.y);
     float opacity=leaf*strength*(.54+.58*wave.b)*fade;
     gl_FragColor=vec4(vec3(.016,.056,.063)*(.12+.93*wsSun+wsFlash),opacity);
     #include <colorspace_fragment>
    }`,
  })
  const contact = decorate(
    new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false }),
    `
    vec2 q=2.*wtex-1.;
    float shade=pow(clamp(1.-dot(q,q),.0,1.),2.);
    outgoingLight=vec3(.005,.012,.008);
    diffuseColor.a=.51*shade;
 `,
  )
  const pave = decorate(
    lam(),
    `
    vec3 stone=texture2D(wsNoise,wtex*vec2(.33,.14)).rgb;
    vec3 streak=texture2D(wsNoise,wtex*vec2(.21,.04)).rgb;
    vec2 grid=fract(wtex*vec2(2.6,1.5));
    float gap=step(.027,min(grid.x,grid.y));
    float joint=step(.008,fract(wtex.x*.4));
    float wet=wsWet*(.43+.56*streak.g);
    outgoingLight*=gap*joint*(.72+.36*stone.x+.13*stone.y);
    vec3 hue=mix(vec3(1.,.081,.23),vec3(.131,.56,1.),step(.51,streak.r));
    float glitter=pow(max(0.,stone.g*.72+streak.r*.54-.22),3.);
    outgoingLight+=wet*((.03+.09*wsSun)*wsTint+glitter*hue*(.51-.37*wsSun));
 `,
  )
  const store = decorate(
    new T.MeshBasicMaterial({ map: shopsMap, side: T.DoubleSide }),
    `
    vec3 r=texture2D(wsNoise,wtex*vec2(7.,.67)+vec2(.0,wsTime*.012)).rgb;
    ${pane}
    vec2 tiles=vec2(2.,3.);
    vec2 st=fract(wtex*tiles);
    vec2 dir=slopeWS*vec2(.48,.89)*wsDepth;
    vec2 rayEnd=abs(step(vec2(0.),dir)-st)/max(abs(dir),vec2(.0001));
    float tRoom=min(1.,min(rayEnd.x,rayEnd.y));
    vec2 deep=st+dir*tRoom;
    vec3 shop=texture2D(map,(floor(wtex*tiles)+clamp(deep,.012,.988))/tiles).rgb;
    vec2 storeID=floor(wtex*tiles);
    if(tRoom<1.){
      shop=vec3(.175,.098,.053)*(.33+.59*tRoom);
      if(rayEnd.x<rayEnd.y&&deep.y<.75&&deep.y>.28){
        shop*=.34+.56*step(.065,fract(deep.y*9.))*fract(tRoom*21.);
      }
      if(rayEnd.y<rayEnd.x&&dir.y>0.)shop+=vec3(.86,.63,.37)*step(.93,fract(tRoom*3.))*step(.2,deep.x)*step(deep.x,.8);
    }
    vec2 counter=st+dir*.36;
    if(tRoom>.36&&counter.y<.26&&abs(counter.x-.44)<.33)shop=vec3(.074,.032,.014)*(.62+step(.24,counter.y));
    if(storeID.x>.5)shop*=storeID.y>1.5?vec3(.35,.65,1.3):vec3(.94,.45,.31);
    outgoingLight=mix(outgoingLight,shop,nearWS*min(1.,wsDepth*5.));
    outgoingLight*=.8+.34*(1.-wsSun);
    outgoingLight=mix(outgoingLight,wsTint*(.067+.35*wsSun),glareWS);
    outgoingLight*=.13+.87*smoothstep(.009,.024,abs(fract(st.x*3.+.5)-.5));
    outgoingLight+=wsTint*(.018+.22*wsSun)*r.x+vec3(.023,.034,.058)*wsWet*(.35+.67*r.g);
 `,
  )
  const fall = decorate(
    new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, opacity: 0.98, depthWrite: false }),
    `
    vec2 p=vec2(wtex.x*.42,wtex.y*.031-wsTime*.13);
    vec3 noise=texture2D(wsNoise,p).rgb;
    vec3 streak=texture2D(wsNoise,p*vec2(1.17,2.23)+vec2(.19,-wsTime*.036)).rgb;
    float f=smoothstep(.21,.92,.61*noise.x+.38*streak.y+.27*noise.b);
    outgoingLight=mix(vec3(.105,.29,.34),vec3(.87,.94,.98),f)*(.061+.97*wsSun+wsFlash);
    diffuseColor.a*=(.53+.47*f)*smoothstep(.0,.19,min(wtex.x,1.-wtex.x));
 `,
  )
  const rotor = decorate(
    lam(),
    `outgoingLight*=.91;`,
    `
    float a=wsTime*.84;
    transformed.yz=uv+mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-uv);
 `,
  )
  const beacon = decorate(
    new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true }),
    `
    float pulse=pow(max(.0,cos(wsTime*1.78)),9.);
    outgoingLight*=.25+1.76*pulse;
 `,
  )
  const materials = {
    land,
    foliage,
    water,
    wall,
    solid,
    sign,
    foam,
    reflection,
    contact,
    pave,
    store,
    fall,
    rotor,
    beacon,
  }
  return {
    materials,
    noise,
    update(s, scene) {
      uniforms.wsTime.value = s.t
      uniforms.wsWind.value = s.wind
      uniforms.wsSun.value = s.day
      uniforms.wsFlash.value = s.flash
      uniforms.wsWet.value = s.wet
      uniforms.wsRain.value = s.rain
      uniforms.wsDepth.value = s.interiorDepth ?? 1
      uniforms.wsSnow.value = Math.max(s.snow, s.season === 'winter' ? 0.91 : 0)
      if (scene.fog) uniforms.wsTint.value.copy(scene.fog.color)
    },
    dispose() {
      ;[noise, atlas, neon, shopsMap, ...Object.values(materials)].forEach((m) => m.dispose())
    },
  }
}
