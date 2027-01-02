(()=>{var pp=0,Uu=1,mp=2;var er=1,gp=2,Kr=3,Oi=0,wn=1,cn=2,ji=0,jr=1,ui=2,Fu=3,Ou=4,xp=5;var nr=100,_p=101,vp=102,yp=103,Mp=104,bp=200,Sp=201,wp=202,Tp=203,Bu=204,ku=205,Ep=206,Ap=207,Rp=208,Cp=209,Pp=210,Ip=211,Lp=212,Dp=213,Np=214,Cl=0,Pl=1,Il=2,Dr=3,Ll=4,Dl=5,Nl=6,Ul=7,cc=0,Up=1,Fp=2,Bi=0,mo=1,go=2,xo=3,ir=4,_o=5,vo=6,yo=7;var zu=300,Qi=301,Ss=302,Mo=303,bo=304,Nr=1e3,Li=1001,Fl=1002,$e=1003,hc=1004;var Hu=1005;var Sn=1006,Op=1007;var Mi=1008;var Xn=1009,Vu=1010,Gu=1011,Qr=1012,uc=1013,bi=1014,zn=1015,nn=1016,fc=1017,dc=1018,sr=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,ni=1023,Di=1026,ki=1027,pc=1028,mc=1029,ws=1030,gc=1031;var xc=1033,So=33776,wo=33777,To=33778,Eo=33779,_c=35840,vc=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37488,Ec=37489,Ao=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Fc=37816,Oc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,Vc=36492,Gc=36494,Wc=36495,Xc=36283,qc=36284,Ro=36285,Yc=36286;var za=2300,Ol=2301,Al=2302,Su=2303,wu=2400,Tu=2401,Eu=2402;var Bp=3200;var Co=0,kp=1,ts="",bn="srgb",Ha="srgb-linear",Va="linear",Ie="srgb";var Rl=7680;var zp=519,Hp=512,Vp=513,Gp=514,Zu=515,Wp=516,Xp=517,$u=518,Ju=519,qp=35044,Po=35048;var Ku="300 es",oi=2e3,Ur=2001;function ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ig={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ig.Float16Array=Float16Array);function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Ga("canvas");return i.style.display="block",i}var Cd={},Fr=null;function ju(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function Zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Zp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Zp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in Cd||(Cd[t]=!0,ee(...i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jp={[Cl]:Cl,[Il]:Nl,[Ll]:Ll,[Dr]:Dl,[Pl]:Pl,[Nl]:Il,[Ul]:Ul,[Dl]:Dr},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,Fa=Math.PI/180,Or=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function rg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ag(i,t,e){return i!==t?(e-i)/(t-i):0}function Oa(i,t,e){return(1-e)*i+e*t}function og(i,t,e,n){return Oa(i,t,1-Math.exp(-e*n))}function lg(i,t=1){return t-Math.abs(Qu(i,t*2)-t)}function cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fg(i,t){return i+Math.random()*(t-i)}function dg(i){return i*(.5-Math.random())}function pg(i){i!==void 0&&(Pd=i);let t=Pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mg(i){return i*Fa}function gg(i){return i*Or}function xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _g(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ii={DEG2RAD:Fa,RAD2DEG:Or,generateUUID:rr,clamp:de,euclideanModulo:Qu,mapLinear:rg,inverseLerp:ag,lerp:Oa,damp:og,pingpong:lg,smoothstep:cg,smootherstep:hg,randInt:ug,randFloat:fg,randFloatSpread:dg,seededRandom:pg,degToRad:mg,radToDeg:gg,isPowerOfTwo:xg,ceilPowerOfTwo:_g,floorPowerOfTwo:Io,setQuaternionFromProperEuler:vg,normalize:jp,denormalize:Kp},of=class of{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};of.prototype.isVector2=!0;var at=of,Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lf=class lf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jh.copy(this).projectOnVector(t),this.sub(jh)}reflect(t){return this.sub(jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lf.prototype.isVector3=!0;var N=lf,jh=new N,Id=new Gn,cf=class cf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],b=s[1],M=s[4],y=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*v+o*b+l*R,r[3]=a*m+o*M+l*w,r[6]=a*g+o*y+l*x,r[1]=c*v+h*b+u*R,r[4]=c*m+h*M+u*w,r[7]=c*g+h*y+u*x,r[2]=f*v+d*b+p*R,r[5]=f*m+d*M+p*w,r[8]=f*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cf.prototype.isMatrix3=!0;var le=cf,Qh=new le,Ld=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let i={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ha]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var ye=yg();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ga("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mg=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tu(s[a].image)):r.push(tu(s[a]))}else r=tu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var bg=0,eu=new N,Bn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=Sn,a=Mi,o=ni,l=Xn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=rr(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=zu;Bn.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,R=(g+1)/2,w=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return M>y&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var Ue=hf,kl=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wa=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lc=class lc{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sg,t,wg)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),hs.crossVectors(n,Kn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),hs.crossVectors(n,Kn)),hs.normalize(),Ko.crossVectors(Kn,hs),s[0]=hs.x,s[4]=Ko.x,s[8]=Kn.x,s[1]=hs.y,s[5]=Ko.y,s[9]=Kn.y,s[2]=hs.z,s[6]=Ko.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],b=n[3],M=n[7],y=n[11],R=n[15],w=s[0],x=s[4],S=s[8],I=s[12],A=s[1],U=s[5],O=s[9],D=s[13],C=s[2],L=s[6],B=s[10],k=s[14],Z=s[3],X=s[7],tt=s[11],ut=s[15];return r[0]=a*w+o*A+l*C+c*Z,r[4]=a*x+o*U+l*L+c*X,r[8]=a*S+o*O+l*B+c*tt,r[12]=a*I+o*D+l*k+c*ut,r[1]=h*w+u*A+f*C+d*Z,r[5]=h*x+u*U+f*L+d*X,r[9]=h*S+u*O+f*B+d*tt,r[13]=h*I+u*D+f*k+d*ut,r[2]=p*w+v*A+m*C+g*Z,r[6]=p*x+v*U+m*L+g*X,r[10]=p*S+v*O+m*B+g*tt,r[14]=p*I+v*D+m*k+g*ut,r[3]=b*w+M*A+y*C+R*Z,r[7]=b*x+M*U+y*L+R*X,r[11]=b*S+M*O+y*B+R*tt,r[15]=b*I+M*D+y*k+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],b=l*d-c*f,M=o*d-c*u,y=o*f-l*u,R=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(v*b-m*M+g*y)-n*(p*b-m*R+g*w)+s*(p*M-v*R+g*x)-r*(p*y-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],b=e*o-n*a,M=e*l-s*a,y=e*c-r*a,R=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*v-u*p,I=h*m-f*p,A=h*g-d*p,U=u*m-f*v,O=u*g-d*v,D=f*g-d*m,C=b*D-M*O+y*U+R*A-w*I+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(o*D-l*O+c*U)*L,t[1]=(s*O-n*D-r*U)*L,t[2]=(v*x-m*w+g*R)*L,t[3]=(f*w-u*x-d*R)*L,t[4]=(l*A-a*D-c*I)*L,t[5]=(e*D-s*A+r*I)*L,t[6]=(m*y-p*x-g*M)*L,t[7]=(h*x-f*y+d*M)*L,t[8]=(a*O-o*A+c*S)*L,t[9]=(n*A-e*O-r*S)*L,t[10]=(p*w-v*y+g*b)*L,t[11]=(u*y-h*w-d*b)*L,t[12]=(o*I-a*U-l*S)*L,t[13]=(e*U-n*I+s*S)*L,t[14]=(v*M-p*R-m*b)*L,t[15]=(h*R-u*M+f*b)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,b=l*c,M=l*h,y=l*u,R=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*R,s[1]=(d+y)*R,s[2]=(p-M)*R,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+g))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-b)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===oi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lc.prototype.isMatrix4=!0;var Ae=lc,vr=new N,gi=new Ae,Sg=new N(0,0,0),wg=new N(1,1,1),hs=new N,Ko=new N,Kn=new N,Nd=new Ae,Ud=new Gn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,Fd=new N,yr=new Gn,Gi=new Ae,jo=new N,Ca=new N,Eg=new N,Ag=new Gn,Od=new N(1,0,0),Bd=new N(0,1,0),kd=new N(0,0,1),zd={type:"added"},Rg={type:"removed"},Mr={type:"childadded",child:null},nu={type:"childremoved",child:null},iu=!0,su=!0,Ln=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Wn,n=new Gn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new le}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=iu,this.matrixWorldAutoUpdate=su,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(Bd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(Bd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ca,jo,this.up):Gi.lookAt(jo,Ca,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Gi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),nu.child=t,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su=t}};Ln.DEFAULT_UP=new N(0,1,0);var Ge=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function ru(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Qu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ru(a,r,t+1/3),this.g=ru(a,r,t),this.b=ru(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=Qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ye.workingToColorSpace(In.copy(this),t),Math.round(de(In.r*255,0,255))*65536+Math.round(de(In.g*255,0,255))*256+Math.round(de(In.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=bn){ye.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(ks),xi.s===0&&(xi.h=ks.h),ks.s===0&&(ks.h=xi.h);let n=Oa(xi.h,ks.h,e),s=Oa(xi.s,ks.s,e),r=Oa(xi.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new St;St.NAMES=Qp;var Xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new N,Wi=new N,au=new N,Xi=new N,br=new N,Sr=new N,Hd=new N,ou=new N,lu=new N,cu=new N,hu=new Ue,uu=new Ue,fu=new Ue,qa=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Wi.subVectors(n,e),au.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Wi),l=_i.dot(au),c=Wi.dot(Wi),h=Wi.dot(au),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,n),fu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Wi.subVectors(t,e),_i.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),_i.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Sr.subVectors(r,n),ou.subVectors(t,n);let l=br.dot(ou),c=Sr.dot(ou);if(l<=0&&c<=0)return e.copy(n);lu.subVectors(t,s);let h=br.dot(lu),u=Sr.dot(lu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(br,a);cu.subVectors(t,r);let d=br.dot(cu),p=Sr.dot(cu);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Sr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Hd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Hd,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),tl.subVectors(this.max,Pa),wr.subVectors(t.a,Pa),Tr.subVectors(t.b,Pa),Er.subVectors(t.c,Pa),!du(Pg,wr,Tr,Er,tl)))return!1;us.subVectors(Tr,wr),fs.subVectors(Er,Tr),zs.subVectors(wr,Er);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-zs.z,zs.y,us.z,0,-us.x,fs.z,0,-fs.x,zs.z,0,-zs.x,-us.y,us.x,0,-fs.y,fs.x,0,-zs.y,zs.x,0];return du(e,wr,Tr,Er,tl)?(el.crossVectors(us,fs),e=[el.x,el.y,el.z],du(e,wr,Tr,Er,tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new N,new N,new N,new N,new N,new N,new N,new N],vi=new N,Qo=new ci,wr=new N,Tr=new N,Er=new N,us=new N,fs=new N,zs=new N,Pa=new N,tl=new N,el=new N,Hs=new N,Pg=[1,0,0,0,1,0,0,0,1];function du(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hs.fromArray(i,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new N,nl=new at,Ig=0,Xe=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qp,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var qs=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=new ci,Ia=new N,pu=new N,$i=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(pu)),this.expandByPoint(Ia.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dg=0,ai=new Ae,mu=new Ln,Ar=new N,jn=new ci,La=new ci,Pi=new N,il=new N,sl=new N,Ne=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ng(t)?Ys:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,jn.min),sl.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(il.addVectors(jn.min,La.min),sl.addVectors(jn.max,La.max),jn.expandByPoint(il),jn.expandByPoint(sl)):(jn.expandByPoint(La.min),jn.expandByPoint(La.max))}jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),Pi.add(Ar)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,u=new N,f=new N,d=new at,p=new at,v=new at,m=new N,g=new N;function b(I,A,U){c[I]=c[A]=c[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(O),o[I].add(m),o[A].add(m),o[U].add(m),l[I].add(g),l[A].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,A=M.length;I<A;++I){let U=M[I],O=U.start,D=U.count;for(let C=O,L=Math.min(t.count,O+D);C<L;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new N,R=new N,w=new N,x=new N;function S(I){w.fromBufferAttribute(s,I),x.copy(w);let A=o[I];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),R.crossVectors(x,A);let O=R.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,A=n.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Xe(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gu=new N,Ng=new N,Ug=new le,Qn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gu.subVectors(n,e).cross(Ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ug.getNormalMatrix(t),s=this.coplanarPoint(gu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,Ui=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=jr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=ku,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new N,xu=new N,rl=new N,al=new N,Hr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xu.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),al.copy(this.origin).sub(xu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(rl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,y=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,S,I,A,U,O,D,C,L,B,k,Z;if(y>=R&&y>=w?(I=l,O=u,L=p,Z=g,l>=0?(x=c,S=h,A=f,U=d,D=v,C=m,B=b,k=M):(x=h,S=c,A=d,U=f,D=m,C=v,B=M,k=b)):R>=w?(I=c,O=f,L=v,Z=b,c>=0?(x=h,S=l,A=d,U=u,D=m,C=p,B=M,k=g):(x=l,S=h,A=u,U=d,D=p,C=m,B=g,k=M)):(I=h,O=d,L=m,Z=M,h>=0?(x=l,S=c,A=u,U=f,D=p,C=v,B=g,k=b):(x=c,S=l,A=f,U=u,D=v,C=p,B=b,k=g)),I===0)return null;let X=x/I,tt=S/I,ut=1/I,dt=A-X*O,Nt=U-tt*O,Y=D-X*L,ft=C-tt*L,Ct=B-X*Z,zt=k-tt*Z,_t=Ct*ft-zt*Y,Jt=dt*zt-Nt*Ct,Ee=Y*Nt-ft*dt;if(s){if(_t<0||Jt<0||Ee<0)return null}else if((_t<0||Jt<0||Ee<0)&&(_t>0||Jt>0||Ee>0))return null;let Wt=_t+Jt+Ee;if(Wt===0)return null;let ce=ut*(_t*O+Jt*L+Ee*Z);return(Wt>0?ce<0:ce>0)?null:this.at(ce/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vd=new Ae,Vs=new Hr,ol=new $i,Gd=new N,ll=new N,cl=new N,hl=new N,Wd=new N,Xd=new N,qd=new N,ul=new at,fl=new at,dl=new at,_u=new Ue,pl=new Ue,Yd=new N,ml=new N,ne=class extends Ln{constructor(t=new Ne,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_u.fromBufferAttribute(a[c],e),o?pl.addScaledVector(_u,u):pl.addScaledVector(_u.sub(n),u))}n.add(pl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(ol.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ol,Gd)===null||Vs.origin.distanceToSquared(Gd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,R=M;y<R;y+=3){let w=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=gl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=gl(this,a,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,R=M;y<R;y+=3){let w=y,x=y+1,S=y+2;s=gl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=m,M=m+1,y=m+2;s=gl(this,a,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Og(i,t,e,n,s,r,a,o){let l;if(t.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;ml.copy(o),ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ll),i.getVertexAttribute("position",l,cl),i.getVertexAttribute("position",c,hl);let h=Og(i,t,e,n,ll,cl,hl,Yd);if(h){let u=new N;qa.getBarycoord(Yd,ll,cl,hl,u),s&&(i.getVertexAttribute("uv",o,ul),i.getVertexAttribute("uv",l,fl),i.getVertexAttribute("uv",c,dl),h.uv=new at().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),r&&(i.getVertexAttribute("uv1",o,ul),i.getVertexAttribute("uv1",l,fl),i.getVertexAttribute("uv1",c,dl),h.uv1=new at().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),a&&(i.getVertexAttribute("normal",o,Wd),i.getVertexAttribute("normal",l,Xd),i.getVertexAttribute("normal",c,qd),h.normal=new N().addScaledVector(Wd,u.x).addScaledVector(Xd,u.y).addScaledVector(qd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};qa.getNormal(ll,cl,hl,f.normal),h.face=f,h.barycoord=u}return h}var Zs=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ae,Zd=new Ae,xl=[],$d=new ci,Bg=new Ae,Da=new ne,Na=new $i,$s=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),$d.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Na.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Zd.multiplyMatrices(n,Rr),Da.matrixWorld=Zd,Da.raycast(t,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,e.push(l)}xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,pc,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new $i,kg=new at(.5,.5),_l=new N,ps=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],b=r[12],M=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,g-p,R-b).normalize(),s[1].setComponents(c+a,d+h,g+p,R+b).normalize(),s[2].setComponents(c+o,d+u,g+v,R+M).normalize(),s[3].setComponents(c-o,d-u,g-v,R-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,R-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-y).normalize(),e===oi)s[5].setComponents(c+l,d+f,g+m,R+y).normalize();else if(e===Ur)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=kg.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Ae,Hl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vl=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kd=new Ae,Au=new Hr,vl=new $i,yl=new N,Ya=class extends Ln{constructor(t=new Ne,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;Kd.copy(s).invert(),Au.copy(t.ray).applyMatrix4(Kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);yl.fromBufferAttribute(u,m),jd(yl,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)yl.fromBufferAttribute(u,p),jd(yl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jd(i,t,e,n,s,r,a){let o=Au.distanceSqToPoint(i);if(o<e){let l=new N;Au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Za=class extends Bn{constructor(t=[],e=Qi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends Bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends Bn{constructor(t,e,n=bi,s,r,a,o=$e,l=$e,c,h=Di,u=1){if(h!==Di&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends Ji{constructor(t,e=bi,n=Qi,s,r,a=$e,o=$e,l,c=Di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ms=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(v,m,g,b,M,y,R,w,x,S,I){let A=y/x,U=R/S,O=y/2,D=R/2,C=w/2,L=x+1,B=S+1,k=0,Z=0,X=new N;for(let tt=0;tt<B;tt++){let ut=tt*U-D;for(let dt=0;dt<L;dt++){let Nt=dt*A-O;X[v]=Nt*b,X[m]=ut*M,X[g]=C,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(dt/x),u.push(1-tt/S),k+=1}}for(let tt=0;tt<S;tt++)for(let ut=0;ut<x;ut++){let dt=f+ut+L*tt,Nt=f+ut+L*(tt+1),Y=f+(ut+1)+L*(tt+1),ft=f+(ut+1)+L*tt;l.push(dt,Nt,ft),l.push(Nt,Y,ft),Z+=6}o.addGroup(d,Z,I),d+=Z,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ka=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=s+1,m=new N,g=new N;for(let b=0;b<=p;b++){let M=0,y=0,R=0,w=0;if(b<=n){let I=b/n,A=I*Math.PI/2;y=-h-t*Math.cos(A),R=t*Math.sin(A),w=-t*Math.cos(A),M=I*u}else if(b<=n+r){let I=(b-n)/r;y=-h+I*e,R=t,w=0,M=u+I*f}else{let I=(b-n-r)/n,A=I*Math.PI/2;y=h+t*Math.sin(A),R=t*Math.cos(A),w=t*Math.sin(A),M=u+f+I*u}let x=Math.max(0,Math.min(1,M/d)),S=0;b===0?S=-.5/s:b===p&&(S=.5/s);for(let I=0;I<=s;I++){let A=I/s,U=A*Math.PI*2,O=Math.sin(U),D=Math.cos(U);g.x=-R*D,g.y=y,g.z=R*O,o.push(g.x,g.y,g.z),m.set(-R*D,w,R*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(b>0){let I=(b-1)*v;for(let A=0;A<s;A++){let U=I+A,O=I+A+1,D=b*v+A,C=b*v+A+1;a.push(U,O,D),a.push(O,C,D)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var gs=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function b(){let y=new N,R=new N,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],A=S/r,U=A*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,C=D*l+o,L=Math.sin(C),B=Math.cos(C);R.x=U*L,R.y=-A*n+m,R.z=U*B,u.push(R.x,R.y,R.z),y.set(L,x,B).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-A),I.push(p++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=v[I][S],U=v[I+1][S],O=v[I+1][S+1],D=v[I][S+1];(t>0||I!==0)&&(h.push(A,U,D),w+=3),(e>0||I!==r-1)&&(h.push(U,O,D),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){let R=p,w=new at,x=new N,S=0,I=y===!0?t:e,A=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let U=p;for(let O=0;O<=s;O++){let C=O/s*l+o,L=Math.cos(C),B=Math.sin(C);x.x=I*B,x.y=m*A,x.z=I*L,u.push(x.x,x.y,x.z),f.push(0,A,0),w.x=L*.5+.5,w.y=B*.5*A+.5,d.push(w.x,w.y),p++}for(let O=0;O<s;O++){let D=R+O,C=U+O;y===!0?h.push(C,C+1,D):h.push(C+1,C,D),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class i extends gs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new N,y=new N,R=new N;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],y),d(e[w+2],R),l(M,y,R,b)}function l(b,M,y,R){let w=R+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let I=b.clone().lerp(y,S/w),A=M.clone().lerp(y,S/w),U=w-S;for(let O=0;O<=U;O++)O===0&&S===w?x[S][O]=I:x[S][O]=I.clone().lerp(A,O/U)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let A=Math.floor(I/2);I%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(b){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new N;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=m(b)/2/Math.PI+.5,R=g(b)/Math.PI+.5;a.push(y,1-R)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let M=a[b+0],y=a[b+2],R=a[b+4],w=Math.max(M,y,R),x=Math.min(M,y,R);w>.9&&x<.1&&(M<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let b=new N,M=new N,y=new N,R=new N,w=new at,x=new at,S=new at;for(let I=0,A=0;I<r.length;I+=9,A+=6){b.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),R.copy(b).add(M).add(y).divideScalar(3);let U=m(R);v(w,A+0,b,U),v(x,A+2,M,U),v(S,A+4,y,U)}}function v(b,M,y,R){R<0&&b.x===1&&(a[M]=b.x-1),y.x===0&&y.z===0&&(a[M]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Qa=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ae;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qd=new N,tp=new N,vu=new ef,yu=new ef,Mu=new ef,Fi=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),c=tp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),vu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),yu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Mu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Mu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vu.calc(l),yu.calc(l),Mu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ep(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zg(i,t){let e=1-i;return e*e*t}function Hg(i,t){return 2*(1-i)*i*t}function Vg(i,t){return i*i*t}function Ba(i,t,e,n){return zg(i,t)+Hg(i,e)+Vg(i,n)}function Gg(i,t){let e=1-i;return e*e*e*t}function Wg(i,t){let e=1-i;return 3*e*e*i*t}function Xg(i,t){return 3*(1-i)*i*i*t}function qg(i,t){return i*i*i*t}function ka(i,t,e,n,s){return Gg(i,t)+Wg(i,e)+Xg(i,n)+qg(i,s)}var to=class extends ti{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends ti{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y),ka(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends ti{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ti{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ti{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends ti{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y),Ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ep(o,l.x,c.x,h.x,u.x),ep(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Fi,CubicBezierCurve:to,CubicBezierCurve3:Wl,EllipseCurve:Gr,LineCurve:eo,LineCurve3:Wr,QuadraticBezierCurve:no,QuadraticBezierCurve3:Ks,SplineCurve:io}),ql=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new to(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class extends so{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}};function Yg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ro(r,a,e,o,l,c,0),a}function tm(i,t,e,n,s){let r;if(s===cx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=np(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=np(a/n|0,i[a],i[a+1],r);return r&&qr(r,r.next)&&(oo(r),r=r.next),r}function js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ix(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$g(i,n,s,r):Zg(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jg(js(i),t),ro(i,t,e,n,s,r,2)):a===2&&Kg(i,t,e,n,s,r):ro(js(i),t,e,n,s,r,1);break}}}function Zg(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ua(s,o,r,l,a,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=Ru(d,p,t,e,n),b=Ru(v,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ua(o,h,l,u,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ua(o,h,l,u,c,f,y.x,y.y)&&Ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ua(o,h,l,u,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Ua(o,h,l,u,c,f,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qr(n,s)&&nm(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return js(e)}function Kg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ax(a,o)){let l=im(a,o);a=js(a,a.next),l=js(l,l.next),ro(a,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=tm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rx(c))}s.sort(Qg);for(let r=0;r<s.length;r++)e=tx(s[r],e);return e}function Qg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tx(i,t){let e=ex(i,t);if(!e)return t;let n=im(e,i);return js(n,n.next),js(e,e.next)}function ex(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qr(i,e))return e;do{if(qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&em(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&nx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function nx(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function ix(i,t,e,n){let s=i;do s.z===0&&(s.z=Ru(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sx(s)}function sx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ru(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function em(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&em(i,t,e,n,s,r,a,o)}function ax(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ox(i,t)&&(ao(i,t)&&ao(t,i)&&lx(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||qr(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function nm(i,t,e,n){let s=bl(Ze(i,t,e)),r=bl(Ze(i,t,n)),a=bl(Ze(e,n,i)),o=bl(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Ml(i,e,t)||r===0&&Ml(i,n,t)||a===0&&Ml(e,i,n)||o===0&&Ml(e,t,n))}function Ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bl(i){return i>0?1:i<0?-1:0}function ox(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function lx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function im(i,t){let e=Cu(i.i,i.x,i.y),n=Cu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function np(i,t,e,n){let s=Cu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pu=class{static triangulate(t,e,n=2){return Yg(t,e,n)}},Ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ip(t),sp(n,t);let a=t.length;e.forEach(ip);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,sp(n,e[l]);let o=Pu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ip(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var lo=class i extends Ne{constructor(t=new Xr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:hx,M,y=!1,R,w,x,S;if(g){M=g.getSpacedPoints(h),y=!0,f=!1;let K=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,K),w=new N,x=new N,S=new N}f||(m=0,d=0,p=0,v=0);let I=o.extractPoints(c),A=I.shape,U=I.holes;!Ws.isClockWise(A)&&(A=A.reverse());for(let K=0,gt=U.length;K<gt;K++){let pt=U[K];Ws.isClockWise(pt)&&(U[K]=pt.reverse())}function D(K){let pt=10000000000000001e-36,Ut=K[0];for(let vt=1;vt<=K.length;vt++){let se=vt%K.length,$t=K[se],xe=$t.x-Ut.x,Se=$t.y-Ut.y,Pe=xe*xe+Se*Se,H=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Ut.x),Math.abs(Ut.y)),rn=pt*H*H;if(Pe<=rn){K.splice(se,1),vt--;continue}Ut=$t}}D(A),U.forEach(D);let C=U.length,L=A;for(let K=0;K<C;K++){let gt=U[K];A=A.concat(gt)}function B(K,gt,pt){return gt||Qt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(gt,pt)}let k=A.length;function Z(K,gt,pt){let Ut,vt,se,$t=K.x-gt.x,xe=K.y-gt.y,Se=pt.x-K.x,Pe=pt.y-K.y,H=$t*$t+xe*xe,rn=$t*Pe-xe*Se;if(Math.abs(rn)>Number.EPSILON){let _e=Math.sqrt(H),Oe=Math.sqrt(Se*Se+Pe*Pe),yt=gt.x-xe/_e,Je=gt.y+$t/_e,jt=pt.x-Pe/Oe,oe=pt.y+Se/Oe,P=((jt-yt)*Pe-(oe-Je)*Se)/($t*Pe-xe*Se);Ut=yt+$t*P-K.x,vt=Je+xe*P-K.y;let T=Ut*Ut+vt*vt;if(T<=2)return new at(Ut,vt);se=Math.sqrt(T/2)}else{let _e=!1;$t>Number.EPSILON?Se>Number.EPSILON&&(_e=!0):$t<-Number.EPSILON?Se<-Number.EPSILON&&(_e=!0):Math.sign(xe)===Math.sign(Pe)&&(_e=!0),_e?(Ut=-xe,vt=$t,se=Math.sqrt(H)):(Ut=$t,vt=xe,se=Math.sqrt(H/2))}return new at(Ut/se,vt/se)}let X=[];for(let K=0,gt=L.length,pt=gt-1,Ut=K+1;K<gt;K++,pt++,Ut++)pt===gt&&(pt=0),Ut===gt&&(Ut=0),X[K]=Z(L[K],L[pt],L[Ut]);let tt=[],ut,dt=X.concat();for(let K=0,gt=C;K<gt;K++){let pt=U[K];ut=[];for(let Ut=0,vt=pt.length,se=vt-1,$t=Ut+1;Ut<vt;Ut++,se++,$t++)se===vt&&(se=0),$t===vt&&($t=0),ut[Ut]=Z(pt[Ut],pt[se],pt[$t]);tt.push(ut),dt=dt.concat(ut)}let Nt;if(m===0)Nt=Ws.triangulateShape(L,U);else{let K=[],gt=[];for(let pt=0;pt<m;pt++){let Ut=pt/m,vt=d*Math.cos(Ut*Math.PI/2),se=p*Math.sin(Ut*Math.PI/2)+v;for(let $t=0,xe=L.length;$t<xe;$t++){let Se=B(L[$t],X[$t],se);Jt(Se.x,Se.y,-vt),Ut===0&&K.push(Se)}for(let $t=0,xe=C;$t<xe;$t++){let Se=U[$t];ut=tt[$t];let Pe=[];for(let H=0,rn=Se.length;H<rn;H++){let _e=B(Se[H],ut[H],se);Jt(_e.x,_e.y,-vt),Ut===0&&Pe.push(_e)}Ut===0&&gt.push(Pe)}}Nt=Ws.triangulateShape(K,gt)}let Y=Nt.length,ft=p+v;for(let K=0;K<k;K++){let gt=f?B(A[K],dt[K],ft):A[K];y?(x.copy(R.normals[0]).multiplyScalar(gt.x),w.copy(R.binormals[0]).multiplyScalar(gt.y),S.copy(M[0]).add(x).add(w),Jt(S.x,S.y,S.z)):Jt(gt.x,gt.y,0)}for(let K=1;K<=h;K++)for(let gt=0;gt<k;gt++){let pt=f?B(A[gt],dt[gt],ft):A[gt];y?(x.copy(R.normals[K]).multiplyScalar(pt.x),w.copy(R.binormals[K]).multiplyScalar(pt.y),S.copy(M[K]).add(x).add(w),Jt(S.x,S.y,S.z)):Jt(pt.x,pt.y,u/h*K)}for(let K=m-1;K>=0;K--){let gt=K/m,pt=d*Math.cos(gt*Math.PI/2),Ut=p*Math.sin(gt*Math.PI/2)+v;for(let vt=0,se=L.length;vt<se;vt++){let $t=B(L[vt],X[vt],Ut);Jt($t.x,$t.y,u+pt)}for(let vt=0,se=U.length;vt<se;vt++){let $t=U[vt];ut=tt[vt];for(let xe=0,Se=$t.length;xe<Se;xe++){let Pe=B($t[xe],ut[xe],Ut);y?Jt(Pe.x,Pe.y+M[h-1].y,M[h-1].x+pt):Jt(Pe.x,Pe.y,u+pt)}}}Ct(),zt();function Ct(){let K=s.length/3;if(f){let gt=0,pt=k*gt;for(let Ut=0;Ut<Y;Ut++){let vt=Nt[Ut];Ee(vt[2]+pt,vt[1]+pt,vt[0]+pt)}gt=h+m*2,pt=k*gt;for(let Ut=0;Ut<Y;Ut++){let vt=Nt[Ut];Ee(vt[0]+pt,vt[1]+pt,vt[2]+pt)}}else{for(let gt=0;gt<Y;gt++){let pt=Nt[gt];Ee(pt[2],pt[1],pt[0])}for(let gt=0;gt<Y;gt++){let pt=Nt[gt];Ee(pt[0]+k*h,pt[1]+k*h,pt[2]+k*h)}}n.addGroup(K,s.length/3-K,0)}function zt(){let K=s.length/3,gt=0;_t(L,gt),gt+=L.length;for(let pt=0,Ut=U.length;pt<Ut;pt++){let vt=U[pt];_t(vt,gt),gt+=vt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,gt){let pt=K.length;for(;--pt>=0;){let Ut=pt,vt=pt-1;vt<0&&(vt=K.length-1);for(let se=0,$t=h+m*2;se<$t;se++){let xe=k*se,Se=k*(se+1),Pe=gt+Ut+xe,H=gt+vt+xe,rn=gt+vt+Se,_e=gt+Ut+Se;Wt(Pe,H,rn,_e)}}}function Jt(K,gt,pt){l.push(K),l.push(gt),l.push(pt)}function Ee(K,gt,pt){ce(K),ce(gt),ce(pt);let Ut=s.length/3,vt=b.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);ue(vt[0]),ue(vt[1]),ue(vt[2])}function Wt(K,gt,pt,Ut){ce(K),ce(gt),ce(Ut),ce(gt),ce(pt),ce(Ut);let vt=s.length/3,se=b.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ue(se[0]),ue(se[1]),ue(se[3]),ue(se[1]),ue(se[2]),ue(se[3])}function ce(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ue(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ux(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,t.options)}},hx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(f,1-p),new at(v,1-g)]:[new at(o,1-l),new at(h,1-u),new at(d,1-p),new at(m,1-g)]}};function ux(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qs=class i extends Ne{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,f=new at,d=new N,p=new N,v=new N,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=e;b++){let M=n+b*h*s,y=Math.sin(M),R=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*R,a.push(u.x,u.y,u.z),f.x=b/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*y,S=l[3*w+1],I=l[3*w+0]*R;c.push(x,S,I)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let y=M+b*t.length,R=y,w=y+t.length,x=y+t.length+1,S=y+1;r.push(R,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xs=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*f-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-b,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,y=b+c*(g+1),R=b+1+c*(g+1),w=b+1+c*g;d.push(M,y,w),d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Yr=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new N,p=new at;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,M=b,y=b+n+1,R=b+n+2,w=b+1;o.push(M,y,w),o.push(y,R,w)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ln=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],M=g/n,y=a+M*o,R=t*Math.cos(y),w=Math.sqrt(t*t-R*R),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let I=S/e,A=s+I*r;u.x=-w*Math.cos(A),u.y=R,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-M),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let M=h[g][b+1],y=h[g][b],R=h[g+1][b],w=h[g+1][b+1];(g!==0||a>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new N,d=new N,p=new N;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,b,y),l.push(b,M,y)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _s=class i extends Ne{constructor(t=new Ks(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new at,h=new N,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),g()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],R=a.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+S*R.x,l.y=I*y.y+S*R.y,l.z=I*y.z+S*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let R=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(R,w,S),p.push(w,x,S)}}function b(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rp(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var es={clone:ar,merge:Dn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$r=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kn=class extends yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var co=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,o=2*e-n;break;case Eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=t,l=2*n-e;break;case Eu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+b*a[c+R]+M*a[l+R]+y*a[u+R];return r}},Jl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Kl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jl=class extends vs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,b=u[g],M=u[g+1],y=t*f+p*2,R=h[y],w=h[y+1],x=gx(n,e,b,R,s);r[p]=sm(x,v,M,w,m)}return r}};function sm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function mx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function gx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=sm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sl(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case Su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sl(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sl(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function op(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ol;var ys=class extends ei{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=za;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var tc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ho=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ei{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=za;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rm=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var rc=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var bu=new Ae,lp=new N,cp=new N,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wl=new N,Tl=new Gn,Ii=new N,uo=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wl,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wl,Tl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new N,hp=new at,up=new at,On=class extends uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tr=class extends uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends ac{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pr=-90,Ir=1,bs=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new On(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new On(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new On(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new On(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new On(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=xx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xx(){this._document.hidden===!1&&this.reset()}var sf="\\[\\]\\.:\\/",_x=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",vx="[^"+sf.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",rf),Mx=/(WCOD+)?/.source.replace("WCOD",vx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),wx=new RegExp("^"+yx+Mx+bx+Sx+"$"),Tx=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],Lu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(n)||El.includes(e.objectIndex)||El.includes(s)||El.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Lu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $b=new Float32Array(1);var fp=new Ae,po=class{constructor(t,e,n=0,s=1/0){this.ray=new Hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(t,e=!0,n=[]){return Du(t,this,n,e),n.sort(dp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,n,e);return n.sort(dp),n}};function dp(i,t){return i.distance-t.distance}function Du(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Du(r[a],t,e,!0)}}var uf=class uf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uf.prototype.isMatrix2=!0;var Nu=uf;function af(i,t,e,n){let s=Ex(n);switch(e){case qu:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case So:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Sc:case Tc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ao:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(i){switch(i){case Xn:case Vu:return{byteLength:1,components:1};case Qr:case Gu:case nn:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case bi:case uc:case zn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Am(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,__=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,I_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,L_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,_v=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,Mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,zv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,Qv=`#define NORMAL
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
}`,ty=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ey=`#define PHONG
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
}`,ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ry=`#define TOON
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
}`,ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,oy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Nx,alphahash_pars_fragment:Ux,alphamap_fragment:Fx,alphamap_pars_fragment:Ox,alphatest_fragment:Bx,alphatest_pars_fragment:kx,aomap_fragment:zx,aomap_pars_fragment:Hx,batching_pars_vertex:Vx,batching_vertex:Gx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:jx,color_fragment:Qx,color_pars_fragment:t_,color_pars_vertex:e_,color_vertex:n_,common:i_,defaultnormal_vertex:s_,displacementmap_pars_vertex:r_,displacementmap_vertex:a_,emissivemap_fragment:o_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:h_,envmap_fragment:u_,envmap_common_pars_fragment:f_,envmap_pars_fragment:d_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:x_,fog_fragment:__,fog_pars_fragment:v_,gradientmap_pars_fragment:y_,lightmap_pars_fragment:M_,lights_lambert_fragment:b_,lights_lambert_pars_fragment:S_,lights_pars_begin:w_,lights_toon_fragment:E_,lights_toon_pars_fragment:A_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:P_,lights_physical_pars_fragment:I_,lights_fragment_begin:L_,lights_fragment_maps:D_,lights_fragment_end:N_,lightprobes_pars_fragment:U_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:k_,map_fragment:z_,map_pars_fragment:H_,map_particle_fragment:V_,map_particle_pars_fragment:G_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:X_,morphinstance_vertex:q_,morphcolor_vertex:Y_,morphnormal_vertex:Z_,morphtarget_pars_vertex:$_,morphtarget_vertex:J_,normal_fragment_begin:K_,normal_fragment_maps:j_,normal_pars_fragment:Q_,normal_pars_vertex:tv,normal_vertex:ev,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:av,opaque_fragment:ov,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:fv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:_v,skinbase_vertex:vv,skinning_pars_vertex:yv,skinning_vertex:Mv,skinnormal_vertex:bv,specularmap_fragment:Sv,specularmap_pars_fragment:wv,tonemapping_fragment:Tv,tonemapping_pars_fragment:Ev,transmission_fragment:Av,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Pv,uv_vertex:Iv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Nv,backgroundCube_vert:Uv,backgroundCube_frag:Fv,cube_vert:Ov,cube_frag:Bv,depth_vert:kv,depth_frag:zv,distance_vert:Hv,distance_frag:Vv,equirect_vert:Gv,equirect_frag:Wv,linedashed_vert:Xv,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:Zv,meshlambert_vert:$v,meshlambert_frag:Jv,meshmatcap_vert:Kv,meshmatcap_frag:jv,meshnormal_vert:Qv,meshnormal_frag:ty,meshphong_vert:ey,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:ay,points_vert:oy,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},or=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ji});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Sn),new bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new bs(1,10,null),this._boxMesh=new ne(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qi||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(i,t,e){return new or(i,{minFilter:Mi,generateMipmaps:t,type:nn,colorSpace:Ha,depthBuffer:e})}function na(i,t,e){return new je({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:wn,blending:ji,depthTest:!1,depthWrite:!1})}function am(i){return na(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function om(i){return na(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dy=256,lm=256,py=512,pf=class{constructor(t){this._cubeMapGenerator=new Jc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),dy),o=Math.min(2*a,lm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kc(a,!1,!1),n.texture.minFilter=Sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=my());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Io(s),lm),py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function my(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Lt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Dn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Dn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new St(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Dn([Lt.points,Lt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Dn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Dn([Lt.common,Lt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Dn([Lt.sprite,Lt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Dn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Dn([Lt.lights,Lt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Zc={r:0,b:0,g:0},gy=new Ae,Rm=new le;Rm.set(-1,0,0,0,1,0,0,0,1);function xy(i,t,e,n,s,r){let a=new St(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Qi||x===Ss||x===Mo||x===bo)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new pf(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(R){let w=!1,x=v(R);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new ne(new ms(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:ar(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rm),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ie,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new xs(2,2),new je({name:"BackgroundMaterial",uniforms:ar(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function M(R,w){R.getRGB(Zc,nf(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:g,addToRenderList:b,dispose:y}}function _y(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,O,D,C,L){let B=!1,k=u(U,C,D,O);r!==k&&(r=k,c(r.object)),B=d(U,C,D,L),B&&p(U,C,D,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(U,O,D,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,D,C){let L=C.wireframe===!0,B=n[O.id];B===void 0&&(B={},n[O.id]=B);let k=U.isInstancedMesh===!0?U.id:0,Z=B[k];Z===void 0&&(Z={},B[k]=Z);let X=Z[D.id];X===void 0&&(X={},Z[D.id]=X);let tt=X[L];return tt===void 0&&(tt=f(l()),X[L]=tt),tt}function f(U){let O=[],D=[],C=[];for(let L=0;L<e;L++)O[L]=0,D[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:C,object:U,attributes:{},index:null}}function d(U,O,D,C){let L=r.attributes,B=O.attributes,k=0,Z=D.getAttributes();for(let X in Z)if(Z[X].location>=0){let ut=L[X],dt=B[X];if(dt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor)),ut===void 0||ut.attribute!==dt||dt&&ut.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(U,O,D,C){let L={},B=O.attributes,k=0,Z=D.getAttributes();for(let X in Z)if(Z[X].location>=0){let ut=B[X];ut===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ut=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ut=U.instanceColor));let dt={};dt.attribute=ut,ut&&ut.data&&(dt.data=ut.data),L[X]=dt,k++}r.attributes=L,r.attributesNum=k,r.index=C}function v(){let U=r.newAttributes;for(let O=0,D=U.length;O<D;O++)U[O]=0}function m(U){g(U,0)}function g(U,O){let D=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;D[U]=1,C[U]===0&&(i.enableVertexAttribArray(U),C[U]=1),L[U]!==O&&(i.vertexAttribDivisor(U,O),L[U]=O)}function b(){let U=r.newAttributes,O=r.enabledAttributes;for(let D=0,C=O.length;D<C;D++)O[D]!==U[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function M(U,O,D,C,L,B,k){k===!0?i.vertexAttribIPointer(U,O,D,L,B):i.vertexAttribPointer(U,O,D,C,L,B)}function y(U,O,D,C){v();let L=C.attributes,B=D.getAttributes(),k=O.defaultAttributeValues;for(let Z in B){let X=B[Z];if(X.location>=0){let tt=L[Z];if(tt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let ut=tt.normalized,dt=tt.itemSize,Nt=t.get(tt);if(Nt===void 0)continue;let Y=Nt.buffer,ft=Nt.type,Ct=Nt.bytesPerElement,zt=ft===i.INT||ft===i.UNSIGNED_INT||tt.gpuType===uc;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Jt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ee=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)m(X.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Wt=0;Wt<X.locationSize;Wt++)M(X.location+Wt,dt/X.locationSize,ft,ut,Jt*Ct,(Ee+dt/X.locationSize*Wt)*Ct,zt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t,tt.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<X.locationSize;_t++)M(X.location+_t,dt/X.locationSize,ft,ut,dt*Ct,dt/X.locationSize*_t*Ct,zt)}}else if(k!==void 0){let ut=k[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}b()}function R(){I();for(let U in n){let O=n[U];for(let D in O){let C=O[D];for(let L in C){let B=C[L];for(let k in B)h(B[k].object),delete B[k];delete C[L]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let D in O){let C=O[D];for(let L in C){let B=C[L];for(let k in B)h(B[k].object),delete B[k];delete C[L]}}delete n[U.id]}function x(U){for(let O in n){let D=n[O];for(let C in D){let L=D[C];if(L[U.id]===void 0)continue;let B=L[U.id];for(let k in B)h(B[k].object),delete B[k];delete L[U.id]}}}function S(U){for(let O in n){let D=n[O],C=U.isInstancedMesh===!0?U.id:0,L=D[C];if(L!==void 0){for(let B in L){let k=L[B];for(let Z in k)h(k[Z].object),delete k[Z];delete L[B]}delete D[C],Object.keys(D).length===0&&delete n[O]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function vy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ni&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==zn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:w}}function My(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,M=b*4,y=g.clippingState||null;l.value=y,y=h(p,f,M,d);for(let R=0;R!==M;++R)y[R]=e[R];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var cm=256,by=3,Sy=20,Cm=256,Pm=16,wy=3,Ty=new N,Ey=new St,ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ty}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ey));let m=new bs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cm,Io(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Ss?this._setSize(t.image.length===0?cm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kc(t,!1,!1),n=Math.log2(t)-by;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ay(),this._integrationMaterial=Ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ay(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ry(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cy(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Py(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Mo||d===bo)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new or(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Mo||d===bo,v=d===Qi||d===Ss;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ea(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new ea(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Mo?f.mapping=Qi:d===bo&&(f.mapping=Ss),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Iy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,M=m.count>=65535?Ys:qs,y=new M(Math.ceil(b/3)*6,1),R=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,I=0;S<b;S+=3){let A=x[S+0],U=x[S+1],O=x[S+2];R[I++]=A,R[I++]=U,R[I++]=U,R[I++]=O,R[I++]=O,R[I++]=A}}else{g=m.version;for(let x=0,S=0;x<b;x+=3){let I=x+0,A=x+1,U=x+2;R[S++]=I,R[S++]=A,R[S++]=A,R[S++]=U,R[S++]=U,R[S++]=I}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Dy(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*u),x=new Wa(w,y,R,u);x.type=zn,x.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let U=m[A],O=g[A],D=b[A],C=y*R*4*A;for(let L=0;L<U.count;L++){let B=L*S;d===!0&&(s.fromBufferAttribute(U,L),w[C+B+0]=s.x,w[C+B+1]=s.y,w[C+B+2]=s.z,w[C+B+3]=0),p===!0&&(s.fromBufferAttribute(O,L),w[C+B+4]=s.x,w[C+B+5]=s.y,w[C+B+6]=s.z,w[C+B+7]=0),v===!0&&(s.fromBufferAttribute(D,L),w[C+B+8]=s.x,w[C+B+9]=s.y,w[C+B+10]=s.z,w[C+B+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new at(y,R)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fy(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Oy={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[xo]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[yo]:"NEUTRAL_TONE_MAPPING",[_o]:"CUSTOM_TONE_MAPPING"};function By(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ne(h,u),d=new tr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,b=null,M=[],y=!1,R=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(w,x)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new tn(x,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(x,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ji(x,S),r===!0&&(c.format=ki,c.type=sr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<M.length;A++){let U=M[A];U.setSize&&U.setSize(x,S),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Bi&&M.length===0)return!1;if(b=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Bi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let I=a,A=o;for(let U=0;U<M.length;U++){let O=M[U];O.enabled!==!1&&(O.render(w,A,I,S),O.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,u.defines={},ye.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let U=Oy[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(b),w.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Im=new Bn,Lm=new Ji(1,1),Dm=new $a(1),Nm=new Wa,Um=new zl,Fm=new Za,hm=[],um=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hm[s];if(r===void 0&&(r=new Float32Array(s),hm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=um[t];e===void 0&&(e=new Int32Array(t),um[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function Gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;pm.set(n),i.uniformMatrix2fv(this.addr,!1,pm),dn(e,n)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;dm.set(n),i.uniformMatrix3fv(this.addr,!1,dm),dn(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;fm.set(n),i.uniformMatrix4fv(this.addr,!1,fm),dn(e,n)}}function qy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function th(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function tM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(Lm):r=Im,e.setTexture2D(t||r,s)}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Um,s)}function nM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(Dm):r=Fm,e.setTextureCube(t||r,s)}function iM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nm,s)}function sM(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return $y;case 5125:return Jy;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(i,t){i.uniform1fv(this.addr,t)}function aM(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function oM(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function lM(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function cM(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hM(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uM(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fM(i,t){i.uniform1iv(this.addr,t)}function dM(i,t){i.uniform2iv(this.addr,t)}function pM(i,t){i.uniform3iv(this.addr,t)}function mM(i,t){i.uniform4iv(this.addr,t)}function gM(i,t){i.uniform1uiv(this.addr,t)}function xM(i,t){i.uniform2uiv(this.addr,t)}function _M(i,t){i.uniform3uiv(this.addr,t)}function vM(i,t){i.uniform4uiv(this.addr,t)}function yM(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=th(Lm):a=Im;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function MM(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Um,r[a])}function bM(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=th(Dm):a=Fm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function SM(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nm,r[a])}function wM(i){switch(i){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return fM;case 35667:case 35671:return dM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return _M;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return SM}}var mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sM(e.type)}},gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wM(e.type)}},xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ff=/(\w+)(\])?(\[|\.)?/g;function mm(i,t){i.seq.push(t),i.map[t.id]=t}function TM(i,t,e){let n=i.name,s=n.length;for(ff.lastIndex=0;;){let r=ff.exec(n),a=ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mm(e,c===void 0?new mf(o,i,t):new gf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new xf(o),mm(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);TM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var EM=37297,AM=0;function RM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xm=new le;function CM(i){ye._getMatrix(xm,ye.workingColorSpace,i);let t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _m(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+RM(i.getShaderSource(t),o)}else return r}function PM(i,t){let e=CM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IM={[mo]:"Linear",[go]:"Reinhard",[xo]:"Cineon",[ir]:"ACESFilmic",[vo]:"AgX",[yo]:"Neutral",[_o]:"Custom"};function LM(i,t){let e=IM[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new N;function DM(){ye.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function UM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function FM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Do(i){return i!==""}function vm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ym(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(i){return i.replace(OM,BM)}function BM(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _f(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(i){return i.replace(kM,zM)}function zM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bm(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var HM={[er]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function VM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GM={[Ss]:"ENVMAP_MODE_REFRACTION"};function WM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Up]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function qM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=VM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WM(e),u=qM(e),f=NM(e),d=UM(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Do).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(v=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?me.tonemapping_pars_fragment:"",e.toneMapping!==Bi?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),DM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=_f(a),a=vm(a,e),a=ym(a,e),o=_f(o),o=vm(o,e),o=ym(o,e),a=Mm(a),o=Mm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,M=g+m+o,y=gm(s,s.VERTEX_SHADER,b),R=gm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(R)||"",C=U.trim(),L=O.trim(),B=D.trim(),k=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,R);else{let X=_m(s,y,"vertex"),tt=_m(s,R,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+X+`
`+tt)}else C!==""?ee("WebGLProgram: Program Info Log:",C):(L===""||B==="")&&(Z=!1);Z&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:L,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(y),s.deleteShader(R),x=new ta(s,p),S=FM(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,EM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=R,this}var ZM=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yf(t),e.set(t,n)),n}},yf=class{constructor(t){this.id=ZM++,this.code=t,this.usedTimes=0}};function $M(i){return i===ws||i===Ao||i===Ro}function JM(i,t,e,n,s,r){let a=new kr,o=new vf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,A,U,O){let D=A.fog,C=U.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||L,B),Z=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ut=tt!==void 0?tt.length:0,dt=0;C.morphAttributes.position!==void 0&&(dt=1),C.morphAttributes.normal!==void 0&&(dt=2),C.morphAttributes.color!==void 0&&(dt=3);let Nt,Y,ft,Ct;if(Z){let It=Hi[Z];Nt=It.vertexShader,Y=It.fragmentShader}else{Nt=x.vertexShader,Y=x.fragmentShader;let It=o.getVertexShaderStage(x),pe=o.getFragmentShaderStage(x);o.update(x,It,pe),ft=It.id,Ct=pe.id}let zt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,Wt=!!x.map,ce=!!x.matcap,ue=!!k,K=ue&&k.isPMREMTexture===!0,gt=!!x.aoMap,pt=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,se=!!x.displacementMap,$t=!!x.emissiveMap,xe=!!x.metalnessMap,Se=!!x.roughnessMap,Pe=x.anisotropy>0,H=x.clearcoat>0,rn=x.diffuseRoughness>0,_e=x.dispersion>0,Oe=x.retroreflectivity>0,yt=x.iridescence>0,Je=x.sheen>0,jt=x.transmission>0,oe=Pe&&!!x.anisotropyMap,P=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,G=H&&!!x.clearcoatRoughnessMap,lt=rn&&!!x.diffuseRoughnessMap,st=yt&&!!x.iridescenceMap,Mt=yt&&!!x.iridescenceThicknessMap,wt=Je&&!!x.sheenColorMap,et=Je&&!!x.sheenRoughnessMap,nt=!!x.specularMap,bt=!!x.specularColorMap,Ht=!!x.specularIntensityMap,F=jt&&!!x.transmissionMap,j=jt&&!!x.thicknessMap,ct=!!x.gradientMap,xt=!!x.alphaMap,Rt=x.alphaTest>0,Pt=!!x.alphaHash,ie=!!x.extensions,ht=Bi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let fe=K?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Nt,fragmentShader:Y,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:ce,envMap:ue,envMapMode:ue&&k.mapping,envMapPMREM:K,envMapMaxLod:K?fe.length-1:null,envMapSize:K?fe[0].width:null,aoMap:gt,lightMap:pt,bumpMap:Ut,normalMap:vt,displacementMap:se,emissiveMap:$t,normalMapObjectSpace:vt&&x.normalMapType===kp,normalMapTangentSpace:vt&&x.normalMapType===Co,packedNormalMap:vt&&x.normalMapType===Co&&$M(x.normalMap.format),metalnessMap:xe,roughnessMap:Se,anisotropy:Pe,anisotropyMap:oe,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:rn,diffuseRoughnessMap:lt,dispersion:_e,retroreflection:Oe,iridescence:yt,iridescenceMap:st,iridescenceThicknessMap:Mt,sheen:Je,sheenColorMap:wt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:bt,specularIntensityMap:Ht,transmission:jt,transmissionMap:F,thicknessMap:j,gradientMap:ct,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Rt,alphaHash:Pt,combine:x.combine,mapUv:Wt&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:pt&&d(x.lightMap.channel),bumpMapUv:Ut&&d(x.bumpMap.channel),normalMapUv:vt&&d(x.normalMap.channel),displacementMapUv:se&&d(x.displacementMap.channel),emissiveMapUv:$t&&d(x.emissiveMap.channel),metalnessMapUv:xe&&d(x.metalnessMap.channel),roughnessMapUv:Se&&d(x.roughnessMap.channel),anisotropyMapUv:oe&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:bt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ht&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:xt&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(vt||Pe),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(Wt||xt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=f[x.type],I;if(S){let A=Hi[S];I=es.clone(A.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new YM(i,S,x,s),c.push(I),h.set(S,I)),I}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:w}}function KM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=m,b.group=g),t++,b}function l(f,d,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);let M=o(f,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,v,m,g){let b=o(f,d,p,v,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||jM),n.length>1&&n.sort(d||Sm),s.length>1&&s.sort(d||Sm)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function QM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wm,i.set(n,[a])):s>=r.length?(a=new wm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new St};break;case"SpotLight":e={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function e1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n1=0;function i1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s1(i){let t=new t1,e=e1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ae,a=new Ae;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,b=0,M=0,y=0,R=0,w=0,x=0,S=0,I=0;c.sort(i1);for(let U=0,O=c.length;U<O;U++){let D=c[U],C=D.color,L=D.intensity,B=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=C.r*L,u+=C.g*L,f+=C.b*L;else if(D.isSunLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=k;let ut=X.getViewportCount();for(let dt=0;dt<ut;dt++)n.sunShadowMatrix[v+dt]=X.getMatrix(dt),n.sunShadowCascade[v+dt]=X._cascadeData[dt];v+=ut,p++}n.sun[d]=Z,d++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(C).multiplyScalar(L),Z.distance=B,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[b]=Z;let X=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,X.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[b]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[b]=tt,n.spotShadowMap[b]=k,x++}b++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(C).multiplyScalar(L),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=Z,M++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(L),Z.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[y]=Z,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=b,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=S,n.version=n1++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let y=c[b];if(y.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(y.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Tm(i){let t=new s1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tm(i),t.set(s,[o])):r>=a.length?(o=new Tm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],c1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Em=new Ae,Lo=new N,df=new N;function h1(i,t,e){let n=new ps,s=new at,r=new at,a=new Ue,o=new Yl,l=new Zl,c={},h=e.maxTextureSize,u={[Oi]:wn,[wn]:Oi,[cn]:cn},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ne(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===gp&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=w.length;C<L;C++){let B=w[C],k=B.shadow;if(k===void 0){ee("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Kr){if(B.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new tn(s.x,s.y,{format:ws,type:nn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Ji(s.x,s.y,zn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else B.isPointLight?(k.map=new or(s.x),k.map.depthTexture=new $a(s.x,bi)):(k.map=new tn(s.x,s.y),k.map.depthTexture=new Ji(s.x,s.y,bi)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Di,this.type===er?(k.map.depthTexture.compareFunction=X?$u:Zu,k.map.depthTexture.minFilter=Sn,k.map.depthTexture.magFilter=Sn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,S);let ut=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let dt=0;dt<tt;dt++){let Nt=k.getCamera(dt);if(B.isPointLight){let Y=k.camera,ft=k.matrix,Ct=B.distance||Y.far;Ct!==Y.far&&(Y.far=Ct,Y.updateProjectionMatrix()),Lo.setFromMatrixPosition(B.matrixWorld),Y.position.copy(Lo),df.copy(Y.position),df.add(l1[dt]),Y.up.copy(c1[dt]),Y.lookAt(df),Y.updateMatrixWorld(),ft.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Em.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Em,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(dt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=k.getFrustum(dt),y(x,S,Nt,B,ut,this.type)}k.isPointLightShadow!==!0&&this.type===Kr&&b(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,U)};function b(w,x){let S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:ws,type:nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function M(w,x,S,I){let A=null,U=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)A=U;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,D=x.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let L=C[D];L===void 0&&(L=A.clone(),C[D]=L,x.addEventListener("dispose",R)),A=L}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Kr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function y(w,x,S,I,A,U){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Kr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),L=w.material;if(Array.isArray(L)){let B=C.groups;for(let k=0,Z=B.length;k<Z;k++){let X=B[k],tt=L[X.materialIndex];if(tt&&tt.visible){let ut=M(w,tt,I,U);w.onBeforeShadow(i,w,x,S,C,ut,X),i.renderBufferDirect(S,null,C,ut,w,X),w.onAfterShadow(i,w,x,S,C,ut,X)}}}else if(L.visible){let B=M(w,L,I,U);w.onBeforeShadow(i,w,x,S,C,B,null),i.renderBufferDirect(S,null,C,B,w,null),w.onAfterShadow(i,w,x,S,C,B,null)}}let D=w.children;for(let C=0,L=D.length;C<L;C++)y(D[C],x,S,I,A,U)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let I=c[S],A=w.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function u1(i,t){function e(){let F=!1,j=new Ue,ct=null,xt=new Ue(0,0,0,0);return{setMask:function(Rt){ct!==Rt&&!F&&(i.colorMask(Rt,Rt,Rt,Rt),ct=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,Pt,ie,ht,fe){fe===!0&&(Rt*=ht,Pt*=ht,ie*=ht),j.set(Rt,Pt,ie,ht),xt.equals(j)===!1&&(i.clearColor(Rt,Pt,ie,ht),xt.copy(j))},reset:function(){F=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let F=!1,j=!1,ct=null,xt=null,Rt=null;return{setReversed:function(Pt){if(j!==Pt){let ie=t.get("EXT_clip_control");Pt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),j=Pt;let ht=Rt;Rt=null,this.setClear(ht)}},getReversed:function(){return j},setTest:function(Pt){Pt?_t(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!F&&(i.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(j&&(Pt=Jp[Pt]),xt!==Pt){switch(Pt){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){Rt!==Pt&&(Rt=Pt,j&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){F=!1,ct=null,xt=null,Rt=null,j=!1}}}function s(){let F=!1,j=null,ct=null,xt=null,Rt=null,Pt=null,ie=null,ht=null,fe=null;return{setTest:function(Zt){F||(Zt?_t(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Zt){j!==Zt&&!F&&(i.stencilMask(Zt),j=Zt)},setFunc:function(Zt,It,pe){(ct!==Zt||xt!==It||Rt!==pe)&&(i.stencilFunc(Zt,It,pe),ct=Zt,xt=It,Rt=pe)},setOp:function(Zt,It,pe){(Pt!==Zt||ie!==It||ht!==pe)&&(i.stencilOp(Zt,It,pe),Pt=Zt,ie=It,ht=pe)},setLocked:function(Zt){F=Zt},setClear:function(Zt){fe!==Zt&&(i.clearStencil(Zt),fe=Zt)},reset:function(){F=!1,j=null,ct=null,xt=null,Rt=null,Pt=null,ie=null,ht=null,fe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,M=null,y=null,R=null,w=null,x=null,S=new St(0,0,0),I=0,A=!1,U=null,O=null,D=null,C=null,L=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Z>=2);let tt=null,ut={},dt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Y=new Ue().fromArray(dt),ft=new Ue().fromArray(Nt);function Ct(F,j,ct,xt){let Rt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(F,Pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ct;ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(j+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Pt}let zt={};zt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Dr),vt(!1),se(Uu),_t(i.CULL_FACE),pt(ji);function _t(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Jt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ee(F,j){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[F]===j?!1:(i.bindFramebuffer(F,j),f[F]=j,!0)}function Wt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function ce(F,j){let ct=p,xt=!1;if(F){ct=d.get(j),ct===void 0&&(ct=[],d.set(j,ct));let Rt=F.textures;if(ct.length!==Rt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ie=Rt.length;Pt<ie;Pt++)ct[Pt]=i.COLOR_ATTACHMENT0+Pt;ct.length=Rt.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function ue(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let K={[nr]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[vp]:i.FUNC_REVERSE_SUBTRACT};K[yp]=i.MIN,K[Mp]=i.MAX;let gt={[bp]:i.ZERO,[Sp]:i.ONE,[wp]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[Rp]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[ku]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Ap]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(F,j,ct,xt,Rt,Pt,ie,ht,fe,Zt){if(F===ji){m===!0&&(Jt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),F!==xp){if(F!==g||Zt!==A){if((b!==nr||R!==nr)&&(i.blendEquation(i.FUNC_ADD),b=nr,R=nr),Zt)switch(F){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}M=null,y=null,w=null,x=null,S.set(0,0,0),I=0,g=F,A=Zt}return}Rt=Rt||j,Pt=Pt||ct,ie=ie||xt,(j!==b||Rt!==R)&&(i.blendEquationSeparate(K[j],K[Rt]),b=j,R=Rt),(ct!==M||xt!==y||Pt!==w||ie!==x)&&(i.blendFuncSeparate(gt[ct],gt[xt],gt[Pt],gt[ie]),M=ct,y=xt,w=Pt,x=ie),(ht.equals(S)===!1||fe!==I)&&(i.blendColor(ht.r,ht.g,ht.b,fe),S.copy(ht),I=fe),g=F,A=!1}function Ut(F,j){F.side===cn?Jt(i.CULL_FACE):_t(i.CULL_FACE);let ct=F.side===wn;j&&(ct=!ct),vt(ct),F.blending===jr&&F.transparent===!1?pt(ji):pt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let xt=F.stencilWrite;o.setTest(xt),xt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function se(F){F!==pp?(_t(i.CULL_FACE),F!==O&&(F===Uu?i.cullFace(i.BACK):F===mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),O=F}function $t(F){F!==D&&(k&&i.lineWidth(F),D=F)}function xe(F,j,ct){F?(_t(i.POLYGON_OFFSET_FILL),(C!==j||L!==ct)&&(C=j,L=ct,a.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Jt(i.POLYGON_OFFSET_FILL)}function Se(F){F?_t(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function Pe(F){F===void 0&&(F=i.TEXTURE0+B-1),tt!==F&&(i.activeTexture(F),tt=F)}function H(F,j,ct){ct===void 0&&(tt===null?ct=i.TEXTURE0+B-1:ct=tt);let xt=ut[ct];xt===void 0&&(xt={type:void 0,texture:void 0},ut[ct]=xt),(xt.type!==F||xt.texture!==j)&&(tt!==ct&&(i.activeTexture(ct),tt=ct),i.bindTexture(F,j||zt[F]),xt.type=F,xt.texture=j)}function rn(){let F=ut[tt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function yt(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Je(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function G(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function lt(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function st(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function Mt(F,j){u[F]!==j&&(i.pixelStorei(F,j),u[F]=j)}function wt(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function et(F){ft.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function nt(F,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let xt=ct.get(F);xt===void 0&&(xt=i.getUniformBlockIndex(j,F.name),i.uniformBlockBinding(j,xt,xt),ct.set(F,xt))}function bt(F,j,ct){let Rt=c.get(j).get(F);l[Rt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ct),l[Rt]=ct)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,ut={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,M=null,y=null,R=null,w=null,x=null,S=new St(0,0,0),I=0,A=!1,U=null,O=null,D=null,C=null,L=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Jt,bindFramebuffer:Ee,getBoundFramebuffer:Wt,drawBuffers:ce,useProgram:ue,setBlending:pt,setMaterial:Ut,setFlipSided:vt,setCullFace:se,setLineWidth:$t,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Pe,bindTexture:H,unbindTexture:rn,compressedTexImage2D:_e,compressedTexImage3D:Oe,texImage2D:G,texImage3D:lt,pixelStorei:Mt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:bt,texStorage2D:P,texStorage3D:T,texSubImage2D:yt,texSubImage3D:Je,compressedTexSubImage2D:jt,compressedTexSubImage3D:oe,scissor:wt,viewport:et,reset:Ht}}function f1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Ga("canvas")}function b(P,T,G){let lt=1,st=oe(P);if((st.width>G||st.height>G)&&(lt=G/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Mt=Math.floor(lt*st.width),wt=Math.floor(lt*st.height);f===void 0&&(f=g(Mt,wt));let et=T?g(Mt,wt):f;return et.width=Mt,et.height=wt,et.getContext("2d").drawImage(P,0,0,Mt,wt),ee("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Mt+"x"+wt+")."),et}else return"data"in P&&ee("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function M(P){return P.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,T,G,lt,st,Mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8),G===i.UNSIGNED_SHORT&&wt&&(et=wt.R16_EXT),G===i.SHORT&&wt&&(et=wt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),T===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8),G===i.UNSIGNED_SHORT&&wt&&(et=wt.RG16_EXT),G===i.SHORT&&wt&&(et=wt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RG8UI),G===i.UNSIGNED_SHORT&&(et=i.RG16UI),G===i.UNSIGNED_INT&&(et=i.RG32UI),G===i.BYTE&&(et=i.RG8I),G===i.SHORT&&(et=i.RG16I),G===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGB8UI),G===i.UNSIGNED_SHORT&&(et=i.RGB16UI),G===i.UNSIGNED_INT&&(et=i.RGB32UI),G===i.BYTE&&(et=i.RGB8I),G===i.SHORT&&(et=i.RGB16I),G===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),G===i.UNSIGNED_INT&&(et=i.RGBA32UI),G===i.BYTE&&(et=i.RGBA8I),G===i.SHORT&&(et=i.RGBA16I),G===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&wt&&(et=wt.RGB16_EXT),G===i.SHORT&&wt&&(et=wt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let nt=Mt?Va:ye.getTransfer(st);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=nt===Ie?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&wt&&(et=wt.RGBA16_EXT),G===i.SHORT&&wt&&(et=wt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(P,T){let G;return P?T===null||T===bi||T===sr?G=i.DEPTH24_STENCIL8:T===zn?G=i.DEPTH32F_STENCIL8:T===Qr&&(G=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===sr?G=i.DEPTH_COMPONENT24:T===zn?G=i.DEPTH_COMPONENT32F:T===Qr&&(G=i.DEPTH_COMPONENT16),G}function S(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==Sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),v.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function U(P){D(P.target)}function O(P){C(P.target)}function D(P){P.removeEventListener("dispose",U),A(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",O),A(P),Z(P)}function L(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):D(T))}p.clear(),u.clear()}function B(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,lt=d.get(G);if(lt){let st=lt[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(P),Object.keys(lt).length===0&&d.delete(G)}n.remove(P)}function k(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let G=P.source,lt=d.get(G);delete lt[T.__cacheKey],a.memory.textures--}function Z(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&D(G),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let Mt=0;Mt<T.__webglFramebuffer[st].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[st][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=P.textures;for(let st=0,Mt=lt.length;st<Mt;st++){let wt=n.get(lt[st]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(lt[st])}n.remove(P)}let X=0;function tt(){X=0}function ut(){return X}function dt(P){X=P}function Nt(){let P=X;return P>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ft(P,T){let G=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let lt=P.image;if(lt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function Ct(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pt(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function zt(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pt(G,P,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function _t(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Ut(G,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Jt={[Nr]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},Ee={[$e]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Op]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Wt={[Hp]:i.NEVER,[Ju]:i.ALWAYS,[Vp]:i.LESS,[Zu]:i.LEQUAL,[Gp]:i.EQUAL,[$u]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function ce(P,T){let G=T.magFilter,lt=T.minFilter;if(T.type===zn&&T.format!==Di&&T.format!==ki&&t.has("OES_texture_float_linear")===!1&&((G!==$e||lt!==$e&&lt!==hc)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=$e,lt=lt!==$e&&lt!==Sn&&T.mipmaps.length>0?hc:$e),i.texParameteri(P,i.TEXTURE_WRAP_S,Jt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Jt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Jt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ee[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ee[lt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Hu&&T.minFilter!==Mi||T.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U),I(T));let lt=T.source,st=d.get(lt);st===void 0&&(st={},d.set(lt,st));let Mt=Y(T);if(Mt!==P.__cacheKey){st[Mt]===void 0&&(st[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[Mt].usedTimes++;let wt=st[P.__cacheKey];wt!==void 0&&(st[P.__cacheKey].usedTimes--,wt.usedTimes===0&&k(T)),P.__cacheKey=Mt,P.__webglTexture=st[Mt].texture}return G}function K(P,T,G){return Math.floor(Math.floor(P/G)/T)}function gt(P,T,G,lt){let Mt=P.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,lt,T.data);else{Mt.sort((Ht,F)=>Ht.start-F.start);let wt=0;for(let Ht=1;Ht<Mt.length;Ht++){let F=Mt[wt],j=Mt[Ht],ct=F.start+F.count,xt=K(j.start,T.width,4),Rt=K(F.start,T.width,4);j.start<=ct+1&&xt===Rt&&K(j.start+j.count-1,T.width,4)===xt?F.count=Math.max(F.count,j.start+j.count-F.start):(++wt,Mt[wt]=j)}Mt.length=wt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ht=0,F=Mt.length;Ht<F;Ht++){let j=Mt[Ht],ct=Math.floor(j.start/4),xt=Math.ceil(j.count/4),Rt=ct%T.width,Pt=Math.floor(ct/T.width),ie=xt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Pt,ie,ht,G,lt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function pt(P,T,G){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);let st=ue(P,T),Mt=T.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+G);let wt=n.get(Mt);if(Mt.version!==wt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=ye.getPrimaries(ye.workingColorSpace),fe=T.colorSpace===ts?null:ye.getPrimaries(T.colorSpace),Zt=T.colorSpace===ts||ht===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=b(T.image,!1,s.maxTextureSize);nt=jt(T,nt);let bt=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),F=w(T.internalFormat,bt,Ht,T.normalized,T.colorSpace,T.isVideoTexture);ce(lt,T);let j,ct=T.mipmaps,xt=T.isVideoTexture!==!0,Rt=wt.__version===void 0||st===!0,Pt=Mt.dataReady,ie=S(T,nt);if(T.isDepthTexture)F=x(T.format===ki,T.type),Rt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,F,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,bt,Ht,null));else if(T.isDataTexture)if(ct.length>0){xt&&Rt&&e.texStorage2D(i.TEXTURE_2D,ie,F,ct[0].width,ct[0].height);for(let ht=0,fe=ct.length;ht<fe;ht++)j=ct[ht],xt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,bt,Ht,j.data):e.texImage2D(i.TEXTURE_2D,ht,F,j.width,j.height,0,bt,Ht,j.data);T.generateMipmaps=!1}else xt?(Rt&&e.texStorage2D(i.TEXTURE_2D,ie,F,nt.width,nt.height),Pt&&gt(T,nt,bt,Ht)):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,bt,Ht,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,F,ct[0].width,ct[0].height,nt.depth);for(let ht=0,fe=ct.length;ht<fe;ht++)if(j=ct[ht],T.format!==ni)if(bt!==null)if(xt){if(Pt)if(T.layerUpdates.size>0){let Zt=af(j.width,j.height,T.format,T.type);for(let It of T.layerUpdates){let pe=j.data.subarray(It*Zt/j.data.BYTES_PER_ELEMENT,(It+1)*Zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,It,j.width,j.height,1,bt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,nt.depth,bt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,F,j.width,j.height,nt.depth,0,j.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,nt.depth,bt,Ht,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,F,j.width,j.height,nt.depth,0,bt,Ht,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&Rt&&e.texStorage2D(i.TEXTURE_2D,ie,F,ct[0].width,ct[0].height);for(let ht=0,fe=ct.length;ht<fe;ht++)j=ct[ht],T.format!==ni?bt!==null?xt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,bt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,F,j.width,j.height,0,j.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,bt,Ht,j.data):e.texImage2D(i.TEXTURE_2D,ht,F,j.width,j.height,0,bt,Ht,j.data)}else if(T.isDataArrayTexture)if(xt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,F,nt.width,nt.height,nt.depth),Pt)if(T.layerUpdates.size>0){let ht=af(nt.width,nt.height,T.format,T.type);for(let fe of T.layerUpdates){let Zt=nt.data.subarray(fe*ht/nt.data.BYTES_PER_ELEMENT,(fe+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,nt.width,nt.height,1,bt,Ht,Zt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,Ht,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,nt.width,nt.height,nt.depth,0,bt,Ht,nt.data);else if(T.isData3DTexture)xt?(Rt&&e.texStorage3D(i.TEXTURE_3D,ie,F,nt.width,nt.height,nt.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,Ht,nt.data)):e.texImage3D(i.TEXTURE_3D,0,F,nt.width,nt.height,nt.depth,0,bt,Ht,nt.data);else if(T.isFramebufferTexture){if(Rt)if(xt)e.texStorage2D(i.TEXTURE_2D,ie,F,nt.width,nt.height);else{let ht=nt.width,fe=nt.height;for(let Zt=0;Zt<ie;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,F,ht,fe,0,bt,Ht,null),ht>>=1,fe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ht){ht.appendChild(nt),u.add(T),ht.onpaint=pe=>{let an=pe.changedElements;for(let pi of u)an.includes(pi.image)&&(pi.needsUpdate=!0)},ht.requestPaint();return}let fe;try{fe=ht.getElementImageDefaultSize(nt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ht.requestPaint();return}let Zt=Math.ceil(fe.width),It=Math.ceil(fe.height);if(Zt===0||It===0)return;(Rt||P.__width!==Zt||P.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Zt,P.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Zt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(xt&&Rt){let ht=oe(ct[0]);e.texStorage2D(i.TEXTURE_2D,ie,F,ht.width,ht.height)}for(let ht=0,fe=ct.length;ht<fe;ht++)j=ct[ht],xt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,bt,Ht,j):e.texImage2D(i.TEXTURE_2D,ht,F,bt,Ht,j);T.generateMipmaps=!1}else if(xt){if(Rt){let ht=oe(nt);e.texStorage2D(i.TEXTURE_2D,ie,F,ht.width,ht.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ht,nt)}else e.texImage2D(i.TEXTURE_2D,0,F,bt,Ht,nt);M(T)&&T.mipmapsAutoUpdate===!0&&y(lt),wt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ut(P,T,G){if(T.image.length!==6)return;let lt=ue(P,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let Mt=n.get(st);if(st.version!==Mt.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);let wt=ye.getPrimaries(ye.workingColorSpace),et=T.colorSpace===ts?null:ye.getPrimaries(T.colorSpace),nt=T.colorSpace===ts||wt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ht=T.image[0]&&T.image[0].isDataTexture,F=[];for(let It=0;It<6;It++)!bt&&!Ht?F[It]=b(T.image[It],!0,s.maxCubemapSize):F[It]=Ht?T.image[It].image:T.image[It],F[It]=jt(T,F[It]);let j=F[0],ct=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Rt=w(T.internalFormat,ct,xt,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,ie=Mt.__version===void 0||lt===!0,ht=st.dataReady,fe=S(T,j);ce(i.TEXTURE_CUBE_MAP,T);let Zt;if(T.isDepthTexture){if(Rt=x(T.format===ki,T.type),ie)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,j.width,j.height,0,ct,xt,null)}else if(bt){Pt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Rt,j.width,j.height);for(let It=0;It<6;It++){Zt=F[It].mipmaps;for(let pe=0;pe<Zt.length;pe++){let an=Zt[pe];T.format!==ni?ct!==null?Pt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe,0,0,an.width,an.height,ct,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe,Rt,an.width,an.height,0,an.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe,0,0,an.width,an.height,ct,xt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe,Rt,an.width,an.height,0,ct,xt,an.data)}}}else{if(Zt=T.mipmaps,Pt&&ie){Zt.length>0&&fe++;let It=oe(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Rt,It.width,It.height)}for(let It=0;It<6;It++)if(Ht){Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,F[It].width,F[It].height,ct,xt,F[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,F[It].width,F[It].height,0,ct,xt,F[It].data);for(let pe=0;pe<Zt.length;pe++){let pi=Zt[pe].image[It].image;Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe+1,0,0,pi.width,pi.height,ct,xt,pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe+1,Rt,pi.width,pi.height,0,ct,xt,pi.data)}}else{Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ct,xt,F[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,ct,xt,F[It]);for(let pe=0;pe<Zt.length;pe++){let an=Zt[pe];Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe+1,0,0,ct,xt,an.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,pe+1,Rt,ct,xt,an.image[It])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=st.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function vt(P,T,G,lt,st,Mt){let wt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),nt=w(G.internalFormat,wt,et,G.normalized,G.colorSpace),bt=n.get(T),Ht=n.get(G);if(Ht.__renderTarget=T,!bt.__hasExternalTextures){let F=Math.max(1,T.width>>Mt),j=Math.max(1,T.height>>Mt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Mt,nt,F,j,T.depth,0,wt,et,null):e.texImage2D(st,Mt,nt,F,j,0,wt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,Ht.__webglTexture,0,Oe(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,Ht.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let lt=T.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,Mt=x(T.stencilBuffer,st),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),Mt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let lt=T.textures;for(let st=0;st<lt.length;st++){let Mt=lt[st],wt=r.convert(Mt.format,Mt.colorSpace),et=r.convert(Mt.type),nt=w(Mt.internalFormat,wt,et,Mt.normalized,Mt.colorSpace);yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),nt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(P,T,G){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let Mt=lt?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),lt?_t(T.depthTexture,0):ft(T.depthTexture,0);let wt=st.__webglTexture,et=Oe(T),nt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,bt=T.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Di)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,bt,nt,wt,0);else if(T.depthTexture.format===ki)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,bt,nt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=lt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)$t(T.__webglFramebuffer[lt],P,lt);else P.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],P,0):$t(T.__webglFramebuffer,P,0);else if(G){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),se(T.__webglDepthbuffer[lt],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),se(T.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,T,G){let lt=n.get(P);T!==void 0&&vt(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&xe(P)}function Pe(P){let T=P.texture,G=n.get(P),lt=n.get(T);P.addEventListener("dispose",O),I(P);let st=P.textures,Mt=P.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,a.memory.textures++),Mt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let nt=0;nt<T.mipmaps.length;nt++)G.__webglFramebuffer[et][nt]=i.createFramebuffer()}else G.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)G.__webglFramebuffer[et]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(wt)for(let et=0,nt=st.length;et<nt;et++){let bt=n.get(st[et]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&yt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];G.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let bt=r.convert(nt.format,nt.colorSpace),Ht=r.convert(nt.type),F=w(nt.internalFormat,bt,Ht,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),j=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,G.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),se(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)vt(G.__webglFramebuffer[et][nt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else vt(G.__webglFramebuffer[et],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let et=0,nt=st.length;et<nt;et++){let bt=st[et],Ht=n.get(bt),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ht.__webglTexture),ce(F,bt),vt(G.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+et,F,0),M(bt)&&y(F)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,lt.__webglTexture),ce(et,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)vt(G.__webglFramebuffer[nt],P,T,i.COLOR_ATTACHMENT0,et,nt);else vt(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,et,0);M(T)?y(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&xe(P)}function H(P){let T=P.textures;for(let G=0,lt=T.length;G<lt;G++){let st=T[G];if(M(st)&&st.mipmapsAutoUpdate===!0){let Mt=R(P),wt=n.get(st).__webglTexture;e.bindTexture(Mt,wt),y(Mt),e.unbindTexture()}}}let rn=[];function _e(P){if(P.samples>0){if(yt(P)===!1){let T=P.textures,G=P.width,lt=P.height,st=i.COLOR_BUFFER_BIT,Mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),et=T.length>1;if(et)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Ht=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,st,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&rn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let Ht=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function jt(P,T){let G=P.colorSpace,lt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ha&&G!==ts&&(ye.getTransfer(G)===Ie?(lt!==ni||st!==Xn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),T}function oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=dt,this.setTexture2D=ft,this.setTexture2DArray=Ct,this.setTexture3D=zt,this.setTextureCube=_t,this.rebindTextures=Se,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt,this.dispose=L}function d1(i,t){function e(n,s=ts){let r,a=ye.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===ni)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===So||n===wo||n===To||n===Eo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ao||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Sc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Gc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===Ro||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,Mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bf=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Mf,g={},b=e.getContextAttributes(),M=null,y=null,R=[],w=[],x=new at,S=null,I=null,A=new On;A.viewport=new Ue;let U=new On;U.viewport=new Ue;let O=[A,U],D=new oc,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=R[Y];return ft===void 0&&(ft=new zr,R[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=R[Y];return ft===void 0&&(ft=new zr,R[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=R[Y];return ft===void 0&&(ft=new zr,R[Y]=ft),ft.getHandSpace()};function B(Y){let ft=w.indexOf(Y.inputSource);if(ft===-1)return;let Ct=R[ft];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,c||a),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<R.length;Y++){let ft=w[Y];ft!==null&&(w[Y]=null,R[Y].disconnect(ft))}C=null,L=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,zt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=b.stencil?ki:Di,zt=b.stencil?sr:bi);let Jt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:ni,type:Xn,depthTexture:new Ji(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new tn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let ft=0;ft<Y.removed.length;ft++){let Ct=Y.removed[ft],zt=w.indexOf(Ct);zt>=0&&(w[zt]=null,R[zt].disconnect(Ct))}for(let ft=0;ft<Y.added.length;ft++){let Ct=Y.added[ft],zt=w.indexOf(Ct);if(zt===-1){for(let Jt=0;Jt<R.length;Jt++)if(Jt>=w.length){w.push(Ct),zt=Jt;break}else if(w[Jt]===null){w[Jt]=Ct,zt=Jt;break}if(zt===-1)break}let _t=R[zt];_t&&_t.connect(Ct)}}function X(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,Ct=Y.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),D.near=U.near=A.near=ft,D.far=U.far=A.far=Ct,(C!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,L=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let zt=Y.parent,_t=D.cameras;X(D,zt);for(let Jt=0;Jt<_t.length;Jt++)X(_t[Jt],zt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,D,zt)};function tt(Y,ft,Ct){Ct===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return g[Y]};let ut=null;function dt(Y,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let Wt=0;Wt<Ct.length;Wt++){let ce=Ct[Wt],ue=null;if(d!==null)ue=d.getViewport(ce);else{let gt=u.getViewSubImage(f,ce);ue=gt.viewport,Wt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let K=O[Wt];K===void 0&&(K=new On,K.layers.enable(Wt),K.viewport=new Ue,O[Wt]=K),K.matrix.fromArray(ce.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ce.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ue.x,ue.y,ue.width,ue.height),Wt===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(K)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Wt=u.getDepthInformation(Ct[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<Ct.length;Wt++){let ce=Ct[Wt].camera;if(ce){let ue=g[ce];ue||(ue=new Ja,g[ce]=ue);let K=u.getCameraImage(ce);ue.sourceTexture=K}}}}for(let Ct=0;Ct<R.length;Ct++){let zt=w[Ct],_t=R[Ct];zt!==null&&_t!==void 0&&_t.update(zt,ft,c||a)}ut&&ut(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Nt=new Am;Nt.setAnimationLoop(dt),this.setAnimationLoop=function(Y){ut=Y},this.dispose=function(){}}},g1=new Ae,Om=new le;Om.set(-1,0,0,0,1,0,0,0,1);function x1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Om),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _1(i,t,e,n){let s={},r={};function a(b,M){let y=M.program;n.uniformBlockBinding(b,y,s[b.id])}function o(b,M){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(b,R);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let M=i.createBuffer(),y=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=s[b.id],y=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)h(S[I],w,I,R);else h(S,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,y,R){if(f(b,M,y,R)===!0){let w=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let A=x[I],U=v(A,!0);u(A,b.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function u(b,M,y){typeof b=="number"||typeof b=="boolean"?M[y]=b:b.isMatrix3?(M[y]=b.elements[0],M[y+1]=b.elements[1],M[y+2]=b.elements[2],M[y+3]=0,M[y+4]=b.elements[3],M[y+5]=b.elements[4],M[y+6]=b.elements[5],M[y+7]=0,M[y+8]=b.elements[6],M[y+9]=b.elements[7],M[y+10]=b.elements[8],M[y+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-y),y):b.toArray(M,y)}function f(b,M,y,R){let w=b.value,x=M+"_"+y;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let S=R[x],I=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(I=!0);return I}return d(w,R,x)}function d(b,M,y){if(M[y]===void 0)return typeof b=="number"||typeof b=="boolean"?M[y]=b:ArrayBuffer.isView(b)?M[y]=b.slice():M[y]=b.clone(),!0;{let R=M[y];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){let M=b.uniforms,y=0,R=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,U=I.length;A<U;A++){let O=I[A],D=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(M[x])||Array.isArray(O.value),L=y;for(let k=0,Z=D.length;k<Z;k++){let X=D[k],tt=v(X,C),ut=y%R,dt=ut%tt.boundary,Nt=ut+dt;y+=dt,Nt!==0&&R-Nt<tt.storage&&(y+=R-Nt),k===0&&(L=y),y+=tt.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((y-L)/Float32Array.BYTES_PER_ELEMENT),O.__offset=L}}let w=y%R;return w>0&&(y+=R-w),b.__size=y,b.__cache={},this}function v(b,M){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let M=b.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var v1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function y1(){return zi===null&&(zi=new Zs(v1,16,16,ws,nn),zi.name="DFG_LUT",zi.minFilter=Sn,zi.magFilter=Sn,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var jc=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([xc,gc,mc]),g=new Set([Xn,bi,Qr,sr,fc,dc]),b=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,O=null,D=null,C=null,L=null;this._outputColorSpace=bn;let B=0,k=0,Z=null,X=-1,tt=null,ut=new Ue,dt=new Ue,Nt=null,Y=new St(0),ft=0,Ct=e.width,zt=e.height,_t=1,Jt=null,Ee=null,Wt=new Ue(0,0,Ct,zt),ce=new Ue(0,0,Ct,zt),ue=!1,K=new ps,gt=new Hl,pt=!1,Ut=!1,vt=new Ae,se=new N,$t=new Ue,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Pe(){return Z===null?_t:1}let H=n;function rn(E,z){return e.getContext(E,z)}let _e,Oe,yt,Je,jt,oe,P,T,G,lt,st,Mt,wt,et,nt,bt,Ht,F,j,ct,xt,Rt,Pt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let z="webgl2";if(H=rn(z,E),H===null)throw rn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Qt("WebGLRenderer: "+E.message),E}function ie(){_e=new Iy(H),_e.init(),xt=new d1(H,_e),Oe=new yy(H,_e,t,xt),yt=new u1(H,_e),Oe.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),D=H.createFramebuffer(),C=H.createFramebuffer(),L=H.createFramebuffer(),Je=new Ny(H),jt=new KM,oe=new f1(H,_e,yt,jt,Oe,xt,Je),P=new Py(A),T=new Dx(H),Rt=new _y(H,T),G=new Ly(H,T,Je,Rt),lt=new Fy(H,G,T,Rt,Je),F=new Uy(H,Oe,oe),nt=new My(jt),st=new JM(A,P,_e,Oe,Rt,nt),Mt=new x1(A,jt),wt=new QM,et=new r1(_e),Ht=new xy(A,P,yt,lt,p,l),bt=new h1(A,lt,Oe),Pt=new _1(H,Je,Oe,yt),j=new vy(H,_e,Je),ct=new Dy(H,_e,Je),Je.programs=st.programs,A.capabilities=Oe,A.extensions=_e,A.properties=jt,A.renderLists=wt,A.shadowMap=bt,A.state=yt,A.info=Je}v!==Xn&&(I=new By(v,e.width,e.height,o,s,r));let ht=new bf(A,H);this.xr=ht,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(Ct,zt,!1))},this.getSize=function(E){return E.set(Ct,zt)},this.setSize=function(E,z,$=!0){if(ht.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,zt=z,e.width=Math.floor(E*_t),e.height=Math.floor(z*_t),$===!0&&(e.style.width=E+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Ct*_t,zt*_t).floor()},this.setDrawingBufferSize=function(E,z,$){Ct=E,zt=z,_t=$,e.width=Math.floor(E*$),e.height=Math.floor(z*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===Xn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(Wt)},this.setViewport=function(E,z,$,W){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,z,$,W),yt.viewport(ut.copy(Wt).multiplyScalar(Pe()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,z,$,W){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,z,$,W),yt.scissor(dt.copy(ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){yt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Jt=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,$=!0){let W=0;if(E){let q=!1;if(Z!==null){let Tt=Z.texture.format;q=m.has(Tt)}if(q){let Tt=Z.texture.type,Vt=g.has(Tt),Et=Ht.getClearColor(),Ft=Ht.getClearAlpha(),Kt=Et.r,re=Et.g,we=Et.b;Vt?(b[0]=Kt,b[1]=re,b[2]=we,b[3]=Ft,H.clearBufferuiv(H.COLOR,0,b)):(M[0]=Kt,M[1]=re,M[2]=we,M[3]=Ft,H.clearBufferiv(H.COLOR,0,M))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),Ht.dispose(),wt.dispose(),et.dispose(),oe.dispose(),jt.dispose(),P.dispose(),lt.dispose(),G.dispose(),Rt.dispose(),Pt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",vd),ht.removeEventListener("sessionend",yd),Fs.stop()};function fe(E){E.preventDefault(),ju("WebGLRenderer: Context Lost."),U=!0}function Zt(){ju("WebGLRenderer: Context Restored."),U=!1;let E=Je.autoReset,z=bt.enabled,$=bt.autoUpdate,W=bt.needsUpdate,q=bt.type;ie(),Je.autoReset=E,bt.enabled=z,bt.autoUpdate=$,bt.needsUpdate=W,bt.type=q}function It(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let z=E.target;z.removeEventListener("dispose",pe),an(z)}function an(E){pi(E),jt.remove(E)}function pi(E){let z=jt.get(E).programs;z!==void 0&&(z.forEach(function($){st.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,$,W,q,Tt){z===null&&(z=xe);let Vt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Et=Q0(E,z,$,W,q);yt.setMaterial(W,Vt);let Ft=$.index,Kt=1;if(W.wireframe===!0){if(Ft=G.getWireframeAttribute($),Ft===void 0)return;Kt=2}let re=$.drawRange,we=$.attributes.position,qt=re.start*Kt,ve=(re.start+re.count)*Kt;Tt!==null&&(qt=Math.max(qt,Tt.start*Kt),ve=Math.min(ve,(Tt.start+Tt.count)*Kt)),Ft!==null?(qt=Math.max(qt,0),ve=Math.min(ve,Ft.count)):we!=null&&(qt=Math.max(qt,0),ve=Math.min(ve,we.count));let Ke=ve-qt;if(Ke<0||Ke===1/0)return;Rt.setup(q,W,Et,$,Ft);let ke,Be=j;if(Ft!==null&&(ke=T.get(Ft),Be=ct,Be.setIndex(ke)),q.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*Pe()),Be.setMode(H.LINES)):Be.setMode(H.TRIANGLES);else if(q.isLine){let Rn=W.linewidth;Rn===void 0&&(Rn=1),yt.setLineWidth(Rn*Pe()),q.isLineSegments?Be.setMode(H.LINES):q.isLineLoop?Be.setMode(H.LINE_LOOP):Be.setMode(H.LINE_STRIP)}else q.isPoints?Be.setMode(H.POINTS):q.isSprite&&Be.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Rn=q._multiDrawStarts,Gt=q._multiDrawCounts,Fn=q._multiDrawCount,De=Ft?T.get(Ft).bytesPerElement:1,Os=jt.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<Fn;Cn++)Os.setValue(H,"_gl_DrawID",Cn),Be.render(Rn[Cn]/De,Gt[Cn])}else if(q.isInstancedMesh)Be.renderInstances(qt,Ke,q.count);else if($.isInstancedBufferGeometry){let Rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Gt=Math.min($.instanceCount,Rn);Be.renderInstances(qt,Ke,Gt)}else Be.render(qt,Ke)};function _d(E,z,$,W){O!==null&&E.isNodeMaterial&&O.setObject(W,E),pt===!0&&nt.setState(E,$,!1),E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Ra(E,z,W),E.side=Oi,E.needsUpdate=!0,Ra(E,z,W),E.side=cn):Ra(E,z,W)}this.compile=function(E,z,$=null){$===null&&($=E),O!==null&&O.renderStart(E,z,$),w=et.get($),w.init(z),S.push(w),$.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),E!==$&&E.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Ut=this.localClippingEnabled,pt=nt.init(this.clippingPlanes,Ut),pt===!0&&nt.setGlobalState(this.clippingPlanes,z),O!==null&&bt.render(w.state.shadowsArray,$,z);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Vt=0;Vt<Tt.length;Vt++){let Et=Tt[Vt];_d(Et,$,z,q),W.add(Et)}else _d(Tt,$,z,q),W.add(Tt)}),w=S.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(E,z,$=null){let W=this.compile(E,z,$);return new Promise(q=>{function Tt(){if(W.forEach(function(Vt){let Ft=jt.get(Vt).currentProgram;(Ft===void 0||Ft.isReady())&&W.delete(Vt)}),W.size===0){q(E);return}setTimeout(Tt,10)}_e.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Jh=null;function K0(E){Jh&&Jh(E)}function vd(){Fs.stop()}function yd(){Fs.start()}let Fs=new Am;Fs.setAnimationLoop(K0),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(E){Jh=E,ht.setAnimationLoop(E),E===null?Fs.stop():Fs.start()},ht.addEventListener("sessionstart",vd),ht.addEventListener("sessionend",yd),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(E,z);let $=ht.enabled===!0&&ht.isPresenting===!0,W=I!==null&&(Z===null||$)&&I.begin(A,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,Z),w=et.get(E,S.length),w.init(z),w.state.textureUnits=oe.getTextureUnits(),S.push(w),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?gt.setFromArrayCamera(z):K.setFromProjectionMatrix(vt,oi,z.reversedDepth),Ut=this.localClippingEnabled,pt=nt.init(this.clippingPlanes,Ut),R=wt.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Vt=A.xr.getDepthSensingMesh();Vt!==null&&Kh(Vt,z,-1/0,A.sortObjects)}Kh(E,z,0,A.sortObjects),R.finish(),O!==null&&O.updateLights(w.state.lightsArray),A.sortObjects===!0&&R.sort(Jt,Ee),Se=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Se&&Ht.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),pt===!0&&nt.beginShadows();let q=w.state.shadowsArray;if(bt.render(q,E,z),pt===!0&&nt.endShadows(),(W&&I.hasRenderPass())===!1){let Vt=R.opaque,Et=R.transmissive;if(w.setupLights(),z.isArrayCamera){let Ft=z.cameras;if(Et.length>0)for(let Kt=0,re=Ft.length;Kt<re;Kt++){let we=Ft[Kt];bd(Vt,Et,E,we)}Se&&Ht.render(E);for(let Kt=0,re=Ft.length;Kt<re;Kt++){let we=Ft[Kt];Md(R,E,we,we.viewport)}}else Et.length>0&&bd(Vt,Et,E,z),Se&&Ht.render(E),Md(R,E,z)}Z!==null&&k===0&&(oe.updateMultisampleRenderTarget(Z),oe.updateRenderTargetMipmap(Z)),W&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),Rt.resetDefaultState(),X=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],oe.setTextureUnits(w.state.textureUnits),pt===!0&&nt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,O!==null&&O.renderEnd()};function Kh(E,z,$,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Vt=z.isArrayCamera?gt:K;if(!E.frustumCulled||E.intersectsFrustum(Vt)){W&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Et=lt.update(E),Ft=E.material;Ft.visible&&R.push(E,Et,Ft,$,$t.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Vt=z.isArrayCamera?gt:K;if(!E.frustumCulled||E.intersectsFrustum(Vt)){let Et=lt.update(E),Ft=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),$t.copy(Et.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Ft)){let Kt=Et.groups;for(let re=0,we=Kt.length;re<we;re++){let qt=Kt[re],ve=Ft[qt.materialIndex];ve&&ve.visible&&R.push(E,Et,ve,$,$t.z,qt,z)}}else Ft.visible&&R.push(E,Et,Ft,$,$t.z,null,z)}}}let Tt=E.children;for(let Vt=0,Et=Tt.length;Vt<Et;Vt++)Kh(Tt[Vt],z,$,W)}function Md(E,z,$,W){let{opaque:q,transmissive:Tt,transparent:Vt}=E;w.setupLightsView($),pt===!0&&nt.setGlobalState(A.clippingPlanes,$),W&&yt.viewport(ut.copy(W)),q.length>0&&$o(q,z,$),Tt.length>0&&$o(Tt,z,$),Vt.length>0&&$o(Vt,z,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function bd(E,z,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let qt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new tn(1,1,{generateMipmaps:!0,type:qt?nn:Xn,minFilter:Mi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[W.id],Vt=W.viewport||ut;Tt.setSize(Vt.z*A.transmissionResolutionScale,Vt.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Ft=A.getActiveCubeFace(),Kt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(Y),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Se&&Ht.render($);let re=A.toneMapping;A.toneMapping=Bi;let we=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),pt===!0&&nt.setGlobalState(A.clippingPlanes,W),$o(E,$,W),oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ve=0,Ke=z.length;ve<Ke;ve++){let ke=z[ve],{object:Be,geometry:Rn,material:Gt,group:Fn}=ke;if(Gt.side===cn&&Be.layers.test(W.layers)){let De=Gt.side;Gt.side=wn,Gt.needsUpdate=!0,Sd(Be,$,W,Rn,Gt,Fn),Gt.side=De,Gt.needsUpdate=!0,qt=!0}}qt===!0&&(oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Ft,Kt),A.setClearColor(Y,ft),we!==void 0&&(W.viewport=we),A.toneMapping=re}function $o(E,z,$){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Tt=E.length;q<Tt;q++){let Vt=E[q],{object:Et,geometry:Ft,group:Kt}=Vt,re=Vt.material;re.allowOverride===!0&&W!==null&&(re=W),Et.layers.test($.layers)&&Sd(Et,z,$,Ft,re,Kt)}}function Sd(E,z,$,W,q,Tt){O!==null&&q.isNodeMaterial&&O.setObject(E,q),E.onBeforeRender(A,z,$,W,q,Tt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,z,$,W,E,Tt),q.transparent===!0&&q.side===cn&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,A.renderBufferDirect($,z,W,q,E,Tt),q.side=Oi,q.needsUpdate=!0,A.renderBufferDirect($,z,W,q,E,Tt),q.side=cn):A.renderBufferDirect($,z,W,q,E,Tt),E.onAfterRender(A,z,$,W,q,Tt)}function wd(E){let z=0;for(let $ of E)$.texture!==null&&z++;return z}function Ra(E,z,$){z.isScene!==!0&&(z=xe);let W=jt.get(E),q=w.state.lights,Tt=w.state.shadowsArray,Vt=q.state.version,Et=st.getParameters(E,q.state,Tt,z,$,w.state.lightProbeGridArray),Ft=st.getProgramCacheKey(Et),Kt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let re=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,re),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",pe),Kt=new Map,W.programs=Kt,W.programVariants=new Map);let we=Kt.get(Ft);if(we!==void 0){if(W.currentProgram===we&&W.lightsStateVersion===Vt)return Ed(E,Et),we}else Et.uniforms=st.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,$,Et),E.onBeforeCompile(Et,A),we=st.acquireProgram(Et,Ft),Kt.set(Ft,we),W.uniforms=Et.uniforms;let qt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=nt.uniform),Ed(E,Et),W.needsLights=eg(E),W.lightsStateVersion=Vt,W.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=wd(w.state.lightProbeGridArray),W.currentProgram=we,W.uniformsList=null,we}function j0(E,z,$,W,q){let Tt=jt.get(E),Vt=Tt.currentProgram.id+","+W+","+q,Et=Tt.programVariants.get(Vt);return Et===void 0?(Et=Ra(E,z,$),Tt.programVariants.set(Vt,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=W,Tt.toneMapping=q),Et}function Td(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ta.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ed(E,z){let $=jt.get(E);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Q0(E,z,$,W,q){z.isScene!==!0&&(z=xe),oe.resetTextureUnits();let Tt=z.fog,Vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Et=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ye.workingColorSpace,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Kt=P.get(W.envMap||Vt,Ft),re=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,we=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),qt=!!$.morphAttributes.position,ve=!!$.morphAttributes.normal,Ke=!!$.morphAttributes.color,ke=Bi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rn=Be!==void 0?Be.length:0,Gt=jt.get(W),Fn=w.state.lights;if(pt===!0&&(Ut===!0||E!==tt)){let He=E===tt&&W.id===X;nt.setState(W,E,He)}let De=!1,Os=!1;W.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Fn.state.version||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==Kt||W.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==nt.numPlanes||Gt.numIntersection!==nt.numIntersection)||Gt.vertexAlphas!==re||Gt.vertexTangents!==we||Gt.morphTargets!==qt||Gt.morphNormals!==ve||Gt.morphColors!==Ke||Gt.morphTargetsCount!==Rn||Gt.numLightProbeGrids!==wd(w.state.lightProbeGridArray)?De=!0:(Gt.outputColorSpace!==Et||Gt.toneMapping!==ke)&&(Os=!0):(De=!0,Gt.__version=W.version);let Cn=Gt.currentProgram;(De===!0||Os===!0)&&(Cn=Os===!0?j0(W,z,q,Et,ke):Ra(W,z,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Cn,Gt));let Jo=!1,cs=!1,Bs=!1,Ce=Cn.getUniforms(),_n=Gt.uniforms;if(yt.useProgram(Cn.program)&&(Jo=!0,cs=!0,Bs=!0),W.id!==X&&(X=W.id,cs=!0),Jo||tt!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ce.setValue(H,"projectionMatrix",E.projectionMatrix),Ce.setValue(H,"viewMatrix",E.matrixWorldInverse);let un=Ce.map.cameraPosition;un!==void 0&&un.setValue(H,se.setFromMatrixPosition(E.matrixWorld)),Oe.logarithmicDepthBuffer&&Ce.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ce.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,cs=!0,Bs=!0)}if(Gt.needsLights&&(Fn.state.sunShadowMap.length>0&&Ce.setValue(H,"sunShadowMap",Fn.state.sunShadowMap,oe),Fn.state.directionalShadowMap.length>0&&Ce.setValue(H,"directionalShadowMap",Fn.state.directionalShadowMap,oe),Fn.state.spotShadowMap.length>0&&Ce.setValue(H,"spotShadowMap",Fn.state.spotShadowMap,oe),Fn.state.pointShadowMap.length>0&&Ce.setValue(H,"pointShadowMap",Fn.state.pointShadowMap,oe)),q.isSkinnedMesh){Ce.setOptional(H,q,"bindMatrix"),Ce.setOptional(H,q,"bindMatrixInverse");let He=q.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ce.setValue(H,"boneTexture",He.boneTexture,oe))}q.isBatchedMesh&&(Ce.setOptional(H,q,"batchingTexture"),Ce.setValue(H,"batchingTexture",q._matricesTexture,oe),Ce.setOptional(H,q,"batchingIdTexture"),Ce.setValue(H,"batchingIdTexture",q._indirectTexture,oe),Ce.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&Ce.setValue(H,"batchingColorTexture",q._colorsTexture,oe));let mi=$.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&F.update(q,$,Cn),(cs||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,Ce.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=y1()),cs){if(Ce.setValue(H,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&tg(_n,Bs),Tt&&W.fog===!0&&Mt.refreshFogUniforms(_n,Tt),Mt.refreshMaterialUniforms(_n,W,_t,zt,w.state.transmissionRenderTarget[E.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let He=y,un=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(He.textures[un]=Ci.texture,He.min[un]=Ci.boundingBox.min,He.max[un]=Ci.boundingBox.max,He.resolution[un]=Ci.resolution,He.intensity[un]=Ci.intensity,un++);for(let Ci in He)He[Ci].length=un;_n.probesSH.value=He.textures,_n.probesMin.value=He.min,_n.probesMax.value=He.max,_n.probesResolution.value=He.resolution,_n.probesIntensity.value=He.intensity}ta.upload(H,Td(Gt),_n,oe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ta.upload(H,Td(Gt),_n,oe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ce.setValue(H,"center",q.center),Ce.setValue(H,"modelViewMatrix",q.modelViewMatrix),Ce.setValue(H,"normalMatrix",q.normalMatrix),Ce.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let He=W.uniformsGroups;for(let un=0,Ci=He.length;un<Ci;un++){let Rd=He[un];Pt.update(Rd,Cn),Pt.bind(Rd,Cn)}}return Cn}function tg(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function eg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,z,$){let W=jt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),jt.get(E.texture).__webglTexture=z,jt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let $=jt.get(E);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,$=0){Z=E,B=z,k=$;let W=null,q=!1,Tt=!1;if(E){let Et=jt.get(E);if(Et.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,Et.__webglFramebuffer),ut.copy(E.viewport),dt.copy(E.scissor),Nt=E.scissorTest,yt.viewport(ut),yt.scissor(dt),yt.setScissorTest(Nt),X=-1;return}else if(Et.__webglFramebuffer===void 0)oe.setupRenderTarget(E);else if(Et.__hasExternalTextures)oe.rebindTextures(E,jt.get(E.texture).__webglTexture,jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let re=E.depthTexture;if(Et.__boundDepthTexture!==re){if(re!==null&&jt.has(re)&&(E.width!==re.image.width||E.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Tt=!0);let Kt=jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?W=Kt[z][$]:W=Kt[z],q=!0):E.samples>0&&oe.useMultisampledRTT(E)===!1?W=jt.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?W=Kt[$]:W=Kt,ut.copy(E.viewport),dt.copy(E.scissor),Nt=E.scissorTest}else ut.copy(Wt).multiplyScalar(_t).round(),dt.copy(ce).multiplyScalar(_t).round(),Nt=ue;if($!==0&&(W=D),yt.bindFramebuffer(H.FRAMEBUFFER,W)&&yt.drawBuffers(E,W),yt.viewport(ut),yt.scissor(dt),yt.setScissorTest(Nt),q){let Et=jt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,$)}else if(Tt){let Et=z;for(let Ft=0;Ft<E.textures.length;Ft++){let Kt=jt.get(E.textures[Ft]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,$,Et)}}else if(E!==null&&$!==0){let Et=jt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,$)}X=-1};function Ad(E){let z=jt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Oe.textureFormatReadable(E.format),z.__typeReadable=Oe.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,$,W,q,Tt,Vt,Et=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Ft);try{let re=E.textures[Et],we=re.format,qt=re.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);let ve=Ad(re);if(ve.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&$>=0&&$<=E.height-q&&H.readPixels(z,$,W,q,xt.convert(we),xt.convert(qt),Tt)}finally{yt.bindFramebuffer(H.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,z,$,W,q,Tt,Vt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(z>=0&&z<=E.width-W&&$>=0&&$<=E.height-q){let Kt=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Ft);let re=E.textures[Et],we=re.format,qt=re.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Et);let ve=Ad(re);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ke),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(z,$,W,q,xt.convert(we),xt.convert(qt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(H.READ_FRAMEBUFFER,Kt);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await $p(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ke),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ke),H.deleteSync(ke),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,$=0){let W=Math.pow(2,-$),q=Math.floor(E.image.width*W),Tt=Math.floor(E.image.height*W),Vt=z!==null?z.x:0,Et=z!==null?z.y:0;oe.setTexture2D(E,0),yt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Vt,Et,q,Tt),yt.unbindTexture()},this.copyTextureToTexture=function(E,z,$=null,W=null,q=0,Tt=0){let Vt,Et,Ft,Kt,re,we,qt,ve,Ke,ke=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if($!==null)Vt=$.max.x-$.min.x,Et=$.max.y-$.min.y,Ft=$.isBox3?$.max.z-$.min.z:1,Kt=$.min.x,re=$.min.y,we=$.isBox3?$.min.z:0;else{let Ce=Math.pow(2,-q);Vt=Math.floor(E.width*Ce),Et=Math.floor(E.height*Ce),E.isDataArrayTexture?Ft=ke.depth:E.isData3DTexture?Ft=Math.floor(ke.depth*Ce):Ft=1,Kt=0,re=0,we=0}W!==null?(qt=W.x,ve=W.y,Ke=W.z):(qt=0,ve=0,Ke=0);let Be=xt.convert(z.format),Rn=xt.convert(z.type),Gt;z.isData3DTexture?(oe.setTexture3D(z,0),Gt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(oe.setTexture2DArray(z,0),Gt=H.TEXTURE_2D_ARRAY):(oe.setTexture2D(z,0),Gt=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Fn=yt.getParameter(H.UNPACK_ROW_LENGTH),De=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),Os=yt.getParameter(H.UNPACK_SKIP_PIXELS),Cn=yt.getParameter(H.UNPACK_SKIP_ROWS),Jo=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Kt),yt.pixelStorei(H.UNPACK_SKIP_ROWS,re),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,we);let cs=E.isDataArrayTexture||E.isData3DTexture,Bs=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ce=jt.get(E),_n=jt.get(z),mi=jt.get(Ce.__renderTarget),He=jt.get(_n.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,mi.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let un=0;un<Ft;un++)cs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.get(E).__webglTexture,q,we+un),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.get(z).__webglTexture,Tt,Ke+un)),H.blitFramebuffer(Kt,re,Kt+Vt,re+Et,qt,ve,qt+Vt,ve+Et,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||jt.has(E)){let Ce=jt.get(E),_n=jt.get(z);yt.bindFramebuffer(H.READ_FRAMEBUFFER,C),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let mi=0;mi<Ft;mi++)cs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.__webglTexture,q,we+mi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,q),Bs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Tt,Ke+mi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Tt),q!==0?H.blitFramebuffer(Kt,re,Kt+Vt,re+Et,qt,ve,qt+Vt,ve+Et,H.COLOR_BUFFER_BIT,H.NEAREST):Bs?H.copyTexSubImage3D(Gt,Tt,qt,ve,Ke+mi,Kt,re,Vt,Et):H.copyTexSubImage2D(Gt,Tt,qt,ve,Kt,re,Vt,Et);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bs?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Gt,Tt,qt,ve,Ke,Vt,Et,Ft,Be,Rn,ke.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Gt,Tt,qt,ve,Ke,ke.width,ke.height,Ft,Be,ke.data):H.texSubImage3D(Gt,Tt,qt,ve,Ke,Vt,Et,Ft,Be,Rn,ke):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,qt,ve,Vt,Et,Be,Rn,ke.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,qt,ve,ke.width,ke.height,Be,ke.data):H.texSubImage2D(H.TEXTURE_2D,Tt,qt,ve,Vt,Et,Be,Rn,ke);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Fn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Os),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Cn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,Jo),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Gt),yt.unbindTexture()},this.initRenderTarget=function(E){jt.get(E).__webglFramebuffer===void 0&&oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?oe.setTextureCube(E,0):E.isData3DTexture?oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?oe.setTexture2DArray(E,0):oe.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){B=0,k=0,Z=null,yt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M1=new tr(-1,1,1,-1,0,1),Sf=class extends Ne{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}},b1=new Sf,Ts=class{constructor(t){this._mesh=new ne(b1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var eh=class extends si{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var No=class extends si{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nh=class extends si{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ih=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eh(sa),this.copyPass.material.blending=ji,this.timer=new fo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}No!==void 0&&(a instanceof No?n=!0:a instanceof nh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sh=class extends si{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Bm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ra=class i extends si{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new tn(r,a,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new tn(r,a,{type:nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Bm;this.highPassUniforms=es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=es.clone(sa.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:ui,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new Ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ra.BlurDirectionX=new at(1,0);ra.BlurDirectionY=new at(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var rh=class extends si{constructor(){super(),this.isOutputPass=!0,this.uniforms=es.clone(Uo.uniforms),this.material=new $r({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new Ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===go?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_o&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qe=512,ah={value:0};function aa(i,t,e){let n=i*374761393+t*668265263+e*1274126177|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function S1(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r;a=a*a*a*(a*(a*6-15)+10),o=o*o*o*(o*(o*6-15)+10);let l=s%e,c=(s+1)%e,h=r%e,u=(r+1)%e,f=aa(l,h,n),d=aa(c,h,n),p=aa(l,u,n),v=aa(c,u,n);return f+(d-f)*a+(p-f)*o+(f-d-p+v)*a*o}var Si;function oh(){if(Si)return Si;let i=new Float32Array(qe*qe),t=new Float32Array(qe*qe),e=9;for(let r=0;r<qe;r++)for(let a=0;a<qe;a++){let o=0,l=.5,c=5;for(let m=0;m<6;m++)o+=l*S1(a/qe*c,r/qe*c,c,m),l*=.52,c*=2;i[r*qe+a]=o;let h=a/qe*e+(o-.5)*.9,u=r/qe*e+(o-.5)*.9,f=Math.floor(h),d=Math.floor(u),p=9,v=9;for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++){let b=f+g,M=d+m,y=(b+e*2)%e,R=(M+e*2)%e,w=Math.hypot(b+aa(y,R,31)-h,M+aa(y,R,47)-u);w<p?(v=p,p=w):w<v&&(v=w)}t[r*qe+a]=Math.min(1,(v-p)*3.2)}let n=new Uint8Array(qe*qe*4),s=(r,a)=>i[(a+qe)%qe*qe+(r+qe)%qe];for(let r=0;r<qe;r++)for(let a=0;a<qe;a++){let o=r*qe+a,l=(s(a+1,r)-s(a-1,r))*7,c=(s(a,r+1)-s(a,r-1))*7;n[o*4]=ii.clamp(l*127+128,0,255),n[o*4+1]=ii.clamp(c*127+128,0,255),n[o*4+2]=ii.clamp(i[o]*255,0,255),n[o*4+3]=t[o]*255}return Si=new Zs(n,qe,qe,ni),Si.wrapS=Si.wrapT=Nr,Si.magFilter=Sn,Si.minFilter=Mi,Si.generateMipmaps=!0,Si.anisotropy=4,Si.needsUpdate=!0,Si}var Es=i=>new St(i),km={a:"#888",b:"#ccc",crack:"#000",rim:"#000",scale:.45,bump:.5,crackDark:.5,r0:.5,r1:.9,metal:0,coat:.01,rainbow:0,star:0,env:1};function vn(i={},t={}){let e={...km,...i},n=new kn({metalness:e.metal,clearcoat:e.coat,clearcoatRoughness:.12,vertexColors:!!t.vertexColors,envMapIntensity:e.env,side:t.side??Oi}),s={uN:{value:oh()},uT:ah,uA:{value:Es(e.a)},uB:{value:Es(e.b)},uC:{value:Es(e.crack)},uRim:{value:Es(e.rim)},uScale:{value:e.scale},uBump:{value:e.bump},uCD:{value:e.crackDark},uR:{value:new at(e.r0,e.r1)},uRainbow:{value:e.rainbow},uStar:{value:e.star},uFlash:{value:new St(0,0,0)},uWob:{value:t.wobble??0},uBend:{value:new N},uL1:{value:new Ue},uL2:{value:new at},uHard:{value:0},uPanel:{value:0},uBelly:{value:0}};return n.userData.u=s,n.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 rest; ${t.sphereRest?"attribute vec2 limb;":""} varying vec3 vRest; varying vec3 vRN;
        uniform float uT,uWob; uniform vec3 uBend; uniform vec4 uL1; uniform vec2 uL2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRest = ${t.sphereRest?"position*.85":"rest"}; vRN = ${t.sphereRest,"normal"};
        float hh = max(0., position.y + 1.);
        transformed += uBend * hh * hh * .25;
        ${t.sphereRest?`
        { float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
          if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w));
          else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
          else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75);
          else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }`:""}
        transformed += normal * uWob * sin(uT*6. + position.y*4. + position.x*3.);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vRest; varying vec3 vRN;
        uniform mat3 normalMatrix;
        uniform sampler2D uN; uniform float uT,uScale,uBump,uCD,uRainbow,uStar;
        uniform vec3 uA,uB,uC,uRim,uFlash; uniform vec2 uR; uniform float uHard,uPanel,uBelly; float sScale,sSeam;
        float sH,sK; vec3 sG;`).replace("#include <color_fragment>",`
        vec3 bw = pow(abs(normalize(vRN)), vec3(4.)); bw /= (bw.x+bw.y+bw.z);
        vec3 sp = vRest*uScale;
        vec4 tx = texture2D(uN, sp.zy), ty = texture2D(uN, sp.xz+.37), tz = texture2D(uN, sp.xy+.71);
        sH = tx.b*bw.x + ty.b*bw.y + tz.b*bw.z;
        sK = tx.a*bw.x + ty.a*bw.y + tz.a*bw.z;
        vec2 gx = tx.rg*2.-1., gy = ty.rg*2.-1., gz = tz.rg*2.-1.;
        sG = vec3(0.,gx.y,gx.x)*bw.x + vec3(gy.x,0.,gy.y)*bw.y + vec3(gz.x,gz.y,0.)*bw.z;
        float mixv = smoothstep(.32,.68,sH);
        diffuseColor.rgb = mix(uA,uB,mixv) * mix(1.-uCD, 1., smoothstep(.02,.35,sK));
        // \u304B\u305F\u3055: \u30A6\u30ED\u30B3\u3082\u3088\u3046 / \u6A5F\u68B0: \u30D1\u30CD\u30EB\u306E\u7D99\u304E\u76EE
        sScale = 1.; sSeam = 0.;
        if (uHard > .01) { float a = texture2D(uN, vRest.zy*.95).a*bw.x + texture2D(uN, vRest.xz*.95+.2).a*bw.y + texture2D(uN, vRest.xy*.95+.6).a*bw.z; sScale = smoothstep(.0,.62,a);
          if (uBelly > .01) { float b = smoothstep(.27,.19,abs(vRest.x))*smoothstep(.2,.3,vRest.z)*smoothstep(-.44,-.36,vRest.y)*smoothstep(2.8,2.4,vRest.y)*uBelly; float r = fract(vRest.y*6.5 + vRest.x*vRest.x*3.); float pl = smoothstep(0.,.16,r)*(.62+.38*r); sScale = mix(sScale, pl, b); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*.45 + vec3(.42,.3,.14), b*.8); } diffuseColor.rgb *= mix(1., .34+.8*sScale, uHard); }
        if (uPanel > .01) { vec3 g = abs(fract(vRest*1.55+.5)-.5); vec3 l = smoothstep(.0,.035,g); float ln = mix(1.,l.x,1.-bw.x)*mix(1.,l.y,1.-bw.y)*mix(1.,l.z,1.-bw.z); sSeam = (1.-ln)*uPanel; diffuseColor.rgb *= 1.-.85*sSeam; }
        #ifdef USE_COLOR
          diffuseColor.rgb *= vColor.rgb;
        #endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(uR.x,uR.y,mixv); roughnessFactor = mix(roughnessFactor, .95, uHard*(1.-smoothstep(.0,.9,sScale)));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 gV = normalMatrix * sG;
        normal = normalize(normal - uBump*(gV - dot(gV,normal)*normal));
        if (uHard > .01) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); float hx = dFdx(sScale), hy = dFdy(sScale); vec3 r1 = cross(dy,normal), r2 = cross(normal,dx); float det = dot(dx,r1); vec3 gr = sign(det)*(hx*r1+hy*r2); normal = normalize(abs(det)*normal - (.012*uHard)*gr); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)),0.,1.), 2.5);
        totalEmissiveRadiance += uC * pow(1.-smoothstep(.0,.3,sK), 1.5) * (.75+.35*sin(uT*3.+sH*18.));
        totalEmissiveRadiance += uRim * fr + uFlash + sSeam*vec3(.05,.9,1.3)*(.5+.5*sin(uT*2.+vRest.y*5.))*.8;
        if (uRainbow > 0.) {
          vec3 pal = .55+.5*cos(6.283*(fr*1.1 + sH*.9 + vRest.y*.25 + uT*.08 + vec3(0.,.33,.67)));
          diffuseColor.rgb = mix(diffuseColor.rgb, pal, uRainbow);
          totalEmissiveRadiance += pal*uRainbow*.13;
        }
        if (uStar > 0.) {
          float st = texture2D(uN, sp.xy*7.+.2).b * texture2D(uN, sp.zx*8.3+sp.y*3.).b;
          totalEmissiveRadiance += uStar*vec3(.75,.85,1.)*smoothstep(.45,.5,st)*3.;
          totalEmissiveRadiance += uStar*mix(vec3(.02,.0,.16),vec3(.32,.02,.3),mixv)*.9;
        }`)},n.customProgramCacheKey=()=>"skin"+(t.sphereRest?1:0),n}function oa(i,t,e,n){let s={...km,...t},r=i.userData.u,a=ii.lerp;if(n&&n.chick&&(s.a="#f0a818",s.b="#ffe05a",s.crack="#000",s.rim="#3a2600",s.bump=.15,s.metal=0,s.r0=.7,s.r1=.9,s.coat=0,s.rainbow=0,s.star=0,s.env=.8,s.crackDark=0,s.rim=new St("#3a2600").lerp(new St("#a06bff"),Math.min(1,n.aura*6)),s.coat=Math.min(.9,n.shine*5),s.r0*=1-Math.min(.7,n.shine*4),s.r1*=1-Math.min(.6,n.shine*4),n={hard:Math.min(.6,n.hard*4),shine:0,aura:0}),n){if(s.r0*=1-.75*n.shine,s.r1*=1-.7*n.shine,s.coat=Math.max(s.coat,n.shine),s.env*=1+.3*n.shine,s.bump*=1-.5*n.shine,n.mecha){let o=new St("#8fa0b3");s.a=new St(s.a).lerp(o,.45).multiplyScalar(.7),s.b=new St(s.b).lerp(o,.45),s.metal=1,s.r0=.2,s.r1=.4,s.bump=.08,s.crackDark=0}s.rim=new St(s.rim).lerp(new St("#a06bff"),n.aura*.75),r.uHard.value=a(r.uHard.value,n.mecha?0:n.hard,e),r.uPanel.value=a(r.uPanel.value,n.mecha?1:0,e),r.uBelly.value=a(r.uBelly.value,n.dragon&&i.userData.body?1:0,e)}r.uA.value.lerp(Es(s.a),e),r.uB.value.lerp(Es(s.b),e),r.uC.value.lerp(Es(s.crack).multiplyScalar(s.glow??1),e),r.uRim.value.lerp(Es(s.rim),e),r.uBump.value=a(r.uBump.value,s.bump,e),r.uCD.value=a(r.uCD.value,s.crackDark,e),r.uR.value.x=a(r.uR.value.x,s.r0,e),r.uR.value.y=a(r.uR.value.y,s.r1,e),r.uRainbow.value=a(r.uRainbow.value,s.rainbow,e),r.uStar.value=a(r.uStar.value,s.star,e),i.metalness=a(i.metalness,s.metal,e),i.clearcoat=Math.max(.01,a(i.clearcoat,s.coat,e)),i.envMapIntensity=a(i.envMapIntensity,s.env,e)}var w1=`{ float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
  if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w)); else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
  else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75); else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }`,lh=11;function zm(i){let t=new co,e={uN:{value:oh()},uT:ah,uLen:{value:0},uA:i.uA,uB:i.uB,uL1:i.uL1,uL2:i.uL2,uFlash:i.uFlash};return t.userData.u=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 rest; attribute vec2 limb; uniform float uT,uLen; uniform vec4 uL1; uniform vec2 uL2; varying float vS; varying vec3 vP,vNn; varying float vF;`).replace("#include <begin_vertex>",`vec3 transformed = position; vS = (float(gl_InstanceID)+1.)/${lh}.; vP = rest; vNn = normalize(rest);
        vF = (limb.x > .5 && limb.x < 1.5) ? 1.-smoothstep(.06,.27,rest.z)*(1.-smoothstep(.945,.985,rest.y)) : 1.; ${w1}
        float l = uLen*vF; transformed += normal*l*vS + vec3(sin(uT*2.+position.y*3.)*.02, -.35, 0.)*l*vS*vS;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uN; uniform vec3 uA,uB,uFlash; varying float vS,vF; varying vec3 vP,vNn;`).replace("#include <color_fragment>",`vec3 bw = pow(abs(vNn), vec3(4.)); bw /= (bw.x+bw.y+bw.z); vec3 q = vP*4.2;
        float h = texture2D(uN,q.zy).b*bw.x + texture2D(uN,q.xz+.3).b*bw.y + texture2D(uN,q.xy+.6).b*bw.z;
        if (vF < .15 || h < mix(.3,.6,vS)) discard; diffuseColor.rgb = mix(uA,uB,smoothstep(.42,.6,h)) * mix(.28,1.25,vS*vS*.6+vS*.4) + .015;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uFlash;`)},t}var Tn=[{id:"clay",name:"\u306D\u3093\u3069",a:"#8a4a2c",b:"#b96c42",bump:.45,r0:.55,r1:.85,crackDark:.1,coat:.15},{id:"rock",name:"\u3044\u308F",a:"#4d4a47",b:"#98928a",bump:1.1,r0:.7,r1:.95,crackDark:.75},{id:"iron",name:"\u3066\u3064",a:"#7f8790",b:"#c3cbd2",bump:.28,r0:.18,r1:.42,metal:1,crackDark:.35,env:1.3},{id:"gold",name:"\u304A\u3046\u3054\u3093",a:"#c9820f",b:"#f2b63a",bump:.22,r0:.16,r1:.34,metal:1,crackDark:.2,coat:.2,env:1.25},{id:"crystal",name:"\u30AF\u30EA\u30B9\u30BF\u30EB",a:"#1793c9",b:"#7fe6ff",bump:.3,r0:.03,r1:.12,metal:.25,crackDark:.3,rim:"#39c8ff",crack:"#0b5f8c",coat:1,env:1.9},{id:"magma",name:"\u30DE\u30B0\u30DE",rare:1,a:"#1a1210",b:"#3d2a24",bump:1,r0:.6,r1:.95,crack:"#ff4a08",glow:4.5,crackDark:.6},{id:"aurora",name:"\u30AA\u30FC\u30ED\u30E9",rare:1,a:"#ffffff",b:"#ffffff",bump:.12,r0:.05,r1:.16,metal:.75,crackDark:0,rainbow:1,coat:1,env:1.7},{id:"galaxy",name:"\u30AE\u30E3\u30E9\u30AF\u30B7\u30FC",rare:1,a:"#0a0620",b:"#2c1060",bump:.15,r0:.05,r1:.2,metal:.4,crackDark:0,star:1,rim:"#8a4dff",coat:1,env:1.2}];function ch(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=Hm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Hm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?zn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Wm=new Float64Array(1),Vm=new Int32Array(Wm.buffer);function Xm(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),u=0;for(let w of n){let x=w.itemSize;for(let S=0;S<r;S++)for(let I=0;I<x;I++){let A=Math.trunc(w.getComponent(S,I)*l+c)+0;h[S*s+u+I]=A===A?A:.5}u+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),b=0;for(let w=0;w<a;w++){let x=e?e.getX(w):w,S=v[x];if(S===4294967295){let I=x*s,A=-2128831035;for(let O=0;O<s;O++)Wm[0]=h[I+O],A^=Vm[0]^Vm[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let U=A&d;for(;;){let O=p[U];if(O===4294967295){m[b]=x,S=b++,p[U]=x;break}let D=O*s,C=!0;for(let L=0;L<s;L++)if(h[D+L]!==h[I+L]){C=!1;break}if(C){S=v[O];break}U=U+1&d}v[x]=S}g[w]=S}let M=m.subarray(0,b),y=new Map,R=i.clone();for(let w in i.attributes)R.setAttribute(w,Gm(i.attributes[w],M,y));for(let w in i.morphAttributes)R.morphAttributes[w]=i.morphAttributes[w].map(x=>Gm(x,M,y));return R.setIndex(b>65535?new Ys(g.buffer,1):new qs(g,1)),R}function Gm(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var qm=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function As(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function la(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=u=>u*u*(3-2*u),o=a(i-n),l=a(t-s),c=a(e-r),h=(u,f,d)=>u+(f-u)*d;return h(h(h(As(n,s,r),As(n+1,s,r),o),h(As(n,s+1,r),As(n+1,s+1,r),o),l),h(h(As(n,s,r+1),As(n+1,s,r+1),o),h(As(n,s+1,r+1),As(n+1,s+1,r+1),o),l),c)}var he=(i,t,e)=>({c:i,r:Array.isArray(t)?t:[t,t,t],col:e}),Yt=(i,t,e,n,s)=>({a:i,b:t,ra:e,rb:n,col:s}),wi=(...i)=>i.flatMap(t=>[t,t.c?{...t,c:[-t.c[0],t.c[1],t.c[2]]}:{...t,a:[-t.a[0],t.a[1],t.a[2]],b:[-t.b[0],t.b[1],t.b[2]]}]);function hh(i,t,e,n){if(i.c){let u=t-i.c[0],f=e-i.c[1],d=n-i.c[2],p=i.r,v=Math.hypot(u/p[0],f/p[1],d/p[2]),m=Math.hypot(u/(p[0]*p[0]),f/(p[1]*p[1]),d/(p[2]*p[2]));return m<1e-6?-Math.min(...p):v*(v-1)/m}let s=i.b[0]-i.a[0],r=i.b[1]-i.a[1],a=i.b[2]-i.a[2],o=t-i.a[0],l=e-i.a[1],c=n-i.a[2],h=Math.max(0,Math.min(1,(o*s+l*r+c*a)/(s*s+r*r+a*a)));return Math.hypot(o-s*h,l-r*h,c-a*h)-(i.ra+(i.rb-i.ra)*h)}function cr({prims:i,k:t=.25,carve:e=[],rough:n=0,rf:s=2.5,res:r=54}){let a=[9,9,9],o=[-9,-9,-9];for(let C of i)for(let L=0;L<3;L++){let B=C.c?[[C.c[L],C.r[L]]]:[[C.a[L],C.ra],[C.b[L],C.rb]];for(let[k,Z]of B)a[L]=Math.min(a[L],k-Z),o[L]=Math.max(o[L],k+Z)}let l=.12+n;for(let C=0;C<3;C++)a[C]-=l,o[C]+=l;let c=Math.max(o[0]-a[0],o[1]-a[1],o[2]-a[2])/r,h=Math.ceil((o[0]-a[0])/c)+1,u=Math.ceil((o[1]-a[1])/c)+1,f=Math.ceil((o[2]-a[2])/c)+1,d=(C,L,B)=>{let k=9;for(let Z of i)k=qm(k,hh(Z,C,L,B),t);for(let Z of e)k=-qm(-k,hh(Z,C,L,B),.06);return n&&(k+=(la(C*s+9,L*s+9,B*s+9)-.5+(la(C*s*2.3+5,L*s*2.3+5,B*s*2.3+5)-.5)*.5)*n*2),k},p=new Float32Array(h*u*f),v=(C,L,B)=>C+h*(L+u*B);for(let C=0;C<f;C++)for(let L=0;L<u;L++)for(let B=0;B<h;B++)p[v(B,L,C)]=d(a[0]+B*c,a[1]+L*c,a[2]+C*c);let m=new Int32Array(h*u*f).fill(-1),g=[],b=[],M=[0,1,2,3,4,5,6,7].map(C=>[C&1,C>>1&1,C>>2&1]),y=[];for(let C=0;C<8;C++)for(let L of[1,2,4])C&L||y.push([C,C|L]);for(let C=0;C<f-1;C++)for(let L=0;L<u-1;L++)for(let B=0;B<h-1;B++){let k=M.map(([Nt,Y,ft])=>p[v(B+Nt,L+Y,C+ft)]),Z=0;for(let Nt of k)Nt<0&&Z++;if(Z===0||Z===8)continue;let X=0,tt=0,ut=0,dt=0;for(let[Nt,Y]of y)if(k[Nt]<0!=k[Y]<0){let ft=k[Nt]/(k[Nt]-k[Y]),Ct=M[Nt],zt=M[Y];X+=Ct[0]+(zt[0]-Ct[0])*ft,tt+=Ct[1]+(zt[1]-Ct[1])*ft,ut+=Ct[2]+(zt[2]-Ct[2])*ft,dt++}m[v(B,L,C)]=g.length/3,g.push(a[0]+(B+X/dt)*c,a[1]+(L+tt/dt)*c,a[2]+(C+ut/dt)*c)}let R=(C,L,B,k,Z)=>{C<0||L<0||B<0||k<0||(Z?b.push(C,B,L,C,k,B):b.push(C,L,B,C,B,k))};for(let C=1;C<f-1;C++)for(let L=1;L<u-1;L++)for(let B=1;B<h-1;B++){let k=p[v(B,L,C)]<0;k!==p[v(B+1,L,C)]<0&&R(m[v(B,L-1,C-1)],m[v(B,L,C-1)],m[v(B,L,C)],m[v(B,L-1,C)],!k),k!==p[v(B,L+1,C)]<0&&R(m[v(B-1,L,C-1)],m[v(B-1,L,C)],m[v(B,L,C)],m[v(B,L,C-1)],!k),k!==p[v(B,L,C+1)]<0&&R(m[v(B-1,L-1,C)],m[v(B,L-1,C)],m[v(B,L,C)],m[v(B-1,L,C)],!k)}let w=g.length/3,x=new Float32Array(g),S=new Float32Array(w*3),I=new Float32Array(w*3),A=c*.5,U=new St,O=new St;for(let C=0;C<w;C++){let L=x[C*3],B=x[C*3+1],k=x[C*3+2],Z,X,tt;for(let dt=0;dt<2;dt++){let Nt=d(L,B,k);Z=d(L+A,B,k)-d(L-A,B,k),X=d(L,B+A,k)-d(L,B-A,k),tt=d(L,B,k+A)-d(L,B,k-A);let Y=Math.hypot(Z,X,tt)||1;if(Z/=Y,X/=Y,tt/=Y,dt===0){let ft=Math.max(-c,Math.min(c,Nt))*.8;L-=Z*ft,B-=X*ft,k-=tt*ft}}x[C*3]=L,x[C*3+1]=B,x[C*3+2]=k,S[C*3]=Z,S[C*3+1]=X,S[C*3+2]=tt;let ut=0;U.setRGB(0,0,0);for(let dt of i){let Nt=Math.exp(-Math.max(0,hh(dt,L,B,k))*34);O.set(dt.col||"#ffffff"),U.r+=O.r*Nt,U.g+=O.g*Nt,U.b+=O.b*Nt,ut+=Nt}U.multiplyScalar(1/ut);for(let dt of e){let Nt=hh(dt,L,B,k);Nt<.03&&U.lerp(O.set(dt.col||"#3a0710"),Math.min(1,(.03-Nt)*30))}I[C*3]=U.r,I[C*3+1]=U.g,I[C*3+2]=U.b}let D=new Ne;return D.setAttribute("position",new Xe(x,3)),D.setAttribute("normal",new Xe(S,3)),D.setAttribute("color",new Xe(I,3)),D.setAttribute("rest",D.attributes.position),D.setIndex(b),D}var wf=new Map;function T1(i){if(wf.has(i))return wf.get(i);let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4efe4",e.fillRect(0,0,512,256);let n=128,s=128;e.strokeStyle="rgba(190,40,30,.35)",e.lineWidth=1;for(let c=0;c<26;c++){let h=Math.random()*6.28,u=118;e.beginPath(),e.moveTo(n+Math.cos(h)*u,s+Math.sin(h)*u);for(let f=1;f<6;f++){u-=9;let d=h+(Math.random()-.5)*.25;e.lineTo(n+Math.cos(d)*u,s+Math.sin(d)*u)}e.stroke()}let r=new St(i),a=c=>"#"+r.clone().multiplyScalar(c).getHexString(),o=e.createRadialGradient(n,s,8,n,s,52);o.addColorStop(0,a(.5)),o.addColorStop(.45,a(1.25)),o.addColorStop(.85,a(.75)),o.addColorStop(1,"#120a06"),e.fillStyle=o,e.beginPath(),e.arc(n,s,52,0,7),e.fill();for(let c=0;c<90;c++){let h=c/90*6.283;e.strokeStyle=c%2?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.beginPath(),e.moveTo(n+Math.cos(h)*20,s+Math.sin(h)*20),e.lineTo(n+Math.cos(h)*47,s+Math.sin(h)*47),e.stroke()}e.fillStyle="#050303",e.beginPath(),e.arc(n,s,24,0,7),e.fill();let l=new Js(t);return l.colorSpace=bn,l.anisotropy=4,wf.set(i,l),l}var E1=i=>(i.setAttribute("rest",i.attributes.position),i);function Ef(i,t,e,n=.3){let s=new Ge,r=new ne(new ln(i,32,24),new kn({map:T1(t),roughness:.25,clearcoat:1,clearcoatRoughness:.03}));s.add(r);let a=new St("#ffffff"),o=E1(new ln(i*1.09,28,14,0,Math.PI*2,0,Math.PI/2));o.setAttribute("color",new Xe(new Float32Array(o.attributes.position.count*3).fill(a.r),3));let l=new ne(o,e),c=new ne(o,e);return s.add(l,c),l.castShadow=!0,s.userData.lid=(h,u=0)=>{l.rotation.set(.12-h*.62,0,0),c.rotation.set(Math.PI-.04+h*.6,0,0),s.children[1].rotation.z=-u*n*h},s.userData.ball=r,s.userData.lid(1,0),s}var uh=new kn({color:"#f3e8cf",roughness:.35,clearcoat:.6});function Ym(i){let t=new Ge,e=new ne(new ln(i,24,16),new yi({color:"#2a0508",roughness:.35}));e.scale.set(1,1,.3),t.add(e);for(let n of[-1,1]){let s=new ne(new hi(i*.17,i*.55,10),uh);s.position.set(n*i*.5,i*.6,i*.25),s.rotation.x=Math.PI,t.add(s)}return t}function A1(i,t,e,n,s,r){let a=new ne(new hi(n,s,10),uh);return a.position.set(i,t,e),r||(a.rotation.x=Math.PI),a.castShadow=!0,a}var Fo=[{id:"slime",el:"\u307F\u305A",elT:"zig",name:"\u30D7\u30EB\u30C9\u30ED",weak:"arm",atk:["rush","wave"],size:1.05,glow:"#58ff4a",skin:{a:"#8fbf7a",b:"#ffffff",bump:.1,r0:.04,r1:.14,crackDark:0,rim:"#2c9a22",coat:1,env:1.3},wob:.035,body:()=>({k:.5,prims:[he([0,.75,0],[1,.85,.95],"#2fae2a"),he([0,1.45,-.05],[.5,.45,.5],"#6be04a"),he([0,.16,0],[1.3,.24,1.2],"#1d8a24"),...wi(he([.95,.2,.6],.3,"#1d8a24"),he([1.25,.12,-.2],.24,"#1d8a24")),Yt([0,1.7,0],[.15,2.1,-.1],.2,.06,"#9cf26a")],carve:[he([0,.62,1],[.5,.2,.35],"#0c3a10")]}),eyes:[[.36,1.18,.78,.23]],iris:"#ffd21f",teeth:[[.28,.74,.93,.07,.17,0],[.13,.5,.98,.06,.13,1]]},{id:"golem",el:"\u3044\u308F",elT:"hold",name:"\u30A4\u30EF\u30B4\u30ED\u30F3",weak:"head",atk:["wave","shot"],size:1.1,glow:"#ffa63d",skin:{a:"#6f6a64",b:"#ffffff",bump:1.2,r0:.7,r1:1,crackDark:.8,scale:.55,crack:"#5a2400"},wob:0,body:()=>({k:.12,rough:.14,rf:2.2,prims:[he([0,1.25,0],[.95,.8,.7],"#8b8278"),he([0,2,.15],[.52,.45,.48],"#a0968a"),he([0,1.95,.5],[.45,.14,.2],"#6d655d"),...wi(he([.85,1.75,0],[.45,.35,.45],"#5f7a3c"),Yt([.42,.8,0],[.5,.25,.1],.33,.38,"#7a7168"))],carve:[he([0,1.7,.62],[.3,.08,.3],"#1a0d06")]}),eyes:[[.22,2.1,.63,.15]],iris:"#ff8a1a",arm:{at:[1.1,1.7,.05],d:{k:.12,rough:.14,rf:2.4,res:40,prims:[Yt([0,0,0],[.35,-.6,.1],.28,.24,"#8b8278"),he([.42,-1.05,.2],[.46,.44,.46],"#97897a")]}}},{id:"crab",el:"\u307F\u305A",elT:"zig",name:"\u30AC\u30B6\u30DF\u30AA\u30FC",weak:"leg",atk:["rush","wave","rush"],size:1.15,glow:"#ff6a3d",skin:{a:"#9a8a80",b:"#ffffff",bump:.45,r0:.22,r1:.5,crackDark:.3,scale:.7,coat:.8},wob:0,body:()=>({k:.12,rough:.03,rf:5,res:66,prims:[he([0,.95,0],[1.05,.48,.75],"#c22a16"),he([0,.72,.1],[.85,.35,.65],"#e9b48a"),...wi(Yt([.35,1.3,-.1],[.45,1.65,-.2],.16,.02,"#f2c19a"),Yt([.8,1.15,-.1],[1.1,1.45,-.2],.15,.02,"#f2c19a"),Yt([.28,1.1,.6],[.34,1.5,.75],.09,.08,"#c22a16"),Yt([.8,.8,.2],[1.5,1.05,.35],.13,.1,"#b02211"),Yt([1.5,1.05,.35],[1.8,.05,.5],.1,.03,"#7c1409"),Yt([.8,.8,-.1],[1.55,1.15,-.25],.13,.1,"#b02211"),Yt([1.55,1.15,-.25],[1.95,.05,-.35],.1,.03,"#7c1409"),Yt([.7,.8,-.4],[1.3,1.1,-.8],.13,.1,"#b02211"),Yt([1.3,1.1,-.8],[1.6,.05,-1.1],.1,.03,"#7c1409"))],carve:[he([0,.78,.8],[.28,.1,.25])]}),eyes:[[.34,1.58,.78,.15]],iris:"#35e0c8",teeth:[[.12,.84,.76,.05,.14,0]],arm:{at:[.85,1,.55],d:{k:.1,rough:.03,rf:5,res:46,prims:[Yt([0,0,0],[.45,.05,.45],.16,.15,"#b02211"),he([.5,.3,.75],[.33,.36,.4],"#d43420"),Yt([.66,.5,.95],[.42,1,1.25],.2,.05,"#e9b48a"),Yt([.35,.45,.95],[.08,.85,1.2],.15,.04,"#e9b48a")]}}},{id:"mush",el:"\u3069\u304F",elT:"circ",name:"\u30C9\u30AF\u30DE\u30C3\u30B7\u30E5",weak:"tail",atk:["shot","rush"],size:1.1,glow:"#c86bff",skin:{a:"#a39a96",b:"#ffffff",bump:.35,r0:.35,r1:.7,crackDark:.12,scale:.6,coat:.35,rim:"#1c0826"},wob:.012,body:()=>({k:.14,res:62,prims:[Yt([0,.35,0],[0,1.3,0],.62,.5,"#e6d6b8"),he([0,1.75,0],[1.25,.62,1.2],"#7a1fa0"),he([0,1.42,0],[1.05,.16,1],"#d9c3e0"),...wi(he([.45,2.1,.72],[.22,.14,.18],"#f5e9a0"),he([.95,1.85,.45],[.2,.17,.2],"#f5e9a0"),he([.5,2.25,-.3],[.2,.12,.2],"#f5e9a0"),Yt([.35,.2,.1],[.45,.1,.35],.22,.2,"#b79e77")),he([0,2.34,.2],[.24,.1,.24],"#f5e9a0")],carve:[he([0,.6,.66],[.27,.15,.28])]}),eyes:[[.24,1.02,.47,.17]],iris:"#ff3b6b",teeth:[[.15,.72,.6,.05,.14,0],[0,.72,.63,.05,.12,0]],arm:{at:[.55,.95,.1],d:{k:.12,res:34,prims:[Yt([0,0,0],[.5,-.1,.25],.15,.13,"#e6d6b8"),he([.62,-.08,.35],.22,"#7a1fa0")]}}},{id:"gyoro",el:"\u3084\u307F",elT:"hold",name:"\u30AE\u30E7\u30ED\u30EA\u30F3",weak:"arm",atk:["rush","shot","wave"],size:1.15,glow:"#6aa8ff",skin:{a:"#8b8fae",b:"#ffffff",bump:.75,r0:.4,r1:.75,crackDark:.45,scale:.9,rim:"#0a1440",coat:.3},wob:.006,body:()=>({k:.2,rough:.035,rf:5,res:60,prims:[he([0,1.2,0],[.95,1,.85],"#2b4fb0"),he([0,.85,.3],[.68,.6,.62],"#a9b8d8"),he([0,1.62,.58],[.56,.52,.32],"#24408f"),...wi(Yt([.5,1.95,-.05],[1,2.35,0],.22,.14,"#e0d3b0"),Yt([1,2.35,0],[.95,2.85,.15],.14,.02,"#f0e6c8"),Yt([.45,.4,.05],[.5,.15,.3],.3,.26,"#223a80"))],carve:[he([0,.82,.92],[.5,.2,.4])]}),eyes:[[0,1.62,.66,.4]],iris:"#ff5a1f",teeth:[[.34,.95,.82,.07,.2,0],[.14,.99,.93,.06,.16,0],[.24,.66,.86,.06,.17,1]],arm:{at:[.9,1.3,.1],d:{k:.14,rough:.03,rf:5,res:40,prims:[Yt([0,0,0],[.45,-.45,.2],.22,.2,"#2b4fb0"),he([.52,-.62,.32],.27,"#223a80"),Yt([.5,-.7,.5],[.45,-.85,.75],.09,.02,"#f0e6c8"),Yt([.68,-.66,.45],[.72,-.8,.7],.09,.02,"#f0e6c8")]}}},{id:"dragon",el:"\u307B\u306E\u304A",elT:"circ",name:"\u30DE\u30B0\u30DE\u30C9\u30E9\u30B4\u30F3",weak:"head",atk:["shot","wave","rush","shot"],size:1.35,boss:1,glow:"#ff5a10",skin:{a:"#7a6a66",b:"#ffffff",bump:1.1,r0:.45,r1:.85,crackDark:.6,scale:.55,crack:"#ff4306",glow:3.5,rim:"#2a0600"},wob:0,body:()=>({k:.16,rough:.05,rf:4,res:78,prims:[he([0,1.05,-.1],[.78,.85,.75],"#4a2420"),he([0,.95,.3],[.55,.65,.5],"#a8603a"),Yt([0,1.6,.05],[0,2.3,.3],.42,.33,"#4a2420"),he([0,2.5,.45],[.45,.38,.5],"#54281f"),he([0,2.42,.9],[.32,.22,.42],"#54281f"),he([0,2.16,.78],[.28,.12,.42],"#8a4a30"),...wi(Yt([.28,2.75,.25],[.55,3.2,-.2],.13,.03,"#e8d0a0"),Yt([.36,2.5,.2],[.75,2.6,-.15],.1,.02,"#e8d0a0"),Yt([.24,2.66,.75],[.36,2.72,.5],.1,.07,"#3a1a16"),Yt([.5,.6,.1],[.62,.2,.35],.35,.27,"#3f1f1b"),Yt([.55,.12,.5],[.58,.06,.75],.1,.03,"#e8d0a0"),Yt([.75,.12,.45],[.84,.06,.68],.09,.03,"#e8d0a0")),Yt([0,2.85,.2],[0,3.1,0],.12,.02,"#ff7a30"),Yt([0,2.3,-.1],[0,2.5,-.4],.14,.02,"#ff7a30"),Yt([0,1.8,-.5],[0,2,-.85],.15,.02,"#ff7a30"),Yt([0,.6,-.6],[.6,.3,-1.3],.38,.2,"#4a2420"),Yt([.6,.3,-1.3],[1.35,.5,-1.4],.2,.04,"#4a2420")],carve:[he([0,2.27,1.05],[.26,.06,.45],"#ff5a10")]}),eyes:[[.3,2.68,.8,.16]],iris:"#ffd400",teeth:[[.2,2.24,1.12,.04,.13,0],[.09,2.24,1.24,.035,.11,0],[.16,2.28,1.02,.035,.1,1]],arm:{at:[.68,1.45,.25],d:{k:.1,rough:.04,rf:4,res:36,prims:[Yt([0,0,0],[.3,-.35,.3],.2,.16,"#4a2420"),Yt([.3,-.4,.4],[.24,-.5,.65],.08,.02,"#e8d0a0"),Yt([.4,-.35,.4],[.42,-.45,.65],.08,.02,"#e8d0a0")]}},wings:1}];function R1(){let t=cr({k:.08,res:52,prims:[[[0,0,0],[.9,.95,-.25],.1,.07],[[.9,.95,-.25],[2.1,.75,-.5],.07,.02],[[.9,.95,-.25],[1.75,-.15,-.45],.06,.02],[[.9,.95,-.25],[1.05,-.55,-.35],.06,.02]].map(([a,o,l,c])=>Yt(a,o,l,c,"#4a2420"))}),e=[[2.1,.75,-.5],[1.8,.35,-.42],[1.75,-.15,-.45],[1.35,-.15,-.36],[1.05,-.55,-.35],[.6,-.3,-.2],[0,-.35,0],[0,0,0]],n=[.9,.95,-.25],s=[];e.forEach(a=>n.push(...a));for(let a=1;a<e.length;a++)s.push(0,a,a+1);let r=new Ne;return r.setAttribute("position",new ae(n,3)),r.setIndex(s),r.computeVertexNormals(),{bone:t,skin:r}}var Tf=new Map;function Zm(i){if(Tf.has(i))return Tf.get(i);let t=Fo[i],e=vn(t.skin,{vertexColors:!0,wobble:t.wob});e.userData.u.uC.value.multiplyScalar(t.skin.glow??1);let n=new Ge,s=new Ge;n.add(s);let r=(f,d)=>{let p=new ne(f,e);return p.castShadow=p.receiveShadow=!0,d.add(p),p};r(cr(t.body()),s);let a=vn({...t.skin,a:"#555",b:"#777",crack:"#000"});a.color.set("#ffffff");{let f=new St(t.body().prims[0].col);a.userData.u.uA.value.copy(f).multiplyScalar(.6),a.userData.u.uB.value.copy(f)}let o=[];for(let[f,d,p,v]of t.eyes)for(let m of f?[-1,1]:[0]){let g=Ef(v,t.iris,a,.35);g.position.set(f*m,d,p),g.userData.side=m,g.userData.lid(.8,m),s.add(g),o.push(g)}for(let[f,d,p,v,m,g]of t.teeth||[])for(let b of f?[-1,1]:[1])s.add(A1(f*b,d,p,v,m,g));let l=[];if(t.arm){let f=cr(t.arm.d);for(let d of[1,-1]){let p=new Ge;p.position.set(t.arm.at[0]*d,t.arm.at[1],t.arm.at[2]),p.scale.x=d,r(f,p),s.add(p),l.push(p)}}let c=[];if(t.wings){let f=R1(),d=new kn({color:"#8f2410",roughness:.55,side:cn,emissive:"#5a1000",emissiveIntensity:.7});for(let p of[1,-1]){let v=new Ge;v.position.set(.35*p,1.75,-.4),v.scale.x=p,r(f.bone,v);let m=new ne(f.skin,d);m.castShadow=!0,v.add(m),s.add(v),c.push(v)}}s.scale.setScalar(t.size);let h=new ci().setFromObject(s),u={def:t,group:n,inner:s,mat:e,lid:a,eyes:o,arms:l,wings:c,height:h.max.y};return Tf.set(i,u),u}var Af=(i,t,e)=>new N(i,t,e),C1=i=>(i.setAttribute("rest",i.attributes.position),i);function $m(i,t,e,n=0){let s=new Fi(i.map(u=>Af(...u))),r=26,a=12,o=[],l=[],c=s.computeFrenetFrames(r,!1);for(let u=0;u<=r;u++){let f=u/r,d=s.getPointAt(f),p=ii.lerp(t,e,f**.85)*(1+(n?.09*Math.max(0,Math.sin(f*n*6.283))*(1-f):0));for(let v=0;v<a;v++){let m=v/a*6.283,g=d.clone().addScaledVector(c.normals[u],Math.cos(m)*p).addScaledVector(c.binormals[u],Math.sin(m)*p);o.push(g.x,g.y,g.z)}}for(let u=0;u<r;u++)for(let f=0;f<a;f++){let d=u*a+f,p=u*a+(f+1)%a;l.push(d,p,d+a,p,p+a,d+a)}let h=new Ne;return h.setAttribute("position",new ae(o,3)),h.setIndex(l),h.computeVertexNormals(),C1(h)}function P1(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#3a0d02",t.fillRect(0,0,256,128);let e=t.createRadialGradient(64,64,3,64,64,42);e.addColorStop(0,"#fff2a0"),e.addColorStop(.45,"#ffb300"),e.addColorStop(.85,"#d63a00"),e.addColorStop(1,"#3a0d02"),t.fillStyle=e,t.beginPath(),t.arc(64,64,42,0,7),t.fill();for(let s=0;s<60;s++){let r=s/60*6.283;t.strokeStyle=s%2?"rgba(255,240,160,.3)":"rgba(90,10,0,.35)",t.beginPath(),t.moveTo(64+Math.cos(r)*9,64+Math.sin(r)*9),t.lineTo(64+Math.cos(r)*40,64+Math.sin(r)*40),t.stroke()}t.fillStyle="#080200",t.beginPath(),t.ellipse(64,64,6.5,36,0,0,7),t.fill();let n=new Js(i);return n.colorSpace=bn,new kn({map:n,emissiveMap:n,emissive:"#ffffff",emissiveIntensity:.75,roughness:.15,clearcoat:1})}function Jm(i,t){let e=new Ge,n=new Ge,s=(c,h,u=e)=>{let f=new ne(c,h);return f.castShadow=!0,u.add(f),f};s(cr({k:.11,res:76,prims:[he([0,.1,-.08],[.31,.27,.36]),Yt([0,.08,.15],[0,0,.74],.22,.135),he([0,.05,.82],[.135,.095,.12]),Yt([0,.2,.3],[0,.11,.8],.07,.04),Yt([0,.3,.2],[0,.36,-.35],.07,.07),Yt([0,-.05,-.15],[0,-.28,-.42],.25,.3),...wi(Yt([.13,.175,.5],[.285,.27,.14],.045,.062),Yt([.285,.27,.14],[.47,.35,-.3],.058,.008),he([.235,-.06,.05],[.13,.17,.27]),Yt([.14,-.05,.3],[.1,-.07,.8],.075,.05),he([.085,.115,.86],[.05,.045,.06]),Yt([.3,.02,-.12],[.66,.16,-.52],.1,.012),Yt([.3,-.12,-.12],[.62,-.1,-.5],.09,.012),Yt([.26,-.24,-.1],[.48,-.36,-.4],.075,.012))],carve:[...wi(he([.09,.115,.93],[.022,.024,.045]),he([.262,.135,.3],[.06,.05,.1])),he([0,-.27,.62],[.13,.15,.5])]}),i),n.position.set(0,-.13,0),e.add(n),s(cr({k:.08,res:56,prims:[Yt([0,-.05,.02],[0,-.06,.66],.15,.075),...wi(Yt([.19,0,0],[.085,-.035,.7],.085,.05)),Yt([0,-.1,.6],[0,-.27,.5],.05,.01),...wi(Yt([.15,-.08,.2],[.24,-.22,.05],.06,.01))],carve:[he([0,.07,.42],[.075,.085,.36])]}),i,n);let r=new yi({color:"#7c1018",roughness:.35}),a=s(new ln(1,16,10),r,n);a.scale.set(.06,.022,.3),a.position.set(0,-.005,.38);let o=s(new ln(1,16,10),new yi({color:"#26040a",roughness:.6}));o.scale.set(.15,.08,.3),o.position.set(0,-.11,.2);let l=(c,h,u,f,d,p,v)=>{let m=s(new hi(f,d,8),uh,v);m.position.set(c,h,u),m.rotation.set(p?.12:Math.PI-.12,0,0)};for(let c of[-1,1]){[[.085,.84,.022,.1],[.122,.74,.03,.17],[.14,.62,.02,.085],[.152,.52,.023,.11],[.165,.42,.018,.075],[.18,.32,.018,.07]].forEach(([u,f,d,p])=>l(u*c,-.115-p*.28,f,d,p,!1,e)),[[.065,.7,.024,.12],[.1,.58,.018,.075],[.12,.46,.018,.075],[.14,.34,.016,.06]].forEach(([u,f,d,p])=>l(u*c,.02+p*.3,f,d,p,!0,n));let h=s(new ln(.07,24,18),e.userData.eye||=P1());h.position.set(.212*c,.14,.305),h.rotation.set(-.02,c*.75,0),h.scale.set(1,.85,1.05),s($m([[.17*c,.3,-.12],[.27*c,.52,-.34],[.36*c,.68,-.72],[.36*c,.92,-1.1]],.1,.008,7),t),s($m([[.27*c,.18,-.22],[.44*c,.24,-.46],[.54*c,.24,-.76]],.065,.006,5),t)}return e.userData.jaw=n,e}function Km(){let i=[0,0,0],t=[.95,1.05,-.28],e=[[2.55,1,-.62],[2.3,.1,-.66],[1.7,-.55,-.58],[.95,-.85,-.42]],n=[.05,-.5,-.05],s=cr({k:.06,res:84,prims:[Yt(i,[.35,.72,-.2],.12,.085),Yt([.35,.72,-.2],t,.085,.07),Yt(t,[1.02,1.36,-.16],.05,.008),...e.flatMap(d=>{let p=[(t[0]+d[0])/2+.06,(t[1]+d[1])/2+.16,(t[2]+d[2])/2-.06];return[Yt(t,p,.052,.038),Yt(p,d,.038,.01)]})]}),r=[],a=[],o=[],l=12,c=10,h=d=>Af(...d),u=(d,p)=>{if(d===4)return h([.35,.72,-.2]).lerp(h(n),p);let v=h(e[d]),m=h(t).lerp(v,.5).add(Af(.06,.16,-.06)),g=h(t);return new Ks(g,m.multiplyScalar(2).sub(g.clone().add(v).multiplyScalar(.5)),v).getPoint(p)};for(let d=0;d<4;d++){let p=r.length/3;for(let v=0;v<=l;v++)for(let m=0;m<=c;m++){let g=m/c,b=1-.24*Math.sin(Math.PI*g),M=v/l*b,y=u(d,M).lerp(u(d+1,M),g);y.z-=Math.sin(Math.PI*g)*.1*M,r.push(y.x,y.y,y.z);let R=Math.min(1,.35+Math.sin(Math.PI*g)*.75),w=R*(.65+.45*M);a.push(w,w*.9,w*.85)}for(let v=0;v<l;v++)for(let m=0;m<c;m++){let g=p+v*(c+1)+m;o.push(g,g+1,g+c+1,g+1,g+c+2,g+c+1)}}let f=new Ne;return f.setAttribute("position",new ae(r,3)),f.setAttribute("color",new ae(a,3)),f.setIndex(o),f.computeVertexNormals(),{bone:s,skin:f}}var Yn=["head","arm","leg","tail"],Nn=[...Yn,"neck","back","body"],hr={head:{name:"\u3042\u305F\u307E",at:[0,.9,.35],yaw:0,ang:90},arm:{name:"\u3046\u3067",at:[.98,.1,.15],yaw:0,ang:0},leg:{name:"\u3042\u3057",at:[.44,-.85,.2],yaw:0,ang:-45},neck:{name:"\u304F\u3073",at:[0,.68,.73],yaw:.35},back:{name:"\u305B\u306A\u304B",at:[0,.3,-.95],yaw:2.75},body:{name:"\u3069\u3046\u305F\u3044",at:[0,-.1,.98],yaw:.25},tail:{name:"\u3057\u3063\u307D",at:[0,-.3,-.95],yaw:2.55,ang:45}},ha={long:"\u306A\u304C\u304F",wide:"\u3075\u3068\u304F",circ:"\u307F\u304C\u304F",zig:"\u3075\u308F\u3075\u308F"},Rf={long:"\u306F\u3084\u3055",wide:"\u30D1\u30EF\u30FC",circ:"\u307C\u3046\u304E\u3087",zig:"\u304B\u3044\u3072"},pn={egg:{name:"\u3072\u3088\u3053",r:{},f:["cface","cfeet","ctuft"],move:"\u3074\u3088\u3074\u3088 \u30E9\u30C3\u30B7\u30E5"},dragon:{name:"\u30C9\u30E9\u30B4\u30F3",r:{wide:1,circ:1},f:["dhead","wings","claws","feet","spikes"],move:"\u30C9\u30E9\u30B4\u30F3 \u30CE\u30F4\u30A1",atk:1.15,hp:1.1},mecha:{name:"\u30E1\u30AB",r:{long:1,circ:1},f:["antenna","bolts","cannon","visor"],move:"\u30AE\u30AC \u30AD\u30E3\u30CE\u30F3",hp:1.25},bug:{name:"\u30E0\u30B7",r:{long:1,circ:1,zig:1},f:["feelers","jaws","sting","feet"],move:"\u3069\u304F\u3070\u308A \u308C\u3093\u3060",spd:1.2},golem:{name:"\u30B4\u30FC\u30EC\u30E0",r:{wide:1,circ:1,zig:1},f:["rocks","fists"],move:"\u30E1\u30AC\u30C8\u30F3 \u30E9\u30C3\u30B7\u30E5",hp:1.3},giant:{name:"\u304D\u3087\u3058\u3093",r:{wide:1},f:["fists","horn"],move:"\u3058\u3057\u3093 \u30D1\u30F3\u30C1",atk:1.2},beast:{name:"\u3051\u3082\u306E",r:{zig:1,wide:1},f:["ears","claws","feet"],move:"\u3057\u3063\u3077\u3046 \u30AF\u30ED\u30FC",spd:1.15,atk:1.05},bird:{name:"\u30C8\u30EA",r:{zig:1,long:1},f:["beak","crest","fwings","feet"],move:"\u30CF\u30EA\u30B1\u30FC\u30F3 \u30C0\u30A4\u30D6",spd:1.25},youkai:{name:"\u3088\u3046\u304B\u3044",r:{zig:1},f:["ears","orbs","flame","claws"],move:"\u304D\u3064\u306D\u3073 \u3089\u3093\u3076",atk:1.1,spd:1.1},akuma:{name:"\u3042\u304F\u307E",r:{long:1,wide:1},f:["horns","wings","sting","claws"],move:"\u30C0\u30FC\u30AF \u30CE\u30F4\u30A1",atk:1.25},spirit:{name:"\u305B\u3044\u308C\u3044",r:{zig:1,circ:1},f:["halo","orbs"],move:"\u307B\u3057\u306E \u3044\u306E\u308A",hp:1.1,atk:1.1},serpent:{name:"\u3060\u3044\u3058\u3083",r:{long:1},f:["spikes","jaw","horns"],move:"\u305F\u3064\u307E\u304D \u30C6\u30FC\u30EB",spd:1.2},slime:{name:"\u30B9\u30E9\u30A4\u30E0",r:{circ:1},f:["bubbles"],move:"\u3077\u308B\u3077\u308B \u30B9\u30C8\u30FC\u30E0",hp:1.2}},dh=Object.keys(ha);function mh(i){let t=Math.hypot(...dh.map(e=>i[e]))||1;return Object.entries(pn).slice(1).map(([e,n])=>{let s=Math.hypot(...Object.values(n.r));return[e,dh.reduce((r,a)=>r+i[a]/t*((n.r[a]||0)/s),0)]}).sort((e,n)=>n[1]-e[1])}function jm(i){return dh.reduce((t,e)=>t+i[e],0)<5?"egg":mh(i)[0][0]}function Cf(i,t){let e=pn[i].r,n=dh.reduce((r,a)=>r+t[a],0)||1,s=Object.values(e).reduce((r,a)=>r+a,0);return Object.keys(e).sort((r,a)=>t[r]/n/(e[r]/s)-t[a]/n/(e[a]/s))[0]}var ca=new N,fh=new N,I1=new N(0,1,0),L1=new Gn,qn=i=>(i.setAttribute("rest",i.attributes.position),i);function Vi(i,t,e,n=10){let s=new hi(i,t,14,n);s.translate(0,t/2-.05,0);let r=s.attributes.position;for(let a=0;a<r.count;a++){let o=Math.max(0,r.getY(a)/t);r.setZ(a,r.getZ(a)+e*o*o)}return s.computeVertexNormals(),qn(s)}function D1(){let i=new Ge,t=new ln(1,10,8);qn(t),i.userData.parts=[];for(let e=0;e<11;e++){let n=e/10,s=.55+.75*Math.sin(.5+n*2.1),r=.95-n*2.2,a=new ne(t);a.scale.set(s/2,.1,.03);let o=.15+.95*Math.sin(n*1.5),l=.75*Math.sin((1-n)*1.4)+.05;a.position.set(o+Math.cos(r)*s*.42,l+Math.sin(r)*s*.42,-.1-n*.02-e*.008),a.rotation.z=r,a.castShadow=!0,i.add(a),i.userData.parts.push(a)}return i}var ph=class{constructor(t){this.clay=t,this.items=[],this.on=new Set,this.bone=vn({a:"#b79d6e",b:"#f4e6c4",bump:.35,r0:.25,r1:.5,scale:1.2,coat:.4,crackDark:.1}),this.steel=vn({a:"#4b5563",b:"#9aa7b6",bump:.08,r0:.2,r1:.4,metal:1,crackDark:0,env:1.3}),this.fire=new en({color:new St(5,1.5,.25)}),this.neon=new en({color:new St(.3,3.4,4.6)}),this.holy=new en({color:new St(3,2.3,4.6)}),this.skin=new kn({color:"#a33a1e",roughness:.45,side:cn,clearcoat:.3,vertexColors:!0});let e=this.bone,n=this.steel,s=(M,y,R)=>t.nearest(M,y,R),r=(M,y)=>t.headVert(M,y),a=(M,y,R,w,x,S,I,A=1,U={})=>{let O=new Ge,D=Array.isArray(y)?y:[[y,R]];for(let[C,L,B]of D){let k=new ne(C,L);k.castShadow=!0,B&&k.position.set(...B),O.add(k)}return t.mesh.add(O),this.items.push({f:M,g:O,anchor:w,lean:new N(...x).normalize(),k:S,part:I,size:A,s:0,...U}),O},o=Vi(.15,.95,-.4),l=Vi(.12,.8,.12),c=Vi(.19,.6,-.08),h=Vi(.075,.36,.1,6),u=Vi(.14,.42,-.1,6),f=Vi(.17,.7,.35),d=(M,y,R=16)=>qn(new gs(M,M,y,R)),p=M=>qn(new ln(M,18,14)),v=(M,y,R)=>qn(new ms(M,y,R)),m=M=>qn(M.rotateX(Math.PI/2)),g=qn(new _s(new Fi([[0,0,0],[0,.45,0],[0,.75,.25],[0,.8,.65]].map(M=>new N(...M))),20,.028,6)),b=qn(new Qa(.3,0));for(let M of[-1,1]){a("horns",o,e,r(.72,M*1.25),[M*.5,.9,.1],.55,"head"),a("ears",c,t.lidMat,r(.75,M*1.6),[M*.35,1,0],.6,"head",1.15);let y=()=>M>0?t.tips.armR:t.tips.armL,R=()=>M>0?t.tips.legR:t.tips.legL;for(let U of[-1,0,1])a("claws",h,e,y,[M*.8,U*.45,.75],.75,"arm",1.1),a("feet",h,e,R,[M*.1+U*.4,-.15,1],.9,"leg",1);let w=this._w||=Km(),x=new Ge,S=new ne(w.bone,e),I=new ne(w.skin,this.skin);S.castShadow=I.castShadow=!0,x.add(S,I),t.mesh.add(x),this.items.push({f:"wings",g:x,anchor:s(M*.4,.3,-.85),wing:M,part:"arm",size:.95,s:0});let A=D1();A.userData.parts.forEach(U=>U.material=t.lidMat),t.mesh.add(A),this.items.push({f:"fwings",g:A,anchor:s(M*.5,.3,-.8),wing:M,part:"arm",size:1.15,s:0}),a("antenna",[[d(.025,.5),n,[0,.22,0]],[p(.075),this.neon,[0,.5,0]]],null,r(.55,M*1.57),[M*.5,1,0],.7,"head"),a("bolts",[[d(.13,.16,6),n],[d(.07,.24),this.neon]],null,r(1.5,M*1.57),[M,0,0],.9,"head",1.1),a("bolts",[[d(.1,.12,6),n]],null,t.limbVert("leg",.42,M*1.57,M),[M,0,0],.5,"leg"),a("cannon",[[v(.34,.3,.42),n,[0,.1,0]],[m(d(.12,.6)),n,[0,.14,.4]],[m(d(.075,.62)),this.neon,[0,.14,.41]]],null,t.limbVert("arm",.2,0,M),[0,1,0],1,"arm",1.05,{keep:1}),a("feelers",[[g,e],[p(.06),e,[0,.8,.66]]],null,r(.6,M*.75),[M*.45,1,.3],.7,"head",1.1),a("jaws",Vi(.08,.42,.18),e,r(1.95,M*.5),[M*.35,-.35,1],.9,"head",1,{keep:0}),a("rocks",b,t.lidMat,t.limbVert("arm",.2,0,M),[M*.4,1,0],.5,"arm",1.25),a("rocks",b,t.lidMat,t.limbVert("arm",.5,0,M),[0,1,0],.3,"arm",.7),a("rocks",b,t.lidMat,r(.4,M*1.4),[0,1,0],.4,"head",.75)}this.dh=Jm(t.lidMat,e),t.mesh.add(this.dh),this.items.push({f:"dhead",g:this.dh,head:1,part:"head",size:1,s:0});{let M=new kn({color:"#120a08",roughness:.08,clearcoat:1}),y=new en({color:"#ffffff"}),R=new kn({color:"#ff7a14",roughness:.4,clearcoat:.4}),w=new yi({color:"#ff8f86",roughness:.9});this.ceyes=[];for(let x of[-1,1]){this.ceyes.push(a("cface",[[p(.1),M,[0,.03,0]],[p(.03),y,[x*-.03,.115,-.045]],[p(.014),y,[x*.03,.125,.03]]],null,r(1.36,x*.62),[0,0,1],.25,"head",1.15)),a("cface",[[qn(new ln(.085,16,10).scale(1,.3,.7)),w,[0,.03,0]]],null,r(1.72,x*.86),[x*.3,0,1],.2,"head",1.15);let S=[-1,0,1].map(I=>[qn(new Ka(.035,.17,4,8).rotateX(Math.PI/2).rotateY(I*.55)),R,[I*.07,0,.1]]);a("cfeet",[...S,[d(.045,.16),R,[0,.07,0]]],null,()=>x>0?t.tips.legR:t.tips.legL,[0,1,0],1,"leg",1.15,{keep:1})}a("cface",[[qn(new hi(.125,.26,4).rotateY(.785).scale(1,1,.72)),R,[0,.12,0]]],null,r(1.6,0),[0,-.15,1],.95,"head",1.15);for(let x of[-1,0,1])a("ctuft",Vi(.035,.26,.1,6),t.lidMat,r(.06,0),[x*.45,1,.1],1,"head",1.2-Math.abs(x)*.3)}a("visor",[[qn(new Zr(.47,.055,10,40,2.5).rotateZ(.32).rotateX(Math.PI/2)),this.neon,[0,0,0]]],null,r(.9,0),[0,1,0],1,"head",1,{visor:1}),a("horn",l,e,r(.72,0),[0,.8,.7],.6,"head"),a("beak",[[qn(new hi(.2,.55,4,1).rotateY(.785).scale(1.1,1,.75)),e,[0,.16,0]]],null,r(1.78,0),[0,-.12,1],.95,"head",1.25);for(let M of[-1,0,1])a("crest",Vi(.11,.55,-.35),t.lidMat,r(.35,M<0?0:Math.PI),[0,1,-.3*M-.2],.8,"head",1.2-Math.abs(M)*.25);[r(.35,Math.PI),r(1.15,Math.PI),s(0,.35,-.94),s(0,.12,-1),t.limbVert("tail",.3,-1.57),t.limbVert("tail",.5,-1.57),t.limbVert("tail",.68,-1.57)].forEach((M,y)=>a("spikes",u,e,M,[0,.8,-.5],.3,"tail",[.9,1.05,1.1,1,.9,.7,.5][y]));for(let[M,y]of[[.24,.8],[.15,.95],[.06,1.05]])a("spikes",u,e,t.limbVert("head",M,Math.PI),[0,.5,-.8],.4,"tail",y);this.span=0,a("sting",f,e,()=>t.tips.tail,[0,.8,-.6],.6,"tail"),a("flame",Vi(.17,.6,0),this.fire,()=>t.tips.tail,[0,1,-.2],.9,"tail"),a("halo",[[qn(new Zr(.42,.04,10,48).rotateX(Math.PI/2)),this.holy,[0,.35,0]]],null,r(.02,0),[0,1,0],1,"head",1,{keep:1});for(let M=0;M<3;M++)a("orbs",p(.13),this.holy,s(0,0,1),[0,1,0],1,"tail",1,{orb:M}),a("bubbles",p(.16),t.lidMat,s(0,0,1),[0,1,0],1,"tail",1,{orb:M+.5})}set(t,e=3){let n=this.clay,s=t==="egg",r=t==="dragon";this.k=s?1:[1,.5,.72,.95,1.15][e],r&&e<2&&(this.on.delete("dhead"),this.on.add("horns"),this.on.delete("spikes")),n.chT=s?1:[0,.4,0,0,0][e],n.gk=s?.1:[1,.35,.65,.9,1.1][e],this.on=new Set(pn[t].f),n.jaw=this.on.has("jaw")?1.75:this.on.has("beak")?.01:1,n.fistT=this.on.has("fists")?1:0,n.drT=r?[0,.12,.62,1,1][e]:0,this.big=r||t==="akuma"?1.2:1,this.feather=["egg","bird","beast","spirit","youkai"].includes(t),n.boxT=t==="mecha"?1:t==="golem"?.4:0,n.mat.userData.u.uWob.value=t==="slime"?.03:0}update(t,e,n,s){for(let r of this.items){let a=r.f==="wings"||r.f==="fwings",o=a?(n.back||0)>=1&&r.f==="fwings"===this.feather?(.34+.8*this.clay.g.back)*(this.big||1):0:this.on.has(r.f)?r.size*(r.f[0]==="c"&&["cface","cfeet","ctuft"].includes(r.f)?1:this.k??1)*(.85+Math.min(.55,(n[r.part]||0)*.05)):0;if(r.s+=(o-r.s)*(1-Math.exp(-t*9)),r.g.visible=r.s>.02,!r.g.visible)continue;if(r.orb!==void 0){let c=e*1.6+r.orb*2.094;r.g.position.set(Math.cos(c)*1.25,.25+Math.sin(e*2+r.orb*2)*.25,Math.sin(c)*1.25),r.g.scale.setScalar(r.s);continue}if(r.head){let c=this.clay,h=c.limb.head;r.g.position.copy(c.headC),r.g.position.y-=.3*h,r.g.position.z+=.6*h,r.g.scale.setScalar(Math.min(1,r.s*1.15)*c.headR*2.1),r.g.rotation.set(.06+h*.25+Math.sin(e*1.7)*.025,Math.sin(e*.9)*.09,0),r.g.userData.jaw.rotation.x=.1+c.mouthOpen*.5+Math.sin(e*1.7)*.03;continue}let l=typeof r.anchor=="function"?r.anchor():r.anchor;if(this.clay.anchor(l,ca,fh),r.wing){r.g.position.copy(ca);{let c=r.s,h=this.clay.st.back;this.span=c,r.g.scale.set(c*r.wing*(1+.45*h),c*(1-.3*h),c)}r.g.rotation.set(0,r.wing*(Math.sin(e*4)*.25+s*.8),r.wing*Math.sin(e*4)*.12);continue}if(r.visor){let c=1+.42*this.clay.g.head;r.g.position.set(0,ca.y-.06*c,ca.z-.44*c),r.g.scale.setScalar(r.s>.5?c*1.08:r.s);continue}if(r.keep){r.g.position.copy(ca),r.g.scale.setScalar(r.s),r.g.quaternion.identity();continue}r.f==="cface"&&this.ceyes.includes(r.g)&&(r.blink=e%3.3<.11),fh.lerp(r.lean,r.k).normalize(),r.g.position.copy(ca).addScaledVector(fh,-.06),r.g.quaternion.copy(L1.setFromUnitVectors(I1,fh)),r.g.scale.setScalar(r.s),r.blink&&(r.g.scale.z*=.12),r.f==="flame"&&(r.g.scale.y*=1+Math.sin(e*23)*.18+Math.sin(e*37)*.1)}}};var Hn=new N,ur=new N,N1=new Gn,gh=new N(0,0,1),{lerp:Rs,clamp:U1,smoothstep:Oo}=ii,ns=20,Bo={head:{a:[0,1,0],w:1,r:[0,0,1]},arm:{a:[.98,.1,.12],w:.5,r:[0,1,0]},leg:{a:[.46,-.87,.06],w:.45,r:[0,0,1]},tail:{a:[0,-.3,-.95],w:.5,r:[1,0,0]}};for(let i in Bo){let t=Bo[i];t.A=new N(...t.a).normalize(),t.U=new N(...t.r).addScaledVector(t.A,-t.A.dot(new N(...t.r))).normalize(),t.V=new N().crossVectors(t.A,t.U)}var Qm=2.45,is=.3,xh=class{constructor(){let t=new Ki(1,36);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Xm(t,1e-4),this.geo=t,this.pos=t.attributes.position.array;let e=this.count=this.pos.length/3;this.rest=new Float32Array(this.pos),this.off=new Float32Array(e*3),this.idx=t.index.array,t.setAttribute("rest",new Xe(this.rest,3)),t.setAttribute("normal",new Xe(new Float32Array(this.pos),3)),this.nor=t.attributes.normal.array,this.limbW=new Float32Array(e*2),t.setAttribute("limb",new Xe(this.limbW,2)),this.reg=new Int8Array(e),this.s=new Float32Array(e),this.cs=new Float32Array(e),this.sn=new Float32Array(e);for(let n=0;n<e;n++){Hn.fromArray(this.rest,n*3);let s=Hn.x<0?-1:1;Hn.x=Math.abs(Hn.x),Yn.forEach((r,a)=>{let o=Bo[r],l=Math.acos(U1(Hn.dot(o.A),-1,1));if(l>=o.w)return;let c=Hn.dot(o.U),h=Hn.dot(o.V),u=Math.hypot(c,h)||1;this.reg[n]=a+1,this.s[n]=1-l/o.w,this.cs[n]=u<1e-5?1:c/u,this.sn[n]=h/u,this.limbW[n*2]=(a+1)*(r==="arm"||r==="leg"?s:1),this.limbW[n*2+1]=this.s[n]})}for(let n of["position","normal"])t.attributes[n].setUsage(Po);this.buildNeighbours(),this.mat=vn(Tn[0],{sphereRest:!0}),this.lidMat=vn(Tn[0]),this.mat.userData.body=1,this.mesh=new ne(t,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fur=new $s(t,zm(this.mat.userData.u),lh);for(let n=0;n<lh;n++)this.fur.setMatrixAt(n,new Ae);this.fur.frustumCulled=!1,this.fur.visible=!1,this.mesh.add(this.fur),this.furT=0,this.ch=this.chT=0,this.gk=1,this.box=this.boxT=0,this.dr=this.drT=0,this.headC=new N,this.headR=.47,this.group=new Ge,this.group.add(this.mesh),this.eyes=[-1,1].map(n=>{let s=Ef(.17,"#ffb41f",this.lidMat);return this.mesh.add(s),{obj:s,i:this.headVert(1.22,n*.6),s:n}}),this.mouth={obj:Ym(.19),i:this.headVert(1.86,0)},this.mesh.add(this.mouth.obj),this.tips={armR:this.limbVert("arm",1,0,1),armL:this.limbVert("arm",1,0,-1),legR:this.limbVert("leg",.8,0,1),legL:this.limbVert("leg",.8,0,-1),tail:this.limbVert("tail",1,0,1)},this.g=Object.fromEntries(Nn.map(n=>[n,0])),this.gT={...this.g},this.fist=this.fistT=0,this.jaw=1,this.st=Object.fromEntries(Nn.map(n=>[n,0])),this.stT={...this.st},this.limb={head:0,armR:0,armL:0,tail:0,legR:0,legL:0},this.list=new Int32Array(e),this.acc=new Float32Array(e*3),this.lut=new Float32Array((ns+1)*13),this.open=this.openT=0,this.mouthOpen=.2,this.reset()}nearest(t,e,n){let s=Math.hypot(t,e,n),r=-9,a=0;for(let o=0;o<this.count;o++){let l=(this.rest[o*3]*t+this.rest[o*3+1]*e+this.rest[o*3+2]*n)/s;l>r&&(r=l,a=o)}return a}limbVert(t,e,n,s=1){let r=Bo[t],a=(1-e)*r.w;return Hn.copy(r.A).multiplyScalar(Math.cos(a)).addScaledVector(r.U,Math.sin(a)*Math.cos(n)).addScaledVector(r.V,Math.sin(a)*Math.sin(n)),this.nearest(Hn.x*s,Hn.y,Hn.z)}headVert(t,e){return this.limbVert("head",is+(1-is)*(1-t/Qm),e)}buildNeighbours(){let t=Array.from({length:this.count},()=>new Set);for(let n=0;n<this.idx.length;n+=3){let[s,r,a]=[this.idx[n],this.idx[n+1],this.idx[n+2]];t[s].add(r).add(a),t[r].add(s).add(a),t[a].add(s).add(r)}this.nStart=new Int32Array(this.count+1);let e=[];t.forEach((n,s)=>{this.nStart[s]=e.length;for(let r of n)e.push(r)}),this.nStart[this.count]=e.length,this.nList=new Int32Array(e)}reset(){this.off.fill(0);for(let t of Nn)this.g[t]=this.gT[t]=this.st[t]=this.stT[t]=0;this.fist=this.fistT=0,this.box=this.boxT=this.dr=this.drT=0,this.ch=this.chT,this.furT=0,this.openT=0,this.build(),this.measure()}setGrow(t,e){for(let n of Nn)this.gT[n]=this.gk*1.45*(1-Math.exp(-(t[n]||0)/260)),e&&(this.g[n]=this.gT[n]);e&&(this.build(),this.measure())}buildLimb(t){let e=this.g[t],n=1+.42*this.st[t],s=1-.34*this.st[t],r=Bo[t],a=this._c||=Array.from({length:ns+1},()=>new N),o=new N,l=new N,c=new N,h=this.lut;for(let u=0;u<=ns;u++){let f=u/ns;if(t==="arm"){let d=(.34+.95*e)*n*(1-.15*this.ch);if(a[u].set(.46+d*(f*.95-f*f*.28),.16-d*(.12*f+.34*f*f)*(1-.75*this.ch),.06+d*.42*f*f),this.dr){let p=this.dr;a[u].x+=p*(.12-.16*f*f)*(1+e*.3),a[u].y+=p*(.1-.16*f),a[u].z+=p*.3*f*f*(1+e)}}else if(t==="leg"){let d=(.7+.9*e-.3*this.ch)*n*(1+.4*this.dr)+.42*this.dr;a[u].set(.28+.1*f+.05*e,-.45-d*f,.02+.1*Math.sin(f*3.14)*e+this.dr*(.3*Math.sin(f*3.6)*(1-f*.55)+.05)),this.dr&&(a[u].x+=this.dr*.09)}else{let d=(.42+1.5*e)*n*(1+.28*this.dr);a[u].set(0,-.28+d*(-.12*Math.sin(f*3.14)+.62*f*f*f),-.36-d*(f-.24*f*f*f))}}{let u=this.tl||0,f=(this.tw||1)-1;for(let d of a)t==="arm"?(d.x+=.4*f,d.y+=u*.3):t==="leg"?(d.x+=.2*f,d.y-=u*.45):(d.y-=u*.25,d.z-=.34*f)}for(let u=0;u<=ns;u++){let f=u/ns;o.subVectors(a[Math.min(ns,u+1)],a[Math.max(0,u-1)]).normalize(),l.copy(r.U).addScaledVector(o,-o.dot(r.U)).normalize(),c.crossVectors(o,l);let d;t==="arm"?d=Rs(.23+.07*e,.14+.05*e,f)+(.05+.09*e+.24*this.fist)*(1-.75*this.dr)*Math.exp(-(((f-.97)/.2)**2))+.05*e*Math.exp(-(((f-.3)/.16)**2))+this.dr*(.1*Math.exp(-(((f-.12)/.18)**2))+.045*Math.exp(-(((f-.6)/.16)**2))-.05*f):t==="leg"?d=Rs(.29+.1*e,.19+.05*e,Math.min(1,f*1.2))+.04*Math.exp(-(((f-1)/.15)**2))+this.dr*(.07*Math.exp(-(((f-.2)/.22)**2))-.08*Oo(f,.35,.7)):d=Rs(.3+.07*e+.1*this.dr,.07+.03*e,f**.85),this.ch&&(d=Rs(d,t==="arm"?.2*(1-f*.55):t==="leg"?Rs(.16,.055,Math.min(1,f*2.2)):.2*(1-f*.8),this.ch)),d*=Rs(1,s,Math.min(1,f*2.5)),h.set([a[u].x,a[u].y,a[u].z,o.x,o.y,o.z,l.x,l.y,l.z,c.x,c.y,c.z,d],u*13)}}build(){let{pos:t,rest:e,off:n,reg:s,s:r,cs:a,sn:o,lut:l,g:c}=this,h=[null,"head","arm","leg","tail"],u=1+.05*(c.head+c.arm+c.leg+c.tail),f=c.head,d=this.dr,p=this.ch,v=.47+.2*f+.07*p,m=v*(1-.54*d),g=1+.3*this.st.head,b=1-.26*this.st.head,M=c.body,y=.62*M*(1+.7*this.st.body),R=1+.42*M*(1-.75*this.st.body);this.tl=y,this.tw=R;let w=y*.55+.42+.1*f+m*.86*g+d*(.5+.13*f)-p*.3,x=1.05*c.neck*(1+.5*this.st.neck)*(1+.15*d),S=(.05+.1*c.neck)*(1-.6*this.st.neck),I=.07+.1*f+d*.16+x*(.12+.2*d);w+=x,this.neckL=x,this.headC.set(0,w+d*.1,I),this.headR=v;let A=this.box,U=(O,D,C)=>1+A*(.9/Math.pow(Math.abs(O)**7+Math.abs(D)**7+Math.abs(C)**7,1/7)-1);for(let O=0;O<=4;O++){let D=h[O];O>1&&this.buildLimb(D);for(let C=0;C<this.count;C++){if(s[C]!==O)continue;let L=C*3,B=e[L]<0?-1:1,k=Math.abs(e[L]),Z=e[L+1],X=e[L+2],tt=A?U(k,Z,X):1,ut=k*.55*u*tt*R,dt=Z*(.66*u+y*.5)*tt-.02,Nt=X*(X>0?.56:.5)*u*tt*R;if(Z<0&&(ut*=1+.12*-Z*(1-d*2.2),Nt*=1+.1*-Z*(1-d*2)),p&&(ut*=1+.16*p,dt*=1-.2*p,Nt*=1+(X>0?.12:.22)*p),d){let Y=Math.exp(-(((Z-.38)/.42)**2));ut*=1+.34*d*Y,Nt*=1+.2*d*Y*(X>0?1:.5),dt+=.1*d*Math.max(0,Z)}if(O){let Y=r[C],ft,Ct,zt,_t;if(O===1){let Jt=Y<is?0:(Y-is)/(1-is),Ee=Qm*(1-Jt),Wt=Math.atan2(o[C],a[C]),ce=A?U(Math.sin(Ee)*Math.sin(Wt),Math.cos(Ee),Math.sin(Ee)*Math.cos(Wt)):1,ue=Math.sin(Ee)*m*ce,K=Math.exp(-(((Ee-1.72)/.5)**2)-(Wt/.72)**2);if(ft=Math.sin(Wt)*ue*1.04*b,Ct=w+Math.cos(Ee)*m*.95*g*ce-K*.03,zt=I+Math.cos(Wt)*ue*.98+K*(.1+.34*f)*(1-p),ft=Math.abs(ft),_t=Oo(Y,0,is*1.15),x>.01&&Y<is*1.15){let gt=Math.min(1,x*1.6),pt=Rs(_t,Oo(Y,0,is*.62),gt),Ut=Math.sin(Math.PI*_t);ft+=Math.abs(Math.sin(Wt))*S*Ut,zt+=Math.cos(Wt)*S*Ut-Ut*x*.16,ut+=(ft-ut)*pt,dt+=(Ct-dt)*_t,Nt+=(zt-Nt)*Rs(_t,pt,.5),t[L]=ut*B+n[L],t[L+1]=dt+n[L+1],t[L+2]=Nt+n[L+2];continue}}else{let Ee=Math.min(1,Y/.74)*ns,Wt=Math.min(ns-1,Math.floor(Ee)),ce=Ee-Wt,ue=Wt*13,K=se=>l[ue+se]+(l[ue+13+se]-l[ue+se])*ce,gt=Y>.74?(Y-.74)/(1-.74)*1.5708:0,pt=K(12)*(A?1+A*(.92/Math.pow(Math.abs(a[C])**7+Math.abs(o[C])**7,1/7)-1):1),Ut=pt*Math.cos(gt),vt=pt*Math.sin(gt)*(O===4?2.2:O===3?.55:1);ft=K(0)+K(3)*vt+(K(6)*a[C]+K(9)*o[C])*Ut,Ct=K(1)+K(4)*vt+(K(7)*a[C]+K(10)*o[C])*Ut,zt=K(2)+K(5)*vt+(K(8)*a[C]+K(11)*o[C])*Ut,O===3&&a[C]>0&&(zt+=(1-p*.8)*Oo(Y,.55,.78)*a[C]*Math.cos(gt)*(.12+.1*c.leg+.1*d)),_t=Oo(Y,0,.3)}ut+=(ft-ut)*_t,dt+=(Ct-dt)*_t,Nt+=(zt-Nt)*_t}t[L]=ut*B+n[L],t[L+1]=dt+n[L+1],t[L+2]=Nt+n[L+2]}}this.dirty=!0}normals(){let{pos:t,nor:e,idx:n}=this;e.fill(0);for(let s=0;s<n.length;s+=3){let r=n[s]*3,a=n[s+1]*3,o=n[s+2]*3,l=t[a]-t[r],c=t[a+1]-t[r+1],h=t[a+2]-t[r+2],u=t[o]-t[r],f=t[o+1]-t[r+1],d=t[o+2]-t[r+2],p=c*d-h*f,v=h*u-l*d,m=l*f-c*u;e[r]+=p,e[r+1]+=v,e[r+2]+=m,e[a]+=p,e[a+1]+=v,e[a+2]+=m,e[o]+=p,e[o+1]+=v,e[o+2]+=m}for(let s=0;s<e.length;s+=3){let r=Math.hypot(e[s],e[s+1],e[s+2])||1;e[s]/=r,e[s+1]/=r,e[s+2]/=r}}pick(t){let e=t.origin,n=t.direction,{pos:s,nor:r}=this,a=-1,o=1e9,l=-1,c=.3*.3;for(let h=0;h<this.count;h++){let u=h*3,f=s[u]-e.x,d=s[u+1]-e.y,p=s[u+2]-e.z;if(r[u]*n.x+r[u+1]*n.y+r[u+2]*n.z>.1)continue;let v=f*n.x+d*n.y+p*n.z,m=f*f+d*d+p*p-v*v;m<.0081?v<o&&(o=v,a=h):m<c&&(c=m,l=h)}return a>=0?a:l}partOf(t){return this.reg[t]===1&&this.s[t]<is*.9?this.rest[t*3+2]<-.3?"back":"neck":!this.reg[t]&&this.rest[t*3+2]<-.35&&this.rest[t*3+1]>-.3?"back":this.reg[t]?Yn[this.reg[t]-1]:"body"}rub(t,e,n,s){let{pos:r,nor:a,off:o,list:l}=this,c=n*n,h=0;for(let u=0;u<this.count;u++){let f=u*3,d=r[f+1]-t.y,p=r[f+2]-t.z,v=d*d+p*p;if(v>c)continue;let m=Math.max(0,1-((r[f]-t.x)**2+v)/c),g=Math.max(0,1-((r[f]+t.x)**2+v)/c);if(!m&&!g)continue;l[h++]=u;let b=m*m,M=g*g,y=Math.max(1,b+M),R=s*(b+M);o[f]+=(b*e.x-M*e.x+a[f]*R)/y,o[f+1]+=((b+M)*e.y+a[f+1]*R)/y,o[f+2]+=((b+M)*e.z+a[f+2]*R)/y;let w=Math.hypot(o[f],o[f+1],o[f+2]),x=.2;if(w>x){let S=(x+(w-x)*.5)/w;o[f]*=S,o[f+1]*=S,o[f+2]*=S}}for(let u=0;u<h;u++){let f=l[u],d=f*3,p=this.nStart[f],v=this.nStart[f+1],m=0,g=0,b=0;for(let R=p;R<v;R++){let w=this.nList[R]*3;m+=o[w],g+=o[w+1],b+=o[w+2]}let M=.3,y=1/(v-p);o[d]+=(m*y-o[d])*M,o[d+1]+=(g*y-o[d+1])*M,o[d+2]+=(b*y-o[d+2])*M}this.need=!0}relax(t){for(let e=0;e<this.off.length;e++)this.off[e]*=1-t;this.need=!0}measure(){let{pos:t}=this,e=0,n=9,s=-9,r=9,a=-9;for(let o=0;o<t.length;o+=3)e=Math.max(e,Math.abs(t[o])),n=Math.min(n,t[o+1]),s=Math.max(s,t[o+1]),r=Math.min(r,t[o+2]),a=Math.max(a,t[o+2]);return this.info={H:s-n,W:e*2,D:a-r,bottom:n,top:s}}anchor(t,e,n){let s=t*3,r=this.limb,a=this.reg[t],o=this.s[t]**1.5,l=this.rest[s]>0?1:-1;if(e.fromArray(this.pos,s),n&&n.fromArray(this.nor,s),a===1)e.y-=.3*o*r.head,e.z+=.6*o*r.head;else if(a===2){let c=(l>0?r.armR:r.armL)*o;e.x-=l*.4*c,e.y+=.3*c,e.z+=.75*c}else if(a===3){let c=(l>0?r.legR:r.legL)*o;e.y+=.3*c,e.z+=.6*c}else a===4&&(e.x+=.8*o*r.tail,e.z+=.15*o*Math.abs(r.tail));return e}face(t,e){this.open+=(this.openT-this.open)*.18;let n=e&&t%3.7<.12?0:1,s=1+.25*this.g.head,r=this.dr<.5&&this.ch<.5;this.mouth.obj.visible=r;for(let a of this.eyes)a.obj.visible=r;for(let a of this.eyes)this.anchor(a.i,Hn,ur),ur.lerp(gh,.4).normalize(),a.obj.position.copy(Hn).addScaledVector(ur,-.045),a.obj.quaternion.setFromUnitVectors(gh,ur),a.obj.scale.setScalar(s),a.obj.userData.lid(this.open*n,a.s);this.anchor(this.mouth.i,Hn,ur),ur.lerp(gh,.35).normalize(),this.mouth.obj.position.copy(Hn),this.mouth.obj.quaternion.copy(N1.setFromUnitVectors(gh,ur)),this.mouth.obj.scale.set((.9+this.open*.2)*this.jaw*s,(.18+this.open*.22+this.mouthOpen*.55)*(.6+this.jaw*.4)*s,s)}update(t,e,n=.016){let s=1-Math.exp(-n*9),r=this.need;for(let l of Nn){let c=this.stT[l]-this.st[l];Math.abs(c)>.002&&(this.st[l]+=c*s,r=!0);let h=this.gT[l]-this.g[l];Math.abs(h)>5e-4&&(this.g[l]+=h*s,r=!0)}Math.abs(this.fistT-this.fist)>.002&&(this.fist+=(this.fistT-this.fist)*s,r=!0),Math.abs(this.boxT-this.box)>.002&&(this.box+=(this.boxT-this.box)*s,r=!0),Math.abs(this.chT-this.ch)>.002&&(this.ch+=(this.chT-this.ch)*s,r=!0),Math.abs(this.drT-this.dr)>.002&&(this.dr+=(this.drT-this.dr)*s,r=!0);{let l=this.fur.material.userData.u.uLen;l.value+=(this.furT*.21-l.value)*s,this.fur.visible=l.value>.012}r&&(this.need=!1,this.build());let a=this.limb,o=this.mat.userData.u;o.uL1.value.set(a.head,a.armR,a.armL,a.tail),o.uL2.value.set(a.legR,a.legL),this.dirty&&(this.normals(),this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0,this.dirty=!1),this.face(t,e)}};var mn={cross:{move:"\u30AF\u30ED\u30B9 \u30B9\u30E9\u30C3\u30B7\u30E5",how:"\u3070\u3064\u3092 \u304B\u3051\uFF01",v:3.4,color:"#ff7a5a"},vee:{move:"\u30D6\u30A4 \u30B9\u30E9\u30C3\u30B7\u30E5",how:"\u30D6\u30A4\u3092 \u304B\u3051\uFF01",v:3,color:"#ffb02e"},maru:{move:"\u307E\u3093\u307E\u308B \u30D0\u30EA\u30A2",how:"\u307E\u308B\u3092 \u3072\u3068\u3064 \u304B\u3051\uFF01",v:1.5,color:"#7df0c8",shield:1},tri:{move:"\u30C8\u30E9\u30A4 \u30D6\u30EC\u30A4\u30AF",how:"\u3055\u3093\u304B\u304F\u3092 \u304B\u3051\uFF01",v:6.2,color:"#7dff8a"},zed:{move:"\u30BC\u30C3\u30C8 \u30D6\u30EC\u30FC\u30C9",how:"\u30BC\u30C3\u30C8\u3092 \u304B\u3051\uFF01",v:5,color:"#c49bff"},heart:{move:"\u30CF\u30FC\u30C8 \u30D2\u30FC\u30EB",how:"\u30CF\u30FC\u30C8\u3092 \u304B\u3051\uFF01",v:2.5,color:"#ff7ab8",heal:.22},sq:{move:"\u30AD\u30E5\u30FC\u30D6 \u30D7\u30EC\u30B9",how:"\u3057\u304B\u304F\u3092 \u304B\u3051\uFF01",v:8.5,color:"#6fd0ff"},inf:{move:"\u3080\u3052\u3093 \u30B5\u30A4\u30AF\u30ED\u30F3",how:"\u3088\u3053\u3080\u304D\u306E 8\u3092 \u304B\u3051\uFF01",v:10.5,color:"#8ff0ff"},star:{move:"\u30B9\u30BF\u30FC \u30E1\u30C6\u30AA",how:"\u3072\u3068\u3075\u3067\u3067 \u307B\u3057\uFF01",v:12.5,color:"#ffd23c"}},_h=(i,t,e)=>Array.from({length:i+1},(n,s)=>{let r=e+s*t/i*Math.PI*2;return[Math.cos(r),Math.sin(r)]}),ko={cross:[[[-.75,-.75],[.75,.75]],[[.75,-.75],[-.75,.75]]],tri:[_h(3,1,-Math.PI/2)],sq:[_h(4,1,-Math.PI*.75)],star:[_h(5,2,-Math.PI/2)],vee:[[[-.7,-.75],[0,.8],[.7,-.75]]],zed:[[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]]],maru:[_h(28,1,-Math.PI/2)],heart:[Array.from({length:41},(i,t)=>{let e=t/40*Math.PI*2;return[Math.sin(e)**3*.95,-(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/17]})],inf:[Array.from({length:41},(i,t)=>{let e=t/40*Math.PI*2+Math.PI/2,n=1+Math.sin(e)**2;return[1.05*Math.cos(e)/n,1.5*Math.sin(e)*Math.cos(e)/n]})]},bh=(i,t)=>ko[i].map(e=>e.map((n,s)=>(s?"L":"M")+(n[0]*t).toFixed(1)+" "+(n[1]*t).toFixed(1)).join("")).join(""),vh=i=>Math.atan2(Math.sin(i),Math.cos(i)),yh=180/Math.PI;function Pf(i,t){let e=0;for(let o=1;o<i.length;o++)e+=Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]);let n=e/(t-1),s=[i[0]],r=0,a=i[0];for(let o=1;o<i.length;){let l=i[o],c=Math.hypot(l[0]-a[0],l[1]-a[1]);if(r+c>=n&&c>0){let h=(n-r)/c;a=[a[0]+(l[0]-a[0])*h,a[1]+(l[1]-a[1])*h],s.push(a),r=0}else r+=c,a=l,o++}for(;s.length<t;)s.push(i[i.length-1]);return s.slice(0,t)}function F1(i,t){if(i.length<8)return null;let e=1e9,n=-1e9,s=1e9,r=-1e9;for(let[D,C]of i)e=Math.min(e,D),n=Math.max(n,D),s=Math.min(s,C),r=Math.max(r,C);let a=n-e,o=r-s,l=Math.hypot(a,o);if(l<t*.16||Math.min(a,o)/Math.max(a,o)<.28)return null;let c=Pf(i,96),h=c[0],u=95,f=1e9;for(let D=78;D<96;D++){let C=Math.hypot(c[D][0]-h[0],c[D][1]-h[1]);C<f-l*.01&&(f=C,u=D)}if(f>l*.3)return null;c=Pf([...c.slice(0,u+1),h],97).slice(0,96);let d=96,p=5,v=[];for(let D=0;D<d;D++){let C=c[(D-p+d)%d],L=c[D],B=c[(D+p)%d];v.push(vh(Math.atan2(B[1]-L[1],B[0]-L[0])-Math.atan2(L[1]-C[1],L[0]-C[0]))*yh)}let m=0;for(let D of v)m+=D/p;let g=Math.sign(m),b=Math.abs(m),M=[];for(let D=0;D<d;D++){let C=v[D]*g;if(C<46)continue;let L=!0;for(let B=1;B<=6;B++)if(v[(D+B)%d]*g>C||v[(D-B+d)%d]*g>=C){L=!1;break}L&&M.push(C)}let y=0,R=0,w=-1,x=-34;for(let D=0;D<d;D++){let C=v[D]*g;C>0?y+=C/p:R-=C/p,C<x&&(x=C,w=D)}let S=Math.max(...v.map(Math.abs));if(b<150&&y>170&&R>170)return S<75?"inf":null;let I=()=>{let D=0,C=0;for(let L=0;L<d;L++){let B=c[L],k=c[(L+1)%d];D+=(B[0]*k[1]-k[0]*B[1])/2,C+=Math.hypot(k[0]-B[0],k[1]-B[1])}return 12.57*Math.abs(D)/(C*C)};{let D=(e+n)/2,C=(Z,X)=>c.reduce((tt,ut)=>ut[0]>=Z&&ut[0]<=X?Math.min(tt,ut[1]):tt,1e9),L=c.reduce((Z,X)=>X[1]>Z[1]?X:Z),B=C(D-a*.07,D+a*.07)-Math.max(C(e,D-a*.1),C(D+a*.1,n));if((w>=0&&c[w][1]<(s+r)/2&&Math.abs(c[w][0]-D)<a*.25||B>o*.06)&&B<o*.6&&M.length<5&&I()>.42&&b>200&&b<500&&Math.abs(L[0]-D)<a*.3)return"heart"}let A=M.length,U=Math.min(...M),O=M.reduce((D,C)=>D+C,0);return A===5&&b>560&&b<880&&U>85?"star":b<250||b>470||I()<.3?null:A===0&&Math.min(a,o)/Math.max(a,o)>.55?"maru":A===3&&O>245&&U>60?"tri":A===4&&O>235?"sq":null}function O1(i,t){if(i.length<6)return null;let e=64,n=5,s=Pf(i,e),r=[],a=s.map((u,f)=>{if(f<n||f>=e-n)return 0;let d=s[f-n],p=s[f+n];return vh(Math.atan2(p[1]-u[1],p[0]-u[0])-Math.atan2(u[1]-d[1],u[0]-d[0]))*yh});for(let u=n;u<e-n;u++){let f=Math.abs(a[u]);if(f<50)continue;let d=!0;for(let p=1;p<=6;p++)if(Math.abs(a[u+p]||0)>f||Math.abs(a[u-p]||0)>=f){d=!1;break}d&&r.push(u)}if(r.length<1||r.length>2)return null;let o=[0,...r,e-1],l=[];for(let u=1;u<o.length;u++){let f=s[o[u-1]],d=s[o[u]],p=Math.hypot(d[0]-f[0],d[1]-f[1]),v=0;for(let m=o[u-1];m<o[u];m++)v+=Math.hypot(s[m+1][0]-s[m][0],s[m+1][1]-s[m][1]);if(p/v<.86||p<t*.09)return null;l.push({l:p,a:Math.atan2(d[1]-f[1],d[0]-f[0])})}let c=l.slice(1).map((u,f)=>vh(u.a-l[f].a)*yh),h=l.map(u=>u.l);return Math.min(...h)/Math.max(...h)<.35?null:c.length===1?Math.abs(c[0])>75&&Math.abs(c[0])<160?"vee":null:c[0]*c[1]<0&&Math.abs(Math.sin(l[0].a))<.62&&Math.abs(Math.sin(l[2].a))<.62&&c.every(u=>Math.abs(u)>80&&Math.abs(u)<163)?"zed":null}var Mh=class{constructor(){this.pts=[],this.last=null,this.live=!1}start(t,e){this.pts=[[t,e,performance.now()]],this.live=!0,this.t=0,this.rub=!1,this.cor=0,this.ci=0,this.len=0}add(t,e,n){if(!this.live)return;let s=this.pts,r=s[s.length-1],a=Math.hypot(t-r[0],e-r[1]);if(a<Math.max(5,n*.012))return;s.push([t,e,performance.now()]),this.len+=a;let o=s.length-1,l=4;if(o-this.ci>=5&&o>=l*2){let c=s[o-2*l],h=s[o-l],u=Math.abs(vh(Math.atan2(e-h[1],t-h[0])-Math.atan2(h[1]-c[1],h[0]-c[0])))*yh;u>50&&(this.ci=o,this.cor++,u>163&&(this.rub=!0))}s.length>900&&(this.rub=!0)}get drawing(){return this.live&&!this.rub&&this.cor>0&&this.t<4}end(t,e){if(!this.live)return null;this.live=!1;let n=this.pts,s=n[0],r=n[n.length-1],a=Math.hypot(r[0]-s[0],r[1]-s[1]);if(a>e*.14&&a/this.len>.88){let o=this.last;return this.last={a:s,b:r,l:a,t},o&&t-o.t<1.5&&B1(o,this.last)?(this.last=null,"cross"):null}return this.last=null,F1(n,e)||O1(n,e)}cancel(){this.live=!1,this.pts=[],this.last=null}};function B1(i,t){let e=i.b[0]-i.a[0],n=i.b[1]-i.a[1],s=t.b[0]-t.a[0],r=t.b[1]-t.a[1],a=e*r-n*s;if(Math.abs(a)/(i.l*t.l)<.5)return!1;let o=t.a[0]-i.a[0],l=t.a[1]-i.a[1],c=(o*r-l*s)/a,h=(o*n-l*e)/a;return c>0&&c<1&&h>0&&h<1||c>-.12&&c<1.12&&h>-.12&&h<1.12}var k1={naname:"M-8 8L8-8M-8 8v-7M-8 8h7M8-8v7M8-8h-7",tap:"",line:"M-10 0h20M-10 0l4-4M-10 0l4 4M10 0l-4-4M10 0l-4 4M0-10v20",zig:"M-10 5l5-10 5 10 5-10 5 10",circ:"M1-9a9 9 0 1 1-8 5M-10-8l3 5 5-3",hold:""},fr=[{k:"naname",lv:1,name:"\u306A\u306A\u3081\u304E\u308A",how:"\u306A\u306A\u3081\u306E \u305B\u3093\u306B \u3042\u308F\u305B\u3066 \u3053\u3059\u308B",em:"\u30B3\u30F3\u30DC\u306E \u304D\u307B\u3093",p:1},{k:"tap",lv:1,name:"\u308C\u3093\u3060\u30D1\u30F3\u30C1",how:"\u30C8\u30F3\u30C8\u30F3 \u30BF\u30C3\u30D7",em:"\u3066\u304D\u304C \u3088\u308F\u3063\u305F\u3089 \u3068\u3069\u3081\u306B",p:1},{k:"line",lv:3,name:"\u305F\u3066\u30FB\u3088\u3053\u304E\u308A",how:"\u305F\u3066\u3084 \u3088\u3053\u306E \u305B\u3093\u306B \u3042\u308F\u305B\u3066 \u3053\u3059\u308B",em:"\u3066\u304D\u306E \u3088\u308F\u3066\u3093\u3092 \u306D\u3089\u3048\u308B",p:1},{k:"cross",lv:4,how:"\u3070\u3064\u3092 \u304B\u304F\uFF082\u307B\u3093\uFF09",em:"\u306F\u3084\u304F \u3060\u305B\u308B",p:2},{k:"zig",lv:6,name:"\u3044\u306A\u305A\u307E",how:"\u30AE\u30B6\u30AE\u30B6\u306B \u3046\u3054\u304B\u3059",em:"\u307F\u305A\u306E \u3066\u304D\u306B \u3064\u3088\u3044",p:1},{k:"vee",lv:8,how:"\u30D6\u30A4\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u3059\u3070\u3084\u304F \u3060\u305B\u308B",p:2},{k:"circ",lv:10,name:"\u305F\u3064\u307E\u304D",how:"\u307E\u308B\u304F 2\u3057\u3085\u3046 \u3050\u308B\u3050\u308B",em:"\u3069\u304F\u30FB\u307B\u306E\u304A\u306E \u3066\u304D\u306B \u3064\u3088\u3044",p:1},{k:"tri",lv:12,how:"\u3055\u3093\u304B\u304F\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u30C0\u30E1\u30FC\u30B8 \u3061\u3085\u3046",p:3},{k:"hold",lv:14,name:"\u306F\u3069\u3046\u307B\u3046",how:"\u306A\u304C\u304F \u304A\u3057\u3066 \u306F\u306A\u3059",em:"\u3044\u308F\u30FB\u3084\u307F\u306E \u3066\u304D\u306B \u3064\u3088\u3044",p:2},{k:"maru",lv:16,how:"\u307E\u308B\u3092 \u3072\u3068\u3064 \u304B\u3044\u3066 \u306F\u306A\u3059",em:"\u3064\u304E\u306E \u3066\u304D\u306E \u30BF\u30FC\u30F3\u306E \u30C0\u30E1\u30FC\u30B8\u304C \u3078\u308B",p:1},{k:"zed",lv:19,how:"\u30BC\u30C3\u30C8\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u30C0\u30E1\u30FC\u30B8 \u3061\u3085\u3046",p:3},{k:"heart",lv:22,how:"\u30CF\u30FC\u30C8\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u305F\u3044\u308A\u3087\u304F\u304C \u304B\u3044\u3075\u304F\uFF081\u30BF\u30FC\u30F3\u306B 1\u304B\u3044\uFF09",p:1},{k:"sq",lv:25,how:"\u3057\u304B\u304F\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u30C0\u30E1\u30FC\u30B8 \u3060\u3044",p:4},{k:"inf",lv:29,how:"\u3088\u3053\u3080\u304D\u306E 8\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u30C0\u30E1\u30FC\u30B8 \u3068\u304F\u3060\u3044",p:5},{k:"star",lv:33,how:"\u307B\u3057\u3092 \u3072\u3068\u3075\u3067\u3067 \u304B\u304F",em:"\u3044\u3061\u3070\u3093 \u3064\u3088\u3044\uFF01",p:6}].map(i=>({...i,name:i.name||mn[i.k].move})),If=i=>`<svg viewBox="-12 -12 24 24">${i==="tap"||i==="hold"?`<circle r="9"/><circle r="${i==="tap"?3:6}" class="f"/>`:`<path d="${mn[i]?bh(i,9):k1[i]}"/>`}</svg>`;var t0=new N(-.62,.3,-.72).normalize();function z1(){return new ne(new ln(50,48,32),new je({side:wn,depthWrite:!1,toneMapped:!1,uniforms:{uN:{value:oh()},s:{value:t0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D uN; uniform vec3 s;
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); float sd=max(dot(r,s),0.);
        vec3 c=mix(vec3(1.0,.50,.22),vec3(.62,.36,.38),smoothstep(0.,.2,y));
        c=mix(c,vec3(.13,.2,.42),smoothstep(.12,.75,y));
        c+=vec3(1.,.45,.12)*pow(sd,6.)*.7 + vec3(1.,.75,.4)*pow(sd,60.)*2.5 + vec3(1.,.9,.7)*smoothstep(.9985,.9992,sd)*25.;
        vec2 uv=r.xz/(y+.12);
        float n=texture2D(uN,uv*.045).b*.6+texture2D(uN,uv*.13+.3).b*.4;
        float cl=smoothstep(.47,.68,n)*smoothstep(.02,.18,y);
        vec3 cc=mix(vec3(.42,.25,.3),vec3(1.25,.66,.38),pow(sd,2.)*.8+.25*smoothstep(.7,.5,n));
        c=mix(c,cc,cl*.85);
        if(r.y<0.) c=mix(c,vec3(.2,.11,.07),smoothstep(0.,-.12,r.y));
        gl_FragColor=vec4(c,1.); }`}))}function Sh(i,t,e,n,s,r,a,o=5){let l=new Ki(1,o);l.deleteAttribute("uv");let c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h),d=c.getZ(h),v=.55+(la(u*1.6+i,f*1.6+i,d*1.6+7)*.8+la(u*4+i,f*7+3,d*4+i)*.28);c.setXYZ(h,u*v*t+s,f*v*e+r,d*v*n+a)}return l.computeVertexNormals(),l}function e0(i,t){let e=z1(),n=new Xs;n.add(e);let s=new or(1024,{type:nn,generateMipmaps:!0,minFilter:Mi});new bs(.1,100,s).update(i,n),t.background=s.texture;let r=(S,I,A,U,O,D,C)=>{let L=new ne(new xs(A,U),new en({color:new St(S).multiplyScalar(I),side:cn,toneMapped:!1}));L.position.set(O,D,C),L.lookAt(0,0,0),n.add(L)};r("#ffe2c4",5,12,7,8,11,14),r("#a9c8ff",3,6,16,-18,7,8),r("#ffb27a",4,5,14,19,6,-4);let a=new ea(i);t.environment=a.fromScene(n,.01).texture,t.environmentIntensity=.75,t.fog=new Xa("#b58078",14,70);let o=new Jr("#ffd9b0",3.1);o.position.set(4,9,7),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=4,o.shadow.bias=-8e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:26});let l=new Jr("#ff8a45",3.4);l.position.copy(t0).multiplyScalar(12),t.add(o,l);let c=new Yr(.01,46,96,40);c.rotateX(-Math.PI/2),c.deleteAttribute("uv");let h=c.attributes.position;for(let S=0;S<h.count;S++){let I=h.getX(S),A=h.getZ(S),U=Math.hypot(I,A);h.setY(S,U>5.5?(la(I*.35+50,2,A*.35+50)*1.1-.35)*Math.min(1,(U-5.5)/5)-.06:-.06)}c.computeVertexNormals(),c.setAttribute("rest",c.attributes.position);let u=new ne(c,vn({a:"#54402f",b:"#98795a",bump:.9,r0:.8,r1:1,crackDark:.35,scale:.16}));u.receiveShadow=!0,t.add(u);let f=[],d=(S,I,A,U)=>{for(let O=0;O<A;O++){let D=(O+U)/A*6.283,C=(O+1+U)/A*6.283,L=.022,B=new Xr,k=L/Math.max(S,.3),Z=L/I;B.absarc(0,0,I-L,D+Z,C-Z,!1),S>0?B.absarc(0,0,S+L,C-k,D+k,!0):B.lineTo(0,0);let X=new lo(B,{depth:.16,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:7});X.rotateX(-Math.PI/2),X.translate(0,-.185+(O*37+A*11)%7*.005,0),X.deleteAttribute("uv"),f.push(X)}};d(0,1.25,6,0),d(1.25,2.6,12,.3),d(2.6,4,18,.1),d(4,5.5,24,.4);let p=ch(f);p.setAttribute("rest",p.attributes.position);let v=new ne(p,vn({a:"#6e5f54",b:"#b3a08c",bump:.8,r0:.55,r1:.92,crackDark:.3,scale:.3}));v.receiveShadow=!0,t.add(v);let m=[];for(let S=0;S<15;S++){let I=S/15*6.283+.25,A=8.6+S*53%7*.5,U=1.4+S*29%11*.36;Math.cos(I)>.5||Math.cos(I)<-.9||m.push(Sh(S*3.1,1+S%3*.3,U*1.5,1.1,Math.sin(I)*A,U*.35,Math.cos(I)*A,9))}for(let S=0;S<26;S++){let I=S*2.4,A=6.1+S*17%9*.45,U=.14+S*13%7*.05;m.push(Sh(S*1.7,U,U*.8,U,Math.sin(I)*A,.05,Math.cos(I)*A,3))}let g=ch(m);g.setAttribute("rest",g.attributes.position);let b=new ne(g,vn({a:"#4f3a33",b:"#9a7663",bump:1.1,r0:.75,r1:1,crackDark:.5,scale:.17}));b.castShadow=b.receiveShadow=!0,t.add(b);let M=[];for(let S=0;S<22;S++){let I=S/22*6.283,A=33+S*7%5*2.4;M.push(Sh(S*5.3,6.5,6+S*31%7*1.1,5,Math.sin(I)*A,0,Math.cos(I)*A,10))}let y=ch(M);y.setAttribute("rest",y.attributes.position),t.add(new ne(y,vn({a:"#55383a",b:"#8d6560",bump:1,scale:.05})));let R=[[0,.95],[.98,.95],[1.05,.9],[1.05,.78],[.9,.7],[.82,.3],[.95,.14],[1.15,.08],[1.18,-.1]].map(S=>new at(...S)),w=new Qs(R.reverse(),64).toNonIndexed();w.deleteAttribute("uv"),w.computeVertexNormals(),w.setAttribute("rest",w.attributes.position);let x=new ne(w,vn({a:"#564a42",b:"#a8988a",bump:.9,r0:.5,r1:.9,crackDark:.5,scale:.4}));return x.castShadow=x.receiveShadow=!0,t.add(x),{key:o,rim:l,pedestal:x}}var wh=class{constructor(t){let e=this.n=900;this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*3),this.s=new Float32Array(e),this.a=new Float32Array(e),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.g=new Float32Array(e),this.sz=new Float32Array(e),this.i=0;let n=new Ne;for(let[a,o,l]of[["position",this.p,3],["color",this.c,3],["size",this.s,1],["alpha",this.a,1]])n.setAttribute(a,new Xe(o,l).setUsage(Po));this.mat=new je({transparent:!0,depthWrite:!1,blending:ui,uniforms:{h:{value:800}},vertexShader:"attribute float size,alpha; attribute vec3 color; varying vec4 c; uniform float h; void main(){ c=vec4(color,alpha); vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=pow(max(0.,1.-d),1.8); gl_FragColor=vec4(c.rgb*2.2*k*c.a+vec3(k*k*k*c.a),1.); }"}),this.pts=new Ya(n,this.mat),this.pts.frustumCulled=!1,t.add(this.pts);let s=Sh(4,.16,.16,.16,0,0,0,2);s.setAttribute("rest",s.attributes.position),this.dm=vn({a:"#777",b:"#fff",bump:.8,scale:2}),this.dn=70,this.deb=new $s(s,this.dm,this.dn),this.deb.castShadow=!0,this.deb.frustumCulled=!1,t.add(this.deb),this.d=Array.from({length:this.dn},()=>({p:new N(0,-9,0),v:new N,r:new Wn,w:0,s:0})),this.rings=Array.from({length:5},()=>{let a=new ne(new Yr(.82,1,64),new en({transparent:!0,blending:ui,depthWrite:!1,side:cn,opacity:0}));return a.userData={t:9,d:1,s:1},a.visible=!1,t.add(a),a}),this.o=new Ln;let r=new je({transparent:!0,depthWrite:!1,depthTest:!1,blending:ui,side:cn,uniforms:{c:{value:new St},k:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k; void main(){ float x=u.x*2.-1., y=(u.y*2.-1.); float w=(1.-x*x); float d=1.-smoothstep(0.,w,abs(y+.35*w-.2)); float a=d*smoothstep(0.,.25,k*1.9-u.x)*(1.-smoothstep(.35,1.,k)); gl_FragColor=vec4((c*2.2+vec3(d*d))*a,1.); }"});this.slashes=Array.from({length:6},()=>{let a=new ne(new xs(1,.26),r.clone());return a.visible=!1,a.renderOrder=5,a.userData={t:0},t.add(a),a}),this.si=0}spark(t,e,n=8,s=3,r=.12,a=.6,o=6,l=.5){let c=new St(e);for(let h=0;h<n;h++){let u=this.i=(this.i+1)%this.n,f=u*3,d=Math.random()*6.283,p=Math.random()*2-1,v=Math.sqrt(1-p*p),m=s*(.3+Math.random());this.p[f]=t.x,this.p[f+1]=t.y,this.p[f+2]=t.z,this.v[f]=v*Math.cos(d)*m,this.v[f+1]=(p+l)*m,this.v[f+2]=v*Math.sin(d)*m,this.c[f]=c.r,this.c[f+1]=c.g,this.c[f+2]=c.b,this.sz[u]=r*(.5+Math.random()),this.max[u]=this.life[u]=a*(.5+Math.random()),this.g[u]=o}}gather(t,e,n=2,s=1.8){let r=new St(e);for(let a=0;a<n;a++){let o=this.i=(this.i+1)%this.n,l=o*3,c=new N().randomDirection(),h=.4;this.p[l]=t.x+c.x*s,this.p[l+1]=Math.max(.05,t.y+c.y*s),this.p[l+2]=t.z+c.z*s;for(let u=0;u<3;u++)this.v[l+u]=(t.getComponent(u)-this.p[l+u])/h;this.c[l]=r.r,this.c[l+1]=r.g,this.c[l+2]=r.b,this.sz[o]=.14,this.max[o]=this.life[o]=h,this.g[o]=0}}ring(t,e,n=3,s=.45,r=!1,a){let o=this.rings.find(l=>!l.visible)||this.rings[0];o.visible=!0,o.position.copy(t),o.material.color.set(e).multiplyScalar(2),o.userData={t:0,d:s,s:n},r?o.rotation.set(-Math.PI/2,0,0):a&&o.quaternion.copy(a.quaternion)}slash(t,e,n,s,r){let a=this.slashes[this.si=(this.si+1)%6];a.visible=!0,a.position.copy(t),a.quaternion.copy(r.quaternion),a.rotateZ(-n),a.scale.set(s,s,1),a.material.uniforms.c.value.set(e),a.userData.t=0}burst(t,e,n=40){this.dm.userData.u.uB.value.set(e),this.dm.userData.u.uA.value.set(e).multiplyScalar(.35);for(let s=0;s<this.dn;s++){let r=this.d[s];if(s>=n){r.s=0;continue}r.p.copy(t).add(new N().randomDirection().multiplyScalar(.6)),r.v.randomDirection().multiplyScalar(3+Math.random()*5),r.v.y=Math.abs(r.v.y)+2,r.w=4+Math.random()*10,r.s=.5+Math.random()*1.7}}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.a[e]=0,this.s[e]=0;continue}this.life[e]-=t;let n=e*3,s=Math.max(0,this.life[e]/this.max[e]);this.v[n+1]-=this.g[e]*t,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.p[n+1]<.03&&this.g[e]>0&&(this.p[n+1]=.03,this.v[n+1]*=-.45),this.a[e]=s,this.s[e]=this.sz[e]*(.4+s*.6)}for(let e of Object.values(this.pts.geometry.attributes))e.needsUpdate=!0;this.d.forEach((e,n)=>{e.s>0&&(e.v.y-=14*t,e.p.addScaledVector(e.v,t),e.p.y<.08&&(e.p.y=.08,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w*=.6,e.s-=t*1.2),e.r.x+=e.w*t,e.r.y+=e.w*t*.7),this.o.position.copy(e.p),this.o.rotation.copy(e.r),this.o.scale.setScalar(Math.max(1e-4,e.s)),this.o.updateMatrix(),this.deb.setMatrixAt(n,this.o.matrix)}),this.deb.instanceMatrix.needsUpdate=!0;for(let e of this.slashes)e.visible&&(e.userData.t+=t/.1,e.material.uniforms.k.value=e.userData.t,e.userData.t>=1&&(e.visible=!1));for(let e of this.rings)if(e.visible){let n=e.userData;n.t+=t;let s=n.t/n.d;if(s>=1){e.visible=!1;continue}e.scale.setScalar(.2+n.s*(1-(1-s)**3)),e.material.opacity=(1-s)*.9}}};var ri={tap:{name:"\u304B\u305F\u304F",move:"\u308C\u3093\u3060\u30D1\u30F3\u30C1",how:"\u308C\u3093\u3060\u3067 \u30BF\u30C3\u30D7\uFF01",color:"#ffb070"},zig:{name:"\u3051\u3092\u306F\u3084\u3059",move:"\u3044\u306A\u305A\u307E",how:"\u30AE\u30B6\u30AE\u30B6\u306B \u3046\u3054\u304B\u305B\uFF01",color:"#ffe95a"},circ:{name:"\u307F\u304C\u304F",move:"\u305F\u3064\u307E\u304D",how:"\u307E\u308B\u304F \u3050\u308B\u3050\u308B\uFF01",color:"#7df0c8"},hold:{name:"\u305F\u3081\u308B",move:"\u306F\u3069\u3046\u307B\u3046",how:"\u304A\u3057\u3063\u3071\u306A\u3057 \u2192 \u306F\u306A\u305B\uFF01",color:"#b58cff"}},Th=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},Eh=class{constructor(t){this.emit=t,this.loose=!1,this.reset(0,0)}reset(t,e){this.p=[t,e],this.c=[t,e],this.path=0,this.chords=[],this.h=null,this.newLoop(),this.hx=t,this.hy=e,this.hold=0,this.moved=!1}newLoop(){this.turn=0,this.area=0,this.peri=0}move(t,e,n){Math.hypot(t-this.hx,e-this.hy)>12&&(this.hx=t,this.hy=e,this.hold=0,this.moved=!0);let s=Math.max(7,n*.022),r=t-this.p[0],a=e-this.p[1],o=Math.hypot(r,a);if(o<s)return;let l=Math.atan2(a,r),c=this.p[0]-this.c[0],h=this.p[1]-this.c[1],u=Math.hypot(c,h);if(this.h!==null){let p=Math.atan2(Math.sin(l-this.h),Math.cos(l-this.h));Math.abs(p)>1.9||this.turn*p<0&&Math.abs(p)>.5?this.newLoop():this.turn+=p}this.h=l,this.peri+=o,this.area+=(this.p[0]*e-t*this.p[1])/2,this.peri===o&&(this.lx=this.p[0],this.ly=this.p[1]);let f=this.loose?1:2;if(Math.abs(this.turn)>5.6+(f-1)*6){let p=Math.abs(this.area+(t*this.ly-this.lx*e)/2),v=12.57*p*f/(this.peri*this.peri)>.5&&this.peri>n*.3;if(this.newLoop(),v){this.chords=[],this.c=[t,e],this.path=0,this.emit("circ"),this.p=[t,e];return}}if(u>s*1.5&&(c*r+h*a)/(u*o)<(this.loose?.45:.2)||u>n*.45){let p=u/Math.max(1,this.path)>(this.loose?.93:.86),v=Math.atan2(h,c);if(p&&u>n*.06){let m=this.chords,g=m.length,b=g?Math.sign(Math.sin(v-m[g-1].a)):0;m.push({a:v,side:b,l:u,x:(this.p[0]+this.c[0])/2,y:(this.p[1]+this.c[1])/2}),m.length>4&&m.shift();let M=m.length,y=m[M-1],R=m[M-2],w=m[M-3];M>=4&&Th(y.a,R.a)>.5&&Th(R.a,w.a)>.5&&y.side!==R.side&&Th(y.a,w.a)<.6?(this.chords=m.slice(this.loose?-2:-1),this.emit("zig")):this.loose&&M>=4&&this.drift(m)>.36?(this.chords=m.slice(-3),this.emit("zig")):(!R||Th(y.a,R.a)<=.5)&&this.emit("line",v)}this.c=[this.p[0],this.p[1]],this.path=0}this.path+=o,this.p=[t,e]}drift(t){let e=t[0],n=t[t.length-1],s=n.x-e.x,r=n.y-e.y,a=t.reduce((o,l)=>o+l.l,0)/t.length;return Math.abs(-Math.sin(e.a)*s+Math.cos(e.a)*r)/a}tick(t){this.hold+=t}};var Te,Cs,Ah,Rh,zo,ua=0,fa=0,dr="calm",n0=!1,Lf=[0,2,4,7,9],Qe=i=>440*2**(i/12);function Ho(){if(Te){Te.state!=="running"&&Te.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Te=new i,Te.resume();let t=Te.createDynamicsCompressor();t.connect(Te.destination),Cs=Te.createGain(),Cs.gain.value=n0?0:.7,Cs.connect(t),Ah=Te.createBuffer(1,Te.sampleRate,Te.sampleRate);let e=Ah.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=Te.createBufferSource();n.buffer=Ah,n.loop=!0,zo=Te.createBiquadFilter(),zo.type="bandpass",zo.Q.value=1.3,Rh=Te.createGain(),Rh.gain.value=0,n.connect(zo).connect(Rh).connect(Cs),n.start(),fa=Te.currentTime+.1}function i0(i){n0=i,Cs&&Cs.gain.setTargetAtTime(i?0:.7,Te.currentTime,.03)}function s0(i){Te&&(i?Te.suspend():Te.resume())}function da(i){dr=i}function ss(i,t=0){if(!Te)return;let e=Te.currentTime;Rh.gain.setTargetAtTime(Math.min(.42,i*.3),e,.025),zo.frequency.setTargetAtTime(500+t*500+Math.min(2600,i*1700),e,.04)}function Me(i,{t=0,d:e=.2,g:n=.2,type:s="sine",to:r,a=.004}={}){if(!Te)return;let o=Te.currentTime+t,l=Te.createOscillator(),c=Te.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+a),c.gain.exponentialRampToValueAtTime(8e-4,o+e),l.connect(c).connect(Cs),l.start(o),l.stop(o+e+.02)}function En({t:i=0,d:t=.15,g:e=.3,f:n=1e3,to:s,type:r="lowpass",q:a=.7}={}){if(!Te)return;let o=Te.currentTime+i,l=Te.createBufferSource(),c=Te.createBiquadFilter(),h=Te.createGain();l.buffer=Ah,l.loop=!0,c.type=r,c.Q.value=a,c.frequency.setValueAtTime(n,o),s&&c.frequency.exponentialRampToValueAtTime(s,o+t),h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(8e-4,o+t),l.connect(c).connect(h).connect(Cs),l.start(o,Math.random()*.5),l.stop(o+t+.02)}var Dt={tick(i){let t=Lf[i%5]+12*(Math.floor(i/5)%3)-5;Me(Qe(t+12),{d:.16,g:.11,type:"triangle"}),Me(Qe(t+24),{d:.08,g:.04})},level(i){[0,4,7,12,16].forEach((t,e)=>Me(Qe(t+i*2-2),{t:e*.05,d:.35,g:.16,type:"triangle"})),En({d:.5,g:.12,f:3e3,to:9e3,type:"highpass"}),Me(90,{d:.35,g:.5,to:40})},rare(){[0,7,12,16,19,24,28].forEach((i,t)=>{Me(Qe(i),{t:t*.07,d:.7,g:.16,type:"triangle"}),Me(Qe(i+12),{t:t*.07+.02,d:.5,g:.06,type:"sawtooth"})}),Me(60,{d:.9,g:.6,to:30})},charge(i){Me(Qe(-5+i*5),{d:.25,g:.2,type:"square"}),Me(Qe(7+i*5),{t:.05,d:.3,g:.13,type:"triangle"})},swing(){En({d:.22,g:.3,f:500,to:3500,type:"bandpass",q:1.5})},hit(i=1){En({d:.13+i*.06,g:.5,f:2500+i*600,to:200}),Me(170,{d:.18+i*.07,g:.65,to:38}),Me(320,{d:.06,g:.2,type:"square",to:90})},flurry(i){En({d:.07,g:.3,f:3e3,to:400}),Me(150+i%8*28,{d:.09,g:.35,to:60})},counter(){[1200,1830,2710].forEach(i=>Me(i,{d:.9,g:.09})),this.hit(3)},hurt(){Me(220,{d:.35,g:.35,type:"sawtooth",to:60}),En({d:.25,g:.45,f:900,to:100})},dodge(){En({d:.2,g:.35,f:900,to:5200,type:"bandpass",q:1.2}),Me(500,{d:.14,g:.08,to:1100})},clang(){[1900,2850].forEach(i=>Me(i,{d:.12,g:.06,type:"square"})),En({d:.04,g:.15,f:5e3,type:"highpass"})},brk(){En({d:.35,g:.5,f:6e3,to:400}),[0,7,12].forEach((i,t)=>Me(Qe(i+7),{t:t*.04,d:.3,g:.13,type:"triangle"}))},piyo(){[0,.16,.42].forEach(i=>{Me(2100,{t:i,d:.09,g:.2,to:3300}),Me(3100,{t:i+.07,d:.08,g:.16,to:2300})})},orb(i){Me(Qe(Lf[i%5]+12*Math.floor(i/5)),{d:.18,g:.14,type:"triangle"})},strike(i,t,e){let n={arm:190,leg:150,tail:120,head:95}[i];En({d:e?.2:.09,g:e?.55:.36,f:e?3800:2600,to:220}),Me(n+t%6*9,{d:e?.26:.12,g:e?.65:.42,to:40})},tele(i){i==="U"?(Me(95,{d:.5,g:.35,type:"sawtooth",to:55,a:.05}),En({d:.45,g:.25,f:250,q:2})):(Me(Qe(7),{d:.12,g:.16,type:"square"}),Me(Qe(7),{t:.14,d:.12,g:.16,type:"square"}))},warn(){Me(Qe(3),{d:.12,g:.16,type:"square"}),Me(Qe(3),{t:.16,d:.12,g:.16,type:"square"})},now(){Me(Qe(19),{d:.14,g:.2,type:"triangle"})},roar(i){Me(i?75:130,{d:i?1.1:.6,g:.4,type:"sawtooth",to:i?42:70,a:.06}),En({d:i?1.1:.6,g:.35,f:400,to:150,q:3})},boom(){En({d:1.1,g:.8,f:1800,to:50}),Me(110,{d:1,g:.8,to:24})},win(){[0,0,0,5,9,12].forEach((i,t)=>{let e=[0,.12,.24,.36,.5,.64][t];Me(Qe(i),{t:e,d:t===5?.9:.16,g:.17,type:"square"}),Me(Qe(i-5),{t:e,d:t===5?.9:.16,g:.1,type:"triangle"})})},lose(){[0,-2,-4,-7].forEach((i,t)=>Me(Qe(i-5),{t:t*.2,d:.4,g:.18,type:"triangle"}))},tap(){Me(Qe(7),{d:.09,g:.18,type:"triangle",to:Qe(14)})},stamp(){Me(140,{d:.14,g:.55,to:50}),En({d:.07,g:.35,f:2200})}},H1={calm:[0,,,,0,,,,-5,,,,-3,,,,],battle:[0,,0,,3,,0,,5,,3,,-2,,-2,0],boss:[0,0,,0,1,,0,,0,0,,0,-4,,-2,,]};function r0(){if(!Te||Te.state!=="running")return;let i=dr==="calm"?100:dr==="boss"?148:136,t=60/i/4;for(fa<Te.currentTime-.3&&(fa=Te.currentTime);fa<Te.currentTime+.12;){let e=ua%16,n=Math.max(0,fa-Te.currentTime),s=H1[dr][e];s!==void 0&&Me(Qe(s-36),{t:n,d:t*1.8,g:dr==="calm"?.13:.2,type:dr==="calm"?"triangle":"sawtooth"}),dr==="calm"?([0,3,6,10,13].includes(e)&&Me(Qe(Lf[(ua*7+(ua>>4))%5]-12+e%2*12),{t:n,d:.3,g:.05}),e%8===4&&En({t:n,d:.05,g:.05,f:5e3,type:"highpass"})):([0,6,8,11].includes(e)&&(Me(105,{t:n,d:.2,g:.45,to:42}),En({t:n,d:.04,g:.12,f:900})),(e===4||e===12)&&En({t:n,d:.13,g:.16,f:1800,type:"bandpass"}),e%2===0&&En({t:n,d:.03,g:.05,f:7e3,type:"highpass"}),ua%64>=32&&e%4===2&&Me(Qe([0,3,7,10][(ua>>2)%4]-0),{t:n,d:.15,g:.045,type:"square"})),fa+=t,ua++}}var ot=i=>document.getElementById(i),Ot=(i,t,e)=>new N(i,t,e),{clamp:Ri,lerp:Le}=ii,jf=new URLSearchParams(location.search).has("dev"),a0=["\u30C8\u30B2\u30C9\u30F3","\u30C4\u30F3\u30AC\u30FC","\u30CF\u30EA\u30B4\u30F3","\u30AC\u30B7\u30AC\u30B7","\u30CE\u30D3\u30ED\u30F3","\u30CB\u30E7\u30ED\u30AC","\u30BF\u30EF\u30B4\u30F3","\u30C9\u30C3\u30B7\u30F3","\u30BA\u30E2\u30E2","\u30C7\u30AB\u30DC\u30F3","\u30DE\u30EB\u30DD\u30F3","\u30DD\u30E8\u30BF","\u30B4\u30EF\u30C3\u30C1","\u30D3\u30EA\u30AC\u30F3","\u30E2\u30AF\u30BE\u30FC"],x0="surisuri-monster",Bt={best:0,zukan:[],mats:["clay"],sp:[]};try{Bt={...Bt,...JSON.parse(localStorage.getItem(x0)||"{}")}}catch{}var _0=["run","goal","know","tut","dS","dU"],Qf=()=>Object.fromEntries(_0.filter(i=>Bt[i]!==void 0).map(i=>[i,Bt[i]]));Bt.slot=[0,1,2].includes(Bt.slot)?Bt.slot:0;Bt.slots=Array.from({length:3},(i,t)=>Bt.slots?.[t]||{});Bt.slots[Bt.slot]=Qf();function v0(i){Bt.slots[Bt.slot]=Qf(),Bt.slot=i;for(let t of _0)delete Bt[t];Object.assign(Bt,structuredClone(Bt.slots[i])),Jn()}var Jn=()=>{Bt.slots[Bt.slot]=Qf();try{localStorage.setItem(x0,JSON.stringify(Bt))}catch{}},pr=ot("c"),An=new jc({canvas:pr,antialias:!0,powerPreference:"high-performance"});An.toneMapping=ir;An.toneMappingExposure=.92;An.shadowMap.enabled=!0;An.shadowMap.type=er;var sn=new Xs,Xt=new On(42,1,.1,120),ya=new ih(An,new tn(4,4,{type:nn,samples:4})),G1=new ra(new at(4,4),.18,.5,1.6);ya.addPass(new sh(sn,Xt));ya.addPass(G1);ya.addPass(new rh);var Nh=2;function td(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,[1.25,1.5,2][Nh]);An.setPixelRatio(e),An.setSize(i,t,!1),ya.setPixelRatio(e),ya.setSize(i,t),Xt.aspect=i/t,Xt.updateProjectionMatrix(),At&&(At.mat.uniforms.h.value=t*e*1.3)}var Vh=e0(An,sn),At=new wh(sn),rt=new xh,mr=new ph(rt),Zn=rt.group;sn.add(Zn);addEventListener("resize",td);td();var be=0,Gf=1,Ph=0,Uh=0,Fe=0,os=0,Wf=new Set,Ds={out:i=>1-(1-i)**3,in:i=>i*i*i,io:i=>i*i*(3-2*i),back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2,lin:i=>i},Ei=(i,t,e=Ds.io)=>new Promise(n=>{let s={t:0,d:i,f:r=>t(e(r)),r:n};Wf.add(s)}),rs=i=>Ei(i,()=>{}),Wo=i=>{Uh=Math.max(Uh,i)},ls=(i,t)=>{Gf=i,Ph=t},yn=i=>{try{navigator.vibrate?.(i)}catch{}};function Vn(i=.7,t="#fff"){let e=ot("flash");e.style.transition="none",e.style.background=t,e.style.opacity=i,e.offsetWidth,e.style.transition="opacity .35s",e.style.opacity=0}function Mn(i,t="#ffd23c",e=1.2,n=""){let s=document.createElement("span");if(s.textContent=i,s.style.color=t,ot("call").style.fontSize=`min(${Math.min(14.5,84/[...i].length)}vw, 19vh, 104px)`,s.style.setProperty("--d",e+"s"),n){let r=document.createElement("small");r.textContent=n,s.append(r)}ot("call").replaceChildren(s),s.onanimationend=()=>s.remove()}var Df=Ot(0,0,0);function as(i){return Df.copy(i).project(Xt),[(Df.x*.5+.5)*innerWidth,(-Df.y*.5+.5)*innerHeight]}function Ye(i,t,e=""){let[n,s]=as(i),r=document.createElement("div");r.className="n "+e,r.textContent=t,r.style.left=Ri(e==="tip"?innerWidth/2:n+(Math.random()-.5)*70,60,innerWidth-60)+"px",r.style.top=Ri(s+(Math.random()-.5)*60,110,innerHeight-90)+"px",ot("nums").append(r),r.onanimationend=()=>r.remove(),ot("nums").childElementCount>26&&ot("nums").firstChild.remove()}var We=(i,t=!0)=>ot(i).classList.toggle("hide",!t);function di(i,t="52%"){i&&(ot("hintT").textContent=i,ot("hint").style.top=t,ot("hint").style.left=ge==="sculpt"&&Xt.aspect>1?"35%":"50%"),We("hint",!!i),ot("near").style.opacity=i?0:1}var ge="title",V={stage:0,lv:0,power:0,mat:0,name:"",shot:"",exp:0,sp:"egg",parts:{head:0,arm:0,leg:0,tail:0},sh:{},tech:{}},Q={pos:Ot(0,2,0),yaw:0,yawT:0,sq:0,sqV:0,scale:1,tilt:0,roll:0,jig:Ot(0,0,0)},kt=null,it={home:Ot(.55,0,-2.5),pos:Ot(0,0,0),sq:0,sqV:0,lean:0,arms:0,yaw:0,hit:0,red:0,kx:0,crouch:0,roll:0,turn:0,armS:0,scale:1},gn={az:0,el:.12,dist:7,look:Ot(0,1.7,0)},Ps={az:0,el:.12,dist:7,look:Ot(0,1.7,0),k:3};function Ai(i,t,e,n,s,r,a=3,o){Object.assign(Ps,{az:i,el:t,dist:e,k:a}),Ps.look.set(n,s,r),o&&(Object.assign(gn,{az:i,el:t,dist:e}),gn.look.copy(Ps.look))}var Ma=(i,t)=>Math.max(i,t/Math.min(Xt.aspect,1.5));function ed(i,t=!0){kt&&sn.remove(kt.group),kt=Zm(i%Fo.length),sn.add(kt.group),kt.group.visible=!0,kt.inner.visible=!0,it.pos.set(t?.9:it.home.x,0,t?-4.6:it.home.z),it.scale=1,it.lean=it.arms=it.hit=it.red=it.kx=it.crouch=it.roll=it.turn=it.armS=0;let e=Math.floor(i/Fo.length),n=[["\u307F\u305A","zig","#5fa8ff"],["\u3044\u308F","hold","#b3a899"],["\u3069\u304F","circ","#c07bff"],["\u3084\u307F","hold","#77708c"],["\u307B\u306E\u304A","circ","#ff7a55"]],s=n.findIndex(a=>a[0]===kt.def.el),r=n[(s+e)%5];return kt.el=r[0],kt.elT=r[1],kt.mat.color.set(e%5?r[2]:"#fff"),kt.label=(e%5?r[0]+"\u306E ":"")+kt.def.name+(e>=5?" "+"\u2161\u2162\u2163\u2164"[Math.min(3,Math.floor(e/5)-1)]:""),kt.group.children[0].scale.setScalar(kt.def.size*(1+Math.min(e,20)*.012)),kt}function nd(){te.on=!1,$n.visible=!1,Zn.visible=!0,ge="title",da("calm"),rt.reset(),Bt.run?$0():(X1(),V.mat=3),rt.openT=1,ot("play").textContent=Bt.run?"\u3064\u3065\u304D\u304B\u3089":"\u3042\u305D\u3076",ot("fresh").style.display=Bt.run?"":"none",ed(Math.floor(Math.random()*5));{let i=Math.min(1,2.5/(rt.info.H+(V.sp==="dragon"&&V.age>1?1:0)));Q.scale=i*(Xt.aspect>1.15?1:.85)}Oh(!0),Q.yaw=0,Q.tilt=Q.roll=0,Vh.pedestal.position.y=0,["sculpt","battle","result","zukan","waza","ask","pick","hint"].forEach(i=>We(i,!1)),We("title"),W1(),Ai(...y0(),2,!0)}var Ih=!1;function W1(){ot("slots").replaceChildren(...Bt.slots.map((i,t)=>{let e=document.createElement("button"),n=i.run,s=document.createElement("small"),r=document.createElement("b"),a=document.createElement("em"),o=n&&Bt.zukan.find(l=>l.id===n.id);if(o?.i){let l=new Image;l.src=o.i,l.alt="",e.append(l)}else{let l=document.createElement("i");e.append(l)}return s.textContent=t+1,r.textContent=n?n.name:"\u3042\u304D",a.textContent=n?`Lv.${n.lv}`:"\u305F\u307E\u3054",e.append(s,r,a),e.className=t===Bt.slot?"on":"",e.onclick=()=>{Ih||t===Bt.slot||(Ho(),Dt.tap(),v0(t),nd())},e}))}var y0=()=>Xt.aspect>1.15?[.1,.1,6.9,-1.35,1.75,0]:[.1,.1,Ma(7.2,4.3),0,1.5,0];function X1(){V.sp="dragon",V.lv=50,V.age=3,V.parts={head:400,arm:400,leg:400,tail:480,neck:230,back:420,body:120},V.sh=ad(),V.tech={...od(),circ:200},mr.set("dragon",3),rt.furT=0,rt.setGrow(V.parts,!0)}var mt={on:!1,unit:0,n:0,resolve:null,part:"head",sp:"",done:0},id=18,Xo=i=>16+1.1*i,q1=i=>i?34:18,Nf=60,pa=20,ga=10,Xf=100,sd=i=>Math.floor((i>=Nf?1:i>=pa?1+(Nf-i)/(Nf-pa):i>=ga?2+(pa-i)/(pa-ga):3+(ga-i)*.1)*10+1e-6)/10;function M0(i,t){let e=[],n=t.toFixed(1)+"\u3073\u3087\u3046",s=sd(t);return i||e.push({t:"\u30CE\u30FC\u30C0\u30E1\u30FC\u30B8\uFF01",s:"\u3051\u3044\u3051\u3093\u3061 2\u3070\u3044",c:"#7fe6ff",x:2,a:0}),s>1&&e.push({t:t<=pa?"\u30B9\u30D4\u30FC\u30C9 \u3052\u304D\u306F\uFF01":"\u30BF\u30A4\u30E0 \u30DC\u30FC\u30CA\u30B9",s:`${n}\u30FB\u3051\u3044\u3051\u3093\u3061 ${s}\u3070\u3044`,c:"#8dff6a",x:s,a:0}),t<=ga&&e.push({t:"\u3057\u3093\u305D\u304F\uFF01\uFF01",s:`${n}\u30FB\u30DC\u30FC\u30CA\u30B9 +${Xf}`,c:"#ffd23c",x:1,a:Xf}),e}var rd=[8,20,35,60],Y1=[[90,7],[75,6],[60,5],[47,4],[35,3],[22,2],[14,1],[1,0]],Z1=i=>Y1.find(t=>i>=t[0])[1],ad=()=>Object.fromEntries(Nn.map(i=>[i,[0,0]])),od=()=>({zig:0,circ:0}),o0=[...Yn,"body"],b0=()=>te.on?{...te.st}:{long:o0.reduce((i,t)=>i+V.sh[t][0],0),wide:o0.reduce((i,t)=>i+V.sh[t][1],0),zig:V.tech.zig,circ:V.tech.circ},Gh=()=>{let i=b0();if(!te.on&&V.birth)for(let t in i)i[t]+=(V.birth[t]||0)*3;return i},l0=i=>1-Math.exp(-i/220),ld=()=>({hard:["dragon","golem","serpent"].includes(V.sp)?l0(V.tech.circ*1.5+30):0,shine:l0(V.tech.circ||0),aura:0,mecha:V.sp==="mecha",dragon:V.sp==="dragon",chick:V.sp==="egg"}),qo=i=>{let[t,e]=V.sh[i];return(t-e)/(t+e+5)},c0=i=>{let t=qo(i);return t>.3?"\u306A\u304C\u3044":t<-.3?"\u3075\u3068\u3044":""},Wh=i=>Math.floor(Math.sqrt(Math.max(0,V.parts[i]-2)/3.2)),qf=()=>Object.fromEntries(Nn.map(i=>[i,Wh(i)])),Uf=i=>Math.floor(Math.sqrt(Math.max(0,i)/4.5));function Ta(){let i=t=>Uf(Nn.reduce((e,n)=>e+V.sh[n][t],0));return{long:i(0),wide:i(1),circ:Uf(V.tech.circ),zig:Uf(V.tech.zig)}}var $1=i=>Math.min(11,(4+.25*i)*(pn[V.sp]?.spd||1)),S0=(i,t)=>i<1?0:Math.round(Math.sqrt(.28*(id+i*20.5)/4.5)*({slime:.7,golem:.5,crab:1,mush:.8,gyoro:1.3,dragon:1.1}[t]||1));function w0(){let i=Math.min(1,Ta().zig/15);return{fly:.42*i,jump:.6+.75*i,side:.5+.35*i,dist:Math.min(Xt.aspect<1?2.7:9,2+1.6*i),see:.24+.16*i,guard:.45}}var h0={head:"\u305F\u3066",neck:"\u305F\u3066",body:"\u305F\u3066",back:"\u3088\u3053"},J1=i=>`${hr[i].name}\uFF1A${h0[i]?h0[i]+"\u306B":"\u306E\u3073\u308B \u3080\u304D\u306B"} \u3053\u3059\u308B\u3068 \u306A\u304C\u304F`;function K1(i,t){let e=Ta();for(let n in e)e[n]>i[n]&&(Ye(t,`${Rf[n]} \u30A2\u30C3\u30D7\uFF01`,"tx"),Dt.charge(2),Q.sqV+=3,At.ring(t,"#ffe9a8",1.5,.3,!1,Xt))}var Fh=vn({a:"#d9c6a0",b:"#fff4d8",bump:.25,r0:.3,r1:.5,crackDark:0,coat:.5,scale:.9}),$n=(()=>{let i=[];for(let n=0;n<=40;n++){let s=n/40*Math.PI;i.push(new at(Math.sin(s)*(.86-.13*-Math.cos(s)),-Math.cos(s)*1.12))}let t=new Qs(i,48);t.setAttribute("rest",t.attributes.position);let e=new ne(t,Fh);return e.castShadow=!0,e.visible=!1,sn.add(e),e})(),u0=["#c8553a","#3f7fb5","#5c9a3c","#8a55b0","#d39a22"],te={on:!1,k:0,wob:0,r:null,st:{},pend:0,last:"wide"},T0=()=>({long:0,wide:0,zig:0,circ:0});async function j1(){Object.assign(te,{on:!0,k:0,wob:0,st:T0(),pend:0,last:"",rec:[]}),ba();for(let i of ot("how").children)i.classList.remove("on");Zn.visible=!1,$n.visible=!0,$n.scale.setScalar(1),Fh.userData.u.uA.value.set(u0[Math.floor(Math.random()*u0.length)]),Fh.userData.u.uB.value.set("#fff1d2"),ot("sculpt").classList.add("egg"),di(`\u305F\u307E\u3054\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3055\u308F\u308A\u304B\u305F\u3067 \u3051\u3044\u3068\u3046\u304C \u304B\u308F\u308B`,Xt.aspect>1?"46%":"45%"),await new Promise(i=>te.r=i),di(""),te.last&&E0(te.last,0),tb(),ls(.35,.5),Vn(1),Dt.boom(),Dt.rare(),Fe=.5,yn([40,30,90]),At.burst($n.position,"#fff1d2",46),At.spark($n.position,"#ffe9a8",130,8,.22,1,4),At.ring($n.position,"#ffe9a8",5,.6,!1,Xt),$n.visible=!1,Zn.visible=!0,te.on=!1,rt.openT=1,rt.mouthOpen=1;{Dt.piyo();let i=pn[mh(Gh())[0][0]].name;Mn("\u3046\u307E\u308C\u305F\uFF01","#ffd23c",1.9,`${i}\u306E \u305D\u3057\u3064\u304C \u3042\u308B \u3072\u3088\u3053`)}Q.sqV+=9,await Ei(.7,i=>{Q.scale=Le(.35,1,i)},Ds.back),Q.scale=1,rt.mouthOpen=.1,ot("sculpt").classList.remove("egg")}function E0(i,t){if(i==="zig"||i==="circ"){for(let n of te.rec||[])be-n.t<1.5&&(te.st[n.k]-=n.v,te.st[i]+=n.v);te.rec=[]}else(i==="long"||i==="wide")&&(te.rec||=[]).push({k:i,v:te.pend,t:be});te.st[i]+=te.pend+t,te.pend=0,te.last=i;let e={long:"#58d8ff",wide:"#ff8a2a"}[i]||ri[i].color;At.ring($n.position,e,1.9,.3,!1,Xt),At.spark($n.position.clone().add(Ot(0,0,.9)),e,10,4,.14,.5,2);for(let n of ot("how").children)n.classList.toggle("on",n.dataset.g===i)}function Q1(i,t){E0(i==="line"?Math.abs(Math.sin(t))>.707?"long":"wide":i,0)}function tb(){Object.values(te.st).every(t=>t<=0)&&(te.st={long:1,wide:1,zig:1,circ:1});let i=Object.values(te.st).reduce((t,e)=>t+e,0)||1;V.birth=Object.fromEntries(Object.entries(te.st).map(([t,e])=>[t,e/i*10])),te.on=!1,A0(),ba()}function A0(){let i=V.birth||T0();for(let t of Yn)V.parts[t]=4,V.sh[t]=[i.long/4,i.wide/4],rt.stT[t]=qo(t);for(let t of["zig","circ"])V.tech[t]=i[t];rt.setGrow(V.parts),V.sp="",Aa(!0)}function cd(i){if(!te.on||te.k>=1)return;let t=Math.floor(te.k*5);te.k=Math.min(1,te.k+i),te.wob+=i*3;let e=Fh.userData.u;e.uHard.value=te.k*.95,e.uC.value.set("#ffb52e").multiplyScalar(te.k**3*5),di(""),Math.floor(te.k*5)>t&&(Dt.clang(),Dt.tick(t*2),Fe=Math.max(Fe,.1+t*.03),yn(20),At.spark($n.position.clone().add(Ot(0,.2,.8)),"#fff1d2",14,4,.12,.5,8),te.wob+=.5),te.k>=1&&te.r()}async function eb(i){ge="sculpt",da("calm"),["title","result","battle"].forEach(t=>We(t,!1)),ed(V.stage),rt.openT=1,rt.mouthOpen=0,i&&(rt.reset(),V.lv=1,V.power=0,V.mat=0,V.exp=id,V.parts=Object.fromEntries(Nn.map(t=>[t,0])),V.sh=ad(),V.tech=od(),mt.sp="",Aa(!0),oa(rt.mat,Tn[0],1),oa(rt.lidMat,Tn[0],1)),Q.yaw=Q.yawT=0,Q.tilt=Q.roll=0,Q.scale=1,rt.measure(),Oh(!0),Vh.pedestal.position.y=0,Ai(...Xh(),3.5),ot("foeName").textContent=kt.label,ot("weakT").textContent=hr[kt.def.weak].name,ot("elT").textContent=kt.el,ot("elM").textContent=ri[kt.elT].move,ot("foeSp").textContent=S0(V.stage,kt.def.id),Object.assign(mt,{on:!0,unit:0,n:0,done:0,pend:0,cur:"",max:V.exp,rubbed:!1}),Yo(i?"arm":mt.part||"arm"),hd(Bt.min),ot("home").style.display=i?"none":"",ba(),We("sculpt"),i&&(mt.on=!1,await j1(),mt.on=!0,xr(),J.onClay=!1),di(i?`\u3059\u304D\u306A \u3068\u3053\u308D\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3046\u3054\u304B\u3057\u304B\u305F\u3067 \u306E\u3046\u308A\u3087\u304F\u304C \u304B\u308F\u308B`:"\u3082\u3063\u3068 \u305D\u3060\u3066\u3088\u3046\uFF01",Xt.aspect>1?"36%":"45%"),await new Promise(t=>mt.resolve=t),mt.on=!1,ss(0),di(""),We("sculpt",!1)}function hd(i){Bt.min=i,ot("sculpt").classList.toggle("min",!!i),ot("view").classList.toggle("on",!!i),ot("viewT").textContent=i?"\u3060\u3059":"\u304B\u304F\u3059"}var Xh=()=>{let i=rt.info,t=V.sp==="dragon"?1:0,e=Math.max(0,i.H+t*.75-2.2),n=1+Math.max(e*.2,(Math.max(i.W,qf().back?mr.span*3.9*(1+.4*rt.st.back):0)-2.9)*.16,0);if(Bt.min&&!te.on){let s=i.H+t*.6,r=Math.max(i.W,qf().back?mr.span*3.9*(1+.4*rt.st.back):0);return[0,.1,Math.max(Ma(6.2,3.4),(s+.9)*2.15,(r+.5)*1.9/Math.min(1.3,Xt.aspect)),0,.95+s*.46,0]}return[0,.13,Ma(7.4,5.1)*n,(Xt.aspect>1?1.15:0)*n,(Xt.aspect<1?1.74:1.55)+e*.4,0]};function Oh(i){let t=.95-rt.info.bottom*Q.scale;i?Q.pos.set(0,t,0):Q.pos.y+=(t-Q.pos.y)*.15}function Yo(i,t=!0){mt.part=i,t&&(Q.yawT=hr[i].yaw);for(let e of ot("parts").children)e.classList.toggle("on",e.dataset.p===i)}var nb={long:"\u305D\u3063\u3066 \u3053\u3059\u308B",wide:"\u3088\u3053\u304E\u3063\u3066 \u3053\u3059\u308B",zig:"\u30AE\u30B6\u30AE\u30B6\u306B \u3053\u3059\u308B",circ:"\u3050\u308B\u3050\u308B \u3053\u3059\u308B"};function ud(){let i=Bt.goal,t=Gh(),e=Object.values(t).reduce((r,a)=>r+a,0),n=i&&pn[i],s="";n&&(s=e<.02?Object.keys(n.r)[0]:Cf(i,t)),ot("goal").classList.toggle("set",!!n),ot("goalT").textContent=n?"\u3081\u3056\u3059 "+n.name:"\u3081\u3056\u3059 \u3051\u3044\u3068\u3046\u3092 \u3048\u3089\u3076",ot("goalN").textContent=n?`\u3064\u304E\u306F ${ha[s]}\uFF1A${te.on&&s==="long"?"\u305F\u3066\u306B \u3053\u3059\u308B":te.on&&s==="wide"?"\u3088\u3053\u306B \u3053\u3059\u308B":nb[s]}`:"";for(let r of ot("how").children)r.classList.toggle("next",r.dataset.g===s)}function R0(){ot("pickL").replaceChildren(...Object.entries(pn).slice(1).map(([i,t])=>{let e=document.createElement("button"),n=document.createElement("b"),s=document.createElement("small"),r=Object.entries(t.r).sort((a,o)=>o[1]-a[1]).map(([a])=>ha[a]);return n.textContent=t.name,s.textContent=r.length>1?r.join("\uFF0B"):r[0]+" \u3060\u3051",e.append(n,s),e.className=Bt.goal===i?"on":"",e.onclick=()=>{Dt.charge(2),Bt.goal=i,Jn(),We("pick",!1),ud()},e})),We("pick")}function ba(){{lb();let i=Zo(mt.part),[t,e]=mt.part==="body"?as(Ot(0,0,.5).applyMatrix4(rt.mesh.matrixWorld)):mt.part==="head"?as(Q.pos.clone().add(Ot(0,rt.headC.y,.3))):mt.part==="neck"||mt.part==="back"?as((mt.part==="neck"?Ot(0,.5+(rt.headC.y-.5)*.3,.35):Ot(0,.25,-.5)).applyMatrix4(rt.mesh.matrixWorld)):as(rt.anchor(rt.tips[{arm:"armR",leg:"legR",tail:"tail"}[mt.part]],Ot(0,0,0)).applyMatrix4(rt.mesh.matrixWorld));ot("guide").style.left=t+"px",ot("guide").style.top=e+"px",ot("guide").style.transform=`rotate(${Math.atan2(i[1],i[0])}rad)`,ot("guide").classList.toggle("off",J.id!==null&&J.onClay)}{let i=Ta();for(let t of ot("how").children)t.children[2].textContent=`${Rf[t.dataset.g]} ${i[t.dataset.g]}`}{let i=Gh(),t=Object.values(i).reduce((e,n)=>e+n,0);if(ot("near").style.visibility=t<.02?"hidden":"visible",t>=.02){let e=mh(i).slice(0,3);[...ot("near").children].forEach((n,s)=>{let[r,a]=e[s],o=Math.round(Math.max(0,a)**3*100);n.children[0].textContent=pn[r].name,n.children[1].textContent=o<97?`+${ha[Cf(r,i)]}`:"\u304B\u3093\u307A\u304D\uFF01",n.style.setProperty("--w",o+"%")})}}ud(),ot("role").textContent=J1(mt.part),ot("spT").textContent=Ea(),ot("lvT").textContent="Lv."+V.lv,ot("matT").textContent=Tn[V.mat].name,ot("sec").textContent=Math.ceil(V.exp),ot("clock").style.setProperty("--p",mt.max?V.exp/mt.max:0)}var fd=()=>rd.filter(i=>V.lv>=i).length,C0=["","\u3053\u3069\u3082\u306E ","\u308F\u304B\u3044 ","","\u3067\u3093\u305B\u3064\u306E "],Ea=()=>C0[V.sp==="egg"?0:fd()]+pn[V.sp].name;function Aa(i){let t=fd(),e=t===0?"egg":jm(Gh()),n=t!==V.age;if(rt.furT=t===0?.28+.75*(1-Math.exp(-(V.tech.zig||0)/22)):Math.min(1.25,(1-Math.exp(-(V.tech.zig||0)/130))*[0,1,1.05,1.15,1.25][t]),e===V.sp&&!n&&!i||(V.sp=e,V.age=t,mr.set(e,t),rt.setGrow(V.parts),i))return;if(n){Bt.sp.includes(e)||(Bt.sp.push(e),Jn()),Dt.rare(),Vn(1),ls(.3,.5),Fe=.45,Q.sqV+=10,yn([30,30,100]),At.ring(Q.pos,"#ffe9a8",5.5,.7,!1,Xt),At.spark(Q.pos,"#ffd23c",140,8,.22,1.1,3),At.spark(Q.pos,"#fff3b0",50,4,.16,1.4,1),Mn("\u3057\u3093\u304B\uFF01","#ffd23c",1.9,`${C0[t]}${pn[e].name}\u306B \u306A\u3063\u305F\uFF01`);return}let s=!Bt.sp.includes(e);s&&(Bt.sp.push(e),Jn()),Dt.charge(3),Vn(.45,"#ffe9a8"),At.ring(Q.pos,"#ffe9a8",4,.5,!1,Xt),At.spark(Q.pos,"#ffd23c",50,6,.17,.8,4),Fe=Math.max(Fe,.2),Q.sqV+=6,yn([20,20,50]),Mn(Ea()+"\uFF01","#ffd23c",1.2,s?"\u3057\u3093\u3057\u3085 \u306F\u3063\u3051\u3093":"\u3057\u3085\u305E\u304F \u3078\u3093\u304B")}function P0(){V.power-=Xo(V.lv),V.lv++;let i=V.mat;V.mat=Z1(V.lv);let t=Tn[V.mat],e=V.mat!==i&&V.lv>=rd[0],n=t.rim||t.crack||t.b;Bt.mats.includes(t.id)||(Bt.mats.push(t.id),Jn()),e&&t.rare?(Dt.rare(),Vn(.9),ls(.35,.5),Mn(t.name+"\uFF01","#ffd23c",1.5,"\u30EC\u30A2 \u305D\u3056\u3044"),Fe=.35,At.spark(Q.pos,n,120,8,.24,1.1,4),yn([30,40,30,40,90])):(Dt.level(V.lv),Vn(.35),Ye(Q.pos.clone().add(Ot(0,1.2,0)),e?t.name+"\uFF01":"\u30EC\u30D9\u30EB\u30A2\u30C3\u30D7\uFF01","tx"),Fe=.16,At.spark(Q.pos,n,60,6,.18,.8,5),yn(40)),At.ring(Q.pos,n,3.6,.5,!1,Xt),Q.sqV+=5,fd()!==V.age&&Aa();for(let s of fr)s.lv===V.lv&&setTimeout(()=>{ge==="sculpt"&&(Mn("\u3042\u305F\u3089\u3057\u3044 \u308F\u3056\uFF01","#7fe6ff",1.8,s.name),Dt.rare(),At.spark(Q.pos,"#7fe6ff",60,6,.18,.9,3))},1500)}async function ib(){if(!mt.on||mt.rounding)return;mt.rounding=!0,Dt.swing(),Q.sqV-=7;let i=Math.max(0,Nn.reduce((t,e)=>t+V.parts[e],0)-16);await Ei(.45,()=>rt.relax(.2)),V.exp+=i,mt.max=V.exp,mt.done=0;for(let t of Nn)V.parts[t]=0;V.sh=ad(),V.tech=od();for(let t of Nn)rt.stT[t]=0;A0(),mt.refund=i,ba(),mt.rounding=!1}var f0=new po,d0=new at,Ff=new Qn,Yf=Ot(0,0,0),xa=Ot(0,0,0),Zf=new Ae,J={id:null,x:0,y:0,px:0,py:0,onClay:!1,depth:Ot(0,0,0),spd:0,sx:0,sy:0,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0,dir:new at},sb=(i,t)=>(d0.set(i/innerWidth*2-1,1-t/innerHeight*2),f0.setFromCamera(d0,Xt),f0.ray);function _a(i,t){rt.mesh.updateWorldMatrix(!0,!1),Zf.copy(rt.mesh.matrixWorld).invert();let e=sb(i,t).clone().applyMatrix4(Zf);return e.direction.normalize(),e}var Ti=new Eh((i,t)=>{te.on?Q1(i,t):ge==="battle"?i==="line"?G0(t):kh(i):ge==="sculpt"&&cb(i,t)}),ze=new Mh,$f=()=>Math.min(innerWidth,innerHeight,700);function xr(){Object.assign(J,{sx:J.x,sy:J.y,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0}),J.dir.set(0,0),Ti.loose=ge==="sculpt",Ti.reset(J.x,J.y)}pr.addEventListener("pointerdown",i=>{if(Ho(),J.id===null){J.id=i.pointerId;try{pr.setPointerCapture(i.pointerId)}catch{}if(J.x=J.px=i.clientX,J.y=J.py=i.clientY,J.onClay=!1,J.part=null,xr(),ze.start(J.x,J.y),wa(),ge==="sculpt"&&mt.on){let t=rt.pick(_a(J.x,J.y));t>=0&&(J.onClay=!0,J.depth.fromArray(rt.pos,t*3))}}});pr.addEventListener("pointermove",i=>{if(i.pointerId===J.id){if(ge==="battle"){for(let t of i.getCoalescedEvents?.()||[])ze.add(t.clientX,t.clientY,$f());ze.add(i.clientX,i.clientY,$f())}J.x=i.clientX,J.y=i.clientY}});var rb=i=>{if(i.pointerId!==J.id)return;let t=J.t<.3,e=J.x-J.sx,n=J.y-J.sy;if(te.on&&t&&J.dist<12&&(cd(.045),Dt.strike("arm",1,!1)),ge==="sculpt"&&mt.on&&J.onClay&&t&&!Ti.moved&&pb(),ge==="battle"&&_.on&&_.rush<=0&&!J.dodged&&!hn()){let s=ze.end(be,$f());if(wa(),s){_.charge=0,J.id=null,W0(s);return}if(ze.last&&ze.last.t===be){let{a:r,b:a}=ze.last,o=Math.abs(a[1]-r[1])/(Math.abs(a[0]-r[0])+1);if(o>.4&&o<2.5){J.id=null;return}}}else ze.cancel();if(ge==="battle"&&_.on&&_.charge>0){let s=_.charge;_.charge=0,s>=1&&kh("hold")}else ge==="battle"&&_.on&&!J.dodged&&(t&&J.rev===0&&Math.hypot(e,n)>I0()?hn()?dd(e,n):G0(Math.atan2(n,e),!0):t&&J.dist<12&&kh("tap"));J.id=null};pr.addEventListener("pointerup",rb);pr.addEventListener("pointercancel",i=>{i.pointerId===J.id&&(J.id=null,ze.cancel(),wa())});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest?.("#zukan, #waza, #pick")||i.preventDefault()},{passive:!1});var I0=()=>Math.max(30,Math.min(innerWidth,innerHeight)*.085);function ab(i){let t=J.x-J.px,e=J.y-J.py,n=Math.hypot(t,e),s=n/Math.min(innerWidth,innerHeight,700);if(J.spd=Le(J.spd,J.id!==null?s/Math.max(i,.008):0,.35),J.t+=i,J.id!==null&&(Ti.tick(i),Ti.hold>.28&&mb(i)),J.id===null||n<.5){if(J.still+=i,J.id!==null&&J.still>.1&&J.dist>12&&!(_.charge>0)){let r=Ti.hold;xr(),Ti.hold=r}ss(J.id===null?0:J.spd*.3);return}if(J.still=0,J.dist+=n,te.on){{let r=Math.min(s*.25,i*.21);te.pend+=r,cd(r),Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700))}At.spark($n.position.clone().add(Ot((Math.random()-.5)*1.2,(Math.random()-.5)*1.5,.8)),"#ffe9b8",2,2,.1,.4,5),ss(J.spd*.5,te.k),J.px=J.x,J.py=J.y;return}if(ge==="sculpt"&&mt.on){if(!J.onClay){let r=rt.pick(_a(J.x,J.y));r>=0&&(J.onClay=!0,J.depth.fromArray(rt.pos,r*3))}J.onClay?gb(i,s):(Q.yawT=Q.yaw+=t*.009,ss(0))}else ge==="battle"&&Tb(s,t,e,n);J.px=J.x,J.py=J.y}var Of=Ot(0,0,0),Bf=Ot(0,0,0),kf=Ot(0,0,0);function Zo(i,t=1){if(i==="head"||i==="neck"||i==="body")return[0,-1];if(i==="back")return[1,0];rt.mesh.updateWorldMatrix(!0,!1);let e=c=>as(c.applyMatrix4(rt.mesh.matrixWorld)),n=i==="tail"?"tail":i+(t>0?"R":"L"),s=e(i==="arm"?Ot(.46*t,.16,.06):i==="leg"?Ot(.28*t,-.45,0):Ot(0,-.28,-.36)),r=e(Ot(0,0,0).fromArray(rt.pos,rt.tips[n]*3)),a=r[0]-s[0],o=r[1]-s[1],l=Math.hypot(a,o);return l<8?i==="leg"?[0,1]:[Math.sign(a)||1,0]:[a/l,o/l]}var ob=(i,t,e)=>{let[n,s]=Zo(t,e);return Bh(i,Math.atan2(s,n))<.785};function lb(){let[i,t]=Zo(mt.part),e=Math.atan2(t,i),n=(s,r)=>{document.querySelector(`#how [data-g=${s}]`).children[0].style.transform=`rotate(${r}rad)`};n("long",e),n("wide",e+Math.PI/2)}function cb(i,t){if(!mt.on||mt.pend<=0)return;let e=mt.pend,n=mt.pp,s=xa.clone(),r=Ta();if(mt.pend=0,i==="line"){let a=c0(n),o=ob(t,n,mt.side);V.sh[n][o?0:1]+=e,(mt.rec||=[]).push({part:n,i:o?0:1,use:e,t:be}),rt.stT[n]=qo(n),mt.cur=o?"long":"wide";let l=c0(n);l&&l!==a&&(Ye(s,l==="\u306A\u304C\u3044"?"\u306A\u304C\u304F \u306A\u3063\u305F\uFF01":"\u3075\u3068\u304F \u306A\u3063\u305F\uFF01","tx"),Dt.charge(2))}else{let a=0;for(let o of mt.rec||[])if(be-o.t<1.5){let l=Math.min(o.use,V.sh[o.part][o.i]);V.sh[o.part][o.i]-=l,a+=l,rt.stT[o.part]=qo(o.part)}mt.rec=[],hb(i,e+a,s)}K1(r,s),Aa();for(let a of ot("how").children)a.classList.toggle("on",a.dataset.g===mt.cur)}function hb(i,t,e){mt.cur=i,V.tech[i]+=t,At.ring(e,ri[i].color,1.5,.3,!1,Xt),At.spark(e,ri[i].color,16,4,.14,.5,2),Q.sqV+=3,Ye(e,{zig:"\u3082\u3075\u3063\uFF01",circ:"\u3064\u308B\u3093\uFF01"}[i],"fl"),i==="zig"&&(rt.fur.material.userData.u.uLen.value+=.05);for(let n of ot("how").children)n.classList.toggle("on",n.dataset.g===mt.cur)}var ub=(i,t)=>{i==="back"&&t<1&&Wh("back")>=1&&(Mn("\u306F\u306D\u304C \u306F\u3048\u305F\uFF01","#ffd23c",1.4,"\u305B\u306A\u304B\u3092 \u305D\u3060\u3066\u308B\u3068 \u304A\u304A\u304D\u304F\u306A\u308B"),Dt.rare(),At.spark(Re(),"#fff3b0",70,6,.18,.9,3))},fb={neck:["head","arm","back","body"],back:["tail","arm","neck","leg","body","head"],head:["neck"],tail:["back"]},L0=i=>{let t=rt.partOf(i),e={arm:[rt.tips.armR,rt.tips.armL],leg:[rt.tips.legR,rt.tips.legL]}[mt.part];if(e&&(t==="body"||t==="leg"&&mt.part==="arm")){for(let n of e)if(Math.hypot(...[0,1,2].map(s=>rt.pos[i*3+s]-rt.pos[n*3+s]))<(t==="body"?.5:.75)+rt.g[mt.part]*.4)return mt.part}return fb[mt.part]?.includes(t)?mt.part:t};function db(){let i=rt.pick(_a(J.x,J.y));if(i<0)return null;xa.fromArray(rt.pos,i*3).applyMatrix4(rt.mesh.matrixWorld);let t=L0(i);return t!==mt.part&&Yo(t,!1),t}function pb(){db()&&(Dt.tick(3),yn(8),Q.sqV-=3)}function mb(i){if(ge==="battle"&&_.on&&!hn()&&Ns("hold")&&_.rush<=0&&!_.dg&&_.hurt<=0){let t=_.charge;_.charge=Math.min(1,_.charge+i/.75),_.last=9,At.gather(Re(),ri.hold.color,3,1.3),t<1&&_.charge>=1&&(Dt.charge(3),At.ring(Re(),ri.hold.color,2.4,.3,!1,Xt),Ye(Re().add(Ot(0,.9,0)),"\u306F\u306A\u305B\uFF01","tx"))}}function gb(i,t){let e=_a(J.px,J.py);if(Xt.getWorldDirection(Yf).transformDirection(Zf),Ff.setFromNormalAndCoplanarPoint(Yf,J.depth),!e.intersectPlane(Ff,Of)||!_a(J.x,J.y).intersectPlane(Ff,Bf))return;let n=Bf.distanceTo(Of),s=Ri(Math.ceil(n/.14),1,4),r=V.exp>0&&!mt.rounding,a=r?Math.min(V.exp,t*4.2,i*7.5):0;mt.side=J.depth.x<0?-1:1;let o=Zo(mt.part,mt.side),l=J.x-J.px,c=J.y-J.py,h=Math.abs(o[0]*l+o[1]*c)/(Math.hypot(l,c)||1);mt.along=Le(mt.along??.7,h,.3),kf.copy(Bf).sub(Of).multiplyScalar(.22/s);let u=mt.part;for(let p=1;p<=s;p++){let v=p/s,m=rt.pick(_a(Le(J.px,J.x,v),Le(J.py,J.y,v)));m>=0?(J.depth.fromArray(rt.pos,m*3),u=J.part||=L0(m)):J.depth.addScaledVector(kf,2),r&&rt.rub(J.depth,kf,.4,a*.012/s)}Q.sqV+=Math.min(.5,t*2),Q.jig.x+=(J.x-J.px)*9e-4,mt.unit+=t,ss(J.spd*.55,Ri(V.power/Xo(V.lv),0,1)),xa.copy(J.depth).applyMatrix4(rt.mesh.matrixWorld);let f=Tn[V.mat];if(!r){mt.pend>0&&Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700)),mt.unit>1&&(mt.unit=0,Ye(xa,"\u3051\u3044\u3051\u3093\u3061\u304C \u306A\u3044\uFF01","sm"));return}u!==mt.part&&Yo(u,!1),mt.rubbed||(mt.rubbed=!0,setTimeout(()=>di(""),1100));let d=Wh(u);V.exp=Math.max(0,V.exp-a),V.parts[u]+=a,rt.setGrow(V.parts),mt.refund>0?mt.refund-=a:V.power+=a,mt.pend+=a,mt.pp=u,Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700)),t>.006&&At.spark(xa,mt.cur&&ri[mt.cur]?ri[mt.cur].color:mt.along>.707?"#58d8ff":"#ff8a2a",t>.03?5:2,2.6,.08,.5,7,.4),mt.unit>.8&&(mt.unit=0,mt.n++,Dt.tick(mt.n),yn(6)),ub(u,d),V.power>=Xo(V.lv)&&P0()}var _={},Vo=i=>hr[i].ang*Math.PI/180,Bh=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},xb={S:"\u3088\u3053\u306B \u3088\u3051\u308D\uFF01",U:"\u30B8\u30E3\u30F3\u30D7\uFF01"},Sa=(i=Q.scale)=>Ot(Xt.aspect<1?-.25:-.5,-rt.info.bottom*i,2.3),D0=()=>Xt.aspect<1?[.1,.34,Ma(9,4.5),.05,.75,0]:[.42,.24,8.4,0,1,0],Un=()=>Ot(it.pos.x,it.pos.y+kt.height*.5,it.pos.z),Re=()=>Ot(Q.pos.x,Q.pos.y+(rt.info.top+rt.info.bottom)*.5*Q.scale,Q.pos.z),_b=()=>Ot(Math.cos(gn.az),0,-Math.sin(gn.az));function vb(i){let t=id+i*20.5,e=1,n=t;for(;t>=Xo(e);)t-=Xo(e++);return{lv:e,p:Math.floor(Math.sqrt(Math.max(0,n/4-1)/3.2))}}var yb=(i,t)=>(1+.2*(i-1))*(.85+.1*t);async function Mb(){let i=V.stage,t=kt.def,e=rt.info,n=Ta(),s=vb(i),r=Math.min(1,i/60);Object.assign(_,{on:!1,over:!1,t:0,eng:0,last:9,cool:0,combo:0,seq:0,side:1,gauge:_.gauge||0,rush:0,rushU:0,n:0,dg:null,dgCool:0,hurt:0,yaw:0,spin:0,hop:0,charge:0,sv:n,turn:"wait",tt:0,ttM:1,left:0,bonus:1,shield:0,healed:0,taught:0,gotT:0,dodT:0,perfT:0,hits:0,clk:0,grace:0,tut:Bt.tut?-1:0,open:0,elSaid:0,lastT:"",rep:0,wk:0,told:{},mk:null,brk:0,miss:0,st:"idle",next:1,tele:0,act:null,ai:0,stun:0,shots:[],eMax:Math.round((i<1?500:640)*yb(s.lv,s.p)*(1+.55*r)*(t.boss?1.4:1)),pMax:100+9*V.lv,atk:7*(1+.2*(V.lv-1))*(1+.07*n.wide),cad:.19,hitP:(100+9*s.lv)*(Math.min(.19,.14+i*.01)+.03*r)*(t.boss?1.2:1)/(1+.09*n.circ)}),_.ag=w0(),_.eHp=_.eMax;{let f=pn[V.sp];_.atk*=f.atk||1,_.pMax=Math.round(_.pMax*(f.hp||1))}_.pHp=_.pMax,rt.openT=1;let a=Q.pos.clone(),o=Q.scale,l=1.7/Math.max(e.H,e.W*.9)*[.62,.78,.95,1.1,1.28][V.age||0],c=Sa(l),h=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));Ai(...D0(),2.6),Dt.swing(),da(t.boss?"boss":"battle"),Ei(.9,f=>{Vh.pedestal.position.y=-1.3*f},Ds.in);let u=it.pos.clone();return Ei(.9,f=>{it.pos.lerpVectors(u,it.home,f)}),await Ei(.75,f=>{Q.pos.lerpVectors(a,c,f),Q.pos.y+=Math.sin(f*Math.PI)*1.5,Q.scale=Le(o,l,f),Q.yaw=Q.yawT=Le(h,N0,f)}),Fe=.25,Q.sqV-=7,Dt.hit(1),At.ring(Ot(c.x,.06,c.z),"#ffcf9a",2.2,.4,!0),At.spark(Ot(c.x,.1,c.z),"#c98a5a",20,3,.16,.5,5),ot("eName").textContent=kt.label,ot("eWeak").textContent=`${kt.el}\u30BF\u30A4\u30D7\u30FB\u3088\u308F\u3066\u3093 ${hr[t.weak].name}`,ot("pName").textContent=V.name,ot("pLv").textContent=Ea(),ot("combo").textContent="",gr(),We("battle"),Dt.roar(t.boss),it.arms=1,it.sqV+=6,Fe=t.boss?.45:.2,Mn(kt.label,"#ff7a4a",1.1,t.boss?"\u30DC\u30B9 \u3068\u3046\u3058\u3087\u3046":""),await rs(1),it.arms=0,ge="battle",_.on=!0,J.px=J.x,J.py=J.y,xr(),_.tut>=0?(_.turn="me",Us(),Mn("\u308F\u3056\u306E \u308C\u3093\u3057\u3085\u3046","#ffd23c",1.3,"\u304A\u3066\u307B\u3093\u306E \u3068\u304A\u308A\u306B \u3046\u3054\u304B\u305D\u3046")):F0(),new Promise(f=>_.resolve=f)}var N0=2.75;function gr(){for(let[i,t,e]of[["eHp",_.eHp,_.eMax],["pHp",_.pHp,_.pMax]]){let n=`scaleX(${Ri(t/e,0,1)})`,s=ot(i);s.children[0].style.transform=n,s.children[1].style.transform=n}ot("fv").firstChild.style.transform=`scaleX(${_.rush>0?_.rush/3:Math.min(1,_.gauge)})`,ot("fv").classList.toggle("on",_.rush>0)}var Ns=i=>_.tut>=0&&["naname","tap"].includes(i)||V.lv>=(fr.find(t=>t.k===i)?.lv??1),Jf=()=>fr.filter(i=>Ns(i.k)),U0=i=>Math.abs(Math.sin(2*i))>.7;function bb(i){let t=fr.find(e=>e.k===i);be-(_.lockT||-9)>1.2&&(_.lockT=be,Ye(Re().add(Ot(0,1,0)),`${t.name}\u306F Lv.${t.lv}\u304B\u3089`,"tip"))}function Sb(i,t){let e=document.createElement("div"),n=t>=i.lv;e.className=n?"":"lock",e.innerHTML=`${If(i.k)}<p><b></b><span></span><em></em></p>`;let[s,r,a]=e.querySelectorAll("b, span, em");return s.textContent=i.name,r.textContent=i.how,a.textContent=n?i.em:`Lv.${i.lv}\u3067 \u304A\u307C\u3048\u308B`,e}var hn=()=>_.turn!=="me";function F0(){let i=S0(V.stage,kt.def.id);_.sv.long>=i?O0("\u305B\u3093\u305B\u3044 \u3053\u3046\u3052\u304D\uFF01",`\u306F\u3084\u3055 ${_.sv.long} \u305F\u3044 ${i}`):B0("\u3055\u304D\u3092 \u3068\u3089\u308C\u305F\uFF01",`\u306F\u3084\u3055 ${_.sv.long} \u305F\u3044 ${i}`)}function O0(i,t){_.bonus=!_.gotT&&_.dodT?_.perfT?2.2:1.6:1,_.turn="me",_.shield=0,_.healed=0,_.taught=0,_.st="idle",_.act=null,it.red=0,it.arms=0,_.ttM=$1(_.sv.long),_.tt=_.ttM+.6,_.grace=1.6,_.open=_.bonus>1?1:0,_.rep=0,_.lastT="",_.charge=0,xr(),J.id!==null&&ze.start(J.x,J.y),Us(),Mn(i||"\u304D\u307F\u306E \u30BF\u30FC\u30F3\uFF01",_.bonus>2?"#7fe6ff":"#ffd23c",1,t||(_.bonus>1?`\u3088\u3051\u305F\u306E\u3067 \u3053\u3046\u3052\u304D ${_.bonus}\u3070\u3044\uFF01`:"\u3044\u307E\u3060\u3001\u3053\u3046\u3052\u304D\uFF01")),Dt.charge(_.bonus>1?3:2),_.bonus>1&&(At.ring(Re(),"#ffd23c",3,.35,!1,Xt),At.spark(Re(),"#ffd23c",40,5,.16,.6,2),Q.sqV+=4)}function B0(i,t){let e=V.stage;_.turn="foe",_.st="idle",_.left=1+(e>=3?1:0)+(e>=15?1:0)+(kt.def.boss?1:0),_.next=.9,_.gotT=_.dodT=_.perfT=0,_.bonus=1,_.mk=null,_.charge=0,_.eng=Math.min(_.eng,.4),_.last=9,di(""),ot("mark").style.display=ot("demo").style.display="none",ze.cancel(),wa(),xr(),H0(),Mn(i||"\u3066\u304D\u306E \u30BF\u30FC\u30F3\uFF01","#ff7a4a",.9,t||"\u3046\u3054\u304D\u3092 \u307F\u3066 \u3088\u3051\u308D\uFF01"),Dt.swing()}function wb(){{let n=ot("btime"),s=_.clk,r=_.tut>=0?"":`${s<=ga?"f":s<=pa?"q":""}`;n.style.display=_.tut>=0?"none":"",n.className=r,n.textContent=`${s.toFixed(1)}\u3073\u3087\u3046\u30FB\u3051\u3044\u3051\u3093\u3061 ${sd(s)}\u3070\u3044${s<=ga?` +${Xf}`:""}${_.hits?"":"\u30FB\u30CE\u30FC\u30C0\u30E1"}`}let i=ot("ctr"),t=_.turn==="me",e=_.on&&!_.over&&_.tut<0&&_.rush<=0;i.style.display=e?"block":"none",e&&(ot("battle").classList.toggle("foeT",!t),i.className=t?_.bonus>2?"big":"":"foe",ot("ctrT").textContent=t?"\u304D\u307F\u306E \u30BF\u30FC\u30F3"+(_.bonus>1?` ${_.bonus}\u3070\u3044`:""):"\u3066\u304D\u306E \u30BF\u30FC\u30F3",ot("ctrB").style.transform=`scaleX(${t?Ri(_.tt/_.ttM,0,1):0})`)}function Tb(i,t,e,n){if(!_.on||_.over)return;if(ss(J.spd*.35,.4),J.dir.x*t+J.dir.y*e<0&&J.rev++,J.dir.set(t/n,e/n),_.rush>0){_.rushU+=i,_.rushU>.13&&(_.rushU=0,q0());return}let s=J.x-J.sx,r=J.y-J.sy;if(hn()){if(J.dodged||J.rev>0||J.t>.35)return;Math.hypot(s,r)>I0()&&(J.dodged=!0,dd(s,r));return}_.charge=0,(J.rev>0||J.t>.2)&&Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700))}function dd(i,t){let e=_.dg;if(!_.on||_.over||!hn()||e&&!e.won||_.dgCool>0||_.rush>0||_.hurt>.25)return;J.dodged=!0;let n=Math.abs(i)>Math.abs(t)*.9?"side":t<0?"up":"back";_.dg={dir:n,s:Math.sign(i)||1,t:0,d:n==="up"?_.ag.jump:n==="side"?_.ag.side:.5,y0:e&&e.y||0},_.last=9,_.eng=Math.min(_.eng,.25),Dt.dodge(),yn(12),Q.sqV+=n==="up"?7:3,At.spark(Ot(Q.pos.x,.1,Q.pos.z),"#d9a06f",14,3,.17,.4,3)}var k0=[["line",3,"\u306A\u306A\u3081\u306B \u3053\u3059\u308C\uFF01"],["tap",5,"\u30C8\u30F3\u30C8\u30F3 \u308C\u3093\u3060\uFF01"]],qh=()=>_.eHp<_.eMax*.3,Eb=()=>`${kt.el}\u306B\u306F ${ri[kt.elT].move}\uFF01`;function Us(){let i=V.stage,t=(l,c,h)=>{_.mk={k:l,p:null,a:0,n:0,need:c,spin:0,say:h},ma(!0)};if(_.tut>=0){let l=k0[_.tut];l[0]==="line"?(_.mk={k:"line",p:"leg",a:Vo("leg"),n:0,need:l[1],spin:0,say:l[2]},ma(!0)):t(...l);return}if(qh())return t("tap",8,"\u3088\u308F\u3063\u305F\u3089 \u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01");let e=!_.taught&&Jf().find(l=>!["naname","tap","line"].includes(l.k)&&!Bt.know?.[l.k]);if(e){_.taught=1,t(e.k,1,mn[e.k]?.how||ri[e.k].how),_.mk.life=14,_.mk.demo=1,_.told[_.mk.say]=0,ma(!0);return}let n=l=>{let c=Jf().filter(u=>mn[u.k]&&!mn[u.k].shield&&(!mn[u.k].heal||_.pHp<_.pMax*.6&&!_.healed)).map(u=>u.k).sort((u,f)=>mn[u].v-mn[f].v);if(!c.length)return!1;l&&(c=c.slice(-2));let h=mn.heart&&c.includes("heart")&&Math.random()<.5?"heart":c[Math.floor(Math.random()*c.length)];return _.lastSh=_.brk,t(h,1,mn[h].how),_.mk.life=6,!0};if(_.open>0&&(_.open=0,n(_.bonus>2)))return;if(_.brk>=1&&!_.elSaid&&Ns(kt.elT))return _.elSaid=1,t(kt.elT,kt.elT==="hold"?1:2,Eb());if(_.brk%3===2&&_.lastSh!==_.brk&&n(!1))return;let s=Ns("line"),r=Yn.filter(l=>s||U0(Vo(l))),a=r.filter(l=>l!==_.mk?.p),o=a[Math.floor(Math.random()*a.length)];r.includes(kt.def.weak)&&Math.random()<.35&&kt.def.weak!==_.mk?.p&&(o=kt.def.weak),_.mk={k:"line",p:o,a:Vo(o),need:i<2?4:5,n:0,spin:s&&i>=3&&Math.random()<Math.min(.6,.2+i*.05)?(Math.random()<.5?-1:1)*(.35+Math.min(.5,i*.04)):0},ma(!0)}var z0=i=>Yn.reduce((t,e)=>Bh(i,Vo(e))<Bh(i,Vo(t))?e:t);function ma(i){if(i&&_.mk){let a=_.mk.say||_.mk.k;_.mk.txt=_.tut>=0||!_.told[a],_.told[a]=1}let t=ot("mark"),e=_.on&&!_.over&&_.mk&&_.rush<=0&&(_.stun<=0||_.mk.k!=="line")&&!hn();if(H0(),Ab(e),t.style.display=e?"block":"none",!e)return;let[n,s]=as(Un()),r=_.mk;mn[r.k]&&t.dataset.s!==r.k&&(t.dataset.s=r.k,ot("mshape").setAttribute("d",bh(r.k,56))),t.style.left=Ri(n,90,innerWidth-90)+"px",t.style.top=s+"px",ot("mname").style.left=Xt.aspect<1?innerWidth/2-Ri(n,90,innerWidth-90)+"px":0,ot("mline").style.transform=`rotate(${r.a}rad)`,ot("mname").textContent=r.txt?r.say||"\u3053\u306E \u3080\u304D\u306B \u3053\u3059\u308C\uFF01":"",t.className=(mn[r.k]?"k-shape":"k-"+r.k)+(r.p===kt.def.weak?" weak":""),ot("hold").style.transform=`scale(${_.charge})`,(i||r.n!==r.dn)&&(r.dn=r.n,ot("mpip").replaceChildren(...Array.from({length:r.need},(a,o)=>{let l=document.createElement("i");return o<r.n&&(l.className="f"),l}))),i&&(t.style.animation="none",t.offsetWidth,t.style.animation="")}function H0(){let i=ot("tips"),t=Jf(),e=t.map(r=>r.k).join();i.dataset.key!==e&&(i.dataset.key=e,i.innerHTML=t.map(r=>`<span data-g="${r.k}">${If(r.k)}<em>${"<i></i>".repeat(r.p)}</em></span>`).join(""));let n=_.mk,s=n?n.k==="line"?U0(n.a)?"naname":"line":n.k:"";for(let r of i.children){let a=r.dataset.g;r.classList.toggle("hot",a===s&&!hn()),r.classList.toggle("el",a===kt.elT),r.classList.toggle("tired",_.lastT===a&&_.rep>=2)}}function Ab(i){let t=ot("demo"),e=i&&(_.tut>=0||_.mk?.demo)&&J.id===null;if(t.style.display=e?"block":"none",ot("skip").style.display=_.on&&_.tut>=0?"block":"none",!e)return;let n=be,s=_.mk.k,r=c=>(c=(c%1+1)%1,c<.5?c*4-1:3-c*4),a=0,o=0,l=1;if(s==="line")a=Math.cos(_.mk.a)*Math.sin(n*9)*60,o=Math.sin(_.mk.a)*Math.sin(n*9)*60;else if(s==="zig")a=r(n*.4)*90,o=r(n*2)*32;else if(mn[s]){let c=ko[s],h=n*.55%1*c.length,u=c[Math.floor(h)],f=h%1*(u.length-1),d=Math.floor(f),p=f-d;a=Le(u[d][0],u[d+1][0],p)*80,o=Le(u[d][1],u[d+1][1],p)*80}else s==="circ"?(a=Math.cos(n*7)*48,o=Math.sin(n*7)*48):s==="tap"?l=1-Math.max(0,Math.sin(n*20))*.22:l=n%1.5<1.1?.8:1.12;t.style.transform=`translate(${a}px, ${o}px) scale(${l})`}function V0(){_.tut=-1,Bt.tut=1,Jn(),_.brk=0,_.told={},_.elSaid=0,_.next=2,_.open=0,_.eHp=_.eMax,_.rep=0,_.combo=0,gr(),F0()}var Yh=()=>_.dg&&_.dg.won&&!hn();function G0(i,t){if(!_.on||_.over||hn()||_.dg&&!Yh()||_.hurt>0||_.rush>0||(_.last=0,_.eng<.72||_.cool>0))return;let e=_.mk,n=_.stun>0,s=n||e&&e.k==="line"&&!hn()&&Bh(i,e.a)<.46,r=s&&!n?e.p:z0(i),a=r===kt.def.weak;if(t&&!s)return;_.cool=_.cad,Ls(r,!1);let o=Un();o.x+=(Math.random()-.5)*.7,o.y+=(Math.random()-.5)*kt.height*.35,o.z+=.9;let l=i,c=_.atk*.68*(a?1.5:1);if(!s){if(ze.live&&!ze.rub)return;if(e&&mn[e.k]&&!hn()){Dt.strike(r,0,!1),At.slash(o,"#ffb070",l,2,Xt),Is(zh()*c*.4,"sm");return}if(hn()||e&&e.k!=="line"){Dt.strike(r,0,!1),At.slash(o,"#ffb070",l,1.8,Xt),Is(c*.08,"sm");return}_.miss++,_.combo=0,ot("combo").textContent="",Dt.clang(),At.spark(o,"#cfd8e6",9,5,.09,.3,8),it.sqV+=2,Is(c*.06,"gd"),_.miss%3===0&&Ye(Un().add(Ot(0,kt.height*.5,0)),"\u30AB\u30AD\u30F3\uFF01","gd");return}di(""),_.miss=0,_.rep=Math.max(0,_.rep-.5),_.combo++;let h=a?"#ffd23c":{arm:"#ffb070",head:"#ff7a5a",leg:"#7dff8a",tail:"#6fd0ff"}[r],u=!n&&++e.n>=e.need;Dt.strike(r,_.combo,u),At.slash(o,h,l,u?4.6:2.9,Xt),At.spark(o,h,u?60:16,u?8:5,u?.2:.13,.45,5),Wo(u?.1:.03),Fe=Math.max(Fe,u?.42:.12),os=Math.max(os,u?.75:.15),yn(u?45:12),_.gauge+=u?.02:0,it.kx+=u?.5:.1;let f=ot("combo");f.textContent=_.combo>2?_.combo+" \u30B3\u30F3\u30DC":"",f.style.animation="none",f.offsetWidth,f.style.animation="",Is(zh()*c*(u?2.8:1)*(n?.75:1)*(1+Math.min(.6,_.combo*.012)),u||_.bonus>1?"big":a?"wk":"sm"),!_.over&&(u&&(Ls(r,!0),pd(o,h)),_.gauge>=1&&md())}function pd(i,t){if(Dt.brk(),_.tut>=0){At.ring(i,t,3,.3,!1,Xt),Ye(Re().add(Ot(0,1.3,0)),"\u3067\u304D\u305F\uFF01","tx"),_.gauge=0,_.mk=null,++_.tut>=k0.length?V0():Us();return}At.ring(i,t,3,.3,!1,Xt),_.brk++,_.brk%4===0&&!qh()&&(Zh(),_.stun=1.5,_.next=.5,Vn(.3,"#ffe9a8"),Mn("\u30C0\u30A6\u30F3\uFF01","#ffd23c",.9,"\u3058\u304B\u3093\u304C \u3068\u307E\u3063\u305F\uFF01 \u3059\u304D\u306B \u3053\u3059\u308C\uFF01")),Us()}function wa(){let i=ge==="battle"&&_.on&&ze.live&&!ze.rub&&!hn()&&_.rush<=0&&ze.len>30,t=ot("ink"),e=i&&mn[_.mk?.k]?1e9:ze.cor>0&&Ns("tri")?350:90,n=performance.now(),s=i?ze.pts.filter(r=>n-r[2]<e):[];t.style.display=s.length>1?"block":"none",s.length>1&&t.lastElementChild.setAttribute("points",s.map(r=>Math.round(r[0])+","+Math.round(r[1])).join(" "))}var Go=[],Rb={};function Cb(i,t){let e=Rb[i]||=ko[i].flatMap(r=>r.slice(1).flatMap((a,o)=>{let l=r[o],c=Ot(l[0],-l[1],0),h=Ot(a[0],-a[1],0);return[new _s(new Wr(c,h),1,.085,8),new ln(.085,8,6).translate(h.x,h.y,0)]})),n=new Ge,s=new en({color:new St(mn[i].color).multiplyScalar(2.4),transparent:!0});for(let r of e)n.add(new ne(r,s));sn.add(n),Go.push({G3:n,m:s,t:0,hit:t})}function Pb(i){for(let t=Go.length;t--;){let e=Go[t];e.t+=i;let n=Math.min(1,e.t/.26),s=n*n,r=Math.max(0,(e.t-.26)/.16),a=Un();a.z+=1.1,e.G3.position.lerpVectors(Re().add(Ot(0,.9,.3)),a,s),e.G3.scale.setScalar(Le(.35,1.5,s)*(1+r*1.1)),e.G3.lookAt(Xt.position),e.G3.rotateZ((1-s)*5),e.m.opacity=1-r,n>=1&&e.hit&&(e.hit(),e.hit=null),r>=1&&(sn.remove(e.G3),e.m.dispose(),Go.splice(t,1))}}function W0(i){if(!_.on||_.over||hn()||_.rush>0||_.hurt>0||_.dg&&!Yh())return;if(!Ns(i))return bb(i);X0(i);let t=mn[i],e=_.mk,n=e&&e.k===i&&!hn();di(""),_.miss=0,_.last=0,_.combo++,_.rep=_.lastT===i?_.rep+1:0,_.lastT=i;let s=Math.max(.35,.75**_.rep),r=_.atk*t.v*(n?1.25:1)*s*zh()*(1+Math.min(.6,_.combo*.012)),a=t.v>5;n&&e.n++,Mn(t.move+"\uFF01",t.color,.9),Dt.charge(i==="star"?3:2),Ls(i==="sq"?"leg":i==="star"?"head":"arm",!0),Cb(i,()=>{if(!_.on||_.over)return;let o=Un();if(o.z+=.9,Dt.hit(a?3:2),(i==="star"||i==="sq")&&Dt.boom(),Fe=Math.max(Fe,.2+t.v*.035),os=1,Wo(.05+t.v*.006),yn(30+t.v*6),a&&Vn(.12+t.v*.022,t.color),At.spark(o,t.color,30+t.v*11,5+t.v*.5,.2,.7,4),At.ring(o,t.color,2+t.v*.35,.4,!1,Xt),it.kx+=.2+t.v*.1,s<.6&&Ye(o.clone().add(Ot(0,.9,0)),"\u304A\u306A\u3058 \u308F\u3056\u306F \u304D\u304B\u306A\u304F\u306A\u308B\uFF01","tip"),_.gauge+=n?.03:0,t.heal&&!_.healed){_.healed=1;let l=Math.round(_.pMax*t.heal);_.pHp=Math.min(_.pMax,_.pHp+l),Ye(Re().add(Ot(0,.6,0)),"+"+l,"heal"),At.spark(Re(),t.color,50,4,.2,1,-1),gr()}t.shield&&(_.shield=1,Ye(Re().add(Ot(0,.9,0)),"\u30D0\u30EA\u30A2\uFF01","tx"),At.ring(Re(),t.color,3,.5,!1,Xt)),Is(r,"big"),!_.over&&(n&&_.mk===e&&(_.open=0,pd(o,t.color)),_.gauge>=1&&md())})}var X0=i=>{(Bt.know||={})[i]||(Bt.know[i]=1,Jn())};function kh(i){if(!_.on||_.over||hn()&&_.rush<=0||_.dg&&!Yh()||_.hurt>0)return;if(_.rush>0){q0();return}if(!Ns(i)||i==="zig"&&ze.live&&!ze.rub&&ze.cor<3)return;X0(i);let t=ri[i],e=Math.min(6,_.sv.wide),n=_.mk,s=n&&n.k===i&&!hn(),r=Un();if(r.z+=.9,_.last=i==="hold"?9:0,di(""),_.miss=0,i==="tap"){if(_.eng<.6)return;Ls("arm",!1)}_.combo++;let a=s&&++n.n>=n.need,o=kt.elT===i,l=i==="tap"&&qh(),c;i!=="tap"&&(_.rep=_.lastT===i?_.rep+1:0,_.lastT=i);let h=i==="tap"?1:Math.max(.3,.7**_.rep),u=(s?1.4:.7)*(o?1.6:1)*(l?2:1)*h*(_.stun>0?1.25:1)*(hn()?.25:1);if(h<.6?Ye(Un().add(Ot(0,kt.height*.6,0)),"\u304A\u306A\u3058 \u308F\u3056\u306F \u304D\u304B\u306A\u304F\u306A\u308B\uFF01","tip"):(o||l&&i!=="tap")&&Ye(Un().add(Ot(0,kt.height*.6,0)),l?"\u30C1\u30E3\u30F3\u30B9\uFF01":"\u3088\u308F\u3066\u3093\uFF01","wk"),i==="tap")c=_.atk*.4,Dt.strike("arm",_.combo,a),r.x+=(Math.random()-.5)*.9,r.y+=(Math.random()-.5)*.9,At.spark(r,t.color,12,4.5,.13,.35,5),At.ring(r,t.color,1,.18,!1,Xt),Wo(.02);else{if(c=_.atk*2.3,Ye(Re().add(Ot(0,1,0)),t.move+"\uFF01","tx"),Fe=Math.max(Fe,.35),os=Math.max(os,.5),yn(35),Wo(.05),i==="zig"){Ls("head",!0),Dt.counter(),Vn(.28,"#fff6b0");for(let d=0;d<3+Math.min(4,e);d++)setTimeout(()=>Lb(Un().add(Ot((Math.random()-.5)*1.6,0,.5))),d*60)}if(i==="circ"){c*=1.3,Ls("tail",!0),_.spin=12.566,Dt.swing();for(let d=0;d<90;d++){let p=d*.42,v=.35+d*.014,m=Ot(it.pos.x+Math.cos(p)*v,.1+d*.032,it.pos.z+Math.sin(p)*v);At.spark(m,t.color,1,1.2,.24,.8,-1)}At.ring(Ot(r.x,.08,r.z-.9),t.color,4,.5,!0),it.sqV+=9}i==="hold"&&(Dt.boom(),Vn(.3,"#d9c2ff"),rt.mouthOpen=1,fi.t=0,fi.w=.5+Math.min(.6,e*.08),_.recoil=.5,c*=1.35,At.spark(r,t.color,90,8,.22,.7,3),At.ring(r,t.color,4,.45,!1,Xt))}_.gauge+=a?.02:0,it.kx+=i==="tap"?.08:.5;let f=ot("combo");f.textContent=_.combo>2?_.combo+" \u30B3\u30F3\u30DC":"",Is(zh()*c*u*(1+Math.min(.6,_.combo*.012))*(a?1.3:1),i==="tap"?a||_.bonus>1?"big":"sm":"big"),!_.over&&(a&&(i==="circ"&&(_.open=0),pd(r,t.color)),_.gauge>=1&&md())}var Ib=new en({color:new St(5,4.2,1.4),transparent:!0});function Lb(i){let t=[];for(let s=0;s<=9;s++)t.push(Ot(i.x+(s===9?0:(Math.random()-.5)*.9),6-s*.6,i.z+(Math.random()-.5)*.3));let e=new _s(new Fi(t,!1,"catmullrom",0),30,.045,5),n=new ne(e,Ib);sn.add(n),At.spark(i,"#fff3a0",14,5,.17,.4,5),setTimeout(()=>{sn.remove(n),e.dispose()},130)}var fi={t:9,w:.5,m:new ne(new gs(1,1,1,20,1,!0).rotateX(Math.PI/2),new en({color:new St(2.2,1.2,4.5),transparent:!0,blending:ui,depthWrite:!1,side:cn}))};fi.m.visible=!1;sn.add(fi.m);function Db(i){fi.t+=i;let t=fi.t/.42,e=t<1;if(fi.m.visible=e,!e)return;let n=Re().add(Ot(0,.25,-.3)),s=Un(),r=fi.w*Math.sin(Math.min(1,t*1.6+.2)*3.14)+.02;fi.m.position.lerpVectors(n,s,.5),fi.m.lookAt(s),fi.m.scale.set(r,r,n.distanceTo(s)+.6),fi.m.material.opacity=1-t*.5}function Ls(i,t){let e=rt.limb;i==="arm"?(_.side*=-1,e[_.side>0?"armR":"armL"]=1.7,_.yaw=_.side*.5):i==="leg"?(e[_.side>0?"legR":"legL"]=2,_.hop=.55,_.tiltV=-.35):i==="tail"?(e.tail=-1.6,_.spin=6.283):(e.head=1.5,_.tiltV=t?.95:.6,_.hop=.3),rt.mouthOpen=1,Q.sqV+=3}function Is(i,t){i=Math.max(1,Math.round(i*(.9+Math.random()*.2))),_.eHp-=i,_.tut>=0&&(_.eHp=Math.max(_.eHp,_.eMax*.35),_.gauge=0);let e=Un();e.y+=kt.height*.2,Ye(e,i,t),it.hit=1,it.sqV-=t==="big"?9:3,gr(),_.eHp<=0&&!_.over?Hb():!_.wk&&qh()&&(_.wk=1,Mn("\u3088\u308F\u3063\u3066\u304D\u305F\uFF01","#ff7a4a",1,"\u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01"),_.rush<=0&&Us())}function md(){Zh(),_.rush=3,_.n=0,_.stun=0,Vn(.6,"#8fe6ff"),Dt.rare(),Mn(pn[V.sp].move+"\uFF01","#35c6f0",1.3,"\u3059\u304D\u306B \u3046\u3054\u304B\u305B\uFF01"),Fe=.3,rt.mouthOpen=1,ls(.3,.35),_.mk=null,_.charge=0}function q0(){let i=Un();i.x+=(Math.random()-.5)*1.3,i.y+=(Math.random()-.5)*kt.height*.6,i.z+=.9,_.n++,Ls(Yn[_.n%4],!1),_.spin=_.n%4===3?6.283:_.spin,_.combo++,Dt.flurry(_.n),At.spark(i,_.n%2?"#7fe6ff":"#ffd23c",9,5,.15,.4,4),_.n%3===0&&At.ring(i,"#bff4ff",1.5,.22,!1,Xt),Fe=Math.max(Fe,.12),yn(8),ot("combo").textContent=_.combo+" \u30B3\u30F3\u30DC",Is(_.atk*.36,"sm")}function Nb(){_.rush=0,_.gauge=0,Ls("head",!0);let i=Un();Vn(.5,"#ffe9a8"),Dt.hit(3),Dt.boom(),Fe=.6,os=1,ls(.3,.3),At.spark(i,"#ffd23c",110,9,.24,.9,4),At.ring(i,"#ffe9a8",5,.5,!1,Xt),it.kx+=1,_.stun=.9,Is(_.atk*(2.4+_.n*.04),"big"),_.over||Us()}function Zh(){ot("ctr").style.display="none",ot("mark").style.display=ot("demo").style.display=ot("skip").style.display="none",_.st="idle",_.act=null,it.red=0,ot("warn").style.display="none";for(let i of _.shots)sn.remove(i.m);_.shots=[]}function Ub(){let i=kt.def.atk,t=_.kind=i[_.ai++%i.length];_.st="tele",_.teleM=_.tele=Math.max(.78,1.25-V.stage*.035),it.red=1,_.need=t==="wave"?"U":"S",Dt.tele(_.need),Ye(Un().add(Ot(0,kt.height*.62,0)),"\uFF01","bad big"),J.id!==null&&J.still>.05&&xr();let e=ot("warn");if(Bt["d"+_.need]){e.style.display="none";return}e.className=_.need,ot("wt").textContent=xb[_.need],e.style.display="grid",Y0(),ls(.4,1.1)}function Y0(){let i=Re(),[t,e]=as(i),n=ot("warn");n.style.left=Ri(t,130,innerWidth-130)+"px",n.style.top=Math.min(e,innerHeight-(innerHeight<520?250:335))+"px"}function Fb(){_.left--,_.st="act",ot("warn").style.display="none",_.act={k:_.kind,t:0,from:it.pos.clone(),hit:!1,n:0,max:kt.def.boss?2:1},_.kind==="rush"&&(Dt.roar(kt.def.boss),Dt.swing())}function Lh(i,t){if(_.over)return!1;let e=_.dg;if(e&&e.t<e.d*.92&&e.dir===(i==="U"?"up":"side")){e.won=!0,Bt["d"+i]||(Bt["d"+i]=1,Jn());let o=e.t<_.ag.see;return _.dodT++,_.gauge+=o?.34:.17,o?(Mn("\u307F\u304D\u3063\u305F\uFF01","#35c6f0",.9),Dt.counter(),Vn(.35,"#bff4ff"),ls(.22,.55),_.perfT=1,yn([20,20,60]),At.ring(Re(),"#8ff0ff",3.2,.45,!1,Xt),At.spark(Re(),"#8ff0ff",40,5,.16,.6,2),os=.6):(Ye(Re().add(Ot(0,.9,0)),"\u304B\u308F\u3057\u305F\uFF01","tx"),Dt.orb(7)),gr(),!1}let s=e&&e.dir==="back",r=Math.round(_.hitP*(s?_.ag.guard:1)*(_.shield?.45:1)*(.9+Math.random()*.2));_.pHp-=r,Ye(Re(),r,"bad"),s&&Ye(Re().add(Ot(0,.7,0)),"\u30AC\u30FC\u30C9\uFF01","tx"),_.gotT=1,_.hits++,_.gauge=Math.max(0,_.gauge-.15),_.combo=0,ot("combo").textContent="",_.hurt=s?.2:.5,_.eng=0,_.last=9,Dt.hurt(),Fe=s?.25:.55,Wo(.08),Q.sqV-=9,Q.jig.z+=.5,yn(70),At.spark(t||Re(),"#ff6a3a",36,6,.18,.5,6);let a=ot("vig");return a.style.transition="none",a.style.opacity=s?.4:.85,a.offsetWidth,a.style.transition="opacity .5s",a.style.opacity=0,gr(),_.pHp<=0?Gb():s||Ye(Re().add(Ot(0,1.1,0)),{S:"\u3088\u3053\u304C \u305B\u3044\u304B\u3044",U:"\u30B8\u30E3\u30F3\u30D7\u304C \u305B\u3044\u304B\u3044"}[i],"tip"),!0}var zh=()=>{let i=Yh()&&_.dg.dir==="up";return i&&!_.dg.told&&(_.dg.told=!0,Ye(Re().add(Ot(0,.9,0)),"\u304F\u3046\u3061\u3085\u3046 \u3053\u3046\u3052\u304D\uFF01","tx")),_.bonus*(i?1.2:1)};function zf(){_.st="idle",_.act=null,it.red=0,it.arms=0,_.next=_.left>0?.45:.15}var p0=()=>it.home.x,Ch=()=>Ot(it.pos.x,kt.height*.95,it.pos.z+.6),Z0=new Ki(.3,3);function Ob(i){let t=it.home;if(_.stun>0){_.stun-=i,it.lean=Math.sin(be*9)*.12,it.red=0,Math.random()<.3&&At.spark(Un().add(Ot(0,kt.height*.55,0)),"#ffe9a8",1,1.5,.12,.5,0);return}if(_.st==="idle"){it.pos.lerp(Yf.copy(t),1-Math.exp(-i*8)),_.turn==="foe"&&(_.next-=i)<=0&&(_.left>0?Ub():O0());return}if(_.st==="tele"){_.tele-=i,Y0();let n=1-_.tele/_.teleM,s=Math.min(1,n*3.2),r=Math.sin(be*55)*.025*n;_.need==="U"?(it.crouch=Le(it.crouch,.4,.2),it.arms=Le(it.arms,-.7,.16),it.pos.x=t.x+r,Math.random()<.5&&At.spark(Ot(it.pos.x+(Math.random()-.5)*2.4,.08,it.pos.z+.4),"#d09a68",1,1.6,.2,.5,3,1)):(it.roll=Le(it.roll,Math.sin(be*16)*.13,.3),it.turn=Le(it.turn,0,.17),it.lean=Le(it.lean,-.35,.17),it.armS=Le(it.armS,1,.2),it.pos.x=Le(t.x,p0(),Ds.io(s))+r,it.pos.z=t.z-s*(_.kind==="rush"?.6:.1),_.kind==="shot"?At.gather(Ch(),kt.def.glow,2,.8):Math.random()<.5&&At.spark(Ch(),"#ff6a3a",1,.6,.2,.35,0)),ot("warn").classList.toggle("now",_.tele<.32),_.tele<=0&&Fb();return}let e=_.act;if(e.t+=i,e.k==="rush"){let n=xa.copy(Sa()).setY(0);if(n.z+=.2,it.turn*=.88,it.roll=Le(it.roll,0,.25),it.armS=Le(it.armS,e.t<.3?-.5:0,.3),e.t<.3){let s=(e.t/.3)**2;it.pos.lerpVectors(e.from,n,s),it.lean=Le(-.4,.55,s),At.spark(Ot(it.pos.x,.1,it.pos.z),"#c98a5a",2,2,.2,.5,2),!e.hit&&s>.62&&(e.hit=!0,Lh(_.need))}else e.t<.5?it.lean*=.85:e.t<.95?(it.pos.lerpVectors(n,t,Ds.io((e.t-.5)/.45)),it.lean*=.9,it.arms=0):zf()}else if(e.k==="wave")if(it.crouch=Le(it.crouch,e.t<.42?-.25:0,.35),e.t<.42)it.pos.y=Math.sin(e.t/.42*Math.PI)*1.5,it.arms=1;else{if(!e.land){e.land=!0,it.pos.y=0,it.sqV-=11,it.arms=-.6,Fe=.5,Dt.boom();let s=Ot(it.pos.x,.08,it.pos.z);At.ring(s,"#ff8a3a",7.5,.75,!0),At.ring(s,"#ffe0a0",6,.75,!0),At.spark(s,"#c98a5a",60,7,.24,.8,9,.2)}!e.hit&&e.t>.42+.2&&(e.hit=!0,Lh("U")),e.t>.42+.6&&zf()}else{if(e.n<e.max&&e.t>e.n*.95){e.n++;let n=new ne(Z0,new en({color:new St(kt.def.glow).multiplyScalar(2.6)}));sn.add(n),_.shots.push({m:n,t:0,from:Ch(),need:_.need}),it.armS=-.6,it.sqV+=5,Dt.swing()}{let n=e.n<e.max?1:0;it.armS=Le(it.armS,n,.14),it.roll=Le(it.roll,0,.16),it.turn=Le(it.turn,0,.16),it.pos.x=Le(it.pos.x,Le(t.x,p0(),n),.14),n&&At.gather(Ch(),kt.def.glow,1,.7)}e.n>=e.max&&!_.shots.length&&zf()}for(let n of[..._.shots]){n.t+=i/.52;let s=Sa();s.y=.8,n.m.position.lerpVectors(n.from,s,n.t),n.m.position.y+=Math.sin(n.t*3.14)*.5,n.m.scale.setScalar(1+Math.sin(be*40)*.12),At.spark(n.m.position,kt.def.glow,2,.7,.2,.35,0),!n.hit&&n.t>.93&&(n.hit=!0,Lh(n.need,n.m.position)&&(n.t=9)),n.t>1.35&&(sn.remove(n.m),_.shots.splice(_.shots.indexOf(n),1))}}function Bb(i){let t=Sa(),e=it.home.clone().lerp(t,.42),n=_b();e.y=t.y,e.addScaledVector(n,-.85),_.last+=i,_.cool-=i,_.dgCool-=i,_.hurt=Math.max(0,_.hurt-i);let s=_.rush>0||_.last<.38?1:0;_.eng+=(s-_.eng)*(1-Math.exp(-i*(s?15:7))),_.last>1.6&&(_.combo=0,ot("combo").textContent=""),Q.pos.lerpVectors(t,e,_.eng);let r=0;if(_.dg){let a=_.dg;a.t+=i;let o=Math.min(1,a.t/a.d),l=Math.sin(o*Math.PI);a.dir==="side"?(Q.pos.addScaledVector(n,a.s*_.ag.dist*Math.min(1,l*1.25)),a.y=l*.35+a.y0*(1-o),Q.pos.y+=a.y,r=a.s*Ds.io(o)*6.283):a.dir==="up"?(a.y=Math.pow(Math.max(0,l),1-.9*_.ag.fly)*Math.min(2.9,1+a.d*1.8,Math.max(.9,3.5-rt.info.H*Q.scale))+a.y0*(1-o),Q.pos.y+=a.y):Q.pos.z+=l*.9,Math.random()<.8&&At.spark(Re(),"#9fe8ff",2,.8,.2,.3,0),o>=1&&(_.dg=null,_.dgCool=.06,Q.sqV-=4)}_.hop=Math.max(0,_.hop-i*2.6),_.yaw*=Math.exp(-i*10),_.tiltV=(_.tiltV||0)*Math.exp(-i*9),_.spin=Math.max(0,_.spin-i*34),Q.pos.y+=Math.sin(Math.min(1,_.hop*2)*Math.PI*.5)*_.hop*1.1,_.recoil=Math.max(0,(_.recoil||0)-i),Q.pos.z+=_.recoil*.8,_.hurt>0&&(Q.pos.z+=Math.sin(_.hurt/.5*Math.PI)*.8),Q.yaw=N0+_.yaw+_.spin,Q.tilt=_.tiltV+(_.eng-(_.pe||0))*2-(_.hurt>0?.5*_.hurt:0),_.pe=_.eng,Q.roll=r}var va=new ne(new ln(1,28,20),new en({color:new St("#7df0c8"),transparent:!0,opacity:.22,blending:ui,depthWrite:!1}));va.visible=!1;sn.add(va);function kb(i){if(va.visible=!!_.shield,_.shield&&(va.position.copy(Re()),va.scale.setScalar(1.25+Math.sin(be*5)*.03)),_.turn!=="me"||_.tut>=0||_.rush>0||_.stun>0)return;let t=ze.drawing&&J.id!==null;_.tt-=i*(t?.6:1),!(_.tt>0)&&(Go.some(e=>e.hit)||t&&(_.grace-=i)>0||B0())}function zb(i){if(_.over){va.visible=!1,ze.cancel(),wa(),ot("ctr").style.display="none";return}if(ze.live&&(ze.t+=i,wa()),Pb(i),_.t+=i,_.on&&_.tut<0&&(_.clk+=i),_.slowHud=(_.slowHud||0)+i,_.rush>0&&(_.rush-=i,gr(),_.rush<=0&&Nb()),!_.over&&(Bb(i),Ob(i),kb(i),wb(),_.mk?.life&&!hn()&&(_.mk.life-=i)<=0&&(_.lastSh=_.brk,Us()),_.mk)){let t=_.mk;t.spin&&!hn()&&_.stun<=0&&(t.a+=t.spin*i,t.p=z0(t.a)),ma()}}async function Hb(){_.over=!0,_.on=!1,Zh(),di(""),ss(0);let i=Un(),t=kt.def.glow;_.rush=0,_.gauge=Math.min(.5,_.gauge),ls(.22,.7),Vn(.8),Dt.hit(3),Fe=.5,yn([60,40,120]),await rs(.28),kt.group.visible=!1,Dt.boom(),Fe=.75,At.burst(i,kt.def.body().prims[0].col,60),At.spark(i,t,190,10,.3,1.3,5),At.spark(i,"#fff0c0",60,6,.2,1.6,2),At.ring(i,t,6,.7,!1,Xt),At.ring(Ot(i.x,.07,i.z),"#ffd0a0",7,.8,!0),rt.mouthOpen=1;let e=Sa(),n=Q.pos.clone();Ei(.4,c=>{Q.pos.lerpVectors(n,e,c),Q.tilt*=.8,Q.roll*=.8});let s=q1(kt.def.boss),r=M0(_.hits,_.clk);await rs(.45),Mn("\u3052\u304D\u306F\uFF01","#ffd23c",1.3),Dt.win(),da("calm"),We("battle",!1);let a=Array.from({length:16},(c,h)=>{let u=new ne(Z0,Vb);u.scale.setScalar(.42),sn.add(u);let f=Ot(i.x+(Math.random()-.5)*4.5,.25,i.z+Math.random()*3);return{m:u,e:f,d:.55+h*.055}}),o=Q.yaw;Ai(.25,.18,Ma(6.6,4),e.x,1.15,e.z-.2,3.2);let l=0;await Ei(1.9,c=>{let h=c*1.9;Q.yaw=Le(o,6.283+.25,Math.min(1,c*2.2)),Q.pos.y=e.y+Math.abs(Math.sin(c*12.57))*.5*(c>.25?1:0),a.forEach((u,f)=>{if(!u.x){if(h<.5){let d=h/.5;u.m.position.lerpVectors(i,u.e,d),u.m.position.y+=Math.sin(d*3.14)*1.8}else if(h>u.d){let d=Math.min(1,(h-u.d)/.3);u.m.position.lerpVectors(u.e,Re(),d*d),d>=1&&(u.x=1,sn.remove(u.m),Dt.orb(l++),At.spark(Re(),"#9dff6a",6,3,.13,.4,2),Q.sqV+=2)}}})},Ds.lin),a.forEach(c=>sn.remove(c.m)),V.exp+=s,Ye(Re().add(Ot(0,1,0)),`\u3051\u3044\u3051\u3093\u3061 +${s}`,"exp"),Dt.charge(3),await rs(.6);for(let[c,h]of r.entries()){let u=Math.round(s*h.x+h.a)-s;s+=u,V.exp+=u,Mn(h.t,h.c,.95,h.s),Ye(Re().add(Ot(0,-1,0)),`\u3051\u3044\u3051\u3093\u3061 +${u}`,"exp"),Dt.charge(3),h.a&&(Dt.rare(),Vn(.3,h.c)),At.spark(Re(),h.c,50+h.a*.6,6,.18,.9,3),At.ring(Re(),h.c,3+c,.5,!1,Xt),Q.sqV+=5,yn(30),await rs(.9)}await rs(.2),_.resolve(!0)}var Vb=new en({color:new St(.9,3.2,.5)});async function Gb(){_.over=!0,_.on=!1,Zh(),ss(0),di(""),ls(.3,.6),da("calm"),Dt.lose(),rt.openT=0,rt.mouthOpen=.6;let i=Q.pos.y,t=Q.tilt,e=Sa();await Ei(.8,n=>{Q.roll=n*1.5,Q.tilt=t*(1-n),Q.pos.y=Le(i,e.y*.65,n)},Ds.in),await rs(.6),_.resolve(!1)}function m0(){let i=[Zn.position.clone(),Xt.position.clone(),Xt.quaternion.clone(),Xt.aspect],t=An.getSize(new at),e=An.getPixelRatio(),n=Math.max(rt.info.H,rt.info.W)*Q.scale,s=Re();kt&&(kt.group.visible=!1),Zn.rotation.set(0,0,0),rt.openT=rt.open=1,rt.face(1,!1),An.setPixelRatio(1),An.setSize(240,240,!1),Xt.aspect=1,Xt.position.set(s.x+.9,s.y+.5,s.z+n*1.75),Xt.lookAt(s),Xt.updateProjectionMatrix(),An.render(sn,Xt);let r=pr.toDataURL("image/jpeg",.8);return An.setPixelRatio(e),An.setSize(t.x,t.y,!1),Xt.position.copy(i[1]),Xt.quaternion.copy(i[2]),Xt.aspect=i[3],Xt.updateProjectionMatrix(),kt&&(kt.group.visible=!0),r}var Wb=["stage","lv","power","mat","exp","parts","sh","tech","birth","sp","age","name","id"];function Dh(){Bt.run=Object.fromEntries(Wb.map(i=>[i,V[i]])),Jn()}function Xb(){let i=V.tech,t=V.birth||{},e=u=>Yn.reduce((f,d)=>f+V.sh[d][u],0),n=e(0),s=e(1),r=n+s+i.tap+i.zig+i.circ+i.hold;V.parts.body=0,V.sh.body=[0,0];let a={long:n+(i.hold||0),wide:s,circ:i.circ+(i.tap||0),zig:i.zig};V.sp!=="egg"&&pn[V.sp]&&(a={long:0,wide:0,circ:0,zig:0,...pn[V.sp].r});let o=Object.values(a).reduce((u,f)=>u+f,0)||1,l=u=>a[u]/o;V.tech={zig:r*l("zig"),circ:r*l("circ")};let c=Yn.reduce((u,f)=>u+V.parts[f],0)||1;for(let u of Yn)V.sh[u]=[r*l("long")*V.parts[u]/c,r*l("wide")*V.parts[u]/c];let h=Object.values(t).reduce((u,f)=>u+f,0);V.birth={long:h*l("long"),wide:h*l("wide"),zig:h*l("zig"),circ:h*l("circ")}}function $0(){Object.assign(V,structuredClone(Bt.run)),V.parts.back===void 0&&(V.parts.neck=0,V.parts.back=["dragon","akuma","bird"].includes(V.sp)?V.parts.arm:0,V.sh.neck=[0,0],V.sh.back=[0,0]),V.parts.body===void 0&&Xb(),rt.reset();for(let i of Nn)rt.stT[i]=rt.st[i]=qo(i);Aa(!0),rt.ch=rt.chT,rt.dr=rt.drT,rt.box=rt.boxT,rt.setGrow(V.parts,!0);for(let i of[rt.mat,rt.lidMat])oa(i,Tn[V.mat],1,ld())}function qb(){let i={id:V.id,n:V.name,i:V.shot,s:V.stage,l:V.lv,m:V.sp==="egg"?"\u3075\u308F\u3075\u308F":Tn[V.mat].name,t:Ea()},t=Bt.zukan.findIndex(e=>e.id&&e.id===V.id);t>=0&&Bt.zukan.splice(t,1),Bt.zukan.unshift(i),Bt.zukan.length=Math.min(Bt.zukan.length,24)}async function Yb(i){rt.measure();let t=pn[V.sp];i&&(V.name=a0[Math.floor(Math.random()*a0.length)]);let e=i||V.shownAge!==V.age;V.shownAge=V.age,Q.yawT=null,Q.yaw=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));let n=Q.yaw;if(Ai(.2,.05,Ma(5.4,3.5),0,Q.pos.y,0,5),await Ei(.45,s=>{Q.yaw=n*(1-s)}),!e){V.shot=m0();return}for(let s=0;s<3;s++)Q.sqV+=4+s*3,Fe=.08+s*.06,Dt.stamp(),At.spark(Q.pos,"#ffd890",14,4,.12,.5,5),await rs(.2-s*.04);rt.openT=1,rt.open=1,rt.mouthOpen=1,Vn(.9),Fe=.45,V.sp==="egg"?Dt.piyo():Dt.roar(!1),Dt.rare(),At.ring(Q.pos,"#ffe9a8",5,.6,!1,Xt),At.spark(Q.pos,"#ffd23c",110,8,.2,1,4),yn([30,30,100]),Mn(V.name,"#ffd23c",1.6,V.sp==="egg"?"\u3072\u3088\u3053":`${Tn[V.mat].name}\u306E ${Ea()}`),await rs(1.5),rt.mouthOpen=.2,V.shot=m0()}async function $h(i){if(Ih)return;Ih=!0,Dt.tap(),We("ask",!1),_.gauge=0;let t=!!i||!Bt.run,e;for(t?(V.stage=0,V.id=Date.now(),V.shownAge=-1):($0(),V.shownAge=V.age);await eb(t),await Yb(t),t=!1,Dh(),qb(),Jn(),e=await Mb(),!!e;)V.stage++,V.stage>Bt.best&&(Bt.best=V.stage,Jn()),Dh(),await Zb();V.exp+=5,Dh(),We("battle",!1),ot("rTitle").textContent="\u304A\u3057\u3044\uFF01",ot("rImg").src=V.shot,ot("rName").textContent=V.name;let n=rd.find(s=>V.lv<s);ot("rInfo").textContent=`${V.stage}\u305F\u3044 \u3052\u304D\u306F\u30FBLv.${V.lv} ${Ea()}`+(n?`
\u3064\u304E\u306E \u3057\u3093\u304B\u306F Lv.${n}`:""),ge="result",We("result"),Ih=!1}async function Zb(){let i=Q.pos.clone(),t=Q.scale,e=Q.yaw%6.283;ge="move",await Ei(.7,n=>{Q.pos.lerpVectors(i,Ot(0,.95-rt.info.bottom,0),n),Q.pos.y+=Math.sin(n*3.14)*1.4,Q.scale=Le(t,1,n),Q.yaw=e*(1-n),Q.tilt*=.9,Q.roll*=.9,Vh.pedestal.position.y=-1.3*(1-n)})}var xn=(i,t)=>ot(i).addEventListener("click",()=>{Ho(),t()});xn("play",()=>$h(!1));xn("again",()=>$h(!1));xn("fresh",()=>{Dt.tap(),We("ask")});xn("askY",()=>$h(!0));xn("askN",()=>{Dt.tap(),We("ask",!1)});xn("toTitle",()=>{Dt.tap(),nd()});xn("done",()=>{mt.on&&ge==="sculpt"&&(Dt.tap(),mt.resolve())});xn("home",()=>{!mt.on||mt.rounding||(Dt.tap(),Dh(),location.reload())});xn("round",ib);xn("view",()=>{Dt.tap(),hd(!Bt.min),Jn(),ge==="sculpt"&&Ai(...Xh(),3.5)});xn("goal",()=>{Dt.tap(),R0()});xn("pickX",()=>{Dt.tap(),Bt.goal="",Jn(),We("pick",!1),ud()});for(let i of ot("parts").children)i.addEventListener("click",()=>{Ho(),mt.on&&(Dt.tap(),Yo(i.dataset.p))});xn("snd",()=>{let i=ot("snd").classList.toggle("off");i0(i)});xn("zukanBtn",()=>{Dt.tap(),ot("spl").replaceChildren(...Object.keys(pn).slice(1).map(t=>{let e=document.createElement("span"),n=Bt.sp.includes(t);e.className=n?"":"no";let s=document.createElement("b"),r=document.createElement("small");s.textContent=n?pn[t].name:"\uFF1F\uFF1F\uFF1F";let a=Object.entries(pn[t].r).sort((o,l)=>l[1]-o[1]).map(([o])=>ha[o]);return r.textContent=a.length>1?a.join("\uFF0B"):a[0]+" \u3060\u3051",e.append(s,r),e})),ot("mats").replaceChildren(...Tn.map(t=>{let e=document.createElement("span"),n=Bt.mats.includes(t.id);return e.textContent=n?t.name:"\uFF1F\uFF1F\uFF1F",e.className=n?"":"no",e}));let i=Bt.zukan.map(t=>{let e=document.createElement("div"),n=new Image,s=document.createElement("b");return n.src=t.i,n.alt="",s.textContent=t.n,e.append(n,s,`${t.m}\u30FB${t.t}\u30FB${t.s}\u305F\u3044`),e});if(!i.length){let t=document.createElement("p");t.textContent="\u3064\u304F\u3063\u305F \u30E2\u30F3\u30B9\u30BF\u30FC\u304C \u3053\u3053\u306B \u306A\u3089\u3076\u3088",i.push(t)}ot("zList").replaceChildren(...i),We("zukan"),We("title",!1)});xn("wazaBtn",()=>{Dt.tap();let i=Bt.run?Bt.run.lv:1;ot("wl").replaceChildren(...fr.map(t=>Sb(t,i)),ot("wnt").content.cloneNode(!0)),We("waza"),We("title",!1)});xn("wClose",()=>{We("waza",!1),We("title")});xn("reTut",()=>{Bt.tut=0,Jn(),We("waza",!1),$h(!1)});xn("skip",()=>{_.tut>=0&&_.on&&V0()});xn("zClose",()=>{We("zukan",!1),We("title")});var Kf=!1;document.addEventListener("visibilitychange",()=>{Kf=document.hidden,s0(Kf),Hh=performance.now()});var Hh=performance.now(),Hf=0,Vf=0,g0=new Wn;function gd(i){r0(),Ph>0&&(Ph-=i,Ph<=0&&(Gf=1)),ab(i);let t=i*Gf;Uh>0&&(Uh-=i,t=0),be+=t,ah.value=be;for(let d of[...Wf]){d.t+=t;let p=Math.min(1,d.t/d.d);d.f(p),p>=1&&(Wf.delete(d),d.r())}ge==="sculpt"&&mt.on&&((mt.chk=(mt.chk||0)+t)>.12&&(mt.chk=0,rt.measure(),ba(),Ai(...Xh(),3)),Oh(),(J.id===null||J.onClay)&&(Q.yaw+=(Q.yawT-Q.yaw)*(1-Math.exp(-t*7))),V.exp<=0&&!mt.rounding?(mt.done+=t,mt.done>1.6&&mt.resolve()):mt.done=0),ge==="title"&&(Q.yaw=Math.sin(be*.7)*.55,rt.measure&&Oh()),ge==="battle"&&zb(t),Q.sqV+=(-Q.sq*190-Q.sqV*11)*t,Q.sq=Ri(Q.sq+Q.sqV*t,-.35,.3),Q.jig.multiplyScalar(.86);let e=Q.scale,n=Math.sin(be*3)*.012,s=1+Q.sq+n,r=1/Math.sqrt(s),a=rt.info.bottom;Zn.position.copy(Q.pos),Zn.position.y+=a*e*(1-s),Zn.position.x+=Q.jig.x,Zn.position.z+=Q.jig.z,Zn.scale.set(e*r,e*s,e*r),g0.set(Q.tilt,Q.yaw,Q.roll,"YXZ"),Zn.rotation.copy(g0);{let d=1-Math.exp(-i*7),p=ld();oa(rt.mat,Tn[V.mat],d,p),oa(rt.lidMat,Tn[V.mat],d,p)}let o=ge==="battle"&&_.rush>0?1:0,l=o*(.5+.5*Math.sin(be*22))*.35;{let d=rt.limb,p=Math.exp(-t*11),v=ge==="battle"?1:ge==="sculpt"?0:.6,m=be*(ge==="battle"?7:3);for(let b in d)d[b]*=p;let g=(b,M)=>{d[b]+=M*v*(1-p)};g("armR",Math.sin(m)*.3+.15),g("armL",-Math.sin(m)*.3+.15),g("legR",-Math.sin(m)*.16),g("legL",Math.sin(m)*.16),g("tail",Math.sin(m*.6)*.55),g("head",Math.sin(m*.5)*.1),ge==="battle"&&_.rush<=0&&_.last>.2&&(rt.mouthOpen*=.9)}if(rt.mat.userData.u.uFlash.value.setRGB(l*.2,l*.8,l),ge==="battle"&&_.on&&_.bonus>1){let d=.16+.12*Math.sin(be*20);rt.mat.userData.u.uFlash.value.setRGB(d,d*.7,0)}if(rt.lidMat.userData.u.uFlash.value.copy(rt.mat.userData.u.uFlash.value),rt.update(be,!0,i),mr.update(t,be,ge==="title"?{head:3,arm:3,leg:3,tail:3,back:Bt.run?Wh("back"):3}:qf(),_.dg||_.rush>0?1:0),mr.skin.color.set(V.sp==="akuma"?"#2a0f3a":Tn[V.mat].b).multiplyScalar(V.sp==="akuma"?1:.6),kt){if(it.sqV+=(-it.sq*170-it.sqV*10)*t,it.sq=Ri(it.sq+it.sqV*t,-.35,.3),it.hit=Math.max(0,it.hit-t*5),ge!=="battle"||_.st==="idle"){it.lean*=.9;for(let y of["crouch","roll","turn","armS"])it[y]*=.86}it.kx*=Math.exp(-t*7);let d=kt,p=Math.sin(be*2.2),v=(1+it.sq+p*.018)*(1-it.crouch),m=1/Math.sqrt(v);d.group.scale.set(m,v,m),d.group.position.copy(it.pos),d.group.position.z-=it.hit*.12+it.kx,it.red&&(d.group.position.x+=Math.sin(be*60)*.03),d.group.rotation.set(it.lean,Math.atan2(Zn.position.x-it.pos.x,Zn.position.z-it.pos.z)*.8+it.turn,it.roll),d.arms.forEach((y,R)=>{let w=R?-1:1,x=ge==="battle"?it.armS:0;y.rotation.set(-(it.arms+x*1.5)*1.5+Math.sin(be*2.2+R)*.1,0,w*(it.arms*.35+x*.5+Math.sin(be*2.2+R*2)*.07))}),d.wings.forEach((y,R)=>{y.rotation.y=(R?-1:1)*(Math.sin(be*3)*.3+it.arms*.3),y.rotation.z=(R?-1:1)*Math.sin(be*3)*.15});let g=it.hit*.55,b=it.red*(.16+.14*Math.sin(be*24));d.mat.userData.u.uFlash.value.setRGB(g+b,g*.9+b*.1,g*.8);let M=(be+1)%4.3<.13?0:.8;d.eyes.forEach(y=>y.userData.lid(M,y.userData.side))}if(te.on){(te.hud=(te.hud||0)+i)>.12&&(te.hud=0,ba()),te.wob*=Math.exp(-i*4);let d=Math.sin(be*24)*(.03+te.wob*.12)+Math.sin(be*2)*.02;$n.position.set(0,2.05,0),$n.rotation.set(0,be*.2,d),$n.position.x=-d*1.1}if(Math.random()<.25&&At.spark(Ot((Math.random()-.5)*12,.3,(Math.random()-.5)*10-1),"#ff8a3a",1,.5,.06,4,-.25,1),At.update(t),Db(t),ge!=="title"&&V.tech.circ>=6){let d=be*5,p=Re();Math.random()<.5&&At.spark(Ot(p.x+Math.cos(d)*1.15,Q.pos.y+.1+rt.info.bottom*.2,p.z+Math.sin(d)*1.15),ri.circ.color,1,.2,.15,.5,0)}let c=1-Math.exp(-i*Ps.k);gn.az=Le(gn.az,Ps.az,c),gn.el=Le(gn.el,Ps.el,c),gn.dist=Le(gn.dist,Ps.dist,c),gn.look.lerp(Ps.look,c),Fe*=Math.exp(-i*6),os*=Math.exp(-i*7);let h=gn.az+Math.sin(be*.3)*.03,u=Math.cos(gn.el),f=gn.dist*(1-os*.12);Xt.position.set(gn.look.x+Math.sin(h)*u*f,Math.max(.3,gn.look.y+Math.sin(gn.el)*f),gn.look.z+Math.cos(h)*u*f),Xt.lookAt(gn.look),Xt.position.x+=(Math.random()-.5)*Fe*.6,Xt.position.y+=(Math.random()-.5)*Fe*.6}function xd(){Nh>0?ya.render():An.render(sn,Xt)}function J0(i){if(requestAnimationFrame(J0),Kf)return;let t=(i-Hh)/1e3;Hh=i,!(t<=0)&&(t<.25&&(Hf+=t,++Vf>=90&&(Hf/Vf>.024&&Nh>0&&!jf&&(Nh--,td()),Hf=0,Vf=0)),gd(Math.min(t,.05)),xd())}nd();gd(.016);xd();document.fonts?.ready.then(()=>{ot("load").style.opacity=0,setTimeout(()=>ot("load").remove(),450)});jf&&(window.G={speedMul:sd,bonuses:M0,useSlot:v0,WAZA:fr,can:Ns,setView:hd,stats:Ta,ink:ze,shape:W0,PATHS:ko,FOES:Fo,agile:w0,dodge:dd,impact:Lh,GROW:Nn,openPick:R0,limbAxis:Zo,clock:()=>be,Egg:te,crackEgg:cd,styles:b0,setSpecies:Aa,look:ld,tech:i=>kh(i),newMark:i=>{Us(),i&&(_.mk={k:i,p:null,a:0,n:0,need:2,spin:0},ma(!0))},screenOf:i=>{let t=rt.nearest(...hr[i].at),e=rt.anchor(t,Ot(0,0,0));return rt.mesh.updateWorldMatrix(!0,!1),as(e.applyMatrix4(rt.mesh.matrixWorld))},G:V,B:_,S:mt,feats:mr,selectPart:Yo,PARTS:Yn,clay:rt,heroS:Q,foeS:it,P:J,spawnFoe:ed,tick:gd,draw:xd,setCam:Ai,MATS:Tn,get foe(){return kt},get mode(){return ge},renderer:An,save:Bt,levelUp:P0});jf||requestAnimationFrame(i=>{Hh=i,J0(i+1)});addEventListener("resize",()=>{ge==="battle"?Ai(...D0(),3):ge==="sculpt"?Ai(...Xh(),3.5):ge==="title"&&Ai(...y0(),2)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
