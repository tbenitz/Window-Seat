// A low-frequency displacement mesh extends beyond the detailed valley.
// Its ground UVs follow the route in meters so the weather deck and distant
// night lights move much more slowly than the foreground on approach.
import * as T from 'three'
export function aerialMap(scene, noise) {
  const u = {
    field: { value: noise },
    path: { value: new T.Vector2() },
    location: { value: new T.Vector2() },
    altitude: { value: 0 },
    clock: { value: 0 },
    haze: { value: new T.Color() },
    day: { value: 1 },
    flash: { value: 0 },
    city: { value: 0 },
    coast: { value: 0 },
    mountains: { value: 1 },
    snow: { value: 0 },
    desert: { value: 0 },
  }
  const common = `
 uniform sampler2D field;
 uniform vec2 path,location;
 uniform float altitude,clock,day,flash,city,coast,mountains,snow,desert;
 uniform vec3 haze;
 varying vec2 geo;
 varying vec3 ws;
 varying float height;
 `
  const vertexShader =
    common +
    `
 void main(){
   vec2 local=position.xz;
   geo=mat2(path.x,path.y,-path.y,path.x)*local+location;
   vec3 n=texture2D(field,geo/265000.).rgb;
   vec3 fine=texture2D(field,geo/57100.).rgb;
   float ridge=pow(max(.0,1.-abs(1.-n.x*.83-n.y*.95-.2*fine.r)),3.);
   float shore=smoothstep(-200.,-5200.,geo.x+3550.-4500.*n.r-1800.*fine.r);
   height=(780.*ridge+440.*n.z+220.*fine.r+74.*fine.g)*mountains;
   height*=1.-.91*city;
   height*=mix(1.,shore,coast);
   float fade=smoothstep(3000.,6700.,length(local));
   float high=smoothstep(1190.,2120.,altitude);
   float curvature=dot(local,local)/8800000.;
   ws=vec3(local.x,mix(-282.,height,high*fade)-curvature,local.y);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(ws,1.);
 }`
  const fragmentShader =
    common +
    `
 float grid(vec2 p){
  vec2 d=abs(fract(p)-.5);
  return min(d.x,d.y);
 }
 void main(){
   vec3 rough=texture2D(field,geo/265000.).rgb;
   vec3 n=texture2D(field,geo/36000.).rgb;
   vec3 grit=texture2D(field,geo/6200.).rgb;
   float shore=smoothstep(-180.,180.,geo.x+3550.-4500.*rough.r-1800.*n.r);
   float water=coast*shore;
   vec2 p=geo/1000.;
   float stream=abs(p.x-4.5*sin(p.y*.29)-1.6*sin(p.y*.68+.6*sin(.5*p.y))-.23*sin(2.7*p.y));
   water=max(water,1.-smoothstep(.08,.15,stream));
   vec3 green=mix(vec3(.039,.075,.054),vec3(.23,.214,.061),n.y*.52+grit.x*.23+rough.x*.25);
   green=mix(green,vec3(.46,.235,.107),desert);
   vec3 normal=normalize(cross(dFdx(ws),dFdy(ws)));
   float sunward=.57+.64*clamp(dot(normal,vec3(.78,.37,-.47)),0.,1.);
   vec2 blocks=mat2(.882,-.471,.471,.882)*(p+.48*vec2(sin(.15*p.y),sin(.22*p.x)));
   vec2 oldTown=mat2(.958,.286,-.286,.958)*p;
   vec2 crops=floor(blocks*vec2(2.2,1.2));
   float parcel=texture2D(field,(crops+.5)/256.).g;
   vec3 grass=mix(vec3(.12,.19,.058),vec3(.49,.377,.14),parcel);
   float fields=smoothstep(.32,.67,n.x)*smoothstep(.12,.6,rough.b)*(1.-desert);
   green=mix(green,grass,fields*.72);
   green*=sunward*(.66+.47*grit.b+.19*n.z);
   vec3 rock=vec3(.32,.29,.26)*sunward*(.51+.26*grit.r+.33*n.b+.21*rough.g);
   float peaks=smoothstep(231.,695.,height+249.*rough.b);
   vec3 land=mix(green,rock,peaks);
   float ice=smoothstep(1030.,1360.,height+250.*grit.r-180.*rough.g);
   land=mix(land,vec3(.77,.84,.89)*sunward,max(ice,snow*.83));
   land=mix(land,vec3(.021,.118,.159)*(.7+.36*rough.b+.29*grit.g),water);
   float urban=smoothstep(.55,.8,.66*rough.r+.21*rough.g+.13*n.g+.24*city)*(1.-water);
   float highway=min(grid(blocks*.40),abs(.81*sin(.7*p.y)+p.x-1.34*sin(p.y*.32))*.55);
   float gridSize=mix(4.,6.4,step(.53,n.r));
   float district=smoothstep(.38,.61,n.b);
   float streets=mix(1.-smoothstep(.007,.048,grid(blocks*gridSize)),1.-smoothstep(.016,.063,grid(oldTown*4.2)),district);
   float towns=texture2D(field,geo/14100.).r;
   urban*=smoothstep(.23,.72,towns+.29*rough.g);
   streets*=.14+1.32*grit.g*grit.b;
   vec3 pavement=mix(vec3(.18,.167,.16),vec3(.34,.31,.29),grit.b);
   land=mix(land,pavement,urban);
   vec3 car=mix(vec3(1.,.86,.75),vec3(1.,.31,.08),step(.51,fract((blocks.x+blocks.y)*.96+clock*.07)));
   float lamps=(1.-smoothstep(.001,.012,highway))*(.39+.61*grit.x);
   vec3 lit=(vec3(1.,.49,.16)*streets*(.19+.46*grit.r)+.68*car*lamps)*(.68+.49*n.r);
   lit+=vec3(.23,.115,.04)*(.13+.43*grit.r);
   vec3 color=land*(.044+day+flash)+lit*(.015+urban*1.19)*(1.-day)*(1.-water);
   float mist=1.-exp(-length(ws-cameraPosition)*.000034);
   color=mix(color,haze,clamp(mist*.75+smoothstep(16000.,38400.,length(ws.xz)),0.,1.));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`
  const geo = new T.PlaneGeometry(96000, 96000, 154, 154).rotateX(-Math.PI / 2)
  const mat = new T.ShaderMaterial({ uniforms: u, vertexShader, fragmentShader, side: T.DoubleSide })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  scene.add(mesh)
  return {
    update(s, c, sn) {
      mesh.visible = s.altitude > 165
      if (!mesh.visible) return
      const i = s.region
      u.path.value.set(c, sn)
      u.location.value.set((s.seed % 91) * 13, -(s.distance % 67840000))
      u.altitude.value = s.altitude
      u.day.value = s.day
      u.clock.value = s.t
      u.flash.value = s.flash
      u.haze.value.copy(scene.fog?.color || new T.Color(0xb0cce8))
      u.desert.value = i === 6 ? 1 : 0
      u.mountains.value = [0, 1, 3, 7, 16, 19].includes(i)
        ? 1.12
        : [4, 5, 6, 8, 15, 17].includes(i)
          ? 0.62
          : 0.17
      u.coast.value = [8, 14, 18].includes(i) ? 1 : 0
      u.city.value = i >= 10 && i <= 13 ? 1 : 0
      u.snow.value = i === 7 || s.season === 'winter' ? 1 : s.snow
    },
    dispose() {
      geo.dispose()
      mat.dispose()
      mesh.removeFromParent()
    },
  }
}
