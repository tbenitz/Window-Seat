(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var up=0,Fu=1,fp=2;var Zf=1,dp=2,Di=3,hs=0,Sn=1,xt=2,ls=0,xr=1,us=2,Ou=3,zu=4,pp=5,Cs=100,mp=101,gp=102,xp=103,vp=104,_p=200,yp=201,Mp=202,bp=203,Ic=204,Lc=205,Sp=206,wp=207,Tp=208,Ap=209,Ep=210,Cp=211,Rp=212,Pp=213,Ip=214,Dc=0,Uc=1,Nc=2,Mr=3,Fc=4,Oc=5,zc=6,Bc=7,wl=0,Lp=1,Dp=2,cs=0,Up=1,Np=2,Fp=3,Op=4,zp=5,Bp=6,kp=7;var Jf=300,br=301,Sr=302,kc=303,Vc=304,Tl=306,Pn=1e3,Ps=1001,Hc=1002,Dn=1003,Vp=1004;var ro=1005;var mn=1006,Yl=1007;var xi=1008,$f=1008,ai=1009,Kf=1010,jf=1011,va=1012,iu=1013,Oi=1014,vi=1015,Fs=1016,su=1017,ru=1018,wr=1020,Qf=35902,ed=1021,td=1022,ri=1023,nd=1024,id=1025,vr=1026,Tr=1027,Os=1028,au=1029,sd=1030,ou=1031;var lu=1033,Bo=33776,ko=33777,Vo=33778,Ho=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,Jc=37496,$c=37808,Kc=37809,jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,ah=37818,oh=37819,lh=37820,ch=37821,Go=36492,hh=36494,uh=36495,rd=36283,fh=36284,dh=36285,ph=36286;var Xo=2300,mh=2301,Zl=2302,Bu=2400,ku=2401,Vu=2402;var Hp=3200,Gp=3201;var Al=0,Wp=1,as="",Yt="srgb",_i="srgb-linear",cu="display-p3",El="display-p3-linear",qo="linear",Wt="srgb",Yo="rec709",Zo="p3";var $s=7680;var Hu=519,Xp=512,qp=513,Yp=514,ad=515,Zp=516,Jp=517,$p=518,Kp=519,gh=35044,Nr=35048;var Gu="300 es",Ni=2e3,Jo=2001,fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,xh=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function jp(i,e){return(i%e+e)%e}function $l(i,e,t){return(1-t)*i+t*e}function gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],T=s[1],_=s[4],M=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*v+o*T+l*P,r[3]=a*p+o*_+l*A,r[6]=a*m+o*M+l*R,r[1]=c*v+h*T+f*P,r[4]=c*p+h*_+f*A,r[7]=c*m+h*M+f*R,r[2]=u*v+d*T+g*P,r[5]=u*p+d*_+g*A,r[8]=u*m+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new ft;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){let i=$o("canvas");return i.style.display="block",i}var Wu={};function Wo(i){i in Wu||(Wu[i]=!0,console.warn(i))}function e0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function t0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xu=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qu=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ta={[_i]:{transfer:qo,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Yt]:{transfer:Wt,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[El]:{transfer:qo,primaries:Zo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(qu),fromReference:i=>i.applyMatrix3(Xu)},[cu]:{transfer:Wt,primaries:Zo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(qu),fromReference:i=>i.applyMatrix3(Xu).convertLinearToSRGB()}},i0=new Set([_i,El]),Dt={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!i0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ta[e].toReference,s=ta[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ta[i].primaries},getTransfer:function(i){return i===as?qo:ta[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ta[e].luminanceCoefficients)}};function _r(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,vh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=$o("canvas")),Ks.width=e.width,Ks.height=e.height;let n=Ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_r(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_r(t[n]/255)*255):t[n]=_r(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,Ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r0=0,Un=class i extends fs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ps,s=Ps,r=mn,a=xi,o=ri,l=ai,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Fi(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case Hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case Hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Jf;Un.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(d+1)/2,P=(m+1)/2,A=(h+u)/4,R=(f+v)/4,L=(g+p)/4;return _>M&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=R/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=L/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(f-v)/T,this.z=(u-h)/T,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_h=class extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ko(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends _h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yh=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==g){let p=1-o,m=l*u+c*d+h*g+f*v,T=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let P=Math.sqrt(_),A=Math.atan2(P,m*T);p=Math.sin(p*A)/P,o=Math.sin(o*A)/P}let M=o*T;if(l=l*p+u*M,c=c*p+d*M,h=h*p+g*M,f=f*p+v*M,p===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=P,c*=P,h*=P,f*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new V,Yu=new Zn,zi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),oo.subVectors(this.max,na),js.subVectors(e.a,na),Qs.subVectors(e.b,na),er.subVectors(e.c,na),es.subVectors(Qs,js),ts.subVectors(er,Qs),Ms.subVectors(js,er);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ms.z,Ms.y,es.z,0,-es.x,ts.z,0,-ts.x,Ms.z,0,-Ms.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ms.y,Ms.x,0];return!tc(t,js,Qs,er,oo)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,js,Qs,er,oo))?!1:(lo.crossVectors(es,ts),t=[lo.x,lo.y,lo.z],tc(t,js,Qs,er,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,ao=new zi,js=new V,Qs=new V,er=new V,es=new V,ts=new V,Ms=new V,na=new V,oo=new V,lo=new V,bs=new V;function tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var a0=new zi,ia=new V,nc=new V,Bi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):a0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(nc)),this.expandByPoint(ia.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new V,ic=new V,co=new V,ns=new V,sc=new V,ho=new V,rc=new V,_a=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(ic);let r=e.distanceTo(t)*.5,a=-this.direction.dot(co),o=ns.dot(this.direction),l=-ns.dot(co),c=ns.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ic).addScaledVector(co,u),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){sc.subVectors(t,e),ho.subVectors(n,e),rc.crossVectors(sc,ho);let a=this.direction.dot(rc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,e);let l=o*this.direction.dot(ho.crossVectors(ns,ho));if(l<0)return null;let c=o*this.direction.dot(sc.cross(ns));if(c<0||l+c>a)return null;let h=-o*ns.dot(rc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,l0)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),is.crossVectors(n,zn),is.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),is.crossVectors(n,zn)),is.normalize(),uo.crossVectors(zn,is),s[0]=is.x,s[4]=uo.x,s[8]=zn.x,s[1]=is.y,s[5]=uo.y,s[9]=zn.y,s[2]=is.z,s[6]=uo.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],T=n[3],_=n[7],M=n[11],P=n[15],A=s[0],R=s[4],L=s[8],k=s[12],x=s[1],w=s[5],F=s[9],C=s[13],B=s[2],N=s[6],b=s[10],U=s[14],D=s[3],Q=s[7],G=s[11],ae=s[15];return r[0]=a*A+o*x+l*B+c*D,r[4]=a*R+o*w+l*N+c*Q,r[8]=a*L+o*F+l*b+c*G,r[12]=a*k+o*C+l*U+c*ae,r[1]=h*A+f*x+u*B+d*D,r[5]=h*R+f*w+u*N+d*Q,r[9]=h*L+f*F+u*b+d*G,r[13]=h*k+f*C+u*U+d*ae,r[2]=g*A+v*x+p*B+m*D,r[6]=g*R+v*w+p*N+m*Q,r[10]=g*L+v*F+p*b+m*G,r[14]=g*k+v*C+p*U+m*ae,r[3]=T*A+_*x+M*B+P*D,r[7]=T*R+_*w+M*N+P*Q,r[11]=T*L+_*F+M*b+P*G,r[15]=T*k+_*C+M*U+P*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+v*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+p*(+t*c*f-t*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*f+t*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],T=f*p*c-v*u*c+v*l*d-o*p*d-f*l*m+o*u*m,_=g*u*c-h*p*c-g*l*d+a*p*d+h*l*m-a*u*m,M=h*v*c-g*f*c+g*o*d-a*v*d-h*o*m+a*f*m,P=g*f*l-h*v*l-g*o*u+a*v*u+h*o*p-a*f*p,A=t*T+n*_+s*M+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=T*R,e[1]=(v*u*r-f*p*r-v*s*d+n*p*d+f*s*m-n*u*m)*R,e[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*m+n*l*m)*R,e[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*R,e[4]=_*R,e[5]=(h*p*r-g*u*r+g*s*d-t*p*d-h*s*m+t*u*m)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*R,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*R,e[8]=M*R,e[9]=(g*f*r-h*v*r-g*n*d+t*v*d+h*n*m-t*f*m)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*f*r-h*n*c+t*f*c+a*n*d-t*o*d)*R,e[12]=P*R,e[13]=(h*v*s-g*f*s+g*n*u-t*v*u-h*n*p+t*f*p)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*p-t*o*p)*R,e[15]=(a*f*s-h*o*s+h*n*l-t*f*l-a*n*u+t*o*u)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,p=a*f,m=o*f,T=l*c,_=l*h,M=l*f,P=n.x,A=n.y,R=n.z;return s[0]=(1-(v+m))*P,s[1]=(d+M)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(u+m))*A,s[6]=(p+T)*A,s[7]=0,s[8]=(g+_)*R,s[9]=(p-T)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),o=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,h=1/a,f=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,g;if(o===Ni)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Jo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ni){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(a-r),u=(t+e)*c,d=(n+s)*h,g,v;if(o===Ni)g=(a+r)*f,v=-2*f;else if(o===Jo)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new V,ii=new Mt,o0=new V(0,0,0),l0=new V(1,1,1),is=new V,uo=new V,zn=new V,Zu=new Mt,Ju=new Zn,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c0=0,$u=new V,nr=new Zn,Pi=new Mt,fo=new V,sa=new V,h0=new V,u0=new Zn,Ku=new V(1,0,0),ju=new V(0,1,0),Qu=new V(0,0,1),ef={type:"added"},f0={type:"removed"},ir={type:"childadded",child:null},ac={type:"childremoved",child:null},sn=class i extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Nn,n=new Zn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new ft}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(sa,fo,this.up):Pi.lookAt(fo,sa,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Pi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new V(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new V,Ii=new V,oc=new V,Li=new V,sr=new V,rr=new V,tf=new V,lc=new V,cc=new V,hc=new V,uc=new wt,fc=new wt,dc=new wt,os=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ii.subVectors(n,t),oc.subVectors(e,t);let a=si.dot(si),o=si.dot(Ii),l=si.dot(oc),c=Ii.dot(Ii),h=Ii.dot(oc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(fc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ii.subVectors(e,t),si.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),lc.subVectors(e,n);let l=sr.dot(lc),c=rr.dot(lc);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,s);let h=sr.dot(cc),f=rr.dot(cc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(sr,a);hc.subVectors(e,r);let d=sr.dot(hc),g=rr.dot(hc);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(rr,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return tf.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(tf,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},po={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=jp(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=jl(e.r),this.g=jl(e.g),this.b=jl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Dt.fromWorkingColorSpace(bn.copy(this),e),Math.round(pn(bn.r*255,0,255))*65536+Math.round(pn(bn.g*255,0,255))*256+Math.round(pn(bn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Yt){Dt.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(po);let n=$l(ss.h,po.h,t),s=$l(ss.s,po.s,t),r=$l(ss.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ke;Ke.NAMES=ld;var d0=0,Jn=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=xr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==hs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new V,mo=new Ie,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var el=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tl=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},p0=0,Yn=new Mt,mc=new sn,ar=new V,Bn=new zi,ra=new zi,fn=new V,zt=class i extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?tl:el)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new bt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Bn.min,ra.min),Bn.expandByPoint(fn),fn.addVectors(Bn.max,ra.max),Bn.expandByPoint(fn)):(Bn.expandByPoint(ra.min),Bn.expandByPoint(ra.max))}Bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(e,c),fn.add(ar)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new V,l[L]=new V;let c=new V,h=new V,f=new V,u=new Ie,d=new Ie,g=new Ie,v=new V,p=new V;function m(L,k,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,k),f.fromBufferAttribute(n,x),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,k),g.fromBufferAttribute(r,x),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(w),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),o[L].add(v),o[k].add(v),o[x].add(v),l[L].add(p),l[k].add(p),l[x].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,k=T.length;L<k;++L){let x=T[L],w=x.start,F=x.count;for(let C=w,B=w+F;C<B;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new V,M=new V,P=new V,A=new V;function R(L){P.fromBufferAttribute(s,L),A.copy(P);let k=o[L];_.copy(k),_.sub(P.multiplyScalar(P.dot(k))).normalize(),M.crossVectors(A,k);let w=M.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,w)}for(let L=0,k=T.length;L<k;++L){let x=T[L],w=x.start,F=x.count;for(let C=w,B=w+F;C<B;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ot(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new Mt,Ss=new _a,go=new Bi,sf=new V,xo=new V,vo=new V,_o=new V,gc=new V,yo=new V,rf=new V,Mo=new V,It=class extends sn{constructor(e=new zt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(gc.fromBufferAttribute(f,e),a?yo.addScaledVector(gc,h):yo.addScaledVector(gc.sub(t),h))}t.add(yo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(go.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(go,sf)===null||Ss.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],T=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=T,P=_;M<P;M+=3){let A=o.getX(M),R=o.getX(M+1),L=o.getX(M+2);s=bo(this,m,e,n,c,h,f,A,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let T=o.getX(p),_=o.getX(p+1),M=o.getX(p+2);s=bo(this,a,e,n,c,h,f,T,_,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],T=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=T,P=_;M<P;M+=3){let A=M,R=M+1,L=M+2;s=bo(this,m,e,n,c,h,f,A,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let T=p,_=p+1,M=p+2;s=bo(this,a,e,n,c,h,f,T,_,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function m0(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,xo),i.getVertexPosition(l,vo),i.getVertexPosition(c,_o);let h=m0(i,e,t,n,xo,vo,_o,rf);if(h){let f=new V;os.getBarycoord(rf,xo,vo,_o,f),s&&(h.uv=os.getInterpolatedAttribute(s,o,l,c,f,new Ie)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,l,c,f,new Ie)),a&&(h.normal=os.getInterpolatedAttribute(a,o,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};os.getNormal(xo,vo,_o,u.normal),h.face=u,h.barycoord=f}return h}var oi=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(v,p,m,T,_,M,P,A,R,L,k){let x=M/R,w=P/L,F=M/2,C=P/2,B=A/2,N=R+1,b=L+1,U=0,D=0,Q=new V;for(let G=0;G<b;G++){let ae=G*w-C;for(let we=0;we<N;we++){let Me=we*x-F;Q[v]=Me*T,Q[p]=ae*_,Q[m]=B,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(we/R),f.push(1-G/L),U+=1}}for(let G=0;G<L;G++)for(let ae=0;ae<R;ae++){let we=u+ae+N*G,Me=u+ae+N*(G+1),$=u+(ae+1)+N*(G+1),se=u+(ae+1)+N*G;l.push(we,Me,se),l.push(Me,$,se),D+=6}o.addGroup(d,D,k),d+=D,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function g0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var x0={clone:Ar,merge:Rn},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nl=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new V,af=new Ie,of=new Ie,dn=class extends nl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xh*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,af,of),t.subVectors(of,af)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,lr=1,Mh=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(or,lr,e,t);s.layers=this.layers,this.add(s);let r=new dn(or,lr,e,t);r.layers=this.layers,this.add(r);let a=new dn(or,lr,e,t);a.layers=this.layers,this.add(a);let o=new dn(or,lr,e,t);o.layers=this.layers,this.add(o);let l=new dn(or,lr,e,t);l.layers=this.layers,this.add(l);let c=new dn(or,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},il=class extends Un{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:br,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bh=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new il(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ls});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=mn),new Mh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xc=new V,y0=new V,M0=new ft,Ui=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||M0.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Bi,So=new V,ya=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],T=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,p-d,M-m).normalize(),n[1].setComponents(l+r,u+c,p+d,M+m).normalize(),n[2].setComponents(l+a,u+h,p+g,M+T).normalize(),n[3].setComponents(l-a,u-h,p-g,M-T).normalize(),n[4].setComponents(l-o,u-f,p-v,M-_).normalize(),t===Ni)n[5].setComponents(l+o,u+f,p+v,M+_).normalize();else if(t===Jo)n[5].setComponents(o,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wn=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let T=m*u-a;for(let _=0;_<c;_++){let M=_*f-r;g.push(M,-T,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let _=T+c*m,M=T+c*(m+1),P=T+1+c*(m+1),A=T+1+c*m;d.push(_,M,A),d.push(M,P,A)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,F0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,O0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,q0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Z0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,e1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:E0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:V0,color_fragment:H0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:$0,emissivemap_fragment:K0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:Sm,lights_fragment_end:wm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Bm,normal_fragment_begin:km,normal_fragment_maps:Vm,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:_g,uv_vertex:yg,worldpos_vertex:Mg,background_vert:bg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Eg,depth_vert:Cg,depth_frag:Rg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:$g,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:e1,sprite_frag:t1},Be={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},mi={basic:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Rn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Rn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ke(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Rn([Be.points,Be.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Rn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Rn([Be.common,Be.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Rn([Be.sprite,Be.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Rn([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Rn([Be.lights,Be.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};mi.physical={uniforms:Rn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var wo={r:0,b:0,g:0},Ts=new Nn,n1=new Mt;function i1(i,e,t,n,s,r,a){let o=new Ke(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:e).get(_)),_}function v(T){let _=!1,M=g(T);M===null?m(o,l):M&&M.isColor&&(m(M,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Tl)?(h===void 0&&(h=new It(new oi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ar(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(_.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Ts)),h.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Wt,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new It(new wn(2,2),new $t({name:"BackgroundMaterial",uniforms:Ar(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,_){T.getRGB(wo,cd(i)),n.buffers.color.setClear(wo.r,wo.g,wo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:v,addToRenderList:p}}function s1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,w,F,C,B){let N=!1,b=f(C,F,w);r!==b&&(r=b,c(r.object)),N=d(x,C,F,B),N&&g(x,C,F,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(x,w,F,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,w,F){let C=F.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let N=B[w.id];N===void 0&&(N={},B[w.id]=N);let b=N[C];return b===void 0&&(b=u(l()),N[C]=b),b}function u(x){let w=[],F=[],C=[];for(let B=0;B<t;B++)w[B]=0,F[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:F,attributeDivisors:C,object:x,attributes:{},index:null}}function d(x,w,F,C){let B=r.attributes,N=w.attributes,b=0,U=F.getAttributes();for(let D in U)if(U[D].location>=0){let G=B[D],ae=N[D];if(ae===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),G===void 0||G.attribute!==ae||ae&&G.data!==ae.data)return!0;b++}return r.attributesNum!==b||r.index!==C}function g(x,w,F,C){let B={},N=w.attributes,b=0,U=F.getAttributes();for(let D in U)if(U[D].location>=0){let G=N[D];G===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(G=x.instanceColor));let ae={};ae.attribute=G,G&&G.data&&(ae.data=G.data),B[D]=ae,b++}r.attributes=B,r.attributesNum=b,r.index=C}function v(){let x=r.newAttributes;for(let w=0,F=x.length;w<F;w++)x[w]=0}function p(x){m(x,0)}function m(x,w){let F=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;F[x]=1,C[x]===0&&(i.enableVertexAttribArray(x),C[x]=1),B[x]!==w&&(i.vertexAttribDivisor(x,w),B[x]=w)}function T(){let x=r.newAttributes,w=r.enabledAttributes;for(let F=0,C=w.length;F<C;F++)w[F]!==x[F]&&(i.disableVertexAttribArray(F),w[F]=0)}function _(x,w,F,C,B,N,b){b===!0?i.vertexAttribIPointer(x,w,F,B,N):i.vertexAttribPointer(x,w,F,C,B,N)}function M(x,w,F,C){v();let B=C.attributes,N=F.getAttributes(),b=w.defaultAttributeValues;for(let U in N){let D=N[U];if(D.location>=0){let Q=B[U];if(Q===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let G=Q.normalized,ae=Q.itemSize,we=e.get(Q);if(we===void 0)continue;let Me=we.buffer,$=we.type,se=we.bytesPerElement,xe=$===i.INT||$===i.UNSIGNED_INT||Q.gpuType===iu;if(Q.isInterleavedBufferAttribute){let ge=Q.data,_e=ge.stride,oe=Q.offset;if(ge.isInstancedInterleavedBuffer){for(let fe=0;fe<D.locationSize;fe++)m(D.location+fe,ge.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let fe=0;fe<D.locationSize;fe++)p(D.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let fe=0;fe<D.locationSize;fe++)_(D.location+fe,ae/D.locationSize,$,G,_e*se,(oe+ae/D.locationSize*fe)*se,xe)}else{if(Q.isInstancedBufferAttribute){for(let ge=0;ge<D.locationSize;ge++)m(D.location+ge,Q.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<D.locationSize;ge++)p(D.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let ge=0;ge<D.locationSize;ge++)_(D.location+ge,ae/D.locationSize,$,G,ae*se,ae/D.locationSize*ge*se,xe)}}else if(b!==void 0){let G=b[U];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(D.location,G);break;case 3:i.vertexAttrib3fv(D.location,G);break;case 4:i.vertexAttrib4fv(D.location,G);break;default:i.vertexAttrib1fv(D.location,G)}}}}T()}function P(){L();for(let x in n){let w=n[x];for(let F in w){let C=w[F];for(let B in C)h(C[B].object),delete C[B];delete w[F]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let F in w){let C=w[F];for(let B in C)h(C[B].object),delete C[B];delete w[F]}delete n[x.id]}function R(x){for(let w in n){let F=n[w];if(F[x.id]===void 0)continue;let C=F[x.id];for(let B in C)h(C[B].object),delete C[B];delete F[x.id]}}function L(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:k,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:T}}function r1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v];for(let v=0;v<u.length;v++)t.update(g,n,u[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function a1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ri&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vi&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(u===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:P,maxSamples:A}}function o1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ui,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,_=T*4,M=m.clippingState||null;l.value=M,M=h(g,u,_,d);for(let P=0;P!==_;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,M=d;_!==v;++_,M+=4)a.copy(f[_]).applyMatrix4(T,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function l1(i){let e=new WeakMap;function t(a,o){return o===kc?a.mapping=br:o===Vc&&(a.mapping=Sr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kc||o===Vc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new bh(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Er=class extends nl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mr=4,lf=[.125,.215,.35,.446,.526,.582],Rs=20,vc=new Er,cf=new Ke,_c=null,yc=0,Mc=0,bc=!1,Es=(1+Math.sqrt(5))/2,cr=1/Es,hf=[new V(-Es,cr,0),new V(Es,cr,0),new V(-cr,0,Es),new V(cr,0,Es),new V(0,Es,-cr),new V(0,Es,cr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){_c=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,yc,Mc),this._renderer.xr.enabled=bc,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Fs,format:ri,colorSpace:_i,depthBuffer:!1},s=uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=h1(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,n,s){let o=new dn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(cf),h.toneMapping=cs,h.autoClear=!1;let d=new tn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new It(new oi,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(cf),v=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;To(s,T*_,m>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===br||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;To(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hf[(s-r-1)%hf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new It(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Rs;p>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rs}`);let m=[],T=0;for(let R=0;R<Rs;++R){let L=R/v,k=Math.exp(-L*L/2);m.push(k),R===0?T+=k:R<p&&(T+=2*k)}for(let R=0;R<m.length;R++)m[R]=m[R]/T;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let M=this._sizeLods[s],P=3*M*(s>_-mr?s-_+mr:0),A=4*(this._cubeSize-M);To(t,P,A,3*M,2*M),l.setRenderTarget(t),l.render(f,vc)}};function c1(i){let e=[],t=[],n=[],s=i,r=i-mr+1+lf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-mr?l=lf[a-i+mr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,p=2,m=1,T=new Float32Array(v*g*d),_=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,L=A>2?0:-1,k=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];T.set(k,v*g*A),_.set(u,p*g*A);let x=[A,A,A,A,A,A];M.set(x,m*g*A)}let P=new zt;P.setAttribute("position",new Ot(T,v)),P.setAttribute("uv",new Ot(_,p)),P.setAttribute("faceIndex",new Ot(M,m)),e.push(P),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uf(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function h1(i,e,t){let n=new Float32Array(Rs),s=new V(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function ff(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function df(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function hu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===kc||l===Vc,h=l===br||l===Sr;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new sl(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new sl(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let v=d[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let T=d.array;v=d.version;for(let _=0,M=T.length;_<M;_+=3){let P=T[_+0],A=T[_+1],R=T[_+2];u.push(P,A,A,R,R,P)}}else if(g!==void 0){let T=g.array;v=g.version;for(let _=0,M=T.length/3-1;_<M;_+=3){let P=_+0,A=_+1,R=_+2;u.push(P,A,A,R,R,P)}}else return;let p=new(od(u)?tl:el)(u,1);p.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function p1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function f(u,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let m=0;for(let T=0;T<g;T++)m+=d[T];for(let T=0;T<v.length;T++)t.update(m,n,v[T])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function m1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let k=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*P*4*f),R=new jo(A,M,P,f);R.type=vi,R.needsUpdate=!0;let L=_*4;for(let x=0;x<f;x++){let w=p[x],F=m[x],C=T[x],B=M*P*4*x;for(let N=0;N<w.count;N++){let b=N*L;d===!0&&(s.fromBufferAttribute(w,N),A[B+b+0]=s.x,A[B+b+1]=s.y,A[B+b+2]=s.z,A[B+b+3]=0),g===!0&&(s.fromBufferAttribute(F,N),A[B+b+4]=s.x,A[B+b+5]=s.y,A[B+b+6]=s.z,A[B+b+7]=0),v===!0&&(s.fromBufferAttribute(C,N),A[B+b+8]=s.x,A[B+b+9]=s.y,A[B+b+10]=s.z,A[B+b+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Ie(M,P)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function x1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Cr=class extends Un{constructor(e,t,n,s,r,a,o,l,c,h=vr){if(h!==vr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=Oi),n===void 0&&h===Tr&&(n=wr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ud=new Un,pf=new Cr(1,1),fd=new jo,dd=new yh,pd=new il,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),_f=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),on(t,n)}}function S1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),on(t,n)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),on(t,n)}}function T1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pf.compareFunction=ad,r=pf):r=ud,t.setTexture2D(e||r,s)}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function N1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function F1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function O1(i){switch(i){case 5126:return v1;case 35664:return _1;case 35665:return y1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return E1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function z1(i,e){i.uniform1fv(this.addr,e)}function B1(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function k1(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function V1(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function H1(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G1(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W1(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X1(i,e){i.uniform1iv(this.addr,e)}function q1(i,e){i.uniform2iv(this.addr,e)}function Y1(i,e){i.uniform3iv(this.addr,e)}function Z1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function $1(i,e){i.uniform2uiv(this.addr,e)}function K1(i,e){i.uniform3uiv(this.addr,e)}function j1(i,e){i.uniform4uiv(this.addr,e)}function Q1(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ud,r[a])}function ex(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dd,r[a])}function tx(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pd,r[a])}function nx(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function ix(i){switch(i){case 5126:return z1;case 35664:return B1;case 35665:return k1;case 35666:return V1;case 35674:return H1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O1(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function sx(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yf(t,c===void 0?new Sh(o,i,e):new wh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Th(o),yf(t,f)),t=f}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);sx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rx=37297,ax=0;function ox(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function lx(i){let e=Dt.getPrimaries(Dt.workingColorSpace),t=Dt.getPrimaries(i),n;switch(e===t?n="":e===Zo&&t===Yo?n="LinearDisplayP3ToLinearSRGB":e===Yo&&t===Zo&&(n="LinearSRGBToLinearDisplayP3"),i){case _i:case El:return[n,"LinearTransferOETF"];case Yt:case cu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ox(i.getShaderSource(e),a)}else return s}function cx(i,e){let t=lx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function hx(i,e){let t;switch(e){case Up:t="Linear";break;case Np:t="Reinhard";break;case Fp:t="Cineon";break;case Op:t="ACESFilmic";break;case Bp:t="AgX";break;case kp:t="Neutral";break;case zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ao=new V;function ux(){Dt.getLuminanceCoefficients(Ao);let i=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function da(i){return i!==""}function Sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(mx,xx)}var gx=new Map;function xx(i,e){let t=gt[e];if(t===void 0){let n=gx.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(vx,_x)}function _x(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Mx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Sr:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function Sx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Lp:e="ENVMAP_BLENDING_MIX";break;case Dp:e="ENVMAP_BLENDING_ADD";break}return e}function wx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yx(t),c=Mx(t),h=bx(t),f=Sx(t),u=wx(t),d=fx(t),g=dx(r),v=s.createProgram(),p,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),m.length>0&&(m+=`
`)):(p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?gt.tonemapping_pars_fragment:"",t.toneMapping!==cs?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=Ah(a),a=Sf(a,t),a=wf(a,t),o=Ah(o),o=Sf(o,t),o=wf(o,t),a=Tf(a),o=Tf(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=T+p+a,M=T+m+o,P=Mf(s,s.VERTEX_SHADER,_),A=Mf(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(w){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),C=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(A).trim(),N=!0,b=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{let U=bf(s,P,"vertex"),D=bf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+U+`
`+D)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(C===""||B==="")&&(b=!1);b&&(w.diagnostics={runnable:N,programLog:F,vertexShader:{log:C,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(P),s.deleteShader(A),L=new yr(s,v),k=px(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let k;this.getAttributes=function(){return k===void 0&&R(this),k};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,rx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var Ax=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Ex(i,e,t,n,s,r,a){let o=new Qo,l=new Eh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,d=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,F,C,B){let N=C.fog,b=B.geometry,U=x.isMeshStandardMaterial?C.environment:null,D=(x.isMeshStandardMaterial?t:e).get(x.envMap||U),Q=D&&D.mapping===Tl?D.image.height:null,G=v[x.type];x.precision!==null&&(g=s.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let ae=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,we=ae!==void 0?ae.length:0,Me=0;b.morphAttributes.position!==void 0&&(Me=1),b.morphAttributes.normal!==void 0&&(Me=2),b.morphAttributes.color!==void 0&&(Me=3);let $,se,xe,ge;if(G){let Qt=mi[G];$=Qt.vertexShader,se=Qt.fragmentShader}else $=x.vertexShader,se=x.fragmentShader,l.update(x),xe=l.getVertexShaderID(x),ge=l.getFragmentShaderID(x);let _e=i.getRenderTarget(),oe=B.isInstancedMesh===!0,fe=B.isBatchedMesh===!0,Ae=!!x.map,q=!!x.matcap,E=!!D,me=!!x.aoMap,ce=!!x.lightMap,ne=!!x.bumpMap,ie=!!x.normalMap,Se=!!x.displacementMap,Y=!!x.emissiveMap,S=!!x.metalnessMap,y=!!x.roughnessMap,O=x.anisotropy>0,X=x.clearcoat>0,z=x.dispersion>0,K=x.iridescence>0,Ce=x.sheen>0,Re=x.transmission>0,Le=O&&!!x.anisotropyMap,et=X&&!!x.clearcoatMap,Te=X&&!!x.clearcoatNormalMap,ke=X&&!!x.clearcoatRoughnessMap,$e=K&&!!x.iridescenceMap,je=K&&!!x.iridescenceThicknessMap,Ve=Ce&&!!x.sheenColorMap,pt=Ce&&!!x.sheenRoughnessMap,ht=!!x.specularMap,ut=!!x.specularColorMap,J=!!x.specularIntensityMap,ze=Re&&!!x.transmissionMap,de=Re&&!!x.thicknessMap,be=!!x.gradientMap,Z=!!x.alphaMap,ye=x.alphaTest>0,it=!!x.alphaHash,Bt=!!x.extensions,kt=cs;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(kt=i.toneMapping);let rt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:se,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:fe,batchingColor:fe&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:_i,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:q,envMap:E,envMapMode:E&&D.mapping,envMapCubeUVHeight:Q,aoMap:me,lightMap:ce,bumpMap:ne,normalMap:ie,displacementMap:d&&Se,emissiveMap:Y,normalMapObjectSpace:ie&&x.normalMapType===Wp,normalMapTangentSpace:ie&&x.normalMapType===Al,metalnessMap:S,roughnessMap:y,anisotropy:O,anisotropyMap:Le,clearcoat:X,clearcoatMap:et,clearcoatNormalMap:Te,clearcoatRoughnessMap:ke,dispersion:z,iridescence:K,iridescenceMap:$e,iridescenceThicknessMap:je,sheen:Ce,sheenColorMap:Ve,sheenRoughnessMap:pt,specularMap:ht,specularColorMap:ut,specularIntensityMap:J,transmission:Re,transmissionMap:ze,thicknessMap:de,gradientMap:be,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:Z,alphaTest:ye,alphaHash:it,combine:x.combine,mapUv:Ae&&p(x.map.channel),aoMapUv:me&&p(x.aoMap.channel),lightMapUv:ce&&p(x.lightMap.channel),bumpMapUv:ne&&p(x.bumpMap.channel),normalMapUv:ie&&p(x.normalMap.channel),displacementMapUv:Se&&p(x.displacementMap.channel),emissiveMapUv:Y&&p(x.emissiveMap.channel),metalnessMapUv:S&&p(x.metalnessMap.channel),roughnessMapUv:y&&p(x.roughnessMap.channel),anisotropyMapUv:Le&&p(x.anisotropyMap.channel),clearcoatMapUv:et&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:je&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(x.sheenRoughnessMap.channel),specularMapUv:ht&&p(x.specularMap.channel),specularColorMapUv:ut&&p(x.specularColorMap.channel),specularIntensityMapUv:J&&p(x.specularIntensityMap.channel),transmissionMapUv:ze&&p(x.transmissionMap.channel),thicknessMapUv:de&&p(x.thicknessMap.channel),alphaMapUv:Z&&p(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(ie||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!b.attributes.uv&&(Ae||Z),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&Dt.getTransfer(x.map.colorSpace)===Wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function T(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(_(w,x),M(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function _(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function M(x,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),x.push(o.mask)}function P(x){let w=v[x.type],F;if(w){let C=mi[w];F=x0.clone(C.uniforms)}else F=x.uniforms;return F}function A(x,w){let F;for(let C=0,B=h.length;C<B;C++){let N=h[C];if(N.cacheKey===w){F=N,++F.usedTimes;break}}return F===void 0&&(F=new Tx(i,w,x,r),h.push(F)),F}function R(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),x.destroy()}}function L(x){l.remove(x)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:T,getUniforms:P,acquireProgram:A,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:k}}function Cx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,g,v,p){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=p),e++,m}function o(f,u,d,g,v,p){let m=a(f,u,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,u,d,g,v,p){let m=a(f,u,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||Rx),n.length>1&&n.sort(u||Ef),s.length>1&&s.sort(u||Ef)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Px(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cf,i.set(n,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dx=0;function Ux(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nx(i){let e=new Ix,t=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Mt,a=new Mt;function o(c){let h=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,T=0,_=0,M=0,P=0,A=0,R=0;c.sort(Ux);for(let k=0,x=c.length;k<x;k++){let w=c[k],F=w.color,C=w.intensity,B=w.distance,N=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=F.r*C,f+=F.g*C,u+=F.b*C;else if(w.isLightProbe){for(let b=0;b<9;b++)n.probe[b].addScaledVector(w.sh.coefficients[b],C);R++}else if(w.isDirectionalLight){let b=e.get(w);if(b.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U=w.shadow,D=t.get(w);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=w.shadow.matrix,T++}n.directional[d]=b,d++}else if(w.isSpotLight){let b=e.get(w);b.position.setFromMatrixPosition(w.matrixWorld),b.color.copy(F).multiplyScalar(C),b.distance=B,b.coneCos=Math.cos(w.angle),b.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),b.decay=w.decay,n.spot[v]=b;let U=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,U.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[v]=U.matrix,w.castShadow){let D=t.get(w);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=N,M++}v++}else if(w.isRectAreaLight){let b=e.get(w);b.color.copy(F).multiplyScalar(C),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=b,p++}else if(w.isPointLight){let b=e.get(w);if(b.color.copy(w.color).multiplyScalar(w.intensity),b.distance=w.distance,b.decay=w.decay,w.castShadow){let U=w.shadow,D=t.get(w);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,D.shadowCameraNear=U.camera.near,D.shadowCameraFar=U.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=w.shadow.matrix,_++}n.point[g]=b,g++}else if(w.isHemisphereLight){let b=e.get(w);b.skyColor.copy(w.color).multiplyScalar(C),b.groundColor.copy(w.groundColor).multiplyScalar(C),n.hemi[m]=b,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==T||L.numPointShadows!==_||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=T,L.numPointShadows=_,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=R,n.version=Dx++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let _=c[m];if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Rf(i){let e=new Nx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Fx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rf(i),e.set(s,[o])):r>=a.length?(o=new Rf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rh=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ph=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bx(i,e,t){let n=new ya,s=new Ie,r=new Ie,a=new wt,o=new Rh({depthPacking:Gp}),l=new Ph,c={},h=t.maxTextureSize,f={[hs]:Sn,[Sn]:hs,[xt]:xt},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Ox,fragmentShader:zx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let m=this.type;this.render=function(A,R,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let k=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ls),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=m!==Di&&this.type===Di,B=m===Di&&this.type!==Di;for(let N=0,b=A.length;N<b;N++){let U=A[N],D=U.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Q=D.getFrameExtents();if(s.multiply(Q),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,D.mapSize.y=r.y)),D.map===null||C===!0||B===!0){let ae=this.type!==Di?{minFilter:Dn,magFilter:Dn}:{};D.map!==null&&D.map.dispose(),D.map=new kn(s.x,s.y,ae),D.map.texture.name=U.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let G=D.getViewportCount();for(let ae=0;ae<G;ae++){let we=D.getViewport(ae);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),F.viewport(a),D.updateMatrices(U,ae),n=D.getFrustum(),M(R,L,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===Di&&T(D,L),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,x,w)};function T(A,R){let L=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,d,v,null)}function _(A,R,L,k){let x=null,w=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)x=w;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=x.uuid,C=R.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let N=B[C];N===void 0&&(N=x.clone(),B[C]=N,R.addEventListener("dispose",P)),x=N}if(x.visible=R.visible,x.wireframe=R.wireframe,k===Di?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:f[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=i.properties.get(x);F.light=L}return x}function M(A,R,L,k,x){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let C=e.update(A),B=A.material;if(Array.isArray(B)){let N=C.groups;for(let b=0,U=N.length;b<U;b++){let D=N[b],Q=B[D.materialIndex];if(Q&&Q.visible){let G=_(A,Q,k,x);A.onBeforeShadow(i,A,R,L,C,G,D),i.renderBufferDirect(L,null,C,G,A,D),A.onAfterShadow(i,A,R,L,C,G,D)}}}else if(B.visible){let N=_(A,B,k,x);A.onBeforeShadow(i,A,R,L,C,N,null),i.renderBufferDirect(L,null,C,N,A,null),A.onAfterShadow(i,A,R,L,C,N,null)}}let F=A.children;for(let C=0,B=F.length;C<B;C++)M(F[C],R,L,k,x)}function P(A){A.target.removeEventListener("dispose",P);for(let L in c){let k=c[L],x=A.target.uuid;x in k&&(k[x].dispose(),delete k[x])}}}var kx={[Dc]:Uc,[Nc]:zc,[Fc]:Bc,[Mr]:Oc,[Uc]:Dc,[zc]:Nc,[Bc]:Fc,[Oc]:Mr};function Vx(i){function e(){let J=!1,ze=new wt,de=null,be=new wt(0,0,0,0);return{setMask:function(Z){de!==Z&&!J&&(i.colorMask(Z,Z,Z,Z),de=Z)},setLocked:function(Z){J=Z},setClear:function(Z,ye,it,Bt,kt){kt===!0&&(Z*=Bt,ye*=Bt,it*=Bt),ze.set(Z,ye,it,Bt),be.equals(ze)===!1&&(i.clearColor(Z,ye,it,Bt),be.copy(ze))},reset:function(){J=!1,de=null,be.set(-1,0,0,0)}}}function t(){let J=!1,ze=!1,de=null,be=null,Z=null;return{setReversed:function(ye){ze=ye},setTest:function(ye){ye?xe(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ye){de!==ye&&!J&&(i.depthMask(ye),de=ye)},setFunc:function(ye){if(ze&&(ye=kx[ye]),be!==ye){switch(ye){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ye}},setLocked:function(ye){J=ye},setClear:function(ye){Z!==ye&&(i.clearDepth(ye),Z=ye)},reset:function(){J=!1,de=null,be=null,Z=null}}}function n(){let J=!1,ze=null,de=null,be=null,Z=null,ye=null,it=null,Bt=null,kt=null;return{setTest:function(rt){J||(rt?xe(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(rt){ze!==rt&&!J&&(i.stencilMask(rt),ze=rt)},setFunc:function(rt,Qt,Xn){(de!==rt||be!==Qt||Z!==Xn)&&(i.stencilFunc(rt,Qt,Xn),de=rt,be=Qt,Z=Xn)},setOp:function(rt,Qt,Xn){(ye!==rt||it!==Qt||Bt!==Xn)&&(i.stencilOp(rt,Qt,Xn),ye=rt,it=Qt,Bt=Xn)},setLocked:function(rt){J=rt},setClear:function(rt){kt!==rt&&(i.clearStencil(rt),kt=rt)},reset:function(){J=!1,ze=null,de=null,be=null,Z=null,ye=null,it=null,Bt=null,kt=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,u=[],d=null,g=!1,v=null,p=null,m=null,T=null,_=null,M=null,P=null,A=new Ke(0,0,0),R=0,L=!1,k=null,x=null,w=null,F=null,C=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,b=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(b=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=b>=1):U.indexOf("OpenGL ES")!==-1&&(b=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=b>=2);let D=null,Q={},G=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),we=new wt().fromArray(G),Me=new wt().fromArray(ae);function $(J,ze,de,be){let Z=new Uint8Array(4),ye=i.createTexture();i.bindTexture(J,ye),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<de;it++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(ze+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return ye}let se={};se[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),r.setFunc(Mr),ce(!1),ne(Fu),xe(i.CULL_FACE),E(ls);function xe(J){c[J]!==!0&&(i.enable(J),c[J]=!0)}function ge(J){c[J]!==!1&&(i.disable(J),c[J]=!1)}function _e(J,ze){return h[J]!==ze?(i.bindFramebuffer(J,ze),h[J]=ze,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ze),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function oe(J,ze){let de=u,be=!1;if(J){de=f.get(ze),de===void 0&&(de=[],f.set(ze,de));let Z=J.textures;if(de.length!==Z.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,it=Z.length;ye<it;ye++)de[ye]=i.COLOR_ATTACHMENT0+ye;de.length=Z.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function fe(J){return d!==J?(i.useProgram(J),d=J,!0):!1}let Ae={[Cs]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};Ae[xp]=i.MIN,Ae[vp]=i.MAX;let q={[_p]:i.ZERO,[yp]:i.ONE,[Mp]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Tp]:i.DST_COLOR,[Sp]:i.DST_ALPHA,[bp]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Ap]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function E(J,ze,de,be,Z,ye,it,Bt,kt,rt){if(J===ls){g===!0&&(ge(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),J!==pp){if(J!==v||rt!==L){if((p!==Cs||_!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,_=Cs),rt)switch(J){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}m=null,T=null,M=null,P=null,A.set(0,0,0),R=0,v=J,L=rt}return}Z=Z||ze,ye=ye||de,it=it||be,(ze!==p||Z!==_)&&(i.blendEquationSeparate(Ae[ze],Ae[Z]),p=ze,_=Z),(de!==m||be!==T||ye!==M||it!==P)&&(i.blendFuncSeparate(q[de],q[be],q[ye],q[it]),m=de,T=be,M=ye,P=it),(Bt.equals(A)===!1||kt!==R)&&(i.blendColor(Bt.r,Bt.g,Bt.b,kt),A.copy(Bt),R=kt),v=J,L=!1}function me(J,ze){J.side===xt?ge(i.CULL_FACE):xe(i.CULL_FACE);let de=J.side===Sn;ze&&(de=!de),ce(de),J.blending===xr&&J.transparent===!1?E(ls):E(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),s.setMask(J.colorWrite);let be=J.stencilWrite;a.setTest(be),be&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Se(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(J){k!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),k=J)}function ne(J){J!==up?(xe(i.CULL_FACE),J!==x&&(J===Fu?i.cullFace(i.BACK):J===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),x=J}function ie(J){J!==w&&(N&&i.lineWidth(J),w=J)}function Se(J,ze,de){J?(xe(i.POLYGON_OFFSET_FILL),(F!==ze||C!==de)&&(i.polygonOffset(ze,de),F=ze,C=de)):ge(i.POLYGON_OFFSET_FILL)}function Y(J){J?xe(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function S(J){J===void 0&&(J=i.TEXTURE0+B-1),D!==J&&(i.activeTexture(J),D=J)}function y(J,ze,de){de===void 0&&(D===null?de=i.TEXTURE0+B-1:de=D);let be=Q[de];be===void 0&&(be={type:void 0,texture:void 0},Q[de]=be),(be.type!==J||be.texture!==ze)&&(D!==de&&(i.activeTexture(de),D=de),i.bindTexture(J,ze||se[J]),be.type=J,be.texture=ze)}function O(){let J=Q[D];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Te(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $e(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function je(J){we.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),we.copy(J))}function Ve(J){Me.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Me.copy(J))}function pt(J,ze){let de=l.get(ze);de===void 0&&(de=new WeakMap,l.set(ze,de));let be=de.get(J);be===void 0&&(be=i.getUniformBlockIndex(ze,J.name),de.set(J,be))}function ht(J,ze){let be=l.get(ze).get(J);o.get(ze)!==be&&(i.uniformBlockBinding(ze,be,J.__bindingPointIndex),o.set(ze,be))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},D=null,Q={},h={},f=new WeakMap,u=[],d=null,g=!1,v=null,p=null,m=null,T=null,_=null,M=null,P=null,A=new Ke(0,0,0),R=0,L=!1,k=null,x=null,w=null,F=null,C=null,we.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:xe,disable:ge,bindFramebuffer:_e,drawBuffers:oe,useProgram:fe,setBlending:E,setMaterial:me,setFlipSided:ce,setCullFace:ne,setLineWidth:ie,setPolygonOffset:Se,setScissorTest:Y,activeTexture:S,bindTexture:y,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:z,texImage2D:ke,texImage3D:$e,updateUBOMapping:pt,uniformBlockBinding:ht,texStorage2D:et,texStorage3D:Te,texSubImage2D:K,texSubImage3D:Ce,compressedTexSubImage2D:Re,compressedTexSubImage3D:Le,scissor:je,viewport:Ve,reset:ut}}function Pf(i,e,t,n){let s=Hx(n);switch(t){case ed:return i*e;case nd:return i*e;case id:return i*e*2;case Os:return i*e/s.components*s.byteLength;case au:return i*e/s.components*s.byteLength;case sd:return i*e*2/s.components*s.byteLength;case ou:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case lu:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rd:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(i){switch(i){case ai:case Kf:return{byteLength:1,components:1};case va:case jf:case Fs:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case Oi:case iu:case vi:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,y){return d?new OffscreenCanvas(S,y):$o("canvas")}function v(S,y,O){let X=1,z=Y(S);if((z.width>O||z.height>O)&&(X=O/Math.max(z.width,z.height)),X<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let K=Math.floor(X*z.width),Ce=Math.floor(X*z.height);f===void 0&&(f=g(K,Ce));let Re=y?g(K,Ce):f;return Re.width=K,Re.height=Ce,Re.getContext("2d").drawImage(S,0,0,K,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+Ce+")."),Re}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),S;return S}function p(S){return S.generateMipmaps&&S.minFilter!==Dn&&S.minFilter!==mn}function m(S){i.generateMipmap(S)}function T(S,y,O,X,z=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=y;if(y===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),y===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),y===i.RGBA){let Ce=z?qo:Dt.getTransfer(X);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=Ce===Wt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(S,y){let O;return S?y===null||y===Oi||y===wr?O=i.DEPTH24_STENCIL8:y===vi?O=i.DEPTH32F_STENCIL8:y===va&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Oi||y===wr?O=i.DEPTH_COMPONENT24:y===vi?O=i.DEPTH_COMPONENT32F:y===va&&(O=i.DEPTH_COMPONENT16),O}function M(S,y){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Dn&&S.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function P(S){let y=S.target;y.removeEventListener("dispose",P),R(y),y.isVideoTexture&&h.delete(y)}function A(S){let y=S.target;y.removeEventListener("dispose",A),k(y)}function R(S){let y=n.get(S);if(y.__webglInit===void 0)return;let O=S.source,X=u.get(O);if(X){let z=X[y.__cacheKey];z.usedTimes--,z.usedTimes===0&&L(S),Object.keys(X).length===0&&u.delete(O)}n.remove(S)}function L(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let O=S.source,X=u.get(O);delete X[y.__cacheKey],a.memory.textures--}function k(S){let y=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let z=0;z<y.__webglFramebuffer[X].length;z++)i.deleteFramebuffer(y.__webglFramebuffer[X][z]);else i.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)i.deleteFramebuffer(y.__webglFramebuffer[X]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=S.textures;for(let X=0,z=O.length;X<z;X++){let K=n.get(O[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(O[X])}n.remove(S)}let x=0;function w(){x=0}function F(){let S=x;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),x+=1,S}function C(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function B(S,y){let O=n.get(S);if(S.isVideoTexture&&ie(S),S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(O,S,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function N(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){Me(O,S,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function b(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){Me(O,S,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function U(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){$(O,S,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let D={[Pn]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},Q={[Dn]:i.NEAREST,[Vp]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},G={[Xp]:i.NEVER,[Kp]:i.ALWAYS,[qp]:i.LESS,[ad]:i.LEQUAL,[Yp]:i.EQUAL,[$p]:i.GEQUAL,[Zp]:i.GREATER,[Jp]:i.NOTEQUAL};function ae(S,y){if(y.type===vi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Yl||y.magFilter===ro||y.magFilter===xi||y.minFilter===mn||y.minFilter===Yl||y.minFilter===ro||y.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,D[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,D[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,D[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Q[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Q[y.minFilter]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,G[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dn||y.minFilter!==ro&&y.minFilter!==xi||y.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function we(S,y){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",P));let X=y.source,z=u.get(X);z===void 0&&(z={},u.set(X,z));let K=C(y);if(K!==S.__cacheKey){z[K]===void 0&&(z[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),z[K].usedTimes++;let Ce=z[S.__cacheKey];Ce!==void 0&&(z[S.__cacheKey].usedTimes--,Ce.usedTimes===0&&L(y)),S.__cacheKey=K,S.__webglTexture=z[K].texture}return O}function Me(S,y,O){let X=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=i.TEXTURE_3D);let z=we(S,y),K=y.source;t.bindTexture(X,S.__webglTexture,i.TEXTURE0+O);let Ce=n.get(K);if(K.version!==Ce.__version||z===!0){t.activeTexture(i.TEXTURE0+O);let Re=Dt.getPrimaries(Dt.workingColorSpace),Le=y.colorSpace===as?null:Dt.getPrimaries(y.colorSpace),et=y.colorSpace===as||Re===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Te=v(y.image,!1,s.maxTextureSize);Te=Se(y,Te);let ke=r.convert(y.format,y.colorSpace),$e=r.convert(y.type),je=T(y.internalFormat,ke,$e,y.colorSpace,y.isVideoTexture);ae(X,y);let Ve,pt=y.mipmaps,ht=y.isVideoTexture!==!0,ut=Ce.__version===void 0||z===!0,J=K.dataReady,ze=M(y,Te);if(y.isDepthTexture)je=_(y.format===Tr,y.type),ut&&(ht?t.texStorage2D(i.TEXTURE_2D,1,je,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,je,Te.width,Te.height,0,ke,$e,null));else if(y.isDataTexture)if(pt.length>0){ht&&ut&&t.texStorage2D(i.TEXTURE_2D,ze,je,pt[0].width,pt[0].height);for(let de=0,be=pt.length;de<be;de++)Ve=pt[de],ht?J&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,ke,$e,Ve.data):t.texImage2D(i.TEXTURE_2D,de,je,Ve.width,Ve.height,0,ke,$e,Ve.data);y.generateMipmaps=!1}else ht?(ut&&t.texStorage2D(i.TEXTURE_2D,ze,je,Te.width,Te.height),J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te.width,Te.height,ke,$e,Te.data)):t.texImage2D(i.TEXTURE_2D,0,je,Te.width,Te.height,0,ke,$e,Te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ht&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,je,pt[0].width,pt[0].height,Te.depth);for(let de=0,be=pt.length;de<be;de++)if(Ve=pt[de],y.format!==ri)if(ke!==null)if(ht){if(J)if(y.layerUpdates.size>0){let Z=Pf(Ve.width,Ve.height,y.format,y.type);for(let ye of y.layerUpdates){let it=Ve.data.subarray(ye*Z/Ve.data.BYTES_PER_ELEMENT,(ye+1)*Z/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,ye,Ve.width,Ve.height,1,ke,it,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Te.depth,ke,Ve.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,je,Ve.width,Ve.height,Te.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?J&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Te.depth,ke,$e,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,je,Ve.width,Ve.height,Te.depth,0,ke,$e,Ve.data)}else{ht&&ut&&t.texStorage2D(i.TEXTURE_2D,ze,je,pt[0].width,pt[0].height);for(let de=0,be=pt.length;de<be;de++)Ve=pt[de],y.format!==ri?ke!==null?ht?J&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,ke,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,de,je,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?J&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,ke,$e,Ve.data):t.texImage2D(i.TEXTURE_2D,de,je,Ve.width,Ve.height,0,ke,$e,Ve.data)}else if(y.isDataArrayTexture)if(ht){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,je,Te.width,Te.height,Te.depth),J)if(y.layerUpdates.size>0){let de=Pf(Te.width,Te.height,y.format,y.type);for(let be of y.layerUpdates){let Z=Te.data.subarray(be*de/Te.data.BYTES_PER_ELEMENT,(be+1)*de/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Te.width,Te.height,1,ke,$e,Z)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ke,$e,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,Te.width,Te.height,Te.depth,0,ke,$e,Te.data);else if(y.isData3DTexture)ht?(ut&&t.texStorage3D(i.TEXTURE_3D,ze,je,Te.width,Te.height,Te.depth),J&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ke,$e,Te.data)):t.texImage3D(i.TEXTURE_3D,0,je,Te.width,Te.height,Te.depth,0,ke,$e,Te.data);else if(y.isFramebufferTexture){if(ut)if(ht)t.texStorage2D(i.TEXTURE_2D,ze,je,Te.width,Te.height);else{let de=Te.width,be=Te.height;for(let Z=0;Z<ze;Z++)t.texImage2D(i.TEXTURE_2D,Z,je,de,be,0,ke,$e,null),de>>=1,be>>=1}}else if(pt.length>0){if(ht&&ut){let de=Y(pt[0]);t.texStorage2D(i.TEXTURE_2D,ze,je,de.width,de.height)}for(let de=0,be=pt.length;de<be;de++)Ve=pt[de],ht?J&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ke,$e,Ve):t.texImage2D(i.TEXTURE_2D,de,je,ke,$e,Ve);y.generateMipmaps=!1}else if(ht){if(ut){let de=Y(Te);t.texStorage2D(i.TEXTURE_2D,ze,je,de.width,de.height)}J&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,$e,Te)}else t.texImage2D(i.TEXTURE_2D,0,je,ke,$e,Te);p(y)&&m(X),Ce.__version=K.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function $(S,y,O){if(y.image.length!==6)return;let X=we(S,y),z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+O);let K=n.get(z);if(z.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+O);let Ce=Dt.getPrimaries(Dt.workingColorSpace),Re=y.colorSpace===as?null:Dt.getPrimaries(y.colorSpace),Le=y.colorSpace===as||Ce===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let et=y.isCompressedTexture||y.image[0].isCompressedTexture,Te=y.image[0]&&y.image[0].isDataTexture,ke=[];for(let be=0;be<6;be++)!et&&!Te?ke[be]=v(y.image[be],!0,s.maxCubemapSize):ke[be]=Te?y.image[be].image:y.image[be],ke[be]=Se(y,ke[be]);let $e=ke[0],je=r.convert(y.format,y.colorSpace),Ve=r.convert(y.type),pt=T(y.internalFormat,je,Ve,y.colorSpace),ht=y.isVideoTexture!==!0,ut=K.__version===void 0||X===!0,J=z.dataReady,ze=M(y,$e);ae(i.TEXTURE_CUBE_MAP,y);let de;if(et){ht&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pt,$e.width,$e.height);for(let be=0;be<6;be++){de=ke[be].mipmaps;for(let Z=0;Z<de.length;Z++){let ye=de[Z];y.format!==ri?je!==null?ht?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z,0,0,ye.width,ye.height,je,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z,pt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z,0,0,ye.width,ye.height,je,Ve,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z,pt,ye.width,ye.height,0,je,Ve,ye.data)}}}else{if(de=y.mipmaps,ht&&ut){de.length>0&&ze++;let be=Y(ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pt,be.width,be.height)}for(let be=0;be<6;be++)if(Te){ht?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ke[be].width,ke[be].height,je,Ve,ke[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pt,ke[be].width,ke[be].height,0,je,Ve,ke[be].data);for(let Z=0;Z<de.length;Z++){let it=de[Z].image[be].image;ht?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z+1,0,0,it.width,it.height,je,Ve,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z+1,pt,it.width,it.height,0,je,Ve,it.data)}}else{ht?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,je,Ve,ke[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pt,je,Ve,ke[be]);for(let Z=0;Z<de.length;Z++){let ye=de[Z];ht?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z+1,0,0,je,Ve,ye.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Z+1,pt,je,Ve,ye.image[be])}}}p(y)&&m(i.TEXTURE_CUBE_MAP),K.__version=z.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function se(S,y,O,X,z,K){let Ce=r.convert(O.format,O.colorSpace),Re=r.convert(O.type),Le=T(O.internalFormat,Ce,Re,O.colorSpace);if(!n.get(y).__hasExternalTextures){let Te=Math.max(1,y.width>>K),ke=Math.max(1,y.height>>K);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,K,Le,Te,ke,y.depth,0,Ce,Re,null):t.texImage2D(z,K,Le,Te,ke,0,Ce,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,z,n.get(O).__webglTexture,0,ce(y)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,z,n.get(O).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(S,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let X=y.depthTexture,z=X&&X.isDepthTexture?X.type:null,K=_(y.stencilBuffer,z),Ce=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=ce(y);ne(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,K,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,S)}else{let X=y.textures;for(let z=0;z<X.length;z++){let K=X[z],Ce=r.convert(K.format,K.colorSpace),Re=r.convert(K.type),Le=T(K.internalFormat,Ce,Re,K.colorSpace),et=ce(y);O&&ne(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Le,y.width,y.height):ne(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,Le,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Le,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B(y.depthTexture,0);let X=n.get(y.depthTexture).__webglTexture,z=ce(y);if(y.depthTexture.format===vr)ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(y.depthTexture.format===Tr)ne(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function _e(S){let y=n.get(S),O=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",z)};X.addEventListener("dispose",z),y.__depthDisposeCallback=z}y.__boundDepthTexture=X}if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ge(y.__webglFramebuffer,S)}else if(O){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=i.createRenderbuffer(),xe(y.__webglDepthbuffer[X],S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),xe(y.__webglDepthbuffer,S,!1);else{let X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(S,y,O){let X=n.get(S);y!==void 0&&se(X.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&_e(S)}function fe(S){let y=S.texture,O=n.get(S),X=n.get(y);S.addEventListener("dispose",A);let z=S.textures,K=S.isWebGLCubeRenderTarget===!0,Ce=z.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=y.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[Re]=[];for(let Le=0;Le<y.mipmaps.length;Le++)O.__webglFramebuffer[Re][Le]=i.createFramebuffer()}else O.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let Re=0;Re<y.mipmaps.length;Re++)O.__webglFramebuffer[Re]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Re=0,Le=z.length;Re<Le;Re++){let et=n.get(z[Re]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ne(S)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Re=0;Re<z.length;Re++){let Le=z[Re];O.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Re]);let et=r.convert(Le.format,Le.colorSpace),Te=r.convert(Le.type),ke=T(Le.internalFormat,et,Te,Le.colorSpace,S.isXRRenderTarget===!0),$e=ce(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ke,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,O.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ae(i.TEXTURE_CUBE_MAP,y);for(let Re=0;Re<6;Re++)if(y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)se(O.__webglFramebuffer[Re][Le],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Le);else se(O.__webglFramebuffer[Re],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);p(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Re=0,Le=z.length;Re<Le;Re++){let et=z[Re],Te=n.get(et);t.bindTexture(i.TEXTURE_2D,Te.__webglTexture),ae(i.TEXTURE_2D,et),se(O.__webglFramebuffer,S,et,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,0),p(et)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Re=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,X.__webglTexture),ae(Re,y),y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)se(O.__webglFramebuffer[Le],S,y,i.COLOR_ATTACHMENT0,Re,Le);else se(O.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,Re,0);p(y)&&m(Re),t.unbindTexture()}S.depthBuffer&&_e(S)}function Ae(S){let y=S.textures;for(let O=0,X=y.length;O<X;O++){let z=y[O];if(p(z)){let K=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ce=n.get(z).__webglTexture;t.bindTexture(K,Ce),m(K),t.unbindTexture()}}}let q=[],E=[];function me(S){if(S.samples>0){if(ne(S)===!1){let y=S.textures,O=S.width,X=S.height,z=i.COLOR_BUFFER_BIT,K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(S),Re=y.length>1;if(Re)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let et=n.get(y[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,z,i.NEAREST),l===!0&&(q.length=0,E.length=0,q.push(i.COLOR_ATTACHMENT0+Le),S.depthBuffer&&S.resolveDepthBuffer===!1&&(q.push(K),E.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);let et=n.get(y[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ce(S){return Math.min(s.maxSamples,S.samples)}function ne(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ie(S){let y=a.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())}function Se(S,y){let O=S.colorSpace,X=S.format,z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==_i&&O!==as&&(Dt.getTransfer(O)===Wt?(X!==ri||z!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Y(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=b,this.setTextureCube=U,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ne}function Wx(i,e){function t(n,s=as){let r,a=Dt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.BYTE;if(n===jf)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===ri)return i.RGBA;if(n===nd)return i.LUMINANCE;if(n===id)return i.LUMINANCE_ALPHA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===au)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===ou)return i.RG_INTEGER;if(n===lu)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===Vo||n===Ho)if(a===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Zc)return a===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Kc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===hh||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===fh||n===dh||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ih=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends fs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=new Lh,p=t.getContextAttributes(),m=null,T=null,_=[],M=[],P=new Ie,A=null,R=new dn;R.layers.enable(1),R.viewport=new wt;let L=new dn;L.layers.enable(2),L.viewport=new wt;let k=[R,L],x=new Ih;x.layers.enable(1),x.layers.enable(2);let w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=_[$];return se===void 0&&(se=new pa,_[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=_[$];return se===void 0&&(se=new pa,_[$]=se),se.getGripSpace()},this.getHand=function($){let se=_[$];return se===void 0&&(se=new pa,_[$]=se),se.getHandSpace()};function C($){let se=M.indexOf($.inputSource);if(se===-1)return;let xe=_[se];xe!==void 0&&(xe.update($.inputSource,$.frame,c||a),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",N);for(let $=0;$<_.length;$++){let se=M[$];se!==null&&(M[$]=null,_[$].disconnect(se))}w=null,F=null,v.reset(),e.setRenderTarget(m),d=null,u=null,f=null,s=null,T=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",B),s.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new kn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,xe=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?Tr:vr,xe=p.stencil?wr:Oi);let _e={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(_e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new kn(u.textureWidth,u.textureHeight,{format:ri,type:ai,depthTexture:new Cr(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N($){for(let se=0;se<$.removed.length;se++){let xe=$.removed[se],ge=M.indexOf(xe);ge>=0&&(M[ge]=null,_[ge].disconnect(xe))}for(let se=0;se<$.added.length;se++){let xe=$.added[se],ge=M.indexOf(xe);if(ge===-1){for(let oe=0;oe<_.length;oe++)if(oe>=M.length){M.push(xe),ge=oe;break}else if(M[oe]===null){M[oe]=xe,ge=oe;break}if(ge===-1)break}let _e=_[ge];_e&&_e.connect(xe)}}let b=new V,U=new V;function D($,se,xe){b.setFromMatrixPosition(se.matrixWorld),U.setFromMatrixPosition(xe.matrixWorld);let ge=b.distanceTo(U),_e=se.projectionMatrix.elements,oe=xe.projectionMatrix.elements,fe=_e[14]/(_e[10]-1),Ae=_e[14]/(_e[10]+1),q=(_e[9]+1)/_e[5],E=(_e[9]-1)/_e[5],me=(_e[8]-1)/_e[0],ce=(oe[8]+1)/oe[0],ne=fe*me,ie=fe*ce,Se=ge/(-me+ce),Y=Se*-me;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Y),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_e[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let S=fe+Se,y=Ae+Se,O=ne-Y,X=ie+(ge-Y),z=q*Ae/y*S,K=E*Ae/y*S;$.projectionMatrix.makePerspective(O,X,z,K,S,y),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,xe=$.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),x.near=L.near=R.near=se,x.far=L.far=R.far=xe,(w!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,F=x.far);let ge=$.parent,_e=x.cameras;Q(x,ge);for(let oe=0;oe<_e.length;oe++)Q(_e[oe],ge);_e.length===2?D(x,R,L):x.projectionMatrix.copy(R.projectionMatrix),G($,x,ge)};function G($,se,xe){xe===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ae=null;function we($,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ge=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,ge=!0);for(let oe=0;oe<xe.length;oe++){let fe=xe[oe],Ae=null;if(d!==null)Ae=d.getViewport(fe);else{let E=f.getViewSubImage(u,fe);Ae=E.viewport,oe===0&&(e.setRenderTargetTextures(T,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(T))}let q=k[oe];q===void 0&&(q=new dn,q.layers.enable(oe),q.viewport=new wt,k[oe]=q),q.matrix.fromArray(fe.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(fe.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),oe===0&&(x.matrix.copy(q.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ge===!0&&x.cameras.push(q)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let oe=f.getDepthInformation(xe[0]);oe&&oe.isValid&&oe.texture&&v.init(e,oe,s.renderState)}}for(let xe=0;xe<_.length;xe++){let ge=M[xe],_e=_[xe];ge!==null&&_e!==void 0&&_e.update(ge,se,c||a)}ae&&ae($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Me=new hd;Me.setAnimationLoop(we),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}},As=new Nn,Zx=new Mt;function Jx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,cd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,T,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=e.get(m),_=T.envMap,M=T.envMapRotation;_&&(p.envMap.value=_,As.copy(M),As.x*=-1,As.y*=-1,As.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),p.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(As)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let T=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,_){let M=_.program;n.uniformBlockBinding(T,M)}function c(T,_){let M=s[T.id];M===void 0&&(g(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",p));let P=_.program;n.updateUBOMapping(T,P);let A=e.render.frame;r[T.id]!==A&&(u(T),r[T.id]=A)}function h(T){let _=f();T.__bindingPointIndex=_;let M=i.createBuffer(),P=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let _=s[T.id],M=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,R=M.length;A<R;A++){let L=Array.isArray(M[A])?M[A]:[M[A]];for(let k=0,x=L.length;k<x;k++){let w=L[k];if(d(w,A,k,P)===!0){let F=w.__offset,C=Array.isArray(w.value)?w.value:[w.value],B=0;for(let N=0;N<C.length;N++){let b=C[N],U=v(b);typeof b=="number"||typeof b=="boolean"?(w.__data[0]=b,i.bufferSubData(i.UNIFORM_BUFFER,F+B,w.__data)):b.isMatrix3?(w.__data[0]=b.elements[0],w.__data[1]=b.elements[1],w.__data[2]=b.elements[2],w.__data[3]=0,w.__data[4]=b.elements[3],w.__data[5]=b.elements[4],w.__data[6]=b.elements[5],w.__data[7]=0,w.__data[8]=b.elements[6],w.__data[9]=b.elements[7],w.__data[10]=b.elements[8],w.__data[11]=0):(b.toArray(w.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,_,M,P){let A=T.value,R=_+"_"+M;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let L=P[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(T){let _=T.uniforms,M=0,P=16;for(let R=0,L=_.length;R<L;R++){let k=Array.isArray(_[R])?_[R]:[_[R]];for(let x=0,w=k.length;x<w;x++){let F=k[x],C=Array.isArray(F.value)?F.value:[F.value];for(let B=0,N=C.length;B<N;B++){let b=C[B],U=v(b),D=M%P,Q=D%U.boundary,G=D+Q;M+=Q,G!==0&&P-G<U.storage&&(M+=P-G),F.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=U.storage}}}let A=M%P;return A>0&&(M+=P-A),T.__size=M,T.__cache={},this}function v(T){let _={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(_.boundary=4,_.storage=4):T.isVector2?(_.boundary=8,_.storage=8):T.isVector3||T.isColor?(_.boundary=16,_.storage=12):T.isVector4?(_.boundary=16,_.storage=16):T.isMatrix3?(_.boundary=48,_.storage=48):T.isMatrix4?(_.boundary=64,_.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),_}function p(T){let _=T.target;_.removeEventListener("dispose",p);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var rl=class{constructor(e={}){let{canvas:t=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let d=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,m=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=cs,this.toneMappingExposure=1;let _=this,M=!1,P=0,A=0,R=null,L=-1,k=null,x=new wt,w=new wt,F=null,C=new Ke(0),B=0,N=t.width,b=t.height,U=1,D=null,Q=null,G=new wt(0,0,N,b),ae=new wt(0,0,N,b),we=!1,Me=new ya,$=!1,se=!1,xe=new Mt,ge=new Mt,_e=new V,oe=new wt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function q(){return R===null?U:1}let E=n;function me(I,j){return t.getContext(I,j)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",ye,!1),E===null){let j="webgl2";if(E=me(j,I),E===null)throw me(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ce,ne,ie,Se,Y,S,y,O,X,z,K,Ce,Re,Le,et,Te,ke,$e,je,Ve,pt,ht,ut,J;function ze(){ce=new f1(E),ce.init(),ht=new Wx(E,ce),ne=new a1(E,ce,e,ht),ie=new Vx(E),ne.reverseDepthBuffer&&ie.buffers.depth.setReversed(!0),Se=new m1(E),Y=new Cx,S=new Gx(E,ce,ie,Y,ne,ht,Se),y=new l1(_),O=new u1(_),X=new b0(E),ut=new s1(E,X),z=new d1(E,X,Se,ut),K=new x1(E,z,X,Se),je=new g1(E,ne,S),Te=new o1(Y),Ce=new Ex(_,y,O,ce,ne,ut,Te),Re=new Jx(_,Y),Le=new Px,et=new Fx(ce),$e=new i1(_,y,O,ie,K,u,l),ke=new Bx(_,K,ne),J=new $x(E,Se,ne,ie),Ve=new r1(E,ce,Se),pt=new p1(E,ce,Se),Se.programs=Ce.programs,_.capabilities=ne,_.extensions=ce,_.properties=Y,_.renderLists=Le,_.shadowMap=ke,_.state=ie,_.info=Se}ze();let de=new Dh(_,E);this.xr=de,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let I=ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(N,b,!1))},this.getSize=function(I){return I.set(N,b)},this.setSize=function(I,j,re=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,b=j,t.width=Math.floor(I*U),t.height=Math.floor(j*U),re===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(N*U,b*U).floor()},this.setDrawingBufferSize=function(I,j,re){N=I,b=j,U=re,t.width=Math.floor(I*re),t.height=Math.floor(j*re),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(x)},this.getViewport=function(I){return I.copy(G)},this.setViewport=function(I,j,re,he){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,j,re,he),ie.viewport(x.copy(G).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(ae)},this.setScissor=function(I,j,re,he){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,j,re,he),ie.scissor(w.copy(ae).multiplyScalar(U).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(I){ie.setScissorTest(we=I)},this.setOpaqueSort=function(I){D=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(I=!0,j=!0,re=!0){let he=0;if(I){let ee=!1;if(R!==null){let Pe=R.texture.format;ee=Pe===lu||Pe===ou||Pe===au}if(ee){let Pe=R.texture.type,Fe=Pe===ai||Pe===Oi||Pe===va||Pe===wr||Pe===su||Pe===ru,We=$e.getClearColor(),Oe=$e.getClearAlpha(),at=We.r,lt=We.g,Ye=We.b;Fe?(d[0]=at,d[1]=lt,d[2]=Ye,d[3]=Oe,E.clearBufferuiv(E.COLOR,0,d)):(g[0]=at,g[1]=lt,g[2]=Ye,g[3]=Oe,E.clearBufferiv(E.COLOR,0,g))}else he|=E.COLOR_BUFFER_BIT}j&&(he|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),re&&(he|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Le.dispose(),et.dispose(),Y.dispose(),y.dispose(),O.dispose(),K.dispose(),ut.dispose(),J.dispose(),Ce.dispose(),de.dispose(),de.removeEventListener("sessionstart",Qa),de.removeEventListener("sessionend",eo),ti.stop()};function be(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=Se.autoReset,j=ke.enabled,re=ke.autoUpdate,he=ke.needsUpdate,ee=ke.type;ze(),Se.autoReset=I,ke.enabled=j,ke.autoUpdate=re,ke.needsUpdate=he,ke.type=ee}function ye(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function it(I){let j=I.target;j.removeEventListener("dispose",it),Bt(j)}function Bt(I){kt(I),Y.remove(I)}function kt(I){let j=Y.get(I).programs;j!==void 0&&(j.forEach(function(re){Ce.releaseProgram(re)}),I.isShaderMaterial&&Ce.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,re,he,ee,Pe){j===null&&(j=fe);let Fe=ee.isMesh&&ee.matrixWorld.determinant()<0,We=Qi(I,j,re,he,ee);ie.setMaterial(he,Fe);let Oe=re.index,at=1;if(he.wireframe===!0){if(Oe=z.getWireframeAttribute(re),Oe===void 0)return;at=2}let lt=re.drawRange,Ye=re.attributes.position,Rt=lt.start*at,St=(lt.start+lt.count)*at;Pe!==null&&(Rt=Math.max(Rt,Pe.start*at),St=Math.min(St,(Pe.start+Pe.count)*at)),Oe!==null?(Rt=Math.max(Rt,0),St=Math.min(St,Oe.count)):Ye!=null&&(Rt=Math.max(Rt,0),St=Math.min(St,Ye.count));let Ht=St-Rt;if(Ht<0||Ht===1/0)return;ut.setup(ee,he,We,re,Oe);let hn,At=Ve;if(Oe!==null&&(hn=X.get(Oe),At=pt,At.setIndex(hn)),ee.isMesh)he.wireframe===!0?(ie.setLineWidth(he.wireframeLinewidth*q()),At.setMode(E.LINES)):At.setMode(E.TRIANGLES);else if(ee.isLine){let Xe=he.linewidth;Xe===void 0&&(Xe=1),ie.setLineWidth(Xe*q()),ee.isLineSegments?At.setMode(E.LINES):ee.isLineLoop?At.setMode(E.LINE_LOOP):At.setMode(E.LINE_STRIP)}else ee.isPoints?At.setMode(E.POINTS):ee.isSprite&&At.setMode(E.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)At.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))At.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Xe=ee._multiDrawStarts,qe=ee._multiDrawCounts,_t=ee._multiDrawCount,un=Oe?X.get(Oe).bytesPerElement:1,Ai=Y.get(he).currentProgram.getUniforms();for(let Tn=0;Tn<_t;Tn++)Ai.setValue(E,"_gl_DrawID",Tn),At.render(Xe[Tn]/un,qe[Tn])}else if(ee.isInstancedMesh)At.renderInstances(Rt,Ht,ee.count);else if(re.isInstancedBufferGeometry){let Xe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,qe=Math.min(re.instanceCount,Xe);At.renderInstances(Rt,Ht,qe)}else At.render(Rt,Ht)};function rt(I,j,re){I.transparent===!0&&I.side===xt&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,Xs(I,j,re),I.side=hs,I.needsUpdate=!0,Xs(I,j,re),I.side=xt):Xs(I,j,re)}this.compile=function(I,j,re=null){re===null&&(re=I),p=et.get(re),p.init(j),T.push(p),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),I!==re&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let he=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Pe=ee.material;if(Pe)if(Array.isArray(Pe))for(let Fe=0;Fe<Pe.length;Fe++){let We=Pe[Fe];rt(We,re,ee),he.add(We)}else rt(Pe,re,ee),he.add(Pe)}),T.pop(),p=null,he},this.compileAsync=function(I,j,re=null){let he=this.compile(I,j,re);return new Promise(ee=>{function Pe(){if(he.forEach(function(Fe){Y.get(Fe).currentProgram.isReady()&&he.delete(Fe)}),he.size===0){ee(I);return}setTimeout(Pe,10)}ce.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Qt=null;function Xn(I){Qt&&Qt(I)}function Qa(){ti.stop()}function eo(){ti.start()}let ti=new hd;ti.setAnimationLoop(Xn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(I){Qt=I,de.setAnimationLoop(I),I===null?ti.stop():ti.start()},de.addEventListener("sessionstart",Qa),de.addEventListener("sessionend",eo),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(j),j=de.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,R),p=et.get(I,T.length),p.init(j),T.push(p),ge.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Me.setFromProjectionMatrix(ge),se=this.localClippingEnabled,$=Te.init(this.clippingPlanes,se),v=Le.get(I,m.length),v.init(),m.push(v),de.enabled===!0&&de.isPresenting===!0){let Pe=_.xr.getDepthSensingMesh();Pe!==null&&Ti(Pe,j,-1/0,_.sortObjects)}Ti(I,j,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(D,Q),Ae=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ae&&$e.addToRenderList(v,I),this.info.render.frame++,$===!0&&Te.beginShadows();let re=p.state.shadowsArray;ke.render(re,I,j),$===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=v.opaque,ee=v.transmissive;if(p.setupLights(),j.isArrayCamera){let Pe=j.cameras;if(ee.length>0)for(let Fe=0,We=Pe.length;Fe<We;Fe++){let Oe=Pe[Fe];Yr(he,ee,I,Oe)}Ae&&$e.render(I);for(let Fe=0,We=Pe.length;Fe<We;Fe++){let Oe=Pe[Fe];qr(v,I,Oe,Oe.viewport)}}else ee.length>0&&Yr(he,ee,I,j),Ae&&$e.render(I),qr(v,I,j);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(_,I,j),ut.resetDefaultState(),L=-1,k=null,T.pop(),T.length>0?(p=T[T.length-1],$===!0&&Te.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ti(I,j,re,he){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Me.intersectsSprite(I)){he&&oe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ge);let Fe=K.update(I),We=I.material;We.visible&&v.push(I,Fe,We,re,oe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Me.intersectsObject(I))){let Fe=K.update(I),We=I.material;if(he&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),oe.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),oe.copy(Fe.boundingSphere.center)),oe.applyMatrix4(I.matrixWorld).applyMatrix4(ge)),Array.isArray(We)){let Oe=Fe.groups;for(let at=0,lt=Oe.length;at<lt;at++){let Ye=Oe[at],Rt=We[Ye.materialIndex];Rt&&Rt.visible&&v.push(I,Fe,Rt,re,oe.z,Ye)}}else We.visible&&v.push(I,Fe,We,re,oe.z,null)}}let Pe=I.children;for(let Fe=0,We=Pe.length;Fe<We;Fe++)Ti(Pe[Fe],j,re,he)}function qr(I,j,re,he){let ee=I.opaque,Pe=I.transmissive,Fe=I.transparent;p.setupLightsView(re),$===!0&&Te.setGlobalState(_.clippingPlanes,re),he&&ie.viewport(x.copy(he)),ee.length>0&&Ln(ee,j,re),Pe.length>0&&Ln(Pe,j,re),Fe.length>0&&Ln(Fe,j,re),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Yr(I,j,re,he){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new kn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Fs:ai,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[he.id],Fe=he.viewport||x;Pe.setSize(Fe.z,Fe.w);let We=_.getRenderTarget();_.setRenderTarget(Pe),_.getClearColor(C),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Ae&&$e.render(re);let Oe=_.toneMapping;_.toneMapping=cs;let at=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),$===!0&&Te.setGlobalState(_.clippingPlanes,he),Ln(I,re,he),S.updateMultisampleRenderTarget(Pe),S.updateRenderTargetMipmap(Pe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ye=0,Rt=j.length;Ye<Rt;Ye++){let St=j[Ye],Ht=St.object,hn=St.geometry,At=St.material,Xe=St.group;if(At.side===xt&&Ht.layers.test(he.layers)){let qe=At.side;At.side=Sn,At.needsUpdate=!0,to(Ht,re,he,hn,At,Xe),At.side=qe,At.needsUpdate=!0,lt=!0}}lt===!0&&(S.updateMultisampleRenderTarget(Pe),S.updateRenderTargetMipmap(Pe))}_.setRenderTarget(We),_.setClearColor(C,B),at!==void 0&&(he.viewport=at),_.toneMapping=Oe}function Ln(I,j,re){let he=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Pe=I.length;ee<Pe;ee++){let Fe=I[ee],We=Fe.object,Oe=Fe.geometry,at=he===null?Fe.material:he,lt=Fe.group;We.layers.test(re.layers)&&to(We,j,re,Oe,at,lt)}}function to(I,j,re,he,ee,Pe){I.onBeforeRender(_,j,re,he,ee,Pe),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(_,j,re,he,I,Pe),ee.transparent===!0&&ee.side===xt&&ee.forceSinglePass===!1?(ee.side=Sn,ee.needsUpdate=!0,_.renderBufferDirect(re,j,he,ee,I,Pe),ee.side=hs,ee.needsUpdate=!0,_.renderBufferDirect(re,j,he,ee,I,Pe),ee.side=xt):_.renderBufferDirect(re,j,he,ee,I,Pe),I.onAfterRender(_,j,re,he,ee,Pe)}function Xs(I,j,re){j.isScene!==!0&&(j=fe);let he=Y.get(I),ee=p.state.lights,Pe=p.state.shadowsArray,Fe=ee.state.version,We=Ce.getParameters(I,ee.state,Pe,j,re),Oe=Ce.getProgramCacheKey(We),at=he.programs;he.environment=I.isMeshStandardMaterial?j.environment:null,he.fog=j.fog,he.envMap=(I.isMeshStandardMaterial?O:y).get(I.envMap||he.environment),he.envMapRotation=he.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,at===void 0&&(I.addEventListener("dispose",it),at=new Map,he.programs=at);let lt=at.get(Oe);if(lt!==void 0){if(he.currentProgram===lt&&he.lightsStateVersion===Fe)return Zr(I,We),lt}else We.uniforms=Ce.getUniforms(I),I.onBeforeCompile(We,_),lt=Ce.acquireProgram(We,Oe),at.set(Oe,lt),he.uniforms=We.uniforms;let Ye=he.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=Te.uniform),Zr(I,We),he.needsLights=qs(I),he.lightsStateVersion=Fe,he.needsLights&&(Ye.ambientLightColor.value=ee.state.ambient,Ye.lightProbe.value=ee.state.probe,Ye.directionalLights.value=ee.state.directional,Ye.directionalLightShadows.value=ee.state.directionalShadow,Ye.spotLights.value=ee.state.spot,Ye.spotLightShadows.value=ee.state.spotShadow,Ye.rectAreaLights.value=ee.state.rectArea,Ye.ltc_1.value=ee.state.rectAreaLTC1,Ye.ltc_2.value=ee.state.rectAreaLTC2,Ye.pointLights.value=ee.state.point,Ye.pointLightShadows.value=ee.state.pointShadow,Ye.hemisphereLights.value=ee.state.hemi,Ye.directionalShadowMap.value=ee.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ye.spotShadowMap.value=ee.state.spotShadowMap,Ye.spotLightMatrix.value=ee.state.spotLightMatrix,Ye.spotLightMap.value=ee.state.spotLightMap,Ye.pointShadowMap.value=ee.state.pointShadowMap,Ye.pointShadowMatrix.value=ee.state.pointShadowMatrix),he.currentProgram=lt,he.uniformsList=null,lt}function no(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=yr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Zr(I,j){let re=Y.get(I);re.outputColorSpace=j.outputColorSpace,re.batching=j.batching,re.batchingColor=j.batchingColor,re.instancing=j.instancing,re.instancingColor=j.instancingColor,re.instancingMorph=j.instancingMorph,re.skinning=j.skinning,re.morphTargets=j.morphTargets,re.morphNormals=j.morphNormals,re.morphColors=j.morphColors,re.morphTargetsCount=j.morphTargetsCount,re.numClippingPlanes=j.numClippingPlanes,re.numIntersection=j.numClipIntersection,re.vertexAlphas=j.vertexAlphas,re.vertexTangents=j.vertexTangents,re.toneMapping=j.toneMapping}function Qi(I,j,re,he,ee){j.isScene!==!0&&(j=fe),S.resetTextureUnits();let Pe=j.fog,Fe=he.isMeshStandardMaterial?j.environment:null,We=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_i,Oe=(he.isMeshStandardMaterial?O:y).get(he.envMap||Fe),at=he.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ye=!!re.morphAttributes.position,Rt=!!re.morphAttributes.normal,St=!!re.morphAttributes.color,Ht=cs;he.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let hn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,At=hn!==void 0?hn.length:0,Xe=Y.get(he),qe=p.state.lights;if($===!0&&(se===!0||I!==k)){let An=I===k&&he.id===L;Te.setState(he,I,An)}let _t=!1;he.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==qe.state.version||Xe.outputColorSpace!==We||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==Oe||he.fog===!0&&Xe.fog!==Pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Te.numPlanes||Xe.numIntersection!==Te.numIntersection)||Xe.vertexAlphas!==at||Xe.vertexTangents!==lt||Xe.morphTargets!==Ye||Xe.morphNormals!==Rt||Xe.morphColors!==St||Xe.toneMapping!==Ht||Xe.morphTargetsCount!==At)&&(_t=!0):(_t=!0,Xe.__version=he.version);let un=Xe.currentProgram;_t===!0&&(un=Xs(he,j,ee));let Ai=!1,Tn=!1,Ys=!1,Gt=un.getUniforms(),On=Xe.uniforms;if(ie.useProgram(un.program)&&(Ai=!0,Tn=!0,Ys=!0),he.id!==L&&(L=he.id,Tn=!0),Ai||k!==I){ne.reverseDepthBuffer?(xe.copy(I.projectionMatrix),t0(xe),n0(xe),Gt.setValue(E,"projectionMatrix",xe)):Gt.setValue(E,"projectionMatrix",I.projectionMatrix),Gt.setValue(E,"viewMatrix",I.matrixWorldInverse);let An=Gt.map.cameraPosition;An!==void 0&&An.setValue(E,_e.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Gt.setValue(E,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Gt.setValue(E,"isOrthographic",I.isOrthographicCamera===!0),k!==I&&(k=I,Tn=!0,Ys=!0)}if(ee.isSkinnedMesh){Gt.setOptional(E,ee,"bindMatrix"),Gt.setOptional(E,ee,"bindMatrixInverse");let An=ee.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Gt.setValue(E,"boneTexture",An.boneTexture,S))}ee.isBatchedMesh&&(Gt.setOptional(E,ee,"batchingTexture"),Gt.setValue(E,"batchingTexture",ee._matricesTexture,S),Gt.setOptional(E,ee,"batchingIdTexture"),Gt.setValue(E,"batchingIdTexture",ee._indirectTexture,S),Gt.setOptional(E,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Gt.setValue(E,"batchingColorTexture",ee._colorsTexture,S));let Zs=re.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&je.update(ee,re,un),(Tn||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,Gt.setValue(E,"receiveShadow",ee.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(On.envMap.value=Oe,On.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&j.environment!==null&&(On.envMapIntensity.value=j.environmentIntensity),Tn&&(Gt.setValue(E,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&Jr(On,Ys),Pe&&he.fog===!0&&Re.refreshFogUniforms(On,Pe),Re.refreshMaterialUniforms(On,he,U,b,p.state.transmissionRenderTarget[I.id]),yr.upload(E,no(Xe),On,S)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(yr.upload(E,no(Xe),On,S),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Gt.setValue(E,"center",ee.center),Gt.setValue(E,"modelViewMatrix",ee.modelViewMatrix),Gt.setValue(E,"normalMatrix",ee.normalMatrix),Gt.setValue(E,"modelMatrix",ee.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let An=he.uniformsGroups;for(let $r=0,io=An.length;$r<io;$r++){let Kr=An[$r];J.update(Kr,un),J.bind(Kr,un)}}return un}function Jr(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function qs(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,j,re){Y.get(I.texture).__webglTexture=j,Y.get(I.depthTexture).__webglTexture=re;let he=Y.get(I);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=re===void 0,he.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,j){let re=Y.get(I);re.__webglFramebuffer=j,re.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,re=0){R=I,P=j,A=re;let he=!0,ee=null,Pe=!1,Fe=!1;if(I){let Oe=Y.get(I);if(Oe.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(E.FRAMEBUFFER,null),he=!1;else if(Oe.__webglFramebuffer===void 0)S.setupRenderTarget(I);else if(Oe.__hasExternalTextures)S.rebindTextures(I,Y.get(I.texture).__webglTexture,Y.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Oe.__boundDepthTexture!==Ye){if(Ye!==null&&Y.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(I)}}let at=I.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Fe=!0);let lt=Y.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(lt[j])?ee=lt[j][re]:ee=lt[j],Pe=!0):I.samples>0&&S.useMultisampledRTT(I)===!1?ee=Y.get(I).__webglMultisampledFramebuffer:Array.isArray(lt)?ee=lt[re]:ee=lt,x.copy(I.viewport),w.copy(I.scissor),F=I.scissorTest}else x.copy(G).multiplyScalar(U).floor(),w.copy(ae).multiplyScalar(U).floor(),F=we;if(ie.bindFramebuffer(E.FRAMEBUFFER,ee)&&he&&ie.drawBuffers(I,ee),ie.viewport(x),ie.scissor(w),ie.setScissorTest(F),Pe){let Oe=Y.get(I.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,re)}else if(Fe){let Oe=Y.get(I.texture),at=j||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Oe.__webglTexture,re||0,at)}L=-1},this.readRenderTargetPixels=function(I,j,re,he,ee,Pe,Fe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(We=We[Fe]),We){ie.bindFramebuffer(E.FRAMEBUFFER,We);try{let Oe=I.texture,at=Oe.format,lt=Oe.type;if(!ne.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-he&&re>=0&&re<=I.height-ee&&E.readPixels(j,re,he,ee,ht.convert(at),ht.convert(lt),Pe)}finally{let Oe=R!==null?Y.get(R).__webglFramebuffer:null;ie.bindFramebuffer(E.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(I,j,re,he,ee,Pe,Fe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Y.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(We=We[Fe]),We){let Oe=I.texture,at=Oe.format,lt=Oe.type;if(!ne.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-he&&re>=0&&re<=I.height-ee){ie.bindFramebuffer(E.FRAMEBUFFER,We);let Ye=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ye),E.bufferData(E.PIXEL_PACK_BUFFER,Pe.byteLength,E.STREAM_READ),E.readPixels(j,re,he,ee,ht.convert(at),ht.convert(lt),0);let Rt=R!==null?Y.get(R).__webglFramebuffer:null;ie.bindFramebuffer(E.FRAMEBUFFER,Rt);let St=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await e0(E,St,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ye),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Pe),E.deleteBuffer(Ye),E.deleteSync(St),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,re=0){I.isTexture!==!0&&(Wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1]);let he=Math.pow(2,-re),ee=Math.floor(I.image.width*he),Pe=Math.floor(I.image.height*he),Fe=j!==null?j.x:0,We=j!==null?j.y:0;S.setTexture2D(I,0),E.copyTexSubImage2D(E.TEXTURE_2D,re,0,0,Fe,We,ee,Pe),ie.unbindTexture()},this.copyTextureToTexture=function(I,j,re=null,he=null,ee=0){I.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,I=arguments[1],j=arguments[2],ee=arguments[3]||0,re=null);let Pe,Fe,We,Oe,at,lt;re!==null?(Pe=re.max.x-re.min.x,Fe=re.max.y-re.min.y,We=re.min.x,Oe=re.min.y):(Pe=I.image.width,Fe=I.image.height,We=0,Oe=0),he!==null?(at=he.x,lt=he.y):(at=0,lt=0);let Ye=ht.convert(j.format),Rt=ht.convert(j.type);S.setTexture2D(j,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,j.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,j.unpackAlignment);let St=E.getParameter(E.UNPACK_ROW_LENGTH),Ht=E.getParameter(E.UNPACK_IMAGE_HEIGHT),hn=E.getParameter(E.UNPACK_SKIP_PIXELS),At=E.getParameter(E.UNPACK_SKIP_ROWS),Xe=E.getParameter(E.UNPACK_SKIP_IMAGES),qe=I.isCompressedTexture?I.mipmaps[ee]:I.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,qe.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,qe.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,We),E.pixelStorei(E.UNPACK_SKIP_ROWS,Oe),I.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ee,at,lt,Pe,Fe,Ye,Rt,qe.data):I.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ee,at,lt,qe.width,qe.height,Ye,qe.data):E.texSubImage2D(E.TEXTURE_2D,ee,at,lt,Pe,Fe,Ye,Rt,qe),E.pixelStorei(E.UNPACK_ROW_LENGTH,St),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ht),E.pixelStorei(E.UNPACK_SKIP_PIXELS,hn),E.pixelStorei(E.UNPACK_SKIP_ROWS,At),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Xe),ee===0&&j.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(I,j,re=null,he=null,ee=0){I.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,he=arguments[1]||null,I=arguments[2],j=arguments[3],ee=arguments[4]||0);let Pe,Fe,We,Oe,at,lt,Ye,Rt,St,Ht=I.isCompressedTexture?I.mipmaps[ee]:I.image;re!==null?(Pe=re.max.x-re.min.x,Fe=re.max.y-re.min.y,We=re.max.z-re.min.z,Oe=re.min.x,at=re.min.y,lt=re.min.z):(Pe=Ht.width,Fe=Ht.height,We=Ht.depth,Oe=0,at=0,lt=0),he!==null?(Ye=he.x,Rt=he.y,St=he.z):(Ye=0,Rt=0,St=0);let hn=ht.convert(j.format),At=ht.convert(j.type),Xe;if(j.isData3DTexture)S.setTexture3D(j,0),Xe=E.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)S.setTexture2DArray(j,0),Xe=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,j.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,j.unpackAlignment);let qe=E.getParameter(E.UNPACK_ROW_LENGTH),_t=E.getParameter(E.UNPACK_IMAGE_HEIGHT),un=E.getParameter(E.UNPACK_SKIP_PIXELS),Ai=E.getParameter(E.UNPACK_SKIP_ROWS),Tn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ht.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ht.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Oe),E.pixelStorei(E.UNPACK_SKIP_ROWS,at),E.pixelStorei(E.UNPACK_SKIP_IMAGES,lt),I.isDataTexture||I.isData3DTexture?E.texSubImage3D(Xe,ee,Ye,Rt,St,Pe,Fe,We,hn,At,Ht.data):j.isCompressedArrayTexture?E.compressedTexSubImage3D(Xe,ee,Ye,Rt,St,Pe,Fe,We,hn,Ht.data):E.texSubImage3D(Xe,ee,Ye,Rt,St,Pe,Fe,We,hn,At,Ht),E.pixelStorei(E.UNPACK_ROW_LENGTH,qe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_t),E.pixelStorei(E.UNPACK_SKIP_PIXELS,un),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ai),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Tn),ee===0&&j.generateMipmaps&&E.generateMipmap(Xe),ie.unbindTexture()},this.initRenderTarget=function(I){Y.get(I).__webglFramebuffer===void 0&&S.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?S.setTextureCube(I,0):I.isData3DTexture?S.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?S.setTexture2DArray(I,0):S.setTexture2D(I,0),ie.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,ie.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cu?"display-p3":"srgb",t.unpackColorSpace=Dt.workingColorSpace===El?"display-p3":"srgb"}},al=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new V,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ba=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hr,aa=new V,ur=new V,fr=new V,dr=new Ie,oa=new Ie,md=new Mt,Eo=new V,la=new V,Co=new V,If=new Ie,wc=new Ie,Lf=new Ie,ol=class extends sn{constructor(e=new ba){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ma(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new ds(n,3,0,!1)),hr.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=hr,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ro(Eo.set(-.5,-.5,0),fr,a,ur,s,r),Ro(la.set(.5,-.5,0),fr,a,ur,s,r),Ro(Co.set(.5,.5,0),fr,a,ur,s,r),If.set(0,0),wc.set(1,0),Lf.set(1,1);let o=e.ray.intersectTriangle(Eo,la,Co,!1,aa);if(o===null&&(Ro(la.set(-.5,.5,0),fr,a,ur,s,r),wc.set(0,1),o=e.ray.intersectTriangle(Eo,Co,la,!1,aa),o===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:os.getInterpolation(aa,Eo,la,Co,If,wc,Lf,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ro(i,e,t,n,s,r){dr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oa.x=r*dr.x-s*dr.y,oa.y=s*dr.x+r*dr.y):oa.copy(dr),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(md)}var ki=class extends Un{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dn,h=Dn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Mt,Df=new Mt,Po=[],Uf=new zi,Kx=new Mt,ca=new It,ha=new Bi,Rr=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Uf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),ha.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Df.multiplyMatrices(n,pr),ca.matrixWorld=Df,ca.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Os,vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wa=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new V,cl=new V,Nf=new Mt,ua=new _a,Io=new Bi,Tc=new V,Ff=new V,Uh=class extends sn{constructor(e=new zt,t=new wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Nf.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Nf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),T=h.getX(v+1),_=Lo(this,e,ua,l,m,T);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Lo(this,e,ua,l,v,p);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=Lo(this,e,ua,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){let v=Lo(this,e,ua,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),cl.fromBufferAttribute(a,r),t.distanceSqToSegment(ll,cl,Tc,Ff)>n)return;Tc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tc);if(!(l<e.near||l>e.far))return{distance:l,point:Ff.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Of=new V,zf=new V,hl=class extends Uh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Of.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Of.distanceTo(zf);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bf=new Mt,Nh=new _a,Do=new Bi,Uo=new V,ul=class extends sn{constructor(e=new zt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Bf.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Bf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let p=c.getX(g);Uo.fromBufferAttribute(f,p),kf(Uo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Uo.fromBufferAttribute(f,g),kf(Uo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kf(i,e,t,n,s,r,a){let o=Nh.distanceSqToPoint(i);if(o<t){let l=new V;Nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fn=class extends Un{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,s=[],r=[],a=[],o=new V,l=new Mt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fh=class extends Aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var No=new V,Ac=new uu,Ec=new uu,Cc=new uu,Oh=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),c=No);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ac.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,p),Ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,p),Cc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Ec.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function jx(i,e){let t=1-i;return t*t*e}function Qx(i,e){return 2*(1-i)*i*e}function ev(i,e){return i*i*e}function ma(i,e,t,n){return jx(i,e)+Qx(i,t)+ev(i,n)}function tv(i,e){let t=1-i;return t*t*t*e}function nv(i,e){let t=1-i;return 3*t*t*i*e}function iv(i,e){return 3*(1-i)*i*i*e}function sv(i,e){return i*i*i*e}function ga(i,e,t,n,s){return tv(i,e)+nv(i,t)+iv(i,n)+sv(i,s)}var fl=class extends $n{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zh=class extends $n{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y),ga(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends $n{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bh=class extends $n{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends $n{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kh=class extends $n{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y),ma(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,l.x,c.x,h.x,f.x),Vf(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:Fh,CatmullRomCurve3:Oh,CubicBezierCurve:fl,CubicBezierCurve3:zh,EllipseCurve:Aa,LineCurve:dl,LineCurve3:Bh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:kh,SplineCurve:ml}),Hh=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vh[s.type]().fromJSON(s))}return this}},gl=class extends Hh{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pl(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fl(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ml(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class i extends zt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new V,u=new Ie,d=new V,g=new V,v=new V,p=0,m=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:p=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let T=0;T<=t;T++){let _=n+T*h*s,M=Math.sin(_),P=Math.cos(_);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*M,f.y=e[A].y,f.z=e[A].x*P,a.push(f.x,f.y,f.z),u.x=T/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=l[3*A+0]*M,L=l[3*A+1],k=l[3*A+0]*P;c.push(R,L,k)}}for(let T=0;T<t;T++)for(let _=0;_<e.length-1;_++){let M=_+T*e.length,P=M,A=M+e.length,R=M+e.length+1,L=M+1;r.push(P,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ls=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],p=n/2,m=0;T(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function T(){let M=new V,P=new V,A=0,R=(t-e)/n;for(let L=0;L<=r;L++){let k=[],x=L/r,w=x*(t-e)+e;for(let F=0;F<=s;F++){let C=F/s,B=C*l+o,N=Math.sin(B),b=Math.cos(B);P.x=w*N,P.y=-x*n+p,P.z=w*b,f.push(P.x,P.y,P.z),M.set(N,R,b).normalize(),u.push(M.x,M.y,M.z),d.push(C,1-x),k.push(g++)}v.push(k)}for(let L=0;L<s;L++)for(let k=0;k<r;k++){let x=v[k][L],w=v[k+1][L],F=v[k+1][L+1],C=v[k][L+1];e>0&&(h.push(x,w,C),A+=3),t>0&&(h.push(w,F,C),A+=3)}c.addGroup(m,A,0),m+=A}function _(M){let P=g,A=new Ie,R=new V,L=0,k=M===!0?e:t,x=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*x,0),u.push(0,x,0),d.push(.5,.5),g++;let w=g;for(let F=0;F<=s;F++){let B=F/s*l+o,N=Math.cos(B),b=Math.sin(B);R.x=k*b,R.y=p*x,R.z=k*N,f.push(R.x,R.y,R.z),u.push(0,x,0),A.x=N*.5+.5,A.y=b*.5*x+.5,d.push(A.x,A.y),g++}for(let F=0;F<s;F++){let C=P+F,B=w+F;M===!0?h.push(B,B+1,C):h.push(B+1,B,C),L+=3}c.addGroup(m,L,M===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pr=class extends gl{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gl().fromJSON(s))}return this}},rv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(n&&(r=hv(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)f=i[g],u=i[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ea(r,a,t,o,l,d,0),a}};function gd(i,e,t,n,s){let r,a;if(s===Mv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Hf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Hf(r,i[r],i[r+1],a);return a&&Rl(a,a.next)&&(Ra(a),a=a.next),a}function Ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ea(i,e,t,n,s,r,a){if(!i)return;!a&&r&&mv(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ov(i,n,s,r):av(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=lv(Ds(i),e,t),Ea(i,e,t,n,s,r,2)):a===2&&cv(i,e,t,n,s,r):Ea(Ds(i),e,t,n,s,r,1);break}}}function av(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&gr(s,o,r,l,a,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ov(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,v=o>l?o>c?o:c:l>c?l:c,p=h>f?h>u?h:u:f>u?f:u,m=Gh(d,g,e,t,n),T=Gh(v,p,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=T;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&gr(o,h,l,f,c,u,_.x,_.y)&&Zt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&gr(o,h,l,f,c,u,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&gr(o,h,l,f,c,u,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=T;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&gr(o,h,l,f,c,u,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&xd(s,n,n.next,r)&&Ca(s,r)&&Ca(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ra(n),Ra(n.next),n=i=r),n=n.next}while(n!==i);return Ds(n)}function cv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vv(a,o)){let l=vd(a,o);a=Ds(a,a.next),l=Ds(l,l.next),Ea(a,e,t,n,s,r,0),Ea(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hv(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(xv(c));for(s.sort(uv),r=0;r<s.length;r++)t=fv(s[r],t);return t}function uv(i,e){return i.x-e.x}function fv(i,e){let t=dv(i,e);if(!t)return e;let n=vd(t,i);return Ds(n,n.next),Ds(t,t.next)}function dv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&gr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),Ca(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&pv(s,t)))&&(s=t,h=f)),t=t.next;while(t!==o);return s}function pv(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function mv(i,e,t,n){let s=i;do s.z===0&&(s.z=Gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gv(s)}function gv(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function vv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_v(i,e)&&(Ca(i,e)&&Ca(e,i)&&yv(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Rl(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rl(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){let s=Oo(Zt(i,e,t)),r=Oo(Zt(i,e,n)),a=Oo(Zt(t,n,i)),o=Oo(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&Fo(i,t,e)||r===0&&Fo(i,n,e)||a===0&&Fo(t,i,n)||o===0&&Fo(t,e,n))}function Fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function _v(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ca(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function yv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=new Wh(i.i,i.x,i.y),n=new Wh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hf(i,e,t,n){let s=new Wh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gf(e),Wf(n,e);let a=e.length;t.forEach(Gf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wf(n,t[l]);let o=rv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Pa=class i extends zt{constructor(e=new Pr([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:bv,_,M=!1,P,A,R,L;m&&(_=m.getSpacedPoints(h),M=!0,u=!1,P=m.computeFrenetFrames(h,!1),A=new V,R=new V,L=new V),u||(p=0,d=0,g=0,v=0);let k=o.extractPoints(c),x=k.shape,w=k.holes;if(!xa.isClockWise(x)){x=x.reverse();for(let q=0,E=w.length;q<E;q++){let me=w[q];xa.isClockWise(me)&&(w[q]=me.reverse())}}let C=xa.triangulateShape(x,w),B=x;for(let q=0,E=w.length;q<E;q++){let me=w[q];x=x.concat(me)}function N(q,E,me){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(E,me)}let b=x.length,U=C.length;function D(q,E,me){let ce,ne,ie,Se=q.x-E.x,Y=q.y-E.y,S=me.x-q.x,y=me.y-q.y,O=Se*Se+Y*Y,X=Se*y-Y*S;if(Math.abs(X)>Number.EPSILON){let z=Math.sqrt(O),K=Math.sqrt(S*S+y*y),Ce=E.x-Y/z,Re=E.y+Se/z,Le=me.x-y/K,et=me.y+S/K,Te=((Le-Ce)*y-(et-Re)*S)/(Se*y-Y*S);ce=Ce+Se*Te-q.x,ne=Re+Y*Te-q.y;let ke=ce*ce+ne*ne;if(ke<=2)return new Ie(ce,ne);ie=Math.sqrt(ke/2)}else{let z=!1;Se>Number.EPSILON?S>Number.EPSILON&&(z=!0):Se<-Number.EPSILON?S<-Number.EPSILON&&(z=!0):Math.sign(Y)===Math.sign(y)&&(z=!0),z?(ce=-Y,ne=Se,ie=Math.sqrt(O)):(ce=Se,ne=Y,ie=Math.sqrt(O/2))}return new Ie(ce/ie,ne/ie)}let Q=[];for(let q=0,E=B.length,me=E-1,ce=q+1;q<E;q++,me++,ce++)me===E&&(me=0),ce===E&&(ce=0),Q[q]=D(B[q],B[me],B[ce]);let G=[],ae,we=Q.concat();for(let q=0,E=w.length;q<E;q++){let me=w[q];ae=[];for(let ce=0,ne=me.length,ie=ne-1,Se=ce+1;ce<ne;ce++,ie++,Se++)ie===ne&&(ie=0),Se===ne&&(Se=0),ae[ce]=D(me[ce],me[ie],me[Se]);G.push(ae),we=we.concat(ae)}for(let q=0;q<p;q++){let E=q/p,me=d*Math.cos(E*Math.PI/2),ce=g*Math.sin(E*Math.PI/2)+v;for(let ne=0,ie=B.length;ne<ie;ne++){let Se=N(B[ne],Q[ne],ce);ge(Se.x,Se.y,-me)}for(let ne=0,ie=w.length;ne<ie;ne++){let Se=w[ne];ae=G[ne];for(let Y=0,S=Se.length;Y<S;Y++){let y=N(Se[Y],ae[Y],ce);ge(y.x,y.y,-me)}}}let Me=g+v;for(let q=0;q<b;q++){let E=u?N(x[q],we[q],Me):x[q];M?(R.copy(P.normals[0]).multiplyScalar(E.x),A.copy(P.binormals[0]).multiplyScalar(E.y),L.copy(_[0]).add(R).add(A),ge(L.x,L.y,L.z)):ge(E.x,E.y,0)}for(let q=1;q<=h;q++)for(let E=0;E<b;E++){let me=u?N(x[E],we[E],Me):x[E];M?(R.copy(P.normals[q]).multiplyScalar(me.x),A.copy(P.binormals[q]).multiplyScalar(me.y),L.copy(_[q]).add(R).add(A),ge(L.x,L.y,L.z)):ge(me.x,me.y,f/h*q)}for(let q=p-1;q>=0;q--){let E=q/p,me=d*Math.cos(E*Math.PI/2),ce=g*Math.sin(E*Math.PI/2)+v;for(let ne=0,ie=B.length;ne<ie;ne++){let Se=N(B[ne],Q[ne],ce);ge(Se.x,Se.y,f+me)}for(let ne=0,ie=w.length;ne<ie;ne++){let Se=w[ne];ae=G[ne];for(let Y=0,S=Se.length;Y<S;Y++){let y=N(Se[Y],ae[Y],ce);M?ge(y.x,y.y+_[h-1].y,_[h-1].x+me):ge(y.x,y.y,f+me)}}}$(),se();function $(){let q=s.length/3;if(u){let E=0,me=b*E;for(let ce=0;ce<U;ce++){let ne=C[ce];_e(ne[2]+me,ne[1]+me,ne[0]+me)}E=h+p*2,me=b*E;for(let ce=0;ce<U;ce++){let ne=C[ce];_e(ne[0]+me,ne[1]+me,ne[2]+me)}}else{for(let E=0;E<U;E++){let me=C[E];_e(me[2],me[1],me[0])}for(let E=0;E<U;E++){let me=C[E];_e(me[0]+b*h,me[1]+b*h,me[2]+b*h)}}n.addGroup(q,s.length/3-q,0)}function se(){let q=s.length/3,E=0;xe(B,E),E+=B.length;for(let me=0,ce=w.length;me<ce;me++){let ne=w[me];xe(ne,E),E+=ne.length}n.addGroup(q,s.length/3-q,1)}function xe(q,E){let me=q.length;for(;--me>=0;){let ce=me,ne=me-1;ne<0&&(ne=q.length-1);for(let ie=0,Se=h+p*2;ie<Se;ie++){let Y=b*ie,S=b*(ie+1),y=E+ce+Y,O=E+ne+Y,X=E+ne+S,z=E+ce+S;oe(y,O,X,z)}}}function ge(q,E,me){l.push(q),l.push(E),l.push(me)}function _e(q,E,me){fe(q),fe(E),fe(me);let ce=s.length/3,ne=T.generateTopUV(n,s,ce-3,ce-2,ce-1);Ae(ne[0]),Ae(ne[1]),Ae(ne[2])}function oe(q,E,me,ce){fe(q),fe(E),fe(ce),fe(E),fe(me),fe(ce);let ne=s.length/3,ie=T.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Ae(ie[0]),Ae(ie[1]),Ae(ie[3]),Ae(ie[1]),Ae(ie[2]),Ae(ie[3])}function fe(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function Ae(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vh[s.type]().fromJSON(s)),new i(n,e.options)}},bv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ie(r,a),new Ie(o,l),new Ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ie(a,1-l),new Ie(c,1-f),new Ie(u,1-g),new Ie(v,1-m)]:[new Ie(o,1-l),new Ie(h,1-f),new Ie(d,1-g),new Ie(p,1-m)]}};function Sv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let T=[],_=m/n,M=0;m===0&&a===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let A=P/t;f.x=-e*Math.cos(s+A*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(A+M,1-_),T.push(c++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let _=h[m][T+1],M=h[m][T],P=h[m+1][T],A=h[m+1][T+1];(m!==0||a>0)&&d.push(_,M,A),(m!==n-1||l<Math.PI)&&d.push(M,P,A)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new V,f=new V,u=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,p=d/n*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,T=(s+1)*d+g;a.push(v,p,T),a.push(p,m,T)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var La=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vl=class extends Jn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _l=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Lr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xh=class extends Lr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ku:r=e,o=2*t-n;break;case Vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:a=e,l=2*n-t;break;case Vu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,T=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,_=(-1-d)*p+(1.5+d)*v+.5*g,M=d*p-d*v;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+T*a[c+P]+_*a[l+P]+M*a[f+P];return r}},qh=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Yh=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case mh:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=mh;var Us=class extends li{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Xo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends li{};Zh.prototype.ValueTypeName="color";var Jh=class extends li{};Jh.prototype.ValueTypeName="number";var $h=class extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yl=class extends li{InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends li{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Xo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends li{};Kh.prototype.ValueTypeName="vector";var jh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Tv=new jh,Qh=class{constructor(e){this.manager=e!==void 0?e:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dr=class extends Da{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rc=new Mt,Xf=new V,qf=new V,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ya,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yf=new Mt,fa=new V,Pc=new V,eu=class extends Ml{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),Pc.copy(n.position),Pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pc),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf)}},Ur=class extends Da{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},tu=class extends Ml{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bl=class extends zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fu="\\[\\]\\.:\\/",Av=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",Ev="[^"+fu.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",du),Rv=/(WCOD+)?/.source.replace("WCOD",Ev),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Lv=new RegExp("^"+Cv+Rv+Pv+Iv+"$"),Dv=["material","materials","bones","map"],nu=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(e){let t=Lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=nu;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Sl=class extends Ma{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function _d(){let i=document.createElement("canvas"),e=i.getContext("2d");i.width=1536,i.height=1024;let t=431;function n(){return(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function s(l,c,h,f,u,d){e.strokeStyle=d,e.lineWidth=u,e.beginPath(),e.moveTo(l,c),e.lineTo(h,f),e.stroke()}let r=l=>"rgb("+~~l+","+~~l+","+~~l+")";function a(l,c,h=86,f=0){for(let u=0;u<20;u++){let d=u/20,g=1-d;s(192+d*f,506-l*d,192+(d+.05)*f,506-l*(d+.05),c*g,r(h+n()*15)),s(192+d*f+c*g*.23,506-l*d,192+(d+.05)*f+c*g*.23,506-l*(d+.05),c*g*.21,r(h*1.5+n()*22))}}for(let l=0;l<8;l++){if(e.save(),e.translate(l%4*384,Math.floor(l/4)*512),e.beginPath(),e.rect(2,2,380,508),e.clip(),l<2){a(495,l?8:12);for(let c=0;c<115;c++){let h=(c+n()*.68)/117,f=445-h*416-(l?48*(1-h):0),u=c*2.39+n()*.7,d=Math.pow(1-h,.7)*(95+n()*96)+6,g=Math.cos(u)*d,v=d*(.26+.2*Math.sin(u)+n()*.2),p=90+56*h+25*n()+Math.sin(u)*14,m=(n()-.5)*12;s(192+m,f,192+g,f+v-8,Math.max(.7,d*.015),r(p*.6));for(let T=0;T<d*.24+4;T++){let _=n(),M=192+g*_+m,P=f+v*_*_-7*_,A=d*.16*(1-_*.52)+7,R=M+(n()-.46)*A*2,L=P+A*(n()*1.9-.78),k=p+65*n()-12;s(M,P,R,L,1.6+n(),r(k));for(let x=0;x<9;x++){let w=n(),F=M+(R-M)*w,C=P+(L-P)*w;s(F,C,F+(n()-.5)*10,C+9*n()-6,1.1+n(),r(k+n()*54))}}}}else if(l===2||l===3||l===7){let c=l===3;l!==7&&a(467,c?9:18,c?177:69);for(let h=0;h<108;h++){let f=h*2.399,u=Math.sqrt(n()),d=u*Math.cos(f),g=u*Math.sin(f),v=192+d*(c?117:143),p=(l===7?310:201)+g*151;l!==7&&s(192,Math.min(413,p+81+n()*95),v,p,1.2+n()*2.7,r(92));let m=20+n()*32,T=131+38*n()-g*27+16*d;for(let _=0;_<146;_++){let M=6.283*n(),P=Math.sqrt(n()),A=v+Math.cos(M)*m*P,R=p+Math.sin(M)*m*P*.78;e.fillStyle=r(T+48*n()+.6*(p-R)+24*P),e.fillRect(A,R,2+6*n(),3+n()*6)}}if(l===7)for(let h=0;h<300;h++){let f=16+348*n();s(f,501,f+n()*54-27,435-n()*50,n()*5+1,r(90+125*n()))}}else if(l===4){a(370,18,112,6);for(let c=0;c<20;c++){let h=c*2.4,f=110+80*n(),u=Math.cos(h)*f,d=65*Math.sin(h)+35*n(),g=50+n()*71;for(let v=0;v<110;v++){let p=v/110,m=198+u*p,T=139+d*p-4*g*p*(1-p);s(m,T,m+u*.01,T+d*.01-.04*g*(1-2*p),3,r(150));let _=Math.sqrt(p*(1-p))*(29+56*n());s(m,T,m+(n()-.5)*_+.09*u,T+_,1.5+n(),r(134+n()*103+.28*(124-T)))}}}else if(l===5){e.lineCap="round";for(let c=0;c<3;c++){let h=[192,109,273][c],f=[53,166,120][c],u=c?331+29*n():507;c&&s(h,u,192,u,39,r(142)),s(h,f,h,u,43,r(145));for(let d=-16;d<=16;d+=4)s(h+d,f,h+d,u,3,r(145+d*2+40*n()))}e.lineCap="butt"}else for(let c=0;c<440;c++){let h=33+317*n();s(h,508,h+(n()-.46)*91,88+Math.sqrt(n())*358,1+n()*5,r(88+161*n()))}e.restore()}let o=new Fn(i);return o.colorSpace=Yt,o}function Uv(){let i=new Uint8Array(262144),e=941;for(let n=0;n<3;n++){let s=[32,128,256][n],r=new Float32Array(s*s);for(let a=0;a<s*s;a++)r[a]=(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=o*s/256,c=a*s/256,h=l|0,f=c|0,u=(h+1)%s,d=(f+1)%s,g=(l-h)**2*(3-2*(l-h)),v=(c-f)**2*(3-2*(c-f));i[(o+a*256)*4+n]=255*((r[h+f*s]*(1-g)+r[u+f*s]*g)*(1-v)+(r[h+d*s]*(1-g)+r[u+d*s]*g)*v),i[(o+a*256)*4+3]=255}}let t=new ki(i,256,256);return t.generateMipmaps=!0,t.wrapS=t.wrapT=Pn,t.magFilter=mn,t.minFilter=$f,t.needsUpdate=!0,t}function Nv(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let e=i.getContext("2d"),t=["SUSHI    \u2022    \u9BA8","M O T E L","ARCADIA","LOTUS","BISTRO  86","C I N E M A","\u591C   \u5E02","LUMEN","DINER","PHARMACY","K A R A O K E","B O O K S","S A K E","AURORA","HOTEL","C A F \xC9"];for(let s=0;s<16;s++){let r=s%2*512,a=Math.floor(s/2)*128,o=["#ff2566","#5eeaff","#ff9040","#e67aff","#ffe45d","#b8f7ff","#ff2631"][s%7];e.shadowBlur=0,e.fillStyle="#0c0c14",e.fillRect(r,a,512,128),e.strokeStyle=o,e.shadowColor=o,e.shadowBlur=19,e.lineWidth=4,e.strokeRect(r+12,a+12,488,104),e.fillStyle=o,e.font="bold 71px sans-serif",e.textAlign="center",e.textBaseline="middle";for(let l=0;l<2;l++)e.fillText(t[s],r+256,a+68,454);e.lineWidth=1.3,e.strokeStyle="#ffffff",e.strokeText(t[s],r+256,a+68,454)}let n=new Fn(i);return n.colorSpace=Yt,n}function Fv(){let i=document.createElement("canvas");i.width=1024,i.height=768;let e=i.getContext("2d"),t=531,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=(a,o,l,c,h)=>{e.fillStyle=h,e.fillRect(a,o,l,c)};for(let a=0;a<6;a++){e.save(),e.translate(a%2*512,Math.floor(a/2)*256),e.beginPath(),e.rect(0,0,512,256),e.clip();let o=e.createLinearGradient(0,0,0,256);o.addColorStop(0,"#201c24"),o.addColorStop(.44,["#bd8b56","#4f5562","#c89172","#78462f","#36444a","#ae8763"][a]),o.addColorStop(1,"#3d2c29"),s(0,0,512,256,o);for(let l=0;l<4;l++){let c=12+l*125;s(c,60,103,113,"#332527");for(let h=0;h<4;h++){for(let f=0;f<10;f++)s(c+7+f*9,69+26*h,5+n()*4,17+n()*5,"hsl("+(25+n()*52)+",52%,"+(18+n()*54)+"%)");s(c+4,92+h*26,95,1,"#ad855b")}}if(s(0,169,512,80,"#43322b"),s(0,169,512,7,"#dca363"),a%2===0){s(146,45,210,94,"#27221d"),s(152,52,198,82,"#403a31"),e.textAlign="center",e.font="bold 13px sans-serif",e.fillStyle="#ead6b1",e.fillText(["COFFEE   &   TEA","","KITCHEN","","COUNTER"][a],251,70);for(let l=0;l<6;l++)for(let c=0;c<2;c++)s(167+c*90,79+l*8,26+n()*34,2,"#d8c4a7"),s(230+c*90,79+l*8,8,2,"#f9dd96")}for(let l=0;l<4;l++){let c=60+l*124,h=46+n()*31;s(c,0,2,h,"#181516"),e.shadowBlur=26,e.shadowColor="#ffc14c",s(c-13,h,26,7,"#ffeccc"),e.shadowBlur=0,s(c-18,h-6,36,8,"#372426")}for(let l=0;l<4;l++){let c=n()*484,h=145+n()*19;e.fillStyle=a===1?"#1e2430":"#291f21",e.beginPath(),e.ellipse(c,h,10,12,0,0,7),e.fill(),s(c-4,h+10,8,8,e.fillStyle),e.beginPath(),e.ellipse(c,h+53,18,40,0,0,7),e.fill()}for(let l=0;l<5;l++){let c=l*104;s(c,195,82,8,"#9d7755"),s(c+39,203,6,55,"#372620")}for(let l=0;l<3;l++)e.fillStyle="rgba(154,196,255,.09)",e.beginPath(),e.moveTo(159*l,0),e.lineTo(54+159*l,0),e.lineTo(124+159*l,256),e.lineTo(68+159*l,256),e.fill();for(let l=0;l<=4;l++)s(l*128-4,0,8,256,"#191c23");s(0,28,512,6,"#141824"),s(0,222,512,34,"#181c22"),e.restore()}let r=new Fn(i);return r.colorSpace=Yt,r}function yd(){let i=Uv(),e=_d(),t=Nv(),n=Fv(),s={wsNoise:{value:i},wsTime:{value:0},wsSun:{value:1},wsWind:{value:0},wsSnow:{value:0},wsWet:{value:0},wsRain:{value:0},wsTint:{value:new Ke(10992326)},wsFlash:{value:0}};function r(A,R,L=""){return A.onBeforeCompile=k=>{Object.assign(k.uniforms,s);let x=`uniform float wsTime, wsSun, wsWind, wsSnow, wsRain, wsWet, wsFlash; varying vec2 wtex; varying vec3 wpos;
`;k.vertexShader=x+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wtex=uv;`+L+`
wpos=(modelMatrix*vec4(transformed,1.)).xyz;`),k.fragmentShader=x+`uniform vec3 wsTint; uniform sampler2D wsNoise;
`+k.fragmentShader.replace("#include <opaque_fragment>",R+`
#include <opaque_fragment>`)},A.customProgramCacheKey=()=>R,A}let a=(A={})=>new _l({vertexColors:!0,side:xt,...A}),o=r(a(),`
   vec2 p=wtex+vec2(wpos.y*.41,wpos.y*.27);
   vec3 mountain=texture2D(wsNoise,p/1024.).rgb;
   vec3 fields=texture2D(wsNoise,p/96.).rgb;
   vec3 grit=texture2D(wsNoise,p/9.).rgb;
   vec3 slope=normalize(cross(dFdx(wpos),dFdy(wpos)));
   float sunward=clamp(dot(slope,vec3(.7,.5,-.3)),0.,1.);
   float cliff=smoothstep(.16,.65,1.-abs(slope.y));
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
  `),l=r(a({map:e,alphaTest:.36}),`
    outgoingLight*=1.44-.22*wsWet;
    float mist=1.-exp(-length(wpos.xz)*.00083);
    outgoingLight=mix(outgoingLight,wsTint,mist*.56);
    float frost=smoothstep(.24,.81,wsSnow)*smoothstep(.18,.76,texture2D(map,vMapUv).r);
    outgoingLight=mix(outgoingLight,vec3(.68,.79,.89)*(.085+.80*wsSun+wsFlash),frost);
  `,`
    float ph=position.x*.176+position.z*.18;
    float weight=fract(uv.y*2.)*fract(uv.y*2.);
    transformed.x+=wsWind*weight*(.18*sin(ph+wsTime*1.5)+.05*sin(ph*2.4+wsTime*3.8));
  `),c=r(new tn({vertexColors:!0,side:xt}),`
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
 `),h=r(a(),`
   vec2 cell=floor(wtex);
   vec2 f=fract(wtex);
   vec3 r=texture2D(wsNoise,(cell+.5)/256.).rgb;
   float win=step(.1,f.x)*step(.18,f.y)*step(f.x,.92)*step(f.y,.86);
   float slat=step(.06,abs(f.x-.5))*step(.02,abs(f.y-.63));
   float lit=step(.70-.28*(1.-wsSun),r.y);
   vec3 warm=mix(vec3(1.,.54,.23),vec3(.57,.82,.96),smoothstep(.48,.56,r.x));
   vec3 tint=vec3(.065,.12,.16)*(.09+wsSun)*(.6+.66*r.z+.65*f.y);
   tint+=.13*wsTint*wsSun*clamp(wpos.y*.014,0.,1.);
   vec3 glass=mix(tint,warm*(.15+.71*r.z)*(.12+.94*(1.-wsSun)),lit);
   outgoingLight*=.70+.3*step(.035,f.y);
   outgoingLight=mix(outgoingLight,glass*(.56+.44*slat),win);
 `),f=r(a(),"outgoingLight*=1.-.19*wsWet;"),u=new tn({map:t,side:xt}),d=r(new tn({side:xt,transparent:!0,opacity:.85,depthWrite:!1}),`
   vec3 n=texture2D(wsNoise,wtex*vec2(.4,.1)+vec2(0.,-wsTime*.44)).rgb;
   diffuseColor.a*=.14+.88*n.r*n.g;
   outgoingLight=vec3(.79,.9,1.)*(.075+.97*wsSun+wsFlash);
 `),g=new $t({transparent:!0,depthWrite:!1,side:xt,uniforms:{...s,specimens:{value:e}},vertexShader:`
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
    }`,fragmentShader:`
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
    }`}),v=r(new tn({side:xt,transparent:!0,depthWrite:!1}),`
    vec2 q=2.*wtex-1.;
    float shade=pow(clamp(1.-dot(q,q),.0,1.),2.);
    outgoingLight=vec3(.005,.012,.008);
    diffuseColor.a=.51*shade;
 `),p=r(a(),`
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
 `),m=r(new tn({map:n,side:xt}),`
    vec3 r=texture2D(wsNoise,wtex*vec2(7.,.67)+vec2(.0,wsTime*.012)).rgb;
    outgoingLight*=.8+.34*(1.-wsSun);
    outgoingLight+=wsTint*(.018+.22*wsSun)*r.x+vec3(.023,.034,.058)*wsWet*(.35+.67*r.g);
 `),T=r(new tn({side:xt,transparent:!0,opacity:.98,depthWrite:!1}),`
    vec2 p=vec2(wtex.x*.42,wtex.y*.031-wsTime*.13);
    vec3 noise=texture2D(wsNoise,p).rgb;
    vec3 streak=texture2D(wsNoise,p*vec2(1.17,2.23)+vec2(.19,-wsTime*.036)).rgb;
    float f=smoothstep(.21,.92,.61*noise.x+.38*streak.y+.27*noise.b);
    outgoingLight=mix(vec3(.105,.29,.34),vec3(.87,.94,.98),f)*(.061+.97*wsSun+wsFlash);
    diffuseColor.a*=(.53+.47*f)*smoothstep(.0,.19,min(wtex.x,1.-wtex.x));
 `),_=r(a(),"outgoingLight*=.91;",`
    float a=wsTime*.84;
    transformed.yz=uv+mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-uv);
 `),M=r(new tn({side:xt,vertexColors:!0}),`
    float pulse=pow(max(.0,cos(wsTime*1.78)),9.);
    outgoingLight*=.25+1.76*pulse;
 `),P={land:o,foliage:l,water:c,wall:h,solid:f,sign:u,foam:d,reflection:g,contact:v,pave:p,store:m,fall:T,rotor:_,beacon:M};return{materials:P,noise:i,update(A,R){s.wsTime.value=A.t,s.wsWind.value=A.wind,s.wsSun.value=A.day,s.wsFlash.value=A.flash,s.wsWet.value=A.wet,s.wsRain.value=A.rain,s.wsSnow.value=Math.max(A.snow,A.season==="winter"?.91:0),R.fog&&s.wsTint.value.copy(R.fog.color)},dispose(){[i,e,t,n,...Object.values(P)].forEach(A=>A.dispose())}}}function Md(i,e){let t={field:{value:e},path:{value:new Ie},location:{value:new Ie},altitude:{value:0},clock:{value:0},haze:{value:new Ke},day:{value:1},flash:{value:0},city:{value:0},coast:{value:0},mountains:{value:1},snow:{value:0},desert:{value:0}},n=`
 uniform sampler2D field;
 uniform vec2 path,location;
 uniform float altitude,clock,day,flash,city,coast,mountains,snow,desert;
 uniform vec3 haze;
 varying vec2 geo;
 varying vec3 ws;
 varying float height;
 `,s=n+`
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
 }`,r=n+`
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
 }`,a=new wn(96e3,96e3,154,154).rotateX(-Math.PI/2),o=new $t({uniforms:t,vertexShader:s,fragmentShader:r,side:xt}),l=new It(a,o);return l.frustumCulled=!1,i.add(l),{update(c,h,f){if(l.visible=c.altitude>165,!l.visible)return;let u=c.region;t.path.value.set(h,f),t.location.value.set(c.seed%91*13,-(c.distance%6784e4)),t.altitude.value=c.altitude,t.day.value=c.day,t.clock.value=c.t,t.flash.value=c.flash,t.haze.value.copy(i.fog?.color||new Ke(11586792)),t.desert.value=u===6?1:0,t.mountains.value=[0,1,3,7,16,19].includes(u)?1.12:[4,5,6,8,15,17].includes(u)?.62:.17,t.coast.value=[8,14,18].includes(u)?1:0,t.city.value=u>=10&&u<=13?1:0,t.snow.value=u===7||c.season==="winter"?1:c.snow},dispose(){a.dispose(),o.dispose(),l.removeFromParent()}}}var{sin:vn,cos:ms,abs:zr,max:jn,min:Br,floor:Kt,sqrt:Ov,imul:Il}=Math,Ll=i=>jn(0,Br(1,i)),xn=i=>(i=Ll(i),i*i*(3-2*i)),Kn=(i,e,t)=>i+t*(e-i),Wi=256,Xi=32,Mi=Wi/Xi,zs=i=>29*vn(i/191)+53*vn(i/433+1),Td=i=>29/191*ms(i/191)+53/433*ms(i/433+1);function Hn(i,e){return zs(i-e)-zs(i)+Td(i)*e}function Na(i){return()=>(i=Il(1664525,i)+1013904223>>>0)/4294967296}function Or(i,e){let t=Il(i,374761393)+Il(e,668265263)|0;return t=(t^t>>>13)*1274126177|0,((t^t>>>16)>>>0)/4294967296}function Vi(i,e){let t=Kt(i),n=Kt(e),s=xn(i-t),r=xn(e-n);return Kn(Kn(Or(t,n),Or(t+1,n),s),Kn(Or(t,n+1),Or(t+1,n+1),s),r)}var bd=new Map,Je=i=>{let e=bd.get(i);return e||(e=new Ke(i),bd.set(i,e)),e},Gi=(i,e)=>Je(i).clone().multiplyScalar(e),In=(i,e,t)=>Je(i).clone().lerp(Je(e),t),Bs=[[1.14,.83,64,5859646,7958374,3693632,3177601],[.76,1,46,4154931,6908775,3498813,4224368],[.32,.66,0,9929026,8681062,13200430,4355194],[1.43,.5,121,7637323,9210502,4809783,3382955],[.58,.31,0,9546058,6513758,4554823,5667706],[.79,.98,37,6720312,7631454,4817728,3313025],[.72,.08,0,12881499,11228464,8293963,7831952],[.56,.47,90,13885666,12041921,12505293,12768993],[.62,.28,9400,8553800,9207654,5597502,3701132],[.055,.085,0,11838297,10323286,7438393,7440528],[.26,.1,0,6842736,7565158,4686411,3232608],[.22,.12,0,4672088,7564645,4027206,2577514],[.24,.28,0,7574087,7895396,4549431,3302262],[.23,.05,0,8092532,9207666,6189885,5339524],[.48,.34,9400,11773549,10190167,7897416,1478568],[.27,.22,0,8492870,9209203,5143604,4416614],[1.14,.43,38,7694915,9463632,5265970,3372151],[.71,.71,250,7697481,8946033,4218675,3176321],[.53,.52,9400,14863510,8550236,5084230,1293757],[1.01,.98,17,5663288,8419171,3300155,4159354]],zv=i=>i===10||i===11,Fa=i=>i>=10&&i<=13,pu=i=>i===4||i===9||i===15,Hi=[0,5,8.9,10.5,13,16,19,22,26,31,38,46,55,65,76,88,101,116,132,150,170,195,225,260,297,337,382,430,482,541,610,680,760,840,926,1020,1120,1230,1350,1480,1620,1770,1940,2120,2320,2540,2780,3050,3350,3690,4100,4600,5300,6500,8e3],mu=class{constructor(){this.p=[],this.c=[],this.uv=[],this.idx=[]}v(e,t,n,s,r=0,a=0){return this.p.push(e,t,n),this.c.push(s.r,s.g,s.b),this.uv.push(r,a),this.p.length/3-1}tri(e,t,n,s){let r=this.v(...e,s);this.v(...t,s),this.v(...n,s),this.idx.push(r,r+1,r+2)}q(e,t,n,s,r,a=0,o=0,l=1,c=1){let h=this.v(...e,r,a,o);this.v(...t,r,a+l,o),this.v(...n,r,a+l,o+c),this.v(...s,r,a,o+c),this.idx.push(h,h+1,h+2,h,h+2,h+3)}box(e,t,n,s,r,a,o,l=!1,c=0,h=0){let f=[e-s/2,t,n-a/2],u=[e+s/2,t,n-a/2],d=[e+s/2,t,n+a/2],g=[e-s/2,t,n+a/2],v=[f[0],t+r,f[2]],p=[u[0],t+r,u[2]],m=[g[0],t+r,g[2]],T=[d[0],t+r,d[2]],_=jn(1,Math.round(s/2.46)),M=jn(1,Math.round(a/2.46)),P=jn(1,Math.round(r/3.3));this.q(f,g,m,v,o,c,h,M,P),this.q(d,u,p,T,o,c+M,h,M,P),this.q(u,f,v,p,o,c,h,_,P),this.q(g,d,T,m,o,c+_,h,_,P),this.q(v,m,T,p,o,0,0,.05,.05)}mesh(e,t){if(!this.idx.length)return;let n=new zt;n.setAttribute("position",new bt(this.p,3)),n.setAttribute("color",new bt(this.c,3)),n.setAttribute("uv",new bt(this.uv,2)),n.setIndex(this.idx),n.computeVertexNormals(),n.computeBoundingSphere();let s=new It(n,e);return t.add(s),s}};function Bv(i,e,t,n){let{region:s,nextRegion:r,mix:a}=t,o=Bs[s],l=Bs[r],c=n.seed%7301,h=n.kind==="plane"?17:0,f=e*c+i,u=Vi(c,i/166),d=Vi(i/300,c+41),g=e>0?Kn(o[2],l[2],a)*(.61+.79*d):0,v=h+14+8*u+4*vn(i/64+c),p=v+g,m=Br(1,g/15),T=Kn(o[0],l[0],a)*(n.elevation??1),_=Kn(Fa(s)?1:0,Fa(r)?1:0,a),M=Kn(pu(s)?1:0,pu(r)?1:0,a),P=Kn(s===6?1:0,r===6?1:0,a),A=Kn(s===16?1:0,r===16?1:0,a),R=In(o[3],l[3],a),L=In(o[4],l[4],a),k=In(o[5],l[5],a);n.season==="spring"&&R.lerp(Je(7970112),.24*(1-_)*(1-P)),n.season==="autumn"&&R.lerp(Je(10778934),.4*(1-_)*(1-P));let x=[],w=[];for(let F=0;F<Hi.length;F++){let C=Hi[F],B=e*C+c*2;if(C<9+h){x.push(-.14),w.push(R);continue}let N=xn((C-p+8)/21),b=xn((C-v+7)/16),U=A*N*xn((C-p-9)/43),D=xn((C-9-h)/11),Q=xn((C-170-h)/958),G=Vi(B/548,f/480),ae=Vi(B/278,f/218),we=Vi(B/107,f/119),Me=Vi(B/51,f/63),$=Vi(B/24,f/34),se=(1-_*(1-xn((C-445)/295)))*(1-M*.98*(1-xn((C-178)/220))),xe=1-zr(G*1.35+ae*.65-1),ge=P*xn((C-110)/208)*xn((G+ae-.93)*7),_e=T*se*D*(.28+1.2*$+1.3*Me+xn((C-52)/215)*(20*ae+24*we+14*Me+6*$)+Q*(239*xe*xe+111*we+61*ae+38*Me+23*$-48)+xn((C-1150)/1700)*(329*G+133*ae)+U*(67+104*we+26*Me)+ge*195);_e*=1-.52*P*(1-ge);let oe=-.14+jn(0,_e)*(1-m+m*N*N*xn((C-p+4)/74));m>0&&(oe-=m*(b*(1-N)*6.3+(1-N)*xn((C-9-h)/10)*.94));let fe=.49+.45*Me+.22*$+.38*we,Ae=Ll(.16*(1-$)+Q*(.4+.82*Me)+U+.65*P+.55*(1-xn((oe+2.5)/2.8))),q=R.clone().lerp(L,Ae).multiplyScalar(fe);oe>12&&oe<205&&Ae<.6&&q.lerp(k,.47),oe>235&&P<.4&&q.lerp(Je(10066336),.35),C>2200&&q.lerp(Je(9543851),.22),x.push(oe),w.push(q)}return{d:i,x:zs(i),z:0,y:x,c:w,side:e,width:g,start:v,end:p,tree:k,water:In(o[6],l[6],a),density:Kn(o[1],l[1],a),region:a>.5?r:s,sh:h}}function kv(i,e,t,n){for(let s=0;s<i.length;s++){let r=i[s],a=Hi.length;for(let o=0;o<a;o++){let l=r.x+Hi[o]*e,c=t.v(l,r.y[o],r.z,r.c[o],l,-r.d);if(s&&o){let h=c-a-1,f=c-a,u=c,d=c-1;e>0?t.idx.push(h,f,u,h,u,d):t.idx.push(h,u,f,h,d,u)}}if(e>0){let o=r.x+9+r.sh,l=r.x+Br(8e3,r.end+30),c=n.v(o,-2.16,r.z,r.water,o,-r.d),h=n.v(l,-2.16,r.z,r.water,l,-r.d);s&&n.idx.push(c-2,h-2,h,c-2,h,c)}}}function Vn(i,e,t){let n=Br(Xi-1,jn(0,Kt(-t/Mi))),s=i[n],r=i[n+1],a=0;for(;a<Hi.length-2&&Hi[a+1]<e;)a++;let o=Ll((e-Hi[a])/(Hi[a+1]-Hi[a])),l=Ll(-t/Mi-n);return o>l?s.y[a]+o*(s.y[a+1]-s.y[a])+l*(r.y[a+1]-s.y[a+1]):s.y[a]+l*(r.y[a]-s.y[a])+o*(r.y[a+1]-r.y[a])}function ps(i,e,t,n,s,r,a,o,l){let c=o?3:2,h=l()*3.14,f=s*[.345,.405,.75,.406,.89,.54,2.6,1.48][r]*(.8+l()*.4),u=r%4/4+5e-4,d=.5-Kt(r/4)*.5+6e-4,g=a.clone().multiplyScalar(r===6?.44:.71),v=a.clone().multiplyScalar(1.12);for(let p=0;p<c;p++){let m=h+p*Math.PI/c,T=ms(m)*f*.5,_=vn(m)*f*.5,M=(l()-.5)*f*.07,P=i.v(e-T,t,n-_,g,u,d);i.v(e+T,t,n+_,g,u+.249,d),i.v(e+T+M,t+s,n+_,v,u+.249,d+.4988),i.v(e-T+M,t+s,n-_,v,u,d+.4988),i.idx.push(P,P+1,P+2,P,P+2,P+3)}}function gu(i,e,t,n,s,r,a){let o,l,c=[e+a()*s*.1,t+s*(.3+a()*.54),n+a()*s*.1];for(let h=0;h<=5;h++){let f=h*1.256637,u=[e+ms(f)*s*.83,t-s*.21,n+vn(f)*s*.64],d=[e+ms(f)*s*.48,t+s*.27,n+vn(f)*s*.42];h>0&&(i.q(o,u,d,l,r),i.tri(d,l,c,r)),o=u,l=d}}function xu(i,e,t,n,s,r,a,o,l){let{solid:c,wall:h}=i,f=o===14||o===2,u=o===0||o===3||o===17||o===1||o===7,d=u?In(7095860,13013843,l()):f?In(13874576,16774886,l()):In(10060918,14801869,l()),g=o===7?Je(15267064):f?In(8799541,12281392,l()):In(3616297,7563608,l());h.box(e,t-1,n,s,r+1,a,d,!0,Kt(l()*110),Kt(l()*110));let v=t+r,p=v+s*(u?.42:o===4?.16:.27),m=[e-s*.59,v,n-a*.56],T=[e-s*.59,v,n+a*.56],_=[e+s*.59,v,n-a*.56],M=[e+s*.59,v,n+a*.56],P=[e,p,n-a*.56],A=[e,p,n+a*.56];c.tri(m,P,_,d),c.tri(M,A,T,d),c.q(m,T,A,P,g),c.q(M,_,P,A,g),c.box(e+s*.26,v,n+a*.26,.69,p-v+.51,.84,Je(8409663)),c.box(e,v-.25,n,s*1.08,.31,a*1.08,g),o===4&&c.box(e,v+r*.08,n,s*1.29,.17,a*1.25,Je(3686473))}function Vv(i,e,t,n,s,r){let a=i.solid,o=25+r()*13,l=t+o;a.box(e,t-.8,n,1.2,o+.8,1.2,Je(12698287));let c=r()*6.28,h=Je(14934222);for(let f=0;f<3;f++){let u=f*2.0944+c,d=ms(u),g=vn(u),v=i.rotor.v(e-s*2.06,l,n,h,l,n);i.rotor.v(e-s*2.06,l+d*5+g*1.6,n+g*5-d*1.6,h,l,n),i.rotor.v(e-s*2.06,l+d*16,n+g*16,h,l,n),i.rotor.idx.push(v,v+1,v+2)}a.box(e,t+o-.72,n,3.7,1.7,1.7,Je(10463143))}function Hv(i,e,t,n){let s=i.solid;for(let r=0;r<5;r++){let a=4-r*.37;s.box(e,t+r*2.8,n,a,2.8,a,Je(r%2?11092272:15984332))}s.box(e,t+14,n,4,.46,4,Je(4538699)),i.beacon.box(e,t+14.4,n,2.2,2,2.2,Je(16771217)),s.box(e,t+16.4,n,3.5,.46,3.5,Je(3355708))}function Gv(i,e,t,n,s,r){let{solid:a,wall:o,sign:l}=i,c=e[Xi/2],h=c.region,f=c.sh,u=zv(h),d=h===13,g=u||d?32:16,v=u||d?39:24,p=s?8:4;for(let m=0;m<p;m++){let T=f+13+v*(m+.5);if(s){if(m===0)for(let _=0;_<Xi;_++){let M=e[_],P=e[_+1],A=(7.4+f)*t,R=(18+f)*t;i.pave.q([M.x+A,.077,M.z],[M.x+R,.077,M.z],[P.x+R,.077,P.z],[P.x+A,.077,P.z],Je(7829369),0,M.d,10.6,Mi),a.q([M.x+A,-.14,M.z],[P.x+A,-.14,P.z],[P.x+A,.077,P.z],[M.x+A,.077,M.z],Je(11380376))}for(let _=0;_<Xi;_+=4){let M=e[_],P=e[_+4],A=t*(T+v/2-3.5);a.q([M.x+A,-.085,M.z],[M.x+A+7*t,-.085,M.z],[P.x+A+7*t,-.085,P.z],[P.x+A,-.085,P.z],Je(4277318))}}for(let _=0;_<Wi/g;_++){let M=-(_+.5)*g,P=e[Kt(-M/Mi)],A=P.x+t*T;if(s&&_%4===0&&a.q([A-v/2,-.066,M+g*.5-3],[A+v/2,-.066,M+g*.5-3],[A+v/2,-.066,M+g*.5+3],[A-v/2,-.066,M+g*.5+3],Je(4408643)),!Fa(P.region)||n()>r.buildings*1.19+.05)continue;let R=(u||d?20:9)+n()*(u||d?10:5),L=(u||d?18:7)+n()*(u||d?7:5);if(u){let k=9+Kt(Dl(n())*(m===0?14:37))*3+Kt(15*Vi(A/160,P.d/188))*3,x=In([5924204,6649471,3556683,7629399][Kt(n()*4)],13287601,n()*.6),w=Kt(83*n()),F=Kt(102*n());if(o.box(A,-.5,M,R,k+.5,L,x,!0,w,F),a.box(A,k-.6,M,R+.54,.82,L+.54,Je(5327690)),a.box(A,k,M,R*.71,1.6+n()*9,L*.75,Je(8157303)),n()>.64&&o.box(A,k+1,M,R*.68,6+n()*29,L*.67,x,!0,w+42,F+2),!s)continue;n()<.5&&a.box(A,k,M,.64,8+n()*27,.64,Je(8419953));for(let N=0;N<=3;N++){let b=M+(N/3-.5)*L;a.box(A-t*R*.5,-.32,b,.62,k*.99,.56,Je(6843502))}let C=h===11,B=A-t*(R/2+.07);if(m<2){let N=B-t*.41;for(let b=-1;b<=1;b++){let U=M+b*L/3,D=L/6,Q=(_+b+12+m)%6,G=Q%2*.5,ae=1-(Kt(Q/2)+1)/3,we=U-t*D,Me=U+t*D;i.store.q([N,.25,we],[N,.25,Me],[N,3.88,Me],[N,3.88,we],Je(16777215),G,ae,.5,1/3),a.box(N-t*.06,.16,we,.23,3.8,.22,Je(3486262))}if(m===0){let b=N-t*2.14;for(let U=-1;U<=1;U+=2){let D=M+U*L*.38;a.box(b,.09,D,.87,.71,2.6,Je(6833719)),a.box(b,.72,D,.92,.14,2.66,Je(9790024)),ps(i.foliage,b,.45,D,1.31,7,Je(6588238),!1,Na(123+_*7+U))}if(_%2===0)for(let U=-1;U<=1;U+=2){let D=M+U*2.1;a.box(b,.11,D,.14,.85,.14,Je(4998464)),a.box(b,.94,D,1.19,.1,1.18,Je(12487001));for(let Q of[-1,1])a.box(b,.11,D+Q*.86,.41,.57,.38,Je(7359807)),a.box(b,.56,D+Q*1.02,.42,.56,.11,Je(8672317))}}}if(a.box(B,3.9,M,2.36,.67,L+.35,Je(C?1972771:10182201)),a.box(B+t*.13,.04,M,2,.18,L+.34,Je(10328474)),C||n()<.74)for(let N=0;N<(C?3:1);N++){let b=Kt(n()*16),U=b%2*.5,D=1-(Kt(b/2)+1)*.125,Q=4.7+N*(5+6*n()),G=Br(13,L*(.4+n()*.48)),ae=G*.25;if(Q+ae>=k)break;let we=B-t*(.82+.04*N),Me=M+(n()-.5)*(L-G);l.q([we,Q,Me-t*G/2],[we,Q,Me+t*G/2],[we,Q+ae,Me+t*G/2],[we,Q+ae,Me-t*G/2],Je(16777215),U,D,.5,.125)}if(C)for(let N=0;N<3;N++){let b=M+L*(.5-N*.5),U=B-t*.55;l.q([U,.6,b],[U,.6,b+t*.22],[U,k-1,b+t*.22],[U,k-1,b],Je(16777215),.08,.38,.002,.001)}}else if(d){let k=5+n()*7;if(a.box(A,-.5,M,R,k,L,In(6773584,10395549,n())),o.box(A,k-.6,M,R+.18,2.2,L+.18,Je(5658966),!0),a.box(A,k+1.5,M,R+1,.5,L+1,Je(8158587)),n()>.62)for(let x=0;x<6;x++)a.box(A+R*.33,k+2+x*4,M,2.15,4,2.15,Je(x%2?10700595:15064520));if(s)for(let x=0;x<4;x++)a.box(A-t*(R/2+2),0,M-L*.36+x*4,3,2.8,3.6,In(10830897,3629953,n()))}else xu(i,A,-.11,M,R,3.4+(n()<.5?3.2:0),L,h,n),s&&(a.box(A-t*(R*.5+1.9),-.2,M+2,3.5,.15,4,Je(11709847)),n()<r.forest&&ps(i.foliage,A-t*(R*.5+2.6),-.35,M-3,5+n()*4,2,Gi(7573827,1.37),!1,n))}}}function Dl(i){return i*i}function Wv(i,e,t,n,s,r){let a=s.region;for(let o=0;o<3;o++){let l=14+s.sh+57*o;for(let c=0;c<4;c++){let h=-c*64-31,f=e[c*8+4],u=In(a===4?7710284:12821340,5602617,n());for(let d=0;d<4;d++){let g=e[c*8+d*2],v=e[c*8+d*2+2],p=l+54;i.solid.q([g.x+t*l,Vn(e,l,g.z)+.13,g.z],[g.x+t*p,Vn(e,p,g.z)+.13,g.z],[v.x+t*p,Vn(e,p,v.z)+.13,v.z],[v.x+t*l,Vn(e,l,v.z)+.13,v.z],u)}if(n()<.26*r.buildings){let d=f.x+t*(l+24);xu(i,d,.25,h,13,4,17,a,n),a===9&&i.solid.box(d+12,0,h+2,5,11,5,Je(10986136))}if(a===9&&n()<.18&&Vv(i,f.x+t*(l+14),0,h-14,t,n),a===15||a===4)for(let d=0;d<3;d++){let g=l+10+d*17;ps(i.foliage,f.x+t*g,Vn(e,g,h)-.18,h-27,2+n()*2.5,7,Gi(s.tree,1.39),!1,n)}}}}function Xv(i,e,t,n){let s=e[16],r=s.end+57,a=Vn(e,r,s.z),o=s.end-2;if(a<10||s.width<12||s.width>600)return;let l;for(let c=0;c<=20;c++){let h=c/20,f=s.z+vn(h*5)*5,u=s.x+t*Kn(r,o,h),d=Vn(e,Kn(r,o,h),f),g=jn(-2.13,d+.65,a*(1-h*h*1.25)),v=1.9+h*3+.62*vn(12*h),p=[u,g,f-v],m=[u,g,f+v];l&&i.foam.q(l[0],l[1],m,p,Je(16777215),0,c*.24,1,.24),l=[p,m]}}function qv(i,e,t){let n=e.x+e.end,s=e.z,r=e.region===16,a=(r?19:12)+t()*6,o=2.4+t()*1.4,l=r?11767145:8491133,c=n+1.75;for(let f=-5;f<=5;f++){let u=Math.abs(f),d=a+(u<2?-.24:3+t()*4)-Math.max(0,u-3)*4,g=s+f*3.5,v=n+(u<2?2.2:.45)+t()*.55,p=-4.2,m=Na(12987+f),T;for(let _=1;_<=5;_++){let M=-4.2+(d+4.2)*_/5,P=v+t()*.82+_/5*.28,A=Gi(l,.83+t()*.69),R=u>1?P-4.2*(1-_/5)-m()*1.34:P,L=[[R,M,g-2.57],[R-.8-m(),M-.5+m(),g+.56],[R+.78,M+.26,g+2.62],[P+15,M-.31,g+2.53],[P+14,M-.43,g-2.79]];T||(T=L.map(k=>[k[0]-1,p,k[2]]));for(let k=0;k<5;k++){let x=(k+1)%5;i.land.q(T[k],T[x],L[x],L[k],A,2*f+k*3,_*4,3,4)}if(_===5)for(let k=1;k<4;k++)i.solid.tri(L[0],L[k],L[k+1],A);u>=2&&_<5&&(gu(i.solid,R-.5,M-2,g-1,1.3+m()*3,A,m),m()<.56&&ps(i.foliage,R-1.2,M-1,g,1.3+m(),7,Gi(7574350,1.42),!1,m)),T=L,p=M}if(u>=2){ps(i.foliage,v+2.4,d-.28,g,5+t()*5,+!!(f%2),Gi(3693624,1.48),!1,t);for(let _=0;_<3;_++)gu(i.solid,v-2+t()*2,-2.5,g+t()*4,1.8+t()*3,Gi(l,.6+t()*.38),t)}}for(let f=-1;f<=1;f++){let u;for(let d=0;d<=18;d++){let g=d/18,v=(a+2.32)*g*g,p=c-1.4-4.9*g-.39*Math.abs(f),m=s+f*(o*.72+.87*g)+Math.sin(g*10+f*3)*.23,T=(f===0?o*.78:o*.34)*(.8+g*.48),_=[p,a-v,m-T],M=[p-.28,a-v,m+T];u&&i.fall.q(u[0],u[1],M,_,Je(16777215),0,(d-1)*.165,1,.165),u=[_,M]}}let h=c-6.21;i.fall.q([c+3,a,s-o],[c+3,a,s+o],[c-1.45,a,s+o],[c-1.45,a,s-o],Je(16777215));for(let f=0;f<12;f++){let u=h+t()*3.8-1.7,d=s+t()*o*2-o;i.foam.q([u,-2.12,d-2],[u,-2.12,d+2],[u-.35,-1.14+t(),d+1.07],[u-.35,-.92+t(),d-1.07],Je(16777215))}i.foam.q([h+3,-2.085,s-o*1.81],[h+3,-2.085,s+o*1.81],[h-5,-2.085,s+o*2],[h-5,-2.085,s-o*2],Je(16777215))}function*Yv(i,e,t,n,s,r){let a=Na(Il(n+15,2654435769)+r.seed+t*491),o=e[Xi/2],l=o.region,c=t===1&&s&&(l===1||l===16)&&(n===0||Or(n,r.seed)<.55)?e[n===0?3:10+Kt(Or(r.seed,n)*11)]:null,h=Fa(l),f=pu(l),u=l===6,d=l===5||l===18||l===14;if(h&&(Gv(i,e,t,a,s,r),yield),f&&s&&Wv(i,e,t,a,o,r),!h&&!f&&s){if(t===1&&(l===8||l===14||l===18)&&(n===0||a()<.38)){let T=13+o.sh;Hv(i,o.x+T,Vn(e,T,o.z)-1,o.z)}if(l===0&&a()<.31&&Xv(i,e,t,a),c&&c.width>13&&c.width<480&&qv(i,c,Na(r.seed+n)),l!==19&&a()<(l===3||l===17||l===14?.79:.29)*r.buildings){let T=o.width>420?13+o.sh:o.end+19,_=Vn(e,T,o.z);_>-1&&xu(i,o.x+t*T,_-1.2,o.z,10,5.8,12,l,a)}if(t===1&&(l===17||l===18||l===14||l===8)){let T=o.x+o.start-6,_=7+23*a();i.solid.box(T+_*.5,-1.97,o.z,_,.21,2,Je(8412994));for(let M=0;M<=_;M+=3)for(let P of[-1,1])i.solid.box(T+M,-2.43,o.z+P,.2,1.18,.2,Je(6440238));if(a()<.8){let M=T+_+6,P=o.z-5;i.solid.box(M,-2.45,P,4.8,1,2.3,Je(15063997)),i.solid.box(M,-2,P,.13,8,.13,Je(5719346)),i.solid.tri([M,-.68,P],[M,5.66,P],[M+3,-.68,P],Je(15986149))}}}let g=Na(r.seed+n*213+t*991),v=[.6,1,1.32,1.56][r.quality]||1,p=(s?1160:370)*v*r.forest;for(let T=0;T<p;T++){T%250===249&&(yield);let _=-a()*Wi,M=e[Kt(-_/Mi)],P=a(),A=M.sh+10+P*566+Dl(P)*142;if(h&&A<340||f&&A<192||A>180&&u)continue;let R=Vn(e,A,_);if(R<-.91||R>285)continue;let L=zs(M.d+M.z-_)+t*A,k=M.density;if(A<M.start+2&&M.width>5&&l!==1&&l!==5&&l!==19&&(k*=.33),n===0&&_>-35&&A<32&&l===0&&t>0||c&&A<c.end+23&&zr(_-c.z)<25||a()>k*(.59+Vi(L/54,(M.d+r.seed)/51)))continue;let x=(7+a()*13)*(1+Br(.62,A/530)),w=+(a()>.53);d?(w=a()<(l===5?.31:.88)?4:2,x*=.77):u?(w=5,x*=.32):l===2||f||h?(w=a()>.58?3:2,x*=.81):a()<.19&&l!==7&&(w=3,x*=.85),A<23&&(x*=.71);let F=A<42&&s,C=M.tree.clone();if((w===3||w===2)&&(r.season==="autumn"||l===2?C=In(13256994,16762422,a()):r.season==="spring"?C=In(11784797,7382837,a()):C.lerp(Je(10530633),.53)),C.multiplyScalar((.84+a()*.88)*(R>79?1.27:1.49)),ps(i.foliage,L,R-jn(.37,.062*x),_,x,w,C,F,a),s&&r.quality!==0&&t===1&&M.width>14&&A>M.end&&A<M.end+55&&R<14&&ps(i.reflection,L,R-jn(.37,.062*x),_,x,w,C,!1,g),s&&A<152&&r.quality>0&&_<-4&&_>-252){let B=x*.26,N=x*.24;i.contact.q(...[[-B,-N],[-B,N],[B,N],[B,-N]].map(([b,U])=>[L+t*b,Vn(e,A+b,_+U)+.084,_+U]),Je(16777215))}if(F&&w<4){let B=Je(6178098),N=x*.013;i.solid.box(L,R-.72,_,N,x*.39,N,B);for(let b=0;b<4;b++){let U=b*1.57+a(),D=R+x*(.23+a()*.16);i.solid.tri([L-N,D,_],[L+N,D+.15,_],[L+ms(U)*x*.14,D+a()*2,_+vn(U)*x*.14],B)}}}if(!s||h)return;if(!u&&r.quality>0){let T=r.season==="spring",_=r.season==="autumn",M=[5464877,7832381,9474125,4808241,7369783];for(let P=0;P<405*v;P++){P%160===159&&(yield);let A=-g()*Wi,R=e[Kt(-A/Mi)],L=7.55+R.sh+g()*7.9,k=zs(R.d+R.z-A)+t*L,x=Vn(e,L,A)-.048;if(x<-.94)continue;let w=Gi(_?9597234:M[Kt(g()*5)],1.1+g()*.85),F=.27+.59*g(),C=(g()-.43)*.34;for(let B=0;B<7;B++){let N=g()*6.28,b=vn(N),U=ms(N),D=.11*b,Q=.11*U,G=k+D,ae=x+F*(.5+g()*.6),we=A+Q,Me=[G+.28*b+C,ae,we+.28*U];if(i.solid.tri([G-U*.031,x,we+b*.031],[G+U*.031,x,we-b*.031],Me,w),B===0&&g()<(T?.53:.13)){let $=Je(g()>.45?15318353:14011589);i.solid.tri(Me,[Me[0]-.038,ae+.083,Me[2]+.056],[Me[0]+.069,ae+.085,Me[2]-.045],$)}}}}let m=344*v;for(let T=0;T<m;T++){let _=-a()*Wi,M=e[Kt(-_/Mi)],P=8+M.sh+a()*(5+9*a()),A=zs(M.d+M.z-_)+t*P,R=Vn(e,P,_);if(!(R<-2.12)){if(T<39){let L=.18+Dl(a())*(u?4:1.68);gu(i.solid,A,R-.1,_,L,Gi(Bs[l][4],.62+a()*.76),a)}else if(R>-1.65&&!u){let L=a()>.85?7:6,k=L===7?.42+a()*1.09:.31+a()*.59;ps(i.foliage,A,R-.11,_,k,L,Gi(r.season==="autumn"?11902038:L===7?Bs[l][5]:Bs[l][3],1.36+a()*.75),!1,a)}}}}function Sd(i,e){let t=i.region,n=i.nextRegion??t;if(t===n||!(i.span>0)||!i.route||i.route.length<2)return{region:t,nextRegion:n,mix:i.mix||0};let s=i.duration?i.duration*60/i.route.length:i.span,r=jn(530,s*(i.kind==="plane"?jn(80,i.speed):i.kind==="train"?27:21)),a=(e-i.distance)/r,o=i.routeClock/s,l=Math.min(1.9999,jn(-.999,o+a)),c=i.route.length,h=i.routeIdx||0,f=Kt(l),u=xn((l-f-.61)/.39);return i.route[h]!==t?{region:t,nextRegion:n,mix:i.mix||0}:f===0?{region:t,nextRegion:n,mix:u}:f<0?{region:i.route[(h+c-1)%c],nextRegion:t,mix:u}:{region:n,nextRegion:i.route[(h+2)%c],mix:u}}function*wd(i,e,t,n,s){let r=i*Wi,a=new gn,o=e>1?8:1,l={};for(let h in n)l[h]=new mu;let c=Array.from({length:Xi+1},(h,f)=>{if(f>0&&f<Xi)return Sd(t,r+f*Mi);let u=i+(f===0?0:1);return s.has(u)||s.set(u,Sd(t,u*Wi)),s.get(u)});for(let h of[-1,1]){let f=[];for(let u=0;u<=Xi;u+=o){let d=Bv(r+u*Mi,h,c[u],t);d.z=-u*Mi,f.push(d)}kv(e===1?f.filter((u,d)=>!(d%2)):f,h,l.land,l.water),yield,e<2&&(yield*Yv(l,f,h,i,e===0,t),yield)}for(let h in l)h==="water"&&c.every(f=>!Bs[f.region][2]&&!Bs[f.nextRegion][2])||l[h].mesh(n[h],a)&&(yield);return a.matrixAutoUpdate=!1,{G:a,tier:e}}function Zv(i){let e;do e=i.next();while(!e.done);return e.value}function Jv(i){let t=new zt,n=new Ot(new Float32Array(693),3);t.setAttribute("position",n),n.setUsage(Nr);let s=new tn({color:3488835,side:xt}),r=new It(t,s);r.frustumCulled=!1,i.add(r);function a(o){let l=((o.distance+7.4*o.t+346)%790+790)%790-395;if(r.visible=o.altitude<94&&o.day>.12&&zr(l)<348&&!Fa(o.region)&&o.tunnel<.03,!r.visible)return;let c=Hn(o.distance,l)+49+vn(o.t*.21)*13;r.position.set(c,o.region===16?28:14+5*vn(o.t*.25),l);let h=0;function f(u,d,g){n.setXYZ(h++,u,d,g)}for(let u=0;u<11;u++){let d=u%2?-1:1,g=d*u*1.43,v=vn(u*17+o.t*.4)*2.41,p=-u*1.72+vn(u*18),m=vn(o.t*8.4+u*7)*(.2+.38*Dl(vn(o.t*.43+u*2.8)));f(g-.21,v,p-.53),f(g+.21,v,p-.53),f(g,v,p+.61);for(let T of[-1,1]){let _=g+.58*T,M=v+.16+m*.53;f(g,v,p+.36),f(_,M,p+.12),f(g,v,p-.23),f(g,v,p-.23),f(_,M,p+.12),f(_,M,p-.13),f(_,M,p+.12),f(g+1.12*T,v+m,p-.33),f(_,M,p-.13)}}n.needsUpdate=!0}return{update:a,dispose(){r.removeFromParent(),t.dispose(),s.dispose()}}}function Pl(i){i.G.removeFromParent(),i.G.traverse(e=>e.geometry?.dispose())}function Ad(i,e){let t=yd(),n=Jv(i),s=Md(i,t.noise),r=new Map,a=new Map,o="",l=null;function c(){l=null,r.forEach(Pl),r.clear(),a.clear()}function h(f,u){let d=[f.seed,f.routeKey??f.route?.join(",")??f.region,f.quality,f.season,f.kind==="plane",Math.round(f.forest*20),Math.round(f.buildings*20),f.elevation].join(":");d!==o&&(c(),o=d),t.update(f,i),n.update(f);let g=f.altitude>900,v=g?10:f.quality===0?9:f.quality===1?13:16,p=f.distance,m=Kt(p/Wi),T=zs(p),_=Td(p),M=1/Ov(1+_*_),P=M*_;if(s.update(f,M,P),f.altitude>2010){r.size&&c(),f.chunks=1;return}let A=!r.size||!r.has(m)||!g&&r.get(m).tier===2;if(l){let R=performance.now()+2.35,L;do L=l.job.next();while(!L.done&&performance.now()<R);L.done&&(r.has(l.i)&&Pl(r.get(l.i)),i.add(L.value.G),r.set(l.i,L.value),l=null)}for(let[R,L]of r)zr(R-m)>v&&(Pl(L),r.delete(R));for(let R of a.keys())zr(R-m)>v+1&&a.delete(R);for(let R=0;R<=v*2;R++){let L=R%2?-(R+1)/2:R/2,k=m+L,x=zr(L),w=g?2:x<=1?0:x<=(f.quality===0?2:3)?1:2,F=r.get(k);if(!F||F.tier!==w){if(A||!F&&x<2)F&&Pl(F),F=Zv(wd(k,w,f,t.materials,a)),i.add(F.G),r.set(k,F);else if(!l){let B={...f,route:f.route?.slice()};l={i:k,job:wd(k,w,B,t.materials,a)}}}if(!F)continue;let C=p-k*Wi;F.G.matrix.set(M,0,P,-T*M+P*C,0,1,0,0,-P,0,M,T*P+M*C,0,0,0,1),F.G.matrixWorldNeedsUpdate=!0}f.chunks=r.size}return h(e,0),{update:h,dispose(){c(),t.dispose(),s.dispose(),n.dispose()}}}var Oa=new V;function Qn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var kr=class extends oi{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new V,l=new V,c=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new V,v=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*r,h[p+1]=c.y*Math.sign(o.y)+l.y*r,h[p+2]=c.z*Math.sign(o.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),u[m+0]=Qn(g,l,"z","y",r,n),u[m+1]=1-Qn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[m+0]=1-Qn(g,l,"z","y",r,n),u[m+1]=1-Qn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[m+0]=1-Qn(g,l,"x","z",r,e),u[m+1]=Qn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[m+0]=1-Qn(g,l,"x","z",r,e),u[m+1]=1-Qn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[m+0]=1-Qn(g,l,"x","y",r,e),u[m+1]=1-Qn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[m+0]=Qn(g,l,"x","y",r,e),u[m+1]=1-Qn(g,l,"y","x",r,t);break}}};var Ed=[];function Cd(){let i=8926633,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=[];function n(u,d,g){let v=Ed[t.length];v||(v=document.createElement("canvas"),v.width=u,v.height=d,g(v.getContext("2d"),u,d),Ed[t.length]=v);let p=new Fn(v);return p.colorSpace=Yt,p.wrapS=p.wrapT=Pn,p.anisotropy=4,t.push(p),p}function s(u){return n(512,512,(d,g,v)=>{let p=d.createImageData(g,v),m=Math.sin,T=Math.PI*2/g;for(let _=0;_<g;_++){let M=m(_*T)*6+m(_*T*3)*1.3+m(_*T*11)*.35;for(let P=0;P<v;P++){let A=4*(g*P+_),R=215+(e()-.5)*26;if(u){let L=(P+M+2*m(T*(P*5+_*2))+5*m(T*P*6))*T;R+=12*m(43*L)+9*m(L*103)+10*m(13*L)-36*Math.pow(.5+.5*m(16*L),7)}else R+=18*m((_+P)*T*128)+18*m(_*T*256+.5)-16*m(P*T*128);p.data[A]=R+6,p.data[A+1]=R,p.data[A+2]=R-4,p.data[A+3]=255}}d.putImageData(p,0,0)})}let r=s(!0),a=s(!1),o=n(64,64,(u,d,g)=>{let v=u.createRadialGradient(32,32,0,32,32,31);v.addColorStop(0,"rgba(0,0,0,.95)"),v.addColorStop(.6,"rgba(0,0,0,.55)"),v.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=v,u.fillRect(0,0,d,g)}),l=n(256,256,(u,d,g)=>{let v=u.createRadialGradient(115,80,4,128,128,128);v.addColorStop(0,"#572713"),v.addColorStop(.78,"#331505"),v.addColorStop(.95,"#a96734"),v.addColorStop(1,"#e2c499"),u.fillStyle=v,u.fillRect(0,0,d,g);for(let p=0;p<1100;p++){let m=e()*Math.PI*2,T=126-Math.pow(e(),5)*22;u.fillStyle=e()>.3?"#d3a264":"#663e1f",u.beginPath(),u.arc(128+Math.sin(m)*T,128+Math.cos(m)*T,e()*2,0,2*Math.PI),u.fill()}u.strokeStyle="#efeddd66",u.lineWidth=5,u.beginPath(),u.arc(128,128,106,3.4,4.5),u.stroke()}),c=n(512,256,(u,d,g)=>{let v=u.createLinearGradient(0,0,0,g);v.addColorStop(0,"#034052"),v.addColorStop(1,"#0a181e"),u.fillStyle=v,u.fillRect(0,0,d,g),u.font="bold 17px sans-serif",u.fillStyle="#ffa96f",u.fillText("W I N D O W    S E A T",28,36),u.fillStyle="#fcfaf2",u.font="37px Georgia",u.fillText("The Continental",28,96),u.font="16px sans-serif",u.fillStyle="#becdd3",u.fillText("PASSENGER SERVICE",28,128),u.fillStyle="#568491",u.fillRect(28,178,450,4),u.fillStyle="#ffd492",u.fillRect(28,178,157,4);for(let p=0;p<7;p++)u.beginPath(),u.arc(29+75*p,180,p==2?10:5,0,Math.PI*2),u.fill();u.fillText("ORIGIN",27,225),u.fillText("ARRIVAL",413,225)}),h=n(128,128,(u,d,g)=>{u.fillStyle="#131313",u.fillRect(0,0,d,g),u.translate(64,64),u.rotate(-2.4),u.fillStyle="#e3e7ef";for(let v=0;v<=48;v++)u.fillRect(-.75,-60,1.5,v%4?5:12),u.rotate(.1);u.rotate(-3.3),u.fillStyle="#f97146",u.fillRect(-1,-53,2,60),u.beginPath(),u.arc(0,0,4,0,Math.PI*2),u.fill()}),f=n(96,96,(u,d,g)=>{let v=u.createRadialGradient(48,48,0,48,48,47);v.addColorStop(0,"rgba(255,255,255,1)"),v.addColorStop(.33,"rgba(255,255,255,.61)"),v.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=v,u.fillRect(0,0,d,g)});return{wood:r,wool:a,shadow:o,coffee:l,display:c,dial:h,veil:f,dispose(){t.forEach(u=>u.dispose())}}}var jt=Math.PI,$v=jt*2,Lt=[-1,1],Vr=V,Kv={train:[2.29,1.76,2.55,2.5,1.87,1.67,3.22],plane:[.93,1.01,1.65,1.02,1.17,1.9],bus:[1.73,1.89,1.75,2.1,1.62,2.34],car:[1.29,1.32,1.33,1.27,1.26,1.22,1.36,1.55]},jv={train:[1197642,14345696,3358809,6519697,7152411,13293016,1584693],plane:[12569554,14738410,16182496,9481669,15122025,5797508],bus:[1917015,12205613,11634260,2504012,5671046,15786431],car:[2570306,8553849,11154725,13031393,16760320,12921878,1514789,4691597]};function Rd(i,e,t,n,s=9){let r=[];for(let a=0;a<4;a++)for(let o=0;o<=s;o++){let l=(a+o/s)*jt/2;r.push([n+(a===0||a===3?1:-1)*(e/2-t)+Math.cos(l)*t,(a<2?1:-1)*(i/2-t)+Math.sin(l)*t])}return r}function Pd(i,e){let{kind:t,model:n}=e,s=t==="train",r=t==="plane",a=t==="bus",o=t==="car",l=s&&n===2||a&&n===3,c=s&&n===6||r&&n===2||a&&n===5||o&&n>=6,h=s&&n===4||a&&n===4||o&&(n===2||n===7),f=s&&n===0,u=s&&n===3||r&&n===5||a&&n===2||o&&[0,1,3,5].includes(n),d=s&&n===3||a&&n===2,g=s&&n===5||a&&n===1,v=o&&n===7||a&&n===5,p=r&&n<=1,m=r&&[3,4].includes(n),T=Kv[t][n],_=o?n===6?5:n===7?3:2:r?[17,19,7,11,3,7][n]:a?7:9,M=s?3.13:r?[3.64,5.62,2.35,2.76,1.84,3.29][n]:o?n===7?2.07:1.88:2.58,P=M/2,A=o?[1.32,1.51,1.41,1.35,1.39,1.19,1.43,1.97][n]:r?[2.25,2.44,1.94,2.05,1.55,2.3][n]:d?1.97:a?2.18:2.34,R=d?2.15:0,L=A+R,k=T*_,x=k/2,w=o?A*(v?.49:.45):r?[.49,.52,.63,.5,.72,1.52][n]:s?[1.04,1.01,1.12,1.29,.9,1.13,1.69][n]:[.98,1.12,1.09,1,.9,1.24][n],F=o?T-.16:r?[.445,.481,.89,.51,.93,1.72][n]:T-(h?.4:g?.28:.33),C=o?A*.68:r?Math.min(1.26,A*.61):d?1.16:1.31,B=Math.min(F*.47,w*.44,o?.092:r?.3:h?.087:.164),N=o?.53:r?[.502,.53,.61,.51,.54,.84][n]:a?.91:s&&n===4?.88:1.055,b=o?.022:r?.066:.067,U=o&&_===2?T*.5:0,D=-x+T*.5,Q=x-T*.5,G=new gn;i.add(G);let ae=Cd(),we=new Map,Me=[],$=[],se=[],xe=[],ge=[],_e=[],oe=[],fe=[],Ae=new Vr,q={};function E(W=0,pe=0,ve=0,te=G,ue=!1){let le=new gn;return le.position.set(W,pe,ve),te.add(le),ue&&se.push(le),le}function me(W,pe=null,ve=21,te=.12,ue={}){let le=[W,pe?.id,ve,te].join(",");if(!Object.keys(ue).length&&q[le])return q[le];let Ee=new vl({color:W,map:pe,shininess:ve,specular:ve>50?9339504:ve>20?3747624:1578774,emissive:W,emissiveMap:pe,emissiveIntensity:te,...ue});return te>0&&$.push([Ee,te]),Object.keys(ue).length||(q[le]=Ee),Me.push(Ee),Ee}function ce(W,pe=null,ve={}){let te=new tn({color:W,map:pe,...ve});return Me.push(te),te}let ne=me(h?8864294:f?8536097:v?12618841:6897966,ae.wood,48,.26),ie=me(h?8738358:r?9673908:9794644,ae.wool,6,.29,{side:xt}),Se=me(15326147,ae.wool,10,.18),Y=me(14866631,null,32,.25),S=me(h?6434592:f?4794652:3416349,ae.wood,32,.16),y=me(jv[t][n],null,65,.016),O=me(h||f?14065488:r?1327974:11781322,null,44,.08),X=me(h||f||c||l?13867087:11450041,null,92,.29),z=me(1119255,null,18,.09),K=me(2104858,null,8,.16),Ce=me(7897480,null,91,.11),Re=me(13950177,null,93,.15),Le=me(h?7941672:r?2438482:o?n===5?7546399:3158073:a?n===1?3237253:3359317:f?2114368:c?7882545:3621971,ae.wool,17,.27),et=h||l||c||f?S:o?z:Y,Te=h||l||c||f?ne:o?Le:me(12173502,null,32,.21),ke=me(r?3421770:3419178,ae.wool,8,.19),$e=ce(16766098),je=ce(16775133),Ve=ce(16400673),pt=ce(16777215,ae.display),ht=ce(16182732,ae.dial),ut=ce(1248265,ae.shadow,{transparent:!0,opacity:.72,depthWrite:!1}),J=me(4932930,null,82,.1),ze=ce(6867919);function de(W,pe,ve=0,te=0,ue=0,le=G){let Ee=new It(W,pe);return Ee.position.set(ve,te,ue),le.add(Ee),Ee}function be(W,pe){return we.has(W)||we.set(W,pe()),we.get(W)}function Z(W,pe,ve,te,ue,le,Ee,De,Ne=0){let Ze=be([le,Ee,De,Ne].join("/"),()=>Ne?new kr(le,Ee,De,Ne>.08?2:1,Ne):new oi(le,Ee,De));return de(Ze,pe,ve,te,ue,W)}function ye(W,pe,ve,te,ue,le,Ee,De="y",Ne=16,Ze=le){let Ue=de(be(["t",le,Ee,Ne,Ze].join("/"),()=>new Ls(le,Ze,Ee,Ne)),pe,ve,te,ue,W);return De==="x"&&(Ue.rotation.z=-jt/2),De==="z"&&(Ue.rotation.x=jt/2),Ue}function it(W,pe,ve,te,ue,le,Ee,De){let Ne=de(be("oval",()=>new Ir(1,14,10)),pe,ve,te,ue,W);return Ne.scale.set(le,Ee,De),Ne}function Bt(W,pe,ve,te,ue,le,Ee,De="z"){let Ne=de(be("r"+le+"/"+Ee,()=>new Ia(le,Ee,8,36)),pe,ve,te,ue,W);return De==="x"&&(Ne.rotation.y=jt/2),De==="y"&&(Ne.rotation.x=jt/2),Ne}function kt(W,pe,ve,te,ue,le,Ee,De=!1){let Ne=de(be("plane"+le+"/"+Ee,()=>new wn(le,Ee)),pe,ve,te,ue,W);return De&&(Ne.rotation.x=-jt/2),Ne}function rt(W,pe,ve,te,ue=.01){let le=new Vr(...te).sub(new Vr(...ve)),Ee=ye(W,pe,...ve,ue,le.length(),"y",8);return Ee.position.addScaledVector(le,.5),Ee.quaternion.setFromUnitVectors(new Vr(0,1,0),le.normalize()),Ee}function Qt(W,pe,ve,te,ue){let le=new zt;return le.setAttribute("position",new bt(ve,3)),le.setAttribute("uv",new bt(ue||new Array(ve.length/3*2).fill(0),2)),le.setIndex(te),le.computeVertexNormals(),de(le,pe,0,0,0,W)}function Xn(W,pe,ve,te,ue,le,Ee,De,Ne,Ze,Ue=!1){let He;function st(vt,Nt,Vt,Jt=!1){let Ge=r&&Math.abs(ve)<.011?14:6,Pt=(Jt?Rd(Ee,De,1e-5,De/2,Ge):Rd(te+2*Nt,ue+2*Nt,Ze+Nt,pe,Ge)).map(([Qe,ot])=>[vt,Qe,ot+(Jt?Ne:ve)]);if(He){let Qe=[],ot=[],Et=[];for(let nt=0;nt<Pt.length;nt++){let yt=nt*2,Xt=(nt*2+2)%(Pt.length*2);Qe.push(...He[nt],...Pt[nt]),Et.push(He[nt][2]*.74,He[nt][1]*.8,Pt[nt][2]*.74,Pt[nt][1]*.8),ot.push(yt,yt+1,Xt,Xt,yt+1,Xt+1)}Vt.side=xt,Qt(W,Vt,Qe,ot,Et)}He=Pt}let tt=Math.min(.99,(Ee-te)/.29,(De/2-Math.abs(pe-De/2)-ue/2)/.145,Ue?.57:1);st(le+.021,.016*tt,null),st(le+.01,0,z),st(le-.004,0,K),st(le-.011,.011*tt,z),st(le-.012,.018*tt,Ce),st(le-.014,.022*tt,z),st(le-b+.008,.047*tt,r?Y:Te),st(le-b,.056*tt,r?Y:X),st(le-b-.001,.065*tt,r?Y:X),st(le-b+.005,.072*tt,r?Y:K),st(le-b+.005,0,et,!0),He=null,st(le+.021,.016*tt,null),st(le+.023,.033*tt,K),st(le+.023,0,y,!0)}function Qa(W,pe){let ve=w+.151,te=36,ue=12,le=[],Ee=[],De=[],Ne=E(-b-.059,C+.01,pe*(F*.5+.082),W,!0);for(let He=0;He<=ue;He++)for(let st=0;st<=te;st++){let tt=st/te,vt=He/ue,Nt=Math.cos(tt*10*jt+.45*Math.sin(vt*5)),Vt=.58+.43*Math.min(1,Math.pow(Math.abs(vt-.36)*2.45,.8));if(le.push(.021*Nt*Vt-.018*(1-Vt),ve*(vt-.5)+.012*(1-vt)*Nt,-pe*tt*Vt),De.push(tt,vt*3),st<te&&He<ue){let Jt=st+He*(te+1);Ee.push(Jt,Jt+1,Jt+te+1,Jt+1,Jt+te+2,Jt+te+1)}}let Ze=Qt(Ne,ie,le,Ee,De),Ue=E(0,-ve*.14,-pe*.3,Ne);Z(Ue,X,-.024,0,0,.038,.042,.655,.015),Z(Ue,S,-.045,0,0,.004,.017,.61,.002),ge.push([Ne,Ue,Ze,pe])}let eo=[];for(let W=0;W<=(d?1:0);W++){let pe=E(0,W*R);Z(pe,ke,0,-.057,0,M,.114,k);for(let ve of Lt){let te=E(ve*P,0,0,pe);ve<0&&(te.rotation.y=jt),eo.push(te);let ue=f?-.065:0;for(let Ee=0;Ee<_;Ee++){let De=D+Ee*T,Ne=E(0,0,De,te);if(Xn(Ne,C,ve*ue,F,w,0,T,A,0,B,o),(h||f||c||l)&&(Z(Ne,X,-b-.002,C-w/2-.138,0,.008,.01,T),Z(Ne,S,-b-.001,.195,0,.016,.32,T),Z(Ne,X,-b-.011,.35,0,.013,.011,T)),!o&&!r&&(Z(Ne,Te,-.105,C-w/2-.09,0,.138,.044,T,.01),Z(Ne,X,-.176,C-w/2-.092,0,.008,.013,T)),Z(Ne,z,-b-.001,A/2,T*.5-.002,.012,A,.005),h||f||l||c||a&&n===0)if(ye(Ne,X,-.125,C+w/2+.099,0,.013,T,"z",10),Math.abs(De)<.01&&W===(d?1:0))for(let Ze of Lt)Qa(Ne,Ze);else for(let Ze of Lt)for(let Ue=0;Ue<4;Ue++)Z(Ne,ie,-.092,C,Ze*(F*.5+.067-Ue*.046),.057,w+.15,.059,.022);(p||r&&n===3)&&(Z(Ne,Y,-.05,C+w*.5+.072,0,.054,.055,.2,.023),Z(Ne,Ce,-.081,C+w*.5+.068,0,.012,.019,.076,.006))}let le=E(-b-.014,C+w*.5+.054,0,te,!0);if(Z(le,r?Y:Se,0,-.5,0,.023,1,F+.09,.01),Z(le,X,-.015,-1,0,.023,.018,F+.11,.006),Z(le,z,-.031,-.982,0,.012,.026,.108,.005),xe.push([le,ve,W]),Z(te,O,.026,C-w/2-.087,0,.012,.062,k),Z(te,z,.026,.053,0,.02,.096,k),Z(te,et,-.127,A-.06,0,.25,.12,k,.036),!o&&(Z(te,$e,-.236,A-.125,0,.028,.009,k),!u&&A>1.92&&!c&&!l)){Z(te,Te,-.425,A-.183,0,.6,.296,k,.065),Z(te,X,-.715,A-.276,0,.031,.042,k,.012),Z(te,z,-.44,A-.337,0,.156,.024,k,.01);for(let Ee=0;Ee<_;Ee++){let De=D+Ee*T;Z(te,K,-.727,A-.17,De-T*.5,.006,.21,.008),Z(te,X,-.732,A-.19,De,.021,.025,.126,.009);for(let Ne=-1;Ne<=1;Ne++)ye(te,Ce,-.44,A-.353,De+Ne*.125,.045,.013),ye(te,Ne===0?z:$e,-.44,A-.367,De+Ne*.125,.032,.016)}}}if(!u||W===0&&d)Z(pe,Te,0,A+.033,0,M+.05,.066,k,.029);else{for(let ve=0;ve<=_;ve++)Z(pe,et,0,A,-x+ve*T,M,.065,.084,.028);for(let ve of Lt)Z(pe,X,ve*(P-.255),A,0,.052,.075,k,.021)}for(let ve of Lt){let te=E(0,0,x*ve,pe);te.rotation.y=-ve*jt/2,Xn(te,C,0,M-(o?.245:.37),w,0,M,A,0,B,!0),s&&(Z(te,Te,-.04,A*.466,0,.085,A*.93,.73,.036),Z(te,z,-.089,1.27,0,.012,.71,.455,.004),Z(te,X,-.104,.866,.258,.028,.14,.023,.012),kt(te,pt,-.091,1.31,0,.423,.223).rotation.y=-jt/2)}}let ti=P-N,Ti=o?C-.65:.48,qr=[],Yr=821;function Ln(){return(Yr=Math.imul(Yr,1664525)+1013904223>>>0)/4294967296}let to=[8211509,15053719,12812374,10117182,15582112].map(W=>me(W)),Xs=[3358028,7492938,3489338,9725e3,7570578,7426134].map(W=>me(W)),no=[2694681,1512986,7160880,10056264,10131092].map(W=>me(W));function Zr(W,pe,ve,te=!1,ue=!1){let le=E(W,pe,ve,G,!0),Ee=Xs[Math.floor(Ln()*6)],De=to[Math.floor(Ln()*5)],Ne=no[Math.floor(Ln()*5)];le.scale.set(.96+Ln()*.06,.89+Ln()*.14,1);let Ze=te?0:Math.floor(Ln()*4),Ue=E(0,.635,-.016,le,!0);it(le,Ee,0,.291,.031,.183,.295,.126),it(le,Ee,0,.416,.016,.223,.091,.111),ye(le,De,0,.525,0,.055,.142),it(Ue,De,0,0,0,.087,.124,.108),it(Ue,De,0,-.052,-.036,.072,.074,.069),it(Ue,Ne,0,.058,.019,.095,.093,.113),it(Ue,Ne,0,.015,.057,.091,.103,.07),Ln()>.51&&it(Ue,Ne,0,-.065,.077,.111,.168,.064),it(Ue,De,0,-.03,-.106,.014,.02,.017);for(let He of Lt){it(Ue,De,.084*He,-.02,.01,.012,.026,.017),it(Ue,z,.035*He,-.004,-.098,.008,.004,.004),rt(le,Ee,[.181*He,.415,.015],[.19*He,.166,-.094],.054);let st=[.132*He,te?.285:Ze===1?.338:.15,te?-.38:-.266];rt(le,Ee,[.19*He,.166,-.094],st,.042),it(le,De,...st,.043,.041,.06);let tt=[.108*He,ue?-.343:.029,ue?-.054:-.367];rt(le,z,[.096*He,.045,0],tt,.079),rt(le,z,tt,[.106*He,ue?-.79:-Ti+.04,-.46+(ue?.43:0)],.056),it(le,K,.106*He,ue?-.803:-Ti+.055,ue?-.055:-.497,.075,.06,.151)}Ze===1&&(Z(le,Se,0,.335,-.285,.312,.195,.018).rotation.x=-.28),Ze===2&&(Z(le,z,.113,.202,-.28,.078,.137,.012,.005),Z(le,ze,.113,.202,-.27,.07,.126,.003)),_e.push({p:le,head:Ue,pose:Ze,seed:Ln(),driver:te,standing:ue,x:W,z:ve}),qr.push(le,Ue)}let Qi,Jr=[],qs=[];function I(W,pe,ve,te,ue=!1,le=!1){let Ee=(p||r&&n===3)&&!ue&&!le;if((le||!ue&&_e.length<16&&Ln()<.42)&&Zr(W,pe+Ti,ve,le),Ee&&(Jr.push(new Vr(W,pe,ve)),Qi))return;let De=Ee?E(0,0,0,G,!0):E(W,pe,ve);Ee&&(Qi=De),o||kt(De,ut,0,.007,0,te*1.67,.819,!0);let Ne=Ti;Z(De,z,0,Ne*.47,.014,te*.78,Ne*.93,.36,.042),Z(De,Le,0,Ne-.052,-.054,te,.126,.506,.058);let Ze=E(0,Ne,.21,De,ue);ue&&oe.push(Ze);let Ue=o?.549:r?.78:.761;Ze.rotation.x=.108,Z(Ze,Le,0,Ue*.48,0,te,Ue,.145,.066),Z(Ze,Le,0,Ue*.51,-.073,te*.77,Ue*.79,.044,.022),Z(Ze,h||o?Le:Se,0,Ue-.026,-.044,te*.74,.176,.161,.067),!o&&!c&&(Z(Ze,z,0,.347,.078,te*.75,.226,.035,.015),Z(Ze,Te,0,.347,.102,te*.686,.19,.017,.007),Z(Ze,Ce,0,.441,.11,.073,.022,.021,.008),(r||f||a&&n===0||s&&n===1)&&(Z(Ze,z,0,.591,.079,te*.685,.17,.038,.015),kt(Ze,pt,0,.591,.101,te*.594,.132)));for(let He of Lt)Z(Ze,Te,He*te*.46,Ue*.392,-.002,.028,Ue*.746,.109,.013),Z(De,K,He*te*.526,Ne+.181,-.028,.048,.057,.403,.02),Z(De,X,He*te*.526,Ne+.146,-.028,.035,.013,.372,.006),ye(De,z,He*te*.526,Ne+.043,.088,.019,.233)}function j(W,pe,ve,te){let ue=E(W,pe,ve);Z(ue,S,0,.25,0,.834,.49,2.035,.054),Z(ue,Se,0,.536,0,.828,.155,2.037,.072),Z(ue,Le,0,.639,-.293,.839,.1,1.452,.046),Z(ue,Se,0,.699,.334,.819,.038,.153,.015),Z(ue,Y,0,.682,.773,.646,.216,.4,.095);for(let le=-1;le<2;le++)Z(ue,ne,-.423*te,.226,le*.644,.023,.354,.61,.011),Z(ue,X,-.439*te,.279,le*.644,.026,.03,.127,.012)}for(let W=0;W<=(d?1:0);W++){let pe=W*R;for(let ve=0;ve<_;ve++){let te=D+ve*T;if(l||v&&!o&&ve===_-1){for(let ue of Lt)(!v||ue===1)&&j(ue*(P-.535),pe,te,ue);if(ve<_-1)for(let ue of Lt)Z(G,ne,ue*(P-.581),pe+A*.5,te+T/2,1.154,A,.038,.015);continue}if(v&&o&&ve===_-1){j(.48,pe,te-.278,1);continue}for(let ue of Lt){let le=ve===0&&ue<0&&(o||a&&!W||r&&n===4);if(d&&ve===_-1&&ue===-1)continue;let Ee=W===(d?1:0)&&Math.abs(U-te)<.001;if(c&&!o&&ve%2===0&&!Ee&&!le){let De=E(ue*(P-.506),pe,te);De.rotation.y=ue*jt/2,Z(De,Le,0,.273,0,1.56,.46,.581,.08),Z(De,Le,0,.67,.23,1.56,.55,.21,.085),Z(De,Se,.42,.65,.05,.347,.335,.121,.052).rotation.z=.22}else{let De=le&&a?-P+.576:ue*ti,Ne=p?3:r&&n===3?2:1,Ze=p?.419:r&&n===3?.406:a?.506:o?.559:c?.69:.591;for(let Ue=0;Ue<Ne;Ue++)I(De-ue*Ue*(Ze+.053),pe,te,Ze,Ee&&Ue===0,le)}g&&(ye(G,Ce,ue*.487,pe+A*.5,te+.4,.018,A),ye(G,$e,ue*.487,pe+1.09,te+.4,.03,.085),ue===-1&&ve>0&&ve%2===1&&Zr(-.11,pe+.806,te,!1,!0))}if(r&&n===1)for(let ue=-1;ue<=1;ue++)I(.473*ue,pe,te,.422)}if(g)for(let ve of Lt){ye(G,X,ve*.487,pe+A-.2,0,.02,k,"z");for(let te=0;te<_;te++){let ue=D+te*T;ye(G,K,ve*.487,pe+A-.311,ue,.008,.204),Bt(G,z,ve*.487,pe+A-.469,ue,.063,.011,"x")}}}if(d){for(let W=0;W<11;W++)Z(G,Ce,-P+.516,W*.19+.076,Q-.87+W*.157,.719,.114,.182,.026);rt(G,X,[-P+.846,.92,Q-.87],[-P+.846,2.88,Q+.7],.021)}if(v||s&&n===6){let W=-P+.365,pe=o?.413:T*1.46;Z(G,ne,W,.435,pe,.611,.86,1.193,.041),Z(G,Y,W,.877,pe,.654,.049,1.22,.022);for(let ve of Lt)Z(G,Te,W+.313,.483,pe+ve*.281,.026,.644,.534,.011),Z(G,X,W+.33,.704,pe+ve*.281,.021,.028,.157,.008);if(v)Z(G,Ce,W,.893,pe,.434,.032,.571,.014),Z(G,K,W,.91,pe,.319,.012,.469),Bt(G,Re,W-.248,1.022,pe,.113,.013);else{Z(G,z,W+.343,.48,pe,.025,.591,.981);for(let ve=0;ve<19;ve++)it(G,ve%3?Ve:$e,W+.359,.308,pe+ve*.044-.4,.017,.063+Math.sin(ve*11)*.05,.024)}}let re=E(0,0,0,G,!0),he=E(0,0,0,re,!0),ee=Math.max(.52,C-w/2+.012),Pe=Math.max(.252,Math.min(.812,N-.096)),Fe=Math.min(.943,T*.57),We=r?Te:ne;Z(re,S,-Pe*.5,-.041,0,Pe,.071,Fe,.028),Z(re,X,-Pe*.5,-.019,0,Pe+.004,.012,Fe+.004,.006),Z(re,We,-Pe*.5,-.006,0,Pe,.015,Fe,.007);for(let W of Lt)ye(re,X,-.013,-.058,W*Fe*.364,.021,.134,"z"),rt(re,Ce,[-.027,-.41,W*Fe*.365],[-Pe*.624,-.064,W*Fe*.365],.017);let Oe=E(-Math.min(.204,Pe*.53),0,-Fe*.213,re);kt(Oe,ut,0,.003,0,.324,.302,!0),kt(Oe,ut,.027,.0034,.031,.303,.261,!0),ye(Oe,S,0,.006,0,.103,.006,"y",44),ye(Oe,X,0,.0093,0,.094,.001,"y",44),ye(Oe,Y,0,.012,0,.085,.006,"y",44),kt(Oe,ut,0,.0154,0,.152,.152,!0);let at=[[0,.016],[.034,.016],[.035,.019],[.041,.022],[.045,.029],[.049,.051],[.051,.103],[.052,.122],[.051,.126],[.049,.127],[.047,.126],[.046,.122],[.044,.043],[0,.032]];de(new xl(at.map(W=>new Ie(...W)),54),Y,0,0,0,Oe);for(let W of[.115,.118])Bt(Oe,X,0,W,0,.0517,86e-5,"y");let lt=Bt(Oe,Y,0,.077,.059,.032,.0075,"x");lt.scale.z=.72;let Ye=me(15576454,ae.coffee,43,.16,{specular:2497298});ye(he,Ye,0,0,0,.046,.002,"y",48),he.position.set(Oe.position.x,.115,Oe.position.z),Bt(Oe,Ye,0,.115,0,.045,.0017,"y");let Rt=me(932151,null,33,.34);for(let W=0;W<3;W++){let pe=-.011+W*.009;rt(Oe,Rt,[-.049,.059,pe-.008],[-.05,.082-W*.005,pe],.0012),rt(Oe,Rt,[-.05,.082-W*.005,pe],[-.049,.059,pe+.008],.0012)}if(!o&&!r){let W=E(-.278,.016,.208,re);W.rotation.y=-.188,kt(W,ut,0,-.013,0,.47,.382,!0),kt(W,ut,.026,-.012,.022,.415,.31,!0),Z(W,Le,0,0,0,.249,.023,.171,.01),Z(W,Se,0,.019,0,.243,.02,.165,.006),Z(W,Le,0,.032,0,.251,.009,.17,.004),Z(W,X,0,.037,.044,.244,.002,.01),ye(W,X,-.008,.045,-.032,.006,.143,"x"),ye(W,z,.027,.045,-.032,.0067,.061,"x")}let St=E(0,0,0,G,!0),Ht=ce(16772539);if(!o){Z(St,Te,0,0,0,.025,.241,.111,.012),Z(St,z,-.014,-.058,0,.018,.063,.068,.006),Z(St,X,-.024,-.058,0,.005,.009,.032),ye(St,X,-.019,.052,0,.04,.028,"x",32),ye(St,z,-.041,.052,0,.019,.021,"x",32),rt(St,X,[-.045,.052,0],[-.125,.037,.012],.012);let W=E(-.12,.046,.012,St);W.rotation.z=-.39,ye(W,X,0,-.01,0,.031,.066,"y",32,.05),ye(W,z,0,-.049,0,.049,.012,"y",32),ye(W,Ht,0,-.054,0,.041,.007,"y",32)}let hn=new Ur(16756060,.9,2.31,1.48);if(G.add(hn),o||a||r&&n===4){let W=C-w*.5,pe=a?-P+.576:-ti;Z(G,z,0,W-.1,-x+.153,M-.116,.259,.296,.075),Z(G,Te,0,W-.188,-x+.218,M-.129,.116,.244,.052),Z(G,X,0,W-.128,-x+.326,M-.148,.014,.022,.006);let ve=E(pe,W+.009,-x+.399);ve.rotation.x=-.41,ye(ve,z,0,0,-.076,.043,.139,"z"),Bt(ve,h?ne:z,0,0,0,a?.187:.159,.016),ye(ve,z,0,0,.002,.058,.067,"z"),ye(ve,X,0,0,.036,.023,.007,"z");for(let ue=0;ue<3;ue++){let le=ue===0?jt:ue===1?-1.4:1.4;rt(ve,Ce,[0,0,0],[Math.sin(le)*.157,Math.cos(le)*.157,0],.019)}if(!(o&&n===3))for(let ue=-1;ue<=1;ue++){let le=pe+.118*ue;ye(G,Ce,le,W+.031,-x+.275,.058,.075,"z",32),ye(G,ht,le,W+.031,-x+.314,.052,.003,"z",32)}let te=E(0,W,-x+.339);te.rotation.x=-.108,Z(te,z,0,0,0,.322,.177,.03,.014),kt(te,pt,0,0,.017,.299,.152);for(let ue of Lt){Z(G,Ce,ue*(P-.133),W-.047,-x+.31,.116,.056,.025,.011);for(let le=-1;le<=1;le++)Z(G,z,ue*(P-.133),W-.047+.012*le,-x+.327,.09,.007,.008);if(o)for(let le=0;le<_;le++){let Ee=D+le*T;Z(G,Te,ue*(P-.073),W-.169,Ee,.132,.157,.727,.05),Z(G,X,ue*(P-.146),W-.105,Ee-.238,.034,.029,.155,.011),Z(G,$e,ue*(P-.131),W-.097,Ee,.012,.007,.623)}}o&&(Z(G,z,0,.196,D+.056,.248,.315,.917,.063),ye(G,h?X:z,0,.419,D-.073,.028,.162),it(G,Te,0,.513,D-.073,.047,.047,.052),(n===4||n===6)&&(Z(G,z,0,.353,D+T*.5,M,.734,.065,.029),Z(G,z,0,A-.11,D+T*.5,M,.22,.069,.022),Z(G,z,0,.747,D+T*.5,.321,.176,.066,.025),kt(G,pt,0,.748,D+T*.5+.035,.272,.135)))}function At(W,pe,ve,te,ue,le){let Ee=E(pe,ve,te,W);ye(Ee,K,0,0,0,le,.211,"x",30),ye(Ee,Ce,ue*.103,0,0,le*.743,.023,"x",28),ye(Ee,z,ue*.118,0,0,le*.61,.014,"x",28),ye(Ee,X,ue*.13,0,0,le*.22,.014,"x");let De=E(ue*.126,0,0,Ee,!0);for(let Ne=0;Ne<5;Ne++)Z(De,Re,0,0,0,.009,le*.068,le*1.397).rotation.x=Ne*jt/5;fe.push(Ne=>De.rotation.x=-Ne.distance/le)}let Xe=E(0,0,0,G,!0);if(r||o)for(let W of[...G.children])W!==Xe&&W!==hn&&Xe.add(W);let qe=E(0,0,0,G,!0),_t=me(2307137,null,82,.07,{side:xt});function un(W,pe,ve,te,ue,le){pe.side=xt,Qt(W,pe,[...ve,...te,...ue,...le],[0,1,2,0,2,3])}if(o){let Ne=function([Ge,ct,Pt,Qe]){return[[-ct*.938,-.121],[-ct,.035],[-ct,Qe],[-ct*.97,Pt-.077],[-ct*.91,Pt-.031],[-ct*.7,Pt],[-ct*.52,Pt-.007],[0,Pt+.014],[ct*.52,Pt-.007],[ct*.7,Pt],[ct*.91,Pt-.031],[ct*.97,Pt-.077],[ct,Qe],[ct,.035],[ct*.938,-.121]].map(([ot,Et])=>[ot,Et,Ge])},W=n===1||n===7,pe=n===5||n===3,ve=n===0||n===4||n===6,te=n===7?.92:W?.736:pe?.536:.621,ue=A*.85,le=-x-1.039,Ee=x+.759,De=[[le,.701,.292,.098],[le+.071,.842,.383,.178],[le+.188,.915,.429,.227],[-x-.328,.939,.518,.251],[-x-.064,.943,te-.038,.26],[0,.948,te,.262],[x-.173,.944,te,.276],[x+.264,.939,te-.011,.247],[Ee-.117,.917,te-.071,.226],[Ee,.817,te-.119,.137]];if(W)for(let Ge of De)Ge[0]<-x-.11&&(Ge[2]+=v?.281:.118,Ge[3]+=.084);if(n===7)for(let Ge of De)Ge[1]*=1.09;let Ze=De.map(Ne);for(let Ge=0;Ge<Ze.length-1;Ge++){let ct=Ze[Ge],Pt=Ze[Ge+1];for(let Qe=0;Qe<ct.length;Qe++){let ot=(Qe+1)%ct.length;un(qe,y,ct[Qe],ct[ot],Pt[ot],Pt[Qe])}}for(let Ge of[Ze[0],Ze[Ze.length-1]])for(let ct=0;ct<Ge.length-1;ct++)un(qe,y,Ge[ct],Ge[ct+1],[0,.143,Ge[0][2]],[0,.144,Ge[0][2]]);let Ue=-x+(n===7?.126:pe?.676:.49),He=x+(W?.244:pe?-.438:-.261),st=-x-.151,tt=x+(W?.395:.294),vt=P*.931,Nt=P*(W?.88:.804);for(let Ge of Lt){let ct=[Ge*vt,te-.064,st],Pt=[Ge*vt,te-.072,tt],Qe=[Ge*Nt,ue-.035,Ue],ot=[Ge*Nt,ue-.024,He];un(qe,_t,ct,Pt,ot,Qe),rt(qe,y,ct,Qe,.045),rt(qe,y,Pt,ot,W?.048:.083),rt(qe,X,ct,Pt,.018),rt(qe,y,Qe,ot,.04);for(let yt=1;yt<_;yt++){let Xt=-x+T*yt;rt(qe,z,[Ge*vt,te-.046,Xt],[Ge*Nt,ue-.015,Xt+.078],.046),rt(qe,K,[Ge*(P+.008),.029,Xt],[Ge*(P+.009),te-.192,Xt],.005)}for(let yt=0;yt<_;yt++)Z(qe,X,Ge*(P+.011),te-.222,D+yt*T+.317,.026,.031,.165,.013);Z(qe,X,Ge*(P+.008),.013,.16,.018,.041,k+.132,.007),Z(qe,y,Ge*(P+.057),te-.014,st+.346,.204,.108,.133,.049).rotation.y=-Ge*.27,Z(qe,Re,Ge*(P+.064),te-.014,st+.405,.171,.082,.035,.016).rotation.y=-Ge*.27;let Et=De[1][2]-.139,nt=E(Ge*.648,Et,le+.002,qe);if(nt.rotation.y=-Ge*.31,Z(nt,z,0,0,0,.337,.14,.095,.042),h)for(let yt of Lt)ye(nt,je,yt*.077,0,-.052,.056,.029,"z",24);else Z(nt,je,0,.027,-.054,.31,.024,.035,.011),Z(nt,je,-Ge*.135,0,-.054,.022,.084,.031,.011),ye(nt,je,-Ge*.057,-.014,-.054,.027,.019,"z");Z(qe,Ve,Ge*.58,te-.21,Ee-.007,.422,.078,.058,.026),Z(qe,K,Ge*.582,.026,le+.024,.311,.096,.072,.032),ye(qe,Ce,Ge*.649,-.06,Ee,.049,.1,"z"),ye(qe,z,Ge*.649,-.06,Ee+.052,.039,.01,"z");for(let yt of Lt){let Xt=E(Ge*(P+.011),-.033,yt*(x+.19),qe);de(be("wheel arch",()=>new Ia(.336,.022,6,28,jt)),z,0,0,0,Xt).rotation.y=jt/2,kt(qe,ut,Ge*(P-.126),-.327,yt*(x+.19),.738,.916,!0)}}let Vt=[-Nt,ue-.035,Ue],Jt=[-Nt,ue-.024,He];if(un(qe,_t,[-vt,te-.065,st],[vt,te-.065,st],[Nt,ue-.035,Ue],Vt),un(qe,_t,[-vt,te-.072,tt],[vt,te-.072,tt],[Nt,ue-.024,He],Jt),kt(qe,ut,0,-.326,0,M*1.879,k+3.443,!0),Z(qe,y,0,ue-.004,(Ue+He)/2,Nt*2+.019,.094,He-Ue+.043,.046),u&&Z(qe,_t,0,ue+.031,.098,Nt*1.71,.033,(He-Ue)*.6,.016),n===4&&Z(qe,$e,0,ue+.122,0,.55,.148,.187,.041),n===5){Z(qe,z,0,.674,x+.632,1.67,.06,.28,.028);for(let Ge of Lt)Z(qe,z,Ge*.557,.525,x+.621,.036,.301,.097)}Z(qe,z,0,De[0][2]*.443,le-.031,.918,.234,.062,.029);for(let Ge=-9;Ge<=9;Ge++)Z(qe,h?X:Ce,Ge*.046,De[0][2]*.44,le-.064,.011,.206,.014);if(Z(qe,Y,0,.09,Ee+.021,.32,.147,.032,.009),n===2)for(let Ge of Lt)Z(qe,Re,0,-.016,Ge<0?le-.034:Ee+.037,1.653,.098,.074,.035)}if(!r&&!o){if(u)Z(qe,_t,0,L-.006,0,M-.079,.029,k-.02,.011);else{Z(G,y,0,L+.075,0,M+.023,.124,k+.043,.061);for(let pe=-1;pe<=1;pe++){Z(G,Ce,0,L+.174,pe*k*.295,M*.478,.193,1.783,.069);for(let ve=-6;ve<=6;ve++)Z(G,z,0,L+.273,pe*k*.295+ve*.109,M*.393,.01,.035)}}let W=me(5272710,null,86,.032,{transparent:!0,opacity:.31,depthWrite:!1,side:xt});for(let pe=0;pe<=(d?1:0);pe++)for(let ve of Lt)Z(qe,W,ve*(P+.009),C+pe*R,0,.002,w+.014,k-.066),Z(qe,W,0,C+pe*R,ve*(x+.009),M-.072,w+.014,.002);if(a){Z(G,z,0,.265,-x-.042,M*.814,.321,.053,.024);for(let pe=-2;pe<=2;pe++)Z(G,Ce,0,.26+pe*.051,-x-.073,M*.637,.011,.018);for(let pe of Lt)Z(G,y,pe*(P+.17),C,-x+.153,.249,.331,.152,.062)}}if(!r){let W=o?.36:a?.82:1.16,pe=o?.327:a?.446:.39,ve=o?x+.19:a?x-2.284:x-1.44;if(Z(o?qe:G,z,0,-.148,0,M-.239,.153,k),o){Z(Xe,y,0,.161,-x-.436,M,.648,1.171,.153),Z(Xe,y,0,.115,x+.292,M,.581,.927,.159);for(let te of Lt)it(Xe,y,te*(P+.076),C-.159,-x+.132,.137,.069,.086),Z(Xe,Re,te*(P+.087),C-.159,-x+.192,.191,.071,.036,.017)}else{Z(G,y,0,-.196,0,M+.034,.253,k,.067),Z(G,z,0,-.394,0,M-.28,.167,k-.123,.062);for(let te of Lt){Z(G,Te,0,0,te*(x+.043),M,.199,.218,.048);for(let ue of Lt)ye(G,te<0?je:Ve,ue*(P-.26),.416,te*(x+.062),.072,.083,"z")}}for(let te of Lt)for(let ue of Lt)if(!s)At(o?qe:G,ue*(P-.09),pe-W,ve*te,ue,pe);else for(let le of Lt){let Ee=te*ve+le*.721;ye(G,z,ue*.731,pe-.95,Ee,pe,.156,"x",32),ye(G,Ce,ue*.731,pe-.95,Ee,pe*.78,.19,"x",32),ye(G,z,ue*.731,pe-.95,Ee,pe*.26,.211,"x",16),Z(G,Ce,ue*1.02,-.559,te*ve,.23,.155,2.623,.061),ye(G,z,ue*.98,-.467,Ee,.199,.403)}}if(r){let W=[15.77,21.4,8.46,9.23,5.3,12.33][n],pe=[4.4,6.01,2.35,.84,.21,3.49][n],ve=[5.2,6.71,3.18,2.78,1.69,3.98][n],te=me(5594986,null,37,.026),ue=me(15768106,null,37,.09),le=me(12240333,null,68,.028,{side:xt}),Ee=me(14804712,null,55,.044,{side:xt}),De=me(7504523,null,65,.02,{side:xt}),Ne=ce(16726322),Ze=ce(649636),Ue=ce(16055039),He=Math.max(A*.592,P*.706),st=A*.471,tt=P*3.31,vt=P*1.83,Nt=[[-x-vt,.015,.78],[-x-vt*.97,.245,.804],[-x-vt*.86,.494,.824],[-x-vt*.71,.68,.867],[-x-vt*.44,.872,.932],[-x-vt*.22,.964,.976],[-x,1,1],[x,1,1],[x+tt*.19,.927,1.076],[x+tt*.56,.621,1.244],[x+tt*.89,.246,1.477],[x+tt,.042,1.57]],Vt=44,Jt=[],Ge=[];for(let Qe=0;Qe<Nt.length;Qe++){let[ot,Et,nt]=Nt[Qe];for(let yt=0;yt<Vt;yt++){let Xt=yt*$v/Vt;Jt.push(P*Et*Math.sin(Xt),st*nt+He*Et*Math.cos(Xt),ot);let En=Qe*Vt+yt,Ei=Qe*Vt+(yt+1)%Vt;Qe>0&&Ge.push(En,Ei,En-Vt,Ei,Ei-Vt,En-Vt)}}y.side=xt,Qt(qe,y,Jt,Ge);for(let Qe of Lt){let ot=function(Et,nt){let yt=.04+Et*1.085,Xt=nt+.84*Et,En=Math.floor(Xt),Ei=Xt-En,[Ct,di,_s]=Nt[En],[mt,en,qn]=Nt[En+1],pi=di+(en-di)*Ei+.028;return[Qe*P*pi*Math.sin(yt),st*(_s+(qn-_s)*Ei)+He*pi*Math.cos(yt),Ct+(mt-Ct)*Ei]};for(let Et=0;Et<_;Et++){let nt=D+Et*T,yt=E(Qe*P,st+.027,nt,qe);Z(yt,z,0,0,0,.057,w*.957,F*.92,.026),Z(yt,_t,Qe*.029,0,0,.019,w*.858,F*.799,.009)}Z(qe,O,Qe*P*.95,st-He*.279,0,.048,.14,k+.03);for(let Et=0;Et<3;Et++)for(let nt=0;nt<3;nt++){let yt=Et/3+nt*.101,Xt=yt+.101;un(qe,z,ot(yt,2.53),ot(Xt,2.53),ot(Xt,3.463),ot(yt,3.463))}Z(qe,y,P*Qe*1.164,A*.789,x+tt*.738,P*2.44,.123,P*.773,.056).rotation.y=-Qe*.37}let ct=new Pr;ct.moveTo(0,0),ct.lineTo(tt*.775,0),ct.lineTo(tt*.96,A*1.446),ct.lineTo(tt*.691,A*1.446),ct.lineTo(tt*.338,A*.52),ct.closePath();let Pt=de(new Pa(ct,{depth:.131,bevelEnabled:!1}),O,.065,A*.782,x+tt*.175,qe);Pt.rotation.y=-jt/2;for(let Qe of Lt){let nt=function(mt,en,qn,pi,jr,Wl,so=0,op=1,Xl=1,ys=1,ql=[0,0,0]){let Uu=[],Nu=[];for(let Qr=0;Qr<=Xl;Qr++)for(let ea=0;ea<=ys;ea++){let[lp,cp,hp]=Et(qn+Qr*(pi-qn)/Xl,jr+ea*(Wl-jr)/ys,op);Uu.push(lp-ql[0],cp+so-ql[1],hp-ql[2]);let Js=Qr*(ys+1)+ea;Qr<Xl&&ea<ys&&Nu.push(Js,Js+1,Js+ys+1,Js+1,Js+ys+2,Js+ys+1)}return en.side=xt,Qt(mt,en,Uu,Nu)},ot=E(Qe*(P-.063),.128,-ve*(p?.083:.29),G,!0),Et=(mt,en,qn=1)=>{let pi=ve*(1-mt*.74);return[Qe*W*mt,W*(.064*mt+.012*mt*mt)+qn*pi*(.022+.059*Math.sin(Math.sqrt(en)*jt)),mt*pe+pi*en]};nt(ot,Ee,0,1,0,.772,0,1,4,28),nt(ot,De,0,1,0,.776,0,-1,4,24),nt(ot,le,0,1,.001,.096,.007,1,4,14),nt(ot,le,0,1,.752,.773,.006);for(let mt of[.098,.254,.646,.751])nt(ot,te,0,1,mt,mt+.002,.003);for(let mt=1;mt<16;mt++){let en=mt*.0625;nt(ot,te,en,en+48e-5,0,.773,.004,1,1,25);for(let qn of[.222,.241,.268,.632])mt<10&&ye(ot,te,...Et(en+.002,qn),.008,.009,"y",6)}nt(ot,ue,.061,.35,.335,.344,.009),nt(ot,ue,.063,.066,.34,.568,.009,1,1,8);for(let mt=0;mt<5;mt++){let en=mt*.2+6e-4,qn=en+.198,pi=Et(en,.772),jr=E(...pi,ot,!0);nt(jr,mt===4?Ee:le,en,qn,.772,1,-.003,1,1,3,pi);let Wl=Et(en+.097,.71,-1);it(ot,le,...Wl,.087,.11,ve*.22*(1-en*.74)),fe.push(so=>jr.rotation.x=mt<4?so.flaps*.42:.018*Math.sin(so.t+Qe))}let yt=E(Qe*W,W*.076,pe,ot);yt.rotation.z=-Qe*.38;let Xt=W*.092,En=new Pr;En.moveTo(0,0),En.lineTo(ve*.259,0),En.lineTo(ve*.317,Xt),En.lineTo(ve*.202,Xt),En.lineTo(.035,Xt*.136),En.closePath();let Ei=de(new Pa(En,{depth:.061,bevelEnabled:!1}),O,0,0,0,yt);Ei.rotation.y=-jt/2,it(yt,Qe<0?Ne:Ze,0,.023,.018,.063,.065,.097),it(yt,Ue,0,Xt,.251*ve,.035,.034,.061),fe.push(mt=>{Ue.color.setScalar(mt.t%1.28<.102?1:.185),ot.rotation.z=Qe*(.038*Math.min(1,mt.altitude/170)+(.009+.014*mt.turbulence)*Math.sin(mt.t*2.43+Qe)*Math.min(1,mt.speed/50))});let Ct=m?.328:p?.867:.465,di=E(Qe*W*(m?.247:.293),m?.189:-Ct*.726,m?.023:pe*.257-ve*.105,ot);Z(di,le,0,Ct*.664,Ct*.479,.206,1.338*Ct,2.13*Ct,.071),ye(di,y,0,0,0,Ct*.76,2.193*Ct,"z",32,Ct),ye(di,Ce,0,0,-1.141*Ct,Ct,Ct*.251,"z",32,Ct*.981),ye(di,z,0,0,-1.278*Ct,Ct*.904,Ct*.081,"z",32),ye(di,z,0,0,Ct*1.28,Ct*.594,Ct*.376,"z",32,Ct*.672),ye(di,te,0,0,Ct*1.536,Ct*.196,Ct*.556,"z",24,Ct*.427);let _s=E(0,0,-1.322*Ct,di,!0);for(let mt=0;mt<12;mt++)Z(_s,Ce,0,0,0,1.74*Ct,.072*Ct,.038,.009).rotation.z=mt*jt/12;if(ye(_s,z,0,0,-Ct*.154,.26*Ct,.288*Ct,"z",22,.095*Ct),m)for(let mt=0;mt<3;mt++){let en=E(0,0,-.127,_s);en.rotation.z=mt*jt/3,Z(en,z,0,0,0,2.072,.092,.037,.017);for(let qn of Lt)Z(en,$e,qn*1.006,0,0,.062,.093,.037,.018)}fe.push(mt=>_s.rotation.z=Qe*mt.t*(mt.speed<.1?1.54:27))}for(let Qe of[-1,0,1]){let ot=E(Qe*P*.961,-.211,Qe===0?-x*.885:x*.278,G,!0);ye(ot,Ce,0,-1.08,0,.092,2.154),rt(ot,Re,[0,-1.87,0],[0,0,.493],.064);for(let Et of Lt)At(ot,Et*.143,-2.012,0,Et,.377);fe.push(Et=>{ot.scale.y=.04+.96*Et.gear,ot.visible=Et.gear>.03})}}let Ai=new Set(se),Tn=new Set(qr),Ys=me(16777215,null,13,.12,{vertexColors:!0});Ys.emissive.set(3023905);let Gt=new Set,On=new Set;function Zs(W){let pe=new Map,ve=Tn.has(W),te=new Mt().copy(W.matrixWorld).invert();function ue(le){if(le!==W&&Ai.has(le))return;for(let De of[...le.children])ue(De);if(le===W||!le.isMesh)return;let Ee=ve?Ys:le.material;pe.has(Ee)||pe.set(Ee,[]),pe.get(Ee).push(le),le.removeFromParent(),Gt.add(le.geometry)}ue(W);for(let[le,Ee]of pe){let De=0,Ne=0;for(let Pt of Ee){let Qe=Pt.geometry;De+=Qe.attributes.position.count,Ne+=Qe.index?Qe.index.count:Qe.attributes.position.count}let Ze=new Float32Array(De*3),Ue=new Float32Array(De*3),He=new Float32Array(De*2),st=ve?new Float32Array(De*3):null,tt=De>65535?new Uint32Array(Ne):new Uint16Array(Ne),vt=0,Nt=0,Vt=new Vr,Jt=new ft,Ge=new Mt;for(let Pt of Ee){let Qe=Pt.geometry,ot=Qe.attributes,Et=Pt.material.color;Ge.multiplyMatrices(te,Pt.matrixWorld),Jt.getNormalMatrix(Ge);for(let nt=0;nt<ot.position.count;nt++)Vt.fromBufferAttribute(ot.position,nt).applyMatrix4(Ge).toArray(Ze,vt*3+nt*3),Vt.fromBufferAttribute(ot.normal,nt).applyNormalMatrix(Jt).toArray(Ue,vt*3+nt*3),ve&&Et.toArray(st,vt*3+nt*3);if(ot.uv&&He.set(ot.uv.array,vt*2),Qe.index)for(let nt=0;nt<Qe.index.count;nt++)tt[Nt++]=vt+Qe.index.array[nt];else for(let nt=0;nt<ot.position.count;nt++)tt[Nt++]=vt+nt;vt+=ot.position.count}let ct=new zt;ct.setAttribute("position",new Ot(Ze,3)),ct.setAttribute("normal",new Ot(Ue,3)),ct.setAttribute("uv",new Ot(He,2)),ve&&ct.setAttribute("color",new Ot(st,3)),ct.setIndex(new Ot(tt,1)),de(ct,le,0,0,0,W),On.add(ct)}}G.updateWorldMatrix(!0,!0),Zs(G),se.forEach(Zs),Gt.forEach(W=>W.dispose()),Gt.clear(),we.clear();function An(W){for(let pe of[...W.children])An(pe);W.isGroup&&W.children.length===0&&W!==G&&!Ai.has(W)&&W.removeFromParent()}if(An(G),Qi){for(let te of[...Qi.children]){if(!te.isMesh)continue;Qi.remove(te);let ue=new Rr(te.geometry,te.material,Jr.length);ue.frustumCulled=!1,ue.instanceMatrix.setUsage(Nr),qs.push(ue),Qi.add(ue)}let W=new Mt,pe=99,ve="";fe.push(te=>{if(te.camera!=="seat"&&te.camera!=="window"||ve===te.seat&&Math.abs(pe-te.yaw)<.04)return;let ue=Math.cos(te.yaw),le=-Math.sin(te.yaw);pe=te.yaw,ve=te.seat;let Ee=0;for(let De of Jr){let Ne=De.x-Ae.x,Ze=De.z-Ae.z;if(!(Ne*ue+Ze*le<Math.hypot(Ne,Ze)*.16-.92)){W.makeTranslation(De.x,De.y,De.z);for(let Ue of qs)Ue.setMatrixAt(Ee,W);Ee++}}for(let De of qs)De.count=Ee,De.instanceMatrix.needsUpdate=!0})}if(!o&&!r){let W=ce(16179145,ae.veil,{side:xt,transparent:!0,opacity:.112,depthWrite:!1}),pe=19,ve=[],te=[],ue=[];for(let Ze=0;Ze<2;Ze++)for(let Ue=0;Ue<=pe;Ue++){let He=ve.length/3;ve.push(0,Ue/pe*.174,-.05,0,Ue/pe*.174,.05),te.push(0,Ue/pe,1,Ue/pe),Ue<pe&&ue.push(He,He+1,He+2,He+1,He+3,He+2)}let le=Qt(re,W,ve,ue,te);On.add(le.geometry),le.position.set(Oe.position.x,.108,Oe.position.z);let Ee=le.geometry.attributes.position;fe.push(Ze=>{if(!re.visible)return;let Ue=Ze.t*1.774;for(let He=0;He<2;He++)for(let st=0;st<=pe;st++){let tt=st/pe,vt=(He*(pe+1)+st)*2,Nt=.009*Math.cos(Ue-tt*9+He*5)+.012*Math.sin(Ue*.62-tt*7+He*2),Vt=(He-.5)*.019+(.48+tt)*Nt,Jt=.013+tt*.028;Ee.setZ(vt,Vt-Jt),Ee.setZ(vt+1,Vt+Jt)}Ee.needsUpdate=!0});let De=new ba({map:ae.veil,color:16756048,transparent:!0,opacity:.27,depthWrite:!1,blending:us}),Ne=new ol(De);Me.push(De),Ne.position.set(-.182,-.03,0),Ne.scale.setScalar(.264),St.add(Ne),fe.push(Ze=>{Ne.visible=!!Ze.reading})}let $r=ge.map(([W,pe,ve,te])=>{let ue=W.children.find(le=>le.material===ie).geometry.attributes.position;return{pos:ue,initial:ue.array.slice(),dir:te}}),io=-1;function Kr(W,pe){let ve=W.camera==="seat"||W.camera==="window";Xe.visible=ve,qe.visible=!ve;let te=W.seat==="left"?-1:1,ue=W.seat==="lower"?0:R,le=W.seat==="front"?D:W.seat==="rear"?Q:W.seat==="bed"&&v?Q-(o?.278:0):U,Ee=W.seat==="bed",De=W.seat==="aisle"?0:Ee?P-.67:s&&(W.seat==="front"||W.seat==="rear")?P*.554:te*ti;Ae.set(De,(Ee?.887:C)+ue-.095*W.recline,le+.162*W.recline+(Ee?.414:0)),W.seat==="rear"&&(Ae.z=x-Math.min(.29,T*.5-.326));let Ne=te<0?jt:0;for(let Ue of oe)Ue.rotation.x=.108+W.recline*.342;let Ze=r?W.shade:ge.length&&Math.abs(le)<.01?0:W.curtain;for(let[Ue,He,st]of xe)Ue.visible=Ze>.001&&He===te&&st*R===ue,Ue.position.z=(le-(f?.065:0))*te,Ue.scale.y=Math.max(.001,(w+.114)*Ze);if(io!==W.curtain){for(let{pos:Ue,initial:He,dir:st}of $r){for(let tt=0;tt<Ue.count;tt++){let vt=tt%37/36;Ue.setZ(tt,He[tt*3+2]*(1-W.curtain)-st*vt*W.curtain)}Ue.needsUpdate=!0}io=W.curtain}for(let[Ue,He,st,tt]of ge)Ue.scale.z=.208+(F*.5-.112)*W.curtain,He.visible=W.curtain<.12,Ue.rotation.z=Math.sin(W.t*2.4+tt)*(.007+.012*Math.min(1,W.speed/90));re.visible=!!W.tray&&!Ee&&W.seat!=="front"&&W.seat!=="rear",re.position.set(te*(P-b-.026),ue+(r?Math.min(C-.282,.801):ee),le-te*Fe*.244),re.rotation.y=Ne,o&&(re.position.set(.086,Ti+.116,le-.32),re.rotation.y=0,re.scale.set(.672,.68,.693)),he.rotation.x=.018*Math.sin(W.t*2.67)+Math.sin(W.t*7.257)*.013,he.rotation.z=.027*Math.sin(W.t*2),St.position.set(te*(P-b-.023),ue+C+w*(f||a?.26:.36),le-te*(F*.5+(f?.001:.043))),St.rotation.y=Ne,Ht.color.setHex(W.reading?16769957:3617323),hn.position.set(te*(P-.38),ue+C+w*.41,le-te*F*.415),hn.intensity=(W.reading?.66:0)+W.light*.367,$e.color.setRGB(W.light,.641*W.light,.315*W.light);for(let[Ue,He]of $)Ue.emissiveIntensity=He*(.078+1.18*W.light);for(let{p:Ue,head:He,seed:st,pose:tt,driver:vt,standing:Nt,x:Vt,z:Jt}of _e){let Ge=Vt-Ae.x,ct=Jt-Ae.z;Ue.visible=(vt||st<W.passengers*(r&&W.phase==="Boarding"?Math.min(1,.035+W.flightClock*.101):1))&&Ge*Ge+ct*ct>.251,Ue.visible&&(He.rotation.y=vt?.092*Math.sin(W.t*.811):tt===3?-Math.sign(Vt)*.871:Math.sin(W.t*.683+st*17)*.144,He.rotation.x=tt===1||tt===2?-.345:Math.sin(W.t*.657+st*10)*.046,Ue.rotation.z=(Nt?.023:.008)*Math.sin(W.t*1.44+st)+.012*W.flash)}for(let Ue of fe)Ue(W)}return Kr(e,0),{eye:Ae,width:M,height:L,length:k,update:Kr,dispose(){G.removeFromParent(),G.traverse(W=>{W.isInstancedMesh&&W.dispose()}),On.forEach(W=>W.dispose()),On.clear(),qs.forEach(W=>W.dispose()),Me.forEach(W=>W.dispose()),ae.dispose()}}}var ei=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),qi=i=>i-Math.floor(i),Ld=Math.PI*2;function Id(i=!1){let s=new Int32Array(1936),r=new Int32Array(3100),a=[],o=Array.from({length:2600},()=>({life:0})),l=0,c=0,h=!0,f=i?4529:17093,u=0,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=(F,C,B,N=0,b=0)=>{if(l>=3100)return;let U=a[l]||(a[l]={});l++,U.x=F,U.y=C,U.r=B,U.vx=N,U.vy=b,U.noise=d()*Ld,U.mobility=.78+d()*.47,U.stick=d()*.11,U.age=0,U.moving=!1,U.bend=d()-.5},v=0;function p(F,C,B,N,b,U){let D=o[v];v=(v+1)%2600,D.x=F,D.y=C,D.r=B,D.stretch=b/B,D.angle=N,D.life=D.maxLife=U}function m(){l=c=v=u=0,h=!0;for(let F of o)F.life=0}function T(F,C,B=null){let N=F.kind==="plane",b=ei(F.rain),U=b*F.dropDensity*2,D=(F.speed||0)*(N?1.9:1)+(F.wind||0)*(F.windDir||0)*9,Q=ei(D/23,-1,5),G=N&&(F.altitude>1600||D>146)?8:1,ae=F.repellency,we=(i?93e-5:.00122)*(.43+F.dropSize*1.22),Me=.00445*(.45+F.adhesion*1.15)*(1-ae*.6)/(1+.095*Q*Q),$=ei(U*1700/(1+.18*Math.abs(Q))*(1-.54*ae),0,3050),se=(47e-6+55e-6*(1-b)+88e-6*ae)*G,xe=Math.min(.055,C)*(.07+1.86*F.dropSpeed);h&&(c=$,h=!1),l<$?c+=C*(($-l)*.45+144*U+15*Math.abs(Q)):c=Math.min(1,c+C*7*U);let ge=Math.min(Math.floor(c),3100-l);c=qi(c);for(let q=0;q<ge;q++){let E=we*(.54+Math.pow(d(),2.9)*4.1);g(d(),d(),E)}for(let q of o)q.life>0&&(q.life-=C*G);s.fill(-1);let _e=Me*.78,oe=i?.29*F.wind*F.windDir:Q*(1+.19*Math.abs(Q)),fe=i?ei(1-Q*Q*1.47,-2,1):1,Ae=l;for(let q=0;q<Ae;q++){let E=a[q];if(E.age+=C,E.r-=(se+3e-4*ei(l/Math.max($,10)-1)*(.22+b))*C,E.r<36e-5){E.r=0;continue}if(E.stick-=C,E.stick<=0&&E.r>(E.moving?_e:Me)*E.mobility){let Y=ei(E.r/.004,.1,2.6),S=.084*Y*Y*(.6+ae);E.moving=!0,E.noise+=xe*(6+5*Y),d()<xe*6&&(E.bend=(d()-.5)*.85);let y=E.bend+Math.sin(E.noise)*.085,O=1-Math.exp(-xe*13);E.vx+=O*(S*(oe+y)-E.vx),E.vy+=O*(S*(fe-y*.48*Q)-E.vy),d()<xe*.96/(.28+Y*Y)&&(E.stick=.03+d()*.45)}else E.vx*=Math.exp(-xe*38),E.vy*=Math.exp(-xe*38),E.r<_e*E.mobility&&(E.moving=!1);let me=ei(E.vx*xe,-.065,.065),ce=ei(E.vy*xe,-.06,.06),ne=Math.sqrt(me*me+ce*ce);if(ne>17e-5&&(F.trails>0&&p(qi(E.x+me*.5),qi(E.y+ce*.5),E.r*(.16+d()*.24),Math.atan2(ce,me),ne*.56+.53*E.r,(.09+F.trails*2.2)*(.45+d())),d()<ne*11&&E.r>.003&&g(E.x,E.y,E.r*(.12+d()*.19)),E.r=Math.max(42e-5,E.r-ne*.009),E.x=qi(E.x+me),E.y=qi(E.y+ce)),i&&B&&B.from!==B.to){let Y=.68-E.y;for(let S=.466;S<1;S+=.476){let y=S-E.x,O=y*y+Y*Y;if(Y<=0||O<.003||O>.195)continue;let X=Math.atan2(Y,y);if(!(X<Math.min(B.from,B.to)-.009||X>Math.max(B.from,B.to)+.009)){if(d()<.66)E.r=0;else{let z=B.to+Math.sign(B.to-B.from)*.012,K=Math.sqrt(O);E.x=qi(S-K*Math.cos(z)),E.y=qi(.68-K*Math.sin(z)),E.r*=.85}break}}if(E.r===0)continue}let ie=Math.floor(E.x*44),Se=Math.floor(E.y*44);if(F.merging>0)e:for(let Y=-1;Y<=1;Y++)for(let S=-1;S<=1;S++){let y=(ie+Y+44)%44+(Se+S+44)%44*44;for(let O=s[y];O>=0;O=r[O]){let X=a[O];if(X.r===0)continue;let z=X.x-E.x,K=X.y-E.y;z-=Math.round(z),K-=Math.round(K);let Ce=(X.r+E.r)*(.45+F.merging*1.12);if(z*z+K*K<Ce*Ce){let Re=X.r*X.r*X.r,Le=Re+E.r*E.r*E.r,et=Re/Le;E.x=qi(E.x+z*et),E.y=qi(E.y+K*et),E.vx+=(X.vx-E.vx)*et,E.vy+=(X.vy-E.vy)*et,E.r=Math.min(.0115,Math.cbrt(Le)),E.stick=0,X.r=0,u++;break e}}}r[q]=s[ie+Se*44],s[ie+Se*44]=q}for(let q=l-1;q>=0;q--)if(a[q].r<=0){let E=a[q];a[q]=a[--l],a[l]=E}F.droplets=(i?F.droplets:0)+l,F.mergedDrops=(i?F.mergedDrops:0)+u}let _=new bl;_.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_.setIndex([0,1,2,2,3,0]);let M=new Sl(new Float32Array(6900*6),6);M.setUsage(Nr),_.setAttribute("particle",new ds(M,4,0)),_.setAttribute("turn",new ds(M,2,4));let P=new $t({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`,fragmentShader:`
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
      }`}),A=new It(_,P);A.frustumCulled=!1;let R=new Is;R.add(A);let L=0;function k(F,C,B,N,b,U){let D=M.array;D[L++]=F,D[L++]=C,D[L++]=B,D[L++]=N,D[L++]=b,D[L++]=U}function x(F,C,B,N,b,U){k(F,C,B,N,b,U);let D=B*N;(F<D||F>1-D)&&k(F<D?F+1:F-1,C,B,N,b,U),(C<D||C>1-D)&&k(F,C<D?C+1:C-1,B,N,b,U)}function w(){L=0;for(let F of o)F.life>0&&x(F.x,F.y,F.r,F.stretch,F.angle,.63*Math.min(1,2*F.life/F.maxLife));for(let F=0;F<l;F++){let C=a[F],B=C.vx*C.vx+C.vy*C.vy,N=1+Math.min(4,Math.sqrt(B)*2.8),b=C.r*1.13/Math.pow(N,.32);x(C.x,C.y,b,N+.12,Math.atan2(C.vy,C.vx)+C.bend*.19,Math.min(1,C.r*1270))}return _.instanceCount=L/6,M.clearUpdateRanges(),M.addUpdateRange(0,L),M.needsUpdate=!0,L>0}return{step:T,scene:R,draw:w,clear:m,dispose(){P.dispose(),_.dispose()}}}function Qv(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512);let t=1987;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}for(let r=0;r<2700;r++){let a=n()*512,o=n()*512,l=n();e.fillStyle="rgba(255,255,255,"+(.24+l*.38)+")",e.fillRect(a,o,.35+l*.7,.35+l*.7),r<85&&(e.strokeStyle="rgba(255,255,255,.21)",e.lineWidth=.38,e.beginPath(),e.moveTo(a,o),e.lineTo(a+30*(n()-.5),o+40*(n()-.5)),e.stroke()),r<50&&(e.beginPath(),e.arc(40,545,210+l*280,4.8,6.24),e.lineWidth=.9,e.strokeStyle="rgba(255,255,255,.033)",e.stroke())}for(let[r,a]of[[320,120],[130,378],[245,404]])for(let o=1;o<10;o++)e.beginPath(),e.ellipse(r,a,o*1.11,o*1.84,.6,.12,5.5),e.lineWidth=.6,e.strokeStyle="rgba(255,255,255,.134)",e.stroke();let s=new Fn(i);return s.wrapS=s.wrapT=Pn,s}var e_=`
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
        reflection+=textureLod(probeMap,q+vec2(.004,-.005),1.55).rgb*layer;
        reflection*=fade;
      }
      float night=1.-daylight.x;
      vec3 seen=imageAt(optical,soften*(1.-masks*.58));
      vec3 scatter=mix(vec3(.023,.032,.036),vec3(.58,.69,.78),daylight.x);
      seen=mix(seen,scatter,clamp(.37*mist,0.,.8));
      seen*=vec3(.97,1.,.99)*(1.-glass.z*.66);
      seen+=climate.y*dirt*(.095+.38*daylight.x);
      float dark=1.-smoothstep(.03,.38,luma(seen));
      float reflectance=(.027+.135*night+.046*dark+.34*fresnel)*glass.y*2.;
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
        vec3 bright=max(sampleSky,wide);
        vec3 dayColor=vec3(.74,.82,.94)*daylight.x;
        vec3 glimmer=bright*.55+dayColor*.47+vec3(.032,.031,.032)+vec3(.51,.57,.69)*flash;
        float sparkle=skyBand*.69+catchLight*.85;
        vec3 bead=col*(1.-rim*.74-.15)+sparkle*glimmer;
        bead+=vec3(.16,.078,.022)*climate.z*catchLight*glass.y;
        bead+=reflection*.19*rim*glass.y;
        col=mix(col,bead,masks*(.87+.13*water.z));
      }
      col=mix(col,vec3(.005,.006,.007)+vec3(.028,.03,.032)*wipe.z*daylight.x,wipe.y);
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
`;function Dd(i){let e=Id(),t=Id(!0),n=new Ie,s=new Ke,r={from:.026,to:.026},a=i.extensions.has("EXT_color_buffer_float"),o=new kn(1,1,{colorSpace:Yt,generateMipmaps:!0,minFilter:xi,depthTexture:new Cr(1,1,Oi)}),l=new kn(1024,1024,{depthBuffer:!1,wrapS:Pn,wrapT:Pn}),c=l.clone(),h=new kn(352,224,{colorSpace:Yt,generateMipmaps:!0,minFilter:xi}),f=Qv(),u=384,d=new Uint8Array(u*u),g=new ki(d,u,u,Os);g.magFilter=g.minFilter=mn,g.needsUpdate=!0;let v=new Is,p=new Er(-1,1,1,-1,0,1),m=new dn(110,1.58,.5,50),T=new Dr(16773343,9598566,1.36),_={sceneMap:o.texture,depthMap:o.depthTexture,probeMap:h.texture,filmMap:l.texture,frontMap:c.texture,dirtMap:f,veilMap:g,inverseView:new Mt,probeVP:new Mt,eye:new V,cabin:new V,clearAt:new V(0,0,3),daylight:new wt,glass:new wt,climate:new wt,lens:new wt,design:new wt,sweep:new wt,size:new wt,faceProbe:0,faceWipe:0,layer:0,enabled:!1,hasWater:!1,frontWet:!1},M={};for(let[ce,ne]of Object.entries(_))M[ce]={value:ne};let P=new $t({uniforms:M,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:e_,depthTest:!1,depthWrite:!1}),A=new It(new wn(2,2),P);A.frustumCulled=!1,v.add(A);let R=null,L=null,k=0,x=-1,w=0,F=0,C=0,B=0,N=0,b=0,U=0,D=0,Q=-1,G=-1,ae=!0,we=new Mt,Me=new V,$=new V,se=new V,xe=new V,ge=new V;function _e(ce,ne){L=ce,R=ne,_.cabin.set(ne.width,ne.height,ne.length),B=0,N=0,b=U=D=0,ae=!0,e.clear(),t.clear(),oe(),r.from=r.to=.026}function oe(){d.fill(0),g.needsUpdate=!0,x=-1,M.faceWipe.value=0}function fe(ce,ne){let ie=_.eye,Se=_.cabin;se.set((2*ce-1)*_.size.x,(1-2*ne)*_.size.y,-1).transformDirection(_.inverseView);let Y=(Math.sign(se.x)*Se.x*.5-ie.x)/(se.x||1e-9),S=((se.y>0?Se.y:0)-ie.y)/(se.y||1e-9),y=(Math.sign(se.z)*Se.z*.5-ie.z)/(se.z||1e-9),O=se.x===0?1e6:Y,X=se.y===0?1e6:S,z=se.z===0?1e6:y,K=Math.min(O,X,z);return xe.copy(ie).addScaledVector(se,K),K===O?Math.sign(se.x):K===z?2*Math.sign(se.z):3*Math.sign(se.y)}function Ae(ce,ne){if(!R||!M.enabled.value)return;let ie=fe(ce,ne),Se=Math.abs(ie),Y=Se===2?xe.x:xe.z,S=Se===3?xe.x:-xe.y,y=_.clearAt;(ie!==M.faceWipe.value||Math.abs(y.x-Y)>1.42||Math.abs(y.y-S)>1.42)&&(oe(),y.set(Y,S,3),M.faceWipe.value=ie);let O=((Y-y.x)/y.z+.5)*u,X=((S-y.y)/y.z+.5)*u;(x<0||k-x>.18)&&(F=O,C=X);let z=Math.max(1,Math.ceil(Math.hypot(O-F,X-C)/2.3));for(let K=1;K<=z;K++){let Ce=F+(O-F)*K/z,Re=C+(X-C)*K/z;for(let Le=Math.floor(Re)-7;Le<=Re+7;Le++)for(let et=Math.floor(Ce)-7;et<=Ce+7;et++){let Te=(Le-Re)**2+(et-Ce)**2,ke=et+u*Le;d[ke]=Math.max(d[ke],255*ei((44-Te)*.044))}}F=O,C=X,x=k,g.needsUpdate=!0}function q(ce,ne){let ie=fe(.5,.5),Se=_.eye;if(ie===-3||ce.reflection<=0){M.faceProbe.value=0;return}let Y=ge.distanceToSquared(Se)>.0014;if(M.faceProbe.value=ie,N===ie&&!Y&&B>k&&Math.abs(ce.light-G)<.04)return;B=k+[2.4,1.3,.75,.48][ne],G=ce.light,N=ie,ge.copy(Se),Me.copy(Se);let S=_.cabin,y=Math.abs(ie);y===1&&(Me.x=ie*S.x-Se.x),y===2&&(Me.z=Math.sign(ie)*S.z-Se.z),y===3&&(Me.y=2*S.y-Se.y),m.near=Math.max(.035,.5*Me.distanceTo(Se)+.052),m.far=3*S.z+12,m.updateProjectionMatrix(),m.position.copy(Me).applyMatrix4(L.matrixWorld),m.up.set(0,y===3?0:1,y===3?1:0).transformDirection(L.matrixWorld),m.lookAt($.copy(Se).applyMatrix4(L.matrixWorld)),m.updateMatrixWorld(),_.probeVP.copy(m.projectionMatrix).multiply(m.matrixWorldInverse).multiply(L.matrixWorld),T.intensity=.19+ce.light*1.25+ce.day*.24,i.setRenderTarget(h),i.setClearColor(0,1),L.add(T);try{i.render(L,m)}finally{L.remove(T)}}function E(ce,ne){if(!(ce.kind==="car"||ce.kind==="bus")){_.sweep.set(0,0,0,0);return}let Se=ce.wipers==="auto"?ce.rain>.055:ce.wipers!=="off",Y=ce.wipers==="fast"?1.34:ce.wipers==="slow"?.63:ce.wipers==="intermittent"?.9:.59+.64*ce.rain;if(D-=ne,Se&&D<=0||b>0){let y=b;b+=ne*Y,b>=.5&&(ae=!1),(b>=1||y<.5&&b>=.5)&&(ce.wiperPass=(ce.wiperPass||0)+1),b>=1&&(b=0,D=ce.wipers==="intermittent"?2.25:ce.wipers==="auto"?Math.max(0,1.85-ce.rain*5):.04),U=Math.min(1,U+ne*5)}else U=Math.max(0,U-ne*(.25+1.38*ce.rain));U||(ae=!0);let S=ce.kind==="bus"?ce.seat==="lower"?.705:R.height-1.445:R.height*.49;r.from=r.to,r.to=.026+.825*(1-Math.cos(b*Ld)),_.sweep.set(b,ae?-U:U,r.to,Math.max(.25,S))}function me(ce,ne,ie,Se){Se=Math.min(.13,Math.max(0,Se||0)),k+=Se,i.getDrawingBufferSize(n);let Y=i.getRenderTarget(),S=ei(ie.quality|0,0,3),y=S>=2&&a;if(S!==Q){let ut=[704,1024,1536,2048][S];l.setSize(ut,ut),c.setSize(ut,ut),h.setSize([208,352,464,624][S],[132,224,294,396][S]);let J=S===3?4:S===2?2:0;J!==o.samples&&(o.dispose(),o.samples=J,o.texture.type=y?Fs:ai,o.texture.colorSpace=y?_i:Yt),Q=S,B=0}let O=n.x,X=n.y;o.setSize(O,X),i.getClearColor(s);let z=i.getClearAlpha(),K=M.enabled.value=!!(R&&(ie.camera==="seat"||ie.camera==="window"));E(ie,Se);let Ce=performance.now(),Re=i.info.render.calls;e.step(ie,Se);let Le=M.hasWater.value=K&&e.draw(),et=ie.kind==="car"||ie.kind==="bus";et&&t.step(ie,Se,r);let Te=M.frontWet.value=K&&et&&t.draw(),ke=performance.now()-Ce;if(ie.waterMS=ie.waterMS==null?ke:ie.waterMS*.94+ke*.06,K&&(L.updateWorldMatrix(!0,!1),ne.updateWorldMatrix(!0,!1),we.copy(L.matrixWorld).invert(),_.inverseView.multiplyMatrices(we,ne.matrixWorld),_.eye.setFromMatrixPosition(_.inverseView),_.size.set(1/ne.projectionMatrix.elements[0],1/ne.projectionMatrix.elements[5],ne.near,ne.far),q(ie,S),Le&&(i.setRenderTarget(l),i.setClearColor(0,0),i.render(e.scene,p)),Te&&(i.setRenderTarget(c),i.setClearColor(0,0),i.render(t.scene,p)),w+=Se,x>=0&&w>.28)){let ut=w*(4+9*ie.condensation),J=!1;for(let ze=0;ze<d.length;ze++)d[ze]>0&&(d[ze]=Math.max(0,d[ze]-ut),J=!0);J||(x=-1),w=0,g.needsUpdate=!0}let $e=ie.day*(1-ie.tunnel),je=ie.kind==="car",Ve=ie.kind==="plane",pt=ei(ie.tint+(je&&ie.model===6?.17:ie.kind==="bus"?.035:0)),ht=ie.condensation*ei((31-ie.temperature)/10+.18,0,1.55)*(1-ie.vent);_.daylight.set($e,ie.rain,ie.flash,k),_.glass.set(ie.refraction*1.92,ie.reflection,pt,ie.light),_.climate.set(ht,ie.dirt,ie.light,ie.snow),_.design.set(ie.open?ie.seat==="left"?-1:1:0,ie.rain,Ve?1.39:je?.92:.655,0),_.lens.set(ie.exposure,ie.glare,ie.bloom,ie.focus),M.layer.value=Ve?.32:je?.17:.093,i.setClearColor(s,z),ie.glassCalls=1+Math.max(0,i.info.render.calls-Re),i.setRenderTarget(o),i.render(ce,ne),i.setRenderTarget(Y),i.render(v,p)}return{setCabin:_e,render:me,wipe:Ae,dispose(){A.geometry.dispose(),P.dispose(),e.dispose(),t.dispose(),f.dispose(),c.dispose(),g.dispose(),o.dispose(),l.dispose(),h.dispose(),T.dispose()}}}var ci={train:["Mountain Express","European High-Speed","Overnight Sleeper","Double-Decker Observation","Classic Vintage","Urban Commuter","Observation Suite"],plane:["Narrow-Body Jet","Wide-Body International","Private Jet","Regional Turboprop","Scenic Aircraft","Glass Observation Aircraft"],bus:["Luxury Coach","City Transit","Double-Decker Tour","Overnight Coach","Vintage Scenic","Motorhome"],car:["Luxury Sedan","Luxury SUV","American Classic","Electric","Taxi","Sports Car","Limousine","Camper Van"]},Ud={train:"Train",plane:"Aircraft",bus:"Bus",car:"Car"},za={train:[86,221,103,77,66,61,94],plane:[815,880,740,410,210,350],bus:[91,43,46,87,55,76],car:[96,91,81,100,52,126,68,79]},Gn=["Colorado Rockies","Pacific Northwest","New England","European Alps","Japanese Countryside","Tropical Rainforest","Desert Southwest","Northern Snowfields","Coastal Highway","Great Plains","Modern Downtown","Neon Night City","Residential Suburbs","Industrial District","Mediterranean Coast","English Countryside","River Canyon","Lakeside Forest","Tropical Islands","Remote Wilderness"],Ba={Clear:[0,.07,0,.09,0,0],"Partly cloudy":[0,.38,.03,.18,0,0],Overcast:[0,.94,.12,.19,0,0],Drizzle:[.14,.74,.2,.16,0,0],"Steady rain":[.43,.79,.16,.24,0,0],"Heavy rain":[.78,.91,.24,.44,0,0],"Torrential rain":[1,1,.42,.85,0,.3],Thunderstorm:[.66,.76,.13,.35,0,.73],"Distant lightning":[0,.6,.02,.21,0,.7],"Morning fog":[0,.34,.49,.05,0,0],"Dense fog":[0,.92,.96,.07,0,0],Mist:[.05,.4,.25,.05,0,0],Snow:[0,.81,.2,.27,.55,0],"Heavy snow":[0,.85,.42,.3,.88,0],Blizzard:[0,.94,.65,.85,1,0],Hail:[.56,.85,.18,.55,.23,.5],Sleet:[.3,.8,.23,.3,.38,0],"Dust storm":[0,.65,.56,.95,0,0],"Strong wind":[0,.4,.12,.94,0,0],"Tropical rain":[.91,.68,.25,.32,0,.37],"After the storm":[0,.46,.12,.09,0,.1]},Ul=["rainfall","cloudCover","fogLevel","windSpeed","snowfall","storm"],Nl=[["Rocky Mountain Rain Train","train",0,[0,16,1,17,3],7,17.45],["Midnight Thunderstorm Express","train",1,[16,3,13,10],7,0],["Pacific Northwest Forest Railway","train",4,[1,19,17,8],5,9],["Autumn Countryside Train","train",4,[2,15,4,9],1,16.8,"autumn"],["Snowy Alpine Sleeper","train",2,[3,7,17],13,20,"winter"],["Mountain Observation Train","train",3,[3,0,16],1,15],["Night Train Beside a Lake","train",6,[17,19,1],8,22],["Rainy Tokyo Commuter","train",5,[11,10,12,4],4,19],["Transcontinental Sunset Flight","plane",1,[9,0,6,8],1,17.8],["Above a Thunderstorm","plane",0,[0,16,9],7,17.2],["Night Flight Over the City","plane",0,[11,10,12],0,23,"summer","Descent"],["Tropical Island Approach","plane",0,[18,14,8],1,14,"summer","Descent"],["Snowy Mountain Turboprop","plane",3,[7,3,0],12,9,"winter","Climb"],["Private Jet Above the Clouds","plane",2,[14,8,18],2,16],["Midnight Highway Bus","bus",3,[9,10,13],3,0],["Rainy City Bus Ride","bus",1,[10,11,12],5,20],["Double-Decker City Tour","bus",2,[10,13,11],1,12],["Mountain Pass Coach","bus",0,[16,3,1],11,8],["Coastal Motorhome Adventure","bus",5,[8,14,18],20,17],["Luxury Sedan in Heavy Rain","car",0,[12,10,11],5,15],["Neon City Taxi","car",4,[11,10,12],5,23],["Desert Highway Sunset","car",2,[6,9,16],1,17.7],["Snowstorm SUV","car",1,[7,19,3],14,12,"winter"],["Mountain Road Thunderstorm","car",5,[0,16,17],7,14],["Endless Random Adventure","car",7,[15],1,12]],ka={seat:"Passenger",window:"Window only",chase:"Rear chase",front:"Front tracking",side:"Side tracking",roof:"Rooftop",wheel:"Wheel level",wing:"Wing / locomotive",drone:"Drone",orbit:"Cinematic orbit",roadside:"Trackside",free:"Free camera"},Va={Gate:0,Takeoff:54,Climb:89,"Above clouds":145,Cruise:190,Descent:276,Landing:365,Endless:188},Nd=["Performance","Balanced","High","Ultra"],Ha={kind:"train",model:0,seat:"right",camera:"seat",yaw:.1,pitch:-.036,lean:0,zoom:64,floor:1.16,speed:22,altitude:0,distance:0,t:0,elapsed:0,hour:17.45,day:1,flash:0,tunnel:0,seed:5280,region:0,nextRegion:16,mix:0,quality:1,season:"summer",rain:.66,wet:.7,snow:0,wind:.35,clouds:.76,fog:.13,forest:.78,buildings:.74,traffic:.6,passengers:.45,turbulence:.35,windDir:.1,temperature:21,phase:"Cruise",gear:1,flaps:0,paused:!1,open:!1,shade:0,curtain:0,light:.87,reading:!0,tray:!0,recline:0,wipers:"auto",reflection:.52,tint:.03,dirt:.1,condensation:.06,refraction:.56,dropSize:.46,dropDensity:.58,dropSpeed:.5,adhesion:.5,merging:.56,trails:.47,repellency:.1,exposure:1,bloom:.25,focus:0,glare:.5,route:[0,16,1,17,3],routeIdx:0,routeClock:0,span:125,duration:0,mode:"Endless",stops:"Occasional",dwell:14,rate:1,elevation:1,boost:1,manual:!1,steer:0,vibration:.46,stabilize:!1,flight:"Endless",flightClock:188,weather:"Thunderstorm",rainfall:.66,cloudCover:.76,fogLevel:.13,windSpeed:.35,snowfall:0,storm:.73,evolve:!0,lightning:!0,reduced:!1,frequency:.48,near:.65,far:4,brightness:.72,branches:.65,sheet:!1,delay:!0,sun:1,moon:1,clock:"Travel",timeRate:8,sunrise:6,sunset:18.65,cloudBase:1550,wetness:.8,vent:0,master:.68,mute:!1,motionSound:.56,ambient:.45,windSound:.4,rainSound:.64,thunder:.7,crack:.55,bass:.6,roll:.66,echo:.5,insulation:.52,rumble:15,music:.5,adaptive:!0,stats:!1,relax:!1,low:!1,sleep:0,wake:!1,gamepad:!1,sensitivity:1,autoDim:!0,odometer:0,rideTime:0},Ut=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),ks=(i,e,t)=>i+(e-i)*t,Yi=i=>(i=Ut(i),i*i*(3-2*i)),Tt=(i,e)=>(i%e+e)%e;function Ga(i,e){let t=i.flightClock=i.flight==="Endless"?188:Tt(i.flightClock+e,420),n=[9700,11300,8500,3500,1080,4200][i.model],s=za.plane[i.model]/3.6,r=Math.min(72,s*.39+14),a=(o,l)=>Yi((t-o)/(l-o));i.phase=[[10,"Boarding"],[17,"Pushback"],[22,"Engine start"],[45,"Taxi"],[51,"Runway hold"],[72,"Takeoff"],[75,"Rotation"],[80,"Liftoff"],[85,"Gear retraction"],[116,"Initial climb"],[157,"Climb"],[246,"Cruise"],[254,"Turbulence"],[320,"Descent"],[342,"Approach"],[351,"Flap deployment"],[360,"Landing gear"],[375,"Final approach"],[378,"Touchdown"],[392,"Braking"],[414,"Taxi to gate"],[420,"At gate"]].find(o=>o[0]>t)[1],i.altitude=n*a(74,167)*(1-a(255,375)),i.gear=1-a(80,86)+a(352,360),i.flaps=.5*a(30,45)*(1-a(82,106))+a(339,351)*(1-a(380,396)),i.speed=-2*a(10,12)*(1-a(14,17))+9*a(22,27)*(1-a(41,45))+r*Ut((t-51)/23)+(s-r)*a(74,145)-(s-r)*a(255,360)-(r-9)*a(375,392)-9*a(408,414),i.angle=.08*a(71,76)*(1-a(105,165))-.048*a(260,301)*(1-a(365,372))+.052*a(371,374)*(1-a(375,379))}function Fd(i){let e,t,n,s,r,a,o,l,c=[],h=0,f=0,u=0,d=-1,g="",v=0,p=-1,m=0,T=(k,x,w=.09)=>k.setTargetAtTime(Math.max(0,x),e.currentTime,w);function _(k){let x=e.createGain();return x.gain.value=0,x.connect(k),x}function M(k,x,w,F,C){let B=w?e.createOscillator():e.createBufferSource();w?(B.type=w,B.frequency.value=k):(B.buffer=l,B.loop=!0);let N=e.createBiquadFilter();N.type=w?"lowpass":"bandpass",N.frequency.value=w?750:k,N.Q.value=x;let b=e.createStereoPanner();b.pan.value=F;let U=_(C);return B.connect(N).connect(b).connect(U),{src:B,filter:N,stereo:b,g:U}}function P(k,x,w,F,C,B=0,N=1,b="",U=.012){if(!e||!C)return;let D=M(F,N,b,B,k),Q=D.g.gain;Q.setValueAtTime(0,x),Q.linearRampToValueAtTime(C,x+U),Q.exponentialRampToValueAtTime(1e-5,x+U+w),D.src.start(x,b?0:Math.random()*3),D.src.stop(x+w+U+.1),D.src.onended=()=>{D.src.disconnect(),D.g.disconnect()}}function A(){if(!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext,l=e.createBuffer(2,e.sampleRate*5,e.sampleRate);for(let x=0;x<2;x++){let w=l.getChannelData(x);for(let F=0;F<w.length;F++)w[F]=Math.random()*2-1}let k=e.createDynamicsCompressor();k.threshold.value=-16,k.knee.value=14,k.ratio.value=6,k.connect(e.destination),t=e.createMediaStreamDestination(),k.connect(t),n=_(k),s=_(n),r=_(n),a=_(n),o=_(n);for(let[x,w,F,C,B]of[[a,45,.3,0,"sine"],[a,93,.5,-.13,"triangle"],[a,178,.51,0],[a,960,2,.18],[s,2850,.52,.65],[s,720,.8,-.35],[r,255,.65,.4],[r,712,.48,0],[a,70,1,.1],[r,160,.52,0]]){let N=M(w,F,B,C,x);N.src.start(0,B?0:Math.random()*4),c.push(N)}e.resume()}function R(k=480,x=0,w=0){if(!e||e.currentTime-p<.6)return;p=e.currentTime;let F=p+x,C=1/(1+k*69e-5),B=i.rumble;P(o,F,.34,1600*C+90,i.crack*.86*C,w,.45),P(o,F+.032,1.9,342*C+78,i.crack*2*C,w,.58),P(o,F+.12,3.3,66,4.2*i.bass*C,w*.5,.7);for(let N=0;N<24;N++){let b=N/24,U=Math.random()*.12,D=F+(.03+b*.75+U)*B;P(o,D,B*(.18+Math.random()*.21),36+Math.random()*86,C*(1-b)*i.roll*(1.05+Math.random())*(N%3===0?i.echo*2:1),Math.sin(N*17)*.75,.4+Math.random(),"",.14+Math.random()*.56)}i.thunderDelay=x}function L(k,x=1){if(!e)return;let w=e.currentTime,F=i.kind==="train",C=i.kind==="plane",B=i.kind==="bus",N=i.kind==="car"&&i.model===3,b=Math.abs(i.speed),U=Ut(b/23),D=i.open||!["seat","window"].includes(i.camera)?1:1-.62*i.insulation,Q=i.seat==="rear"?1.17:i.seat==="front"?.9:1;T(n.gain,i.mute||i.paused?0:i.master*x,.15),T(s.gain,i.rainSound*D),T(a.gain,i.motionSound*Q),T(r.gain,i.ambient*D),T(o.gain,i.thunder*D*(i.relax?.37:1));let G=[(N?.015:C?.092:F?.048:.11)*(.37+.63*U),N?.012:.028*U,.07+.46*U,.05*U,i.rain*.24,i.rain*.39,i.windSound*(i.wind*.34+U*.34),.009+(i.region===8||i.region===14?.09:0),i.tunnel*.9*U,i.passing*.46||0],ae=(F?35+b*.6:C?41+.19*b:B?31+Tt(b,8)*2.4:N?220+b*6:39+Tt(b,9)*4)+i.model*1.19;if(c.forEach((we,Me)=>{T(we.g.gain,G[Me],.16),Me<2&&T(we.src.frequency,ae*(Me?F?4.01:2.04:1),.18)}),T(c[2].filter.frequency,(C?310:F?170:120)+b*2),T(c[4].filter.frequency,1100+D*2500),c[4].stereo.pan.setTargetAtTime(.65*Math.sin(i.yaw),w,.18),c[9].stereo.pan.setTargetAtTime(Math.sin(i.yaw+(i.passAngle||0)),w,.09),!i.paused){if(F&&Math.floor(i.distance/13.1)!==u){u=Math.floor(i.distance/13.1);let we=122+Math.random()*36;for(let Me of[0,Math.min(.19,2.1/(b+1))])P(a,w+Me,.32,we,U*.57,-.26,.65),P(a,w+Me+.01,.2,850,U*.094,.4)}(i.rain+i.snow)*.91>Math.random()&&w-h>.042&&(h=w,P(s,w,.035+Math.random()*.125,620+Math.random()*3200,.045+Math.random()*.083,Math.random()*2-1,3)),i.wiperPass!=null&&d!==i.wiperPass&&(d>=0&&P(a,w,.49,446,.104,.13,.5,"",.11),d=i.wiperPass),C&&g!==i.phase&&(i.phase==="Touchdown"&&P(a,w,2,89,1.7),["Landing gear","Gear retraction"].includes(i.phase)&&(P(a,w,2.4,122,.85),P(a,w+.12,.85,640,.07,0,.25,"sine"),P(a,w+.48,1,480,.05,0,.25,"sine")),g=i.phase),!C&&f>.5&&b<=.5&&w-m>6&&(P(a,w,2,1150,.23,-.6),m=w),f=b}}return{enable:A,update:L,thunder:R,get recordTrack(){return t?.stream.getAudioTracks()[0]},get active(){return e?.state==="running"}}}function zd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zt,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Od(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let g=Od(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Od(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var G_=2*Math.PI,Wa=i=>[0,1,3,6,7,8,10,11,16,19].includes(i.region)&&i.kind!=="plane",Bd=i=>i.region>=10&&i.region<=13,Zi=i=>i.stops==="Frequent"?750:i.stops==="Scheduled"?1690:3950,Fl=i=>Zi(i)*.62,vu=(i,e)=>Tt(i.t+Math.round((e-102)/252)*11,31)<9;function kd(i,e,t){let n=i.kind==="train",s=!n,r=Bd(i),a=i.distance,l=za[i.kind][i.model]/3.6*(r?n?.75:.53:1)*i.rate*(1-.16*i.rain-.27*i.snow)*(1-.12*Math.sin(a/93)**2);if(i.dwellRemaining>0)i.dwellRemaining-=e,l=0;else if(i.stops!=="Never"&&i.kind!=="car"){let f=Fl(i)+Math.ceil((a-Fl(i)-.01)/Zi(i))*Zi(i),u=f-a;f!==i.lastStop&&!(Wa(i)&&Tt(f,2700)>1240&&Tt(f,2700)<1580)&&(l=Math.min(l,Math.sqrt(Math.max(.12,2*(n?1.55:2.4)*u))),u<Math.max(.55,i.speed*e)&&i.speed<3&&(i.lastStop=f,i.dwellRemaining=i.dwell,l=0,i.speed=0))}if(s&&r){let f=102+Math.ceil((a+5-102)/252)*252;vu(i,f)&&f-a>6&&(l=Math.min(l,Math.sqrt(Math.max(0,(f-a-9.5)*6.6))))}if(i.manual&&i.kind==="car"){let f=(t.has("d")?1:0)-(t.has("a")?1:0);i.steer=Ut(i.steer+f*e*3.2,-.64,3.9),l=t.has("w")?52:t.has("s")?0:Math.max(0,i.speed-e*.74)}else i.steer=ks(i.steer,0,Math.min(1,e*3));let h=l-i.speed;i.speed=Math.max(0,i.speed+Ut(h,-e*(i.manual?7:n?1.91:4),e*(n?1.14:i.manual?4:2.64)))}function Vd(i){let e=new gn;i.add(e);let t={},n=new sn,s=new La({vertexColors:!0,roughness:.6,metalness:.17}),r=new tn({vertexColors:!0});function a(b,U,D){let Q=[[],[]];function G($,se,xe,ge,_e,oe=!1,fe=0){if($.index){let E=$.toNonIndexed();$.dispose(),$=E}$.rotateZ(fe),$.translate(se,xe,ge);let Ae=new Ke(_e),q=new Float32Array(3*$.attributes.position.count);for(let E=0;E<q.length;E+=3)Ae.toArray(q,E);$.setAttribute("color",new Ot(q,3)),Q[+oe].push($)}let ae=($,se,xe,ge,_e,oe,fe,Ae=0,q=!1)=>G(Ae?new kr(ge,_e,oe,1,Ae):new oi(ge,_e,oe),$,se,xe,fe,q),we=($,se,xe,ge,_e,oe,fe=!1,Ae=!1)=>G(new Ls(ge,ge,_e,10),$,se,xe,oe,Ae,fe?Math.PI/2:0);function Me($,se,xe,ge){let _e=new V(...se).sub(new V(...$)),oe=new Ls(xe,xe,_e.length(),6);oe.applyQuaternion(new Zn().setFromUnitVectors(new V(0,1,0),_e.normalize())),G(oe,($[0]+se[0])/2,($[1]+se[1])/2,($[2]+se[2])/2,ge)}D(ae,we,Me),t[b]=Q.map(($,se)=>{if(!$.length)return null;let xe=zd($),ge=new Rr(xe,se?r:s,U);return $.forEach(_e=>_e.dispose()),ge.frustumCulled=!1,ge.count=0,e.add(ge),ge}).filter(Boolean)}a("brakes",38,b=>{for(let U of[-1,1])b(U*.657,.77,0,.52,.147,.052,16724001,.024,!0)}),a("streak",42,b=>{for(let U of[-1,1])for(let D=0;D<8;D++)b(U*.63,.063,D*.24,.48-D*.04,.006,.162,16132904,0,!0)}),a("spray",38,(b,U)=>{for(let D=0;D<47;D++)U((D%2?1:-1)*(1.12+Math.random()*.55),.06+Math.random()*.59,Math.random()*2,.026+Math.random()*.025,.064,12439768,!1,!0)});for(let b of["streak","spray"])for(let U of t[b])U.material=r.clone(),U.material.transparent=!0,U.material.opacity=b==="streak"?.24:.41,U.material.depthWrite=!1;a("truss",30,(b,U)=>{for(let D of[-8.18,8.18]){b(D,4.13,0,.27,8.38,.32,9846315);for(let Q of[.56,7.95])b(D,Q,0,.32,.41,8.23,9519919);for(let Q of[-1,1])b(D,1.09,Q*2.04,.12,.1,4.16,14528120);b(D,3.99,0,.34,.18,.38,15445093);for(let Q=0;Q<6;Q++)b(D,1.22+Q*1.21,0,.34,.04,.37,4467237)}b(0,8.06,0,16.46,.35,.32,8401706);for(let D of[-6,6])b(D,7.82,0,.48,.16,.3,16764024,0,!0)});for(let b of[-1,1])a("brace"+b,48,(U,D,Q)=>{for(let G of[-8.18,8.18])Q([G,.71,-b*4.06],[G,7.96,b*4.06],.145,10571058),Q([G,7.94,b*4],[G*.7,7.94,-b*4],.081,6895662)});a("busStop",3,(b,U)=>{b(8.15,.12,0,1.67,.22,14,11380376);for(let D of[-2,2])b(8.64,1.49,D,.08,2.72,.11,3555911);b(8.69,1.7,0,.07,1.67,4.37,3295052),b(8.35,.69,0,.62,.09,3.89,7686450),b(8.18,2.85,0,1.68,.16,4.63,2636090),b(7.81,2.77,0,.09,.044,3.91,16767881,0,!0),U(7.79,1.63,-3.12,.048,3.25,6714498),b(7.8,3.1,-3.13,.09,.75,.73,1468835,.043),b(7.741,3.1,-3.13,.048,.27,.42,16775124)});let o=document.createElement("canvas");o.width=512,o.height=96;let l=new Fn(o);l.colorSpace=Yt;let c=new It(new wn(3.7,.694),new tn({map:l}));c.rotation.y=-Math.PI/2,e.add(c);let h="";function f(b,U,D){let Q=Gn[u].toUpperCase();if(h!==Q){let G=o.getContext("2d");G.fillStyle="#163239",G.fillRect(0,0,512,96),G.strokeStyle="#e0ab6c",G.lineWidth=4,G.strokeRect(3,3,506,90),G.fillStyle="#ffefcf",G.font="bold 34px Arial",G.textAlign="center",G.fillText(Q,256,61,474),l.needsUpdate=!0,h=Q}c.visible=!0,c.position.set(Hn(A,D)+b,U,D),c.rotation.y=-Math.PI/2+Math.atan(Hn(A,D+.5)-Hn(A,D-.5))}let u=0;a("tie",1100,b=>b(0,.068,0,2.75,.124,.22,7034695)),a("wire",70,(b,U)=>{for(let D of[-2.6,7.15])b(D,3.64,0,.14,7.28,.17,6512474),b(D,.45,0,.31,.9,.37,8683120),b(D,5.92,0,.28,.17,.27,14201226);b(2.3,7.23,0,10,.18,.19,7365721);for(let D of[0,4.6])b(D,6.77,0,.05,1,.06,4079940),b(D,6.3,0,1,.055,.05,7690054)}),a("station",40,(b,U)=>{b(7.8,.45,0,2.9,.9,5,9275774),b(6.45,.91,0,.18,.022,5,16757314),b(7.9,2.49,0,.16,3.1,.14,4410448),b(7.8,4,0,3,.19,5,5263696),b(7.45,3.87,0,.19,.064,3.8,16770730,0,!0),b(8.12,1.31,0,.63,.14,2.7,7752511)}),a("railSignal",25,(b,U)=>{U(-2.29,1.65,0,.058,3.3,7498076),b(-2.29,3,0,.44,1.16,.31,2236447,.1),b(-2.29,3.33,0,.21,.22,.34,5832605,.07,!0),b(-2.29,2.68,0,.21,.22,.34,6170143,.07)});for(let b=0;b<2;b++)a("bus"+b,24,(U,D)=>{let Q=b?16.75:10.8,G=b?3:2.5;U(0,1.95,0,G,2.81,Q,b?14210756:13414508,.14),U(0,2.39,0,G+.015,1.13,Q+.03,1585210,.1),U(0,1.63,0,G+.025,.21,Q-.15,b?9782052:1389642),U(0,.72,0,G-.11,.55,Q-.2,2631985),U(0,3.36,0,G-.33,.2,Q-.3,7896961,.08);for(let ae of[-1,1]){for(let we=-3;we<=3;we++){let Me=we*Q/8;U(ae*G*.5,2.4,Me,.039,1.14,.089,3422528),U(ae*(G*.5+.013),2.88,Me+.33,.02,.044,.58,16764033,0,!0),we%2===0&&(U(ae*(G*.5+.014),2.39,Me+.42,.018,.31,.23,8476742,.008),U(ae*(G*.5+.014),2.04,Me+.42,.017,.39,.58,3750732))}for(let we of[-1,1])D(0,.46,we*(Q*.5-1.89),.456,G+.08,1381913,!0);U(ae*.81,1.13,-Q*.5,.32,.15,.045,16770994,0,!0),U(ae*.84,1.17,Q*.5,.22,.16,.045,16727337,0,!0)}});for(let b=0;b<5;b++)a("car"+b,28,(U,D)=>{let Q=[13816792,5334658,10693924,3160128,11902844][b],G=b===4;U(0,.61,0,1.88,.71,4.4,Q,.19),U(0,1.08,.15,1.68,.73,2.74,2110529,.25),U(0,1.41,.22,1.56,.13,2.17,Q,.063),U(0,.51,-2.2,1,.28,.044,2040098,.012),U(0,.58,2.204,.53,.14,.02,14011065),G&&U(0,1.42,1.66,2.05,2.55,3.1,10265506,.11);for(let ae of[-1,1]){U(ae*.834,1.13,.25,.037,.55,.1,1382171);for(let we of[-1,1])D(ae*.84,.334,we*1.38,.334,.23,1447962,!0),D(ae*.96,.334,we*1.38,.204,.014,10396069,!0);U(ae*.61,.72,-2.185,.456,.109,.073,16773059,.028,!0),U(ae*.66,.74,G?3.218:2.18,.49,.097,.075,16720915,.021,!0),U(ae*.9,1.02,-.75,.27,.14,.19,Q,.044)}});a("lights",78,(b,U)=>{U(0,3.25,0,.077,6.5,5463144),b(-.69,6.46,0,1.48,.089,.14,6714743),b(-1.48,6.46,0,.71,.15,.33,4212301),b(-1.48,6.36,0,.61,.024,.274,16768154,0,!0)}),a("walker",64,(b,U)=>{U(0,1.61,0,.119,.25,11433568),b(0,1.725,0,.258,.096,.26,3484713,.045),b(0,1.1,0,.45,.734,.3,10181694,.08);for(let D of[-1,1])b(D*.105,.38,D*.073,.159,.77,.16,3158335),b(D*.243,1.113,0,.1,.61,.147,6573889)});for(let b of[0,1])a("cross"+b,8,(U,D)=>{D(7.92,2.83,0,.082,5.67,5396066),U(4.5,5.55,0,7,.133,.14,4605766);for(let Q of[1.75,5.25])U(Q,4.98,0,.52,1.2,.34,2434595,.065),U(Q,b?5.33:4.63,0,.267,.259,.36,b?16720142:4259751,.081,!0);for(let Q=-7;Q<=7;Q++)U(Q,.04,0,.53,.012,2.6,14013640)});a("guard",260,(b,U)=>{b(0,.46,0,.11,.845,.1,6250330),b(0,.644,0,.114,.215,7.58,9080463),b(0,.9,0,.11,.128,.11,16765837,0,!0)}),a("tunnel",52,(b,U)=>{for(let D of[-7.92,7.92])b(D,3.3,0,.57,6.9,6.45,2369063),b(D,1,0,.69,.32,6.46,6579041),b(D*.94,4.15,0,.19,.12,1.55,16760169,0,!0);b(0,6.82,0,16.52,.7,6.45,2105893)}),a("terminal",25,(b,U)=>{b(22,3.3,0,5,7,9,6908790),b(21.9,4,0,5.2,3.32,9,2311257),b(22,7,0,6.4,.46,9,11579057),b(19.24,4,0,.2,4,.19,7964565),b(19.2,5.2,0,.21,.077,6,16765844,0,!0)}),a("runway",120,(b,U)=>{for(let D of[-17,17])b(D,.115,0,.21,.22,.21,16761702,0,!0);b(0,.049,0,.37,.023,9,14145230)});let d=document.createElement("canvas");d.width=d.height=256;let g=d.getContext("2d"),v=g.createImageData(256,256);for(let b=0;b<v.data.length;b+=4){let U=155+Math.random()*100;v.data.set([U,U,U,255],b)}g.putImageData(v,0,0);let p=new Fn(d);p.wrapS=p.wrapT=Pn,p.anisotropy=4;let m=[];function T(b,U,D,Q,G,ae=1,we=0){let Me=new wn(1,1,1,400).rotateX(-Math.PI/2),$=Me.attributes.position,se=Me.attributes.uv,xe=new It(Me,new La({color:G,map:p,metalness:we,roughness:ae,side:xt}));return xe.frustumCulled=!1,e.add(xe),m.push({m:xe,type:b,x:U,w:D,y:Q,a:$,uv:se}),xe.material}let _=T("road",0,14.8,.018,5395554,.56,.11);for(let b of[-7,-3.5,-.06,.06,3.5,7])Math.abs(b)!==3.5&&T("road",b,.107,.034,Math.abs(b)<1?16762198:15658988);a("dash",240,b=>{for(let U of[-3.5,3.5])b(U,.035,0,.109,.013,3.3,15987175)});for(let b of[0,4.6]){T("train",b,4.4,.015,7104611);for(let U of[-1,1])T("train",b+U*.72,.115,.21,11840665,.25,.68),T("train",b+U*.72,.18,.16,5524292);T("train",b,.024,6.31,3158840)}T("plane",0,38,.022,6514035);let M=_.color.clone(),P=new It(new wn(14.65,125).rotateX(-Math.PI/2),new $t({transparent:!0,depthWrite:!1,blending:us,uniforms:{wet:{value:0},time:{value:0},noise:{value:p},neon:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float wet,time,neon;uniform sampler2D noise;
 void main(){vec2 p=vec2(v.x,v.y-time/125.);float d=abs(fract(p.y*5.)-.5);float g=texture2D(noise,p*vec2(2.,8.)).r;
 vec3 k=mix(vec3(.85,.45,.12),mix(vec3(.97,.072,.4),vec3(.03,.48,.99),smoothstep(.1,.8,fract(p.y*2.5))),neon);
 float a=wet*(.08+.5*exp(-28.*d)*pow(abs(v.x-.5)*2.,1.25))*g*g;
 gl_FragColor=vec4(k,a);
 #include <colorspace_fragment>
 }`}));P.position.y=.045,e.add(P);let A=0,R=!1;function L(b,U,D,Q=0,G=1,ae=0){if(R&&Math.abs(D)>55)return;let we=t[b];if(!(!we||we[0].count>=we[0].instanceMatrix.count)){n.position.set(Hn(A,D)+U,ae,D),n.scale.setScalar(G),n.rotation.y=Math.atan(Hn(A,D+.5)-Hn(A,D-.5))+Q,n.updateMatrix();for(let Me of we)Me.setMatrixAt(Me.count++,n.matrix)}}let k=new Ur(16762761,0,13,1.65);i.add(k);let x=[[],[],[]],w=0,F=-1,C=0;function B(b,U,D){if(Math.abs(F-A)>250||b.routeKey!==C||!b.traffic){for(let G of x)G.length=0;C=b.routeKey}if(F=A,!b.traffic)return;let Q=b.quality===0?245:405;for(let G=0;G<3;G++){let ge=function(_e){let oe=w++,fe=oe%9===3,Ae=fe?"bus0":"car"+Tt(oe*7+G,5);return{p:_e,v:xe*(.77+.19*Math.sin(oe*273)),vmax:.99+.18*Math.sin(oe*67.59),id:Ae,len:fe?11:Ae==="car4"?5.6:4.5,drift:oe*772}},ae=x[G],we=G===2?1:-1,Me=G===2?5.25:G===1?-1.75:-5.25,$=we*A,se=(D?31:49)/Math.max(.1,b.traffic),xe=(D?12:G===1?26:20)*(1-.21*b.rain-.25*b.snow);if(!ae.length){for(let _e=$-Q+Tt(221+G*57,se);_e<$+Q;_e+=se*(1+Math.sin(_e)*.28))ae.push(ge(_e));ae.length||ae.push(ge($+57))}for(;ae.length>1&&ae[0].p<$-Q-28;)ae.shift();for(;ae.length>1&&ae.at(-1).p>$+Q+28;)ae.pop();ae[0].p>$-Q+se&&ae.unshift(ge(ae[0].p-se*(1+.2*Math.sin(w)))),ae.at(-1).p<$+Q-se&&ae.push(ge(ae.at(-1).p+se*(1+.2*Math.sin(w))));for(let _e=ae.length-1;_e>=0;_e--){let oe=ae[_e],fe=ae[_e+1],Ae=xe*oe.vmax,q=1/0;if(D){let ie=we*102+Math.ceil((oe.p-we*102)/252)*252,Se=ie-oe.p-oe.len*.5-2.9;vu(b,we*ie)&&Se>-.1&&(q=Se)}if(fe){let ie=fe.p-oe.p-.5*(fe.len+oe.len)-2.45;q=Math.min(q,ie),Ae=Math.min(Ae,Math.max(0,fe.v+.57*(ie-oe.v*1.35)))}G===2&&b.steer>1.18&&oe.p<A-4.5&&(q=Math.min(q,A-oe.p-7));let E=Math.min(Ae,Math.sqrt(6.3*Math.max(0,q))),me=E<oe.v-.55||q<1;oe.v=Math.max(0,oe.v+Ut(E-oe.v,-U*4.2,U*2.15)),oe.p+=Math.max(0,Math.min(q,oe.v*U));let ce=A-we*oe.p,ne=we<0?Math.PI:0;Math.abs(ce)>Q+32||(L(oe.id,Me,ce,ne),Math.abs(ce)<95&&(me&&L("brakes",Me,ce+we*oe.len*.505,ne),b.rain>.14&&oe.v>3&&L("spray",Me,ce+we*(oe.len*.5+.1),ne,Ut(oe.v/16)*b.rain),b.wet>.06&&L("streak",Me,ce+we*(oe.len*.5+.36),ne,b.wet),Math.abs(ce)<23&&b.passing<1-Math.abs(ce)/23&&(b.passing=1-Math.abs(ce)/23,b.passAngle=ce*.07)),b.activeTraffic++)}}}function N(b,U,D){A=b.distance;let Q=b.kind==="plane",G=b.kind==="train",ae=!Q&&!G,we=Q?"plane":G?"train":"road",Me=Bd(b);if(b.tunnel=Wa(b)?Yi((Tt(A,2700)-1300)/11)*Yi((1540-Tt(A,2700))/11):0,e.visible=b.altitude<2200,k.intensity=0,b.passing=0,b.activeTraffic=0,!e.visible)return;for(let oe of Object.values(t))for(let fe of oe)fe.count=0;let $=["seat","window"].includes(b.camera)&&Math.abs(Math.sin(b.yaw))<.27;R=$&&innerWidth/innerHeight<2.2&&b.zoom<76;let se=R?24:200;for(let{m:oe,type:fe,x:Ae,w:q,y:E,a:me,uv:ce}of m)if(oe.visible=fe===we,!!oe.visible){oe.geometry.setDrawRange((200-se)*6,se*12);for(let ne=200-se;ne<=200+se;ne++){let ie=(ne-200)*3,Se=Hn(A,ie)+Ae,Y=(ie-Tt(A,16))/4;me.setXYZ(2*ne,Se-q/2,E,ie),me.setXYZ(2*ne+1,Se+q/2,E,ie),ce.setXY(2*ne,0,Y),ce.setXY(2*ne+1,q/4,Y)}me.needsUpdate=ce.needsUpdate=!0}_.color.copy(M).multiplyScalar(1-b.wet*.38),_.roughness=.93-.72*b.wet,P.visible=ae,P.material.uniforms.time.value=Tt(A,250),P.material.uniforms.neon.value=b.region===11?1:0,P.material.uniforms.wet.value=b.wet;let xe=(oe,fe,Ae)=>{for(let q=Tt(A,oe)-fe;q<=fe;q+=oe)Ae(q)};if(Wa(b))for(let oe=0;oe<40;oe++){let fe=Tt(A,2700)-1300-6.12*oe;Math.abs(fe)<555&&L("tunnel",0,fe)}u=b.region,c.visible=!1;let ge=Tt(A-Fl(b)+Zi(b)/2,Zi(b))-Zi(b)/2,_e=Wa(b)&&Tt(A-ge,2700)>1240&&Tt(A-ge,2700)<1580;if(!G&&b.kind==="bus"&&Math.abs(ge)<320&&!_e){L("busStop",0,ge),f(7.94,2.31,ge);for(let oe=0;oe<4*b.passengers;oe++)L("walker",7.83,ge+2.74-oe*1.61,1.57,.96,.235)}if(!Q&&[1,3,4,8,14,16,17,18].includes(b.region)){let oe=Tt(A+430,2700)-1090;if(oe<540&&oe>-370)for(let fe=0;fe<=18;fe++){let Ae=oe-fe*8.08;L("truss",0,Ae),fe<18&&L("brace"+(fe%2?1:-1),0,Ae-4.04)}}if(G){xe(.67,$?28.14:112.56,q=>{L("tie",0,q),L("tie",4.6,q)}),xe(b.model===1||b.model===5?37:74,518,q=>L("wire",0,q+18)),xe(196,392,q=>L("railSignal",0,q-71));let oe=Tt(A-Fl(b)+Zi(b)/2,Zi(b))-Zi(b)/2;if(Math.abs(oe)<500&&!(Wa(b)&&Tt(A-oe,2700)>1240&&Tt(A-oe,2700)<1580)){f(7.51,3.26,oe+.24);for(let q=-13;q<=13;q++)L("station",0,oe+5*q);for(let q=0;q<24*b.passengers;q++)L("walker",6.94,oe+Math.sin(q*32)*54,Math.sin(q)*1.5,.9+.08*Math.cos(q*4),.91)}let fe=Tt(A+b.t*27+1040,2280)-1180;if(b.traffic>0&&Math.abs(fe)<570){for(let q=0;q<7;q++)L("bus1",4.6,fe-17.2*q,Math.PI,1,.19);b.passing=Ut(1-Math.max(0,Math.abs(fe-52)-50)/85),b.activeTraffic=1}let Ae=U.length*.5+8.69;for(let q=0;q<3;q++)L("bus1",0,-Ae-q*17.24,0,1,.19),L("bus1",0,Ae+q*17.24,0,1,.19)}else if(Q){if(xe(18,522,oe=>L("runway",0,oe)),b.flightClock<46||b.flightClock>385)for(let oe=-6;oe<=6;oe++)L("terminal",0,oe*9+Tt(A,9))}else{xe(9,513,fe=>L("dash",0,fe)),Me||xe(7.5,435,fe=>{L("guard",7.69,fe),L("guard",-7.69,fe)}),xe(Me?25:75,450,fe=>{L("lights",7.86,fe),L("lights",-7.86,fe,Math.PI)});let oe=Tt(A+(Me?12.5:37.5),Me?25:75)-(Me?12.5:37.5);if(k.position.set(6.44,5.9,oe),k.intensity=Ut(1-Math.abs(oe)/12)*(1-b.day)*31,Me){for(let fe=-1;fe<=1;fe++){let Ae=Tt(A-102+126,252)-126+fe*252,q=vu(b,A-Ae);L("cross"+ +q,0,Ae);for(let E=0;E<5*b.passengers;E++)L("walker",q?ks(-7.9,7.9,Tt(b.t+Math.round((A-Ae-102)/252)*11,31)/9):8.12,Ae+E*.48,Math.PI*.5)}xe(21,441,fe=>L("walker",8.5,fe+Math.sin(A-fe)*4))}B(b,D,Me)}for(let oe of Object.values(t))for(let fe of oe)fe.visible=fe.count>0,fe.count&&(fe.instanceMatrix.needsUpdate=!0)}return{update:N}}var t_=`
varying vec3 dir;
void main(){
 dir = position;
 vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.);
 gl_Position=p.xyww;
}`,yu=`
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
}`,n_=`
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
}`,i_=yu.slice(0,yu.indexOf("void main()")).replace("varying vec3 dir;","varying vec2 xy;varying vec3 wp;varying float billow;")+`void main(){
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
}`,Xa=V,_u=Ke;function Hd(i,e,t){let n=new Uint8Array(65536);for(let C=0;C<n.length;C++)n[C]=Math.random()*256;let s=new ki(n,256,256,Os);s.wrapS=s.wrapT=Pn,s.minFilter=s.magFilter=mn,s.needsUpdate=!0;let r=new Ua,a=new Dr(14806527,9536375),o=new Ua(13162495,0);i.add(a,r,o),i.fog=new al(10859196,5e-4);let l={};for(let C of"sun haze time day cover flash alt base dist air moon solar quality north seed".split(" "))l[C]={value:0};l.seed.value=s,l.sun.value=new Xa,l.haze.value=i.fog.color;let c=new It(new Ir(300,32,16),new $t({uniforms:l,vertexShader:t_,fragmentShader:yu,side:Sn,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=-20,i.add(c);let h=new It(new wn(59e3,59e3,180,180).rotateX(-Math.PI/2),new $t({uniforms:l,vertexShader:n_,fragmentShader:i_,transparent:!0,depthWrite:!1,side:xt}));h.renderOrder=-6,i.add(h);let f=new gn;i.add(f);let u=new tn({color:16777215,transparent:!0,fog:!1,depthWrite:!1,blending:us,side:xt}),d=u.clone();d.color.set(8952575);let g=1e3,v=8,p=0;function m(C=!1){if(!e.lightning&&!C)return;for(let se of f.children)se.geometry.dispose();f.clear();let B=e.altitude>3500?5500:C?900:ks(Math.min(e.near,e.far),Math.max(e.near,e.far),Math.random())*1e3,N=e.yaw+(e.altitude>3500&&C?.115:(Math.random()-.5)*(C?.46:2.3)),b=B*Math.cos(N),U=-B*Math.sin(N),D=e.altitude>3500?e.altitude-560:e.cloudBase*1.07,Q=e.altitude>3500,G=[],ae=[],we=(se,xe,ge,_e)=>{let oe=new Xa(Math.sin(N)*ge,0,Math.cos(N)*ge),fe=se.clone().sub(oe),Ae=se.clone().add(oe),q=xe.clone().add(oe),E=xe.clone().sub(oe);for(let me of[fe,Ae,q,fe,q,E])_e.push(me.x,me.y,me.z)};function Me(se,xe,ge,_e){let oe=_e?13:48,fe=se;for(let Ae=1;Ae<=oe;Ae++){let q=se.clone().lerp(xe,Ae/oe),E=se.distanceTo(xe)/oe;q.x+=(Math.random()-.5)*1.68*E,q.z+=(Math.random()-.5)*1.68*E,q.y+=(Math.random()-.5)*E*.9,we(fe,q,ge,G),we(fe,q,ge*4.8,ae),_e<2&&Math.random()<e.branches*(_e?.12:.29)&&Me(q,q.clone().add(new Xa((Math.random()-.5)*E*16,-E*7,(Math.random()-.5)*E*16)),ge*.48,_e+1),fe=q}}e.sheet||Me(new Xa(b,D,U),new Xa(b-B*.16,Q?e.altitude-2750:45,U+B*.19),Math.max(1.3,B*.0014),0);for(let[se,xe]of[[G,u],[ae,d]])if(se.length){let ge=new zt;ge.setAttribute("position",new bt(se,3)),f.add(new It(ge,xe))}o.position.set(b,B*.53,U),g=0,p=e.brightness*(e.relax||e.reduced?.13:1)*Ut(1.53-B/4200,.45,1.2),v=e.t+(.5+Math.random())*13/Math.max(.075,e.frequency*2*e.storm);let $=Math.hypot(B,Math.max(0,e.altitude-D));$<6500&&!Q&&t.thunder($,e.delay?$/343:0,Math.sin(e.yaw-N))}let T=4800,_=new Float32Array(T*6),M=new Ot(_,3),P=new zt;for(let C=0;C<T;C++){let B=C*6;_[B]=Math.random()*60-30,_[B+1]=Math.random()*26-6,_[B+2]=Math.random()*64-32}P.setAttribute("position",M);let A=new hl(P,new wa({color:13165046,opacity:.17,transparent:!0,depthWrite:!1}));A.frustumCulled=!1,i.add(A);let R=new zt;R.setAttribute("position",M);let L=new ul(R,new Ta({color:16252159,size:.053,transparent:!0,depthWrite:!1}));L.frustumCulled=!1,i.add(L);let k=new _u,x=new _u,w=new _u;function F(C,B,N){let b=1-Math.exp(-B*.4),U=C.evolve?.88+.22*Math.sin(C.distance*91e-5+C.t*.018)+.09*Math.sin(C.t*.034):1,D=Yi((C.altitude-C.cloudBase)/1e3),Q=Math.max(0,1-Math.abs(C.altitude-C.cloudBase-220)/660);for(let[ne,ie]of[["clouds",C.cloudCover],["fog",C.fogLevel],["wind",C.windSpeed],["snow",C.snowfall],["rain",C.rainfall]]){let Se=Ut(ie*(ne==="clouds"?.6+.4*U:U));(ne==="rain"||ne==="snow")&&(Se*=(1-C.tunnel)*(1-D)),C[ne]=ks(C[ne],Se,ne==="rain"&&C.tunnel>.3||D>.93&&["rain","snow"].includes(ne)?1:b)}C.wet=ks(C.wet,C.wetness*Math.min(1,C.rainfall*2.85+(C.weather==="After the storm"?.64:0)),1-Math.exp(-B*.13)),C.t>v&&C.storm>.06&&C.lightning&&C.tunnel<.1&&m(),g+=B,C.flash=C.lightning||g<.6?p*(Math.exp(-g*8)+.68*Math.exp(-Math.abs(g-.19)*33)+.44*Math.exp(-Math.abs(g-.32)*41)):0,f.visible=g<.65,u.opacity=Ut(C.flash*2.9),d.opacity=u.opacity*.22,o.intensity=C.flash*3.8;let G=Tt(C.hour-C.sunrise,24),ae=C.sunset-C.sunrise,we=Math.PI*(G<ae?G/ae:1+(G-ae)/(24-ae)),Me=Math.sin(we),$=C.day=Yi((Me+.23)/.46),se=Math.exp(-Math.abs(Me)*4),xe=C.clouds*(1-D),ge=C.fog*(1-D),_e=l.sun.value.set(-Math.cos(we),Me,.26).normalize();r.position.copy(_e).multiplyScalar($>.22?100:-100),r.position.y=Math.max(8,Math.abs(r.position.y)),r.color.copy(x.set(16774619).lerp(k.set(16753759),se).lerp(k.set(10339327),1-$)),r.intensity=(.19*C.moon*(1-$)+$*(2.25-1.53*xe)*C.sun)*(1-.94*C.tunnel)*(1-.58*ge)*(1-.21*D),a.color.set(14609663).lerp(k.set(16769731),se*.57).lerp(k.set(7441091),1-$),a.intensity=(.38+1.52*$-.27*xe*$)*(1-C.tunnel*.88)+C.flash*.55,w.set(12243949).lerp(k.set(9742263),xe).lerp(k.set(16699817),se*.88).lerp(k.set(2437447),1-$),C.weather==="Dust storm"&&w.lerp(k.set(15117945),.57),w.lerp(k.set(13884927),Ut(C.flash*.64));let oe=(28e-5+18e-5*xe+.004*ge*ge+75e-5*ge+.00195*Q*C.clouds)/(1+C.altitude*45e-5);i.fog.density=oe,i.fog.color.copy(w),c.position.copy(N.position),h.visible=C.altitude>C.cloudBase-50,h.position.y=C.cloudBase,h.frustumCulled=!1;for(let[ne,ie]of Object.entries({time:C.t,day:$,cover:C.clouds,flash:C.flash,alt:C.altitude,base:C.cloudBase,dist:Tt(C.distance,1e6),air:Q*C.clouds,moon:C.moon,solar:C.sun,quality:C.quality,north:C.region===7?1:0}))l[ne].value=ie;let fe=C.snow>C.rain,Ae=Math.max(C.snow,C.rain),q=Math.min(T,Math.floor(Ae*(C.quality===0?1500:4200)));if(A.visible=q>0&&!fe,L.visible=q>0&&fe,A.material.opacity=.115+.055*$+.2*C.flash,P.setDrawRange(0,q*2),R.setDrawRange(0,q*2),C.particles=q,!q)return;let E=Math.min(140,C.speed),me=C.windDir*C.wind*16,ce=fe?2.3:15;A.position.y=L.position.y=C.altitude;for(let ne=0;ne<q*6;ne+=6){let ie=_[ne]+=me*B,Se=_[ne+1]-=ce*B,Y=_[ne+2]+=E*B;Se<-5&&(Se=_[ne+1]=19),Y>32&&(Y=_[ne+2]=-32),Math.abs(ie)>30&&(ie=_[ne]=-Math.sign(ie)*29.95),Math.abs(ie)<2.3&&Math.abs(Y)<16&&(ie=_[ne]=ie<0?-2.6-Math.random()*20:2.6+Math.random()*20),_[ne+3]=ie+me*.011,_[ne+4]=Se-ce*.011,_[ne+5]=Y+E*.011}M.needsUpdate=!0}return{update:F,strike:m}}var rn=i=>document.getElementById(i),s_={train:"M6 17h12c1 0 2-1 2-2V6c0-3-3-4-8-4S4 3 4 6v9c0 1 1 2 2 2Zm-2-7h16M8 6h8M8 13.5h.1m7.8 0h.1M8 17l-4 5m12-5 4 5M6 20h12",plane:"m2 12 8-4 1-5a1 1 0 0 1 2 0l1 5 8 4v2l-8-2-.6 6 2.6 2v1l-4-1-4 1v-1l2.6-2-.6-6-8 2z",bus:"M5 3h14q2 0 2 3v12H3V6q0-3 2-3Zm-2 9h18M4 6h16M7 15h1m8 0h1M6 18v3m12-3v3",car:"M3 11l2-6h14l2 6v7H3zm0 0h18M7 14.5h1m8 0h1M5 18v2m14-2v2",map:"m2 5 6-2 8 2 6-2v16l-6 2-8-2-6 2ZM8 3v16m8-14v16",seat:"M5 3a2 2 0 0 1 2 2l2 8h9l2 3H7L3 5a2 2 0 0 1 2-2Zm5 13v4m6-4v4m-9 1h12",mountain:"M1 20 9 5l5 9 3-6 6 12ZM6 11l3 1 2-2m5-7h.5",weather:"M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.6 1 3.6 3.6 0 1 1 .4 7M9 14l-2 5m6-4-2 6m6-7-2 5",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",glass:"M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0c0-4-5-8-7-12ZM8 14q0 3 3 4",storm:"M13 2 4 14h7l-1 8 10-13h-8Z",time:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",audio:"M4 10v4m4-9v14m4-16v18m4-14v10m4-8v6",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14",silent:"M3 9h4l5-4v14l-5-4H3Zm13 0 6 6m-6 0 6-6",camera:"M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",screen:"M2 4h20v13H2ZM12 17v3m-5 0h10",star:"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",hide:"M3 3l18 18M9 5q7-2 13 7l-3 4m-3 2Q8 21 2 12l4-5m3 3q-1 5 4 5",close:"M6 6l12 12M6 18 18 6",pause:"M8 5v14m8-14v14",play:"m6 4 13 8-13 8Z",shuffle:"M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3",settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm6 10a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z",right:"m9 5 7 7-7 7",plus:"M5 12h14M12 5v14",snow:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"},Hs=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==="pause"?3.4:1.65)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+s_[i]+'"/></svg>',Gd=["Journey","Vehicle","Seat","Scenery","Weather","Glass","Storm","Time","Audio","Camera","Display","Saved"],r_=["map","train","seat","mountain","weather","glass","storm","time","audio","camera","screen","star"],qa=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Xd=i=>String(i).padStart(2,"0"),Mu=i=>(Math.floor(i)+11)%12+1+":"+Xd(Math.floor(i*60)%60)+(i>=12?" PM":" AM"),Hr=(i,e,t,n="")=>'<button class="'+n+'" data-act="'+i+'" title="'+t+'" aria-label="'+t+'">'+Hs(e)+"</button>",dt=(i,e,t="",n)=>'<button data-act="'+i+'" class="'+t+'">'+(n?Hs(n):"")+e+"</button>",_n=(i,e="")=>'<div class="grid '+e+'">'+i.join("")+"</div>",Ji=i=>"<h3>"+i+"</h3>",hi=i=>"<p>"+i+"</p>",Vs={menu:"o",presets:"p",camera:"c",vehicle:"v",seat:"b",pause:" ",strike:"l",thunder:"t",rain:"r",region:"g",audio:"m",hide:"h",full:"f",interact:"e",left:"arrowleft",right:"arrowright",faster:"arrowup",slower:"arrowdown"},a_=["Controls","Journey presets","Next camera","Vehicle","Seat","Pause travel","Lightning","Preview thunder","Toggle rain","Random region","Music player","Hide interface","Fullscreen","Interact","Left seat","Right seat","Speed up","Slow down"],Wd=[...Ul,"weather","evolve","windDir","cloudBase","lightning","near","far","frequency","brightness","branches","delay","thunder","crack","bass","echo","roll","rumble","insulation","wetness","dropSize","dropDensity","adhesion","merging","repellency","trails","dropSpeed","refraction","reflection","condensation","tint"];function qd(i){let{s:e,keys:t,lib:n,note:s,canvas:r}=i,a=rn("panel"),o=rn("body"),l=document.body,c=0,h=performance.now(),f=!1,u=null,d="",g="",v=null,p="",m=!1,T="",_=!1,M="",P="",A=0,R=new Audio,L=[],k=-1,x=!1,w=!1,F=null;R.volume=e.music;function C(Y,S=!0){L.length&&(k=Tt(Y,L.length),F&&URL.revokeObjectURL(F),F=URL.createObjectURL(L[k]),R.src=F,S&&R.play().catch(()=>s("Chrome could not play that file.")),c===8&&_e())}R.onended=()=>{w?C(k):x?C(Math.floor(Math.random()*L.length)):k<L.length-1&&C(k+1)};let B=(Y,S,y)=>y==="%"?Math.round(S*100)+"%":y==="clock"?Mu(S):+Number(S).toFixed(2)+y,N=(Y,S,y=0,O=1,X=.01,z="%")=>"<label>"+S+'<input type="range" min="'+y+'" max="'+O+'" step="'+X+'" data-key="'+Y+'" data-unit="'+z+'" value="'+e[Y]+'"><output>'+B(Y,e[Y],z)+"</output></label>",b=(Y,S)=>"<label>"+S+'<input type="checkbox" data-key="'+Y+'" '+(e[Y]?"checked":"")+"></label>",U=(Y,S,y,O=e[Y])=>{let X=Array.isArray(y)?y.map(z=>[z,z]):Object.entries(y);return"<label>"+S+'<select data-key="'+Y+'">'+X.map(([z,K])=>'<option value="'+qa(z)+'" '+(String(z)===String(O)?"selected":"")+">"+qa(K)+"</option>").join("")+"</select></label>"},D=(Y,S,y=!1)=>"<details "+(y?"open":"")+"><summary>"+Y+"</summary>"+S+"</details>",Q=Object.keys(Ba),G={0:"Endless",5:"5 minutes",15:"15 minutes",30:"30 minutes",60:"1 hour",120:"2 hours",240:"4 hours",480:"8 hours"},ae=()=>N("rate","Travel speed",.2,2,.05,"\xD7")+U("boost","Simulation rate",[1,2,4,8,16]);function we(){let Y=e.routeIdx,S=e.route,y=e.duration?e.duration*60/S.length:e.span,O=Math.min(1,e.routeClock/y),X="M4 49Q48 58 83 31T159 32T237 34T335 14",z=335*O;return'<div class="row"><b>'+Gn[e.region]+"</b><span>"+Gn[e.nextRegion]+'</span></div><svg viewBox="0 0 340 75" class="map"><g fill="none" stroke="#748e81" stroke-width=".85" opacity=".6">'+Array.from({length:9},(K,Ce)=>'<path d="M-5 '+(Ce*6+4)+' q44 -26 100 -2t90 -5t90 9t80 -3"/>').join("")+'</g><path id="routePath" d="'+X+'" fill="none" stroke="#a4b0ae" stroke-width="2" stroke-dasharray="3 5"/><path d="'+X+'" fill="none" stroke="#ffcd8e" stroke-dasharray="'+z+' 600" stroke-width="2.5"/><g fill="#ffda9c"><circle cx="4" cy="49" r="4"/><circle cx="335" cy="14" r="4"/><circle id="loc" r="5" stroke="#243534" stroke-width="2"/></g></svg><div class="row"><span>'+Math.max(0,e.distance/1e3).toFixed(1)+" km \xB7 "+Math.round(e.speed*3.6)+" km/h</span><span>"+(e.duration?Math.ceil(Math.max(0,e.duration-e.elapsed/60))+" min left":"Endless")+"</span></div>"}function Me(){if(a.hidden||c!==0||!rn("liveMap"))return;rn("liveMap").innerHTML=we();let Y=rn("routePath"),S=rn("loc"),y=Math.min(1,e.routeClock/(e.duration?e.duration*60/e.route.length:e.span)),O=Y.getPointAtLength(y*Y.getTotalLength());S.setAttribute("cx",O.x),S.setAttribute("cy",O.y)}function $(){let Y=["bus","car"].includes(e.kind),S=e.kind==="plane",y=e.kind==="train",O="",X=Gd[c];if(c===0&&(X="Your journey",v||(v=e.route.slice()),O='<div id="liveMap" class="card"></div>'+_n([dt("save","Save journey","","star"),dt("random","Surprise me","","shuffle")]),O+=D("Plan a custom route",hi("Fictional routes inspired by real landscapes. Choose your vehicle, seat and weather in the tabs above.")+v.map((z,K)=>'<div class="row saved"><span>'+(K===0?"Start":K===v.length-1?"End":"Via "+K)+'</span><select class="wide" data-key="via'+K+'">'+Gn.map((Ce,Re)=>'<option value="'+Re+'" '+(z===Re?"selected":"")+">"+Ce+"</option>").join("")+"</select>"+(v.length>1?Hr("remove:"+K,"close","Remove stop"):"")+"</div>").join("")+_n([dt("append","Add region","","plus"),dt("route","Start route","cream","play")])+U("duration","Journey length",G)+U("mode","After last region",["Endless","Repeat"])+N("span","Region duration",30,600,5,"s")+hi("Region duration applies to endless trips. Timed trips divide the available time equally.")+ae(),m),O+=Ji("Curated journeys \xB7 25")+Nl.map(([z,K,Ce,Re,Le],et)=>dt("trip:"+et,"<em>"+Xd(et+1)+"</em><span><b>"+z+"</b><small>"+ci[K][Ce]+" \xB7 "+Q[Le]+"</small></span>"+Hs("right"),"item")).join("")),c===1&&(X="Choose a vehicle",O=_n(Object.keys(ci).map(z=>dt("kind:"+z,Ud[z],z===e.kind?"active":"",z)),"four")+_n(ci[e.kind].map((z,K)=>dt("model:"+K,z,K===e.model?"active":"")))+dt("favorite","Favorite this seat & vehicle","wide","star"),S?O+=Ji("Flight")+U("flight","Start at",Object.keys(Va))+hi("Choose Gate for the complete 7-minute flight cycle. Endless holds cruise altitude."):e.kind==="car"?O+=b("manual","Manual driving")+hi("W and S accelerate and brake. A and D steer within the travel lanes."):O+=U("stops","Stops",["Never","Occasional","Scheduled","Frequent"])+N("dwell","Stop duration",4,90,1,"s"),O+=Ji("Travel")+ae()+N("traffic","Traffic")+N("passengers","Passengers")),c===2){X="Choose your seat";let z=["front","left","right",...e.kind==="car"?[]:["aisle"],"rear"];(y&&e.model===3||e.kind==="bus"&&e.model===2)&&z.push("upper","lower"),(y&&e.model===2||e.kind==="bus"&&[3,5].includes(e.model)||e.kind==="car"&&e.model===7)&&z.push("bed"),O='<div class="seatMap">'+z.map(K=>dt("seat:"+K,{front:S?"Forward row":"Front",left:"Left",right:S?"Wing seat":"Right",aisle:"Aisle",rear:"Rear",upper:"Upper level",lower:"Lower level",bed:"Lie down"}[K],(e.seat===K?"active ":"")+(["front","rear","aisle","bed"].includes(K)?"both":""),"seat")).join("")+"</div>",O+=N("recline","Recline")+N("light","Cabin lights")+b("reading","Reading light")+b("tray","Table & accessories"),S?O+=N("shade","Window shade"):O+=N("curtain","Curtains")+b("open","Open window"),O+=N("temperature","Temperature",10,30,1,"\xB0C")+N("vent","Ventilation")}if(c===3&&(X="Landscapes",O=U("season","Season",["spring","summer","autumn","winter"])+'<label>World seed<input type="number" min="0" max="2147483647" data-key="seed" value="'+e.seed+'"></label>'+_n([dt("seed","New seed","","shuffle"),dt("region","Random region","","mountain")])+_n(Gn.map((z,K)=>dt("region:"+K,z,K===e.region?"active":"")))+N("forest","Forest density")+N("buildings","Buildings")+N("elevation","Elevation",.5,1.8,.1,"\xD7")),c===4&&(O=U("weather","Weather",Q)+b("evolve","Moving weather fronts")+N("rainfall","Rain intensity")+N("cloudCover","Cloud cover")+N("cloudBase","Cloud height",450,4200,50,"m")+N("fogLevel","Fog")+N("windSpeed","Wind speed")+N("windDir","Wind direction",-1,1,.01,"")+N("snowfall","Snowfall")+N("wetness","Surface wetness")+N("storm","Storm activity")+_n([dt("randomweather","Randomize","","shuffle"),dt("climatesave","Save weather","","star")])+dt("resetweather","Restore weather defaults","wide")),c===5&&(X="Rain & glass",O=(Y?U("wipers","Wipers",["auto","off","intermittent","slow","fast"])+dt("windshield","Face the windshield","wide"):"")+N("condensation","Condensation")+dt("wipe",se?"Done drawing":"Wipe or draw on glass",se?"wide active":"wide")+N("reflection","Reflection")+N("refraction","Refraction")+N("dirt","Dust & marks")+N("tint","Tint")+Ji("Water on the window")+N("rainfall","Rain intensity")+N("dropDensity","Droplet density")+N("dropSize","Droplet size")+N("dropSpeed","Movement")+N("adhesion","Adhesion")+N("merging","Merging")+N("trails","Trail persistence")+N("repellency","Repellency")),c===6&&(X="Lightning & thunder",O=_n([dt("strike","Strike","","storm"),dt("thunder","Preview thunder","","audio")])+b("lightning","Automatic lightning")+b("reduced","Reduced flashes")+b("sheet","Sheet lightning only")+N("frequency","Strike frequency")+N("near","Near limit",.1,5,.05,"km")+N("far","Far limit",1,10,.1,"km")+N("brightness","Brightness")+N("branches","Branching")+Ji("Rolling thunder")+b("delay","Distance delay \xB7 343 m/s")+N("thunder","Volume")+N("crack","Initial crack")+N("bass","Deep bass")+N("roll","Rumble")+N("rumble","Duration",10,30,1,"s")+N("echo","Echo")+N("insulation","Cabin insulation")),c===7&&(X="Light & time",O=U("clock","Clock",["Travel","Frozen","Local"])+N("hour","Time of day",0,23.99,.01,"clock")+_n(["Dawn","Noon","Sunset","Night"].map((z,K)=>dt("hour:"+K,z)),"four")+N("timeRate","Clock speed",1,240,1,"\xD7")+N("sunrise","Sunrise",3,9,.1,"clock")+N("sunset","Sunset",15,22,.1,"clock")+N("sun","Sunlight",0,2,.02,"\xD7")+N("moon","Moonlight",0,2,.02,"\xD7")+N("light","Cabin lights")+Ji("Relaxation")+dt("relax",e.relax?"End relaxation":"Start relaxation","wide","time")+U("sleep","Sleep timer",{0:"Off",15:"15 min",30:"30 min",45:"45 min",60:"1 hour",120:"2 hours",240:"4 hours",480:"8 hours"})+b("autoDim","Dim in relaxation mode")+b("low","Audio only")+b("wake","Keep screen awake")+hi("Relaxation quiets thunder and motion. Move the pointer or press H to bring controls back.")),c===8&&(X="Sound & music",O=b("mute","Mute all")+N("master","Master volume")+N("motionSound","Vehicle")+N("rainSound","Rain on glass")+N("windSound","Wind")+N("ambient","Environment")+N("thunder","Thunder")+Ji("Personal music")+'<input class="wide" type="file" id="musicFiles" accept="audio/*" multiple>'+hi("Choose local tracks. Music stays on this device.")+_n([dt("storeMusic","Save playlist"),dt("loadMusic","Load saved")])+N("music","Music volume"),L.length&&(O+=_n([dt("prev","Previous"),dt("musicPlay",R.paused?"Play":"Pause"),dt("next","Next")],"three")+'<input aria-label="Seek track" type="range" class="wide" id="seek" min="0" max="1000" value="0">'+_n([dt("shuffle","Shuffle",x?"active":""),dt("repeat","Repeat",w?"active":"")])+L.map((z,K)=>dt("track:"+K,qa(z.name),K===k?"item active":"item")).join(""))),c===9&&(X="Camera",O=_n(Object.keys(ka).map(z=>dt("cam:"+z,ka[z],e.camera===z?"active":"")))+hi("Drag to look around. Scroll to lean or zoom. In free camera, move with WASD, Q and Z. Hold Shift for speed.")+N("zoom","Field of view",26,98,1,"\xB0")+N("lean","Lean in")+N("focus","Focus on glass")+N("sensitivity","Look sensitivity",.25,2,.05,"\xD7")+N("vibration","Vehicle motion")+N("turbulence","Turbulence")+b("stabilize","Stabilize view")+_n([dt("viewSave","Save camera","","star"),dt("capture","Screenshot","","camera")])+dt("record",i.recording()?"Stop & save recording":"Record video \xB7 up to 3 min","wide")),c===10&&(X="Display & controls",O=_n(Nd.map((z,K)=>dt("quality:"+K,z,e.quality===K?"active":"")))+b("adaptive","Adaptive resolution")+b("stats","Performance overlay")+N("exposure","Exposure",.5,2,.02,"\xD7")+N("glare","Glare")+N("bloom","Bloom")+N("reflection","Reflection")+_n([dt("full","Fullscreen","","full"),dt("hide","Hide controls","","hide")])+b("gamepad","Gamepad")+hi("Gamepad sticks look and lean. A pauses, B changes camera.")+D("Keyboard shortcuts",Object.keys(Vs).map((z,K)=>'<div class="row saved"><span>'+a_[K]+"</span>"+dt("bind:"+z,d===z?"Press key":qa((n.bindings[z]||Vs[z]).replace(" ","Space").toUpperCase()))+"</div>").join("")+dt("resetKeys","Reset shortcuts","wide"),!!d)),c===11){X="Saved journeys",O=_n([dt("save","Save here","","star"),dt("resume","Resume last","","play")])+hi("Saves include the vehicle, seat, location, route, weather and world seed.");for(let[z,K]of[["favorites","Favorite seats"],["saves","Journeys & locations"],["climates","Weather"],["views","Cameras"]])O+=Ji(K)+(n[z].length?n[z].map(({label:Ce},Re)=>'<div class="row saved">'+dt("load:"+z+":"+Re,qa(Ce),"save")+Hr("delete:"+z+":"+Re,"close","Remove")+"</div>").join(""):hi("Nothing saved yet."));O+=Ji("Travel log")+hi((e.odometer/1e3).toFixed(1)+" km \xB7 "+Math.floor(e.rideTime/60)+" minutes on the move")}return"<h2>"+X+"</h2>"+O}let se=!1,xe=0,ge=n.last?structuredClone(n.last):null;function _e(Y=!1){if(a.hidden)return;let S=Y?0:o.scrollTop,y=Y?[]:[...o.querySelectorAll("details")].map(O=>O.open);rn("tabs").innerHTML=Gd.map((O,X)=>dt("tab:"+X,O,c===X?"current":"",X===1?e.kind:r_[X])).join(""),o.innerHTML=$(),Y||o.querySelectorAll("details").forEach((O,X)=>{y[X]!==void 0&&(O.open=y[X])}),Me(),o.scrollTop=S}function oe(){f=!1,h=performance.now(),l.classList.remove("hide")}function fe(){a.hidden=!0,d="",l.classList.remove("menu"),oe(),r.focus()}function Ae(Y=0){c=Y,d="",a.hidden=!1,l.classList.add("menu"),_e(!0)}let q=()=>{fe(),l.classList.add("hide"),f=!0};function E(Y,S,y){n[Y].unshift({label:S,data:y}),i.save(),s("Saved \xB7 "+S),_e()}function me(Y){let[S,y,O]=Y.split(":"),X=+y;if(S==="tab")Ae(X);else if(S==="menu")a.hidden?Ae(0):fe();else if(S==="presets")Ae(0),o.querySelector(".item")?.scrollIntoView({block:"start"});else if(S==="vehicle")Ae(1);else if(S==="seat"&&!y)Ae(2);else if(S==="audio")Ae(8);else if(S==="close")fe();else if(S==="pause")i.playPause(),oe();else if(S==="sound")_?e.mute=!0:(e.mute=!1,i.audio.enable()),oe();else if(S==="hide")l.classList.contains("hide")?oe():q();else if(S==="full")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>s("Fullscreen is unavailable here"));else if(S==="trip"||S==="random")v=null,i.journey(S==="trip"?X:Math.floor(Math.random()*25));else if(S==="kind"||S==="model")i.vehicle(S==="kind"?y:e.kind,S==="kind"?0:X);else if(S==="cam"||S==="camera"){let z=Object.keys(ka);i.setView(S==="cam"?y:z[(z.indexOf(e.camera)+1)%z.length]),_e()}else if(S==="seat"||S==="left"||S==="right"||S==="windshield")i.seat(S==="seat"?y:S==="windshield"?"front":S),S==="windshield"&&fe();else if(S==="faster"||S==="slower")e.rate=Ut(+(e.rate+(S==="faster"?.1:-.1)).toFixed(2),.2,2),s("Travel speed \xB7 "+e.rate+"\xD7"),_e();else if(S==="region")i.setRegion(y?X:Math.floor(Math.random()*20)),v=null,_e();else if(S==="seed")e.seed=Math.floor(Math.random()*99999999),_e();else if(S==="hour")e.hour=[e.sunrise,12,e.sunset-.38,23][X],e.clock="Frozen",_e();else if(S==="quality")e.quality=X,i.quality(),_e();else if(S==="append")v.length<20&&v.push((v.at(-1)+1)%20),_e();else if(S==="remove")v.splice(X,1),_e();else if(S==="route")i.route(v),e.paused=!1,e.low=!1,fe(),s("Journey started");else if(S==="rain")i.climate(e.rainfall>.04?"Partly cloudy":"Heavy rain"),_e();else if(S==="strike")i.strike();else if(S==="thunder")i.thunder();else if(S==="wipe")se=!se,se?(e.condensation<.3&&(e.condensation=.54),fe(),s("Drag to wipe \xB7 Escape to look around")):_e();else if(S==="resetweather"||S==="randomweather"){if(S==="resetweather")for(let z of Wd)e[z]=Ha[z];else i.climate(Q[Math.floor(Math.random()*Q.length)]);_e()}else if(S==="interact")e.kind==="plane"?e.shade=e.shade>.5?0:1:e.kind==="car"?e.open=!e.open:e.reading=!e.reading,_e();else if(S==="save")E("saves",Gn[e.region]+" \xB7 "+ci[e.kind][e.model]+" \xB7 "+(e.distance/1e3).toFixed(1)+" km",i.snap());else if(S==="favorite")E("favorites",ci[e.kind][e.model]+" \xB7 "+e.seat,{kind:e.kind,model:e.model,seat:e.seat});else if(S==="climatesave")E("climates",e.weather+" \xB7 "+Math.round(100*e.rainfall)+"% rain",Object.fromEntries(Wd.map(z=>[z,e[z]])));else if(S==="viewSave")E("views",ka[e.camera]+" \xB7 "+ci[e.kind][e.model],{camera:e.camera,seat:e.seat,yaw:e.yaw,pitch:e.pitch,lean:e.lean,zoom:e.zoom,kind:e.kind,model:e.model,position:i.getFree()});else if(S==="resume")ge||n.last?(i.restore(ge||n.last),v=null,fe()):s("No earlier journey yet");else if(S==="load"){let z=n[y][+O].data;y==="saves"?(i.restore(z),v=null):y==="favorites"||y==="views"?(i.vehicle(z.kind,z.model),i.seat(z.seat),Object.assign(e,z),z.position&&i.setFree(z.position)):Object.assign(e,z),fe()}else if(S==="delete")n[y].splice(+O,1),i.save(),_e();else if(S==="relax")e.relax=!e.relax,e.relax?(e.duration=0,e.paused&&i.playPause(),i.setView("seat"),q()):_e();else if(S==="capture")i.capture();else if(S==="record")i.record();else if(S==="bind")d=y,_e();else if(S==="resetKeys")n.bindings={},d="",i.save(),_e();else if(S==="storeMusic"){if(!L.length){s("Choose music files first");return}let z=i.write("playlist",L);z&&(z.oncomplete=()=>s("Playlist saved on this device"))}else S==="loadMusic"?i.read("playlist").then(z=>{z?.length?(L.splice(0,L.length,...z),C(0,!1)):s("No saved playlist yet")}).catch(()=>s("Playlist unavailable")):S==="track"?C(X):S==="musicPlay"?(R.paused?R.play().catch(()=>s("Unable to play")):R.pause(),_e()):S==="prev"||S==="next"?C(k+(S==="prev"?-1:1)):S==="shuffle"?(x=!x,_e()):S==="repeat"&&(w=!w,_e())}rn("close").innerHTML=Hs("close"),rn("close").onclick=fe,rn("route").onclick=rn("brand").onclick=()=>Ae(0),document.addEventListener("click",Y=>{let S=Y.target.closest("[data-act]");S&&me(S.dataset.act)});function ce(Y){let S=Y.target,y=S.dataset.key;if(S.id==="musicFiles"){L.push(...S.files),k<0&&L.length&&C(0),_e();return}if(S.id==="seek"){R.duration&&(R.currentTime=R.duration*S.value/1e3);return}if(!y)return;let O=S.type==="checkbox"?S.checked:typeof e[y]=="number"?Number(S.value):S.value;if(y.startsWith("via")){v[+y.slice(3)]=+O;return}y==="seed"&&(O=Ut(Math.floor(O),0,2147483647)),y==="hour"&&e.clock==="Local"&&(e.clock="Frozen",o.querySelector('[data-key="clock"]').value="Frozen"),y==="weather"?i.climate(O):e[y]=O,S.type==="range"&&(S.nextElementSibling.textContent=B(y,O,S.dataset.unit)),y==="sleep"&&i.timer(O),y==="wake"&&i.wake(),y==="manual"&&O&&(i.seat("front"),fe(),s("W / S speed \xB7 A / D steer")),y==="flight"&&(e.flightClock=Va[O],Ga(e,0),e.rain=e.altitude<e.cloudBase?e.rainfall:0,i.setView("seat")),(y==="weather"||y==="flight")&&_e()}o.addEventListener("input",Y=>{if(["seed","elevation","forest","buildings"].includes(Y.target.dataset.key)){let S=Y.target;S.type==="range"&&(S.nextElementSibling.textContent=B(S.dataset.key,S.value,S.dataset.unit))}else ce(Y)}),o.addEventListener("change",Y=>{["seed","elevation","forest","buildings"].includes(Y.target.dataset.key)&&ce(Y)}),window.addEventListener("keydown",Y=>{let S=Y.key.toLowerCase();if(Y.ctrlKey||Y.metaKey||Y.altKey)return;if(S==="escape"){se?(se=!1,s("Look around")):fe();return}if(d){Y.preventDefault();let O=Object.keys(Vs).find(X=>(n.bindings[X]??Vs[X])===S);O&&(n.bindings[O]=n.bindings[d]??Vs[d]),n.bindings[d]=S,d="",i.save(),_e();return}if(["INPUT","SELECT"].includes(Y.target.tagName)&&!a.hidden)return;t.add(S);let y=Object.keys(Vs).find(O=>(n.bindings[O]??Vs[O])===S);y&&(Y.preventDefault(),(!Y.repeat||y==="faster"||y==="slower")&&me(y))}),window.addEventListener("keyup",Y=>t.delete(Y.key.toLowerCase()));let ne=Y=>i.wipe(Y.clientX/innerWidth,Y.clientY/innerHeight);r.addEventListener("pointerdown",Y=>{if(!a.hidden){fe();return}oe(),u={x:Y.clientX,y:Y.clientY,mode:Y.button===2||se||Y.shiftKey},r.setPointerCapture(Y.pointerId),u.mode&&ne(Y)}),r.oncontextmenu=Y=>Y.preventDefault(),window.addEventListener("pointermove",Y=>{if((!f||e.relax)&&oe(),!u)return;if(u.mode){ne(Y);return}let S=Y.clientX-u.x,y=Y.clientY-u.y;u.x=Y.clientX,u.y=Y.clientY;let O=.0036*e.sensitivity*(e.zoom/64);e.yaw+=S*O,e.pitch=Ut(e.pitch+y*O,-1.44,1.41)});for(let Y of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(Y,()=>u=null);r.addEventListener("wheel",Y=>{Y.preventDefault(),e.camera==="seat"&&(e.lean>0||Y.deltaY<0)&&e.lean<1?e.lean=Ut(e.lean-Y.deltaY*.0017):e.camera==="seat"&&e.lean===1&&Y.deltaY>0&&e.zoom>=64?e.lean=.86:e.zoom=Ut(e.zoom+Y.deltaY*.034,26,98)},{passive:!1});function ie(Y){let S=navigator.getGamepads?.()?.[0];if(!S)return;let y=X=>Math.abs(S.axes[X])>.14?S.axes[X]:0;e.yaw-=y(0)*Y*1.9,e.pitch=Ut(e.pitch-y(1)*Y*1.5,-1.4,1.4),e.lean=Ut(e.lean-y(3)*Y);let O=S.buttons[0]?.pressed?1:S.buttons[1]?.pressed?2:0;O&&!xe&&me(O===1?"pause":"camera"),xe=O}function Se(Y,S){let y=performance.now();!f&&a.hidden&&y-h>5500&&!e.paused&&!u&&l.classList.add("hide"),_=S&&!e.mute;let O=e.kind+e.model+e.region+e.weather+Math.floor(e.hour*60)+e.paused+e.phase+_+e.low;if(O!==M&&(rn("utilities").innerHTML=Hr("sound",_?"sound":"silent",_?"Mute sound":"Enable sound")+Hr("hide","hide","Hide interface (H)")+Hr("full","full","Fullscreen (F)"),rn("transport").innerHTML=Hr("pause",e.paused?"play":"pause",e.paused?"Resume":"Pause","glass")+'<button data-act="menu" id="settings" aria-label="Controls">'+Hs("settings")+"Controls</button>",rn("overline").innerHTML=Hs(e.kind)+ci[e.kind][e.model],rn("place").textContent=Gn[e.region],rn("line").innerHTML=Hs(e.snowfall>.2?"snow":e.storm>.4?"storm":e.rainfall>.04?"weather":"sun")+e.weather+"<i></i>"+Mu(e.hour)+(e.kind==="plane"?"<i></i>"+e.phase:e.low?"<i></i>Audio only":""),M=O),R.volume=Ut(e.music*e.master*i.fade()),R.muted=e.mute,rn("seek")&&R.duration&&(rn("seek").value=1e3*R.currentTime/R.duration),y-A>900){A=y,Me();let X=o.querySelector('[data-key="hour"]');X&&document.activeElement!==X&&(X.value=e.hour,X.nextElementSibling.textContent=Mu(e.hour)),rn("stats").hidden=!e.stats,e.stats&&(rn("stats").textContent=[Y.fps.toFixed(1)+" FPS \xB7 "+(1e3/Math.max(.1,Y.fps)).toFixed(1)+" ms \xB7 "+r.width+"\xD7"+r.height,Y.draws+" draws \xB7 "+Math.round(Y.tris/1e3)+"k triangles",Y.geometries+" meshes \xB7 "+Y.textures+" textures",e.chunks+" sections \xB7 "+e.activeTraffic+" traffic",e.particles+" particles \xB7 "+e.droplets+" droplets",(e.waterMS||0).toFixed(2)+" ms water CPU \xB7 "+e.glassCalls+" glass draws",Gn[e.region]+" \xB7 "+(e.distance/1e3).toFixed(2)+" km",Math.round(e.speed*3.6)+" km/h \xB7 "+Math.round(e.altitude)+" m AGL",performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" MiB JS heap":""].join(`
`))}}return Se({fps:0},!1),{refresh:_e,close:fe,open:Ae,run:me,routeUpdate:Me,pad:ie,update:Se}}var xs=i=>document.getElementById(i),gs=Math.PI,Ws=xs("view"),H=structuredClone(Ha),bi=new Set,ji={saves:[],climates:[],views:[],bindings:{},favorites:[],last:null},$a,Wn,$i,Ol=[],Yd=0,zl=0,ui=1,o_=1,Bl=null,Zd;function wi(i){xs("toast").textContent=i,xs("toast").classList.add("on"),clearTimeout(Zd),Zd=setTimeout(()=>xs("toast").classList.remove("on"),2600)}var Kd=()=>Object.fromEntries(Object.keys(Ha).map(i=>[i,structuredClone(H[i])]));async function l_(){$a=await new Promise((e,t)=>{let n=indexedDB.open("WindowSeat",1);n.onupgradeneeded=()=>n.result.createObjectStore("trips"),n.onsuccess=()=>e(n.result),n.onerror=t});let i=await jd("data");if(i&&Object.assign(ji,i),ji.last)for(let e of["quality","adaptive","master","mute","motionSound","ambient","windSound","rainSound","thunder","crack","roll","bass","echo","music","reduced","lightning","sensitivity","odometer","rideTime"])H[e]=ji.last[e]??H[e]}function jd(i){return new Promise((e,t)=>{let n=$a.transaction("trips").objectStore("trips").get(i);n.onsuccess=()=>e(n.result),n.onerror=t})}function Qd(i,e){if(!$a){wi("Storage unavailable in this browser");return}let t=$a.transaction("trips","readwrite");return t.objectStore("trips").put(e,i),t.onabort=()=>wi("Could not save. Check browser storage."),t}function Wr(){$a&&(ji.last=Kd(),Qd("data",ji))}var vs;try{vs=new rl({canvas:Ws,antialias:!1,powerPreference:"high-performance",alpha:!1})}catch(i){throw xs("error").hidden=!1,i}vs.info.autoReset=!1;var Xr=new Is,cn=new dn(64,1,.045,65e3),fi=new gn;Xr.add(fi);var Si=Fd(H),Ka=Hd(Xr,H,Si),Au=Vd(Xr),ep=Ad(Xr,H),ja=Dd(vs),yn,tp=0,Ja=1,Gr={fps:0},Ya=0,bu=0,Su=0,Eu=0,np=!1;function Iu(){let i=[.72,.94,1.28,1.7][H.quality]*Ja;i=Math.min(i,Math.sqrt([82e4,155e4,25e5,42e5][H.quality]/(innerWidth*innerHeight))),vs.setSize(Math.max(2,Math.round(innerWidth*i)),Math.max(2,Math.round(innerHeight*i)),!1),cn.aspect=innerWidth/innerHeight,cn.updateProjectionMatrix()}function Cu(){Ja=1,Eu=performance.now(),Iu()}window.addEventListener("resize",Iu);Ws.addEventListener("webglcontextlost",i=>{i.preventDefault(),np=!0,Wr(),wi("Graphics paused. Restoring the view\u2026")});Ws.addEventListener("webglcontextrestored",()=>{try{sessionStorage.setItem("restoreSeat","1")}catch{}location.reload()});function Hl(){xs("transition").animate([{opacity:.59},{opacity:0}],{duration:620,easing:"ease-out"})}var Ki=new V,c_=new V,Gs=new V,ln=new V;function kl(i,e=!1){e||Hl(),H.camera=i,H.lean=0,H.zoom=H.kind==="plane"?58:64,H.pitch=H.kind==="plane"?-.066:-.057,H.yaw=H.seat==="left"?gs-.11:H.seat==="front"?gs/2:H.seat==="rear"?-gs/2:H.kind==="plane"?.065:.1,i==="window"&&(H.yaw=H.seat==="left"?gs:H.seat==="front"?gs/2:H.seat==="rear"?-gs/2:0,H.lean=1,H.zoom=H.kind==="plane"?31:49),i==="free"&&(Ki.set(8,5,8),H.yaw=2.41,H.pitch=-.26),i==="orbit"&&(H.yaw=H.t*.11),i==="side"&&(H.yaw=0)}function Jd(i){H.seat=i,H.recline=i==="bed"?.8:0,kl("seat"),Wn?.refresh()}function Lu(){H.floor={train:1.16,bus:.82,car:.36,plane:2.6}[H.kind],yn?.dispose(),fi.clear(),yn=Pd(fi,H),ja.setCabin(fi,yn),H.routeKey=++tp}function Ru(i,e=0,t="Endless"){H.kind=i,H.model=e,H.seat="right",H.manual=!1,H.steer=0,H.open=!1,H.shade=H.curtain=H.recline=H.tunnel=0,H.tray=!0,H.lastStop=null,H.dwellRemaining=0,H.speed=za[i][e]/3.6,H.altitude=0,H.angle=0,i!=="plane"&&(H.rain=H.rainfall,H.snow=H.snowfall),H.flight=t,H.flightClock=Va[t],i==="plane"&&(Ga(H,0),H.altitude>H.cloudBase+1e3&&(H.rain=H.snow=0)),H.stops=i==="train"&&e===5||i==="bus"&&e===1?"Frequent":"Occasional",Lu(),kl("seat"),Wn?.refresh()}function Pu(i,e=!1){H.weather=i,Ul.forEach((t,n)=>H[t]=Ba[i][n]),e&&(H.rain=H.rainfall,H.snow=H.snowfall,H.clouds=H.cloudCover,H.wind=H.windSpeed,H.fog=H.fogLevel,H.wet=H.rainfall>0?.82:0)}function Vl(i,e=!0){ui===0&&Gl(0),H.route=i.slice(),H.routeIdx=H.routeClock=H.elapsed=H.mix=0,H.region=i[0],H.nextRegion=i[1]??i[0],H.lastStop=null,H.dwellRemaining=0,H.routeKey=++tp,e&&(H.distance=0,Hl())}function $d(i){let[e,t,n,s,r,a,o="summer",l="Endless"]=Nl[i];i===24&&(t=Object.keys(ci)[Math.floor(Math.random()*4)],n=Math.floor(Math.random()*ci[t].length),s=Gn.map((c,h)=>h).sort(()=>Math.random()-.5),r=Math.floor(Math.random()*21),a=Math.random()*24,H.seed=Math.floor(Math.random()*999999)),H.paused=!1,H.low=!1,H.hour=a,H.season=o,H.clock="Travel",H.duration=0,H.rate=H.boost=1,H.light=a<6||a>18?.61:.88,Pu(Object.keys(Ba)[r],!0),Vl(s),Ru(t,n,l),Wn?.close(),wi(e)}function wu(i){if(!i)return;Gl(0);let{odometer:e,rideTime:t}=H;Object.assign(H,structuredClone(i),{odometer:e,rideTime:t,paused:!1,flash:0,sleep:0,wake:!1,manual:!1,dwellRemaining:0,lastStop:null}),H.camera==="free"&&Ki.set(8,5,8),Bl&&Du(),Cu(),Lu(),Hl(),Wn?.refresh()}function h_(i){Vl([i,...H.route.filter(e=>e!==i)],!1),Hl()}function ip(i){let e=H.camera,t=e==="seat"||e==="window",n=H.kind==="plane",s=H.kind==="bus"||H.kind==="car",r=H.kind==="train",a=H.distance,o=(H.stabilize?0:H.vibration)*(H.relax?.33:1)*Ut(Math.abs(H.speed)/14)*(H.seat==="rear"?1.22:.97),l=o*(Math.sin(a*.085)*.009+Math.sin(a*.19)*.005),c=o*(Math.sin(a*.31)*.005+Math.sin(a*1.11)*.0025),h=n?Math.min(1,H.altitude/70):0,f=n?h*(Math.sin(H.t*.16)*.043+o*H.turbulence*Math.sin(H.t*2.1)*(H.phase==="Turbulence"?.11:.014)):Math.sin(a/191)*o*(s?.019:.012);fi.position.set((s?1.75+H.steer:0)+l,H.floor+H.altitude+c,0),fi.rotation.set(n?H.angle||0:c*.32,0,f+l*.35,"YXZ"),fi.updateMatrixWorld(!0);let u=H.pitch+H.recline*.22,d=H.yaw;if(cn.near=t?.041:.22,cn.fov=H.zoom,t){ln.copy(yn.eye);let g=Math.max(0,yn.width/2-Math.abs(ln.x))*H.lean*.52;H.seat==="front"||H.seat==="rear"?ln.z+=Math.sign(ln.z)*H.lean*(yn.length*.5-Math.abs(ln.z))*.5:ln.x+=g*(H.seat==="left"?-1:1),ln.y+=c,ln.z+=l*.95,cn.position.copy(ln).applyMatrix4(fi.matrixWorld),cn.quaternion.copy(fi.quaternion).multiply(new Zn().setFromEuler(new Nn(u,d-gs/2,0,"YXZ")))}else if(e==="free"){cn.rotation.set(u,d-gs/2,0,"YXZ");let g=i*(bi.has("shift")?22:5),v=+bi.has("w")-bi.has("s"),p=+bi.has("d")-bi.has("a");Ki.addScaledVector(cn.getWorldDirection(c_),v*g),Ki.x+=Math.sin(d)*g*p,Ki.z+=Math.cos(d)*g*p,Ki.y+=g*(+bi.has("q")-bi.has("z")),cn.position.copy(fi.position).add(Ki)}else{let g=yn.height,v=yn.length/2,p=n?1:0,m=fi.position,T=g*.42;if(Gs.set(0,T,0),e==="roof"||e==="wing"&&!n)ln.set(0,g+.62,e==="roof"?-.1:-v-(r?51:0)),Gs.set(Hn(a,-98),.2,-98),ln.x=Hn(a,ln.z);else if(e==="wheel")ln.set(yn.width*.5+.62,-H.floor+.47,v+1.8),Gs.set(yn.width*.39,-H.floor+.3,-1);else if(e==="wing")ln.set(yn.width*.5+.73,1.32,-1),Gs.set(12,.32,2);else if(e==="drone")ln.set(24,25,31+v),Gs.set(0,1,-v);else if(e==="front"||e==="chase"){let _=e==="front"?-1:1,M=_*(v+9+p*13+(r?52:0));ln.set(Hn(a,M)+4.4,g+3+p*3,M),Gs.set(0,T,_*v)}else if(e==="roadside")ln.set(8.7,2.1,Tt(a,156)-86);else{let _=e==="side"?H.yaw:H.t*.11,M=Math.max(7,v*1.58)+p*17;ln.set(Math.cos(_)*M,T+Math.max(1.25,M*(.13-H.pitch)),Math.sin(_)*M)}cn.position.copy(ln).add(m),cn.lookAt(Gs.add(m))}cn.updateProjectionMatrix(),cn.updateMatrixWorld(!0)}function sp(i){H.t+=i,H.elapsed+=i,H.rideTime+=i,H.kind==="plane"?Ga(H,i*H.rate):kd(H,i,bi);let e=H.speed*i*(H.kind==="plane"?H.rate:1);if(H.distance+=e,H.odometer+=Math.abs(e),H.clock==="Local"){let n=new Date;H.hour=n.getHours()+n.getMinutes()/60}if(H.clock==="Travel"&&(H.hour=Tt(H.hour+i*H.timeRate/3600,24)),H.duration&&H.elapsed>=H.duration*60){H.paused=!0,H.elapsed=H.duration*60,wi("Journey complete \xB7 Space to continue"),H.duration=0,H.routeClock=0,Wn?.refresh();return}let t=H.duration?H.duration*60/H.route.length:H.span;if(H.routeClock+=i,H.routeClock>=t){if(H.routeClock%=t,H.routeIdx=(H.routeIdx+1)%H.route.length,H.routeIdx===0&&H.mode==="Endless"&&H.route.length>1&&!H.duration){let n=(Math.imul(Math.floor(H.t)+H.seed,1664525)>>>0)%Gn.length;H.route=[H.route[0],...H.route.slice(1,11).reverse(),n]}H.region=H.route[H.routeIdx],H.nextRegion=H.route[(H.routeIdx+1)%H.route.length],Wn?.routeUpdate()}H.mix=H.duration&&H.routeIdx===H.route.length-1?0:Yi((H.routeClock/t-.61)/.39)}function Gl(i){Yd=performance.now(),H.sleep=i,zl=i?Yd+6e4*i:0,ui=o_=1}function u_(){H.paused=!H.paused,!H.paused&&ui<.05&&Gl(0),Wn?.refresh()}async function Du(){try{await Bl?.release(),Bl=null,H.wake&&document.visibilityState==="visible"&&(Bl=await navigator.wakeLock.request("screen"))}catch{H.wake=!1,wi("Screen wake lock unavailable")}}function rp(i,e){let t=URL.createObjectURL(i),n=document.createElement("a");n.href=t,n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}function f_(){if($i?.state==="recording"){$i.stop();return}try{Si.enable();let i=Ws.captureStream(30);Si.recordTrack&&i.addTrack(Si.recordTrack.clone()),Ol=[],$i=new MediaRecorder(i),$i.ondataavailable=e=>{e.data.size&&Ol.push(e.data)},$i.onstop=()=>{rp(new Blob(Ol,{type:$i.mimeType}),"Window-Seat.webm"),i.getTracks().forEach(e=>e.stop()),Ol=[],Wn.refresh()},$i.start(1e3),Wn.refresh(),wi("Recording view \xB7 3 minute limit"),setTimeout((e=>()=>{e.state==="recording"&&e.stop()})($i),18e4)}catch{wi("Recording unavailable in this browser")}}var Za=!1,d_=()=>Si.enable();for(let i of["pointerdown","keydown"])window.addEventListener(i,d_,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?Wr():(Ya=0,H.wake&&Du())});addEventListener("pagehide",Wr);addEventListener("blur",()=>bi.clear());function p_(i=0){Au.update(H,yn,i),yn.update(H,i),ip(i),Ka.update(H,i,cn),ep.update(H,0),vs.info.reset(),ja.render(Xr,cn,H,i)}var Tu=0;function ap(i){if(requestAnimationFrame(ap),np||document.hidden||(H.low||ui===0)&&i-Ya<98)return;let e=Ya?Math.min((i-Ya)*.001,.15):.016;Ya=i,zl&&(ui=Ut((zl-i)/3e4),ui||(H.paused=!0,zl=0,H.sleep=0));let t=H.paused?0:e*H.boost;if(t>0){let s=Math.ceil(t/.15);for(let r=0;r<s&&!H.paused;r++)sp(t/s)}H.gamepad&&Wn.pad(e);let n=H.low||ui===0;if(H.low&&!Za&&ui>0&&(Au.update(H,yn,t),Ka.update(H,t,cn)),Si.update(e,ui),(!n||Za)&&(Au.update(H,yn,t),yn.update(H,t),ip(e),Ka.update(H,t,cn),ep.update(H,t),vs.info.reset(),ja.render(Xr,cn,H,t),Za&&(Ws.toBlob(s=>{s&&rp(s,"Window-Seat-"+Date.now()+".png")}),Za=!1),bu++),Ws.style.opacity=n?0:ui*(H.relax&&H.autoDim?.52:1),(!Tu||i-Tu>225)&&(Tu=i,Wn.update(Gr,Si.active)),i-Su>1600){Gr.fps=1e3*bu/(i-Su),Su=i,bu=0;let s=vs.info;if(Object.assign(Gr,{draws:s.render.calls,tris:s.render.triangles,textures:s.memory.textures,geometries:s.memory.geometries}),H.adaptive&&i-Eu>4300&&!n&&!H.paused){let r=Ut(Ja+(Gr.fps<26?-.105:Gr.fps>49?.06:0),.61,1);r!==Ja&&(Ja=r,Eu=i,Iu())}}}async function m_(){try{await l_()}catch{wi("Private session \xB7 journey saving unavailable")}let i=!1;try{i=!!sessionStorage.getItem("restoreSeat"),sessionStorage.removeItem("restoreSeat")}catch{}i&&ji.last?wu(ji.last):(Cu(),Lu()),Wn=qd({s:H,lib:ji,canvas:Ws,keys:bi,note:wi,save:Wr,write:Qd,read:jd,snap:Kd,restore:wu,climate:Pu,setRegion:h_,journey:$d,seat:Jd,vehicle:Ru,route:Vl,setView:kl,quality:Cu,playPause:u_,record:f_,timer:Gl,wake:Du,recording:()=>$i?.state==="recording",capture:()=>Za=!0,strike:()=>Ka.strike(!0),thunder:()=>Si.thunder(),wipe:ja.wipe,fade:()=>ui,getFree:()=>Ki.toArray(),setFree:e=>Ki.fromArray(e),audio:Si}),new URLSearchParams(location.search).has("inspect")&&(window.sim={s:H,lib:ji,step:sp,render:p_,stats:Gr,vehicle:Ru,journey:$d,route:Vl,climate:Pu,setView:kl,seat:Jd,save:Wr,restore:wu,skybox:Ka,camera:cn,renderer:vs,ui:Wn,glass:ja,audio:Si,get cab(){return yn}}),setInterval(Wr,2e4),requestAnimationFrame(ap)}m_().catch(i=>{console.error(i),xs("error").hidden=!1,xs("error").textContent=i.message});})();
