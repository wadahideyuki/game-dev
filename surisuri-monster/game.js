(()=>{var Wd=0,_u=1,Xd=2;var er=1,qd=2,Yr=3,Fi=0,_n=1,rn=2,ji=0,Zr=1,_i=2,vu=3,yu=4,Yd=5;var nr=100,Zd=101,$d=102,Jd=103,Kd=104,jd=200,Qd=201,tp=202,ep=203,Mu=204,bu=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,gl=0,xl=1,_l=2,Pr=3,vl=4,yl=5,Ml=6,bl=7,Kl=0,up=1,fp=2,Oi=0,ao=1,oo=2,lo=3,ir=4,co=5,ho=6,uo=7;var Su=300,Qi=301,Ms=302,fo=303,po=304,Ir=1e3,Ii=1001,Sl=1002,Ze=1003,jl=1004;var wu=1005;var gn=1006,dp=1007;var vi=1008;var Gn=1009,Eu=1010,Tu=1011,$r=1012,Ql=1013,yi=1014,Fn=1015,tn=1016,tc=1017,ec=1018,sr=1020,Au=35902,Ru=35899,Cu=1021,Pu=1022,ti=1023,Li=1026,Bi=1027,nc=1028,ic=1029,bs=1030,sc=1031;var rc=1033,mo=33776,go=33777,xo=33778,_o=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,vo=37490,mc=37491,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Ec=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Nc=36284,yo=36285,Uc=36286;var La=2300,wl=2301,pl=2302,au=2303,ou=2400,lu=2401,cu=2402;var pp=3200;var Mo=0,mp=1,ts="",mn="srgb",Da="srgb-linear",Na="linear",Ce="srgb";var ml=7680;var gp=519,xp=512,_p=513,vp=514,Iu=515,yp=516,Mp=517,Lu=518,Du=519,bp=35044,bo=35048;var Nu="300 es",ri=2e3,Lr=2001;function b0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var S0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S0.Float16Array=Float16Array);function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=Ua("canvas");return i.style.display="block",i}var rd={},Dr=null;function Uu(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function wp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=wp(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=wp(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ai(...i){let t=i.join(" ");t in rd||(rd[t]=!0,te(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[gl]:gl,[_l]:Ml,[vl]:vl,[Pr]:yl,[xl]:xl,[Ml]:_l,[bl]:bl,[yl]:Pr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Ra=Math.PI/180,Nr=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Fu(i,t){return(i%t+t)%t}function E0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function T0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ca(i,t,e){return(1-e)*i+e*t}function A0(i,t,e,n){return Ca(i,t,1-Math.exp(-e*n))}function R0(i,t=1){return t-Math.abs(Fu(i,t*2)-t)}function C0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function P0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function I0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function L0(i,t){return i+Math.random()*(t-i)}function D0(i){return i*(.5-Math.random())}function N0(i){i!==void 0&&(ad=i);let t=ad+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function U0(i){return i*Ra}function F0(i){return i*Nr}function O0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function B0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function k0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ei={DEG2RAD:Ra,RAD2DEG:Nr,generateUUID:rr,clamp:ue,euclideanModulo:Fu,mapLinear:E0,inverseLerp:T0,lerp:Ca,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:U0,radToDeg:F0,isPowerOfTwo:O0,ceilPowerOfTwo:B0,floorPowerOfTwo:So,setQuaternionFromProperEuler:k0,normalize:Rp,denormalize:Ap},Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var rt=Gu,Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var N=Wu,Uh=new N,od=new Hn,Xu=class Xu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],v=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*M+l*w,r[6]=a*g+o*v+l*x,r[1]=c*_+h*y+d*A,r[4]=c*m+h*M+d*w,r[7]=c*g+h*v+d*x,r[2]=u*_+f*y+p*A,r[5]=u*m+f*M+p*w,r[8]=u*g+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fh.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fh.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var ae=Xu,Fh=new ae,ld=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Da]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ve=z0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Ua("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oh(s[a].image)):r.push(Oh(s[a]))}else r=Oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var V0=0,Bh=new N,Nn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=gn,a=vi,o=ti,l=Gn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=rr(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Su;Nn.DEFAULT_ANISOTROPY=1;var qu=class qu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,A=(g+1)/2,w=(h+u)/4,x=(d+_)/4,b=(p+m)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qu.prototype.isVector4=!0;var De=qu,Tl=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,W0)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),cs.crossVectors(n,$n),cs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),cs.crossVectors(n,$n)),cs.normalize(),Bo.crossVectors($n,cs),s[0]=cs.x,s[4]=Bo.x,s[8]=$n.x,s[1]=cs.y,s[5]=Bo.y,s[9]=$n.y,s[2]=cs.z,s[6]=Bo.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],M=n[7],v=n[11],A=n[15],w=s[0],x=s[4],b=s[8],P=s[12],R=s[1],L=s[5],O=s[9],F=s[13],I=s[2],D=s[6],H=s[10],k=s[14],Y=s[3],X=s[7],J=s[11],ht=s[15];return r[0]=a*w+o*R+l*I+c*Y,r[4]=a*x+o*L+l*D+c*X,r[8]=a*b+o*O+l*H+c*J,r[12]=a*P+o*F+l*k+c*ht,r[1]=h*w+d*R+u*I+f*Y,r[5]=h*x+d*L+u*D+f*X,r[9]=h*b+d*O+u*H+f*J,r[13]=h*P+d*F+u*k+f*ht,r[2]=p*w+_*R+m*I+g*Y,r[6]=p*x+_*L+m*D+g*X,r[10]=p*b+_*O+m*H+g*J,r[14]=p*P+_*F+m*k+g*ht,r[3]=y*w+M*R+v*I+A*Y,r[7]=y*x+M*L+v*D+A*X,r[11]=y*b+M*O+v*H+A*J,r[15]=y*P+M*F+v*k+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*f-c*u,M=o*f-c*d,v=o*u-l*d,A=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return e*(_*y-m*M+g*v)-n*(p*y-m*A+g*w)+s*(p*M-_*A+g*x)-r*(p*v-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,A=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=h*_-d*p,P=h*m-u*p,R=h*g-f*p,L=d*m-u*_,O=d*g-f*_,F=u*g-f*m,I=y*F-M*O+v*L+A*R-w*P+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(o*F-l*O+c*L)*D,t[1]=(s*O-n*F-r*L)*D,t[2]=(_*x-m*w+g*A)*D,t[3]=(u*w-d*x-f*A)*D,t[4]=(l*R-a*F-c*P)*D,t[5]=(e*F-s*R+r*P)*D,t[6]=(m*v-p*x-g*M)*D,t[7]=(h*x-u*v+f*M)*D,t[8]=(a*O-o*R+c*b)*D,t[9]=(n*R-e*O-r*b)*D,t[10]=(p*w-_*v+g*y)*D,t[11]=(d*v-h*w-f*y)*D,t[12]=(o*P-a*L-l*b)*D,t[13]=(e*L-n*P+s*b)*D,t[14]=(_*M-p*A-m*y)*D,t[15]=(h*A-d*M+u*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,g=o*d,y=l*c,M=l*h,v=l*d,A=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(f+v)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Lr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ri)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Lr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jl.prototype.isMatrix4=!0;var Ee=Jl,gr=new N,di=new Ee,G0=new N(0,0,0),W0=new N(1,1,1),cs=new N,Bo=new N,$n=new N,hd=new Ee,ud=new Hn,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,fd=new N,xr=new Hn,Gi=new Ee,ko=new N,Ma=new N,q0=new N,Y0=new Hn,dd=new N(1,0,0),pd=new N(0,1,0),md=new N(0,0,1),gd={type:"added"},Z0={type:"removed"},_r={type:"childadded",child:null},kh={type:"childremoved",child:null},zh=!0,Hh=!0,Rn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Vn,n=new Hn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=zh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ma,ko,this.up):Gi.lookAt(ko,Ma,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Gi),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),_r.child=t,this.dispatchEvent(_r),_r.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=t}};Rn.DEFAULT_UP=new N(0,1,0);var Ye=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Fu(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vh(a,r,t+1/3),this.g=Vh(a,r,t),this.b=Vh(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ve.workingToColorSpace(An.copy(this),t),Math.round(ue(An.r*255,0,255))*65536+Math.round(ue(An.g*255,0,255))*256+Math.round(ue(An.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=mn){ve.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Bs),pi.s===0&&(pi.h=Bs.h),Bs.s===0&&(Bs.h=pi.h);let n=Ca(pi.h,Bs.h,e),s=Ca(pi.s,Bs.s,e),r=Ca(pi.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Tt;Tt.NAMES=Cp;var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new N,Wi=new N,Gh=new N,Xi=new N,vr=new N,yr=new N,xd=new N,Wh=new N,Xh=new N,qh=new N,Yh=new De,Zh=new De,$h=new De,Ba=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),Wi.subVectors(n,e),Gh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(Wi),l=mi.dot(Gh),c=Wi.dot(Wi),h=Wi.dot(Gh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,n),$h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yh,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector($h,r.z),a}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),Wi.subVectors(t,e),mi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),yr.subVectors(r,n),Wh.subVectors(t,n);let l=vr.dot(Wh),c=yr.dot(Wh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=vr.dot(Xh),d=yr.dot(Xh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(vr,a);qh.subVectors(t,r);let f=vr.dot(qh),p=yr.dot(qh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(yr,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return xd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(xd,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ba),Ho.subVectors(this.max,ba),Mr.subVectors(t.a,ba),br.subVectors(t.b,ba),Sr.subVectors(t.c,ba),!Jh(J0,Mr,br,Sr,Ho)))return!1;hs.subVectors(br,Mr),us.subVectors(Sr,br),ks.subVectors(Mr,Sr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-ks.z,ks.y,hs.z,0,-hs.x,us.z,0,-us.x,ks.z,0,-ks.x,-hs.y,hs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return Jh(e,Mr,br,Sr,Ho)?(Vo.crossVectors(hs,us),e=[Vo.x,Vo.y,Vo.z],Jh(e,Mr,br,Sr,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,zo=new oi,Mr=new N,br=new N,Sr=new N,hs=new N,us=new N,ks=new N,ba=new N,Ho=new N,Vo=new N,zs=new N,J0=[1,0,0,0,1,0,0,0,1];function Jh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new N,Go=new rt,K0=0,Ge=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Xs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},j0=new oi,Sa=new N,Kh=new N,$i=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(Kh)),this.expandByPoint(Sa.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Q0=0,si=new Ee,jh=new Rn,wr=new N,Jn=new oi,wa=new oi,Ci=new N,Wo=new N,Xo=new N,Le=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?qs:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Jn.min),Xo.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Jn.min,wa.min),Xo.addVectors(Jn.max,wa.max),Jn.expandByPoint(Wo),Jn.expandByPoint(Xo)):(Jn.expandByPoint(wa.min),Jn.expandByPoint(wa.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ci.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(t,c),Ci.add(wr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new N,l[P]=new N;let h=new N,d=new N,u=new N,f=new rt,p=new rt,_=new rt,m=new N,g=new N;function y(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),o[P].add(m),o[R].add(m),o[L].add(m),l[P].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){let L=M[P],O=L.start,F=L.count;for(let I=O,D=Math.min(t.count,O+F);I<D;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new N,A=new N,w=new N,x=new N;function b(P){w.fromBufferAttribute(s,P),x.copy(w);let R=o[P];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,R);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ge(u,h,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qh=new N,tg=new N,eg=new ae,Kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ng=0,Ni=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Zr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=bu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new N,tu=new N,qo=new N,Yo=new N,Br=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tu.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tu).addScaledVector(qo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),A=Math.abs(c),w=Math.abs(h),x,b,P,R,L,O,F,I,D,H,k,Y;if(v>=A&&v>=w?(P=l,O=d,D=p,Y=g,l>=0?(x=c,b=h,R=u,L=f,F=_,I=m,H=y,k=M):(x=h,b=c,R=f,L=u,F=m,I=_,H=M,k=y)):A>=w?(P=c,O=u,D=_,Y=y,c>=0?(x=h,b=l,R=f,L=d,F=m,I=p,H=M,k=g):(x=l,b=h,R=d,L=f,F=p,I=m,H=g,k=M)):(P=h,O=f,D=m,Y=M,h>=0?(x=l,b=c,R=d,L=u,F=p,I=_,H=g,k=y):(x=c,b=l,R=u,L=d,F=_,I=p,H=y,k=g)),P===0)return null;let X=x/P,J=b/P,ht=1/P,pt=R-X*O,Nt=L-J*O,$=F-X*D,ut=I-J*D,It=H-X*Y,Ot=k-J*Y,xt=It*ut-Ot*$,Yt=pt*Ot-Nt*It,Ae=$*Nt-ut*pt;if(s){if(xt<0||Yt<0||Ae<0)return null}else if((xt<0||Yt<0||Ae<0)&&(xt>0||Yt>0||Ae>0))return null;let Ut=xt+Yt+Ae;if(Ut===0)return null;let oe=ht*(xt*O+Yt*D+Ae*Y);return(Ut>0?oe<0:oe>0)?null:this.at(oe/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new Ee,Hs=new Br,Zo=new $i,vd=new N,$o=new N,Jo=new N,Ko=new N,yd=new N,Md=new N,bd=new N,jo=new rt,Qo=new rt,tl=new rt,eu=new De,el=new De,Sd=new N,nl=new N,se=class extends Rn{constructor(t=new Le,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(eu.fromBufferAttribute(a[c],e),o?el.addScaledVector(eu,d):el.addScaledVector(eu.sub(n),d))}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Zo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Zo,vd)===null||Hs.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let w=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);s=il(this,g,t,n,c,h,d,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=il(this,a,t,n,c,h,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=M;v<A;v+=3){let w=v,x=v+1,b=v+2;s=il(this,g,t,n,c,h,d,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,M=m+1,v=m+2;s=il(this,a,t,n,c,h,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ig(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$o),i.getVertexAttribute("position",l,Jo),i.getVertexAttribute("position",c,Ko);let h=ig(i,t,e,n,$o,Jo,Ko,Sd);if(h){let d=new N;Ba.getBarycoord(Sd,$o,Jo,Ko,d),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,tl),h.uv=new rt().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(tl,d.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,tl),h.uv1=new rt().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(tl,d.z)),a&&(i.getVertexAttribute("normal",o,yd),i.getVertexAttribute("normal",l,Md),i.getVertexAttribute("normal",c,bd),h.normal=new N().addScaledVector(yd,d.x).addScaledVector(Md,d.y).addScaledVector(bd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ba.getNormal($o,Jo,Ko,u.normal),h.face=u,h.barycoord=d}return h}var Ys=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Ee,wd=new Ee,sl=[],Ed=new oi,sg=new Ee,Ea=new se,Ta=new $i,Zs=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Ed.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Ta.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),t.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),wd.multiplyMatrices(n,Er),Ea.matrixWorld=wd,Ea.raycast(t,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,nc,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new $i,rg=new rt(.5,.5),rl=new N,ds=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-y).normalize(),s[1].setComponents(c+a,f+h,g+p,A+y).normalize(),s[2].setComponents(c+o,f+d,g+_,A+M).normalize(),s[3].setComponents(c-o,f-d,g-_,A-M).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,g-m,A-v).normalize();else if(s[4].setComponents(c-l,f-u,g-m,A-v).normalize(),e===ri)s[5].setComponents(c+l,f+u,g+m,A+v).normalize();else if(e===Lr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=rg.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Ee,Rl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cl=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ad=new Ee,hu=new Br,al=new $i,ol=new N,ka=class extends Rn{constructor(t=new Le,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Ad.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Ad);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);ol.fromBufferAttribute(d,m),Rd(ol,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)ol.fromBufferAttribute(d,p),Rd(ol,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rd(i,t,e,n,s,r,a){let o=hu.distanceSqToPoint(i);if(o<e){let l=new N;hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var za=class extends Nn{constructor(t=[],e=Qi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$s=class extends Nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends Nn{constructor(t,e,n=yi,s,r,a,o=Ze,l=Ze,c,h=Li,d=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends Ji{constructor(t,e=yi,n=Qi,s,r,a=Ze,o=Ze,l,c=Li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function p(_,m,g,y,M,v,A,w,x,b,P){let R=v/x,L=A/b,O=v/2,F=A/2,I=w/2,D=x+1,H=b+1,k=0,Y=0,X=new N;for(let J=0;J<H;J++){let ht=J*L-F;for(let pt=0;pt<D;pt++){let Nt=pt*R-O;X[_]=Nt*y,X[m]=ht*M,X[g]=I,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(pt/x),d.push(1-J/b),k+=1}}for(let J=0;J<b;J++)for(let ht=0;ht<x;ht++){let pt=u+ht+D*J,Nt=u+ht+D*(J+1),$=u+(ht+1)+D*(J+1),ut=u+(ht+1)+D*J;l.push(pt,Nt,ut),l.push(Nt,$,ut),Y+=6}o.addGroup(f,Y,P),f+=Y,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ga=class i extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,_=s+1,m=new N,g=new N;for(let y=0;y<=p;y++){let M=0,v=0,A=0,w=0;if(y<=n){let P=y/n,R=P*Math.PI/2;v=-h-t*Math.cos(R),A=t*Math.sin(R),w=-t*Math.cos(R),M=P*d}else if(y<=n+r){let P=(y-n)/r;v=-h+P*e,A=t,w=0,M=d+P*u}else{let P=(y-n-r)/n,R=P*Math.PI/2;v=h+t*Math.sin(R),A=t*Math.cos(R),w=t*Math.sin(R),M=d+u+P*d}let x=Math.max(0,Math.min(1,M/f)),b=0;y===0?b=-.5/s:y===p&&(b=.5/s);for(let P=0;P<=s;P++){let R=P/s,L=R*Math.PI*2,O=Math.sin(L),F=Math.cos(L);g.x=-A*F,g.y=v,g.z=A*O,o.push(g.x,g.y,g.z),m.set(-A*F,w,A*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,x)}if(y>0){let P=(y-1)*_;for(let R=0;R<s;R++){let L=P+R,O=P+R+1,F=y*_+R,I=y*_+R+1;a.push(L,O,F),a.push(O,I,F)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var ms=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function y(){let v=new N,A=new N,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,L=R*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,I=F*l+o,D=Math.sin(I),H=Math.cos(I);A.x=L*D,A.y=-R*n+m,A.z=L*H,d.push(A.x,A.y,A.z),v.set(D,x,H).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-R),P.push(p++)}_.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=_[P][b],L=_[P+1][b],O=_[P+1][b+1],F=_[P][b+1];(t>0||P!==0)&&(h.push(R,L,F),w+=3),(e>0||P!==r-1)&&(h.push(L,O,F),w+=3)}c.addGroup(g,w,0),g+=w}function M(v){let A=p,w=new rt,x=new N,b=0,P=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let I=O/s*l+o,D=Math.cos(I),H=Math.sin(I);x.x=P*H,x.y=m*R,x.z=P*D,d.push(x.x,x.y,x.z),u.push(0,R,0),w.x=D*.5+.5,w.y=H*.5*R+.5,f.push(w.x,w.y),p++}for(let O=0;O<s;O++){let F=A+O,I=L+O;v===!0?h.push(I,I+1,F):h.push(I+1,I,F),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class i extends ms{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new N,v=new N,A=new N;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],A),l(M,v,A,y)}function l(y,M,v,A){let w=A+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let P=y.clone().lerp(v,b/w),R=M.clone().lerp(v,b/w),L=w-b;for(let O=0;O<=L;O++)O===0&&b===w?x[b][O]=P:x[b][O]=P.clone().lerp(R,O/L)}for(let b=0;b<w;b++)for(let P=0;P<2*(w-b)-1;P++){let R=Math.floor(P/2);P%2===0?(u(x[b][R+1]),u(x[b+1][R]),u(x[b][R])):(u(x[b][R+1]),u(x[b+1][R+1]),u(x[b+1][R]))}}function c(y){let M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new N;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(v,1-A)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],A=a[y+4],w=Math.max(M,v,A),x=Math.min(M,v,A);w>.9&&x<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new N,M=new N,v=new N,A=new N,w=new rt,x=new rt,b=new rt;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),A.copy(y).add(M).add(v).divideScalar(3);let L=m(A);_(w,R+0,y,L),_(x,R+2,M,L),_(b,R+4,v,L)}}function _(y,M,v,A){A<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Xa=class i extends Wa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Cd=new N,Pd=new N,nu=new Bu,iu=new Bu,su=new Bu,Ui=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pd.subVectors(s[0],s[1]).add(s[0]),c=Pd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),nu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),iu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),su.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),iu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),su.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(nu.calc(l),iu.calc(l),su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ag(i,t){let e=1-i;return e*e*t}function og(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Pa(i,t,e,n){return ag(i,t)+og(i,e)+lg(i,n)}function cg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function Ia(i,t,e,n,s){return cg(i,t)+hg(i,e)+ug(i,n)+fg(i,s)}var qa=class extends jn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends jn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y),Ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends jn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends jn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends jn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends jn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y),Pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Id(o,l.x,c.x,h.x,d.x),Id(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Ui,CubicBezierCurve:qa,CubicBezierCurve3:Il,EllipseCurve:zr,LineCurve:Ya,LineCurve3:Ll,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Js,SplineCurve:$a}),Nl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Za(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qa(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new zr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hr=class extends Ja{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}};function dg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_g(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ka(r,a,e,o,l,c,0),a}function Pp(i,t,e,n,s){let r;if(s===Cg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ld(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ld(a/n|0,i[a],i[a+1],r);return r&&Vr(r,r.next)&&(Qa(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||qe(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ka(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Sg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mg(i,n,s,r):pg(i)){t.push(l.i,i.i,c.i),Qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gg(Ks(i),t),Ka(i,t,e,n,s,r,2)):a===2&&xg(i,t,e,n,s,r):Ka(Ks(i),t,e,n,s,r,1);break}}}function pg(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Aa(s,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=uu(f,p,t,e,n),y=uu(_,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Aa(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Aa(o,h,l,d,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Aa(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Aa(o,h,l,d,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&Lp(n,e,e.next,s)&&ja(n,s)&&ja(s,n)&&(t.push(n.i,e.i,s.i),Qa(e),Qa(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function xg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tg(a,o)){let l=Dp(a,o);a=Ks(a,a.next),l=Ks(l,l.next),Ka(a,t,e,n,s,r,0),Ka(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _g(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Eg(c))}s.sort(vg);for(let r=0;r<s.length;r++)e=yg(s[r],e);return e}function vg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yg(i,t){let e=Mg(i,t);if(!e)return t;let n=Dp(e,i);return Ks(n,n.next),Ks(e,e.next)}function Mg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ja(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&bg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function bg(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Sg(i,t,e,n){let s=i;do s.z===0&&(s.z=uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Aa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ip(i,t,e,n,s,r,a,o)}function Tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ag(i,t)&&(ja(i,t)&&ja(t,i)&&Rg(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Vr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function Lp(i,t,e,n){let s=cl(qe(i,t,e)),r=cl(qe(i,t,n)),a=cl(qe(e,n,i)),o=cl(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&ll(i,e,t)||r===0&&ll(i,n,t)||a===0&&ll(e,i,n)||o===0&&ll(e,t,n))}function ll(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cl(i){return i>0?1:i<0?-1:0}function Ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ja(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=fu(i.i,i.x,i.y),n=fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ld(i,t,e,n){let s=fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var du=class{static triangulate(t,e,n=2){return dg(t,e,n)}},Gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Dd(t),Nd(n,t);let a=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nd(n,e[l]);let o=du.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var to=class i extends Le{constructor(t=new Hr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pg,M,v=!1,A,w,x,b;if(g){M=g.getSpacedPoints(h),v=!0,u=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,nt),w=new N,x=new N,b=new N}u||(m=0,f=0,p=0,_=0);let P=o.extractPoints(c),R=P.shape,L=P.holes;!Gs.isClockWise(R)&&(R=R.reverse());for(let nt=0,_t=L.length;nt<_t;nt++){let mt=L[nt];Gs.isClockWise(mt)&&(L[nt]=mt.reverse())}function F(nt){let mt=10000000000000001e-36,Bt=nt[0];for(let Et=1;Et<=nt.length;Et++){let le=Et%nt.length,Zt=nt[le],ge=Zt.x-Bt.x,Me=Zt.y-Bt.y,Re=ge*ge+Me*Me,z=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Bt.x),Math.abs(Bt.y)),en=mt*z*z;if(Re<=en){nt.splice(le,1),Et--;continue}Bt=Zt}}F(R),L.forEach(F);let I=L.length,D=R;for(let nt=0;nt<I;nt++){let _t=L[nt];R=R.concat(_t)}function H(nt,_t,mt){return _t||Qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(_t,mt)}let k=R.length;function Y(nt,_t,mt){let Bt,Et,le,Zt=nt.x-_t.x,ge=nt.y-_t.y,Me=mt.x-nt.x,Re=mt.y-nt.y,z=Zt*Zt+ge*ge,en=Zt*Re-ge*Me;if(Math.abs(en)>Number.EPSILON){let xe=Math.sqrt(z),Fe=Math.sqrt(Me*Me+Re*Re),vt=_t.x-ge/xe,$e=_t.y+Zt/xe,jt=mt.x-Re/Fe,re=mt.y+Me/Fe,C=((jt-vt)*Re-(re-$e)*Me)/(Zt*Re-ge*Me);Bt=vt+Zt*C-nt.x,Et=$e+ge*C-nt.y;let E=Bt*Bt+Et*Et;if(E<=2)return new rt(Bt,Et);le=Math.sqrt(E/2)}else{let xe=!1;Zt>Number.EPSILON?Me>Number.EPSILON&&(xe=!0):Zt<-Number.EPSILON?Me<-Number.EPSILON&&(xe=!0):Math.sign(ge)===Math.sign(Re)&&(xe=!0),xe?(Bt=-ge,Et=Zt,le=Math.sqrt(z)):(Bt=Zt,Et=ge,le=Math.sqrt(z/2))}return new rt(Bt/le,Et/le)}let X=[];for(let nt=0,_t=D.length,mt=_t-1,Bt=nt+1;nt<_t;nt++,mt++,Bt++)mt===_t&&(mt=0),Bt===_t&&(Bt=0),X[nt]=Y(D[nt],D[mt],D[Bt]);let J=[],ht,pt=X.concat();for(let nt=0,_t=I;nt<_t;nt++){let mt=L[nt];ht=[];for(let Bt=0,Et=mt.length,le=Et-1,Zt=Bt+1;Bt<Et;Bt++,le++,Zt++)le===Et&&(le=0),Zt===Et&&(Zt=0),ht[Bt]=Y(mt[Bt],mt[le],mt[Zt]);J.push(ht),pt=pt.concat(ht)}let Nt;if(m===0)Nt=Gs.triangulateShape(D,L);else{let nt=[],_t=[];for(let mt=0;mt<m;mt++){let Bt=mt/m,Et=f*Math.cos(Bt*Math.PI/2),le=p*Math.sin(Bt*Math.PI/2)+_;for(let Zt=0,ge=D.length;Zt<ge;Zt++){let Me=H(D[Zt],X[Zt],le);Yt(Me.x,Me.y,-Et),Bt===0&&nt.push(Me)}for(let Zt=0,ge=I;Zt<ge;Zt++){let Me=L[Zt];ht=J[Zt];let Re=[];for(let z=0,en=Me.length;z<en;z++){let xe=H(Me[z],ht[z],le);Yt(xe.x,xe.y,-Et),Bt===0&&Re.push(xe)}Bt===0&&_t.push(Re)}}Nt=Gs.triangulateShape(nt,_t)}let $=Nt.length,ut=p+_;for(let nt=0;nt<k;nt++){let _t=u?H(R[nt],pt[nt],ut):R[nt];v?(x.copy(A.normals[0]).multiplyScalar(_t.x),w.copy(A.binormals[0]).multiplyScalar(_t.y),b.copy(M[0]).add(x).add(w),Yt(b.x,b.y,b.z)):Yt(_t.x,_t.y,0)}for(let nt=1;nt<=h;nt++)for(let _t=0;_t<k;_t++){let mt=u?H(R[_t],pt[_t],ut):R[_t];v?(x.copy(A.normals[nt]).multiplyScalar(mt.x),w.copy(A.binormals[nt]).multiplyScalar(mt.y),b.copy(M[nt]).add(x).add(w),Yt(b.x,b.y,b.z)):Yt(mt.x,mt.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let _t=nt/m,mt=f*Math.cos(_t*Math.PI/2),Bt=p*Math.sin(_t*Math.PI/2)+_;for(let Et=0,le=D.length;Et<le;Et++){let Zt=H(D[Et],X[Et],Bt);Yt(Zt.x,Zt.y,d+mt)}for(let Et=0,le=L.length;Et<le;Et++){let Zt=L[Et];ht=J[Et];for(let ge=0,Me=Zt.length;ge<Me;ge++){let Re=H(Zt[ge],ht[ge],Bt);v?Yt(Re.x,Re.y+M[h-1].y,M[h-1].x+mt):Yt(Re.x,Re.y,d+mt)}}}It(),Ot();function It(){let nt=s.length/3;if(u){let _t=0,mt=k*_t;for(let Bt=0;Bt<$;Bt++){let Et=Nt[Bt];Ae(Et[2]+mt,Et[1]+mt,Et[0]+mt)}_t=h+m*2,mt=k*_t;for(let Bt=0;Bt<$;Bt++){let Et=Nt[Bt];Ae(Et[0]+mt,Et[1]+mt,Et[2]+mt)}}else{for(let _t=0;_t<$;_t++){let mt=Nt[_t];Ae(mt[2],mt[1],mt[0])}for(let _t=0;_t<$;_t++){let mt=Nt[_t];Ae(mt[0]+k*h,mt[1]+k*h,mt[2]+k*h)}}n.addGroup(nt,s.length/3-nt,0)}function Ot(){let nt=s.length/3,_t=0;xt(D,_t),_t+=D.length;for(let mt=0,Bt=L.length;mt<Bt;mt++){let Et=L[mt];xt(Et,_t),_t+=Et.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,_t){let mt=nt.length;for(;--mt>=0;){let Bt=mt,Et=mt-1;Et<0&&(Et=nt.length-1);for(let le=0,Zt=h+m*2;le<Zt;le++){let ge=k*le,Me=k*(le+1),Re=_t+Bt+ge,z=_t+Et+ge,en=_t+Et+Me,xe=_t+Bt+Me;Ut(Re,z,en,xe)}}}function Yt(nt,_t,mt){l.push(nt),l.push(_t),l.push(mt)}function Ae(nt,_t,mt){oe(nt),oe(_t),oe(mt);let Bt=s.length/3,Et=y.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);de(Et[0]),de(Et[1]),de(Et[2])}function Ut(nt,_t,mt,Bt){oe(nt),oe(_t),oe(Bt),oe(_t),oe(mt),oe(Bt);let Et=s.length/3,le=y.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);de(le[0]),de(le[1]),de(le[3]),de(le[1]),de(le[2]),de(le[3])}function oe(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function de(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ig(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,t.options)}},Pg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-p),new rt(_,1-g)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-p),new rt(m,1-g)]}};function Ig(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class i extends Wa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},js=class i extends Le{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new rt,f=new N,p=new N,_=new N,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*s,v=Math.sin(M),A=Math.cos(M);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*v,d.y=t[w].y,d.z=t[w].x*A,a.push(d.x,d.y,d.z),u.x=y/e,u.y=w/(t.length-1),o.push(u.x,u.y);let x=l[3*w+0]*v,b=l[3*w+1],P=l[3*w+0]*A;c.push(x,b,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,A=v,w=v+t.length,x=v+t.length+1,b=v+1;r.push(A,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gs=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;f.push(M,v,w),f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gr=class i extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new N,p=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,v=y+n+1,A=y+n+2,w=y+1;o.push(M,v,w),o.push(v,A,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xn=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=a+M*o,A=t*Math.cos(v),w=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=s+P*r;d.x=-w*Math.cos(R),d.y=A,d.z=w*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],v=h[g][y],A=h[g+1][y],w=h[g+1][y+1];(g!==0||a>0)&&f.push(M,v,w),(g!==n-1||l<Math.PI)&&f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,p=new N;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Qs=class i extends Le{constructor(t=new Js(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new rt,h=new N,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let v=a.normals[M],A=a.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+b*A.x,l.y=P*v.y+b*A.y,l.z=P*v.z+b*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let A=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),x=(s+1)*M+v,b=(s+1)*(M-1)+v;p.push(A,w,b),p.push(w,x,b)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ud(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var es={clone:ar,merge:Cn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xr=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xi=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Un=class extends xi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var eo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ul=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=t,o=2*e-n;break;case cu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:a=t,l=2*n-e;break;case cu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+M*a[l+A]+v*a[d+A];return r}},Bl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},kl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*u+p*2,y=d[g],M=d[g+1],v=t*u+p*2,A=h[v],w=h[v+1],x=Fg(n,e,y,A,s);r[p]=Np(x,_,M,w,m)}return r}};function Np(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Np(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ug(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hl(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case au:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;hl(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hl(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&w0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=wl;var _s=class extends Qn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=La;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Vl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="number";var Gl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Qn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=La;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yl=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ru=new Ee,Bd=new N,kd=new N,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new N,fl=new Hn,Pi=new N,io=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,fl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ul,fl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new N,zd=new rt,Hd=new rt,Dn=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Hd),e.subVectors(Hd,zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tr=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pu=class extends Zl{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new pu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ar=-90,Rr=1,ys=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$l=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},so=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Og.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Og(){this._document.hidden===!1&&this.reset()}var zu="\\[\\]\\.:\\/",Bg=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",kg="[^"+zu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Hg=/(WCOD+)?/.source.replace("WCOD",kg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Wg=new RegExp("^"+zg+Hg+Vg+Gg+"$"),Xg=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],mu=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(n)||dl.includes(e.objectIndex)||dl.includes(s)||dl.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=mu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var Vd=new Ee,ro=class{constructor(t,e,n=0,s=1/0){this.ray=new Br(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,n=[]){return gu(t,this,n,e),n.sort(Gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gu(t[s],this,n,e);return n.sort(Gd),n}};function Gd(i,t){return i.distance-t.distance}function gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gu(r[a],t,e,!0)}}var Yu=class Yu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yu.prototype.isMatrix2=!0;var xu=Yu;function Vu(i,t,e,n){let s=qg(n);switch(e){case Cu:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case vo:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(i){switch(i){case Gn:case Eu:return{byteLength:1,components:1};case $r:case Tu:case tn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case yi:case Ql:case Fn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function im(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xx=`#ifdef USE_ANISOTROPY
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Kx=`uniform sampler2D dfgLUT;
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
}`,jx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Ev=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:tx,alphahash_pars_fragment:ex,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ax,aomap_pars_fragment:ox,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:hx,beginnormal_vertex:ux,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:_x,color_fragment:vx,color_pars_fragment:yx,color_pars_vertex:Mx,color_vertex:bx,common:Sx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Ex,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Px,envmap_fragment:Ix,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Xx,envmap_vertex:Ux,fog_vertex:Fx,fog_pars_vertex:Ox,fog_fragment:Bx,fog_pars_fragment:kx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:$x,lights_physical_fragment:Jx,lights_physical_pars_fragment:Kx,lights_fragment_begin:jx,lights_fragment_maps:Qx,lights_fragment_end:t_,lightprobes_pars_fragment:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:f_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:__,normal_pars_fragment:v_,normal_pars_vertex:y_,normal_vertex:M_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:k_,skinning_pars_vertex:z_,skinning_vertex:H_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:Z_,uv_pars_fragment:$_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distance_vert:ov,distance_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:_v,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:wv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},or=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ji});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=gn),new ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ys(1,10,null),this._boxMesh=new se(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(i,t,e){return new or(i,{minFilter:vi,generateMipmaps:t,type:tn,colorSpace:Da,depthBuffer:e})}function jr(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:_n,blending:ji,depthTest:!1,depthWrite:!1})}function Fp(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Op(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dv=256,Bp=256,Nv=512,Ju=class{constructor(t){this._cubeMapGenerator=new Bc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),Dv),o=Math.min(2*a,Bp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kc(a,!1,!1),n.texture.minFilter=gn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Uv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(So(s),Bp),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Uv(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},zi={basic:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Cn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Cn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Cn([Lt.points,Lt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Cn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Cn([Lt.common,Lt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Cn([Lt.sprite,Lt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Cn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Cn([Lt.lights,Lt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};zi.physical={uniforms:Cn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Fc={r:0,b:0,g:0},Fv=new Ee,sm=new ae;sm.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Qi||x===Ms||x===fo||x===po)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=t.get(w)}return w}function m(A){let w=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Ju(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(A){let w=!1,x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new se(new ps(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ar(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ce,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new se(new gs(2,2),new Ke({name:"BackgroundMaterial",uniforms:ar(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,w){A.getRGB(Fc,ku(i)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:y,dispose:v}}function Bv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,F,I,D){let H=!1,k=d(L,I,F,O);r!==k&&(r=k,c(r.object)),H=f(L,I,F,D),H&&p(L,I,F,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(L,O,F,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,O,F,I){let D=I.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let k=L.isInstancedMesh===!0?L.id:0,Y=H[k];Y===void 0&&(Y={},H[k]=Y);let X=Y[F.id];X===void 0&&(X={},Y[F.id]=X);let J=X[D];return J===void 0&&(J=u(l()),X[D]=J),J}function u(L){let O=[],F=[],I=[];for(let D=0;D<e;D++)O[D]=0,F[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,O,F,I){let D=r.attributes,H=O.attributes,k=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=D[X],pt=H[X];if(pt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor)),ht===void 0||ht.attribute!==pt||pt&&ht.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function p(L,O,F,I){let D={},H=O.attributes,k=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=H[X];ht===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor));let pt={};pt.attribute=ht,ht&&ht.data&&(pt.data=ht.data),D[X]=pt,k++}r.attributes=D,r.attributesNum=k,r.index=I}function _(){let L=r.newAttributes;for(let O=0,F=L.length;O<F;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let F=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;F[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),D[L]!==O&&(i.vertexAttribDivisor(L,O),D[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let F=0,I=O.length;F<I;F++)O[F]!==L[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function M(L,O,F,I,D,H,k){k===!0?i.vertexAttribIPointer(L,O,F,D,H):i.vertexAttribPointer(L,O,F,I,D,H)}function v(L,O,F,I){_();let D=I.attributes,H=F.getAttributes(),k=O.defaultAttributeValues;for(let Y in H){let X=H[Y];if(X.location>=0){let J=D[Y];if(J===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ht=J.normalized,pt=J.itemSize,Nt=t.get(J);if(Nt===void 0)continue;let $=Nt.buffer,ut=Nt.type,It=Nt.bytesPerElement,Ot=ut===i.INT||ut===i.UNSIGNED_INT||J.gpuType===Ql;if(J.isInterleavedBufferAttribute){let xt=J.data,Yt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ae=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)g(X.location+Ut,xt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ut=0;Ut<X.locationSize;Ut++)M(X.location+Ut,pt/X.locationSize,ut,ht,Yt*It,(Ae+pt/X.locationSize*Ut)*It,Ot)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)g(X.location+xt,J.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<X.locationSize;xt++)M(X.location+xt,pt/X.locationSize,ut,ht,pt*It,pt/X.locationSize*xt*It,Ot)}}else if(k!==void 0){let ht=k[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(X.location,ht);break;case 3:i.vertexAttrib3fv(X.location,ht);break;case 4:i.vertexAttrib4fv(X.location,ht);break;default:i.vertexAttrib1fv(X.location,ht)}}}}y()}function A(){P();for(let L in n){let O=n[L];for(let F in O){let I=O[F];for(let D in I){let H=I[D];for(let k in H)h(H[k].object),delete H[k];delete I[D]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let F in O){let I=O[F];for(let D in I){let H=I[D];for(let k in H)h(H[k].object),delete H[k];delete I[D]}}delete n[L.id]}function x(L){for(let O in n){let F=n[O];for(let I in F){let D=F[I];if(D[L.id]===void 0)continue;let H=D[L.id];for(let k in H)h(H[k].object),delete H[k];delete D[L.id]}}}function b(L){for(let O in n){let F=n[O],I=L.isInstancedMesh===!0?L.id:0,D=F[I];if(D!==void 0){for(let H in D){let k=D[H];for(let Y in k)h(k[Y].object),delete k[Y];delete D[H]}delete F[I],Object.keys(F).length===0&&delete n[O]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function kv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Fn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:A,samples:w}}function Hv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=h(p,u,M,f);for(let A=0;A!==M;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var kp=256,Vv=3,Gv=20,rm=256,am=16,Wv=3,Xv=new N,qv=new Tt,Kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qv));let m=new ys(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kp,So(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Ms?this._setSize(t.image.length===0?kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),n=Math.log2(t)-Vv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Zv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/am);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yv(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function Zv(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function $v(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function Jv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===fo||f===po)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new or(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===fo||f===po,_=f===Qi||f===Ms;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Kr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Kr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===fo?u.mapping=Qi:f===po&&(u.mapping=Ms),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Kv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,M=m.count>=65535?qs:Xs,v=new M(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,P=0;b<y;b+=3){let R=x[b+0],L=x[b+1],O=x[b+2];A[P++]=R,A[P++]=L,A[P++]=L,A[P++]=O,A[P++]=O,A[P++]=R}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let P=x+0,R=x+1,L=x+2;A[b++]=P,A[b++]=R,A[b++]=R,A[b++]=L,A[b++]=L,A[b++]=P}}v.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Qv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ey(i,t,e){let n=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*A*4*d),x=new Fa(w,v,A,d);x.type=Fn,x.needsUpdate=!0;let b=M*4;for(let R=0;R<d;R++){let L=m[R],O=g[R],F=y[R],I=v*A*4*R;for(let D=0;D<L.count;D++){let H=D*b;f===!0&&(s.fromBufferAttribute(L,D),w[I+H+0]=s.x,w[I+H+1]=s.y,w[I+H+2]=s.z,w[I+H+3]=0),p===!0&&(s.fromBufferAttribute(O,D),w[I+H+4]=s.x,w[I+H+5]=s.y,w[I+H+6]=s.z,w[I+H+7]=0),_===!0&&(s.fromBufferAttribute(F,D),w[I+H+8]=s.x,w[I+H+9]=s.y,w[I+H+10]=s.z,w[I+H+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new rt(v,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ny(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var iy={[ao]:"LINEAR_TONE_MAPPING",[oo]:"REINHARD_TONE_MAPPING",[lo]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[ho]:"AGX_TONE_MAPPING",[uo]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};function sy(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),f=new tr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,M=[],v=!1,A=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<M.length;b++){let P=M[b];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new Qe(x,b,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(x,b,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ji(x,b),r===!0&&(c.format=Bi,c.type=sr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){let L=M[R];L.setSize&&L.setSize(x,b),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Oi&&M.length===0)return!1;if(y=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let P=a,R=o;for(let L=0;L<M.length;L++){let O=M[L];O.enabled!==!1&&(O.render(w,R,P,b),O.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},ve.getTransfer(p)===Ce&&(d.defines.SRGB_TRANSFER="");let L=iy[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var om=new Nn,lm=new Ji(1,1),cm=new Ha(1),hm=new Fa,um=new Al,fm=new za,zp=[],Hp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),cn(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),cn(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),cn(e,n)}}function fy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Vc(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(lm):r=om,e.setTexture2D(t||r,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||um,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(cm):r=fm,e.setTextureCube(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hm,s)}function wy(i){switch(i){case 5126:return ry;case 35664:return ay;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ay(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cy(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Py(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ly(i,t){i.uniform1iv(this.addr,t)}function Dy(i,t){i.uniform2iv(this.addr,t)}function Ny(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function Fy(i,t){i.uniform1uiv(this.addr,t)}function Oy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function ky(i,t){i.uniform4uiv(this.addr,t)}function zy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(lm):a=om;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||um,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(cm):a=fm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hm,r[a])}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}var Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}function Xy(i,t,e){let n=i.name,s=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),a=Zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xp(e,c===void 0?new Ku(o,i,t):new ju(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Qu(o),Xp(e,d)),e=d}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qy=37297,Yy=0;function Zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yp=new ae;function $y(i){ve._getMatrix(Yp,ve.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(t),o)}else return r}function Jy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[ao]:"Linear",[oo]:"Reinhard",[lo]:"Cineon",[ir]:"ACESFilmic",[ho]:"AgX",[uo]:"Neutral",[co]:"Custom"};function jy(i,t){let e=Ky[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oc=new N;function Qy(){ve.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),t=Oc.y.toFixed(4),e=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function eM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Eo(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(iM,sM)}function sM(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tf(e)}var rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(rM,aM)}function aM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var oM={[er]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function lM(i){return oM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[Ms]:"ENVMAP_MODE_REFRACTION"};function hM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uM={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function fM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uM[i.combine]||"ENVMAP_BLENDING_NONE"}function dM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hM(e),d=fM(e),u=tM(e),f=eM(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(_=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?me.tonemapping_pars_fragment:"",e.toneMapping!==Oi?jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),Qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=tf(a),a=$p(a,e),a=Jp(a,e),o=tf(o),o=$p(o,e),o=Jp(o,e),a=Kp(a),o=Kp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,M=g+m+o,v=qp(s,s.VERTEX_SHADER,y),A=qp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",I=L.trim(),D=O.trim(),H=F.trim(),k=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,A);else{let X=Zp(s,v,"vertex"),J=Zp(s,A,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+J)}else I!==""?te("WebGLProgram: Program Info Log:",I):(D===""||H==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:I,vertexShader:{log:D,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new Jr(s,p),b=nM(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,qy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var pM=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=pM++,this.code=t,this.usedTimes=0}};function mM(i){return i===bs||i===vo||i===yo}function gM(i,t,e,n,s,r){let a=new Fr,o=new ef,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,R,L,O){let F=R.fog,I=L.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||D,H),Y=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ht=J!==void 0?J.length:0,pt=0;I.morphAttributes.position!==void 0&&(pt=1),I.morphAttributes.normal!==void 0&&(pt=2),I.morphAttributes.color!==void 0&&(pt=3);let Nt,$,ut,It;if(Y){let Ct=zi[Y];Nt=Ct.vertexShader,$=Ct.fragmentShader}else{Nt=x.vertexShader,$=x.fragmentShader;let Ct=o.getVertexShaderStage(x),pe=o.getFragmentShaderStage(x);o.update(x,Ct,pe),ut=Ct.id,It=pe.id}let Ot=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Yt=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,Ut=!!x.map,oe=!!x.matcap,de=!!k,nt=de&&k.isPMREMTexture===!0,_t=!!x.aoMap,mt=!!x.lightMap,Bt=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,le=!!x.displacementMap,Zt=!!x.emissiveMap,ge=!!x.metalnessMap,Me=!!x.roughnessMap,Re=x.anisotropy>0,z=x.clearcoat>0,en=x.diffuseRoughness>0,xe=x.dispersion>0,Fe=x.retroreflectivity>0,vt=x.iridescence>0,$e=x.sheen>0,jt=x.transmission>0,re=Re&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,E=z&&!!x.clearcoatNormalMap,G=z&&!!x.clearcoatRoughnessMap,ot=en&&!!x.diffuseRoughnessMap,it=vt&&!!x.iridescenceMap,yt=vt&&!!x.iridescenceThicknessMap,bt=$e&&!!x.sheenColorMap,tt=$e&&!!x.sheenRoughnessMap,et=!!x.specularMap,Mt=!!x.specularColorMap,zt=!!x.specularIntensityMap,U=jt&&!!x.transmissionMap,K=jt&&!!x.thicknessMap,lt=!!x.gradientMap,gt=!!x.alphaMap,At=x.alphaTest>0,Rt=!!x.alphaHash,ee=!!x.extensions,ct=Oi;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ct=i.toneMapping);let he=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Nt,fragmentShader:$,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&L.instanceColor!==null,instancingMorph:Yt&&L.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:oe,envMap:de,envMapMode:de&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?he.length-1:null,envMapSize:nt?he[0].width:null,aoMap:_t,lightMap:mt,bumpMap:Bt,normalMap:Et,displacementMap:le,emissiveMap:Zt,normalMapObjectSpace:Et&&x.normalMapType===mp,normalMapTangentSpace:Et&&x.normalMapType===Mo,packedNormalMap:Et&&x.normalMapType===Mo&&mM(x.normalMap.format),metalnessMap:ge,roughnessMap:Me,anisotropy:Re,anisotropyMap:re,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:en,diffuseRoughnessMap:ot,dispersion:xe,retroreflection:Fe,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:$e,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:Mt,specularIntensityMap:zt,transmission:jt,transmissionMap:U,thicknessMap:K,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:Rt,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:_t&&f(x.aoMap.channel),lightMapUv:mt&&f(x.lightMap.channel),bumpMapUv:Bt&&f(x.bumpMap.channel),normalMapUv:Et&&f(x.normalMap.channel),displacementMapUv:le&&f(x.displacementMap.channel),emissiveMapUv:Zt&&f(x.emissiveMap.channel),metalnessMapUv:ge&&f(x.metalnessMap.channel),roughnessMapUv:Me&&f(x.roughnessMap.channel),anisotropyMapUv:re&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:et&&f(x.specularMap.channel),specularColorMapUv:Mt&&f(x.specularColorMap.channel),specularIntensityMapUv:zt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||Re),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ut||gt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Zt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=u[x.type],P;if(b){let R=zi[b];P=es.clone(R.uniforms)}else P=x.uniforms;return P}function M(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new dM(i,b,x,s),c.push(P),h.set(b,P)),P}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:w}}function xM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _M(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(u,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,_,m,g){let y=o(u,f,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||_M),n.length>1&&n.sort(f||Qp),s.length>1&&s.sort(f||Qp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tm,i.set(n,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Tt};break;case"SpotLight":e={position:new N,direction:new N,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function MM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bM=0;function SM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wM(i){let t=new yM,e=MM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ee,a=new Ee;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,y=0,M=0,v=0,A=0,w=0,x=0,b=0,P=0;c.sort(SM);for(let L=0,O=c.length;L<O;L++){let F=c[L],I=F.color,D=F.intensity,H=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===bs?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=I.r*D,d+=I.g*D,u+=I.b*D;else if(F.isSunLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,J=e.get(F);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=k;let ht=X.getViewportCount();for(let pt=0;pt<ht;pt++)n.sunShadowMatrix[_+pt]=X.getMatrix(pt),n.sunShadowCascade[_+pt]=X._cascadeData[pt];_+=ht,p++}n.sun[f]=Y,f++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,J=e.get(F);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=Y,m++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(I).multiplyScalar(D),Y.distance=H,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,n.spot[y]=Y;let X=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,X.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[y]=X.matrix,F.castShadow){let J=e.get(F);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=k,x++}y++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(I).multiplyScalar(D),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=Y,M++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let X=F.shadow,J=e.get(F);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=F.shadow.matrix,w++}n.point[g]=Y,g++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(D),Y.groundColor.copy(F.groundColor).multiplyScalar(D),n.hemi[v]=Y,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=b,n.version=bM++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function em(i){let t=new wM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function EM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new em(i),t.set(s,[o])):r>=a.length?(o=new em(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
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
}`,RM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],CM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nm=new Ee,wo=new N,$u=new N;function PM(i,t,e){let n=new ds,s=new rt,r=new rt,a=new De,o=new Ul,l=new Fl,c={},h=e.maxTextureSize,d={[Fi]:_n,[_n]:Fi,[rn]:rn},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:TM,fragmentShader:AM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Le;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===qd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let H=w[I],k=H.shadow;if(k===void 0){te("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Yr){if(H.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qe(s.x,s.y,{format:bs,type:tn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Ji(s.x,s.y,Fn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze}else H.isPointLight?(k.map=new or(s.x),k.map.depthTexture=new Ha(s.x,yi)):(k.map=new Qe(s.x,s.y),k.map.depthTexture=new Ji(s.x,s.y,yi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Li,this.type===er?(k.map.depthTexture.compareFunction=X?Lu:Iu,k.map.depthTexture.minFilter=gn,k.map.depthTexture.magFilter=gn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,b);let ht=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let pt=0;pt<J;pt++){let Nt=k.getCamera(pt);if(H.isPointLight){let $=k.camera,ut=k.matrix,It=H.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),wo.setFromMatrixPosition(H.matrixWorld),$.position.copy(wo),$u.copy($.position),$u.add(RM[pt]),$.up.copy(CM[pt]),$.lookAt($u),$.updateMatrixWorld(),ut.makeTranslation(-wo.x,-wo.y,-wo.z),nm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(nm,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(pt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=k.getFrustum(pt),v(x,b,Nt,H,ht,this.type)}k.isPointLightShadow!==!0&&this.type===Yr&&y(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,L)};function y(w,x){let b=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qe(s.x,s.y,{format:bs,type:tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function M(w,x,b,P){let R=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,F=x.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let D=I[F];D===void 0&&(D=R.clone(),I[F]=D,x.addEventListener("dispose",A)),R=D}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Yr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function v(w,x,b,P,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Yr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),D=w.material;if(Array.isArray(D)){let H=I.groups;for(let k=0,Y=H.length;k<Y;k++){let X=H[k],J=D[X.materialIndex];if(J&&J.visible){let ht=M(w,J,P,L);w.onBeforeShadow(i,w,x,b,I,ht,X),i.renderBufferDirect(b,null,I,ht,w,X),w.onAfterShadow(i,w,x,b,I,ht,X)}}}else if(D.visible){let H=M(w,D,P,L);w.onBeforeShadow(i,w,x,b,I,H,null),i.renderBufferDirect(b,null,I,H,w,null),w.onAfterShadow(i,w,x,b,I,H,null)}}let F=w.children;for(let I=0,D=F.length;I<D;I++)v(F[I],x,b,P,R,L)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let P=c[b],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function IM(i,t){function e(){let U=!1,K=new De,lt=null,gt=new De(0,0,0,0);return{setMask:function(At){lt!==At&&!U&&(i.colorMask(At,At,At,At),lt=At)},setLocked:function(At){U=At},setClear:function(At,Rt,ee,ct,he){he===!0&&(At*=ct,Rt*=ct,ee*=ct),K.set(At,Rt,ee,ct),gt.equals(K)===!1&&(i.clearColor(At,Rt,ee,ct),gt.copy(K))},reset:function(){U=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,lt=null,gt=null,At=null;return{setReversed:function(Rt){if(K!==Rt){let ee=t.get("EXT_clip_control");Rt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),K=Rt;let ct=At;At=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(Rt){Rt?xt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Rt){lt!==Rt&&!U&&(i.depthMask(Rt),lt=Rt)},setFunc:function(Rt){if(K&&(Rt=Tp[Rt]),gt!==Rt){switch(Rt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Rt}},setLocked:function(Rt){U=Rt},setClear:function(Rt){At!==Rt&&(At=Rt,K&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){U=!1,lt=null,gt=null,At=null,K=!1}}}function s(){let U=!1,K=null,lt=null,gt=null,At=null,Rt=null,ee=null,ct=null,he=null;return{setTest:function(qt){U||(qt?xt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(qt){K!==qt&&!U&&(i.stencilMask(qt),K=qt)},setFunc:function(qt,Ct,pe){(lt!==qt||gt!==Ct||At!==pe)&&(i.stencilFunc(qt,Ct,pe),lt=qt,gt=Ct,At=pe)},setOp:function(qt,Ct,pe){(Rt!==qt||ee!==Ct||ct!==pe)&&(i.stencilOp(qt,Ct,pe),Rt=qt,ee=Ct,ct=pe)},setLocked:function(qt){U=qt},setClear:function(qt){he!==qt&&(i.clearStencil(qt),he=qt)},reset:function(){U=!1,K=null,lt=null,gt=null,At=null,Rt=null,ee=null,ct=null,he=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,A=null,w=null,x=null,b=new Tt(0,0,0),P=0,R=!1,L=null,O=null,F=null,I=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Y>=2);let J=null,ht={},pt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),$=new De().fromArray(pt),ut=new De().fromArray(Nt);function It(U,K,lt,gt){let At=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(U,Rt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<lt;ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(K+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Rt}let Ot={};Ot[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Pr),Et(!1),le(_u),xt(i.CULL_FACE),mt(ji);function xt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Yt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ae(U,K){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(i.bindFramebuffer(U,K),u[U]=K,!0)}function Ut(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function oe(U,K){let lt=p,gt=!1;if(U){lt=f.get(K),lt===void 0&&(lt=[],f.set(K,lt));let At=U.textures;if(lt.length!==At.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ee=At.length;Rt<ee;Rt++)lt[Rt]=i.COLOR_ATTACHMENT0+Rt;lt.length=At.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function de(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let nt={[nr]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};nt[Jd]=i.MIN,nt[Kd]=i.MAX;let _t={[jd]:i.ZERO,[Qd]:i.ONE,[tp]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[bu]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,K,lt,gt,At,Rt,ee,ct,he,qt){if(U===ji){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),U!==Yd){if(U!==g||qt!==R){if((y!==nr||A!==nr)&&(i.blendEquation(i.FUNC_ADD),y=nr,A=nr),qt)switch(U){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}M=null,v=null,w=null,x=null,b.set(0,0,0),P=0,g=U,R=qt}return}At=At||K,Rt=Rt||lt,ee=ee||gt,(K!==y||At!==A)&&(i.blendEquationSeparate(nt[K],nt[At]),y=K,A=At),(lt!==M||gt!==v||Rt!==w||ee!==x)&&(i.blendFuncSeparate(_t[lt],_t[gt],_t[Rt],_t[ee]),M=lt,v=gt,w=Rt,x=ee),(ct.equals(b)===!1||he!==P)&&(i.blendColor(ct.r,ct.g,ct.b,he),b.copy(ct),P=he),g=U,R=!1}function Bt(U,K){U.side===rn?Yt(i.CULL_FACE):xt(i.CULL_FACE);let lt=U.side===_n;K&&(lt=!lt),Et(lt),U.blending===Zr&&U.transparent===!1?mt(ji):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function le(U){U!==Wd?(xt(i.CULL_FACE),U!==O&&(U===_u?i.cullFace(i.BACK):U===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),O=U}function Zt(U){U!==F&&(k&&i.lineWidth(U),F=U)}function ge(U,K,lt){U?(xt(i.POLYGON_OFFSET_FILL),(I!==K||D!==lt)&&(I=K,D=lt,a.getReversed()&&(K=-K,lt=-lt),i.polygonOffset(K,lt))):Yt(i.POLYGON_OFFSET_FILL)}function Me(U){U?xt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Re(U){U===void 0&&(U=i.TEXTURE0+H-1),J!==U&&(i.activeTexture(U),J=U)}function z(U,K,lt){lt===void 0&&(J===null?lt=i.TEXTURE0+H-1:lt=J);let gt=ht[lt];gt===void 0&&(gt={type:void 0,texture:void 0},ht[lt]=gt),(gt.type!==U||gt.texture!==K)&&(J!==lt&&(i.activeTexture(lt),J=lt),i.bindTexture(U,K||Ot[U]),gt.type=U,gt.texture=K)}function en(){let U=ht[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function vt(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function $e(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function G(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ot(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function it(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function yt(U,K){d[U]!==K&&(i.pixelStorei(U,K),d[U]=K)}function bt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function tt(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function et(U,K){let lt=c.get(K);lt===void 0&&(lt=new WeakMap,c.set(K,lt));let gt=lt.get(U);gt===void 0&&(gt=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,gt,gt),lt.set(U,gt))}function Mt(U,K,lt){let At=c.get(K).get(U);l[At]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,lt),l[At]=lt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ht={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,A=null,w=null,x=null,b=new Tt(0,0,0),P=0,R=!1,L=null,O=null,F=null,I=null,D=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Yt,bindFramebuffer:Ae,getBoundFramebuffer:Ut,drawBuffers:oe,useProgram:de,setBlending:mt,setMaterial:Bt,setFlipSided:Et,setCullFace:le,setLineWidth:Zt,setPolygonOffset:ge,setScissorTest:Me,activeTexture:Re,bindTexture:z,unbindTexture:en,compressedTexImage2D:xe,compressedTexImage3D:Fe,texImage2D:G,texImage3D:ot,pixelStorei:yt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:Mt,texStorage2D:C,texStorage3D:E,texSubImage2D:vt,texSubImage3D:$e,compressedTexSubImage2D:jt,compressedTexSubImage3D:re,scissor:bt,viewport:tt,reset:zt}}function LM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Ua("canvas")}function y(C,E,G){let ot=1,it=re(C);if((it.width>G||it.height>G)&&(ot=G/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ot*it.width),bt=Math.floor(ot*it.height);u===void 0&&(u=g(yt,bt));let tt=E?g(yt,bt):u;return tt.width=yt,tt.height=bt,tt.getContext("2d").drawImage(C,0,0,yt,bt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+bt+")."),tt}else return"data"in C&&te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function M(C){return C.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,E,G,ot,it,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ot&&(bt=t.get("EXT_texture_norm16"),bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),G===i.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),E===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),G===i.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),G===i.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=yt?Na:ve.getTransfer(it);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=et===Ce?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),G===i.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,E){let G;return C?E===null||E===yi||E===sr?G=i.DEPTH24_STENCIL8:E===Fn?G=i.DEPTH32F_STENCIL8:E===$r&&(G=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===yi||E===sr?G=i.DEPTH_COMPONENT24:E===Fn?G=i.DEPTH_COMPONENT32F:E===$r&&(G=i.DEPTH_COMPONENT16),G}function b(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function L(C){F(C.target)}function O(C){I(C.target)}function F(C){C.removeEventListener("dispose",L),R(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",O),R(C),Y(C)}function D(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):F(E))}p.clear(),d.clear()}function H(C){let E=n.get(C);if(E.__webglInit===void 0)return;let G=C.source,ot=f.get(G);if(ot){let it=ot[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(C),Object.keys(ot).length===0&&f.delete(G)}n.remove(C)}function k(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let G=C.source,ot=f.get(G);delete ot[E.__cacheKey],a.memory.textures--}function Y(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&F(G),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let yt=0;yt<E.__webglFramebuffer[it].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[it][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=C.textures;for(let it=0,yt=ot.length;it<yt;it++){let bt=n.get(ot[it]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(C)}let X=0;function J(){X=0}function ht(){return X}function pt(C){X=C}function Nt(){let C=X;return C>=s.maxTextures&&te("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function $(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ut(C,E){let G=n.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ot=C.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function It(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){mt(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Ot(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){mt(G,C,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function xt(C,E){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Bt(G,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Yt={[Ir]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},Ae={[Ze]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[dp]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Ut={[xp]:i.NEVER,[Du]:i.ALWAYS,[_p]:i.LESS,[Iu]:i.LEQUAL,[vp]:i.EQUAL,[Lu]:i.GEQUAL,[yp]:i.GREATER,[Mp]:i.NOTEQUAL};function oe(C,E){let G=E.magFilter,ot=E.minFilter;if(E.type===Fn&&E.format!==Li&&E.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((G!==Ze||ot!==Ze&&ot!==jl)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ze,ot=ot!==Ze&&ot!==gn&&E.mipmaps.length>0?jl:Ze),i.texParameteri(C,i.TEXTURE_WRAP_S,Yt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Yt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Yt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ae[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ae[ot]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==wu&&E.minFilter!==vi||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),P(E));let ot=E.source,it=f.get(ot);it===void 0&&(it={},f.set(ot,it));let yt=$(E);if(yt!==C.__cacheKey){it[yt]===void 0&&(it[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[yt].usedTimes++;let bt=it[C.__cacheKey];bt!==void 0&&(it[C.__cacheKey].usedTimes--,bt.usedTimes===0&&k(E)),C.__cacheKey=yt,C.__webglTexture=it[yt].texture}return G}function nt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function _t(C,E,G,ot){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ot,E.data);else{yt.sort((zt,U)=>zt.start-U.start);let bt=0;for(let zt=1;zt<yt.length;zt++){let U=yt[bt],K=yt[zt],lt=U.start+U.count,gt=nt(K.start,E.width,4),At=nt(U.start,E.width,4);K.start<=lt+1&&gt===At&&nt(K.start+K.count-1,E.width,4)===gt?U.count=Math.max(U.count,K.start+K.count-U.start):(++bt,yt[bt]=K)}yt.length=bt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let zt=0,U=yt.length;zt<U;zt++){let K=yt[zt],lt=Math.floor(K.start/4),gt=Math.ceil(K.count/4),At=lt%E.width,Rt=Math.floor(lt/E.width),ee=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,At,Rt,ee,ct,G,ot,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function mt(C,E,G){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let it=de(C,E),yt=E.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+G);let bt=n.get(yt);if(yt.version!==bt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=ve.getPrimaries(ve.workingColorSpace),he=E.colorSpace===ts?null:ve.getPrimaries(E.colorSpace),qt=E.colorSpace===ts||ct===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=y(E.image,!1,s.maxTextureSize);et=jt(E,et);let Mt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type),U=w(E.internalFormat,Mt,zt,E.normalized,E.colorSpace,E.isVideoTexture);oe(ot,E);let K,lt=E.mipmaps,gt=E.isVideoTexture!==!0,At=bt.__version===void 0||it===!0,Rt=yt.dataReady,ee=b(E,et);if(E.isDepthTexture)U=x(E.format===Bi,E.type),At&&(gt?e.texStorage2D(i.TEXTURE_2D,1,U,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,U,et.width,et.height,0,Mt,zt,null));else if(E.isDataTexture)if(lt.length>0){gt&&At&&e.texStorage2D(i.TEXTURE_2D,ee,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)K=lt[ct],gt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,zt,K.data):e.texImage2D(i.TEXTURE_2D,ct,U,K.width,K.height,0,Mt,zt,K.data);E.generateMipmaps=!1}else gt?(At&&e.texStorage2D(i.TEXTURE_2D,ee,U,et.width,et.height),Rt&&_t(E,et,Mt,zt)):e.texImage2D(i.TEXTURE_2D,0,U,et.width,et.height,0,Mt,zt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,lt[0].width,lt[0].height,et.depth);for(let ct=0,he=lt.length;ct<he;ct++)if(K=lt[ct],E.format!==ti)if(Mt!==null)if(gt){if(Rt)if(E.layerUpdates.size>0){let qt=Vu(K.width,K.height,E.format,E.type);for(let Ct of E.layerUpdates){let pe=K.data.subarray(Ct*qt/K.data.BYTES_PER_ELEMENT,(Ct+1)*qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ct,K.width,K.height,1,Mt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,Mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,U,K.width,K.height,et.depth,0,K.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,et.depth,Mt,zt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,U,K.width,K.height,et.depth,0,Mt,zt,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(i.TEXTURE_2D,ee,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)K=lt[ct],E.format!==ti?Mt!==null?gt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,U,K.width,K.height,0,K.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,zt,K.data):e.texImage2D(i.TEXTURE_2D,ct,U,K.width,K.height,0,Mt,zt,K.data)}else if(E.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,et.width,et.height,et.depth),Rt)if(E.layerUpdates.size>0){let ct=Vu(et.width,et.height,E.format,E.type);for(let he of E.layerUpdates){let qt=et.data.subarray(he*ct/et.data.BYTES_PER_ELEMENT,(he+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,et.width,et.height,1,Mt,zt,qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,zt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,et.width,et.height,et.depth,0,Mt,zt,et.data);else if(E.isData3DTexture)gt?(At&&e.texStorage3D(i.TEXTURE_3D,ee,U,et.width,et.height,et.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,zt,et.data)):e.texImage3D(i.TEXTURE_3D,0,U,et.width,et.height,et.depth,0,Mt,zt,et.data);else if(E.isFramebufferTexture){if(At)if(gt)e.texStorage2D(i.TEXTURE_2D,ee,U,et.width,et.height);else{let ct=et.width,he=et.height;for(let qt=0;qt<ee;qt++)e.texImage2D(i.TEXTURE_2D,qt,U,ct,he,0,Mt,zt,null),ct>>=1,he>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),d.add(E),ct.onpaint=pe=>{let nn=pe.changedElements;for(let ui of d)nn.includes(ui.image)&&(ui.needsUpdate=!0)},ct.requestPaint();return}let he;try{he=ct.getElementImageDefaultSize(et)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ct.requestPaint();return}let qt=Math.ceil(he.width),Ct=Math.ceil(he.height);if(qt===0||Ct===0)return;(At||C.__width!==qt||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=qt,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:qt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(gt&&At){let ct=re(lt[0]);e.texStorage2D(i.TEXTURE_2D,ee,U,ct.width,ct.height)}for(let ct=0,he=lt.length;ct<he;ct++)K=lt[ct],gt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Mt,zt,K):e.texImage2D(i.TEXTURE_2D,ct,U,Mt,zt,K);E.generateMipmaps=!1}else if(gt){if(At){let ct=re(et);e.texStorage2D(i.TEXTURE_2D,ee,U,ct.width,ct.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,et)}else e.texImage2D(i.TEXTURE_2D,0,U,Mt,zt,et);M(E)&&E.mipmapsAutoUpdate===!0&&v(ot),bt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Bt(C,E,G){if(E.image.length!==6)return;let ot=de(C,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let yt=n.get(it);if(it.version!==yt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let bt=ve.getPrimaries(ve.workingColorSpace),tt=E.colorSpace===ts?null:ve.getPrimaries(E.colorSpace),et=E.colorSpace===ts||bt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,zt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!zt?U[Ct]=y(E.image[Ct],!0,s.maxCubemapSize):U[Ct]=zt?E.image[Ct].image:E.image[Ct],U[Ct]=jt(E,U[Ct]);let K=U[0],lt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),At=w(E.internalFormat,lt,gt,E.normalized,E.colorSpace),Rt=E.isVideoTexture!==!0,ee=yt.__version===void 0||ot===!0,ct=it.dataReady,he=b(E,K);oe(i.TEXTURE_CUBE_MAP,E);let qt;if(E.isDepthTexture){if(At=x(E.format===Bi,E.type),ee)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,K.width,K.height,0,lt,gt,null)}else if(Mt){Rt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,At,K.width,K.height);for(let Ct=0;Ct<6;Ct++){qt=U[Ct].mipmaps;for(let pe=0;pe<qt.length;pe++){let nn=qt[pe];E.format!==ti?lt!==null?Rt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,nn.width,nn.height,lt,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,At,nn.width,nn.height,0,nn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,nn.width,nn.height,lt,gt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,At,nn.width,nn.height,0,lt,gt,nn.data)}}}else{if(qt=E.mipmaps,Rt&&ee){qt.length>0&&he++;let Ct=re(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(zt){Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,lt,gt,U[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,U[Ct].width,U[Ct].height,0,lt,gt,U[Ct].data);for(let pe=0;pe<qt.length;pe++){let ui=qt[pe].image[Ct].image;Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,ui.width,ui.height,lt,gt,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,At,ui.width,ui.height,0,lt,gt,ui.data)}}else{Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,lt,gt,U[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,lt,gt,U[Ct]);for(let pe=0;pe<qt.length;pe++){let nn=qt[pe];Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,lt,gt,nn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,At,lt,gt,nn.image[Ct])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),yt.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Et(C,E,G,ot,it,yt){let bt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=w(G.internalFormat,bt,tt,G.normalized,G.colorSpace),Mt=n.get(E),zt=n.get(G);if(zt.__renderTarget=E,!Mt.__hasExternalTextures){let U=Math.max(1,E.width>>yt),K=Math.max(1,E.height>>yt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,et,U,K,E.depth,0,bt,tt,null):e.texImage2D(it,yt,et,U,K,0,bt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,zt.__webglTexture,0,Fe(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,zt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let ot=E.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,yt=x(E.stencilBuffer,it),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),yt,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{let ot=E.textures;for(let it=0;it<ot.length;it++){let yt=ot[it],bt=r.convert(yt.format,yt.colorSpace),tt=r.convert(yt.type),et=w(yt.internalFormat,bt,tt,yt.normalized,yt.colorSpace);vt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),et,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(C,E,G){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let yt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),ot?xt(E.depthTexture,0):ut(E.depthTexture,0);let bt=it.__webglTexture,tt=Fe(E),et=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Mt=E.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else if(E.depthTexture.format===Bi)vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(C){let E=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ot}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Zt(E.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Zt(E.__webglFramebuffer[0],C,0):Zt(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),le(E.__webglDepthbuffer[ot],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),le(E.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,E,G){let ot=n.get(C);E!==void 0&&Et(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ge(C)}function Re(C){let E=C.texture,G=n.get(C),ot=n.get(E);C.addEventListener("dispose",O),P(C);let it=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),yt){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let tt=0,et=it.length;tt<et;tt++){let Mt=n.get(it[tt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let Mt=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),U=w(et.internalFormat,Mt,zt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),K=Fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),le(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Et(G.__webglFramebuffer[tt][et],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Et(G.__webglFramebuffer[tt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,et=it.length;tt<et;tt++){let Mt=it[tt],zt=n.get(Mt),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,zt.__webglTexture),oe(U,Mt),Et(G.__webglFramebuffer,C,Mt,i.COLOR_ATTACHMENT0+tt,U,0),M(Mt)&&v(U)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),oe(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Et(G.__webglFramebuffer[et],C,E,i.COLOR_ATTACHMENT0,tt,et);else Et(G.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,tt,0);M(E)?v(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ge(C)}function z(C){let E=C.textures;for(let G=0,ot=E.length;G<ot;G++){let it=E[G];if(M(it)&&it.mipmapsAutoUpdate===!0){let yt=A(C),bt=n.get(it).__webglTexture;e.bindTexture(yt,bt),v(yt),e.unbindTexture()}}}let en=[];function xe(C){if(C.samples>0){if(vt(C)===!1){let E=C.textures,G=C.width,ot=C.height,it=i.COLOR_BUFFER_BIT,yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),tt=E.length>1;if(tt)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let zt=n.get(E[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,it,i.NEAREST),l===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&en.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let zt=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Fe(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function jt(C,E){let G=C.colorSpace,ot=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Da&&G!==ts&&(ve.getTransfer(G)===Ce?(ot!==ti||it!==Gn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),E}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=J,this.getTextureUnits=ht,this.setTextureUnits=pt,this.setTexture2D=ut,this.setTexture2DArray=It,this.setTexture3D=Ot,this.setTextureCube=xt,this.rebindTextures=Me,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=vt,this.dispose=D}function DM(i,t){function e(n,s=ts){let r,a=ve.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Tu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===ti)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===vo||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===yo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:NM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new sf,g={},y=e.getContextAttributes(),M=null,v=null,A=[],w=[],x=new rt,b=null,P=null,R=new Dn;R.viewport=new De;let L=new Dn;L.viewport=new De;let O=[R,L],F=new $l,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=A[$];return ut===void 0&&(ut=new Or,A[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=A[$];return ut===void 0&&(ut=new Or,A[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=A[$];return ut===void 0&&(ut=new Or,A[$]=ut),ut.getHandSpace()};function H($){let ut=w.indexOf($.inputSource);if(ut===-1)return;let It=A[ut];It!==void 0&&(It.update($.inputSource,$.frame,c||a),It.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<A.length;$++){let ut=w[$];ut!==null&&(w[$]=null,A[$].disconnect(ut))}I=null,D=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),f=null,u=null,d=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ot=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?Bi:Li,Ot=y.stencil?sr:yi);let Yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Qe(u.textureWidth,u.textureHeight,{format:ti,type:Gn,depthTexture:new Ji(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qe(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let ut=0;ut<$.removed.length;ut++){let It=$.removed[ut],Ot=w.indexOf(It);Ot>=0&&(w[Ot]=null,A[Ot].disconnect(It))}for(let ut=0;ut<$.added.length;ut++){let It=$.added[ut],Ot=w.indexOf(It);if(Ot===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=w.length){w.push(It),Ot=Yt;break}else if(w[Yt]===null){w[Yt]=It,Ot=Yt;break}if(Ot===-1)break}let xt=A[Ot];xt&&xt.connect(It)}}function X($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,It=$.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(It=m.depthFar)),F.near=L.near=R.near=ut,F.far=L.far=R.far=It,(I!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,D=F.far),F.layers.mask=$.layers.mask|6,R.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Ot=$.parent,xt=F.cameras;X(F,Ot);for(let Yt=0;Yt<xt.length;Yt++)X(xt[Yt],Ot);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),J($,F,Ot)};function J($,ut,It){It===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return g[$]};let ht=null;function pt($,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ot=!1;It.length!==F.cameras.length&&(F.cameras.length=0,Ot=!0);for(let Ut=0;Ut<It.length;Ut++){let oe=It[Ut],de=null;if(f!==null)de=f.getViewport(oe);else{let _t=d.getViewSubImage(u,oe);de=_t.viewport,Ut===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let nt=O[Ut];nt===void 0&&(nt=new Dn,nt.layers.enable(Ut),nt.viewport=new De,O[Ut]=nt),nt.matrix.fromArray(oe.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(oe.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(de.x,de.y,de.width,de.height),Ut===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ot===!0&&F.cameras.push(nt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ut=d.getDepthInformation(It[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<It.length;Ut++){let oe=It[Ut].camera;if(oe){let de=g[oe];de||(de=new Va,g[oe]=de);let nt=d.getCameraImage(oe);de.sourceTexture=nt}}}}for(let It=0;It<A.length;It++){let Ot=w[It],xt=A[It];Ot!==null&&xt!==void 0&&xt.update(Ot,ut,c||a)}ht&&ht($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Nt=new im;Nt.setAnimationLoop(pt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},FM=new Ee,dm=new ae;dm.set(-1,0,0,0,1,0,0,0,1);function OM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ku(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function BM(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=i.createBuffer(),v=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let b=v[w];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],w,P,A);else h(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,A){if(u(y,M,v,A)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let R=x[P],L=_(R,!0);d(R,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function u(y,M,v,A){let w=y.value,x=M+"_"+v;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let b=A[x],P=!1;for(let R=0;R<w.length;R++)f(w[R],b,R)===!0&&(P=!0);return P}return f(w,A,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let A=M[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,A=16;for(let x=0,b=M.length;x<b;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,L=P.length;R<L;R++){let O=P[R],F=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(M[x])||Array.isArray(O.value),D=v;for(let k=0,Y=F.length;k<Y;k++){let X=F[k],J=_(X,I),ht=v%A,pt=ht%J.boundary,Nt=ht+pt;v+=pt,Nt!==0&&A-Nt<J.storage&&(v+=A-Nt),k===0&&(D=v),v+=J.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let w=v%A;return w>0&&(v+=A-w),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var kM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function zM(){return ki===null&&(ki=new Ys(kM,16,16,bs,tn),ki.name="DFG_LUT",ki.minFilter=gn,ki.magFilter=gn,ki.wrapS=Ii,ki.wrapT=Ii,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var zc=class{constructor(t={}){let{canvas:e=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([rc,sc,ic]),g=new Set([Gn,yi,$r,sr,tc,ec]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,F=null,I=null,D=null;this._outputColorSpace=mn;let H=0,k=0,Y=null,X=-1,J=null,ht=new De,pt=new De,Nt=null,$=new Tt(0),ut=0,It=e.width,Ot=e.height,xt=1,Yt=null,Ae=null,Ut=new De(0,0,It,Ot),oe=new De(0,0,It,Ot),de=!1,nt=new ds,_t=new Rl,mt=!1,Bt=!1,Et=new Ee,le=new N,Zt=new De,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Re(){return Y===null?xt:1}let z=n;function en(T,B){return e.getContext(T,B)}let xe,Fe,vt,$e,jt,re,C,E,G,ot,it,yt,bt,tt,et,Mt,zt,U,K,lt,gt,At,Rt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let B="webgl2";if(z=en(B,T),z===null)throw en(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(T){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Qt("WebGLRenderer: "+T.message),T}function ee(){xe=new Kv(z),xe.init(),gt=new DM(z,xe),Fe=new zv(z,xe,t,gt),vt=new IM(z,xe),Fe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),I=z.createFramebuffer(),D=z.createFramebuffer(),$e=new ty(z),jt=new xM,re=new LM(z,xe,vt,jt,Fe,gt,$e),C=new Jv(R),E=new Qg(z),At=new Bv(z,E),G=new jv(z,E,$e,At),ot=new ny(z,G,E,At,$e),U=new ey(z,Fe,re),et=new Hv(jt),it=new gM(R,C,xe,Fe,At,et),yt=new OM(R,jt),bt=new vM,tt=new EM(xe),zt=new Ov(R,C,vt,ot,p,l),Mt=new PM(R,ot,Fe),Rt=new BM(z,$e,Fe,vt),K=new kv(z,xe,$e),lt=new Qv(z,xe,$e),$e.programs=it.programs,R.capabilities=Fe,R.extensions=xe,R.properties=jt,R.renderLists=bt,R.shadowMap=Mt,R.state=vt,R.info=$e}_!==Gn&&(P=new sy(_,e.width,e.height,o,s,r));let ct=new rf(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(It,Ot,!1))},this.getSize=function(T){return T.set(It,Ot)},this.setSize=function(T,B,Z=!0){if(ct.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Ot=B,e.width=Math.floor(T*xt),e.height=Math.floor(B*xt),Z===!0&&(e.style.width=T+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(It*xt,Ot*xt).floor()},this.setDrawingBufferSize=function(T,B,Z){It=T,Ot=B,xt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(B*Z),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===Gn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ht)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,B,Z,W){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,B,Z,W),vt.viewport(ht.copy(Ut).multiplyScalar(Re()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,B,Z,W){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,B,Z,W),vt.scissor(pt.copy(oe).multiplyScalar(Re()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){vt.setScissorTest(de=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Z=!0){let W=0;if(T){let q=!1;if(Y!==null){let St=Y.texture.format;q=m.has(St)}if(q){let St=Y.texture.type,Ht=g.has(St),wt=zt.getClearColor(),Dt=zt.getClearAlpha(),Jt=wt.r,ne=wt.g,be=wt.b;Ht?(y[0]=Jt,y[1]=ne,y[2]=be,y[3]=Dt,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=Jt,M[1]=ne,M[2]=be,M[3]=Dt,z.clearBufferiv(z.COLOR,0,M))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P!==null&&P.dispose(),zt.dispose(),bt.dispose(),tt.dispose(),re.dispose(),jt.dispose(),C.dispose(),ot.dispose(),G.dispose(),At.dispose(),Rt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",$f),ct.removeEventListener("sessionend",Jf),Us.stop()};function he(T){T.preventDefault(),Uu("WebGLRenderer: Context Lost."),L=!0}function qt(){Uu("WebGLRenderer: Context Restored."),L=!1;let T=$e.autoReset,B=Mt.enabled,Z=Mt.autoUpdate,W=Mt.needsUpdate,q=Mt.type;ee(),$e.autoReset=T,Mt.enabled=B,Mt.autoUpdate=Z,Mt.needsUpdate=W,Mt.type=q}function Ct(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let B=T.target;B.removeEventListener("dispose",pe),nn(B)}function nn(T){ui(T),jt.remove(T)}function ui(T){let B=jt.get(T).programs;B!==void 0&&(B.forEach(function(Z){it.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Z,W,q,St){B===null&&(B=ge);let Ht=q.isMesh&&q.matrixWorld.determinantAffine()<0,wt=v0(T,B,Z,W,q);vt.setMaterial(W,Ht);let Dt=Z.index,Jt=1;if(W.wireframe===!0){if(Dt=G.getWireframeAttribute(Z),Dt===void 0)return;Jt=2}let ne=Z.drawRange,be=Z.attributes.position,Wt=ne.start*Jt,_e=(ne.start+ne.count)*Jt;St!==null&&(Wt=Math.max(Wt,St.start*Jt),_e=Math.min(_e,(St.start+St.count)*Jt)),Dt!==null?(Wt=Math.max(Wt,0),_e=Math.min(_e,Dt.count)):be!=null&&(Wt=Math.max(Wt,0),_e=Math.min(_e,be.count));let Je=_e-Wt;if(Je<0||Je===1/0)return;At.setup(q,W,wt,Z,Dt);let Be,Oe=K;if(Dt!==null&&(Be=E.get(Dt),Oe=lt,Oe.setIndex(Be)),q.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Re()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(q.isLine){let wn=W.linewidth;wn===void 0&&(wn=1),vt.setLineWidth(wn*Re()),q.isLineSegments?Oe.setMode(z.LINES):q.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else q.isPoints?Oe.setMode(z.POINTS):q.isSprite&&Oe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let wn=q._multiDrawStarts,Vt=q._multiDrawCounts,Ln=q._multiDrawCount,Pe=Dt?E.get(Dt).bytesPerElement:1,Fs=jt.get(W).currentProgram.getUniforms();for(let En=0;En<Ln;En++)Fs.setValue(z,"_gl_DrawID",En),Oe.render(wn[En]/Pe,Vt[En])}else if(q.isInstancedMesh)Oe.renderInstances(Wt,Je,q.count);else if(Z.isInstancedBufferGeometry){let wn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Vt=Math.min(Z.instanceCount,wn);Oe.renderInstances(Wt,Je,Vt)}else Oe.render(Wt,Je)};function Zf(T,B,Z,W){O!==null&&T.isNodeMaterial&&O.setObject(W,T),mt===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,ya(T,B,W),T.side=Fi,T.needsUpdate=!0,ya(T,B,W),T.side=rn):ya(T,B,W)}this.compile=function(T,B,Z=null){Z===null&&(Z=T),O!==null&&O.renderStart(T,B,Z),w=tt.get(Z),w.init(B),b.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Bt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,Bt),mt===!0&&et.setGlobalState(this.clippingPlanes,B),O!==null&&Mt.render(w.state.shadowsArray,Z,B);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ht=0;Ht<St.length;Ht++){let wt=St[Ht];Zf(wt,Z,B,q),W.add(wt)}else Zf(St,Z,B,q),W.add(St)}),w=b.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(T,B,Z=null){let W=this.compile(T,B,Z);return new Promise(q=>{function St(){if(W.forEach(function(Ht){let Dt=jt.get(Ht).currentProgram;(Dt===void 0||Dt.isReady())&&W.delete(Ht)}),W.size===0){q(T);return}setTimeout(St,10)}xe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Dh=null;function x0(T){Dh&&Dh(T)}function $f(){Us.stop()}function Jf(){Us.start()}let Us=new im;Us.setAnimationLoop(x0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(T){Dh=T,ct.setAnimationLoop(T),T===null?Us.stop():Us.start()},ct.addEventListener("sessionstart",$f),ct.addEventListener("sessionend",Jf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,B);let Z=ct.enabled===!0&&ct.isPresenting===!0,W=P!==null&&(Y===null||Z)&&P.begin(R,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,Y),w=tt.get(T,b.length),w.init(B),w.state.textureUnits=re.getTextureUnits(),b.push(w),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_t.setFromArrayCamera(B):nt.setFromProjectionMatrix(Et,ri,B.reversedDepth),Bt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,Bt),A=bt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ht=R.xr.getDepthSensingMesh();Ht!==null&&Nh(Ht,B,-1/0,R.sortObjects)}Nh(T,B,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Yt,Ae),Me=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Me&&zt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&et.beginShadows();let q=w.state.shadowsArray;if(Mt.render(q,T,B),mt===!0&&et.endShadows(),(W&&P.hasRenderPass())===!1){let Ht=A.opaque,wt=A.transmissive;if(w.setupLights(),B.isArrayCamera){let Dt=B.cameras;if(wt.length>0)for(let Jt=0,ne=Dt.length;Jt<ne;Jt++){let be=Dt[Jt];jf(Ht,wt,T,be)}Me&&zt.render(T);for(let Jt=0,ne=Dt.length;Jt<ne;Jt++){let be=Dt[Jt];Kf(A,T,be,be.viewport)}}else wt.length>0&&jf(Ht,wt,T,B),Me&&zt.render(T),Kf(A,T,B)}Y!==null&&k===0&&(re.updateMultisampleRenderTarget(Y),re.updateRenderTargetMipmap(Y)),W&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),At.resetDefaultState(),X=-1,J=null,b.pop(),b.length>0?(w=b[b.length-1],re.setTextureUnits(w.state.textureUnits),mt===!0&&et.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Nh(T,B,Z,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ht=B.isArrayCamera?_t:nt;if(!T.frustumCulled||T.intersectsFrustum(Ht)){W&&Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let wt=ot.update(T),Dt=T.material;Dt.visible&&A.push(T,wt,Dt,Z,Zt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=B.isArrayCamera?_t:nt;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let wt=ot.update(T),Dt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Zt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Zt.copy(wt.boundingSphere.center)),Zt.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(Dt)){let Jt=wt.groups;for(let ne=0,be=Jt.length;ne<be;ne++){let Wt=Jt[ne],_e=Dt[Wt.materialIndex];_e&&_e.visible&&A.push(T,wt,_e,Z,Zt.z,Wt,B)}}else Dt.visible&&A.push(T,wt,Dt,Z,Zt.z,null,B)}}}let St=T.children;for(let Ht=0,wt=St.length;Ht<wt;Ht++)Nh(St[Ht],B,Z,W)}function Kf(T,B,Z,W){let{opaque:q,transmissive:St,transparent:Ht}=T;w.setupLightsView(Z),mt===!0&&et.setGlobalState(R.clippingPlanes,Z),W&&vt.viewport(ht.copy(W)),q.length>0&&Fo(q,B,Z),St.length>0&&Fo(St,B,Z),Ht.length>0&&Fo(Ht,B,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function jf(T,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Wt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Qe(1,1,{generateMipmaps:!0,type:Wt?tn:Gn,minFilter:vi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let St=w.state.transmissionRenderTarget[W.id],Ht=W.viewport||ht;St.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);let wt=R.getRenderTarget(),Dt=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor($),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),Me&&zt.render(Z);let ne=R.toneMapping;R.toneMapping=Oi;let be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),mt===!0&&et.setGlobalState(R.clippingPlanes,W),Fo(T,Z,W),re.updateMultisampleRenderTarget(St),re.updateRenderTargetMipmap(St),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let _e=0,Je=B.length;_e<Je;_e++){let Be=B[_e],{object:Oe,geometry:wn,material:Vt,group:Ln}=Be;if(Vt.side===rn&&Oe.layers.test(W.layers)){let Pe=Vt.side;Vt.side=_n,Vt.needsUpdate=!0,Qf(Oe,Z,W,wn,Vt,Ln),Vt.side=Pe,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(re.updateMultisampleRenderTarget(St),re.updateRenderTargetMipmap(St))}R.setRenderTarget(wt,Dt,Jt),R.setClearColor($,ut),be!==void 0&&(W.viewport=be),R.toneMapping=ne}function Fo(T,B,Z){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Ht=T[q],{object:wt,geometry:Dt,group:Jt}=Ht,ne=Ht.material;ne.allowOverride===!0&&W!==null&&(ne=W),wt.layers.test(Z.layers)&&Qf(wt,B,Z,Dt,ne,Jt)}}function Qf(T,B,Z,W,q,St){O!==null&&q.isNodeMaterial&&O.setObject(T,q),T.onBeforeRender(R,B,Z,W,q,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(R,B,Z,W,T,St),q.transparent===!0&&q.side===rn&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,R.renderBufferDirect(Z,B,W,q,T,St),q.side=Fi,q.needsUpdate=!0,R.renderBufferDirect(Z,B,W,q,T,St),q.side=rn):R.renderBufferDirect(Z,B,W,q,T,St),T.onAfterRender(R,B,Z,W,q,St)}function td(T){let B=0;for(let Z of T)Z.texture!==null&&B++;return B}function ya(T,B,Z){B.isScene!==!0&&(B=ge);let W=jt.get(T),q=w.state.lights,St=w.state.shadowsArray,Ht=q.state.version,wt=it.getParameters(T,q.state,St,B,Z,w.state.lightProbeGridArray),Dt=it.getProgramCacheKey(wt),Jt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=C.get(T.envMap||W.environment,ne),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",pe),Jt=new Map,W.programs=Jt,W.programVariants=new Map);let be=Jt.get(Dt);if(be!==void 0){if(W.currentProgram===be&&W.lightsStateVersion===Ht)return nd(T,wt),be}else wt.uniforms=it.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Z,wt),T.onBeforeCompile(wt,R),be=it.acquireProgram(wt,Dt),Jt.set(Dt,be),W.uniforms=wt.uniforms;let Wt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=et.uniform),nd(T,wt),W.needsLights=M0(T),W.lightsStateVersion=Ht,W.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.sunLights.value=q.state.sun,Wt.sunLightShadows.value=q.state.sunShadow,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.sunShadowMatrix.value=q.state.sunShadowMatrix,Wt.sunShadowCascade.value=q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=td(w.state.lightProbeGridArray),W.currentProgram=be,W.uniformsList=null,be}function _0(T,B,Z,W,q){let St=jt.get(T),Ht=St.currentProgram.id+","+W+","+q,wt=St.programVariants.get(Ht);return wt===void 0?(wt=ya(T,B,Z),St.programVariants.set(Ht,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=q),wt}function ed(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function nd(T,B){let Z=jt.get(T);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function v0(T,B,Z,W,q){B.isScene!==!0&&(B=ge),re.resetTextureUnits();let St=B.fog,Ht=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,wt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ve.workingColorSpace,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Jt=C.get(W.envMap||Ht,Dt),ne=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,be=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Wt=!!Z.morphAttributes.position,_e=!!Z.morphAttributes.normal,Je=!!Z.morphAttributes.color,Be=Oi;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wn=Oe!==void 0?Oe.length:0,Vt=jt.get(W),Ln=w.state.lights;if(mt===!0&&(Bt===!0||T!==J)){let ze=T===J&&W.id===X;et.setState(W,T,ze)}let Pe=!1,Fs=!1;W.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Ln.state.version||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Jt||W.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==et.numPlanes||Vt.numIntersection!==et.numIntersection)||Vt.vertexAlphas!==ne||Vt.vertexTangents!==be||Vt.morphTargets!==Wt||Vt.morphNormals!==_e||Vt.morphColors!==Je||Vt.morphTargetsCount!==wn||Vt.numLightProbeGrids!==td(w.state.lightProbeGridArray)?Pe=!0:(Vt.outputColorSpace!==wt||Vt.toneMapping!==Be)&&(Fs=!0):(Pe=!0,Vt.__version=W.version);let En=Vt.currentProgram;(Pe===!0||Fs===!0)&&(En=Fs===!0?_0(W,B,q,wt,Be):ya(W,B,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,En,Vt));let Oo=!1,ls=!1,Os=!1,Te=En.getUniforms(),un=Vt.uniforms;if(vt.useProgram(En.program)&&(Oo=!0,ls=!0,Os=!0),W.id!==X&&(X=W.id,ls=!0),Oo||J!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",T.projectionMatrix),Te.setValue(z,"viewMatrix",T.matrixWorldInverse);let an=Te.map.cameraPosition;an!==void 0&&an.setValue(z,le.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Te.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,ls=!0,Os=!0)}if(Vt.needsLights&&(Ln.state.sunShadowMap.length>0&&Te.setValue(z,"sunShadowMap",Ln.state.sunShadowMap,re),Ln.state.directionalShadowMap.length>0&&Te.setValue(z,"directionalShadowMap",Ln.state.directionalShadowMap,re),Ln.state.spotShadowMap.length>0&&Te.setValue(z,"spotShadowMap",Ln.state.spotShadowMap,re),Ln.state.pointShadowMap.length>0&&Te.setValue(z,"pointShadowMap",Ln.state.pointShadowMap,re)),q.isSkinnedMesh){Te.setOptional(z,q,"bindMatrix"),Te.setOptional(z,q,"bindMatrixInverse");let ze=q.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Te.setValue(z,"boneTexture",ze.boneTexture,re))}q.isBatchedMesh&&(Te.setOptional(z,q,"batchingTexture"),Te.setValue(z,"batchingTexture",q._matricesTexture,re),Te.setOptional(z,q,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",q._indirectTexture,re),Te.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",q._colorsTexture,re));let fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&U.update(q,Z,En),(ls||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Te.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=zM()),ls){if(Te.setValue(z,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&y0(un,Os),St&&W.fog===!0&&yt.refreshFogUniforms(un,St),yt.refreshMaterialUniforms(un,W,xt,Ot,w.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let ze=v,an=0;for(let Ri of w.state.lightProbeGridArray)Ri.texture!==null&&(ze.textures[an]=Ri.texture,ze.min[an]=Ri.boundingBox.min,ze.max[an]=Ri.boundingBox.max,ze.resolution[an]=Ri.resolution,ze.intensity[an]=Ri.intensity,an++);for(let Ri in ze)ze[Ri].length=an;un.probesSH.value=ze.textures,un.probesMin.value=ze.min,un.probesMax.value=ze.max,un.probesResolution.value=ze.resolution,un.probesIntensity.value=ze.intensity}Jr.upload(z,ed(Vt),un,re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Jr.upload(z,ed(Vt),un,re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Te.setValue(z,"center",q.center),Te.setValue(z,"modelViewMatrix",q.modelViewMatrix),Te.setValue(z,"normalMatrix",q.normalMatrix),Te.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ze=W.uniformsGroups;for(let an=0,Ri=ze.length;an<Ri;an++){let sd=ze[an];Rt.update(sd,En),Rt.bind(sd,En)}}return En}function y0(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function M0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,B,Z){let W=jt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),jt.get(T.texture).__webglTexture=B,jt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Z=jt.get(T);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Z=0){Y=T,H=B,k=Z;let W=null,q=!1,St=!1;if(T){let wt=jt.get(T);if(wt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),ht.copy(T.viewport),pt.copy(T.scissor),Nt=T.scissorTest,vt.viewport(ht),vt.scissor(pt),vt.setScissorTest(Nt),X=-1;return}else if(wt.__webglFramebuffer===void 0)re.setupRenderTarget(T);else if(wt.__hasExternalTextures)re.rebindTextures(T,jt.get(T.texture).__webglTexture,jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(wt.__boundDepthTexture!==ne){if(ne!==null&&jt.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(St=!0);let Jt=jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?W=Jt[B][Z]:W=Jt[B],q=!0):T.samples>0&&re.useMultisampledRTT(T)===!1?W=jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[Z]:W=Jt,ht.copy(T.viewport),pt.copy(T.scissor),Nt=T.scissorTest}else ht.copy(Ut).multiplyScalar(xt).round(),pt.copy(oe).multiplyScalar(xt).round(),Nt=de;if(Z!==0&&(W=F),vt.bindFramebuffer(z.FRAMEBUFFER,W)&&vt.drawBuffers(T,W),vt.viewport(ht),vt.scissor(pt),vt.setScissorTest(Nt),q){let wt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,Z)}else if(St){let wt=B;for(let Dt=0;Dt<T.textures.length;Dt++){let Jt=jt.get(T.textures[Dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Dt,Jt.__webglTexture,Z,wt)}}else if(T!==null&&Z!==0){let wt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,Z)}X=-1};function id(T){let B=jt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Fe.textureFormatReadable(T.format),B.__typeReadable=Fe.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Z,W,q,St,Ht,wt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Jt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);try{let ne=T.textures[wt],be=ne.format,Wt=ne.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let _e=id(ne);if(_e.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&Z>=0&&Z<=T.height-q&&z.readPixels(B,Z,W,q,gt.convert(be),gt.convert(Wt),St)}finally{vt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Z,W,q,St,Ht,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(B>=0&&B<=T.width-W&&Z>=0&&Z<=T.height-q){let Jt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let ne=T.textures[wt],be=ne.format,Wt=ne.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let _e=id(ne);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),z.readPixels(B,Z,W,q,gt.convert(be),gt.convert(Wt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt);let Be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ep(z,Be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Je),z.deleteSync(Be),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(T.image.width*W),St=Math.floor(T.image.height*W),Ht=B!==null?B.x:0,wt=B!==null?B.y:0;re.setTexture2D(T,0),vt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Ht,wt,q,St),vt.unbindTexture()},this.copyTextureToTexture=function(T,B,Z=null,W=null,q=0,St=0){let Ht,wt,Dt,Jt,ne,be,Wt,_e,Je,Be=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Z!==null)Ht=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,ne=Z.min.y,be=Z.isBox3?Z.min.z:0;else{let Te=Math.pow(2,-q);Ht=Math.floor(T.width*Te),wt=Math.floor(T.height*Te),T.isDataArrayTexture?Dt=Be.depth:T.isData3DTexture?Dt=Math.floor(Be.depth*Te):Dt=1,Jt=0,ne=0,be=0}W!==null?(Wt=W.x,_e=W.y,Je=W.z):(Wt=0,_e=0,Je=0);let Oe=gt.convert(B.format),wn=gt.convert(B.type),Vt;B.isData3DTexture?(re.setTexture3D(B,0),Vt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),Vt=z.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),Vt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Ln=vt.getParameter(z.UNPACK_ROW_LENGTH),Pe=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),Fs=vt.getParameter(z.UNPACK_SKIP_PIXELS),En=vt.getParameter(z.UNPACK_SKIP_ROWS),Oo=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(z.UNPACK_SKIP_ROWS,ne),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,be);let ls=T.isDataArrayTexture||T.isData3DTexture,Os=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Te=jt.get(T),un=jt.get(B),fi=jt.get(Te.__renderTarget),ze=jt.get(un.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,fi.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let an=0;an<Dt;an++)ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,q,be+an),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(B).__webglTexture,St,Je+an)),z.blitFramebuffer(Jt,ne,Jt+Ht,ne+wt,Wt,_e,Wt+Ht,_e+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||jt.has(T)){let Te=jt.get(T),un=jt.get(B);vt.bindFramebuffer(z.READ_FRAMEBUFFER,I),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let fi=0;fi<Dt;fi++)ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,q,be+fi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,q),Os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,St,Je+fi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,St),q!==0?z.blitFramebuffer(Jt,ne,Jt+Ht,ne+wt,Wt,_e,Wt+Ht,_e+wt,z.COLOR_BUFFER_BIT,z.NEAREST):Os?z.copyTexSubImage3D(Vt,St,Wt,_e,Je+fi,Jt,ne,Ht,wt):z.copyTexSubImage2D(Vt,St,Wt,_e,Jt,ne,Ht,wt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Os?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Vt,St,Wt,_e,Je,Ht,wt,Dt,Oe,wn,Be.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,St,Wt,_e,Je,Be.width,Be.height,Dt,Oe,Be.data):z.texSubImage3D(Vt,St,Wt,_e,Je,Ht,wt,Dt,Oe,wn,Be):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,Wt,_e,Ht,wt,Oe,wn,Be.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,Wt,_e,Be.width,Be.height,Oe,Be.data):z.texSubImage2D(z.TEXTURE_2D,St,Wt,_e,Ht,wt,Oe,wn,Be);vt.pixelStorei(z.UNPACK_ROW_LENGTH,Ln),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Fs),vt.pixelStorei(z.UNPACK_SKIP_ROWS,En),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Oo),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),vt.unbindTexture()},this.initRenderTarget=function(T){jt.get(T).__webglFramebuffer===void 0&&re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){H=0,k=0,Y=null,vt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},HM=new tr(-1,1,1,-1,0,1),af=class extends Le{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},VM=new af,Ss=class{constructor(t){this._mesh=new se(VM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,HM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gc=class extends ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var To=class extends ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wc=class extends ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gc(ta),this.copyPass.material.blending=ji,this.timer=new so}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}To!==void 0&&(a instanceof To?n=!0:a instanceof Wc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qc=class extends ni{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Tt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ea=class i extends ni{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,a,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Qe(r,a,{type:tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Qe(r,a,{type:tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=pm;this.highPassUniforms=es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=es.clone(ta.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:_i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new on,this._fsQuad=new Ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ea.BlurDirectionX=new rt(1,0);ea.BlurDirectionY=new rt(0,1);var Ao={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yc=class extends ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=es.clone(Ao.uniforms),this.material=new Xr({name:Ao.name,uniforms:this.uniforms,vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader}),this._fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ao?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===co&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var We=512,Zc={value:0};function na(i,t,e){let n=i*374761393+t*668265263+e*1274126177|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function GM(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r;a=a*a*a*(a*(a*6-15)+10),o=o*o*o*(o*(o*6-15)+10);let l=s%e,c=(s+1)%e,h=r%e,d=(r+1)%e,u=na(l,h,n),f=na(c,h,n),p=na(l,d,n),_=na(c,d,n);return u+(f-u)*a+(p-u)*o+(u-f-p+_)*a*o}var Mi;function $c(){if(Mi)return Mi;let i=new Float32Array(We*We),t=new Float32Array(We*We),e=9;for(let r=0;r<We;r++)for(let a=0;a<We;a++){let o=0,l=.5,c=5;for(let m=0;m<6;m++)o+=l*GM(a/We*c,r/We*c,c,m),l*=.52,c*=2;i[r*We+a]=o;let h=a/We*e+(o-.5)*.9,d=r/We*e+(o-.5)*.9,u=Math.floor(h),f=Math.floor(d),p=9,_=9;for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++){let y=u+g,M=f+m,v=(y+e*2)%e,A=(M+e*2)%e,w=Math.hypot(y+na(v,A,31)-h,M+na(v,A,47)-d);w<p?(_=p,p=w):w<_&&(_=w)}t[r*We+a]=Math.min(1,(_-p)*3.2)}let n=new Uint8Array(We*We*4),s=(r,a)=>i[(a+We)%We*We+(r+We)%We];for(let r=0;r<We;r++)for(let a=0;a<We;a++){let o=r*We+a,l=(s(a+1,r)-s(a-1,r))*7,c=(s(a,r+1)-s(a,r-1))*7;n[o*4]=ei.clamp(l*127+128,0,255),n[o*4+1]=ei.clamp(c*127+128,0,255),n[o*4+2]=ei.clamp(i[o]*255,0,255),n[o*4+3]=t[o]*255}return Mi=new Ys(n,We,We,ti),Mi.wrapS=Mi.wrapT=Ir,Mi.magFilter=gn,Mi.minFilter=vi,Mi.generateMipmaps=!0,Mi.anisotropy=4,Mi.needsUpdate=!0,Mi}var ws=i=>new Tt(i),mm={a:"#888",b:"#ccc",crack:"#000",rim:"#000",scale:.45,bump:.5,crackDark:.5,r0:.5,r1:.9,metal:0,coat:.01,rainbow:0,star:0,env:1};function fn(i={},t={}){let e={...mm,...i},n=new Un({metalness:e.metal,clearcoat:e.coat,clearcoatRoughness:.12,vertexColors:!!t.vertexColors,envMapIntensity:e.env,side:t.side??Fi}),s={uN:{value:$c()},uT:Zc,uA:{value:ws(e.a)},uB:{value:ws(e.b)},uC:{value:ws(e.crack)},uRim:{value:ws(e.rim)},uScale:{value:e.scale},uBump:{value:e.bump},uCD:{value:e.crackDark},uR:{value:new rt(e.r0,e.r1)},uRainbow:{value:e.rainbow},uStar:{value:e.star},uFlash:{value:new Tt(0,0,0)},uWob:{value:t.wobble??0},uBend:{value:new N},uL1:{value:new De},uL2:{value:new rt},uHard:{value:0},uPanel:{value:0},uBelly:{value:0}};return n.userData.u=s,n.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},n.customProgramCacheKey=()=>"skin"+(t.sphereRest?1:0),n}function ia(i,t,e,n){let s={...mm,...t},r=i.userData.u,a=ei.lerp;if(n&&n.chick&&(s.a="#f0a818",s.b="#ffe05a",s.crack="#000",s.rim="#3a2600",s.bump=.15,s.metal=0,s.r0=.7,s.r1=.9,s.coat=0,s.rainbow=0,s.star=0,s.env=.8,s.crackDark=0,s.rim=new Tt("#3a2600").lerp(new Tt("#a06bff"),Math.min(1,n.aura*6)),s.coat=Math.min(.9,n.shine*5),s.r0*=1-Math.min(.7,n.shine*4),s.r1*=1-Math.min(.6,n.shine*4),n={hard:Math.min(.6,n.hard*4),shine:0,aura:0}),n){if(s.r0*=1-.75*n.shine,s.r1*=1-.7*n.shine,s.coat=Math.max(s.coat,n.shine),s.env*=1+.3*n.shine,s.bump*=1-.5*n.shine,n.mecha){let o=new Tt("#8fa0b3");s.a=new Tt(s.a).lerp(o,.45).multiplyScalar(.7),s.b=new Tt(s.b).lerp(o,.45),s.metal=1,s.r0=.2,s.r1=.4,s.bump=.08,s.crackDark=0}s.rim=new Tt(s.rim).lerp(new Tt("#a06bff"),n.aura*.75),r.uHard.value=a(r.uHard.value,n.mecha?0:n.hard,e),r.uPanel.value=a(r.uPanel.value,n.mecha?1:0,e),r.uBelly.value=a(r.uBelly.value,n.dragon&&i.userData.body?1:0,e)}r.uA.value.lerp(ws(s.a),e),r.uB.value.lerp(ws(s.b),e),r.uC.value.lerp(ws(s.crack).multiplyScalar(s.glow??1),e),r.uRim.value.lerp(ws(s.rim),e),r.uBump.value=a(r.uBump.value,s.bump,e),r.uCD.value=a(r.uCD.value,s.crackDark,e),r.uR.value.x=a(r.uR.value.x,s.r0,e),r.uR.value.y=a(r.uR.value.y,s.r1,e),r.uRainbow.value=a(r.uRainbow.value,s.rainbow,e),r.uStar.value=a(r.uStar.value,s.star,e),i.metalness=a(i.metalness,s.metal,e),i.clearcoat=Math.max(.01,a(i.clearcoat,s.coat,e)),i.envMapIntensity=a(i.envMapIntensity,s.env,e)}var WM=`{ float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
  if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w)); else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
  else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75); else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }`,Jc=11;function gm(i){let t=new eo,e={uN:{value:$c()},uT:Zc,uLen:{value:0},uA:i.uA,uB:i.uB,uL1:i.uL1,uL2:i.uL2,uFlash:i.uFlash};return t.userData.u=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 rest; attribute vec2 limb; uniform float uT,uLen; uniform vec4 uL1; uniform vec2 uL2; varying float vS; varying vec3 vP,vNn; varying float vF;`).replace("#include <begin_vertex>",`vec3 transformed = position; vS = (float(gl_InstanceID)+1.)/${Jc}.; vP = rest; vNn = normalize(rest);
        vF = (limb.x > .5 && limb.x < 1.5) ? 1.-smoothstep(.06,.27,rest.z)*(1.-smoothstep(.945,.985,rest.y)) : 1.; ${WM}
        float l = uLen*vF; transformed += normal*l*vS + vec3(sin(uT*2.+position.y*3.)*.02, -.35, 0.)*l*vS*vS;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uN; uniform vec3 uA,uB,uFlash; varying float vS,vF; varying vec3 vP,vNn;`).replace("#include <color_fragment>",`vec3 bw = pow(abs(vNn), vec3(4.)); bw /= (bw.x+bw.y+bw.z); vec3 q = vP*4.2;
        float h = texture2D(uN,q.zy).b*bw.x + texture2D(uN,q.xz+.3).b*bw.y + texture2D(uN,q.xy+.6).b*bw.z;
        if (vF < .15 || h < mix(.3,.6,vS)) discard; diffuseColor.rgb = mix(uA,uB,smoothstep(.42,.6,h)) * mix(.28,1.25,vS*vS*.6+vS*.4) + .015;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uFlash;`)},t}var vn=[{id:"clay",name:"\u306D\u3093\u3069",a:"#8a4a2c",b:"#b96c42",bump:.45,r0:.55,r1:.85,crackDark:.1,coat:.15},{id:"rock",name:"\u3044\u308F",a:"#4d4a47",b:"#98928a",bump:1.1,r0:.7,r1:.95,crackDark:.75},{id:"iron",name:"\u3066\u3064",a:"#7f8790",b:"#c3cbd2",bump:.28,r0:.18,r1:.42,metal:1,crackDark:.35,env:1.3},{id:"gold",name:"\u304A\u3046\u3054\u3093",a:"#c9820f",b:"#f2b63a",bump:.22,r0:.16,r1:.34,metal:1,crackDark:.2,coat:.2,env:1.25},{id:"crystal",name:"\u30AF\u30EA\u30B9\u30BF\u30EB",a:"#1793c9",b:"#7fe6ff",bump:.3,r0:.03,r1:.12,metal:.25,crackDark:.3,rim:"#39c8ff",crack:"#0b5f8c",coat:1,env:1.9},{id:"magma",name:"\u30DE\u30B0\u30DE",rare:1,a:"#1a1210",b:"#3d2a24",bump:1,r0:.6,r1:.95,crack:"#ff4a08",glow:4.5,crackDark:.6},{id:"aurora",name:"\u30AA\u30FC\u30ED\u30E9",rare:1,a:"#ffffff",b:"#ffffff",bump:.12,r0:.05,r1:.16,metal:.75,crackDark:0,rainbow:1,coat:1,env:1.7},{id:"galaxy",name:"\u30AE\u30E3\u30E9\u30AF\u30B7\u30FC",rare:1,a:"#0a0620",b:"#2c1060",bump:.15,r0:.05,r1:.2,metal:.4,crackDark:0,star:1,rim:"#8a4dff",coat:1,env:1.2}];function Kc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=xm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=xm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function xm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ym=new Float64Array(1),_m=new Int32Array(ym.buffer);function Mm(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),d=0;for(let w of n){let x=w.itemSize;for(let b=0;b<r;b++)for(let P=0;P<x;P++){let R=Math.trunc(w.getComponent(b,P)*l+c)+0;h[b*s+d+P]=R===R?R:.5}d+=x}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),y=0;for(let w=0;w<a;w++){let x=e?e.getX(w):w,b=_[x];if(b===4294967295){let P=x*s,R=-2128831035;for(let O=0;O<s;O++)ym[0]=h[P+O],R^=_m[0]^_m[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let L=R&f;for(;;){let O=p[L];if(O===4294967295){m[y]=x,b=y++,p[L]=x;break}let F=O*s,I=!0;for(let D=0;D<s;D++)if(h[F+D]!==h[P+D]){I=!1;break}if(I){b=_[O];break}L=L+1&f}_[x]=b}g[w]=b}let M=m.subarray(0,y),v=new Map,A=i.clone();for(let w in i.attributes)A.setAttribute(w,vm(i.attributes[w],M,v));for(let w in i.morphAttributes)A.morphAttributes[w]=i.morphAttributes[w].map(x=>vm(x,M,v));return A.setIndex(y>65535?new qs(g.buffer,1):new Xs(g,1)),A}function vm(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var bm=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function Es(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function sa(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=d=>d*d*(3-2*d),o=a(i-n),l=a(t-s),c=a(e-r),h=(d,u,f)=>d+(u-d)*f;return h(h(h(Es(n,s,r),Es(n+1,s,r),o),h(Es(n,s+1,r),Es(n+1,s+1,r),o),l),h(h(Es(n,s,r+1),Es(n+1,s,r+1),o),h(Es(n,s+1,r+1),Es(n+1,s+1,r+1),o),l),c)}var ce=(i,t,e)=>({c:i,r:Array.isArray(t)?t:[t,t,t],col:e}),Xt=(i,t,e,n,s)=>({a:i,b:t,ra:e,rb:n,col:s}),bi=(...i)=>i.flatMap(t=>[t,t.c?{...t,c:[-t.c[0],t.c[1],t.c[2]]}:{...t,a:[-t.a[0],t.a[1],t.a[2]],b:[-t.b[0],t.b[1],t.b[2]]}]);function jc(i,t,e,n){if(i.c){let d=t-i.c[0],u=e-i.c[1],f=n-i.c[2],p=i.r,_=Math.hypot(d/p[0],u/p[1],f/p[2]),m=Math.hypot(d/(p[0]*p[0]),u/(p[1]*p[1]),f/(p[2]*p[2]));return m<1e-6?-Math.min(...p):_*(_-1)/m}let s=i.b[0]-i.a[0],r=i.b[1]-i.a[1],a=i.b[2]-i.a[2],o=t-i.a[0],l=e-i.a[1],c=n-i.a[2],h=Math.max(0,Math.min(1,(o*s+l*r+c*a)/(s*s+r*r+a*a)));return Math.hypot(o-s*h,l-r*h,c-a*h)-(i.ra+(i.rb-i.ra)*h)}function cr({prims:i,k:t=.25,carve:e=[],rough:n=0,rf:s=2.5,res:r=54}){let a=[9,9,9],o=[-9,-9,-9];for(let I of i)for(let D=0;D<3;D++){let H=I.c?[[I.c[D],I.r[D]]]:[[I.a[D],I.ra],[I.b[D],I.rb]];for(let[k,Y]of H)a[D]=Math.min(a[D],k-Y),o[D]=Math.max(o[D],k+Y)}let l=.12+n;for(let I=0;I<3;I++)a[I]-=l,o[I]+=l;let c=Math.max(o[0]-a[0],o[1]-a[1],o[2]-a[2])/r,h=Math.ceil((o[0]-a[0])/c)+1,d=Math.ceil((o[1]-a[1])/c)+1,u=Math.ceil((o[2]-a[2])/c)+1,f=(I,D,H)=>{let k=9;for(let Y of i)k=bm(k,jc(Y,I,D,H),t);for(let Y of e)k=-bm(-k,jc(Y,I,D,H),.06);return n&&(k+=(sa(I*s+9,D*s+9,H*s+9)-.5+(sa(I*s*2.3+5,D*s*2.3+5,H*s*2.3+5)-.5)*.5)*n*2),k},p=new Float32Array(h*d*u),_=(I,D,H)=>I+h*(D+d*H);for(let I=0;I<u;I++)for(let D=0;D<d;D++)for(let H=0;H<h;H++)p[_(H,D,I)]=f(a[0]+H*c,a[1]+D*c,a[2]+I*c);let m=new Int32Array(h*d*u).fill(-1),g=[],y=[],M=[0,1,2,3,4,5,6,7].map(I=>[I&1,I>>1&1,I>>2&1]),v=[];for(let I=0;I<8;I++)for(let D of[1,2,4])I&D||v.push([I,I|D]);for(let I=0;I<u-1;I++)for(let D=0;D<d-1;D++)for(let H=0;H<h-1;H++){let k=M.map(([Nt,$,ut])=>p[_(H+Nt,D+$,I+ut)]),Y=0;for(let Nt of k)Nt<0&&Y++;if(Y===0||Y===8)continue;let X=0,J=0,ht=0,pt=0;for(let[Nt,$]of v)if(k[Nt]<0!=k[$]<0){let ut=k[Nt]/(k[Nt]-k[$]),It=M[Nt],Ot=M[$];X+=It[0]+(Ot[0]-It[0])*ut,J+=It[1]+(Ot[1]-It[1])*ut,ht+=It[2]+(Ot[2]-It[2])*ut,pt++}m[_(H,D,I)]=g.length/3,g.push(a[0]+(H+X/pt)*c,a[1]+(D+J/pt)*c,a[2]+(I+ht/pt)*c)}let A=(I,D,H,k,Y)=>{I<0||D<0||H<0||k<0||(Y?y.push(I,H,D,I,k,H):y.push(I,D,H,I,H,k))};for(let I=1;I<u-1;I++)for(let D=1;D<d-1;D++)for(let H=1;H<h-1;H++){let k=p[_(H,D,I)]<0;k!==p[_(H+1,D,I)]<0&&A(m[_(H,D-1,I-1)],m[_(H,D,I-1)],m[_(H,D,I)],m[_(H,D-1,I)],!k),k!==p[_(H,D+1,I)]<0&&A(m[_(H-1,D,I-1)],m[_(H-1,D,I)],m[_(H,D,I)],m[_(H,D,I-1)],!k),k!==p[_(H,D,I+1)]<0&&A(m[_(H-1,D-1,I)],m[_(H,D-1,I)],m[_(H,D,I)],m[_(H-1,D,I)],!k)}let w=g.length/3,x=new Float32Array(g),b=new Float32Array(w*3),P=new Float32Array(w*3),R=c*.5,L=new Tt,O=new Tt;for(let I=0;I<w;I++){let D=x[I*3],H=x[I*3+1],k=x[I*3+2],Y,X,J;for(let pt=0;pt<2;pt++){let Nt=f(D,H,k);Y=f(D+R,H,k)-f(D-R,H,k),X=f(D,H+R,k)-f(D,H-R,k),J=f(D,H,k+R)-f(D,H,k-R);let $=Math.hypot(Y,X,J)||1;if(Y/=$,X/=$,J/=$,pt===0){let ut=Math.max(-c,Math.min(c,Nt))*.8;D-=Y*ut,H-=X*ut,k-=J*ut}}x[I*3]=D,x[I*3+1]=H,x[I*3+2]=k,b[I*3]=Y,b[I*3+1]=X,b[I*3+2]=J;let ht=0;L.setRGB(0,0,0);for(let pt of i){let Nt=Math.exp(-Math.max(0,jc(pt,D,H,k))*34);O.set(pt.col||"#ffffff"),L.r+=O.r*Nt,L.g+=O.g*Nt,L.b+=O.b*Nt,ht+=Nt}L.multiplyScalar(1/ht);for(let pt of e){let Nt=jc(pt,D,H,k);Nt<.03&&L.lerp(O.set(pt.col||"#3a0710"),Math.min(1,(.03-Nt)*30))}P[I*3]=L.r,P[I*3+1]=L.g,P[I*3+2]=L.b}let F=new Le;return F.setAttribute("position",new Ge(x,3)),F.setAttribute("normal",new Ge(b,3)),F.setAttribute("color",new Ge(P,3)),F.setAttribute("rest",F.attributes.position),F.setIndex(y),F}var of=new Map;function XM(i){if(of.has(i))return of.get(i);let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4efe4",e.fillRect(0,0,512,256);let n=128,s=128;e.strokeStyle="rgba(190,40,30,.35)",e.lineWidth=1;for(let c=0;c<26;c++){let h=Math.random()*6.28,d=118;e.beginPath(),e.moveTo(n+Math.cos(h)*d,s+Math.sin(h)*d);for(let u=1;u<6;u++){d-=9;let f=h+(Math.random()-.5)*.25;e.lineTo(n+Math.cos(f)*d,s+Math.sin(f)*d)}e.stroke()}let r=new Tt(i),a=c=>"#"+r.clone().multiplyScalar(c).getHexString(),o=e.createRadialGradient(n,s,8,n,s,52);o.addColorStop(0,a(.5)),o.addColorStop(.45,a(1.25)),o.addColorStop(.85,a(.75)),o.addColorStop(1,"#120a06"),e.fillStyle=o,e.beginPath(),e.arc(n,s,52,0,7),e.fill();for(let c=0;c<90;c++){let h=c/90*6.283;e.strokeStyle=c%2?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.beginPath(),e.moveTo(n+Math.cos(h)*20,s+Math.sin(h)*20),e.lineTo(n+Math.cos(h)*47,s+Math.sin(h)*47),e.stroke()}e.fillStyle="#050303",e.beginPath(),e.arc(n,s,24,0,7),e.fill();let l=new $s(t);return l.colorSpace=mn,l.anisotropy=4,of.set(i,l),l}var qM=i=>(i.setAttribute("rest",i.attributes.position),i);function cf(i,t,e,n=.3){let s=new Ye,r=new se(new xn(i,32,24),new Un({map:XM(t),roughness:.25,clearcoat:1,clearcoatRoughness:.03}));s.add(r);let a=new Tt("#ffffff"),o=qM(new xn(i*1.09,28,14,0,Math.PI*2,0,Math.PI/2));o.setAttribute("color",new Ge(new Float32Array(o.attributes.position.count*3).fill(a.r),3));let l=new se(o,e),c=new se(o,e);return s.add(l,c),l.castShadow=!0,s.userData.lid=(h,d=0)=>{l.rotation.set(.12-h*.62,0,0),c.rotation.set(Math.PI-.04+h*.6,0,0),s.children[1].rotation.z=-d*n*h},s.userData.ball=r,s.userData.lid(1,0),s}var Qc=new Un({color:"#f3e8cf",roughness:.35,clearcoat:.6});function Sm(i){let t=new Ye,e=new se(new xn(i,24,16),new xi({color:"#2a0508",roughness:.35}));e.scale.set(1,1,.3),t.add(e);for(let n of[-1,1]){let s=new se(new li(i*.17,i*.55,10),Qc);s.position.set(n*i*.5,i*.6,i*.25),s.rotation.x=Math.PI,t.add(s)}return t}function YM(i,t,e,n,s,r){let a=new se(new li(n,s,10),Qc);return a.position.set(i,t,e),r||(a.rotation.x=Math.PI),a.castShadow=!0,a}var th=[{id:"slime",el:"\u307F\u305A",elT:"zig",name:"\u30D7\u30EB\u30C9\u30ED",weak:"arm",atk:["rush","wave"],size:1.05,glow:"#58ff4a",skin:{a:"#8fbf7a",b:"#ffffff",bump:.1,r0:.04,r1:.14,crackDark:0,rim:"#2c9a22",coat:1,env:1.3},wob:.035,body:()=>({k:.5,prims:[ce([0,.75,0],[1,.85,.95],"#2fae2a"),ce([0,1.45,-.05],[.5,.45,.5],"#6be04a"),ce([0,.16,0],[1.3,.24,1.2],"#1d8a24"),...bi(ce([.95,.2,.6],.3,"#1d8a24"),ce([1.25,.12,-.2],.24,"#1d8a24")),Xt([0,1.7,0],[.15,2.1,-.1],.2,.06,"#9cf26a")],carve:[ce([0,.62,1],[.5,.2,.35],"#0c3a10")]}),eyes:[[.36,1.18,.78,.23]],iris:"#ffd21f",teeth:[[.28,.74,.93,.07,.17,0],[.13,.5,.98,.06,.13,1]]},{id:"golem",el:"\u3044\u308F",elT:"hold",name:"\u30A4\u30EF\u30B4\u30ED\u30F3",weak:"head",atk:["wave","shot"],size:1.1,glow:"#ffa63d",skin:{a:"#6f6a64",b:"#ffffff",bump:1.2,r0:.7,r1:1,crackDark:.8,scale:.55,crack:"#5a2400"},wob:0,body:()=>({k:.12,rough:.14,rf:2.2,prims:[ce([0,1.25,0],[.95,.8,.7],"#8b8278"),ce([0,2,.15],[.52,.45,.48],"#a0968a"),ce([0,1.95,.5],[.45,.14,.2],"#6d655d"),...bi(ce([.85,1.75,0],[.45,.35,.45],"#5f7a3c"),Xt([.42,.8,0],[.5,.25,.1],.33,.38,"#7a7168"))],carve:[ce([0,1.7,.62],[.3,.08,.3],"#1a0d06")]}),eyes:[[.22,2.1,.63,.15]],iris:"#ff8a1a",arm:{at:[1.1,1.7,.05],d:{k:.12,rough:.14,rf:2.4,res:40,prims:[Xt([0,0,0],[.35,-.6,.1],.28,.24,"#8b8278"),ce([.42,-1.05,.2],[.46,.44,.46],"#97897a")]}}},{id:"crab",el:"\u307F\u305A",elT:"zig",name:"\u30AC\u30B6\u30DF\u30AA\u30FC",weak:"leg",atk:["rush","wave","rush"],size:1.15,glow:"#ff6a3d",skin:{a:"#9a8a80",b:"#ffffff",bump:.45,r0:.22,r1:.5,crackDark:.3,scale:.7,coat:.8},wob:0,body:()=>({k:.12,rough:.03,rf:5,res:66,prims:[ce([0,.95,0],[1.05,.48,.75],"#c22a16"),ce([0,.72,.1],[.85,.35,.65],"#e9b48a"),...bi(Xt([.35,1.3,-.1],[.45,1.65,-.2],.16,.02,"#f2c19a"),Xt([.8,1.15,-.1],[1.1,1.45,-.2],.15,.02,"#f2c19a"),Xt([.28,1.1,.6],[.34,1.5,.75],.09,.08,"#c22a16"),Xt([.8,.8,.2],[1.5,1.05,.35],.13,.1,"#b02211"),Xt([1.5,1.05,.35],[1.8,.05,.5],.1,.03,"#7c1409"),Xt([.8,.8,-.1],[1.55,1.15,-.25],.13,.1,"#b02211"),Xt([1.55,1.15,-.25],[1.95,.05,-.35],.1,.03,"#7c1409"),Xt([.7,.8,-.4],[1.3,1.1,-.8],.13,.1,"#b02211"),Xt([1.3,1.1,-.8],[1.6,.05,-1.1],.1,.03,"#7c1409"))],carve:[ce([0,.78,.8],[.28,.1,.25])]}),eyes:[[.34,1.58,.78,.15]],iris:"#35e0c8",teeth:[[.12,.84,.76,.05,.14,0]],arm:{at:[.85,1,.55],d:{k:.1,rough:.03,rf:5,res:46,prims:[Xt([0,0,0],[.45,.05,.45],.16,.15,"#b02211"),ce([.5,.3,.75],[.33,.36,.4],"#d43420"),Xt([.66,.5,.95],[.42,1,1.25],.2,.05,"#e9b48a"),Xt([.35,.45,.95],[.08,.85,1.2],.15,.04,"#e9b48a")]}}},{id:"mush",el:"\u3069\u304F",elT:"circ",name:"\u30C9\u30AF\u30DE\u30C3\u30B7\u30E5",weak:"tail",atk:["shot","rush"],size:1.1,glow:"#c86bff",skin:{a:"#a39a96",b:"#ffffff",bump:.35,r0:.35,r1:.7,crackDark:.12,scale:.6,coat:.35,rim:"#1c0826"},wob:.012,body:()=>({k:.14,res:62,prims:[Xt([0,.35,0],[0,1.3,0],.62,.5,"#e6d6b8"),ce([0,1.75,0],[1.25,.62,1.2],"#7a1fa0"),ce([0,1.42,0],[1.05,.16,1],"#d9c3e0"),...bi(ce([.45,2.1,.72],[.22,.14,.18],"#f5e9a0"),ce([.95,1.85,.45],[.2,.17,.2],"#f5e9a0"),ce([.5,2.25,-.3],[.2,.12,.2],"#f5e9a0"),Xt([.35,.2,.1],[.45,.1,.35],.22,.2,"#b79e77")),ce([0,2.34,.2],[.24,.1,.24],"#f5e9a0")],carve:[ce([0,.6,.66],[.27,.15,.28])]}),eyes:[[.24,1.02,.47,.17]],iris:"#ff3b6b",teeth:[[.15,.72,.6,.05,.14,0],[0,.72,.63,.05,.12,0]],arm:{at:[.55,.95,.1],d:{k:.12,res:34,prims:[Xt([0,0,0],[.5,-.1,.25],.15,.13,"#e6d6b8"),ce([.62,-.08,.35],.22,"#7a1fa0")]}}},{id:"gyoro",el:"\u3084\u307F",elT:"hold",name:"\u30AE\u30E7\u30ED\u30EA\u30F3",weak:"arm",atk:["rush","shot","wave"],size:1.15,glow:"#6aa8ff",skin:{a:"#8b8fae",b:"#ffffff",bump:.75,r0:.4,r1:.75,crackDark:.45,scale:.9,rim:"#0a1440",coat:.3},wob:.006,body:()=>({k:.2,rough:.035,rf:5,res:60,prims:[ce([0,1.2,0],[.95,1,.85],"#2b4fb0"),ce([0,.85,.3],[.68,.6,.62],"#a9b8d8"),ce([0,1.62,.58],[.56,.52,.32],"#24408f"),...bi(Xt([.5,1.95,-.05],[1,2.35,0],.22,.14,"#e0d3b0"),Xt([1,2.35,0],[.95,2.85,.15],.14,.02,"#f0e6c8"),Xt([.45,.4,.05],[.5,.15,.3],.3,.26,"#223a80"))],carve:[ce([0,.82,.92],[.5,.2,.4])]}),eyes:[[0,1.62,.66,.4]],iris:"#ff5a1f",teeth:[[.34,.95,.82,.07,.2,0],[.14,.99,.93,.06,.16,0],[.24,.66,.86,.06,.17,1]],arm:{at:[.9,1.3,.1],d:{k:.14,rough:.03,rf:5,res:40,prims:[Xt([0,0,0],[.45,-.45,.2],.22,.2,"#2b4fb0"),ce([.52,-.62,.32],.27,"#223a80"),Xt([.5,-.7,.5],[.45,-.85,.75],.09,.02,"#f0e6c8"),Xt([.68,-.66,.45],[.72,-.8,.7],.09,.02,"#f0e6c8")]}}},{id:"dragon",el:"\u307B\u306E\u304A",elT:"circ",name:"\u30DE\u30B0\u30DE\u30C9\u30E9\u30B4\u30F3",weak:"head",atk:["shot","wave","rush","shot"],size:1.35,boss:1,glow:"#ff5a10",skin:{a:"#7a6a66",b:"#ffffff",bump:1.1,r0:.45,r1:.85,crackDark:.6,scale:.55,crack:"#ff4306",glow:3.5,rim:"#2a0600"},wob:0,body:()=>({k:.16,rough:.05,rf:4,res:78,prims:[ce([0,1.05,-.1],[.78,.85,.75],"#4a2420"),ce([0,.95,.3],[.55,.65,.5],"#a8603a"),Xt([0,1.6,.05],[0,2.3,.3],.42,.33,"#4a2420"),ce([0,2.5,.45],[.45,.38,.5],"#54281f"),ce([0,2.42,.9],[.32,.22,.42],"#54281f"),ce([0,2.16,.78],[.28,.12,.42],"#8a4a30"),...bi(Xt([.28,2.75,.25],[.55,3.2,-.2],.13,.03,"#e8d0a0"),Xt([.36,2.5,.2],[.75,2.6,-.15],.1,.02,"#e8d0a0"),Xt([.24,2.66,.75],[.36,2.72,.5],.1,.07,"#3a1a16"),Xt([.5,.6,.1],[.62,.2,.35],.35,.27,"#3f1f1b"),Xt([.55,.12,.5],[.58,.06,.75],.1,.03,"#e8d0a0"),Xt([.75,.12,.45],[.84,.06,.68],.09,.03,"#e8d0a0")),Xt([0,2.85,.2],[0,3.1,0],.12,.02,"#ff7a30"),Xt([0,2.3,-.1],[0,2.5,-.4],.14,.02,"#ff7a30"),Xt([0,1.8,-.5],[0,2,-.85],.15,.02,"#ff7a30"),Xt([0,.6,-.6],[.6,.3,-1.3],.38,.2,"#4a2420"),Xt([.6,.3,-1.3],[1.35,.5,-1.4],.2,.04,"#4a2420")],carve:[ce([0,2.27,1.05],[.26,.06,.45],"#ff5a10")]}),eyes:[[.3,2.68,.8,.16]],iris:"#ffd400",teeth:[[.2,2.24,1.12,.04,.13,0],[.09,2.24,1.24,.035,.11,0],[.16,2.28,1.02,.035,.1,1]],arm:{at:[.68,1.45,.25],d:{k:.1,rough:.04,rf:4,res:36,prims:[Xt([0,0,0],[.3,-.35,.3],.2,.16,"#4a2420"),Xt([.3,-.4,.4],[.24,-.5,.65],.08,.02,"#e8d0a0"),Xt([.4,-.35,.4],[.42,-.45,.65],.08,.02,"#e8d0a0")]}},wings:1}];function ZM(){let t=cr({k:.08,res:52,prims:[[[0,0,0],[.9,.95,-.25],.1,.07],[[.9,.95,-.25],[2.1,.75,-.5],.07,.02],[[.9,.95,-.25],[1.75,-.15,-.45],.06,.02],[[.9,.95,-.25],[1.05,-.55,-.35],.06,.02]].map(([a,o,l,c])=>Xt(a,o,l,c,"#4a2420"))}),e=[[2.1,.75,-.5],[1.8,.35,-.42],[1.75,-.15,-.45],[1.35,-.15,-.36],[1.05,-.55,-.35],[.6,-.3,-.2],[0,-.35,0],[0,0,0]],n=[.9,.95,-.25],s=[];e.forEach(a=>n.push(...a));for(let a=1;a<e.length;a++)s.push(0,a,a+1);let r=new Le;return r.setAttribute("position",new ie(n,3)),r.setIndex(s),r.computeVertexNormals(),{bone:t,skin:r}}var lf=new Map;function wm(i){if(lf.has(i))return lf.get(i);let t=th[i],e=fn(t.skin,{vertexColors:!0,wobble:t.wob});e.userData.u.uC.value.multiplyScalar(t.skin.glow??1);let n=new Ye,s=new Ye;n.add(s);let r=(u,f)=>{let p=new se(u,e);return p.castShadow=p.receiveShadow=!0,f.add(p),p};r(cr(t.body()),s);let a=fn({...t.skin,a:"#555",b:"#777",crack:"#000"});a.color.set("#ffffff");{let u=new Tt(t.body().prims[0].col);a.userData.u.uA.value.copy(u).multiplyScalar(.6),a.userData.u.uB.value.copy(u)}let o=[];for(let[u,f,p,_]of t.eyes)for(let m of u?[-1,1]:[0]){let g=cf(_,t.iris,a,.35);g.position.set(u*m,f,p),g.userData.side=m,g.userData.lid(.8,m),s.add(g),o.push(g)}for(let[u,f,p,_,m,g]of t.teeth||[])for(let y of u?[-1,1]:[1])s.add(YM(u*y,f,p,_,m,g));let l=[];if(t.arm){let u=cr(t.arm.d);for(let f of[1,-1]){let p=new Ye;p.position.set(t.arm.at[0]*f,t.arm.at[1],t.arm.at[2]),p.scale.x=f,r(u,p),s.add(p),l.push(p)}}let c=[];if(t.wings){let u=ZM(),f=new Un({color:"#8f2410",roughness:.55,side:rn,emissive:"#5a1000",emissiveIntensity:.7});for(let p of[1,-1]){let _=new Ye;_.position.set(.35*p,1.75,-.4),_.scale.x=p,r(u.bone,_);let m=new se(u.skin,f);m.castShadow=!0,_.add(m),s.add(_),c.push(_)}}s.scale.setScalar(t.size);let h=new oi().setFromObject(s),d={def:t,group:n,inner:s,mat:e,lid:a,eyes:o,arms:l,wings:c,height:h.max.y};return lf.set(i,d),d}var hf=(i,t,e)=>new N(i,t,e),$M=i=>(i.setAttribute("rest",i.attributes.position),i);function Em(i,t,e,n=0){let s=new Ui(i.map(d=>hf(...d))),r=26,a=12,o=[],l=[],c=s.computeFrenetFrames(r,!1);for(let d=0;d<=r;d++){let u=d/r,f=s.getPointAt(u),p=ei.lerp(t,e,u**.85)*(1+(n?.09*Math.max(0,Math.sin(u*n*6.283))*(1-u):0));for(let _=0;_<a;_++){let m=_/a*6.283,g=f.clone().addScaledVector(c.normals[d],Math.cos(m)*p).addScaledVector(c.binormals[d],Math.sin(m)*p);o.push(g.x,g.y,g.z)}}for(let d=0;d<r;d++)for(let u=0;u<a;u++){let f=d*a+u,p=d*a+(u+1)%a;l.push(f,p,f+a,p,p+a,f+a)}let h=new Le;return h.setAttribute("position",new ie(o,3)),h.setIndex(l),h.computeVertexNormals(),$M(h)}function JM(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#3a0d02",t.fillRect(0,0,256,128);let e=t.createRadialGradient(64,64,3,64,64,42);e.addColorStop(0,"#fff2a0"),e.addColorStop(.45,"#ffb300"),e.addColorStop(.85,"#d63a00"),e.addColorStop(1,"#3a0d02"),t.fillStyle=e,t.beginPath(),t.arc(64,64,42,0,7),t.fill();for(let s=0;s<60;s++){let r=s/60*6.283;t.strokeStyle=s%2?"rgba(255,240,160,.3)":"rgba(90,10,0,.35)",t.beginPath(),t.moveTo(64+Math.cos(r)*9,64+Math.sin(r)*9),t.lineTo(64+Math.cos(r)*40,64+Math.sin(r)*40),t.stroke()}t.fillStyle="#080200",t.beginPath(),t.ellipse(64,64,6.5,36,0,0,7),t.fill();let n=new $s(i);return n.colorSpace=mn,new Un({map:n,emissiveMap:n,emissive:"#ffffff",emissiveIntensity:.75,roughness:.15,clearcoat:1})}function Tm(i,t){let e=new Ye,n=new Ye,s=(c,h,d=e)=>{let u=new se(c,h);return u.castShadow=!0,d.add(u),u};s(cr({k:.11,res:76,prims:[ce([0,.1,-.08],[.31,.27,.36]),Xt([0,.08,.15],[0,0,.74],.22,.135),ce([0,.05,.82],[.135,.095,.12]),Xt([0,.2,.3],[0,.11,.8],.07,.04),Xt([0,.3,.2],[0,.36,-.35],.07,.07),Xt([0,-.05,-.15],[0,-.28,-.42],.25,.3),...bi(Xt([.13,.175,.5],[.285,.27,.14],.045,.062),Xt([.285,.27,.14],[.47,.35,-.3],.058,.008),ce([.235,-.06,.05],[.13,.17,.27]),Xt([.14,-.05,.3],[.1,-.07,.8],.075,.05),ce([.085,.115,.86],[.05,.045,.06]),Xt([.3,.02,-.12],[.66,.16,-.52],.1,.012),Xt([.3,-.12,-.12],[.62,-.1,-.5],.09,.012),Xt([.26,-.24,-.1],[.48,-.36,-.4],.075,.012))],carve:[...bi(ce([.09,.115,.93],[.022,.024,.045]),ce([.262,.135,.3],[.06,.05,.1])),ce([0,-.27,.62],[.13,.15,.5])]}),i),n.position.set(0,-.13,0),e.add(n),s(cr({k:.08,res:56,prims:[Xt([0,-.05,.02],[0,-.06,.66],.15,.075),...bi(Xt([.19,0,0],[.085,-.035,.7],.085,.05)),Xt([0,-.1,.6],[0,-.27,.5],.05,.01),...bi(Xt([.15,-.08,.2],[.24,-.22,.05],.06,.01))],carve:[ce([0,.07,.42],[.075,.085,.36])]}),i,n);let r=new xi({color:"#7c1018",roughness:.35}),a=s(new xn(1,16,10),r,n);a.scale.set(.06,.022,.3),a.position.set(0,-.005,.38);let o=s(new xn(1,16,10),new xi({color:"#26040a",roughness:.6}));o.scale.set(.15,.08,.3),o.position.set(0,-.11,.2);let l=(c,h,d,u,f,p,_)=>{let m=s(new li(u,f,8),Qc,_);m.position.set(c,h,d),m.rotation.set(p?.12:Math.PI-.12,0,0)};for(let c of[-1,1]){[[.085,.84,.022,.1],[.122,.74,.03,.17],[.14,.62,.02,.085],[.152,.52,.023,.11],[.165,.42,.018,.075],[.18,.32,.018,.07]].forEach(([d,u,f,p])=>l(d*c,-.115-p*.28,u,f,p,!1,e)),[[.065,.7,.024,.12],[.1,.58,.018,.075],[.12,.46,.018,.075],[.14,.34,.016,.06]].forEach(([d,u,f,p])=>l(d*c,.02+p*.3,u,f,p,!0,n));let h=s(new xn(.07,24,18),e.userData.eye||=JM());h.position.set(.212*c,.14,.305),h.rotation.set(-.02,c*.75,0),h.scale.set(1,.85,1.05),s(Em([[.17*c,.3,-.12],[.27*c,.52,-.34],[.36*c,.68,-.72],[.36*c,.92,-1.1]],.1,.008,7),t),s(Em([[.27*c,.18,-.22],[.44*c,.24,-.46],[.54*c,.24,-.76]],.065,.006,5),t)}return e.userData.jaw=n,e}function Am(){let i=[0,0,0],t=[.95,1.05,-.28],e=[[2.55,1,-.62],[2.3,.1,-.66],[1.7,-.55,-.58],[.95,-.85,-.42]],n=[.05,-.5,-.05],s=cr({k:.06,res:84,prims:[Xt(i,[.35,.72,-.2],.12,.085),Xt([.35,.72,-.2],t,.085,.07),Xt(t,[1.02,1.36,-.16],.05,.008),...e.flatMap(f=>{let p=[(t[0]+f[0])/2+.06,(t[1]+f[1])/2+.16,(t[2]+f[2])/2-.06];return[Xt(t,p,.052,.038),Xt(p,f,.038,.01)]})]}),r=[],a=[],o=[],l=12,c=10,h=f=>hf(...f),d=(f,p)=>{if(f===4)return h([.35,.72,-.2]).lerp(h(n),p);let _=h(e[f]),m=h(t).lerp(_,.5).add(hf(.06,.16,-.06)),g=h(t);return new Js(g,m.multiplyScalar(2).sub(g.clone().add(_).multiplyScalar(.5)),_).getPoint(p)};for(let f=0;f<4;f++){let p=r.length/3;for(let _=0;_<=l;_++)for(let m=0;m<=c;m++){let g=m/c,y=1-.24*Math.sin(Math.PI*g),M=_/l*y,v=d(f,M).lerp(d(f+1,M),g);v.z-=Math.sin(Math.PI*g)*.1*M,r.push(v.x,v.y,v.z);let A=Math.min(1,.35+Math.sin(Math.PI*g)*.75),w=A*(.65+.45*M);a.push(w,w*.9,w*.85)}for(let _=0;_<l;_++)for(let m=0;m<c;m++){let g=p+_*(c+1)+m;o.push(g,g+1,g+c+1,g+1,g+c+2,g+c+1)}}let u=new Le;return u.setAttribute("position",new ie(r,3)),u.setAttribute("color",new ie(a,3)),u.setIndex(o),u.computeVertexNormals(),{bone:s,skin:u}}var Xn=["head","arm","leg","tail"],On=[...Xn,"neck","back"],Ts={head:{name:"\u3042\u305F\u307E",at:[0,.9,.35],yaw:0,ang:90},arm:{name:"\u3046\u3067",at:[.98,.1,.15],yaw:0,ang:0},leg:{name:"\u3042\u3057",at:[.44,-.85,.2],yaw:0,ang:-45},neck:{name:"\u304F\u3073",at:[0,.68,.73],yaw:.35},back:{name:"\u305B\u306A\u304B",at:[0,.3,-.95],yaw:2.75},tail:{name:"\u3057\u3063\u307D",at:[0,-.3,-.95],yaw:2.55,ang:45}},aa={long:"\u306A\u304C\u304F",wide:"\u3075\u3068\u304F",tap:"\u304B\u305F\u304F",zig:"\u3051\u3092\u306F\u3084\u3059",circ:"\u307F\u304C\u304F",hold:"\u305F\u3081\u308B"},yn={egg:{name:"\u3072\u3088\u3053",r:{},f:["cface","cfeet","ctuft"],move:"\u3074\u3088\u3074\u3088 \u30E9\u30C3\u30B7\u30E5"},dragon:{name:"\u30C9\u30E9\u30B4\u30F3",r:{tap:1,wide:1},f:["dhead","wings","claws","feet","spikes"],move:"\u30C9\u30E9\u30B4\u30F3 \u30CE\u30F4\u30A1",atk:1.15,hp:1.1},mecha:{name:"\u30E1\u30AB",r:{tap:1,circ:1},f:["antenna","bolts","cannon","visor"],move:"\u30AE\u30AC \u30AD\u30E3\u30CE\u30F3",hp:1.25},bug:{name:"\u30E0\u30B7",r:{tap:1,long:1},f:["feelers","jaws","sting","feet"],move:"\u3069\u304F\u3070\u308A \u308C\u3093\u3060",spd:1.2},golem:{name:"\u30B4\u30FC\u30EC\u30E0",r:{tap:1},f:["rocks","fists"],move:"\u30E1\u30AC\u30C8\u30F3 \u30E9\u30C3\u30B7\u30E5",hp:1.3},giant:{name:"\u304D\u3087\u3058\u3093",r:{wide:1},f:["fists","horn"],move:"\u3058\u3057\u3093 \u30D1\u30F3\u30C1",atk:1.2},beast:{name:"\u3051\u3082\u306E",r:{zig:1,wide:.45},f:["ears","claws","feet"],move:"\u3057\u3063\u3077\u3046 \u30AF\u30ED\u30FC",spd:1.15,atk:1.05},bird:{name:"\u30C8\u30EA",r:{zig:1,long:1},f:["beak","crest","fwings","feet"],move:"\u30CF\u30EA\u30B1\u30FC\u30F3 \u30C0\u30A4\u30D6",spd:1.25},youkai:{name:"\u3088\u3046\u304B\u3044",r:{zig:1,hold:1},f:["ears","orbs","flame","claws"],move:"\u304D\u3064\u306D\u3073 \u3089\u3093\u3076",atk:1.1,spd:1.1},akuma:{name:"\u3042\u304F\u307E",r:{hold:1,wide:1},f:["horns","wings","sting","claws"],move:"\u30C0\u30FC\u30AF \u30CE\u30F4\u30A1",atk:1.25},spirit:{name:"\u305B\u3044\u308C\u3044",r:{hold:1,circ:.4},f:["halo","orbs"],move:"\u307B\u3057\u306E \u3044\u306E\u308A",hp:1.1,atk:1.1},serpent:{name:"\u3060\u3044\u3058\u3083",r:{long:1},f:["spikes","jaw","horns"],move:"\u305F\u3064\u307E\u304D \u30C6\u30FC\u30EB",spd:1.2},slime:{name:"\u30B9\u30E9\u30A4\u30E0",r:{circ:1},f:["bubbles"],move:"\u3077\u308B\u3077\u308B \u30B9\u30C8\u30FC\u30E0",hp:1.2}},nh=Object.keys(aa);function sh(i){let t=Math.hypot(...nh.map(e=>i[e]))||1;return Object.entries(yn).slice(1).map(([e,n])=>{let s=Math.hypot(...Object.values(n.r));return[e,nh.reduce((r,a)=>r+i[a]/t*((n.r[a]||0)/s),0)]}).sort((e,n)=>n[1]-e[1])}function Rm(i){return nh.reduce((t,e)=>t+i[e],0)<5?"egg":sh(i)[0][0]}function uf(i,t){let e=yn[i].r,n=nh.reduce((r,a)=>r+t[a],0)||1,s=Object.values(e).reduce((r,a)=>r+a,0);return Object.keys(e).sort((r,a)=>t[r]/n/(e[r]/s)-t[a]/n/(e[a]/s))[0]}var ra=new N,eh=new N,KM=new N(0,1,0),jM=new Hn,Wn=i=>(i.setAttribute("rest",i.attributes.position),i);function Hi(i,t,e,n=10){let s=new li(i,t,14,n);s.translate(0,t/2-.05,0);let r=s.attributes.position;for(let a=0;a<r.count;a++){let o=Math.max(0,r.getY(a)/t);r.setZ(a,r.getZ(a)+e*o*o)}return s.computeVertexNormals(),Wn(s)}function QM(){let i=new Ye,t=new xn(1,10,8);Wn(t),i.userData.parts=[];for(let e=0;e<11;e++){let n=e/10,s=.55+.75*Math.sin(.5+n*2.1),r=.95-n*2.2,a=new se(t);a.scale.set(s/2,.1,.03);let o=.15+.95*Math.sin(n*1.5),l=.75*Math.sin((1-n)*1.4)+.05;a.position.set(o+Math.cos(r)*s*.42,l+Math.sin(r)*s*.42,-.1-n*.02-e*.008),a.rotation.z=r,a.castShadow=!0,i.add(a),i.userData.parts.push(a)}return i}var ih=class{constructor(t){this.clay=t,this.items=[],this.on=new Set,this.bone=fn({a:"#b79d6e",b:"#f4e6c4",bump:.35,r0:.25,r1:.5,scale:1.2,coat:.4,crackDark:.1}),this.steel=fn({a:"#4b5563",b:"#9aa7b6",bump:.08,r0:.2,r1:.4,metal:1,crackDark:0,env:1.3}),this.fire=new on({color:new Tt(5,1.5,.25)}),this.neon=new on({color:new Tt(.3,3.4,4.6)}),this.holy=new on({color:new Tt(3,2.3,4.6)}),this.skin=new Un({color:"#a33a1e",roughness:.45,side:rn,clearcoat:.3,vertexColors:!0});let e=this.bone,n=this.steel,s=(M,v,A)=>t.nearest(M,v,A),r=(M,v)=>t.headVert(M,v),a=(M,v,A,w,x,b,P,R=1,L={})=>{let O=new Ye,F=Array.isArray(v)?v:[[v,A]];for(let[I,D,H]of F){let k=new se(I,D);k.castShadow=!0,H&&k.position.set(...H),O.add(k)}return t.mesh.add(O),this.items.push({f:M,g:O,anchor:w,lean:new N(...x).normalize(),k:b,part:P,size:R,s:0,...L}),O},o=Hi(.15,.95,-.4),l=Hi(.12,.8,.12),c=Hi(.19,.6,-.08),h=Hi(.075,.36,.1,6),d=Hi(.14,.42,-.1,6),u=Hi(.17,.7,.35),f=(M,v,A=16)=>Wn(new ms(M,M,v,A)),p=M=>Wn(new xn(M,18,14)),_=(M,v,A)=>Wn(new ps(M,v,A)),m=M=>Wn(M.rotateX(Math.PI/2)),g=Wn(new Qs(new Ui([[0,0,0],[0,.45,0],[0,.75,.25],[0,.8,.65]].map(M=>new N(...M))),20,.028,6)),y=Wn(new Xa(.3,0));for(let M of[-1,1]){a("horns",o,e,r(.72,M*1.25),[M*.5,.9,.1],.55,"head"),a("ears",c,t.lidMat,r(.75,M*1.6),[M*.35,1,0],.6,"head",1.15);let v=()=>M>0?t.tips.armR:t.tips.armL,A=()=>M>0?t.tips.legR:t.tips.legL;for(let L of[-1,0,1])a("claws",h,e,v,[M*.8,L*.45,.75],.75,"arm",1.1),a("feet",h,e,A,[M*.1+L*.4,-.15,1],.9,"leg",1);let w=this._w||=Am(),x=new Ye,b=new se(w.bone,e),P=new se(w.skin,this.skin);b.castShadow=P.castShadow=!0,x.add(b,P),t.mesh.add(x),this.items.push({f:"wings",g:x,anchor:s(M*.4,.3,-.85),wing:M,part:"arm",size:.95,s:0});let R=QM();R.userData.parts.forEach(L=>L.material=t.lidMat),t.mesh.add(R),this.items.push({f:"fwings",g:R,anchor:s(M*.5,.3,-.8),wing:M,part:"arm",size:1.15,s:0}),a("antenna",[[f(.025,.5),n,[0,.22,0]],[p(.075),this.neon,[0,.5,0]]],null,r(.55,M*1.57),[M*.5,1,0],.7,"head"),a("bolts",[[f(.13,.16,6),n],[f(.07,.24),this.neon]],null,r(1.5,M*1.57),[M,0,0],.9,"head",1.1),a("bolts",[[f(.1,.12,6),n]],null,t.limbVert("leg",.42,M*1.57,M),[M,0,0],.5,"leg"),a("cannon",[[_(.34,.3,.42),n,[0,.1,0]],[m(f(.12,.6)),n,[0,.14,.4]],[m(f(.075,.62)),this.neon,[0,.14,.41]]],null,t.limbVert("arm",.2,0,M),[0,1,0],1,"arm",1.05,{keep:1}),a("feelers",[[g,e],[p(.06),e,[0,.8,.66]]],null,r(.6,M*.75),[M*.45,1,.3],.7,"head",1.1),a("jaws",Hi(.08,.42,.18),e,r(1.95,M*.5),[M*.35,-.35,1],.9,"head",1,{keep:0}),a("rocks",y,t.lidMat,t.limbVert("arm",.2,0,M),[M*.4,1,0],.5,"arm",1.25),a("rocks",y,t.lidMat,t.limbVert("arm",.5,0,M),[0,1,0],.3,"arm",.7),a("rocks",y,t.lidMat,r(.4,M*1.4),[0,1,0],.4,"head",.75)}this.dh=Tm(t.lidMat,e),t.mesh.add(this.dh),this.items.push({f:"dhead",g:this.dh,head:1,part:"head",size:1,s:0});{let M=new Un({color:"#120a08",roughness:.08,clearcoat:1}),v=new on({color:"#ffffff"}),A=new Un({color:"#ff7a14",roughness:.4,clearcoat:.4}),w=new xi({color:"#ff8f86",roughness:.9});this.ceyes=[];for(let x of[-1,1]){this.ceyes.push(a("cface",[[p(.1),M,[0,.03,0]],[p(.03),v,[x*-.03,.115,-.045]],[p(.014),v,[x*.03,.125,.03]]],null,r(1.36,x*.62),[0,0,1],.25,"head",1.15)),a("cface",[[Wn(new xn(.085,16,10).scale(1,.3,.7)),w,[0,.03,0]]],null,r(1.72,x*.86),[x*.3,0,1],.2,"head",1.15);let b=[-1,0,1].map(P=>[Wn(new Ga(.035,.17,4,8).rotateX(Math.PI/2).rotateY(P*.55)),A,[P*.07,0,.1]]);a("cfeet",[...b,[f(.045,.16),A,[0,.07,0]]],null,()=>x>0?t.tips.legR:t.tips.legL,[0,1,0],1,"leg",1.15,{keep:1})}a("cface",[[Wn(new li(.125,.26,4).rotateY(.785).scale(1,1,.72)),A,[0,.12,0]]],null,r(1.6,0),[0,-.15,1],.95,"head",1.15);for(let x of[-1,0,1])a("ctuft",Hi(.035,.26,.1,6),t.lidMat,r(.06,0),[x*.45,1,.1],1,"head",1.2-Math.abs(x)*.3)}a("visor",[[Wn(new Wr(.47,.055,10,40,2.5).rotateZ(.32).rotateX(Math.PI/2)),this.neon,[0,0,0]]],null,r(.9,0),[0,1,0],1,"head",1,{visor:1}),a("horn",l,e,r(.72,0),[0,.8,.7],.6,"head"),a("beak",[[Wn(new li(.2,.55,4,1).rotateY(.785).scale(1.1,1,.75)),e,[0,.16,0]]],null,r(1.78,0),[0,-.12,1],.95,"head",1.25);for(let M of[-1,0,1])a("crest",Hi(.11,.55,-.35),t.lidMat,r(.35,M<0?0:Math.PI),[0,1,-.3*M-.2],.8,"head",1.2-Math.abs(M)*.25);[r(.35,Math.PI),r(1.15,Math.PI),s(0,.35,-.94),s(0,.12,-1),t.limbVert("tail",.3,-1.57),t.limbVert("tail",.5,-1.57),t.limbVert("tail",.68,-1.57)].forEach((M,v)=>a("spikes",d,e,M,[0,.8,-.5],.3,"tail",[.9,1.05,1.1,1,.9,.7,.5][v]));for(let[M,v]of[[.24,.8],[.15,.95],[.06,1.05]])a("spikes",d,e,t.limbVert("head",M,Math.PI),[0,.5,-.8],.4,"tail",v);this.span=0,a("sting",u,e,()=>t.tips.tail,[0,.8,-.6],.6,"tail"),a("flame",Hi(.17,.6,0),this.fire,()=>t.tips.tail,[0,1,-.2],.9,"tail"),a("halo",[[Wn(new Wr(.42,.04,10,48).rotateX(Math.PI/2)),this.holy,[0,.35,0]]],null,r(.02,0),[0,1,0],1,"head",1,{keep:1});for(let M=0;M<3;M++)a("orbs",p(.13),this.holy,s(0,0,1),[0,1,0],1,"tail",1,{orb:M}),a("bubbles",p(.16),t.lidMat,s(0,0,1),[0,1,0],1,"tail",1,{orb:M+.5})}set(t,e=3){let n=this.clay,s=t==="egg",r=t==="dragon";this.k=s?1:[1,.5,.72,.95,1.15][e],r&&e<2&&(this.on.delete("dhead"),this.on.add("horns"),this.on.delete("spikes")),n.chT=s?1:[0,.4,0,0,0][e],n.gk=s?.1:[1,.35,.65,.9,1.1][e],this.on=new Set(yn[t].f),n.jaw=this.on.has("jaw")?1.75:this.on.has("beak")?.01:1,n.fistT=this.on.has("fists")?1:0,n.drT=r?[0,.12,.62,1,1][e]:0,this.big=r||t==="akuma"?1.2:1,this.feather=["egg","bird","beast","spirit","youkai"].includes(t),n.boxT=t==="mecha"?1:t==="golem"?.4:0,n.mat.userData.u.uWob.value=t==="slime"?.03:0}update(t,e,n,s){for(let r of this.items){let a=r.f==="wings"||r.f==="fwings",o=a?(n.back||0)>=1&&r.f==="fwings"===this.feather?(.34+.8*this.clay.g.back)*(this.big||1):0:this.on.has(r.f)?r.size*(r.f[0]==="c"&&["cface","cfeet","ctuft"].includes(r.f)?1:this.k??1)*(.85+Math.min(.55,(n[r.part]||0)*.05)):0;if(r.s+=(o-r.s)*(1-Math.exp(-t*9)),r.g.visible=r.s>.02,!r.g.visible)continue;if(r.orb!==void 0){let c=e*1.6+r.orb*2.094;r.g.position.set(Math.cos(c)*1.25,.25+Math.sin(e*2+r.orb*2)*.25,Math.sin(c)*1.25),r.g.scale.setScalar(r.s);continue}if(r.head){let c=this.clay,h=c.limb.head;r.g.position.copy(c.headC),r.g.position.y-=.3*h,r.g.position.z+=.6*h,r.g.scale.setScalar(Math.min(1,r.s*1.15)*c.headR*2.1),r.g.rotation.set(.06+h*.25+Math.sin(e*1.7)*.025,Math.sin(e*.9)*.09,0),r.g.userData.jaw.rotation.x=.1+c.mouthOpen*.5+Math.sin(e*1.7)*.03;continue}let l=typeof r.anchor=="function"?r.anchor():r.anchor;if(this.clay.anchor(l,ra,eh),r.wing){r.g.position.copy(ra);{let c=r.s,h=this.clay.st.back;this.span=c,r.g.scale.set(c*r.wing*(1+.45*h),c*(1-.3*h),c)}r.g.rotation.set(0,r.wing*(Math.sin(e*4)*.25+s*.8),r.wing*Math.sin(e*4)*.12);continue}if(r.visor){let c=1+.42*this.clay.g.head;r.g.position.set(0,ra.y-.06*c,ra.z-.44*c),r.g.scale.setScalar(r.s>.5?c*1.08:r.s);continue}if(r.keep){r.g.position.copy(ra),r.g.scale.setScalar(r.s),r.g.quaternion.identity();continue}r.f==="cface"&&this.ceyes.includes(r.g)&&(r.blink=e%3.3<.11),eh.lerp(r.lean,r.k).normalize(),r.g.position.copy(ra).addScaledVector(eh,-.06),r.g.quaternion.copy(jM.setFromUnitVectors(KM,eh)),r.g.scale.setScalar(r.s),r.blink&&(r.g.scale.z*=.12),r.f==="flame"&&(r.g.scale.y*=1+Math.sin(e*23)*.18+Math.sin(e*37)*.1)}}};var Bn=new N,hr=new N,t1=new Hn,rh=new N(0,0,1),{lerp:As,clamp:e1,smoothstep:Ro}=ei,ns=20,Co={head:{a:[0,1,0],w:1,r:[0,0,1]},arm:{a:[.98,.1,.12],w:.5,r:[0,1,0]},leg:{a:[.46,-.87,.06],w:.45,r:[0,0,1]},tail:{a:[0,-.3,-.95],w:.5,r:[1,0,0]}};for(let i in Co){let t=Co[i];t.A=new N(...t.a).normalize(),t.U=new N(...t.r).addScaledVector(t.A,-t.A.dot(new N(...t.r))).normalize(),t.V=new N().crossVectors(t.A,t.U)}var Cm=2.45,is=.3,ah=class{constructor(){let t=new Ki(1,36);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Mm(t,1e-4),this.geo=t,this.pos=t.attributes.position.array;let e=this.count=this.pos.length/3;this.rest=new Float32Array(this.pos),this.off=new Float32Array(e*3),this.idx=t.index.array,t.setAttribute("rest",new Ge(this.rest,3)),t.setAttribute("normal",new Ge(new Float32Array(this.pos),3)),this.nor=t.attributes.normal.array,this.limbW=new Float32Array(e*2),t.setAttribute("limb",new Ge(this.limbW,2)),this.reg=new Int8Array(e),this.s=new Float32Array(e),this.cs=new Float32Array(e),this.sn=new Float32Array(e);for(let n=0;n<e;n++){Bn.fromArray(this.rest,n*3);let s=Bn.x<0?-1:1;Bn.x=Math.abs(Bn.x),Xn.forEach((r,a)=>{let o=Co[r],l=Math.acos(e1(Bn.dot(o.A),-1,1));if(l>=o.w)return;let c=Bn.dot(o.U),h=Bn.dot(o.V),d=Math.hypot(c,h)||1;this.reg[n]=a+1,this.s[n]=1-l/o.w,this.cs[n]=d<1e-5?1:c/d,this.sn[n]=h/d,this.limbW[n*2]=(a+1)*(r==="arm"||r==="leg"?s:1),this.limbW[n*2+1]=this.s[n]})}for(let n of["position","normal"])t.attributes[n].setUsage(bo);this.buildNeighbours(),this.mat=fn(vn[0],{sphereRest:!0}),this.lidMat=fn(vn[0]),this.mat.userData.body=1,this.mesh=new se(t,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fur=new Zs(t,gm(this.mat.userData.u),Jc);for(let n=0;n<Jc;n++)this.fur.setMatrixAt(n,new Ee);this.fur.frustumCulled=!1,this.fur.visible=!1,this.mesh.add(this.fur),this.furT=0,this.ch=this.chT=0,this.gk=1,this.box=this.boxT=0,this.dr=this.drT=0,this.headC=new N,this.headR=.47,this.group=new Ye,this.group.add(this.mesh),this.eyes=[-1,1].map(n=>{let s=cf(.17,"#ffb41f",this.lidMat);return this.mesh.add(s),{obj:s,i:this.headVert(1.22,n*.6),s:n}}),this.mouth={obj:Sm(.19),i:this.headVert(1.86,0)},this.mesh.add(this.mouth.obj),this.tips={armR:this.limbVert("arm",1,0,1),armL:this.limbVert("arm",1,0,-1),legR:this.limbVert("leg",.8,0,1),legL:this.limbVert("leg",.8,0,-1),tail:this.limbVert("tail",1,0,1)},this.g=Object.fromEntries(On.map(n=>[n,0])),this.gT={...this.g},this.fist=this.fistT=0,this.jaw=1,this.st=Object.fromEntries(On.map(n=>[n,0])),this.stT={...this.st},this.limb={head:0,armR:0,armL:0,tail:0,legR:0,legL:0},this.list=new Int32Array(e),this.acc=new Float32Array(e*3),this.lut=new Float32Array((ns+1)*13),this.open=this.openT=0,this.mouthOpen=.2,this.reset()}nearest(t,e,n){let s=Math.hypot(t,e,n),r=-9,a=0;for(let o=0;o<this.count;o++){let l=(this.rest[o*3]*t+this.rest[o*3+1]*e+this.rest[o*3+2]*n)/s;l>r&&(r=l,a=o)}return a}limbVert(t,e,n,s=1){let r=Co[t],a=(1-e)*r.w;return Bn.copy(r.A).multiplyScalar(Math.cos(a)).addScaledVector(r.U,Math.sin(a)*Math.cos(n)).addScaledVector(r.V,Math.sin(a)*Math.sin(n)),this.nearest(Bn.x*s,Bn.y,Bn.z)}headVert(t,e){return this.limbVert("head",is+(1-is)*(1-t/Cm),e)}buildNeighbours(){let t=Array.from({length:this.count},()=>new Set);for(let n=0;n<this.idx.length;n+=3){let[s,r,a]=[this.idx[n],this.idx[n+1],this.idx[n+2]];t[s].add(r).add(a),t[r].add(s).add(a),t[a].add(s).add(r)}this.nStart=new Int32Array(this.count+1);let e=[];t.forEach((n,s)=>{this.nStart[s]=e.length;for(let r of n)e.push(r)}),this.nStart[this.count]=e.length,this.nList=new Int32Array(e)}reset(){this.off.fill(0);for(let t of On)this.g[t]=this.gT[t]=this.st[t]=this.stT[t]=0;this.fist=this.fistT=0,this.box=this.boxT=this.dr=this.drT=0,this.ch=this.chT,this.furT=0,this.openT=0,this.build(),this.measure()}setGrow(t,e){for(let n of On)this.gT[n]=this.gk*1.45*(1-Math.exp(-(t[n]||0)/260)),e&&(this.g[n]=this.gT[n]);e&&(this.build(),this.measure())}buildLimb(t){let e=this.g[t],n=1+.42*this.st[t],s=1-.34*this.st[t],r=Co[t],a=this._c||=Array.from({length:ns+1},()=>new N),o=new N,l=new N,c=new N,h=this.lut;for(let d=0;d<=ns;d++){let u=d/ns;if(t==="arm"){let f=(.34+.95*e)*n*(1-.15*this.ch);if(a[d].set(.46+f*(u*.95-u*u*.28),.16-f*(.12*u+.34*u*u)*(1-.75*this.ch),.06+f*.42*u*u),this.dr){let p=this.dr;a[d].x+=p*(.12-.16*u*u)*(1+e*.3),a[d].y+=p*(.1-.16*u),a[d].z+=p*.3*u*u*(1+e)}}else if(t==="leg"){let f=(.7+.9*e-.3*this.ch)*n*(1+.4*this.dr)+.42*this.dr;a[d].set(.28+.1*u+.05*e,-.45-f*u,.02+.1*Math.sin(u*3.14)*e+this.dr*(.3*Math.sin(u*3.6)*(1-u*.55)+.05)),this.dr&&(a[d].x+=this.dr*.09)}else{let f=(.42+1.5*e)*n*(1+.28*this.dr);a[d].set(0,-.28+f*(-.12*Math.sin(u*3.14)+.62*u*u*u),-.36-f*(u-.24*u*u*u))}}for(let d=0;d<=ns;d++){let u=d/ns;o.subVectors(a[Math.min(ns,d+1)],a[Math.max(0,d-1)]).normalize(),l.copy(r.U).addScaledVector(o,-o.dot(r.U)).normalize(),c.crossVectors(o,l);let f;t==="arm"?f=As(.23+.07*e,.14+.05*e,u)+(.05+.09*e+.24*this.fist)*(1-.75*this.dr)*Math.exp(-(((u-.97)/.2)**2))+.05*e*Math.exp(-(((u-.3)/.16)**2))+this.dr*(.1*Math.exp(-(((u-.12)/.18)**2))+.045*Math.exp(-(((u-.6)/.16)**2))-.05*u):t==="leg"?f=As(.29+.1*e,.19+.05*e,Math.min(1,u*1.2))+.04*Math.exp(-(((u-1)/.15)**2))+this.dr*(.07*Math.exp(-(((u-.2)/.22)**2))-.08*Ro(u,.35,.7)):f=As(.3+.07*e+.1*this.dr,.07+.03*e,u**.85),this.ch&&(f=As(f,t==="arm"?.2*(1-u*.55):t==="leg"?As(.16,.055,Math.min(1,u*2.2)):.2*(1-u*.8),this.ch)),f*=As(1,s,Math.min(1,u*2.5)),h.set([a[d].x,a[d].y,a[d].z,o.x,o.y,o.z,l.x,l.y,l.z,c.x,c.y,c.z,f],d*13)}}build(){let{pos:t,rest:e,off:n,reg:s,s:r,cs:a,sn:o,lut:l,g:c}=this,h=[null,"head","arm","leg","tail"],d=1+.05*(c.head+c.arm+c.leg+c.tail),u=c.head,f=this.dr,p=this.ch,_=.47+.2*u+.07*p,m=_*(1-.54*f),g=1+.3*this.st.head,y=1-.26*this.st.head,M=.42+.1*u+m*.86*g+f*(.5+.13*u)-p*.3,v=1.05*c.neck*(1+.5*this.st.neck)*(1+.15*f),A=(.05+.1*c.neck)*(1-.6*this.st.neck),w=.07+.1*u+f*.16+v*(.12+.2*f);M+=v,this.neckL=v,this.headC.set(0,M+f*.1,w),this.headR=_;let x=this.box,b=(P,R,L)=>1+x*(.9/Math.pow(Math.abs(P)**7+Math.abs(R)**7+Math.abs(L)**7,1/7)-1);for(let P=0;P<=4;P++){let R=h[P];P>1&&this.buildLimb(R);for(let L=0;L<this.count;L++){if(s[L]!==P)continue;let O=L*3,F=e[O]<0?-1:1,I=Math.abs(e[O]),D=e[O+1],H=e[O+2],k=x?b(I,D,H):1,Y=I*.55*d*k,X=D*.66*d*k-.02,J=H*(H>0?.56:.5)*d*k;if(D<0&&(Y*=1+.12*-D*(1-f*2.2),J*=1+.1*-D*(1-f*2)),p&&(Y*=1+.16*p,X*=1-.2*p,J*=1+(H>0?.12:.22)*p),f){let ht=Math.exp(-(((D-.38)/.42)**2));Y*=1+.34*f*ht,J*=1+.2*f*ht*(H>0?1:.5),X+=.1*f*Math.max(0,D)}if(P){let ht=r[L],pt,Nt,$,ut;if(P===1){let It=ht<is?0:(ht-is)/(1-is),Ot=Cm*(1-It),xt=Math.atan2(o[L],a[L]),Yt=x?b(Math.sin(Ot)*Math.sin(xt),Math.cos(Ot),Math.sin(Ot)*Math.cos(xt)):1,Ae=Math.sin(Ot)*m*Yt,Ut=Math.exp(-(((Ot-1.72)/.5)**2)-(xt/.72)**2);if(pt=Math.sin(xt)*Ae*1.04*y,Nt=M+Math.cos(Ot)*m*.95*g*Yt-Ut*.03,$=w+Math.cos(xt)*Ae*.98+Ut*(.1+.34*u)*(1-p),pt=Math.abs(pt),ut=Ro(ht,0,is*1.15),v>.01&&ht<is*1.15){let oe=Math.min(1,v*1.6),de=As(ut,Ro(ht,0,is*.62),oe),nt=Math.sin(Math.PI*ut);pt+=Math.abs(Math.sin(xt))*A*nt,$+=Math.cos(xt)*A*nt-nt*v*.16,Y+=(pt-Y)*de,X+=(Nt-X)*ut,J+=($-J)*As(ut,de,.5),t[O]=Y*F+n[O],t[O+1]=X+n[O+1],t[O+2]=J+n[O+2];continue}}else{let Ot=Math.min(1,ht/.74)*ns,xt=Math.min(ns-1,Math.floor(Ot)),Yt=Ot-xt,Ae=xt*13,Ut=mt=>l[Ae+mt]+(l[Ae+13+mt]-l[Ae+mt])*Yt,oe=ht>.74?(ht-.74)/(1-.74)*1.5708:0,de=Ut(12)*(x?1+x*(.92/Math.pow(Math.abs(a[L])**7+Math.abs(o[L])**7,1/7)-1):1),nt=de*Math.cos(oe),_t=de*Math.sin(oe)*(P===4?2.2:P===3?.55:1);pt=Ut(0)+Ut(3)*_t+(Ut(6)*a[L]+Ut(9)*o[L])*nt,Nt=Ut(1)+Ut(4)*_t+(Ut(7)*a[L]+Ut(10)*o[L])*nt,$=Ut(2)+Ut(5)*_t+(Ut(8)*a[L]+Ut(11)*o[L])*nt,P===3&&a[L]>0&&($+=(1-p*.8)*Ro(ht,.55,.78)*a[L]*Math.cos(oe)*(.12+.1*c.leg+.1*f)),ut=Ro(ht,0,.3)}Y+=(pt-Y)*ut,X+=(Nt-X)*ut,J+=($-J)*ut}t[O]=Y*F+n[O],t[O+1]=X+n[O+1],t[O+2]=J+n[O+2]}}this.dirty=!0}normals(){let{pos:t,nor:e,idx:n}=this;e.fill(0);for(let s=0;s<n.length;s+=3){let r=n[s]*3,a=n[s+1]*3,o=n[s+2]*3,l=t[a]-t[r],c=t[a+1]-t[r+1],h=t[a+2]-t[r+2],d=t[o]-t[r],u=t[o+1]-t[r+1],f=t[o+2]-t[r+2],p=c*f-h*u,_=h*d-l*f,m=l*u-c*d;e[r]+=p,e[r+1]+=_,e[r+2]+=m,e[a]+=p,e[a+1]+=_,e[a+2]+=m,e[o]+=p,e[o+1]+=_,e[o+2]+=m}for(let s=0;s<e.length;s+=3){let r=Math.hypot(e[s],e[s+1],e[s+2])||1;e[s]/=r,e[s+1]/=r,e[s+2]/=r}}pick(t){let e=t.origin,n=t.direction,{pos:s,nor:r}=this,a=-1,o=1e9,l=-1,c=.3*.3;for(let h=0;h<this.count;h++){let d=h*3,u=s[d]-e.x,f=s[d+1]-e.y,p=s[d+2]-e.z;if(r[d]*n.x+r[d+1]*n.y+r[d+2]*n.z>.1)continue;let _=u*n.x+f*n.y+p*n.z,m=u*u+f*f+p*p-_*_;m<.0081?_<o&&(o=_,a=h):m<c&&(c=m,l=h)}return a>=0?a:l}partOf(t){if(this.reg[t]===1&&this.s[t]<is*.9)return this.rest[t*3+2]<-.3?"back":"neck";if(!this.reg[t]&&this.rest[t*3+2]<-.35&&this.rest[t*3+1]>-.3)return"back";if(this.reg[t])return Xn[this.reg[t]-1];let e=Math.abs(this.rest[t*3]),n=this.rest[t*3+1],s=this.rest[t*3+2],r={head:n,arm:e,leg:-n,tail:-s};return Xn.reduce((a,o)=>r[o]>r[a]?o:a)}rub(t,e,n,s){let{pos:r,nor:a,off:o,list:l}=this,c=n*n,h=0;for(let d=0;d<this.count;d++){let u=d*3,f=r[u+1]-t.y,p=r[u+2]-t.z,_=f*f+p*p;if(_>c)continue;let m=Math.max(0,1-((r[u]-t.x)**2+_)/c),g=Math.max(0,1-((r[u]+t.x)**2+_)/c);if(!m&&!g)continue;l[h++]=d;let y=m*m,M=g*g,v=Math.max(1,y+M),A=s*(y+M);o[u]+=(y*e.x-M*e.x+a[u]*A)/v,o[u+1]+=((y+M)*e.y+a[u+1]*A)/v,o[u+2]+=((y+M)*e.z+a[u+2]*A)/v;let w=Math.hypot(o[u],o[u+1],o[u+2]),x=.2;if(w>x){let b=(x+(w-x)*.5)/w;o[u]*=b,o[u+1]*=b,o[u+2]*=b}}for(let d=0;d<h;d++){let u=l[d],f=u*3,p=this.nStart[u],_=this.nStart[u+1],m=0,g=0,y=0;for(let A=p;A<_;A++){let w=this.nList[A]*3;m+=o[w],g+=o[w+1],y+=o[w+2]}let M=.3,v=1/(_-p);o[f]+=(m*v-o[f])*M,o[f+1]+=(g*v-o[f+1])*M,o[f+2]+=(y*v-o[f+2])*M}this.need=!0}relax(t){for(let e=0;e<this.off.length;e++)this.off[e]*=1-t;this.need=!0}measure(){let{pos:t}=this,e=0,n=9,s=-9,r=9,a=-9;for(let o=0;o<t.length;o+=3)e=Math.max(e,Math.abs(t[o])),n=Math.min(n,t[o+1]),s=Math.max(s,t[o+1]),r=Math.min(r,t[o+2]),a=Math.max(a,t[o+2]);return this.info={H:s-n,W:e*2,D:a-r,bottom:n,top:s}}anchor(t,e,n){let s=t*3,r=this.limb,a=this.reg[t],o=this.s[t]**1.5,l=this.rest[s]>0?1:-1;if(e.fromArray(this.pos,s),n&&n.fromArray(this.nor,s),a===1)e.y-=.3*o*r.head,e.z+=.6*o*r.head;else if(a===2){let c=(l>0?r.armR:r.armL)*o;e.x-=l*.4*c,e.y+=.3*c,e.z+=.75*c}else if(a===3){let c=(l>0?r.legR:r.legL)*o;e.y+=.3*c,e.z+=.6*c}else a===4&&(e.x+=.8*o*r.tail,e.z+=.15*o*Math.abs(r.tail));return e}face(t,e){this.open+=(this.openT-this.open)*.18;let n=e&&t%3.7<.12?0:1,s=1+.25*this.g.head,r=this.dr<.5&&this.ch<.5;this.mouth.obj.visible=r;for(let a of this.eyes)a.obj.visible=r;for(let a of this.eyes)this.anchor(a.i,Bn,hr),hr.lerp(rh,.4).normalize(),a.obj.position.copy(Bn).addScaledVector(hr,-.045),a.obj.quaternion.setFromUnitVectors(rh,hr),a.obj.scale.setScalar(s),a.obj.userData.lid(this.open*n,a.s);this.anchor(this.mouth.i,Bn,hr),hr.lerp(rh,.35).normalize(),this.mouth.obj.position.copy(Bn),this.mouth.obj.quaternion.copy(t1.setFromUnitVectors(rh,hr)),this.mouth.obj.scale.set((.9+this.open*.2)*this.jaw*s,(.18+this.open*.22+this.mouthOpen*.55)*(.6+this.jaw*.4)*s,s)}update(t,e,n=.016){let s=1-Math.exp(-n*9),r=this.need;for(let l of On){let c=this.stT[l]-this.st[l];Math.abs(c)>.002&&(this.st[l]+=c*s,r=!0);let h=this.gT[l]-this.g[l];Math.abs(h)>5e-4&&(this.g[l]+=h*s,r=!0)}Math.abs(this.fistT-this.fist)>.002&&(this.fist+=(this.fistT-this.fist)*s,r=!0),Math.abs(this.boxT-this.box)>.002&&(this.box+=(this.boxT-this.box)*s,r=!0),Math.abs(this.chT-this.ch)>.002&&(this.ch+=(this.chT-this.ch)*s,r=!0),Math.abs(this.drT-this.dr)>.002&&(this.dr+=(this.drT-this.dr)*s,r=!0);{let l=this.fur.material.userData.u.uLen;l.value+=(this.furT*.21-l.value)*s,this.fur.visible=l.value>.012}r&&(this.need=!1,this.build());let a=this.limb,o=this.mat.userData.u;o.uL1.value.set(a.head,a.armR,a.armL,a.tail),o.uL2.value.set(a.legR,a.legL),this.dirty&&(this.normals(),this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0,this.dirty=!1),this.face(t,e)}};var Pm=new N(-.62,.3,-.72).normalize();function n1(){return new se(new xn(50,48,32),new Ke({side:_n,depthWrite:!1,toneMapped:!1,uniforms:{uN:{value:$c()},s:{value:Pm}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D uN; uniform vec3 s;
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
        gl_FragColor=vec4(c,1.); }`}))}function oh(i,t,e,n,s,r,a,o=5){let l=new Ki(1,o);l.deleteAttribute("uv");let c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=c.getY(h),f=c.getZ(h),_=.55+(sa(d*1.6+i,u*1.6+i,f*1.6+7)*.8+sa(d*4+i,u*7+3,f*4+i)*.28);c.setXYZ(h,d*_*t+s,u*_*e+r,f*_*n+a)}return l.computeVertexNormals(),l}function Im(i,t){let e=n1(),n=new Ws;n.add(e);let s=new or(1024,{type:tn,generateMipmaps:!0,minFilter:vi});new ys(.1,100,s).update(i,n),t.background=s.texture;let r=(b,P,R,L,O,F,I)=>{let D=new se(new gs(R,L),new on({color:new Tt(b).multiplyScalar(P),side:rn,toneMapped:!1}));D.position.set(O,F,I),D.lookAt(0,0,0),n.add(D)};r("#ffe2c4",5,12,7,8,11,14),r("#a9c8ff",3,6,16,-18,7,8),r("#ffb27a",4,5,14,19,6,-4);let a=new Kr(i);t.environment=a.fromScene(n,.01).texture,t.environmentIntensity=.75,t.fog=new Oa("#b58078",14,70);let o=new qr("#ffd9b0",3.1);o.position.set(4,9,7),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=4,o.shadow.bias=-8e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:26});let l=new qr("#ff8a45",3.4);l.position.copy(Pm).multiplyScalar(12),t.add(o,l);let c=new Gr(.01,46,96,40);c.rotateX(-Math.PI/2),c.deleteAttribute("uv");let h=c.attributes.position;for(let b=0;b<h.count;b++){let P=h.getX(b),R=h.getZ(b),L=Math.hypot(P,R);h.setY(b,L>5.5?(sa(P*.35+50,2,R*.35+50)*1.1-.35)*Math.min(1,(L-5.5)/5)-.06:-.06)}c.computeVertexNormals(),c.setAttribute("rest",c.attributes.position);let d=new se(c,fn({a:"#54402f",b:"#98795a",bump:.9,r0:.8,r1:1,crackDark:.35,scale:.16}));d.receiveShadow=!0,t.add(d);let u=[],f=(b,P,R,L)=>{for(let O=0;O<R;O++){let F=(O+L)/R*6.283,I=(O+1+L)/R*6.283,D=.022,H=new Hr,k=D/Math.max(b,.3),Y=D/P;H.absarc(0,0,P-D,F+Y,I-Y,!1),b>0?H.absarc(0,0,b+D,I-k,F+k,!0):H.lineTo(0,0);let X=new to(H,{depth:.16,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:7});X.rotateX(-Math.PI/2),X.translate(0,-.185+(O*37+R*11)%7*.005,0),X.deleteAttribute("uv"),u.push(X)}};f(0,1.25,6,0),f(1.25,2.6,12,.3),f(2.6,4,18,.1),f(4,5.5,24,.4);let p=Kc(u);p.setAttribute("rest",p.attributes.position);let _=new se(p,fn({a:"#6e5f54",b:"#b3a08c",bump:.8,r0:.55,r1:.92,crackDark:.3,scale:.3}));_.receiveShadow=!0,t.add(_);let m=[];for(let b=0;b<15;b++){let P=b/15*6.283+.25,R=8.6+b*53%7*.5,L=1.4+b*29%11*.36;Math.cos(P)>.5||Math.cos(P)<-.9||m.push(oh(b*3.1,1+b%3*.3,L*1.5,1.1,Math.sin(P)*R,L*.35,Math.cos(P)*R,9))}for(let b=0;b<26;b++){let P=b*2.4,R=6.1+b*17%9*.45,L=.14+b*13%7*.05;m.push(oh(b*1.7,L,L*.8,L,Math.sin(P)*R,.05,Math.cos(P)*R,3))}let g=Kc(m);g.setAttribute("rest",g.attributes.position);let y=new se(g,fn({a:"#4f3a33",b:"#9a7663",bump:1.1,r0:.75,r1:1,crackDark:.5,scale:.17}));y.castShadow=y.receiveShadow=!0,t.add(y);let M=[];for(let b=0;b<22;b++){let P=b/22*6.283,R=33+b*7%5*2.4;M.push(oh(b*5.3,6.5,6+b*31%7*1.1,5,Math.sin(P)*R,0,Math.cos(P)*R,10))}let v=Kc(M);v.setAttribute("rest",v.attributes.position),t.add(new se(v,fn({a:"#55383a",b:"#8d6560",bump:1,scale:.05})));let A=[[0,.95],[.98,.95],[1.05,.9],[1.05,.78],[.9,.7],[.82,.3],[.95,.14],[1.15,.08],[1.18,-.1]].map(b=>new rt(...b)),w=new js(A.reverse(),64).toNonIndexed();w.deleteAttribute("uv"),w.computeVertexNormals(),w.setAttribute("rest",w.attributes.position);let x=new se(w,fn({a:"#564a42",b:"#a8988a",bump:.9,r0:.5,r1:.9,crackDark:.5,scale:.4}));return x.castShadow=x.receiveShadow=!0,t.add(x),{key:o,rim:l,pedestal:x}}var lh=class{constructor(t){let e=this.n=900;this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*3),this.s=new Float32Array(e),this.a=new Float32Array(e),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.g=new Float32Array(e),this.sz=new Float32Array(e),this.i=0;let n=new Le;for(let[a,o,l]of[["position",this.p,3],["color",this.c,3],["size",this.s,1],["alpha",this.a,1]])n.setAttribute(a,new Ge(o,l).setUsage(bo));this.mat=new Ke({transparent:!0,depthWrite:!1,blending:_i,uniforms:{h:{value:800}},vertexShader:"attribute float size,alpha; attribute vec3 color; varying vec4 c; uniform float h; void main(){ c=vec4(color,alpha); vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=pow(max(0.,1.-d),1.8); gl_FragColor=vec4(c.rgb*2.2*k*c.a+vec3(k*k*k*c.a),1.); }"}),this.pts=new ka(n,this.mat),this.pts.frustumCulled=!1,t.add(this.pts);let s=oh(4,.16,.16,.16,0,0,0,2);s.setAttribute("rest",s.attributes.position),this.dm=fn({a:"#777",b:"#fff",bump:.8,scale:2}),this.dn=70,this.deb=new Zs(s,this.dm,this.dn),this.deb.castShadow=!0,this.deb.frustumCulled=!1,t.add(this.deb),this.d=Array.from({length:this.dn},()=>({p:new N(0,-9,0),v:new N,r:new Vn,w:0,s:0})),this.rings=Array.from({length:5},()=>{let a=new se(new Gr(.82,1,64),new on({transparent:!0,blending:_i,depthWrite:!1,side:rn,opacity:0}));return a.userData={t:9,d:1,s:1},a.visible=!1,t.add(a),a}),this.o=new Rn;let r=new Ke({transparent:!0,depthWrite:!1,depthTest:!1,blending:_i,side:rn,uniforms:{c:{value:new Tt},k:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k; void main(){ float x=u.x*2.-1., y=(u.y*2.-1.); float w=(1.-x*x); float d=1.-smoothstep(0.,w,abs(y+.35*w-.2)); float a=d*smoothstep(0.,.25,k*1.9-u.x)*(1.-smoothstep(.35,1.,k)); gl_FragColor=vec4((c*2.2+vec3(d*d))*a,1.); }"});this.slashes=Array.from({length:6},()=>{let a=new se(new gs(1,.26),r.clone());return a.visible=!1,a.renderOrder=5,a.userData={t:0},t.add(a),a}),this.si=0}spark(t,e,n=8,s=3,r=.12,a=.6,o=6,l=.5){let c=new Tt(e);for(let h=0;h<n;h++){let d=this.i=(this.i+1)%this.n,u=d*3,f=Math.random()*6.283,p=Math.random()*2-1,_=Math.sqrt(1-p*p),m=s*(.3+Math.random());this.p[u]=t.x,this.p[u+1]=t.y,this.p[u+2]=t.z,this.v[u]=_*Math.cos(f)*m,this.v[u+1]=(p+l)*m,this.v[u+2]=_*Math.sin(f)*m,this.c[u]=c.r,this.c[u+1]=c.g,this.c[u+2]=c.b,this.sz[d]=r*(.5+Math.random()),this.max[d]=this.life[d]=a*(.5+Math.random()),this.g[d]=o}}gather(t,e,n=2,s=1.8){let r=new Tt(e);for(let a=0;a<n;a++){let o=this.i=(this.i+1)%this.n,l=o*3,c=new N().randomDirection(),h=.4;this.p[l]=t.x+c.x*s,this.p[l+1]=Math.max(.05,t.y+c.y*s),this.p[l+2]=t.z+c.z*s;for(let d=0;d<3;d++)this.v[l+d]=(t.getComponent(d)-this.p[l+d])/h;this.c[l]=r.r,this.c[l+1]=r.g,this.c[l+2]=r.b,this.sz[o]=.14,this.max[o]=this.life[o]=h,this.g[o]=0}}ring(t,e,n=3,s=.45,r=!1,a){let o=this.rings.find(l=>!l.visible)||this.rings[0];o.visible=!0,o.position.copy(t),o.material.color.set(e).multiplyScalar(2),o.userData={t:0,d:s,s:n},r?o.rotation.set(-Math.PI/2,0,0):a&&o.quaternion.copy(a.quaternion)}slash(t,e,n,s,r){let a=this.slashes[this.si=(this.si+1)%6];a.visible=!0,a.position.copy(t),a.quaternion.copy(r.quaternion),a.rotateZ(-n),a.scale.set(s,s,1),a.material.uniforms.c.value.set(e),a.userData.t=0}burst(t,e,n=40){this.dm.userData.u.uB.value.set(e),this.dm.userData.u.uA.value.set(e).multiplyScalar(.35);for(let s=0;s<this.dn;s++){let r=this.d[s];if(s>=n){r.s=0;continue}r.p.copy(t).add(new N().randomDirection().multiplyScalar(.6)),r.v.randomDirection().multiplyScalar(3+Math.random()*5),r.v.y=Math.abs(r.v.y)+2,r.w=4+Math.random()*10,r.s=.5+Math.random()*1.7}}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.a[e]=0,this.s[e]=0;continue}this.life[e]-=t;let n=e*3,s=Math.max(0,this.life[e]/this.max[e]);this.v[n+1]-=this.g[e]*t,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.p[n+1]<.03&&this.g[e]>0&&(this.p[n+1]=.03,this.v[n+1]*=-.45),this.a[e]=s,this.s[e]=this.sz[e]*(.4+s*.6)}for(let e of Object.values(this.pts.geometry.attributes))e.needsUpdate=!0;this.d.forEach((e,n)=>{e.s>0&&(e.v.y-=14*t,e.p.addScaledVector(e.v,t),e.p.y<.08&&(e.p.y=.08,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w*=.6,e.s-=t*1.2),e.r.x+=e.w*t,e.r.y+=e.w*t*.7),this.o.position.copy(e.p),this.o.rotation.copy(e.r),this.o.scale.setScalar(Math.max(1e-4,e.s)),this.o.updateMatrix(),this.deb.setMatrixAt(n,this.o.matrix)}),this.deb.instanceMatrix.needsUpdate=!0;for(let e of this.slashes)e.visible&&(e.userData.t+=t/.24,e.material.uniforms.k.value=e.userData.t,e.userData.t>=1&&(e.visible=!1));for(let e of this.rings)if(e.visible){let n=e.userData;n.t+=t;let s=n.t/n.d;if(s>=1){e.visible=!1;continue}e.scale.setScalar(.2+n.s*(1-(1-s)**3)),e.material.opacity=(1-s)*.9}}};var dn={tap:{name:"\u304B\u305F\u304F",move:"\u308C\u3093\u3060\u30D1\u30F3\u30C1",how:"\u308C\u3093\u3060\u3067 \u30BF\u30C3\u30D7\uFF01",color:"#ffb070"},zig:{name:"\u3051\u3092\u306F\u3084\u3059",move:"\u3044\u306A\u305A\u307E",how:"\u30AE\u30B6\u30AE\u30B6\u306B \u3046\u3054\u304B\u305B\uFF01",color:"#ffe95a"},circ:{name:"\u307F\u304C\u304F",move:"\u305F\u3064\u307E\u304D",how:"\u307E\u308B\u304F \u3050\u308B\u3050\u308B\uFF01",color:"#7df0c8"},hold:{name:"\u305F\u3081\u308B",move:"\u306F\u3069\u3046\u307B\u3046",how:"\u304A\u3057\u3063\u3071\u306A\u3057 \u2192 \u306F\u306A\u305B\uFF01",color:"#b58cff"}},ch=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},hh=class{constructor(t){this.emit=t,this.loose=!1,this.reset(0,0)}reset(t,e){this.p=[t,e],this.c=[t,e],this.path=0,this.chords=[],this.h=null,this.newLoop(),this.hx=t,this.hy=e,this.hold=0,this.moved=!1}newLoop(){this.turn=0,this.area=0,this.peri=0}move(t,e,n){Math.hypot(t-this.hx,e-this.hy)>12&&(this.hx=t,this.hy=e,this.hold=0,this.moved=!0);let s=Math.max(7,n*.022),r=t-this.p[0],a=e-this.p[1],o=Math.hypot(r,a);if(o<s)return;let l=Math.atan2(a,r),c=this.p[0]-this.c[0],h=this.p[1]-this.c[1],d=Math.hypot(c,h);if(this.h!==null){let f=Math.atan2(Math.sin(l-this.h),Math.cos(l-this.h));Math.abs(f)>1.9||this.turn*f<0&&Math.abs(f)>.5?this.newLoop():this.turn+=f}if(this.h=l,this.peri+=o,this.area+=(this.p[0]*e-t*this.p[1])/2,this.peri===o&&(this.lx=this.p[0],this.ly=this.p[1]),Math.abs(this.turn)>5.6){let f=Math.abs(this.area+(t*this.ly-this.lx*e)/2),p=12.57*f/(this.peri*this.peri)>.5&&this.peri>n*.3;if(this.newLoop(),p){this.chords=[],this.c=[t,e],this.path=0,this.emit("circ"),this.p=[t,e];return}}if(d>s*1.5&&(c*r+h*a)/(d*o)<(this.loose?.45:.2)||d>n*.45){let f=d/Math.max(1,this.path)>(this.loose?.93:.86),p=Math.atan2(h,c);if(f&&d>n*.06){let _=this.chords,m=_.length,g=m?Math.sign(Math.sin(p-_[m-1].a)):0;_.push({a:p,side:g,l:d,x:(this.p[0]+this.c[0])/2,y:(this.p[1]+this.c[1])/2}),_.length>4&&_.shift();let y=_.length,M=_[y-1],v=_[y-2],A=_[y-3];y>=4&&ch(M.a,v.a)>.5&&ch(v.a,A.a)>.5&&M.side!==v.side&&ch(M.a,A.a)<.6?(this.chords=_.slice(this.loose?-2:-1),this.emit("zig")):this.loose&&y>=4&&this.drift(_)>.36?(this.chords=_.slice(-3),this.emit("zig")):(!v||ch(M.a,v.a)<=.5)&&this.emit("line",p)}this.c=[this.p[0],this.p[1]],this.path=0}this.path+=o,this.p=[t,e]}drift(t){let e=t[0],n=t[t.length-1],s=n.x-e.x,r=n.y-e.y,a=t.reduce((o,l)=>o+l.l,0)/t.length;return Math.abs(-Math.sin(e.a)*s+Math.cos(e.a)*r)/a}tick(t){this.hold+=t}};var Se,Rs,uh,fh,Po,oa=0,la=0,ur="calm",Lm=!1,ff=[0,2,4,7,9],je=i=>440*2**(i/12);function dh(){if(Se){Se.state!=="running"&&Se.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Se=new i,Se.resume();let t=Se.createDynamicsCompressor();t.connect(Se.destination),Rs=Se.createGain(),Rs.gain.value=Lm?0:.7,Rs.connect(t),uh=Se.createBuffer(1,Se.sampleRate,Se.sampleRate);let e=uh.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=Se.createBufferSource();n.buffer=uh,n.loop=!0,Po=Se.createBiquadFilter(),Po.type="bandpass",Po.Q.value=1.3,fh=Se.createGain(),fh.gain.value=0,n.connect(Po).connect(fh).connect(Rs),n.start(),la=Se.currentTime+.1}function Dm(i){Lm=i,Rs&&Rs.gain.setTargetAtTime(i?0:.7,Se.currentTime,.03)}function Nm(i){Se&&(i?Se.suspend():Se.resume())}function ca(i){ur=i}function ss(i,t=0){if(!Se)return;let e=Se.currentTime;fh.gain.setTargetAtTime(Math.min(.42,i*.3),e,.025),Po.frequency.setTargetAtTime(500+t*500+Math.min(2600,i*1700),e,.04)}function ye(i,{t=0,d:e=.2,g:n=.2,type:s="sine",to:r,a=.004}={}){if(!Se)return;let o=Se.currentTime+t,l=Se.createOscillator(),c=Se.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+a),c.gain.exponentialRampToValueAtTime(8e-4,o+e),l.connect(c).connect(Rs),l.start(o),l.stop(o+e+.02)}function Mn({t:i=0,d:t=.15,g:e=.3,f:n=1e3,to:s,type:r="lowpass",q:a=.7}={}){if(!Se)return;let o=Se.currentTime+i,l=Se.createBufferSource(),c=Se.createBiquadFilter(),h=Se.createGain();l.buffer=uh,l.loop=!0,c.type=r,c.Q.value=a,c.frequency.setValueAtTime(n,o),s&&c.frequency.exponentialRampToValueAtTime(s,o+t),h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(8e-4,o+t),l.connect(c).connect(h).connect(Rs),l.start(o,Math.random()*.5),l.stop(o+t+.02)}var Ft={tick(i){let t=ff[i%5]+12*(Math.floor(i/5)%3)-5;ye(je(t+12),{d:.16,g:.11,type:"triangle"}),ye(je(t+24),{d:.08,g:.04})},level(i){[0,4,7,12,16].forEach((t,e)=>ye(je(t+i*2-2),{t:e*.05,d:.35,g:.16,type:"triangle"})),Mn({d:.5,g:.12,f:3e3,to:9e3,type:"highpass"}),ye(90,{d:.35,g:.5,to:40})},rare(){[0,7,12,16,19,24,28].forEach((i,t)=>{ye(je(i),{t:t*.07,d:.7,g:.16,type:"triangle"}),ye(je(i+12),{t:t*.07+.02,d:.5,g:.06,type:"sawtooth"})}),ye(60,{d:.9,g:.6,to:30})},charge(i){ye(je(-5+i*5),{d:.25,g:.2,type:"square"}),ye(je(7+i*5),{t:.05,d:.3,g:.13,type:"triangle"})},swing(){Mn({d:.22,g:.3,f:500,to:3500,type:"bandpass",q:1.5})},hit(i=1){Mn({d:.13+i*.06,g:.5,f:2500+i*600,to:200}),ye(170,{d:.18+i*.07,g:.65,to:38}),ye(320,{d:.06,g:.2,type:"square",to:90})},flurry(i){Mn({d:.07,g:.3,f:3e3,to:400}),ye(150+i%8*28,{d:.09,g:.35,to:60})},counter(){[1200,1830,2710].forEach(i=>ye(i,{d:.9,g:.09})),this.hit(3)},hurt(){ye(220,{d:.35,g:.35,type:"sawtooth",to:60}),Mn({d:.25,g:.45,f:900,to:100})},dodge(){Mn({d:.2,g:.35,f:900,to:5200,type:"bandpass",q:1.2}),ye(500,{d:.14,g:.08,to:1100})},clang(){[1900,2850].forEach(i=>ye(i,{d:.12,g:.06,type:"square"})),Mn({d:.04,g:.15,f:5e3,type:"highpass"})},brk(){Mn({d:.35,g:.5,f:6e3,to:400}),[0,7,12].forEach((i,t)=>ye(je(i+7),{t:t*.04,d:.3,g:.13,type:"triangle"}))},piyo(){[0,.16,.42].forEach(i=>{ye(2100,{t:i,d:.09,g:.2,to:3300}),ye(3100,{t:i+.07,d:.08,g:.16,to:2300})})},orb(i){ye(je(ff[i%5]+12*Math.floor(i/5)),{d:.18,g:.14,type:"triangle"})},strike(i,t,e){let n={arm:190,leg:150,tail:120,head:95}[i];Mn({d:e?.2:.09,g:e?.55:.36,f:e?3800:2600,to:220}),ye(n+t%6*9,{d:e?.26:.12,g:e?.65:.42,to:40})},tele(i){if(i==="U")ye(95,{d:.5,g:.35,type:"sawtooth",to:55,a:.05}),Mn({d:.45,g:.25,f:250,q:2});else{let t=i==="L"?10:3;ye(je(t),{d:.12,g:.16,type:"square"}),ye(je(t),{t:.14,d:.12,g:.16,type:"square"})}},warn(){ye(je(3),{d:.12,g:.16,type:"square"}),ye(je(3),{t:.16,d:.12,g:.16,type:"square"})},now(){ye(je(19),{d:.14,g:.2,type:"triangle"})},roar(i){ye(i?75:130,{d:i?1.1:.6,g:.4,type:"sawtooth",to:i?42:70,a:.06}),Mn({d:i?1.1:.6,g:.35,f:400,to:150,q:3})},boom(){Mn({d:1.1,g:.8,f:1800,to:50}),ye(110,{d:1,g:.8,to:24})},win(){[0,0,0,5,9,12].forEach((i,t)=>{let e=[0,.12,.24,.36,.5,.64][t];ye(je(i),{t:e,d:t===5?.9:.16,g:.17,type:"square"}),ye(je(i-5),{t:e,d:t===5?.9:.16,g:.1,type:"triangle"})})},lose(){[0,-2,-4,-7].forEach((i,t)=>ye(je(i-5),{t:t*.2,d:.4,g:.18,type:"triangle"}))},tap(){ye(je(7),{d:.09,g:.18,type:"triangle",to:je(14)})},stamp(){ye(140,{d:.14,g:.55,to:50}),Mn({d:.07,g:.35,f:2200})}},i1={calm:[0,,,,0,,,,-5,,,,-3,,,,],battle:[0,,0,,3,,0,,5,,3,,-2,,-2,0],boss:[0,0,,0,1,,0,,0,0,,0,-4,,-2,,]};function Um(){if(!Se||Se.state!=="running")return;let i=ur==="calm"?100:ur==="boss"?148:136,t=60/i/4;for(la<Se.currentTime-.3&&(la=Se.currentTime);la<Se.currentTime+.12;){let e=oa%16,n=Math.max(0,la-Se.currentTime),s=i1[ur][e];s!==void 0&&ye(je(s-36),{t:n,d:t*1.8,g:ur==="calm"?.13:.2,type:ur==="calm"?"triangle":"sawtooth"}),ur==="calm"?([0,3,6,10,13].includes(e)&&ye(je(ff[(oa*7+(oa>>4))%5]-12+e%2*12),{t:n,d:.3,g:.05}),e%8===4&&Mn({t:n,d:.05,g:.05,f:5e3,type:"highpass"})):([0,6,8,11].includes(e)&&(ye(105,{t:n,d:.2,g:.45,to:42}),Mn({t:n,d:.04,g:.12,f:900})),(e===4||e===12)&&Mn({t:n,d:.13,g:.16,f:1800,type:"bandpass"}),e%2===0&&Mn({t:n,d:.03,g:.05,f:7e3,type:"highpass"}),oa%64>=32&&e%4===2&&ye(je([0,3,7,10][(oa>>2)%4]-0),{t:n,d:.15,g:.045,type:"square"})),la+=t,oa++}}var ft=i=>document.getElementById(i),Gt=(i,t,e)=>new N(i,t,e),{clamp:zn,lerp:Ue}=ei,If=new URLSearchParams(location.search).has("dev"),Fm=["\u30C8\u30B2\u30C9\u30F3","\u30C4\u30F3\u30AC\u30FC","\u30CF\u30EA\u30B4\u30F3","\u30AC\u30B7\u30AC\u30B7","\u30CE\u30D3\u30ED\u30F3","\u30CB\u30E7\u30ED\u30AC","\u30BF\u30EF\u30B4\u30F3","\u30C9\u30C3\u30B7\u30F3","\u30BA\u30E2\u30E2","\u30C7\u30AB\u30DC\u30F3","\u30DE\u30EB\u30DD\u30F3","\u30DD\u30E8\u30BF","\u30B4\u30EF\u30C3\u30C1","\u30D3\u30EA\u30AC\u30F3","\u30E2\u30AF\u30BE\u30FC"],Wm="surisuri-monster",fe={best:0,zukan:[],mats:["clay"],sp:[]};try{fe={...fe,...JSON.parse(localStorage.getItem(Wm)||"{}")}}catch{}var Ti=()=>{try{localStorage.setItem(Wm,JSON.stringify(fe))}catch{}},pr=ft("c"),bn=new zc({canvas:pr,antialias:!0,powerPreference:"high-performance"});bn.toneMapping=ir;bn.toneMappingExposure=.92;bn.shadowMap.enabled=!0;bn.shadowMap.type=er;var pn=new Ws,$t=new Dn(42,1,.1,120),fa=new Xc(bn,new Qe(4,4,{type:tn,samples:4})),r1=new ea(new rt(4,4),.18,.5,1.6);fa.addPass(new qc(pn,$t));fa.addPass(r1);fa.addPass(new Yc);var _h=2;function Lf(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,[1.25,1.5,2][_h]);bn.setPixelRatio(e),bn.setSize(i,t,!1),fa.setPixelRatio(e),fa.setSize(i,t),$t.aspect=i/t,$t.updateProjectionMatrix(),Pt&&(Pt.mat.uniforms.h.value=t*e*1.3)}var Th=Im(bn,pn),Pt=new lh(pn),at=new ah,da=new ih(at),qn=at.group;pn.add(qn);addEventListener("resize",Lf);Lf();var Ie=0,wf=1,gh=0,vh=0,Ne=0,Ls=0,Ef=new Set,Ds={out:i=>1-(1-i)**3,in:i=>i*i*i,io:i=>i*i*(3-2*i),back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2,lin:i=>i},wi=(i,t,e=Ds.io)=>new Promise(n=>{let s={t:0,d:i,f:r=>t(e(r)),r:n};Ef.add(s)}),fr=i=>wi(i,()=>{}),yh=i=>{vh=Math.max(vh,i)},os=(i,t)=>{wf=i,gh=t},In=i=>{try{navigator.vibrate?.(i)}catch{}};function Yn(i=.7,t="#fff"){let e=ft("flash");e.style.transition="none",e.style.background=t,e.style.opacity=i,e.offsetWidth,e.style.transition="opacity .35s",e.style.opacity=0}function Zn(i,t="#ffd23c",e=1.2,n=""){let s=document.createElement("span");if(s.textContent=i,s.style.color=t,ft("call").style.fontSize=`min(${Math.min(14.5,84/[...i].length)}vw, 19vh, 104px)`,s.style.setProperty("--d",e+"s"),n){let r=document.createElement("small");r.textContent=n,s.append(r)}ft("call").replaceChildren(s),s.onanimationend=()=>s.remove()}var df=Gt(0,0,0);function Is(i){return df.copy(i).project($t),[(df.x*.5+.5)*innerWidth,(-df.y*.5+.5)*innerHeight]}function Xe(i,t,e=""){let[n,s]=Is(i),r=document.createElement("div");r.className="n "+e,r.textContent=t,r.style.left=zn(e==="tip"?innerWidth/2:n+(Math.random()-.5)*70,60,innerWidth-60)+"px",r.style.top=zn(s+(Math.random()-.5)*60,110,innerHeight-90)+"px",ft("nums").append(r),r.onanimationend=()=>r.remove(),ft("nums").childElementCount>26&&ft("nums").firstChild.remove()}var Ve=(i,t=!0)=>ft(i).classList.toggle("hide",!t);function Ai(i,t="52%"){i&&(ft("hintT").textContent=i,ft("hint").style.top=t,ft("hint").style.left=we==="sculpt"&&$t.aspect>1?"35%":"50%"),Ve("hint",!!i),ft("near").style.opacity=i?0:1}var we="title",V={stage:0,lv:0,power:0,mat:0,name:"",shot:"",exp:0,sp:"egg",parts:{head:0,arm:0,leg:0,tail:0},sh:{},tech:{}},Q={pos:Gt(0,2,0),yaw:0,yawT:0,sq:0,sqV:0,scale:1,tilt:0,roll:0,jig:Gt(0,0,0)},kt=null,st={home:Gt(.55,0,-2.5),pos:Gt(0,0,0),sq:0,sqV:0,lean:0,arms:0,yaw:0,hit:0,red:0,kx:0,crouch:0,roll:0,turn:0,armS:0,scale:1},hn={az:0,el:.12,dist:7,look:Gt(0,1.7,0)},Cs={az:0,el:.12,dist:7,look:Gt(0,1.7,0),k:3};function Vi(i,t,e,n,s,r,a=3,o){Object.assign(Cs,{az:i,el:t,dist:e,k:a}),Cs.look.set(n,s,r),o&&(Object.assign(hn,{az:i,el:t,dist:e}),hn.look.copy(Cs.look))}var Lo=(i,t)=>Math.max(i,t/Math.min($t.aspect,1.5));function Df(i,t=!0){kt&&pn.remove(kt.group),kt=wm(i%th.length),pn.add(kt.group),kt.group.visible=!0,kt.inner.visible=!0,st.pos.set(t?.9:st.home.x,0,t?-4.6:st.home.z),st.scale=1,st.lean=st.arms=st.hit=st.red=st.kx=st.crouch=st.roll=st.turn=st.armS=0;let e=Math.floor(i/th.length),n=[["\u307F\u305A","zig","#5fa8ff"],["\u3044\u308F","hold","#b3a899"],["\u3069\u304F","circ","#c07bff"],["\u3084\u307F","hold","#77708c"],["\u307B\u306E\u304A","circ","#ff7a55"]],s=n.findIndex(a=>a[0]===kt.def.el),r=n[(s+e)%5];return kt.el=r[0],kt.elT=r[1],kt.mat.color.set(e%5?r[2]:"#fff"),kt.label=(e%5?r[0]+"\u306E ":"")+kt.def.name+(e>=5?" "+"\u2161\u2162\u2163\u2164"[Math.min(3,Math.floor(e/5)-1)]:""),kt.group.children[0].scale.setScalar(kt.def.size*(1+Math.min(e,20)*.012)),kt}function Xm(){Kt.on=!1,kn.visible=!1,qn.visible=!0,we="title",ca("calm"),at.reset(),fe.run?m0():(a1(),V.mat=3),at.openT=1,ft("play").textContent=fe.run?"\u3064\u3065\u304D\u304B\u3089":"\u3042\u305D\u3076",ft("fresh").style.display=fe.run?"":"none",Df(Math.floor(Math.random()*5));{let i=Math.min(1,2.5/(at.info.H+(V.sp==="dragon"&&V.age>1?1:0)));Q.scale=i*($t.aspect>1.15?1:.85)}bh(!0),Q.yaw=0,Q.tilt=Q.roll=0,Th.pedestal.position.y=0,["sculpt","battle","result","zukan","waza","ask","pick","hint"].forEach(i=>Ve(i,!1)),Ve("title"),ft("best").textContent=fe.run?`${fe.run.name} Lv.${fe.run.lv}\u30FB${fe.run.stage}\u305F\u3044 \u3052\u304D\u306F`:"",Vi(...qm(),2,!0)}var qm=()=>$t.aspect>1.15?[.1,.1,6.9,-1.35,1.75,0]:[.1,.1,Lo(6.8,4.1),0,1.95,0];function a1(){V.sp="dragon",V.lv=50,V.age=3,V.parts={head:400,arm:400,leg:400,tail:480,neck:230,back:420},V.sh=Uf(),V.tech={...Ff(),tap:260},da.set("dragon",3),at.furT=0,at.setGrow(V.parts,!0)}var dt={on:!1,unit:0,n:0,resolve:null,part:"head",sp:"",done:0},Ym=18,pa=i=>16+1.1*i,o1=i=>i?34:18,Nf=[8,20,35,60],l1=[[90,7],[75,6],[60,5],[47,4],[35,3],[22,2],[14,1],[1,0]],c1=i=>l1.find(t=>i>=t[0])[1],Uf=()=>Object.fromEntries(On.map(i=>[i,[0,0]])),Ff=()=>({tap:0,zig:0,circ:0,hold:0}),Zm=()=>Kt.on?{...Kt.st}:{long:Xn.reduce((i,t)=>i+V.sh[t][0],0),wide:Xn.reduce((i,t)=>i+V.sh[t][1],0),...V.tech},Ah=()=>{let i=Zm();if(!Kt.on&&V.birth)for(let t in i)i[t]+=(V.birth[t]||0)*3;return i},pf=i=>1-Math.exp(-i/220),Of=()=>({hard:pf(V.tech.tap||0),shine:pf(V.tech.circ||0),aura:pf(V.tech.hold||0),mecha:V.sp==="mecha",dragon:V.sp==="dragon",chick:V.sp==="egg"}),hi=i=>{let[t,e]=V.sh[i];return(t-e)/(t+e+5)},Tf=i=>{let t=hi(i);return t>.3?"\u306A\u304C\u3044":t<-.3?"\u3075\u3068\u3044":""},Ei=i=>Math.floor(Math.sqrt(Math.max(0,V.parts[i]-2)/3.2)),h1=i=>{let t=Ei(i),e=n=>2+3.2*n*n;return zn((V.parts[i]-e(t))/(e(t+1)-e(t)),0,1)},Rh=()=>Object.fromEntries(On.map(i=>[i,Ei(i)]));function Bf(){let i=Rh(),t=(yn[V.sp]?.spd||1)-1,e=hi("leg"),n=Math.min(.42,.036*i.back)*(1+.25*hi("back"));return{fly:n,jump:zn(.6+Math.min(.25,.022*i.leg)+.16*e,.5,1)+n,side:zn(.5+Math.min(.18,.016*i.tail)+.1*hi("tail")+t*.4,.44,.85),see:zn(.24+Math.min(.12,.012*i.neck)+.04*hi("neck"),.22,.4),guard:.45-.2*Math.max(0,-e)}}var ph=i=>i.toFixed(2)+"\u3073\u3087\u3046",u1={head:()=>"\u305F\u3066\u306E \u3053\u3046\u3052\u304D\u304C \u3064\u3088\u304F\u306A\u308B",arm:()=>"\u3088\u3053\u306E \u3053\u3046\u3052\u304D\u304C \u3064\u3088\u304F\u306A\u308B",neck:i=>`\u307F\u304D\u308A ${ph(i.see)}\u30FB\u305D\u3060\u3064\u3068 \u307F\u304D\u308A\u3084\u3059\u3044`,back:i=>`\u306F\u306D\uFF1A\u30B8\u30E3\u30F3\u30D7\u3067 \u3046\u304F \u3058\u304B\u3093 +${ph(i.fly)}`,leg:i=>`\u30B8\u30E3\u30F3\u30D7 ${ph(i.jump)}\u30FB${hi("leg")<-.3?"\u3075\u3068\u3044\u8DB3\u306F \u30AC\u30FC\u30C9\u304C \u304B\u305F\u3044":"\u306A\u304C\u3044\u307B\u3069 \u3068\u3079\u308B"}`,tail:i=>`\u3088\u3053\u3088\u3051 ${ph(i.side)}\u30FB\u305D\u3060\u3064\u3068 \u306A\u304C\u304F \u3088\u3051\u308B`},Mh=fn({a:"#d9c6a0",b:"#fff4d8",bump:.25,r0:.3,r1:.5,crackDark:0,coat:.5,scale:.9}),kn=(()=>{let i=[];for(let n=0;n<=40;n++){let s=n/40*Math.PI;i.push(new rt(Math.sin(s)*(.86-.13*-Math.cos(s)),-Math.cos(s)*1.12))}let t=new js(i,48);t.setAttribute("rest",t.attributes.position);let e=new se(t,Mh);return e.castShadow=!0,e.visible=!1,pn.add(e),e})(),Om=["#c8553a","#3f7fb5","#5c9a3c","#8a55b0","#d39a22"],Kt={on:!1,k:0,wob:0,r:null,st:{},pend:0,last:"wide"},$m=()=>({long:0,wide:0,tap:0,zig:0,circ:0,hold:0});async function f1(){Object.assign(Kt,{on:!0,k:0,wob:0,st:$m(),pend:0,last:"",rec:[]}),ma();for(let i of ft("how").children)i.classList.remove("on");qn.visible=!1,kn.visible=!0,kn.scale.setScalar(1),Mh.userData.u.uA.value.set(Om[Math.floor(Math.random()*Om.length)]),Mh.userData.u.uB.value.set("#fff1d2"),ft("sculpt").classList.add("egg"),Ai(`\u305F\u307E\u3054\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3055\u308F\u308A\u304B\u305F\u3067 \u3051\u3044\u3068\u3046\u304C \u304B\u308F\u308B`,$t.aspect>1?"46%":"45%"),await new Promise(i=>Kt.r=i),Ai(""),Ch(Kt.last||"wide",0),p1(),os(.35,.5),Yn(1),Ft.boom(),Ft.rare(),Ne=.5,In([40,30,90]),Pt.burst(kn.position,"#fff1d2",46),Pt.spark(kn.position,"#ffe9a8",130,8,.22,1,4),Pt.ring(kn.position,"#ffe9a8",5,.6,!1,$t),kn.visible=!1,qn.visible=!0,Kt.on=!1,at.openT=1,at.mouthOpen=1;{Ft.piyo();let i=yn[sh(Ah())[0][0]].name;Zn("\u3046\u307E\u308C\u305F\uFF01","#ffd23c",1.9,`${i}\u306E \u305D\u3057\u3064\u304C \u3042\u308B \u3072\u3088\u3053`)}Q.sqV+=9,await wi(.7,i=>{Q.scale=Ue(.35,1,i)},Ds.back),Q.scale=1,at.mouthOpen=.1,ft("sculpt").classList.remove("egg")}function Ch(i,t){if(i==="zig"||i==="circ"){for(let n of Kt.rec||[])Ie-n.t<1.5&&(Kt.st[n.k]-=n.v,Kt.st[i]+=n.v);Kt.rec=[]}else(i==="long"||i==="wide")&&(Kt.rec||=[]).push({k:i,v:Kt.pend,t:Ie});Kt.st[i]+=Kt.pend+t,Kt.pend=0,Kt.last=i;let e={long:"#58d8ff",wide:"#ff8a2a"}[i]||dn[i].color;Pt.ring(kn.position,e,1.9,.3,!1,$t),Pt.spark(kn.position.clone().add(Gt(0,0,.9)),e,10,4,.14,.5,2);for(let n of ft("how").children)n.classList.toggle("on",n.dataset.g===i)}function d1(i,t){Ch(i==="line"?Math.abs(Math.sin(t))>.707?"long":"wide":i,0)}function p1(){let i=Object.values(Kt.st).reduce((t,e)=>t+e,0)||1;V.birth=Object.fromEntries(Object.entries(Kt.st).map(([t,e])=>[t,e/i*10])),Kt.on=!1,Jm(),ma()}function Jm(){let i=V.birth||$m();for(let t of Xn)V.parts[t]=4,V.sh[t]=[i.long/4,i.wide/4],at.stT[t]=hi(t);for(let t of["tap","zig","circ","hold"])V.tech[t]=i[t];at.setGrow(V.parts),V.sp="",Ns(!0)}function Ph(i){if(!Kt.on||Kt.k>=1)return;let t=Math.floor(Kt.k*5);Kt.k=Math.min(1,Kt.k+i),Kt.wob+=i*3;let e=Mh.userData.u;e.uHard.value=Kt.k*.95,e.uC.value.set("#ffb52e").multiplyScalar(Kt.k**3*5),Ai(""),Math.floor(Kt.k*5)>t&&(Ft.clang(),Ft.tick(t*2),Ne=Math.max(Ne,.1+t*.03),In(20),Pt.spark(kn.position.clone().add(Gt(0,.2,.8)),"#fff1d2",14,4,.12,.5,8),Kt.wob+=.5),Kt.k>=1&&Kt.r()}async function m1(i){we="sculpt",ca("calm"),["title","result","battle"].forEach(t=>Ve(t,!1)),Df(V.stage),at.openT=1,at.mouthOpen=0,i&&(at.reset(),V.lv=1,V.power=0,V.mat=0,V.exp=Ym,V.parts=Object.fromEntries(On.map(t=>[t,0])),V.sh=Uf(),V.tech=Ff(),dt.sp="",Ns(!0),ia(at.mat,vn[0],1),ia(at.lidMat,vn[0],1)),Q.yaw=Q.yawT=0,Q.tilt=Q.roll=0,Q.scale=1,at.measure(),bh(!0),Th.pedestal.position.y=0,Vi(...kf(),3.5),ft("foeName").textContent=kt.label,ft("weakT").textContent=Ts[kt.def.weak].name,ft("elT").textContent=kt.el,ft("elM").textContent=dn[kt.elT].move,Object.assign(dt,{on:!0,unit:0,n:0,done:0,pend:0,cur:"",max:V.exp,rubbed:!1}),Do(i?"arm":kt.def.weak),ma(),Ve("sculpt"),i&&(dt.on=!1,await f1(),dt.on=!0,No(),j.onClay=!1),Ai(i?`\u3059\u304D\u306A \u3068\u3053\u308D\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3046\u3054\u304B\u3057\u304B\u305F\u3067 \u308F\u3056\u304C \u304B\u308F\u308B`:"\u3082\u3063\u3068 \u305D\u3060\u3066\u3088\u3046\uFF01",$t.aspect>1?"36%":"45%"),await new Promise(t=>dt.resolve=t),dt.on=!1,ss(0),Ai(""),Ve("sculpt",!1)}var kf=()=>{let i=at.info,t=V.sp==="dragon"?1:0,e=Math.max(0,i.H+t*.75-2.2),n=1+Math.max(e*.2,(Math.max(i.W,Rh().back?da.span*3.9*(1+.4*at.st.back):0)-2.9)*.16,0);return[0,.13,Lo(7.4,5.1)*n,($t.aspect>1?1.15:0)*n,($t.aspect<1?1.74:1.55)+e*.4,0]};function bh(i){let t=.95-at.info.bottom*Q.scale;i?Q.pos.set(0,t,0):Q.pos.y+=(t-Q.pos.y)*.15}function Do(i,t=!0){dt.part=i,t&&(Q.yawT=Ts[i].yaw);for(let e of ft("parts").children)e.classList.toggle("on",e.dataset.p===i)}var g1={long:"\u305D\u3063\u3066 \u3053\u3059\u308B",wide:"\u3088\u3053\u304E\u3063\u3066 \u3053\u3059\u308B",tap:"\u30C8\u30F3\u30C8\u30F3 \u30BF\u30C3\u30D7",zig:"\u30AE\u30B6\u30AE\u30B6\u306B \u3053\u3059\u308B",circ:"\u3050\u308B\u3050\u308B \u3053\u3059\u308B",hold:"\u306A\u304C\u304A\u3057"};function zf(){let i=fe.goal,t=Ah(),e=Object.values(t).reduce((r,a)=>r+a,0),n=i&&yn[i],s="";n&&(s=e<.02?Object.keys(n.r)[0]:uf(i,t)),ft("goal").classList.toggle("set",!!n),ft("goalT").textContent=n?"\u3081\u3056\u3059 "+n.name:"\u3081\u3056\u3059 \u3051\u3044\u3068\u3046\u3092 \u3048\u3089\u3076",ft("goalN").textContent=n?`\u3064\u304E\u306F ${aa[s]}\uFF1A${Kt.on&&s==="long"?"\u305F\u3066\u306B \u3053\u3059\u308B":Kt.on&&s==="wide"?"\u3088\u3053\u306B \u3053\u3059\u308B":g1[s]}`:"";for(let r of ft("how").children)r.classList.toggle("next",r.dataset.g===s)}function Km(){ft("pickL").replaceChildren(...Object.entries(yn).slice(1).map(([i,t])=>{let e=document.createElement("button"),n=document.createElement("b"),s=document.createElement("small"),r=Object.entries(t.r).sort((a,o)=>o[1]-a[1]).map(([a])=>aa[a]);return n.textContent=t.name,s.textContent=r.length>1?r.join("\uFF0B"):r[0]+" \u3060\u3051",e.append(n,s),e.className=fe.goal===i?"on":"",e.onclick=()=>{Ft.charge(2),fe.goal=i,Ti(),Ve("pick",!1),zf()},e})),Ve("pick")}function ma(){for(let i of ft("parts").children){let t=i.dataset.p;i.children[1].textContent="Lv."+Ei(t)+" "+Tf(t),i.children[2].firstChild.style.transform=`scaleX(${h1(t)})`}{b1();let i=Uo(dt.part),[t,e]=dt.part==="head"?Is(Q.pos.clone().add(Gt(0,at.headC.y,.3))):dt.part==="neck"||dt.part==="back"?Is((dt.part==="neck"?Gt(0,.5+(at.headC.y-.5)*.3,.35):Gt(0,.25,-.5)).applyMatrix4(at.mesh.matrixWorld)):Is(at.anchor(at.tips[{arm:"armR",leg:"legR",tail:"tail"}[dt.part]],Gt(0,0,0)).applyMatrix4(at.mesh.matrixWorld));ft("guide").style.left=t+"px",ft("guide").style.top=e+"px",ft("guide").style.transform=`rotate(${Math.atan2(i[1],i[0])}rad)`,ft("guide").classList.toggle("off",j.id!==null&&j.onClay)}for(let i of ft("how").children){let t=i.dataset.g;dn[t]&&(i.children[2].textContent="Lv."+Ps(t))}{let i=Ah(),t=Object.values(i).reduce((e,n)=>e+n,0);if(ft("near").style.visibility=t<.02?"hidden":"visible",t>=.02){let e=sh(i).slice(0,3);[...ft("near").children].forEach((n,s)=>{let[r,a]=e[s],o=Math.round(Math.max(0,a)**3*100);n.children[0].textContent=yn[r].name,n.children[1].textContent=o<97?`+${aa[uf(r,i)]}`:"\u304B\u3093\u307A\u304D\uFF01",n.style.setProperty("--w",o+"%")})}}zf(),ft("role").textContent=u1[dt.part](Bf()),ft("spT").textContent=_a(),ft("lvT").textContent="Lv."+V.lv,ft("matT").textContent=vn[V.mat].name,ft("sec").textContent=Math.ceil(V.exp),ft("clock").style.setProperty("--p",dt.max?V.exp/dt.max:0)}var Hf=()=>Nf.filter(i=>V.lv>=i).length,jm=["","\u3053\u3069\u3082\u306E ","\u308F\u304B\u3044 ","","\u3067\u3093\u305B\u3064\u306E "],_a=()=>jm[V.sp==="egg"?0:Hf()]+yn[V.sp].name;function Ns(i){let t=Hf(),e=t===0?"egg":Rm(Ah()),n=t!==V.age;if(at.furT=t===0?.28+.75*(1-Math.exp(-(V.tech.zig||0)/22)):Math.min(1.25,(1-Math.exp(-(V.tech.zig||0)/130))*[0,1,1.05,1.15,1.25][t]),e===V.sp&&!n&&!i||(V.sp=e,V.age=t,da.set(e,t),at.setGrow(V.parts),i))return;if(n){fe.sp.includes(e)||(fe.sp.push(e),Ti()),Ft.rare(),Yn(1),os(.3,.5),Ne=.45,Q.sqV+=10,In([30,30,100]),Pt.ring(Q.pos,"#ffe9a8",5.5,.7,!1,$t),Pt.spark(Q.pos,"#ffd23c",140,8,.22,1.1,3),Pt.spark(Q.pos,"#fff3b0",50,4,.16,1.4,1),Zn("\u3057\u3093\u304B\uFF01","#ffd23c",1.9,`${jm[t]}${yn[e].name}\u306B \u306A\u3063\u305F\uFF01`);return}let s=!fe.sp.includes(e);s&&(fe.sp.push(e),Ti()),Ft.charge(3),Yn(.45,"#ffe9a8"),Pt.ring(Q.pos,"#ffe9a8",4,.5,!1,$t),Pt.spark(Q.pos,"#ffd23c",50,6,.17,.8,4),Ne=Math.max(Ne,.2),Q.sqV+=6,In([20,20,50]),Zn(_a()+"\uFF01","#ffd23c",1.2,s?"\u3057\u3093\u3057\u3085 \u306F\u3063\u3051\u3093":"\u3057\u3085\u305E\u304F \u3078\u3093\u304B")}function Vf(){V.power-=pa(V.lv),V.lv++;let i=V.mat;V.mat=c1(V.lv);let t=vn[V.mat],e=V.mat!==i&&V.lv>=Nf[0],n=t.rim||t.crack||t.b;fe.mats.includes(t.id)||(fe.mats.push(t.id),Ti()),e&&t.rare?(Ft.rare(),Yn(.9),os(.35,.5),Zn(t.name+"\uFF01","#ffd23c",1.5,"\u30EC\u30A2 \u305D\u3056\u3044"),Ne=.35,Pt.spark(Q.pos,n,120,8,.24,1.1,4),In([30,40,30,40,90])):(Ft.level(V.lv),Yn(.35),Xe(Q.pos.clone().add(Gt(0,1.2,0)),e?t.name+"\uFF01":"\u30EC\u30D9\u30EB\u30A2\u30C3\u30D7\uFF01","tx"),Ne=.16,Pt.spark(Q.pos,n,60,6,.18,.8,5),In(40)),Pt.ring(Q.pos,n,3.6,.5,!1,$t),Q.sqV+=5,Hf()!==V.age&&Ns()}async function x1(){if(!dt.on||dt.rounding)return;dt.rounding=!0,Ft.swing(),Q.sqV-=7;let i=Math.max(0,On.reduce((t,e)=>t+V.parts[e],0)-16);await wi(.45,()=>at.relax(.2)),V.exp+=i,dt.max=V.exp,dt.done=0;for(let t of On)V.parts[t]=0;V.sh=Uf(),V.tech=Ff();for(let t of On)at.stT[t]=0;Jm(),dt.refund=i,ma(),dt.rounding=!1}var Bm=new ro,km=new rt,mf=new Kn,Af=Gt(0,0,0),ii=Gt(0,0,0),Rf=new Ee,j={id:null,x:0,y:0,px:0,py:0,onClay:!1,depth:Gt(0,0,0),spd:0,sx:0,sy:0,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0,dir:new rt},_1=(i,t)=>(km.set(i/innerWidth*2-1,1-t/innerHeight*2),Bm.setFromCamera(km,$t),Bm.ray);function ha(i,t){at.mesh.updateWorldMatrix(!0,!1),Rf.copy(at.mesh.matrixWorld).invert();let e=_1(i,t).clone().applyMatrix4(Rf);return e.direction.normalize(),e}var Si=new hh((i,t)=>{Kt.on?d1(i,t):we==="battle"?i==="line"?O1(t):wh(i):we==="sculpt"&&S1(i,t)});function No(){Object.assign(j,{sx:j.x,sy:j.y,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0}),j.dir.set(0,0),Si.loose=we==="sculpt",Si.reset(j.x,j.y)}pr.addEventListener("pointerdown",i=>{if(dh(),j.id===null){j.id=i.pointerId;try{pr.setPointerCapture(i.pointerId)}catch{}if(j.x=j.px=i.clientX,j.y=j.py=i.clientY,j.onClay=!1,j.part=null,No(),we==="sculpt"&&dt.on){let t=at.pick(ha(j.x,j.y));t>=0&&(j.onClay=!0,j.depth.fromArray(at.pos,t*3))}}});pr.addEventListener("pointermove",i=>{i.pointerId===j.id&&(j.x=i.clientX,j.y=i.clientY)});var v1=i=>{if(i.pointerId!==j.id)return;let t=j.t<.3,e=j.x-j.sx,n=j.y-j.sy;if(Kt.on&&t&&j.dist<12&&(Ch("tap",.045),Ph(.045),Ft.strike("arm",1,!1)),we==="sculpt"&&dt.on&&j.onClay&&t&&!Si.moved&&E1(),we==="battle"&&S.on&&S.charge>0){let s=S.charge;S.charge=0,s>=1&&wh("hold")}else we==="battle"&&S.on&&!j.dodged&&(t&&j.rev===0&&Math.hypot(e,n)>Qm()?Wf(e,n):t&&j.dist<12&&wh("tap"));j.id=null};pr.addEventListener("pointerup",v1);pr.addEventListener("pointercancel",i=>{i.pointerId===j.id&&(j.id=null)});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest?.("#zukan, #waza, #pick")||i.preventDefault()},{passive:!1});var Qm=()=>Math.max(30,Math.min(innerWidth,innerHeight)*.085);function y1(i){let t=j.x-j.px,e=j.y-j.py,n=Math.hypot(t,e),s=n/Math.min(innerWidth,innerHeight,700);if(j.spd=Ue(j.spd,j.id!==null?s/Math.max(i,.008):0,.35),j.t+=i,j.id!==null&&(Si.tick(i),Si.hold>.28&&T1(i)),j.id===null||n<.5){if(j.still+=i,j.id!==null&&j.still>.1&&j.dist>12&&!(S.charge>0)){let r=Si.hold;No(),Si.hold=r}ss(j.id===null?0:j.spd*.3);return}if(j.still=0,j.dist+=n,Kt.on){{let r=Math.min(s*.25,i*.21);Kt.pend+=r,Ph(r),Si.move(j.x,j.y,Math.min(innerWidth,innerHeight,700))}Pt.spark(kn.position.clone().add(Gt((Math.random()-.5)*1.2,(Math.random()-.5)*1.5,.8)),"#ffe9b8",2,2,.1,.4,5),ss(j.spd*.5,Kt.k),j.px=j.x,j.py=j.y;return}if(we==="sculpt"&&dt.on){if(!j.onClay){let r=at.pick(ha(j.x,j.y));r>=0&&(j.onClay=!0,j.depth.fromArray(at.pos,r*3))}j.onClay?A1(i,s):(Q.yawT=Q.yaw+=t*.009,ss(0))}else we==="battle"&&D1(s,t,e,n);j.px=j.x,j.py=j.y}var gf=Gt(0,0,0),xf=Gt(0,0,0),_f=Gt(0,0,0);function Uo(i,t=1){if(i==="head"||i==="neck")return[0,-1];if(i==="back")return[1,0];at.mesh.updateWorldMatrix(!0,!1);let e=c=>Is(c.applyMatrix4(at.mesh.matrixWorld)),n=i==="tail"?"tail":i+(t>0?"R":"L"),s=e(i==="arm"?Gt(.46*t,.16,.06):i==="leg"?Gt(.28*t,-.45,0):Gt(0,-.28,-.36)),r=e(Gt(0,0,0).fromArray(at.pos,at.tips[n]*3)),a=r[0]-s[0],o=r[1]-s[1],l=Math.hypot(a,o);return l<8?i==="leg"?[0,1]:[Math.sign(a)||1,0]:[a/l,o/l]}var M1=(i,t,e)=>{let[n,s]=Uo(t,e);return Sh(i,Math.atan2(s,n))<.785};function b1(){let[i,t]=Uo(dt.part),e=Math.atan2(t,i),n=(s,r)=>{document.querySelector(`#how [data-g=${s}]`).children[0].style.transform=`rotate(${r}rad)`};n("long",e),n("wide",e+Math.PI/2)}function S1(i,t){if(!dt.on||dt.pend<=0)return;let e=dt.pend,n=dt.pp,s=ii.clone();if(dt.pend=0,i==="line"){let r=Tf(n),a=M1(t,n,dt.side);V.sh[n][a?0:1]+=e,(dt.rec||=[]).push({part:n,i:a?0:1,use:e,t:Ie}),at.stT[n]=hi(n),dt.cur=a?"long":"wide";let o=Tf(n);o&&o!==r&&(Xe(s,o==="\u306A\u304C\u3044"?"\u306A\u304C\u304F \u306A\u3063\u305F\uFF01":"\u3075\u3068\u304F \u306A\u3063\u305F\uFF01","tx"),Ft.charge(2))}else{let r=0;for(let a of dt.rec||[])if(Ie-a.t<1.5){let o=Math.min(a.use,V.sh[a.part][a.i]);V.sh[a.part][a.i]-=o,r+=o,at.stT[a.part]=hi(a.part)}dt.rec=[],Gf(i,e+r,s)}Ns();for(let r of ft("how").children)r.classList.toggle("on",r.dataset.g===dt.cur)}var Ps=i=>Math.floor(Math.sqrt((V.tech[i]||0)/4.5));function Gf(i,t,e){let n=Ps(i);dt.cur=i,V.tech[i]+=t,Pt.ring(e,dn[i].color,1.5,.3,!1,$t),Pt.spark(e,dn[i].color,16,4,.14,.5,2),Q.sqV+=3;let s={zig:"\u3082\u3075\u3063\uFF01",circ:"\u3064\u308B\u3093\uFF01",tap:"\u30AB\u30C1\u30C3\uFF01",hold:"\u30D4\u30AB\u30C3\uFF01"}[i];Ps(i)<=n&&(i!=="tap"||Math.random()<.5)&&Xe(e,s,"fl"),i==="zig"&&(at.fur.material.userData.u.uLen.value+=.05),Ps(i)>n&&(Xe(e,`${dn[i].move} Lv.${Ps(i)}`,"tx"),Ft.charge(3),Yn(.2,dn[i].color));for(let r of ft("how").children)r.classList.toggle("on",r.dataset.g===dt.cur)}var t0=(i,t)=>{i==="back"&&t<1&&Ei("back")>=1&&(Zn("\u306F\u306D\u304C \u306F\u3048\u305F\uFF01","#ffd23c",1.4,"\u305B\u306A\u304B\u3092 \u305D\u3060\u3066\u308B\u3068 \u304A\u304A\u304D\u304F\u306A\u308B"),Ft.rare(),Pt.spark(ke(),"#fff3b0",70,6,.18,.9,3))};function e0(i,t){let e=Ei(t);V.exp=Math.max(0,V.exp-i),V.parts[t]+=i,at.setGrow(V.parts),dt.refund>0?dt.refund-=i:V.power+=i,Ei(t)>e&&(Ft.charge(1),Xe(ii,`${Ts[t].name} Lv.${Ei(t)}`,"tx")),t0(t,e),dt.rubbed=!0,Ai(""),V.power>=pa(V.lv)&&Vf()}var w1={neck:["head","arm","back"],back:["tail","arm","neck","leg"],head:["neck"],tail:["back"]},n0=i=>{let t=at.partOf(i);if(dt.part==="arm"&&t==="leg"){for(let e of[at.tips.armR,at.tips.armL])if(Math.hypot(...[0,1,2].map(n=>at.pos[i*3+n]-at.pos[e*3+n]))<.75+at.g.arm*.4)return"arm"}return w1[dt.part]?.includes(t)?dt.part:t};function i0(){let i=at.pick(ha(j.x,j.y));if(i<0)return null;ii.fromArray(at.pos,i*3).applyMatrix4(at.mesh.matrixWorld);let t=n0(i);return t!==dt.part&&Do(t,!1),t}function E1(){let i=i0();if(!i)return;if(V.exp<=0){Xe(ii,"\u3051\u3044\u3051\u3093\u3061\u304C \u306A\u3044\uFF01","sm");return}let t=Math.min(V.exp,2);Ft.strike("arm",Math.floor(V.tech.tap),!1),In(15),Q.sqV-=4,Ne=Math.max(Ne,.07),Gf("tap",t,ii.clone()),e0(t,i),Ns()}function T1(i){if(Kt.on){Pt.gather(kn.position,dn.hold.color,3,1.5),Kt.ht=(Kt.ht||0)+i,Kt.pend+=i*.2,Ph(i*.2),Kt.ht>.35&&(Kt.ht=0,Ch("hold",0),Ft.orb(Math.floor(Kt.k*9)));return}if(we==="sculpt"&&dt.on&&j.onClay&&V.exp>0){let t=i0();if(!t)return;Pt.gather(ii,dn.hold.color,2,1.1),dt.ht=(dt.ht||0)+i;let e=Math.min(V.exp,i*6);dt.hp=(dt.hp||0)+e,e0(e,t),dt.ht>.35&&(dt.ht=0,Ft.orb(dt.n++%10),Gf("hold",dt.hp,ii.clone()),dt.hp=0,Ns())}else if(we==="battle"&&S.on&&S.rush<=0&&!S.dg&&S.hurt<=0){let t=S.charge;S.charge=Math.min(1,S.charge+i/.75),S.last=9,Pt.gather(ke(),dn.hold.color,3,1.3),t<1&&S.charge>=1&&(Ft.charge(3),Pt.ring(ke(),dn.hold.color,2.4,.3,!1,$t),Xe(ke().add(Gt(0,.9,0)),"\u306F\u306A\u305B\uFF01","tx"))}}function A1(i,t){let e=ha(j.px,j.py);if($t.getWorldDirection(Af).transformDirection(Rf),mf.setFromNormalAndCoplanarPoint(Af,j.depth),!e.intersectPlane(mf,gf)||!ha(j.x,j.y).intersectPlane(mf,xf))return;let n=xf.distanceTo(gf),s=zn(Math.ceil(n/.14),1,4),r=V.exp>0&&!dt.rounding,a=r?Math.min(V.exp,t*4.2,i*7.5):0;dt.side=j.depth.x<0?-1:1;let o=Uo(dt.part,dt.side),l=j.x-j.px,c=j.y-j.py,h=Math.abs(o[0]*l+o[1]*c)/(Math.hypot(l,c)||1);dt.along=Ue(dt.along??.7,h,.3),_f.copy(xf).sub(gf).multiplyScalar(.22/s);let d=dt.part;for(let p=1;p<=s;p++){let _=p/s,m=at.pick(ha(Ue(j.px,j.x,_),Ue(j.py,j.y,_)));m>=0?(j.depth.fromArray(at.pos,m*3),d=j.part||=n0(m)):j.depth.addScaledVector(_f,2),r&&at.rub(j.depth,_f,.4,a*.012/s)}Q.sqV+=Math.min(.5,t*2),Q.jig.x+=(j.x-j.px)*9e-4,dt.unit+=t,ss(j.spd*.55,zn(V.power/pa(V.lv),0,1)),ii.copy(j.depth).applyMatrix4(at.mesh.matrixWorld);let u=vn[V.mat];if(!r){dt.pend>0&&Si.move(j.x,j.y,Math.min(innerWidth,innerHeight,700)),dt.unit>1&&(dt.unit=0,Xe(ii,"\u3051\u3044\u3051\u3093\u3061\u304C \u306A\u3044\uFF01","sm"));return}d!==dt.part&&Do(d,!1),dt.rubbed||(dt.rubbed=!0,setTimeout(()=>Ai(""),1100));let f=Ei(d);V.exp=Math.max(0,V.exp-a),V.parts[d]+=a,at.setGrow(V.parts),dt.refund>0?dt.refund-=a:V.power+=a,dt.pend+=a,dt.pp=d,Si.move(j.x,j.y,Math.min(innerWidth,innerHeight,700)),t>.006&&Pt.spark(ii,dt.cur&&dn[dt.cur]?dn[dt.cur].color:dt.along>.707?"#58d8ff":"#ff8a2a",t>.03?5:2,2.6,.08,.5,7,.4),dt.unit>.8&&(dt.unit=0,dt.n++,Ft.tick(dt.n),In(6)),t0(d,f),Ei(d)>f&&(Ft.charge(1),Xe(ii,`${Ts[d].name} Lv.${Ei(d)}`,"tx"),Q.sqV+=3,Pt.ring(ii,"#ffe9a8",1.3,.3,!1,$t)),V.power>=pa(V.lv)&&Vf()}var S={},Cf=i=>Ts[i].ang*Math.PI/180,Sh=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},R1={L:"\u3072\u3060\u308A\u306B \u3088\u3051\u308D\uFF01",R:"\u307F\u304E\u306B \u3088\u3051\u308D\uFF01",U:"\u30B8\u30E3\u30F3\u30D7\uFF01"},ga=(i=Q.scale)=>Gt($t.aspect<1?-.25:-.5,-at.info.bottom*i,2.3),s0=()=>$t.aspect<1?[.1,.34,Lo(9,4.5),.05,.75,0]:[.42,.24,8.4,0,1,0],Pn=()=>Gt(st.pos.x,st.pos.y+kt.height*.5,st.pos.z),ke=()=>Gt(Q.pos.x,Q.pos.y+(at.info.top+at.info.bottom)*.5*Q.scale,Q.pos.z),C1=()=>Gt(Math.cos(hn.az),0,-Math.sin(hn.az));function P1(i){let t=Ym+i*20.5,e=1,n=t;for(;t>=pa(e);)t-=pa(e++);return{lv:e,p:Math.floor(Math.sqrt(Math.max(0,n/4-1)/3.2))}}var I1=(i,t)=>(1+.2*(i-1))*(.85+.1*t);async function L1(){let i=V.stage,t=kt.def,e=at.info,n=(()=>{let u=Rh();return u.head+=u.neck>>1,u})(),s=P1(i),r=Math.min(1,i/60);Object.assign(S,{on:!1,over:!1,t:0,eng:0,last:9,cool:0,combo:0,seq:0,side:1,gauge:S.gauge||0,rush:0,rushU:0,n:0,dg:null,dgCool:0,hurt:0,yaw:0,spin:0,hop:0,charge:0,tut:fe.tut?-1:0,open:0,elSaid:0,lastT:"",rep:0,wk:0,told:{},sd:1,mk:null,brk:0,miss:0,cadP:1,chain:0,got:0,ctr:0,ctrM:1,ctrX:1,st:"idle",next:i?1.3:2.4,tele:0,act:null,ai:0,stun:0,shots:[],lv:n,eMax:Math.round(490*I1(s.lv,s.p)*(1+.45*r)*(t.boss?1.4:1)),pMax:Math.round(100+9*V.lv+18*Math.sqrt(Ps("tap"))+Xn.reduce((u,f)=>u+Math.max(0,-hi(f))*16,0)),atk:7*(1+.2*(V.lv-1)),cad:.19/(1+Math.min(.35,.025*n.leg)),hitP:(100+9*s.lv)*(Math.min(.31,.15+i*.04)+.07*r)*(t.boss?1.2:1)}),S.ag=Bf(),S.eHp=S.eMax;{let u=yn[V.sp];S.atk*=u.atk||1,S.pMax=Math.round(S.pMax*(u.hp||1)),S.cad/=u.spd||1}S.pHp=S.pMax,at.openT=1;let a=Q.pos.clone(),o=Q.scale,l=1.7/Math.max(e.H,e.W*.9)*[.62,.78,.95,1.1,1.28][V.age||0],c=ga(l),h=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));Vi(...s0(),2.6),Ft.swing(),ca(t.boss?"boss":"battle"),wi(.9,u=>{Th.pedestal.position.y=-1.3*u},Ds.in);let d=st.pos.clone();return wi(.9,u=>{st.pos.lerpVectors(d,st.home,u)}),await wi(.75,u=>{Q.pos.lerpVectors(a,c,u),Q.pos.y+=Math.sin(u*Math.PI)*1.5,Q.scale=Ue(o,l,u),Q.yaw=Q.yawT=Ue(h,r0,u)}),Ne=.25,Q.sqV-=7,Ft.hit(1),Pt.ring(Gt(c.x,.06,c.z),"#ffcf9a",2.2,.4,!0),Pt.spark(Gt(c.x,.1,c.z),"#c98a5a",20,3,.16,.5,5),ft("eName").textContent=kt.label,ft("eWeak").textContent=`${kt.el}\u30BF\u30A4\u30D7\u30FB\u3088\u308F\u3066\u3093 ${Ts[t.weak].name}`,ft("pName").textContent=V.name,ft("pLv").textContent=`Lv.${V.lv} ${_a()}`,ft("combo").textContent="",xa(),Ve("battle"),Ft.roar(t.boss),st.arms=1,st.sqV+=6,Ne=t.boss?.45:.2,Zn(kt.label,"#ff7a4a",1.1,t.boss?"\u30DC\u30B9 \u3068\u3046\u3058\u3087\u3046":""),await fr(1),st.arms=0,we="battle",S.on=!0,j.px=j.x,j.py=j.y,No(),as(),S.tut>=0&&Zn("\u308F\u3056\u306E \u308C\u3093\u3057\u3085\u3046","#ffd23c",1.3,"\u304A\u3066\u307B\u3093\u306E \u3068\u304A\u308A\u306B \u3046\u3054\u304B\u305D\u3046"),new Promise(u=>S.resolve=u)}var r0=2.75;function xa(){for(let[i,t,e]of[["eHp",S.eHp,S.eMax],["pHp",S.pHp,S.pMax]]){let n=`scaleX(${zn(t/e,0,1)})`,s=ft(i);s.children[0].style.transform=n,s.children[1].style.transform=n}ft("fv").firstChild.style.transform=`scaleX(${S.rush>0?S.rush/3:Math.min(1,S.gauge)})`,ft("fv").classList.toggle("on",S.rush>0)}var rs=()=>S.st==="tele"||S.st==="act";function D1(i,t,e,n){if(!S.on||S.over)return;if(ss(j.spd*.35,.4),j.dir.x*t+j.dir.y*e<0&&j.rev++,j.dir.set(t/n,e/n),S.rush>0){S.rushU+=i,S.rushU>.13&&(S.rushU=0,u0());return}let s=j.x-j.sx,r=j.y-j.sy;if(rs()&&!j.dodged&&j.rev===0&&j.t<.35){Math.hypot(s,r)>Qm()&&(j.dodged=!0,Wf(s,r));return}S.charge=0,(j.rev>0||j.t>.2)&&Si.move(j.x,j.y,Math.min(innerWidth,innerHeight,700))}function Wf(i,t){let e=S.dg;if(!S.on||S.over||e&&!e.won||S.dgCool>0||S.rush>0||S.hurt>.25)return;j.dodged=!0;let n=Math.abs(i)>Math.abs(t)*.9?"side":t<0?"up":"back";S.dg={dir:n,s:Math.sign(i)||1,t:0,d:n==="up"?S.ag.jump:n==="side"?S.ag.side:.5,y0:e&&e.y||0},S.last=9,S.eng=Math.min(S.eng,.25),Ft.dodge(),In(12),Q.sqV+=n==="up"?7:3,Pt.spark(Gt(Q.pos.x,.1,Q.pos.z),"#d9a06f",14,3,.17,.4,3)}var a0=[["line",3,"\u3053\u306E \u3080\u304D\u306B \u3053\u3059\u308C\uFF01"],["zig",1,"\u30AE\u30B6\u30AE\u30B6\u3067 \u3044\u306A\u305A\u307E\uFF01"],["circ",1,"\u3050\u308B\u3050\u308B\u3067 \u305F\u3064\u307E\u304D\uFF01"],["tap",5,"\u30C8\u30F3\u30C8\u30F3 \u308C\u3093\u3060\uFF01"],["hold",1,"\u306A\u304C\u304F \u304A\u3057\u3066 \u306F\u306A\u3059\u3068 \u30D3\u30FC\u30E0\uFF01"]],va=()=>S.eHp<S.eMax*.3,N1=()=>`${kt.el}\u306B\u306F ${dn[kt.elT].move}\uFF01`;function as(){let i=V.stage,t=(s,r,a)=>{S.mk={k:s,p:null,a:0,n:0,need:r,spin:0,say:a},Io(!0)};if(S.tut>=0){let s=a0[S.tut];s[0]==="line"?(S.mk={k:"line",p:"arm",a:0,n:0,need:s[1],spin:0,say:s[2]},Io(!0)):t(...s);return}if(va())return t("tap",8,"\u3088\u308F\u3063\u305F\u3089 \u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01");if(S.open>0)return t("circ",1,"\u3088\u3051\u305F\u3089 \u3050\u308B\u3050\u308B\uFF01");if(S.brk>=1&&!S.elSaid)return S.elSaid=1,t(kt.elT,kt.elT==="hold"?1:2,N1());let e=Xn.filter(s=>s!==S.mk?.p),n=e[Math.floor(Math.random()*e.length)];Math.random()<.35&&kt.def.weak!==S.mk?.p&&(n=kt.def.weak),S.mk={k:"line",p:n,a:Cf(n),need:i<2?4:5,n:0,spin:i>=3&&Math.random()<Math.min(.6,.2+i*.05)?(Math.random()<.5?-1:1)*(.35+Math.min(.5,i*.04)):0},Io(!0)}var o0=i=>Xn.reduce((t,e)=>Sh(i,Cf(e))<Sh(i,Cf(t))?e:t);function Io(i){if(i&&S.mk){let a=S.mk.say||S.mk.k;S.mk.txt=S.tut>=0||!S.told[a],S.told[a]=1}let t=ft("mark"),e=S.on&&!S.over&&S.mk&&S.rush<=0&&(S.stun<=0||S.mk.k!=="line")&&!rs();if(U1(),F1(e),t.style.display=e?"block":"none",!e)return;let[n,s]=Is(Pn()),r=S.mk;t.style.left=zn(n,90,innerWidth-90)+"px",t.style.top=s+"px",ft("mname").style.left=$t.aspect<1?innerWidth/2-zn(n,90,innerWidth-90)+"px":0,ft("mline").style.transform=`rotate(${r.a}rad)`,ft("mname").textContent=r.txt?r.say||"\u3053\u306E \u3080\u304D\u306B \u3053\u3059\u308C\uFF01":"",t.className="k-"+r.k+(r.p===kt.def.weak?" weak":""),ft("hold").style.transform=`scale(${S.charge})`,(i||r.n!==r.dn)&&(r.dn=r.n,ft("mpip").replaceChildren(...Array.from({length:r.need},(a,o)=>{let l=document.createElement("i");return o<r.n&&(l.className="f"),l}))),i&&(t.style.animation="none",t.offsetWidth,t.style.animation="")}function U1(){let i={zig:0,circ:0,tap:0,hold:0,line:0};S.on&&!S.over&&(i[kt.elT]=1,S.open>0&&(i.circ=2),va()&&(i.tap=2));for(let t of ft("tips").children){let e=i[t.dataset.g];t.classList.toggle("el",e===1),t.classList.toggle("hot",e===2),t.classList.toggle("tired",S.lastT===t.dataset.g&&S.rep>=2)}}function F1(i){let t=ft("demo"),e=i&&S.tut>=0&&j.id===null;if(t.style.display=e?"block":"none",ft("skip").style.display=S.on&&S.tut>=0?"block":"none",!e)return;let n=Ie,s=S.mk.k,r=c=>(c=(c%1+1)%1,c<.5?c*4-1:3-c*4),a=0,o=0,l=1;s==="line"?a=Math.sin(n*9)*60:s==="zig"?(a=r(n*.4)*90,o=r(n*2)*32):s==="circ"?(a=Math.cos(n*7)*48,o=Math.sin(n*7)*48):s==="tap"?l=1-Math.max(0,Math.sin(n*20))*.22:l=n%1.5<1.1?.8:1.12,t.style.transform=`translate(${a}px, ${o}px) scale(${l})`}function l0(){S.tut=-1,fe.tut=1,Ti(),S.brk=0,S.told={},S.elSaid=0,S.next=2,S.open=0,S.eHp=S.eMax,S.rep=0,S.combo=0,xa(),Zn("\u307B\u3093\u3070\u3093 \u30B9\u30BF\u30FC\u30C8\uFF01","#ffd23c",1.2,"\u3066\u304D\u306E \u3046\u3054\u304D\u3092 \u307F\u3066 \u3088\u3051\u308D\uFF01"),as()}var Xf=()=>S.dg&&S.dg.won&&S.dg.dir==="up"&&S.ctr>0;function O1(i){if(!S.on||S.over||S.dg&&!Xf()||S.hurt>0||S.rush>0||(S.last=0,S.eng<.72||S.cool>0))return;let t=S.mk,e=S.stun>0,n=e||t&&t.k==="line"&&!rs()&&Sh(i,t.a)<.46,s=n&&!e?t.p:o0(i),r=hi(s),a=S.lv[s],o=s===kt.def.weak;S.cool=S.cad*(r>0?1-.3*r:1),dr(s,!1);let l=Pn();l.x+=(Math.random()-.5)*.7,l.y+=(Math.random()-.5)*kt.height*.35,l.z+=.9;let c=i,h=S.atk*(.85+.1*a)*(1+Math.max(0,-r)*.35)*(o?1.5:1);if(!n){if(rs()||t&&t.k!=="line"){Ft.strike(s,0,!1),Pt.slash(l,"#ffb070",c,1.8,$t),ua(h*.08,"sm");return}S.miss++,S.combo=0,ft("combo").textContent="",Ft.clang(),Pt.spark(l,"#cfd8e6",9,5,.09,.3,8),st.sqV+=2,S.next-=.16,ua(h*.06,"gd"),S.miss%5===0&&(S.next=0,Xe(Pn(),"\u306F\u3093\u3052\u304D\uFF01","bad")),S.miss%3===0&&Xe(Pn().add(Gt(0,kt.height*.5,0)),"\u30AB\u30AD\u30F3\uFF01","gd");return}Ai(""),S.miss=0,S.rep=Math.max(0,S.rep-.5),S.combo++;let d=o?"#ffd23c":{arm:"#ffb070",head:"#ff7a5a",leg:"#7dff8a",tail:"#6fd0ff"}[s],u=!e&&++t.n>=t.need;Ft.strike(s,S.combo,u),Pt.slash(l,d,c,u?4.6:2.9,$t),Pt.spark(l,d,u?60:16,u?8:5,u?.2:.13,.45,5),yh(u?.1:.03),Ne=Math.max(Ne,u?.42:.12),Ls=Math.max(Ls,u?.75:.15),In(u?45:12),S.gauge+=u?.02:0,st.kx+=u?.5:.1;let f=ft("combo");f.textContent=S.combo>2?S.combo+" \u30B3\u30F3\u30DC":"",f.style.animation="none",f.offsetWidth,f.style.animation="",ua(d0()*h*(u?2.8:1)*(e?.75:1)*(1+Math.min(.6,S.combo*.012)),u||S.ctr>0?"big":o?"wk":"sm"),!S.over&&(u&&(dr(s,!0),c0(l,d)),S.gauge>=1&&h0())}function c0(i,t){if(Ft.brk(),S.tut>=0){Pt.ring(i,t,3,.3,!1,$t),Xe(ke().add(Gt(0,1.3,0)),"\u3067\u304D\u305F\uFF01","tx"),S.gauge=0,S.mk=null,++S.tut>=a0.length?l0():as();return}Pt.ring(i,t,3,.3,!1,$t),S.brk++,S.brk%4===0&&!va()&&(Ih(),S.stun=1.5,S.next=.5,Yn(.3,"#ffe9a8"),Zn("\u30C0\u30A6\u30F3\uFF01","#ffd23c",.9,"\u3044\u307E\u3060\uFF01 \u3059\u304D\u306B \u3053\u3059\u308C\uFF01")),as()}function wh(i){if(!S.on||S.over||S.dg&&!Xf()||S.hurt>0)return;if(S.rush>0){u0();return}let t=dn[i],e=Ps(i),n=S.mk,s=n&&n.k===i&&!rs(),r=Pn();if(r.z+=.9,S.last=i==="hold"?9:0,Ai(""),S.miss=0,i==="tap"){if(S.eng<.6)return;dr("arm",!1)}S.combo++;let a=s&&++n.n>=n.need,o=kt.elT===i,l=i==="circ"&&S.open>0||i==="tap"&&va(),c;i!=="tap"&&(S.rep=S.lastT===i?S.rep+1:0,S.lastT=i);let h=i==="tap"?1:Math.max(.3,.7**S.rep),d=(s?1.4:.7)*(o?1.9:1)*(l?2:1)*h*(S.stun>0?1.25:1)*(rs()?.25:1);if(h<.6?Xe(Pn().add(Gt(0,kt.height*.6,0)),"\u304A\u306A\u3058 \u308F\u3056\u306F \u304D\u304B\u306A\u304F\u306A\u308B\uFF01","tip"):(o||l&&i!=="tap")&&Xe(Pn().add(Gt(0,kt.height*.6,0)),l?"\u30C1\u30E3\u30F3\u30B9\uFF01":"\u3088\u308F\u3066\u3093\uFF01","wk"),i==="tap")c=S.atk*(.55+.07*e),Ft.strike("arm",S.combo,a),r.x+=(Math.random()-.5)*.9,r.y+=(Math.random()-.5)*.9,Pt.spark(r,t.color,12,4.5,.13,.35,5),Pt.ring(r,t.color,1,.18,!1,$t),yh(.02);else{if(c=S.atk*(2.3+.28*e),Xe(ke().add(Gt(0,1,0)),t.move+"\uFF01","tx"),Ne=Math.max(Ne,.35),Ls=Math.max(Ls,.5),In(35),yh(.05),i==="zig"){dr("head",!0),Ft.counter(),Yn(.28,"#fff6b0");for(let f=0;f<3+Math.min(4,e);f++)setTimeout(()=>k1(Pn().add(Gt((Math.random()-.5)*1.6,0,.5))),f*60)}if(i==="circ"){dr("tail",!0),S.spin=12.566,Ft.swing();for(let f=0;f<90;f++){let p=f*.42,_=.35+f*.014,m=Gt(st.pos.x+Math.cos(p)*_,.1+f*.032,st.pos.z+Math.sin(p)*_);Pt.spark(m,t.color,1,1.2,.24,.8,-1)}Pt.ring(Gt(r.x,.08,r.z-.9),t.color,4,.5,!0),st.sqV+=9}i==="hold"&&(Ft.boom(),Yn(.3,"#d9c2ff"),at.mouthOpen=1,ci.t=0,ci.w=.5+Math.min(.6,e*.08),S.recoil=.5,c*=1.35,Pt.spark(r,t.color,90,8,.22,.7,3),Pt.ring(r,t.color,4,.45,!1,$t))}S.gauge+=a?.02:0,st.kx+=i==="tap"?.08:.5;let u=ft("combo");u.textContent=S.combo>2?S.combo+" \u30B3\u30F3\u30DC":"",ua(d0()*c*d*(1+Math.min(.6,S.combo*.012))*(a?1.3:1),i==="tap"?a||S.ctr>0?"big":"sm":"big"),!S.over&&(a&&(i==="circ"&&(S.open=0),c0(r,t.color)),S.gauge>=1&&h0())}var B1=new on({color:new Tt(5,4.2,1.4),transparent:!0});function k1(i){let t=[];for(let s=0;s<=9;s++)t.push(Gt(i.x+(s===9?0:(Math.random()-.5)*.9),6-s*.6,i.z+(Math.random()-.5)*.3));let e=new Qs(new Ui(t,!1,"catmullrom",0),30,.045,5),n=new se(e,B1);pn.add(n),Pt.spark(i,"#fff3a0",14,5,.17,.4,5),setTimeout(()=>{pn.remove(n),e.dispose()},130)}var ci={t:9,w:.5,m:new se(new ms(1,1,1,20,1,!0).rotateX(Math.PI/2),new on({color:new Tt(2.2,1.2,4.5),transparent:!0,blending:_i,depthWrite:!1,side:rn}))};ci.m.visible=!1;pn.add(ci.m);function z1(i){ci.t+=i;let t=ci.t/.42,e=t<1;if(ci.m.visible=e,!e)return;let n=ke().add(Gt(0,.25,-.3)),s=Pn(),r=ci.w*Math.sin(Math.min(1,t*1.6+.2)*3.14)+.02;ci.m.position.lerpVectors(n,s,.5),ci.m.lookAt(s),ci.m.scale.set(r,r,n.distanceTo(s)+.6),ci.m.material.opacity=1-t*.5}function dr(i,t){let e=at.limb;i==="arm"?(S.side*=-1,e[S.side>0?"armR":"armL"]=1.7,S.yaw=S.side*.5):i==="leg"?(e[S.side>0?"legR":"legL"]=2,S.hop=.55,S.tiltV=-.35):i==="tail"?(e.tail=-1.6,S.spin=6.283):(e.head=1.5,S.tiltV=t?.95:.6,S.hop=.3),at.mouthOpen=1,Q.sqV+=3}function ua(i,t){i=Math.max(1,Math.round(i*(.9+Math.random()*.2))),S.eHp-=i,S.tut>=0&&(S.eHp=Math.max(S.eHp,S.eMax*.35),S.gauge=0);let e=Pn();e.y+=kt.height*.2,Xe(e,i,t),st.hit=1,st.sqV-=t==="big"?9:3,xa(),S.eHp<=0&&!S.over?Y1():!S.wk&&va()&&(S.wk=1,Zn("\u3088\u308F\u3063\u3066\u304D\u305F\uFF01","#ff7a4a",1,"\u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01"),S.rush<=0&&as())}function h0(){Ih(),S.rush=3,S.n=0,S.stun=0,Yn(.6,"#8fe6ff"),Ft.rare(),Zn(yn[V.sp].move+"\uFF01","#35c6f0",1.3,"\u3059\u304D\u306B \u3046\u3054\u304B\u305B\uFF01"),Ne=.3,at.mouthOpen=1,os(.3,.35),S.mk=null,S.charge=0}function u0(){let i=Pn();i.x+=(Math.random()-.5)*1.3,i.y+=(Math.random()-.5)*kt.height*.6,i.z+=.9,S.n++,dr(Xn[S.n%4],!1),S.spin=S.n%4===3?6.283:S.spin,S.combo++,Ft.flurry(S.n),Pt.spark(i,S.n%2?"#7fe6ff":"#ffd23c",9,5,.15,.4,4),S.n%3===0&&Pt.ring(i,"#bff4ff",1.5,.22,!1,$t),Ne=Math.max(Ne,.12),In(8),ft("combo").textContent=S.combo+" \u30B3\u30F3\u30DC",ua(S.atk*.5,"sm")}function H1(){S.rush=0,S.gauge=0,S.next=.8,dr("head",!0);let i=Pn();Yn(.5,"#ffe9a8"),Ft.hit(3),Ft.boom(),Ne=.6,Ls=1,os(.3,.3),Pt.spark(i,"#ffd23c",110,9,.24,.9,4),Pt.ring(i,"#ffe9a8",5,.5,!1,$t),st.kx+=1,S.stun=.9,ua(S.atk*(2.4+S.n*.04),"big"),S.over||as()}function Ih(){S.ctr=0,ft("ctr").style.display="none",ft("mark").style.display=ft("demo").style.display=ft("skip").style.display="none",S.st="idle",S.act=null,st.red=0,ft("warn").style.display="none";for(let i of S.shots)pn.remove(i.m);S.shots=[]}function V1(){let i=kt.def.atk,t=S.kind=i[S.ai++%i.length];S.st="tele",S.teleM=S.tele=Math.max(.78,1.25-V.stage*.035),st.red=1,S.sd=Math.random()<.5?-1:1,S.need=t==="wave"?"U":S.sd>0?"L":"R",Ft.tele(S.need),Xe(Pn().add(Gt(0,kt.height*.62,0)),"\uFF01","bad big"),j.id!==null&&j.still>.05&&No();let e=ft("warn");if(fe["d"+S.need]){e.style.display="none";return}e.className=S.need,ft("wt").textContent=R1[S.need],e.style.display="grid",f0(),os(.4,1.1)}function f0(){let i=ke(),[t,e]=Is(i),n=ft("warn");n.style.left=zn(t,130,innerWidth-130)+"px",n.style.top=Math.min(e,innerHeight-250)+"px"}function G1(){S.st="act",ft("warn").style.display="none",S.act={k:S.kind,t:0,from:st.pos.clone(),hit:!1,n:0,max:kt.def.boss?3:V.stage>2?2:1},S.kind==="rush"&&(Ft.roar(kt.def.boss),Ft.swing())}function xh(i,t){if(S.over)return!1;let e=S.dg;if(e&&e.t<e.d*.92&&(i==="U"?e.dir==="up":e.dir==="side"&&e.s===(i==="R"?1:-1))){e.won=!0,fe["d"+i]||(fe["d"+i]=1,Ti());let o=e.t<S.ag.see;return S.gauge+=o?.34:.17,o?(Zn("\u307F\u304D\u3063\u305F\uFF01","#35c6f0",.9),Ft.counter(),Yn(.35,"#bff4ff"),os(.22,.55),S.perfect=!0,In([20,20,60]),Pt.ring(ke(),"#8ff0ff",3.2,.45,!1,$t),Pt.spark(ke(),"#8ff0ff",40,5,.16,.6,2),Ls=.6):(Xe(ke().add(Gt(0,.9,0)),"\u304B\u308F\u3057\u305F\uFF01","tx"),Ft.orb(7)),xa(),!1}let s=e&&e.dir==="back",r=Math.round(S.hitP*(s?S.ag.guard:1)*(.9+Math.random()*.2));S.pHp-=r,Xe(ke(),r,"bad"),s&&Xe(ke().add(Gt(0,.7,0)),"\u30AC\u30FC\u30C9\uFF01","tx"),S.got=1,S.ctr=0,S.gauge=Math.max(0,S.gauge-.15),S.combo=0,ft("combo").textContent="",S.hurt=s?.2:.5,S.eng=0,S.last=9,Ft.hurt(),Ne=s?.25:.55,yh(.08),Q.sqV-=9,Q.jig.z+=.5,In(70),Pt.spark(t||ke(),"#ff6a3a",36,6,.18,.5,6);let a=ft("vig");return a.style.transition="none",a.style.opacity=s?.4:.85,a.offsetWidth,a.style.transition="opacity .5s",a.style.opacity=0,xa(),S.pHp<=0?$1():s||Xe(ke().add(Gt(0,1.1,0)),{L:"\u3072\u3060\u308A\u304C \u305B\u3044\u304B\u3044",R:"\u307F\u304E\u304C \u305B\u3044\u304B\u3044",U:"\u30B8\u30E3\u30F3\u30D7\u304C \u305B\u3044\u304B\u3044"}[i],"tip"),!0}var d0=()=>S.ctr>0?Xf()?(S.dg.told||(S.dg.told=!0,Xe(ke().add(Gt(0,.9,0)),"\u304F\u3046\u3061\u3085\u3046 \u3053\u3046\u3052\u304D\uFF01","tx")),S.ctrX*1.2):S.ctrX:.6;function zm(i,t){t+=Math.min(.8,.05*(S.lv.back||0)),S.ctr=S.ctrM=t,S.ctrX=i,ft("ctrT").textContent=`\u30AB\u30A6\u30F3\u30BF\u30FC\uFF01 ${i}\u3070\u3044`,ft("ctr").style.display="block",ft("ctr").className=i>2.5?"big":"",Ft.charge(i>2.5?3:2),Pt.ring(ke(),"#ffd23c",i>2.5?3.4:2.4,.35,!1,$t),Pt.spark(ke(),"#ffd23c",40,5,.16,.6,2),Q.sqV+=4}function vf(){let i=S.got;S.got=0,S.st="idle",S.act=null,st.red=0,st.arms=0;let t=V.stage;if(S.perfect)S.perfect=!1,S.chain=0,S.stun=1.8,S.open=2.8,zm(3,2.8),S.next=1;else if(t>=3&&S.chain<(t>=20?2:1)&&Math.random()<Math.min(.55,.25+t*.01)){S.chain++,S.open=0,S.next=.25,Xe(Pn().add(Gt(0,kt.height*.5,0)),"\u308C\u3093\u305E\u304F\uFF01","bad");return}else S.chain=0,S.open=i?0:2,S.next=Math.max(.8,1.7-t*.03)+Math.random()*.7,i||(zm(2,2),S.next=Math.max(S.next,1.9));va()||as()}var Hm=()=>$t.aspect<1?.12+S.sd*.72/(kt.def.boss?1.25:1):.25+S.sd*1.25,mh=()=>Gt(st.pos.x+S.sd*1.15*kt.def.size,kt.height*.72,st.pos.z+.5),p0=new Ki(.3,3);function W1(i){let t=st.home;if(S.stun>0){S.stun-=i,st.lean=Math.sin(Ie*9)*.12,st.red=0,Math.random()<.3&&Pt.spark(Pn().add(Gt(0,kt.height*.55,0)),"#ffe9a8",1,1.5,.12,.5,0);return}if(S.st==="idle"){S.tut<0&&(S.next-=i),st.pos.lerp(Af.copy(t),1-Math.exp(-i*8)),S.next<=0&&S.rush<=0&&V1();return}if(S.st==="tele"){S.tele-=i,f0();let n=1-S.tele/S.teleM,s=Math.min(1,n*3.2),r=Math.sin(Ie*55)*.025*n;S.need==="U"?(st.crouch=Ue(st.crouch,.4,.2),st.arms=Ue(st.arms,-.7,.16),st.pos.x=t.x+r,Math.random()<.5&&Pt.spark(Gt(st.pos.x+(Math.random()-.5)*2.4,.08,st.pos.z+.4),"#d09a68",1,1.6,.2,.5,3,1)):(st.roll=Ue(st.roll,-S.sd*.5,.17),st.turn=Ue(st.turn,S.sd*.55,.17),st.armS=Ue(st.armS,1,.2),st.pos.x=Ue(t.x,Hm(),Ds.io(s))+r,st.pos.z=t.z-s*(S.kind==="rush"?.6:.1),S.kind==="shot"?Pt.gather(mh(),kt.def.glow,2,.8):Math.random()<.5&&Pt.spark(mh(),"#ff6a3a",1,.6,.2,.35,0)),ft("warn").classList.toggle("now",S.tele<.32),S.tele<=0&&G1();return}let e=S.act;if(e.t+=i,e.k==="rush"){let n=ii.copy(ga()).setY(0);if(n.z+=.2,n.x+=S.sd*.75,st.turn*=.88,st.roll=Ue(st.roll,e.t<.3?S.sd*.25:0,.25),st.armS=Ue(st.armS,e.t<.3?-.5:0,.3),e.t<.3){let s=(e.t/.3)**2;st.pos.lerpVectors(e.from,n,s),st.lean=Ue(-.4,.55,s),Pt.spark(Gt(st.pos.x,.1,st.pos.z),"#c98a5a",2,2,.2,.5,2),!e.hit&&s>.62&&(e.hit=!0,xh(S.need))}else e.t<.5?st.lean*=.85:e.t<.95?(st.pos.lerpVectors(n,t,Ds.io((e.t-.5)/.45)),st.lean*=.9,st.arms=0):vf()}else if(e.k==="wave")if(st.crouch=Ue(st.crouch,e.t<.42?-.25:0,.35),e.t<.42)st.pos.y=Math.sin(e.t/.42*Math.PI)*1.5,st.arms=1;else{if(!e.land){e.land=!0,st.pos.y=0,st.sqV-=11,st.arms=-.6,Ne=.5,Ft.boom();let s=Gt(st.pos.x,.08,st.pos.z);Pt.ring(s,"#ff8a3a",7.5,.75,!0),Pt.ring(s,"#ffe0a0",6,.75,!0),Pt.spark(s,"#c98a5a",60,7,.24,.8,9,.2)}!e.hit&&e.t>.42+.2&&(e.hit=!0,xh("U")),e.t>.42+.6&&vf()}else{if(e.n<e.max&&e.t>e.n*.95){e.n++;let n=new se(p0,new on({color:new Tt(kt.def.glow).multiplyScalar(2.6)}));pn.add(n),S.shots.push({m:n,t:0,from:mh(),need:S.need,sd:S.sd}),st.armS=-.6,e.n<e.max&&Math.random()<.5&&(S.sd*=-1,S.need=S.sd>0?"L":"R"),st.sqV+=5,Ft.swing()}{let n=e.n<e.max?1:0;st.armS=Ue(st.armS,n,.14),st.roll=Ue(st.roll,-S.sd*.5*n,.16),st.turn=Ue(st.turn,S.sd*.55*n,.16),st.pos.x=Ue(st.pos.x,Ue(t.x,Hm(),n),.14),n&&Pt.gather(mh(),kt.def.glow,1,.7)}e.n>=e.max&&!S.shots.length&&vf()}for(let n of[...S.shots]){n.t+=i/.52;let s=ga();s.y=.8,s.x+=n.sd*.3,n.m.position.lerpVectors(n.from,s,n.t),n.m.position.y+=Math.sin(n.t*3.14)*.5,n.m.scale.setScalar(1+Math.sin(Ie*40)*.12),Pt.spark(n.m.position,kt.def.glow,2,.7,.2,.35,0),!n.hit&&n.t>.93&&(n.hit=!0,xh(n.need,n.m.position)&&(n.t=9)),n.t>1.35&&(pn.remove(n.m),S.shots.splice(S.shots.indexOf(n),1))}}function X1(i){let t=ga(),e=st.home.clone().lerp(t,.42),n=C1();e.y=t.y,e.addScaledVector(n,-.85),S.last+=i,S.cool-=i,S.dgCool-=i,S.hurt=Math.max(0,S.hurt-i);let s=S.rush>0||S.last<.38?1:0;S.eng+=(s-S.eng)*(1-Math.exp(-i*(s?15:7))),S.last>1.6&&(S.combo=0,ft("combo").textContent=""),Q.pos.lerpVectors(t,e,S.eng);let r=0;if(S.dg){let a=S.dg;a.t+=i;let o=Math.min(1,a.t/a.d),l=Math.sin(o*Math.PI);a.dir==="side"?(Q.pos.addScaledVector(n,a.s*(1.2+a.d*1.6)*Math.min(1,l*1.25)),a.y=l*.35+a.y0*(1-o),Q.pos.y+=a.y,r=a.s*Ds.io(o)*6.283):a.dir==="up"?(a.y=Math.pow(Math.max(0,l),1-.9*S.ag.fly)*Math.min(2.9,1+a.d*1.8,Math.max(.9,3.5-at.info.H*Q.scale))+a.y0*(1-o),Q.pos.y+=a.y):Q.pos.z+=l*.9,Math.random()<.8&&Pt.spark(ke(),"#9fe8ff",2,.8,.2,.3,0),o>=1&&(S.dg=null,S.dgCool=.06,Q.sqV-=4)}S.hop=Math.max(0,S.hop-i*2.6),S.yaw*=Math.exp(-i*10),S.tiltV=(S.tiltV||0)*Math.exp(-i*9),S.spin=Math.max(0,S.spin-i*34),Q.pos.y+=Math.sin(Math.min(1,S.hop*2)*Math.PI*.5)*S.hop*1.1,S.recoil=Math.max(0,(S.recoil||0)-i),Q.pos.z+=S.recoil*.8,S.hurt>0&&(Q.pos.z+=Math.sin(S.hurt/.5*Math.PI)*.8),Q.yaw=r0+S.yaw+S.spin,Q.tilt=S.tiltV+(S.eng-(S.pe||0))*2-(S.hurt>0?.5*S.hurt:0),S.pe=S.eng,Q.roll=r}function q1(i){if(!S.over&&(S.t+=i,S.slowHud=(S.slowHud||0)+i,S.rush>0&&(S.rush-=i,xa(),S.rush<=0&&H1()),!S.over&&(X1(i),W1(i),S.ctr>0?(rs()||(S.ctr-=i),ft("ctrB").style.transform=`scaleX(${zn(S.ctr/S.ctrM,0,1)})`,Math.random()<.5&&Pt.spark(ke().add(Gt((Math.random()-.5)*1.2,-.4,(Math.random()-.5)*1.2)),"#ffd23c",1,.6,.15,.6,-2,1),S.ctr<=0&&(ft("ctr").style.display="none")):ft("ctr").style.display="none",S.open>0&&!rs()&&(S.open-=i,S.open<=0&&S.mk?.k==="circ"&&S.mk.say?.startsWith("\u3088\u3051\u305F\u3089")&&as()),S.mk))){let t=S.mk;t.spin&&!rs()&&S.stun<=0&&(t.a+=t.spin*i,t.p=o0(t.a)),Io()}}async function Y1(){S.over=!0,S.on=!1,Ih(),Ai(""),ss(0);let i=Pn(),t=kt.def.glow;S.rush=0,S.gauge=Math.min(.5,S.gauge),os(.22,.7),Yn(.8),Ft.hit(3),Ne=.5,In([60,40,120]),await fr(.28),kt.group.visible=!1,Ft.boom(),Ne=.75,Pt.burst(i,kt.def.body().prims[0].col,60),Pt.spark(i,t,190,10,.3,1.3,5),Pt.spark(i,"#fff0c0",60,6,.2,1.6,2),Pt.ring(i,t,6,.7,!1,$t),Pt.ring(Gt(i.x,.07,i.z),"#ffd0a0",7,.8,!0),at.mouthOpen=1;let e=ga(),n=Q.pos.clone();wi(.4,l=>{Q.pos.lerpVectors(n,e,l),Q.tilt*=.8,Q.roll*=.8});let s=o1(kt.def.boss);await fr(.45),Zn("\u3052\u304D\u306F\uFF01","#ffd23c",1.3),Ft.win(),ca("calm"),Ve("battle",!1);let r=Array.from({length:16},(l,c)=>{let h=new se(p0,Z1);h.scale.setScalar(.42),pn.add(h);let d=Gt(i.x+(Math.random()-.5)*4.5,.25,i.z+Math.random()*3);return{m:h,e:d,d:.55+c*.055}}),a=Q.yaw;Vi(.25,.18,Lo(6.6,4),e.x,1.15,e.z-.2,3.2);let o=0;await wi(1.9,l=>{let c=l*1.9;Q.yaw=Ue(a,6.283+.25,Math.min(1,l*2.2)),Q.pos.y=e.y+Math.abs(Math.sin(l*12.57))*.5*(l>.25?1:0),r.forEach((h,d)=>{if(!h.x){if(c<.5){let u=c/.5;h.m.position.lerpVectors(i,h.e,u),h.m.position.y+=Math.sin(u*3.14)*1.8}else if(c>h.d){let u=Math.min(1,(c-h.d)/.3);h.m.position.lerpVectors(h.e,ke(),u*u),u>=1&&(h.x=1,pn.remove(h.m),Ft.orb(o++),Pt.spark(ke(),"#9dff6a",6,3,.13,.4,2),Q.sqV+=2)}}})},Ds.lin),r.forEach(l=>pn.remove(l.m)),V.exp+=s,Xe(ke().add(Gt(0,1,0)),`\u3051\u3044\u3051\u3093\u3061 +${s}`,"exp"),Ft.charge(3),await fr(.7),S.resolve(!0)}var Z1=new on({color:new Tt(.9,3.2,.5)});async function $1(){S.over=!0,S.on=!1,Ih(),ss(0),Ai(""),os(.3,.6),ca("calm"),Ft.lose(),at.openT=0,at.mouthOpen=.6;let i=Q.pos.y,t=Q.tilt,e=ga();await wi(.8,n=>{Q.roll=n*1.5,Q.tilt=t*(1-n),Q.pos.y=Ue(i,e.y*.65,n)},Ds.in),await fr(.6),S.resolve(!1)}function Vm(){let i=[qn.position.clone(),$t.position.clone(),$t.quaternion.clone(),$t.aspect],t=bn.getSize(new rt),e=bn.getPixelRatio(),n=Math.max(at.info.H,at.info.W)*Q.scale,s=ke();kt&&(kt.group.visible=!1),qn.rotation.set(0,0,0),at.openT=at.open=1,at.face(1,!1),bn.setPixelRatio(1),bn.setSize(240,240,!1),$t.aspect=1,$t.position.set(s.x+.9,s.y+.5,s.z+n*1.75),$t.lookAt(s),$t.updateProjectionMatrix(),bn.render(pn,$t);let r=pr.toDataURL("image/jpeg",.8);return bn.setPixelRatio(e),bn.setSize(t.x,t.y,!1),$t.position.copy(i[1]),$t.quaternion.copy(i[2]),$t.aspect=i[3],$t.updateProjectionMatrix(),kt&&(kt.group.visible=!0),r}var J1=["stage","lv","power","mat","exp","parts","sh","tech","birth","sp","age","name","id"];function yf(){fe.run=Object.fromEntries(J1.map(i=>[i,V[i]])),Ti()}function m0(){Object.assign(V,structuredClone(fe.run)),V.parts.back===void 0&&(V.parts.neck=0,V.parts.back=["dragon","akuma","bird"].includes(V.sp)?V.parts.arm:0,V.sh.neck=[0,0],V.sh.back=[0,0]),at.reset();for(let i of On)at.stT[i]=at.st[i]=hi(i);Ns(!0),at.ch=at.chT,at.dr=at.drT,at.box=at.boxT,at.setGrow(V.parts,!0);for(let i of[at.mat,at.lidMat])ia(i,vn[V.mat],1,Of())}function K1(){let i={id:V.id,n:V.name,i:V.shot,s:V.stage,l:V.lv,m:V.sp==="egg"?"\u3075\u308F\u3075\u308F":vn[V.mat].name,t:_a()},t=fe.zukan.findIndex(e=>e.id&&e.id===V.id);t>=0&&fe.zukan.splice(t,1),fe.zukan.unshift(i),fe.zukan.length=Math.min(fe.zukan.length,24)}async function j1(i){at.measure();let t=yn[V.sp];i&&(V.name=Fm[Math.floor(Math.random()*Fm.length)]);let e=i||V.shownAge!==V.age;V.shownAge=V.age,Q.yawT=null,Q.yaw=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));let n=Q.yaw;if(Vi(.2,.05,Lo(5.4,3.5),0,Q.pos.y,0,5),await wi(.45,s=>{Q.yaw=n*(1-s)}),!e){V.shot=Vm();return}for(let s=0;s<3;s++)Q.sqV+=4+s*3,Ne=.08+s*.06,Ft.stamp(),Pt.spark(Q.pos,"#ffd890",14,4,.12,.5,5),await fr(.2-s*.04);at.openT=1,at.open=1,at.mouthOpen=1,Yn(.9),Ne=.45,V.sp==="egg"?Ft.piyo():Ft.roar(!1),Ft.rare(),Pt.ring(Q.pos,"#ffe9a8",5,.6,!1,$t),Pt.spark(Q.pos,"#ffd23c",110,8,.2,1,4),In([30,30,100]),Zn(V.name,"#ffd23c",1.6,V.sp==="egg"?"\u3072\u3088\u3053":`${vn[V.mat].name}\u306E ${_a()}`),await fr(1.5),at.mouthOpen=.2,V.shot=Vm()}var Mf=!1;async function Lh(i){if(Mf)return;Mf=!0,Ft.tap(),Ve("ask",!1),S.gauge=0;let t=!!i||!fe.run,e;for(t?(V.stage=0,V.id=Date.now(),V.shownAge=-1):(m0(),V.shownAge=V.age);await m1(t),await j1(t),t=!1,yf(),K1(),Ti(),e=await L1(),!!e;)V.stage++,V.stage>fe.best&&(fe.best=V.stage,Ti()),yf(),await Q1();V.exp+=5,yf(),Ve("battle",!1),ft("rTitle").textContent="\u304A\u3057\u3044\uFF01",ft("rImg").src=V.shot,ft("rName").textContent=V.name;let n=Nf.find(s=>V.lv<s);ft("rInfo").textContent=`${V.stage}\u305F\u3044 \u3052\u304D\u306F\u30FBLv.${V.lv} ${_a()}`+(n?`
\u3064\u304E\u306E \u3057\u3093\u304B\u306F Lv.${n}`:""),we="result",Ve("result"),Mf=!1}async function Q1(){let i=Q.pos.clone(),t=Q.scale,e=Q.yaw%6.283;we="move",await wi(.7,n=>{Q.pos.lerpVectors(i,Gt(0,.95-at.info.bottom,0),n),Q.pos.y+=Math.sin(n*3.14)*1.4,Q.scale=Ue(t,1,n),Q.yaw=e*(1-n),Q.tilt*=.9,Q.roll*=.9,Th.pedestal.position.y=-1.3*(1-n)})}var Sn=(i,t)=>ft(i).addEventListener("click",()=>{dh(),t()});Sn("play",()=>Lh(!1));Sn("again",()=>Lh(!1));Sn("fresh",()=>{Ft.tap(),Ve("ask")});Sn("askY",()=>Lh(!0));Sn("askN",()=>{Ft.tap(),Ve("ask",!1)});Sn("toTitle",()=>{Ft.tap(),Xm()});Sn("done",()=>{dt.on&&we==="sculpt"&&(Ft.tap(),dt.resolve())});Sn("round",x1);Sn("goal",()=>{Ft.tap(),Km()});Sn("pickX",()=>{Ft.tap(),fe.goal="",Ti(),Ve("pick",!1),zf()});for(let i of ft("parts").children)i.addEventListener("click",()=>{dh(),dt.on&&(Ft.tap(),Do(i.dataset.p))});Sn("snd",()=>{let i=ft("snd").classList.toggle("off");Dm(i)});Sn("zukanBtn",()=>{Ft.tap(),ft("spl").replaceChildren(...Object.keys(yn).slice(1).map(t=>{let e=document.createElement("span"),n=fe.sp.includes(t);e.className=n?"":"no";let s=document.createElement("b"),r=document.createElement("small");s.textContent=n?yn[t].name:"\uFF1F\uFF1F\uFF1F";let a=Object.entries(yn[t].r).sort((o,l)=>l[1]-o[1]).map(([o])=>aa[o]);return r.textContent=a.length>1?a.join("\uFF0B"):a[0]+" \u3060\u3051",e.append(s,r),e})),ft("mats").replaceChildren(...vn.map(t=>{let e=document.createElement("span"),n=fe.mats.includes(t.id);return e.textContent=n?t.name:"\uFF1F\uFF1F\uFF1F",e.className=n?"":"no",e}));let i=fe.zukan.map(t=>{let e=document.createElement("div"),n=new Image,s=document.createElement("b");return n.src=t.i,n.alt="",s.textContent=t.n,e.append(n,s,`${t.m}\u30FB${t.t}\u30FB${t.s}\u305F\u3044`),e});if(!i.length){let t=document.createElement("p");t.textContent="\u3064\u304F\u3063\u305F \u30E2\u30F3\u30B9\u30BF\u30FC\u304C \u3053\u3053\u306B \u306A\u3089\u3076\u3088",i.push(t)}ft("zList").replaceChildren(...i),Ve("zukan"),Ve("title",!1)});Sn("wazaBtn",()=>{Ft.tap(),Ve("waza"),Ve("title",!1)});Sn("wClose",()=>{Ve("waza",!1),Ve("title")});Sn("reTut",()=>{fe.tut=0,Ti(),Ve("waza",!1),Lh(!1)});Sn("skip",()=>{S.tut>=0&&S.on&&l0()});Sn("zClose",()=>{Ve("zukan",!1),Ve("title")});var Pf=!1;document.addEventListener("visibilitychange",()=>{Pf=document.hidden,Nm(Pf),Eh=performance.now()});var Eh=performance.now(),bf=0,Sf=0,Gm=new Vn;function qf(i){Um(),gh>0&&(gh-=i,gh<=0&&(wf=1)),y1(i);let t=i*wf;vh>0&&(vh-=i,t=0),Ie+=t,Zc.value=Ie;for(let f of[...Ef]){f.t+=t;let p=Math.min(1,f.t/f.d);f.f(p),p>=1&&(Ef.delete(f),f.r())}we==="sculpt"&&dt.on&&((dt.chk=(dt.chk||0)+t)>.12&&(dt.chk=0,at.measure(),ma(),Vi(...kf(),3)),bh(),(j.id===null||j.onClay)&&(Q.yaw+=(Q.yawT-Q.yaw)*(1-Math.exp(-t*7))),V.exp<=0&&!dt.rounding?(dt.done+=t,dt.done>1.6&&dt.resolve()):dt.done=0),we==="title"&&(Q.yaw=Math.sin(Ie*.7)*.55,at.measure&&bh()),we==="battle"&&q1(t),Q.sqV+=(-Q.sq*190-Q.sqV*11)*t,Q.sq=zn(Q.sq+Q.sqV*t,-.35,.3),Q.jig.multiplyScalar(.86);let e=Q.scale,n=Math.sin(Ie*3)*.012,s=1+Q.sq+n,r=1/Math.sqrt(s),a=at.info.bottom;qn.position.copy(Q.pos),qn.position.y+=a*e*(1-s),qn.position.x+=Q.jig.x,qn.position.z+=Q.jig.z,qn.scale.set(e*r,e*s,e*r),Gm.set(Q.tilt,Q.yaw,Q.roll,"YXZ"),qn.rotation.copy(Gm);{let f=1-Math.exp(-i*7),p=Of();ia(at.mat,vn[V.mat],f,p),ia(at.lidMat,vn[V.mat],f,p)}let o=we==="battle"&&S.rush>0?1:0,l=o*(.5+.5*Math.sin(Ie*22))*.35;{let f=at.limb,p=Math.exp(-t*11),_=we==="battle"?1:we==="sculpt"?0:.6,m=Ie*(we==="battle"?7:3);for(let y in f)f[y]*=p;let g=(y,M)=>{f[y]+=M*_*(1-p)};g("armR",Math.sin(m)*.3+.15),g("armL",-Math.sin(m)*.3+.15),g("legR",-Math.sin(m)*.16),g("legL",Math.sin(m)*.16),g("tail",Math.sin(m*.6)*.55),g("head",Math.sin(m*.5)*.1),we==="battle"&&S.rush<=0&&S.last>.2&&(at.mouthOpen*=.9)}if(at.mat.userData.u.uFlash.value.setRGB(l*.2,l*.8,l),we==="battle"&&S.ctr>0){let f=.16+.12*Math.sin(Ie*20);at.mat.userData.u.uFlash.value.setRGB(f,f*.7,0)}if(at.lidMat.userData.u.uFlash.value.copy(at.mat.userData.u.uFlash.value),at.update(Ie,!0,i),da.update(t,Ie,we==="title"?{head:3,arm:3,leg:3,tail:3,back:fe.run?Ei("back"):3}:Rh(),S.dg||S.rush>0?1:0),da.skin.color.set(V.sp==="akuma"?"#2a0f3a":vn[V.mat].b).multiplyScalar(V.sp==="akuma"?1:.6),kt){if(st.sqV+=(-st.sq*170-st.sqV*10)*t,st.sq=zn(st.sq+st.sqV*t,-.35,.3),st.hit=Math.max(0,st.hit-t*5),we!=="battle"||S.st==="idle"){st.lean*=.9;for(let v of["crouch","roll","turn","armS"])st[v]*=.86}st.kx*=Math.exp(-t*7);let f=kt,p=Math.sin(Ie*2.2),_=(1+st.sq+p*.018)*(1-st.crouch),m=1/Math.sqrt(_);f.group.scale.set(m,_,m),f.group.position.copy(st.pos),f.group.position.z-=st.hit*.12+st.kx,st.red&&(f.group.position.x+=Math.sin(Ie*60)*.03),f.group.rotation.set(st.lean,Math.atan2(qn.position.x-st.pos.x,qn.position.z-st.pos.z)*.8+st.turn,st.roll),f.arms.forEach((v,A)=>{let w=A?-1:1,x=we==="battle"&&(A?-1:1)===S.sd?st.armS:0;v.rotation.set(-(st.arms+x*1.5)*1.5+Math.sin(Ie*2.2+A)*.1,0,w*(st.arms*.35+x*.5+Math.sin(Ie*2.2+A*2)*.07))}),f.wings.forEach((v,A)=>{v.rotation.y=(A?-1:1)*(Math.sin(Ie*3)*.3+st.arms*.3),v.rotation.z=(A?-1:1)*Math.sin(Ie*3)*.15});let g=st.hit*.55,y=st.red*(.16+.14*Math.sin(Ie*24));f.mat.userData.u.uFlash.value.setRGB(g+y,g*.9+y*.1,g*.8);let M=(Ie+1)%4.3<.13?0:.8;f.eyes.forEach(v=>v.userData.lid(M,v.userData.side))}if(Kt.on){(Kt.hud=(Kt.hud||0)+i)>.12&&(Kt.hud=0,ma()),Kt.wob*=Math.exp(-i*4);let f=Math.sin(Ie*24)*(.03+Kt.wob*.12)+Math.sin(Ie*2)*.02;kn.position.set(0,2.05,0),kn.rotation.set(0,Ie*.2,f),kn.position.x=-f*1.1}if(Math.random()<.25&&Pt.spark(Gt((Math.random()-.5)*12,.3,(Math.random()-.5)*10-1),"#ff8a3a",1,.5,.06,4,-.25,1),Pt.update(t),z1(t),we!=="title"&&V.tech.hold>=6&&Math.random()<.12+Ps("hold")*.03&&Pt.spark(ke().add(Gt((Math.random()-.5)*1.3,-.4,(Math.random()-.5)*1.3)),dn.hold.color,1,.5,.16,.9,-1.6,1),we!=="title"&&V.tech.circ>=6){let f=Ie*5,p=ke();Math.random()<.5&&Pt.spark(Gt(p.x+Math.cos(f)*1.15,Q.pos.y+.1+at.info.bottom*.2,p.z+Math.sin(f)*1.15),dn.circ.color,1,.2,.15,.5,0)}let c=1-Math.exp(-i*Cs.k);hn.az=Ue(hn.az,Cs.az,c),hn.el=Ue(hn.el,Cs.el,c),hn.dist=Ue(hn.dist,Cs.dist,c),hn.look.lerp(Cs.look,c),Ne*=Math.exp(-i*6),Ls*=Math.exp(-i*7);let h=hn.az+Math.sin(Ie*.3)*.03,d=Math.cos(hn.el),u=hn.dist*(1-Ls*.12);$t.position.set(hn.look.x+Math.sin(h)*d*u,Math.max(.3,hn.look.y+Math.sin(hn.el)*u),hn.look.z+Math.cos(h)*d*u),$t.lookAt(hn.look),$t.position.x+=(Math.random()-.5)*Ne*.6,$t.position.y+=(Math.random()-.5)*Ne*.6}function Yf(){_h>0?fa.render():bn.render(pn,$t)}function g0(i){if(requestAnimationFrame(g0),Pf)return;let t=(i-Eh)/1e3;Eh=i,!(t<=0)&&(t<.25&&(bf+=t,++Sf>=90&&(bf/Sf>.024&&_h>0&&!If&&(_h--,Lf()),bf=0,Sf=0)),qf(Math.min(t,.05)),Yf())}Xm();qf(.016);Yf();document.fonts?.ready.then(()=>{ft("load").style.opacity=0,setTimeout(()=>ft("load").remove(),450)});If&&(window.G={agile:Bf,dodge:Wf,impact:xh,GROW:On,openPick:Km,limbAxis:Uo,clock:()=>Ie,Egg:Kt,crackEgg:Ph,styles:Zm,setSpecies:Ns,look:Of,tech:i=>wh(i),newMark:i=>{as(),i&&(S.mk={k:i,p:null,a:0,n:0,need:2,spin:0},Io(!0))},screenOf:i=>{let t=at.nearest(...Ts[i].at),e=at.anchor(t,Gt(0,0,0));return at.mesh.updateWorldMatrix(!0,!1),Is(e.applyMatrix4(at.mesh.matrixWorld))},G:V,B:S,S:dt,feats:da,selectPart:Do,PARTS:Xn,clay:at,heroS:Q,foeS:st,P:j,spawnFoe:Df,tick:qf,draw:Yf,setCam:Vi,MATS:vn,get foe(){return kt},get mode(){return we},renderer:bn,save:fe,levelUp:Vf});If||requestAnimationFrame(i=>{Eh=i,g0(i+1)});addEventListener("resize",()=>{we==="battle"?Vi(...s0(),3):we==="sculpt"?Vi(...kf(),3.5):we==="title"&&Vi(...qm(),2)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
