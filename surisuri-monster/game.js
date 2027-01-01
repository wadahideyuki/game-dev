(()=>{var np=0,Au=1,ip=2;var sr=1,sp=2,Kr=3,Bi=0,yn=1,on=2,ts=0,jr=1,Mi=2,Ru=3,Cu=4,rp=5;var rr=100,ap=101,op=102,lp=103,cp=104,hp=200,up=201,fp=202,dp=203,Pu=204,Iu=205,pp=206,mp=207,gp=208,xp=209,_p=210,vp=211,yp=212,Mp=213,bp=214,bl=0,Sl=1,wl=2,Dr=3,El=4,Tl=5,Al=6,Rl=7,nc=0,Sp=1,wp=2,ki=0,ho=1,uo=2,fo=3,ar=4,po=5,mo=6,go=7;var Lu=300,es=301,ws=302,xo=303,_o=304,Nr=1e3,Di=1001,Cl=1002,Ze=1003,ic=1004;var Du=1005;var vn=1006,Ep=1007;var bi=1008;var Yn=1009,Nu=1010,Uu=1011,Qr=1012,sc=1013,Si=1014,On=1015,en=1016,rc=1017,ac=1018,or=1020,Fu=35902,Ou=35899,Bu=1021,ku=1022,ni=1023,Ni=1026,zi=1027,oc=1028,lc=1029,Es=1030,cc=1031;var hc=1033,vo=33776,yo=33777,Mo=33778,bo=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,vc=37489,So=37490,yc=37491,Mc=37808,bc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,kc=36284,wo=36285,zc=36286;var Fa=2300,Pl=2301,yl=2302,mu=2303,gu=2400,xu=2401,_u=2402;var Tp=3200;var Eo=0,Ap=1,ns="",_n="srgb",Oa="srgb-linear",Ba="linear",Pe="srgb";var Ml=7680;var Rp=519,Cp=512,Pp=513,Ip=514,zu=515,Lp=516,Dp=517,Hu=518,Vu=519,Np=35044,To=35048;var Gu="300 es",oi=2e3,Ur=2001;function U0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var F0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(F0.Float16Array=Float16Array);function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=ka("canvas");return i.style.display="block",i}var xd={},Fr=null;function Wu(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function Fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Fp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Fp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in xd||(xd[t]=!0,te(...i))}function Op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bp={[bl]:bl,[wl]:Al,[El]:El,[Dr]:Tl,[Sl]:Sl,[Al]:wl,[Rl]:Rl,[Tl]:Dr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,La=Math.PI/180,Or=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function B0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function k0(i,t,e){return i!==t?(e-i)/(t-i):0}function Da(i,t,e){return(1-e)*i+e*t}function z0(i,t,e,n){return Da(i,t,1-Math.exp(-e*n))}function H0(i,t=1){return t-Math.abs(Xu(i,t*2)-t)}function V0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function G0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function W0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function X0(i,t){return i+Math.random()*(t-i)}function q0(i){return i*(.5-Math.random())}function Y0(i){i!==void 0&&(_d=i);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Z0(i){return i*La}function $0(i){return i*Or}function J0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function j0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ii={DEG2RAD:La,RAD2DEG:Or,generateUUID:lr,clamp:ue,euclideanModulo:Xu,mapLinear:B0,inverseLerp:k0,lerp:Da,damp:z0,pingpong:H0,smoothstep:V0,smootherstep:G0,randInt:W0,randFloat:X0,randFloatSpread:q0,seededRandom:Y0,degToRad:Z0,radToDeg:$0,isPowerOfTwo:J0,ceilPowerOfTwo:K0,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:j0,normalize:zp,denormalize:kp},ju=class ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ju.prototype.isVector2=!0;var rt=ju,Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let S=Math.acos(m),b=Math.sin(S);x=Math.sin(x*S)/b,o=Math.sin(o*S)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+_*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+p*o,d=d*x+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qu=class Qu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qu.prototype.isVector3=!0;var N=Qu,Wh=new N,vd=new Xn,tf=class tf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],x=s[6],S=s[1],b=s[4],M=s[7],R=s[2],w=s[5],g=s[8];return r[0]=a*_+o*S+l*R,r[3]=a*m+o*b+l*w,r[6]=a*x+o*M+l*g,r[1]=c*_+h*S+d*R,r[4]=c*m+h*b+d*w,r[7]=c*x+h*M+d*g,r[2]=u*_+f*S+p*R,r[5]=u*m+f*b+p*w,r[8]=u*x+f*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tf.prototype.isMatrix3=!0;var ae=tf,Xh=new ae,yd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q0(){let i={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oa]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var ye=Q0();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=ka("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tg=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qh(s[a].image)):r.push(qh(s[a]))}else r=qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var eg=0,Yh=new N,Un=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=vn,a=bi,o=ni,l=Yn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=lr(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Lu;Un.DEFAULT_ANISOTROPY=1;var ef=class ef{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,R=(x+1)/2,w=(h+u)/4,g=(d+_)/4,y=(p+m)/4;return b>M&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=g/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ef.prototype.isVector4=!0;var Ue=ef,Ll=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ec=class ec{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),us.crossVectors(n,Kn),us.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),us.crossVectors(n,Kn)),us.normalize(),Wo.crossVectors(Kn,us),s[0]=us.x,s[4]=Wo.x,s[8]=Kn.x,s[1]=us.y,s[5]=Wo.y,s[9]=Kn.y,s[2]=us.z,s[6]=Wo.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],S=n[3],b=n[7],M=n[11],R=n[15],w=s[0],g=s[4],y=s[8],C=s[12],A=s[1],I=s[5],O=s[9],F=s[13],L=s[2],D=s[6],H=s[10],k=s[14],Y=s[3],X=s[7],K=s[11],ht=s[15];return r[0]=a*w+o*A+l*L+c*Y,r[4]=a*g+o*I+l*D+c*X,r[8]=a*y+o*O+l*H+c*K,r[12]=a*C+o*F+l*k+c*ht,r[1]=h*w+d*A+u*L+f*Y,r[5]=h*g+d*I+u*D+f*X,r[9]=h*y+d*O+u*H+f*K,r[13]=h*C+d*F+u*k+f*ht,r[2]=p*w+_*A+m*L+x*Y,r[6]=p*g+_*I+m*D+x*X,r[10]=p*y+_*O+m*H+x*K,r[14]=p*C+_*F+m*k+x*ht,r[3]=S*w+b*A+M*L+R*Y,r[7]=S*g+b*I+M*D+R*X,r[11]=S*y+b*O+M*H+R*K,r[15]=S*C+b*F+M*k+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],S=l*f-c*u,b=o*f-c*d,M=o*u-l*d,R=a*f-c*h,w=a*u-l*h,g=a*d-o*h;return e*(_*S-m*b+x*M)-n*(p*S-m*R+x*w)+s*(p*b-_*R+x*g)-r*(p*M-_*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],S=e*o-n*a,b=e*l-s*a,M=e*c-r*a,R=n*l-s*o,w=n*c-r*o,g=s*c-r*l,y=h*_-d*p,C=h*m-u*p,A=h*x-f*p,I=d*m-u*_,O=d*x-f*_,F=u*x-f*m,L=S*F-b*O+M*I+R*A-w*C+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*F-l*O+c*I)*D,t[1]=(s*O-n*F-r*I)*D,t[2]=(_*g-m*w+x*R)*D,t[3]=(u*w-d*g-f*R)*D,t[4]=(l*A-a*F-c*C)*D,t[5]=(e*F-s*A+r*C)*D,t[6]=(m*M-p*g-x*b)*D,t[7]=(h*g-u*M+f*b)*D,t[8]=(a*O-o*A+c*y)*D,t[9]=(n*A-e*O-r*y)*D,t[10]=(p*w-_*M+x*S)*D,t[11]=(d*M-h*w-f*S)*D,t[12]=(o*C-a*I-l*y)*D,t[13]=(e*I-n*C+s*y)*D,t[14]=(_*b-p*R-m*S)*D,t[15]=(h*R-d*b+u*S)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,x=o*d,S=l*c,b=l*h,M=l*d,R=n.x,w=n.y,g=n.z;return s[0]=(1-(_+x))*R,s[1]=(f+M)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+x))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(p+b)*g,s[9]=(m-S)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===oi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ec.prototype.isMatrix4=!0;var Ee=ec,vr=new N,gi=new Ee,ng=new N(0,0,0),ig=new N(1,1,1),us=new N,Wo=new N,Kn=new N,bd=new Ee,Sd=new Xn,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sg=0,wd=new N,yr=new Xn,Xi=new Ee,Xo=new N,Ea=new N,rg=new N,ag=new Xn,Ed=new N(1,0,0),Td=new N(0,1,0),Ad=new N(0,0,1),Rd={type:"added"},og={type:"removed"},Mr={type:"childadded",child:null},Zh={type:"childremoved",child:null},$h=!0,Jh=!0,In=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new qn,n=new Xn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Jh,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ea,Xo,this.up):Xi.lookAt(Xo,Ea,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Xi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(og),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh=t}};In.DEFAULT_UP=new N(0,1,0);var Ge=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Xu(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kh(a,r,t+1/3),this.g=Kh(a,r,t),this.b=Kh(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ye.workingToColorSpace(Pn.copy(this),t),Math.round(ue(Pn.r*255,0,255))*65536+Math.round(ue(Pn.g*255,0,255))*256+Math.round(ue(Pn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=_n){ye.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Vs),xi.s===0&&(xi.h=Vs.h),Vs.s===0&&(Vs.h=xi.h);let n=Da(xi.h,Vs.h,e),s=Da(xi.s,Vs.s,e),r=Da(xi.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Et;Et.NAMES=Hp;var Ha=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new N,qi=new N,jh=new N,Yi=new N,br=new N,Sr=new N,Cd=new N,Qh=new N,tu=new N,eu=new N,nu=new Ue,iu=new Ue,su=new Ue,Va=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),qi.subVectors(n,e),jh.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(qi),l=_i.dot(jh),c=qi.dot(qi),h=qi.dot(jh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,n),su.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nu,r.x),a.addScaledVector(iu,r.y),a.addScaledVector(su,r.z),a}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),qi.subVectors(t,e),_i.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),_i.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Sr.subVectors(r,n),Qh.subVectors(t,n);let l=br.dot(Qh),c=Sr.dot(Qh);if(l<=0&&c<=0)return e.copy(n);tu.subVectors(t,s);let h=br.dot(tu),d=Sr.dot(tu);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(br,a);eu.subVectors(t,r);let f=br.dot(eu),p=Sr.dot(eu);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Sr,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Cd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Cd,o);let x=1/(m+_+u);return a=_*x,o=u*x,e.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ta),Yo.subVectors(this.max,Ta),wr.subVectors(t.a,Ta),Er.subVectors(t.b,Ta),Tr.subVectors(t.c,Ta),!ru(cg,wr,Er,Tr,Yo)))return!1;fs.subVectors(Er,wr),ds.subVectors(Tr,Er),Gs.subVectors(wr,Tr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Gs.z,Gs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Gs.z,0,-Gs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Gs.y,Gs.x,0];return ru(e,wr,Er,Tr,Yo)?(Zo.crossVectors(fs,ds),e=[Zo.x,Zo.y,Zo.z],ru(e,wr,Er,Tr,Yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],vi=new N,qo=new ci,wr=new N,Er=new N,Tr=new N,fs=new N,ds=new N,Gs=new N,Ta=new N,Yo=new N,Zo=new N,Ws=new N,cg=[1,0,0,0,1,0,0,0,1];function ru(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ws.fromArray(i,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=new N,$o=new rt,hg=0,Xe=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Np,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?qu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}};var $s=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ug=new ci,Aa=new N,au=new N,Ki=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ug.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(au)),this.expandByPoint(Aa.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fg=0,ai=new Ee,ou=new In,Ar=new N,jn=new ci,Ra=new ci,Ii=new N,Jo=new N,Ko=new N,Ne=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(U0(t)?Js:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,jn.min),Ko.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(Ko)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Jo.addVectors(jn.min,Ra.min),Ko.addVectors(jn.max,Ra.max),jn.expandByPoint(Jo),jn.expandByPoint(Ko)):(jn.expandByPoint(Ra.min),jn.expandByPoint(Ra.max))}jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),Ii.add(Ar)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let h=new N,d=new N,u=new N,f=new rt,p=new rt,_=new rt,m=new N,x=new N;function S(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),o[C].add(m),o[A].add(m),o[I].add(m),l[C].add(x),l[A].add(x),l[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let I=b[C],O=I.start,F=I.count;for(let L=O,D=Math.min(t.count,O+F);L<D;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,R=new N,w=new N,g=new N;function y(C){w.fromBufferAttribute(s,C),g.copy(w);let A=o[C];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),R.crossVectors(g,A);let O=R.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lu=new N,dg=new N,pg=new ae,Qn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lu.subVectors(n,e).cross(dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pg.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mg=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=jr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new N,cu=new N,jo=new N,Qo=new N,Hr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jo),o=Qo.dot(this.direction),l=-Qo.dot(jo),c=Qo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cu).addScaledVector(jo,u),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,x=n.x-a.x,S=n.y-a.y,b=n.z-a.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(h),g,y,C,A,I,O,F,L,D,H,k,Y;if(M>=R&&M>=w?(C=l,O=d,D=p,Y=x,l>=0?(g=c,y=h,A=u,I=f,F=_,L=m,H=S,k=b):(g=h,y=c,A=f,I=u,F=m,L=_,H=b,k=S)):R>=w?(C=c,O=u,D=_,Y=S,c>=0?(g=h,y=l,A=f,I=d,F=m,L=p,H=b,k=x):(g=l,y=h,A=d,I=f,F=p,L=m,H=x,k=b)):(C=h,O=f,D=m,Y=b,h>=0?(g=l,y=c,A=d,I=u,F=p,L=_,H=x,k=S):(g=c,y=l,A=u,I=d,F=_,L=p,H=S,k=x)),C===0)return null;let X=g/C,K=y/C,ht=1/C,pt=A-X*O,Ut=I-K*O,$=F-X*D,ft=L-K*D,It=H-X*Y,Bt=k-K*Y,xt=It*ft-Bt*$,Yt=pt*Bt-Ut*It,Re=$*Ut-ft*pt;if(s){if(xt<0||Yt<0||Re<0)return null}else if((xt<0||Yt<0||Re<0)&&(xt>0||Yt>0||Re>0))return null;let Ft=xt+Yt+Re;if(Ft===0)return null;let oe=ht*(xt*O+Yt*D+Re*Y);return(Ft>0?oe<0:oe>0)?null:this.at(oe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new Ee,Xs=new Hr,tl=new Ki,Id=new N,el=new N,nl=new N,il=new N,Ld=new N,Dd=new N,Nd=new N,sl=new rt,rl=new rt,al=new rt,hu=new Ue,ol=new Ue,Ud=new N,ll=new N,ne=class extends In{constructor(t=new Ne,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ol.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(hu.fromBufferAttribute(a[c],e),o?ol.addScaledVector(hu,d):ol.addScaledVector(hu.sub(n),d))}n.add(ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(tl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(tl,Id)===null||Xs.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let w=o.getX(M),g=o.getX(M+1),y=o.getX(M+2);s=cl(this,x,t,n,c,h,d,w,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let S=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=cl(this,a,t,n,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let w=M,g=M+1,y=M+2;s=cl(this,x,t,n,c,h,d,w,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let S=m,b=m+1,M=m+2;s=cl(this,a,t,n,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gg(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,el),i.getVertexAttribute("position",l,nl),i.getVertexAttribute("position",c,il);let h=gg(i,t,e,n,el,nl,il,Ud);if(h){let d=new N;Va.getBarycoord(Ud,el,nl,il,d),s&&(i.getVertexAttribute("uv",o,sl),i.getVertexAttribute("uv",l,rl),i.getVertexAttribute("uv",c,al),h.uv=new rt().addScaledVector(sl,d.x).addScaledVector(rl,d.y).addScaledVector(al,d.z)),r&&(i.getVertexAttribute("uv1",o,sl),i.getVertexAttribute("uv1",l,rl),i.getVertexAttribute("uv1",c,al),h.uv1=new rt().addScaledVector(sl,d.x).addScaledVector(rl,d.y).addScaledVector(al,d.z)),a&&(i.getVertexAttribute("normal",o,Ld),i.getVertexAttribute("normal",l,Dd),i.getVertexAttribute("normal",c,Nd),h.normal=new N().addScaledVector(Ld,d.x).addScaledVector(Dd,d.y).addScaledVector(Nd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Va.getNormal(el,nl,il,u.normal),h.face=u,h.barycoord=d}return h}var Ks=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ee,Fd=new Ee,hl=[],Od=new ci,xg=new Ee,Ca=new ne,Pa=new Ki,js=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Od.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Pa.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),t.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Fd.multiplyMatrices(n,Rr),Ca.matrixWorld=Fd,Ca.raycast(t,hl);for(let a=0,o=hl.length;a<o;a++){let l=hl[a];l.instanceId=r,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,oc,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new Ki,_g=new rt(.5,.5),ul=new N,ms=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],S=r[12],b=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,x-p,R-S).normalize(),s[1].setComponents(c+a,f+h,x+p,R+S).normalize(),s[2].setComponents(c+o,f+d,x+_,R+b).normalize(),s[3].setComponents(c-o,f-d,x-_,R-b).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,x-m,R-M).normalize();else if(s[4].setComponents(c-l,f-u,x-m,R-M).normalize(),e===oi)s[5].setComponents(c+l,f+u,x+m,R+M).normalize();else if(e===Ur)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=_g.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Ee,Nl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ul=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kd=new Ee,vu=new Hr,fl=new Ki,dl=new N,Ga=class extends In{constructor(t=new Ne,e=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;kd.copy(s).invert(),vu.copy(t.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);dl.fromBufferAttribute(d,m),zd(dl,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)dl.fromBufferAttribute(d,p),zd(dl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zd(i,t,e,n,s,r,a){let o=vu.distanceSqToPoint(i);if(o<e){let l=new N;vu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends Un{constructor(t=[],e=es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Un{constructor(t,e,n=Si,s,r,a,o=Ze,l=Ze,c,h=Ni,d=1){if(h!==Ni&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends ji{constructor(t,e=Si,n=es,s,r,a=Ze,o=Ze,l,c=Ni){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gs=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function p(_,m,x,S,b,M,R,w,g,y,C){let A=M/g,I=R/y,O=M/2,F=R/2,L=w/2,D=g+1,H=y+1,k=0,Y=0,X=new N;for(let K=0;K<H;K++){let ht=K*I-F;for(let pt=0;pt<D;pt++){let Ut=pt*A-O;X[_]=Ut*S,X[m]=ht*b,X[x]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[x]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(pt/g),d.push(1-K/y),k+=1}}for(let K=0;K<y;K++)for(let ht=0;ht<g;ht++){let pt=u+ht+D*K,Ut=u+ht+D*(K+1),$=u+(ht+1)+D*(K+1),ft=u+(ht+1)+D*K;l.push(pt,Ut,ft),l.push(Ut,$,ft),Y+=6}o.addGroup(f,Y,C),f+=Y,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ya=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,_=s+1,m=new N,x=new N;for(let S=0;S<=p;S++){let b=0,M=0,R=0,w=0;if(S<=n){let C=S/n,A=C*Math.PI/2;M=-h-t*Math.cos(A),R=t*Math.sin(A),w=-t*Math.cos(A),b=C*d}else if(S<=n+r){let C=(S-n)/r;M=-h+C*e,R=t,w=0,b=d+C*u}else{let C=(S-n-r)/n,A=C*Math.PI/2;M=h+t*Math.sin(A),R=t*Math.cos(A),w=t*Math.sin(A),b=d+u+C*d}let g=Math.max(0,Math.min(1,b/f)),y=0;S===0?y=-.5/s:S===p&&(y=.5/s);for(let C=0;C<=s;C++){let A=C/s,I=A*Math.PI*2,O=Math.sin(I),F=Math.cos(I);x.x=-R*F,x.y=M,x.z=R*O,o.push(x.x,x.y,x.z),m.set(-R*F,w,R*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+y,g)}if(S>0){let C=(S-1)*_;for(let A=0;A<s;A++){let I=C+A,O=C+A+1,F=S*_+A,L=S*_+A+1;a.push(I,O,F),a.push(O,L,F)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var xs=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,x=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function S(){let M=new N,R=new N,w=0,g=(e-t)/n;for(let y=0;y<=r;y++){let C=[],A=y/r,I=A*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,L=F*l+o,D=Math.sin(L),H=Math.cos(L);R.x=I*D,R.y=-A*n+m,R.z=I*H,d.push(R.x,R.y,R.z),M.set(D,g,H).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-A),C.push(p++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let A=_[C][y],I=_[C+1][y],O=_[C+1][y+1],F=_[C][y+1];(t>0||C!==0)&&(h.push(A,I,F),w+=3),(e>0||C!==r-1)&&(h.push(I,O,F),w+=3)}c.addGroup(x,w,0),x+=w}function b(M){let R=p,w=new rt,g=new N,y=0,C=M===!0?t:e,A=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let L=O/s*l+o,D=Math.cos(L),H=Math.sin(L);g.x=C*H,g.y=m*A,g.z=C*D,d.push(g.x,g.y,g.z),u.push(0,A,0),w.x=D*.5+.5,w.y=H*.5*A+.5,f.push(w.x,w.y),p++}for(let O=0;O<s;O++){let F=R+O,L=I+O;M===!0?h.push(L,L+1,F):h.push(L+1,L,F),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class i extends xs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let b=new N,M=new N,R=new N;for(let w=0;w<e.length;w+=3)f(e[w+0],b),f(e[w+1],M),f(e[w+2],R),l(b,M,R,S)}function l(S,b,M,R){let w=R+1,g=[];for(let y=0;y<=w;y++){g[y]=[];let C=S.clone().lerp(M,y/w),A=b.clone().lerp(M,y/w),I=w-y;for(let O=0;O<=I;O++)O===0&&y===w?g[y][O]=C:g[y][O]=C.clone().lerp(A,O/I)}for(let y=0;y<w;y++)for(let C=0;C<2*(w-y)-1;C++){let A=Math.floor(C/2);C%2===0?(u(g[y][A+1]),u(g[y+1][A]),u(g[y][A])):(u(g[y][A+1]),u(g[y+1][A+1]),u(g[y+1][A]))}}function c(S){let b=new N;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(S),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let S=new N;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let M=m(S)/2/Math.PI+.5,R=x(S)/Math.PI+.5;a.push(M,1-R)}p(),d()}function d(){for(let S=0;S<a.length;S+=6){let b=a[S+0],M=a[S+2],R=a[S+4],w=Math.max(b,M,R),g=Math.min(b,M,R);w>.9&&g<.1&&(b<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,b){let M=S*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let S=new N,b=new N,M=new N,R=new N,w=new rt,g=new rt,y=new rt;for(let C=0,A=0;C<r.length;C+=9,A+=6){S.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),R.copy(S).add(b).add(M).divideScalar(3);let I=m(R);_(w,A+0,S,I),_(g,A+2,b,I),_(y,A+4,M,I)}}function _(S,b,M,R){R<0&&S.x===1&&(a[b]=S.x-1),M.x===0&&M.z===0&&(a[b]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},$a=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hd=new N,Vd=new N,uu=new Yu,fu=new Yu,du=new Yu,Oi=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vd.subVectors(s[0],s[1]).add(s[0]),c=Vd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),uu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),fu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),du.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),fu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),du.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(uu.calc(l),fu.calc(l),du.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function vg(i,t){let e=1-i;return e*e*t}function yg(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function Na(i,t,e,n){return vg(i,t)+yg(i,e)+Mg(i,n)}function bg(i,t){let e=1-i;return e*e*e*t}function Sg(i,t){let e=1-i;return 3*e*e*i*t}function wg(i,t){return 3*(1-i)*i*i*t}function Eg(i,t){return i*i*i*t}function Ua(i,t,e,n,s){return bg(i,t)+Sg(i,e)+wg(i,n)+Eg(i,s)}var Ja=class extends ti{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends ti{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y),Ua(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends ti{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends ti{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends ti{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Na(t,s.x,r.x,a.x),Na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends ti{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Na(t,s.x,r.x,a.x),Na(t,s.y,r.y,a.y),Na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Gd(o,l.x,c.x,h.x,d.x),Gd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Oi,CubicBezierCurve:Ja,CubicBezierCurve3:Ol,EllipseCurve:Gr,LineCurve:Ka,LineCurve3:Wr,QuadraticBezierCurve:ja,QuadraticBezierCurve3:tr,SplineCurve:Qa}),kl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},to=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class extends to{constructor(t){super(t),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}};function Tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ig(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return eo(r,a,e,o,l,c,0),a}function Vp(i,t,e,n,s){let r;if(s===Vg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wd(a/n|0,i[a],i[a+1],r);return r&&qr(r,r.next)&&(io(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function eo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rg(i,n,s,r):Ag(i)){t.push(l.i,i.i,c.i),io(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cg(er(i),t),eo(i,t,e,n,s,r,2)):a===2&&Pg(i,t,e,n,s,r):eo(er(i),t,e,n,s,r,1);break}}}function Ag(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ia(s,o,r,l,a,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),x=yu(f,p,t,e,n),S=yu(_,m,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=x&&M&&M.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ia(o,h,l,d,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ia(o,h,l,d,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ia(o,h,l,d,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ia(o,h,l,d,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qr(n,s)&&Wp(n,e,e.next,s)&&no(n,s)&&no(s,n)&&(t.push(n.i,e.i,s.i),io(e),io(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function Pg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kg(a,o)){let l=Xp(a,o);a=er(a,a.next),l=er(l,l.next),eo(a,t,e,n,s,r,0),eo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ig(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Vp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bg(c))}s.sort(Lg);for(let r=0;r<s.length;r++)e=Dg(s[r],e);return e}function Lg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dg(i,t){let e=Ng(i,t);if(!e)return t;let n=Xp(e,i);return er(n,n.next),er(e,e.next)}function Ng(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qr(i,e))return e;do{if(qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);no(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Ug(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Ug(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Fg(i,t,e,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ia(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Gp(i,t,e,n,s,r,a,o)}function kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zg(i,t)&&(no(i,t)&&no(t,i)&&Hg(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||qr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function Wp(i,t,e,n){let s=ml(Ye(i,t,e)),r=ml(Ye(i,t,n)),a=ml(Ye(e,n,i)),o=ml(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&pl(i,e,t)||r===0&&pl(i,n,t)||a===0&&pl(e,i,n)||o===0&&pl(e,t,n))}function pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ml(i){return i>0?1:i<0?-1:0}function zg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function no(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xp(i,t){let e=Mu(i.i,i.x,i.y),n=Mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wd(i,t,e,n){let s=Mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bu=class{static triangulate(t,e,n=2){return Tg(t,e,n)}},Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xd(t),qd(n,t);let a=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,qd(n,e[l]);let o=bu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends Ne{constructor(t=new Xr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Gg,b,M=!1,R,w,g,y;if(x){b=x.getSpacedPoints(h),M=!0,u=!1;let it=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,it),w=new N,g=new N,y=new N}u||(m=0,f=0,p=0,_=0);let C=o.extractPoints(c),A=C.shape,I=C.holes;!Ys.isClockWise(A)&&(A=A.reverse());for(let it=0,_t=I.length;it<_t;it++){let mt=I[it];Ys.isClockWise(mt)&&(I[it]=mt.reverse())}function F(it){let mt=10000000000000001e-36,kt=it[0];for(let Tt=1;Tt<=it.length;Tt++){let le=Tt%it.length,Zt=it[le],xe=Zt.x-kt.x,be=Zt.y-kt.y,Ce=xe*xe+be*be,z=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(kt.x),Math.abs(kt.y)),nn=mt*z*z;if(Ce<=nn){it.splice(le,1),Tt--;continue}kt=Zt}}F(A),I.forEach(F);let L=I.length,D=A;for(let it=0;it<L;it++){let _t=I[it];A=A.concat(_t)}function H(it,_t,mt){return _t||Qt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(_t,mt)}let k=A.length;function Y(it,_t,mt){let kt,Tt,le,Zt=it.x-_t.x,xe=it.y-_t.y,be=mt.x-it.x,Ce=mt.y-it.y,z=Zt*Zt+xe*xe,nn=Zt*Ce-xe*be;if(Math.abs(nn)>Number.EPSILON){let _e=Math.sqrt(z),Oe=Math.sqrt(be*be+Ce*Ce),vt=_t.x-xe/_e,$e=_t.y+Zt/_e,jt=mt.x-Ce/Oe,re=mt.y+be/Oe,P=((jt-vt)*Ce-(re-$e)*be)/(Zt*Ce-xe*be);kt=vt+Zt*P-it.x,Tt=$e+xe*P-it.y;let E=kt*kt+Tt*Tt;if(E<=2)return new rt(kt,Tt);le=Math.sqrt(E/2)}else{let _e=!1;Zt>Number.EPSILON?be>Number.EPSILON&&(_e=!0):Zt<-Number.EPSILON?be<-Number.EPSILON&&(_e=!0):Math.sign(xe)===Math.sign(Ce)&&(_e=!0),_e?(kt=-xe,Tt=Zt,le=Math.sqrt(z)):(kt=Zt,Tt=xe,le=Math.sqrt(z/2))}return new rt(kt/le,Tt/le)}let X=[];for(let it=0,_t=D.length,mt=_t-1,kt=it+1;it<_t;it++,mt++,kt++)mt===_t&&(mt=0),kt===_t&&(kt=0),X[it]=Y(D[it],D[mt],D[kt]);let K=[],ht,pt=X.concat();for(let it=0,_t=L;it<_t;it++){let mt=I[it];ht=[];for(let kt=0,Tt=mt.length,le=Tt-1,Zt=kt+1;kt<Tt;kt++,le++,Zt++)le===Tt&&(le=0),Zt===Tt&&(Zt=0),ht[kt]=Y(mt[kt],mt[le],mt[Zt]);K.push(ht),pt=pt.concat(ht)}let Ut;if(m===0)Ut=Ys.triangulateShape(D,I);else{let it=[],_t=[];for(let mt=0;mt<m;mt++){let kt=mt/m,Tt=f*Math.cos(kt*Math.PI/2),le=p*Math.sin(kt*Math.PI/2)+_;for(let Zt=0,xe=D.length;Zt<xe;Zt++){let be=H(D[Zt],X[Zt],le);Yt(be.x,be.y,-Tt),kt===0&&it.push(be)}for(let Zt=0,xe=L;Zt<xe;Zt++){let be=I[Zt];ht=K[Zt];let Ce=[];for(let z=0,nn=be.length;z<nn;z++){let _e=H(be[z],ht[z],le);Yt(_e.x,_e.y,-Tt),kt===0&&Ce.push(_e)}kt===0&&_t.push(Ce)}}Ut=Ys.triangulateShape(it,_t)}let $=Ut.length,ft=p+_;for(let it=0;it<k;it++){let _t=u?H(A[it],pt[it],ft):A[it];M?(g.copy(R.normals[0]).multiplyScalar(_t.x),w.copy(R.binormals[0]).multiplyScalar(_t.y),y.copy(b[0]).add(g).add(w),Yt(y.x,y.y,y.z)):Yt(_t.x,_t.y,0)}for(let it=1;it<=h;it++)for(let _t=0;_t<k;_t++){let mt=u?H(A[_t],pt[_t],ft):A[_t];M?(g.copy(R.normals[it]).multiplyScalar(mt.x),w.copy(R.binormals[it]).multiplyScalar(mt.y),y.copy(b[it]).add(g).add(w),Yt(y.x,y.y,y.z)):Yt(mt.x,mt.y,d/h*it)}for(let it=m-1;it>=0;it--){let _t=it/m,mt=f*Math.cos(_t*Math.PI/2),kt=p*Math.sin(_t*Math.PI/2)+_;for(let Tt=0,le=D.length;Tt<le;Tt++){let Zt=H(D[Tt],X[Tt],kt);Yt(Zt.x,Zt.y,d+mt)}for(let Tt=0,le=I.length;Tt<le;Tt++){let Zt=I[Tt];ht=K[Tt];for(let xe=0,be=Zt.length;xe<be;xe++){let Ce=H(Zt[xe],ht[xe],kt);M?Yt(Ce.x,Ce.y+b[h-1].y,b[h-1].x+mt):Yt(Ce.x,Ce.y,d+mt)}}}It(),Bt();function It(){let it=s.length/3;if(u){let _t=0,mt=k*_t;for(let kt=0;kt<$;kt++){let Tt=Ut[kt];Re(Tt[2]+mt,Tt[1]+mt,Tt[0]+mt)}_t=h+m*2,mt=k*_t;for(let kt=0;kt<$;kt++){let Tt=Ut[kt];Re(Tt[0]+mt,Tt[1]+mt,Tt[2]+mt)}}else{for(let _t=0;_t<$;_t++){let mt=Ut[_t];Re(mt[2],mt[1],mt[0])}for(let _t=0;_t<$;_t++){let mt=Ut[_t];Re(mt[0]+k*h,mt[1]+k*h,mt[2]+k*h)}}n.addGroup(it,s.length/3-it,0)}function Bt(){let it=s.length/3,_t=0;xt(D,_t),_t+=D.length;for(let mt=0,kt=I.length;mt<kt;mt++){let Tt=I[mt];xt(Tt,_t),_t+=Tt.length}n.addGroup(it,s.length/3-it,1)}function xt(it,_t){let mt=it.length;for(;--mt>=0;){let kt=mt,Tt=mt-1;Tt<0&&(Tt=it.length-1);for(let le=0,Zt=h+m*2;le<Zt;le++){let xe=k*le,be=k*(le+1),Ce=_t+kt+xe,z=_t+Tt+xe,nn=_t+Tt+be,_e=_t+kt+be;Ft(Ce,z,nn,_e)}}}function Yt(it,_t,mt){l.push(it),l.push(_t),l.push(mt)}function Re(it,_t,mt){oe(it),oe(_t),oe(mt);let kt=s.length/3,Tt=S.generateTopUV(n,s,kt-3,kt-2,kt-1);de(Tt[0]),de(Tt[1]),de(Tt[2])}function Ft(it,_t,mt,kt){oe(it),oe(_t),oe(kt),oe(_t),oe(mt),oe(kt);let Tt=s.length/3,le=S.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);de(le[0]),de(le[1]),de(le[3]),de(le[1]),de(le[2]),de(le[3])}function oe(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function de(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,t.options)}},Gg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-p),new rt(_,1-x)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-p),new rt(m,1-x)]}};function Wg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qi=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},nr=class i extends Ne{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new rt,f=new N,p=new N,_=new N,m=0,x=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,x=t[S+1].y-t[S].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,x=t[S+1].y-t[S].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let S=0;S<=e;S++){let b=n+S*h*s,M=Math.sin(b),R=Math.cos(b);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*R,a.push(d.x,d.y,d.z),u.x=S/e,u.y=w/(t.length-1),o.push(u.x,u.y);let g=l[3*w+0]*M,y=l[3*w+1],C=l[3*w+0]*R;c.push(g,y,C)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){let M=b+S*t.length,R=M,w=M+t.length,g=M+t.length+1,y=M+1;r.push(R,w,y),r.push(g,y,w)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _s=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let S=x*u-a;for(let b=0;b<c;b++){let M=b*d-r;p.push(M,-S,0),_.push(0,0,1),m.push(b/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<o;S++){let b=S+c*x,M=S+c*(x+1),R=S+1+c*(x+1),w=S+1+c*x;f.push(b,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Yr=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new N,p=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let S=x+m,b=S,M=S+n+1,R=S+n+2,w=S+1;o.push(b,M,w),o.push(M,R,w)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var hn=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let S=[],b=x/n,M=a+b*o,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R),g=0;x===0&&a===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let C=y/e,A=s+C*r;d.x=-w*Math.cos(A),d.y=R,d.z=w*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+g,1-b),S.push(c++)}h.push(S)}for(let x=0;x<n;x++)for(let S=0;S<e;S++){let b=h[x][S+1],M=h[x][S],R=h[x+1][S],w=h[x+1][S+1];(x!==0||a>0)&&f.push(b,M,w),(x!==n-1||l<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,p=new N;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let x=0;x<=s;x++){let S=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(S),f.y=(t+e*Math.cos(m))*Math.sin(S),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,S=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(x,S,M),l.push(S,b,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vs=class i extends Ne{constructor(t=new tr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new rt,h=new N,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),S(),x()}function m(b){h=t.getPointAt(b/e,h);let M=a.normals[b],R=a.binormals[b];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,y=Math.sin(g),C=-Math.cos(g);l.x=C*M.x+y*R.x,l.y=C*M.y+y*R.y,l.z=C*M.z+y*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let R=(s+1)*(b-1)+(M-1),w=(s+1)*b+(M-1),g=(s+1)*b+M,y=(s+1)*(b-1)+M;p.push(R,w,y),p.push(w,g,y)}}function S(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yd(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var is={clone:cr,merge:Ln},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Xg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$r=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ro=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zl=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:r=t,o=2*e-n;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:a=t,l=2*n-e;break;case _u:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,S=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+S*a[c+R]+b*a[l+R]+M*a[d+R];return r}},Gl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],x=f*u+p*2,S=d[x],b=d[x+1],M=t*u+p*2,R=h[M],w=h[M+1],g=$g(n,e,S,R,s);r[p]=qp(g,_,b,w,m)}return r}};function qp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $g(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gl(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gl(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&O0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Pl;var Ms=class extends ei{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Fa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ei{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Fa;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new Jl,Kl=class{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var pu=new Ee,Jd=new N,Kd=new N,Ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xl=new N,_l=new Xn,Li=new N,oo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,_l,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xl,_l,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new N,jd=new rt,Qd=new rt,Nn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ir=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends Ql{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pr=-90,Ir=1,Ss=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new Nn(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new Nn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new Nn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new Nn(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Jg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jg(){this._document.hidden===!1&&this.reset()}var $u="\\[\\]\\.:\\/",Kg=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",jg="[^"+$u.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Ju),tx=/(WCOD+)?/.source.replace("WCOD",jg),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),ix=new RegExp("^"+Qg+tx+ex+nx+"$"),sx=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],wu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(n)||vl.includes(e.objectIndex)||vl.includes(s)||vl.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=wu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var tp=new Ee,co=class{constructor(t,e,n=0,s=1/0){this.ray=new Hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(t,e=!0,n=[]){return Eu(t,this,n,e),n.sort(ep),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Eu(t[s],this,n,e);return n.sort(ep),n}};function ep(i,t){return i.distance-t.distance}function Eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Eu(r[a],t,e,!0)}}var nf=class nf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nf.prototype.isMatrix2=!0;var Tu=nf;function Ku(i,t,e,n){let s=rx(n);switch(e){case Bu:return i*t;case oc:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case ku:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case _c:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case So:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(i){switch(i){case Yn:case Nu:return{byteLength:1,components:1};case Qr:case Uu:case en:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case Si:case sc:case On:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fx(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ANISOTROPY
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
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
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,kv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:vx,aomap_pars_fragment:yx,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Ex,iridescence_fragment:Tx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Nx,color_vertex:Ux,common:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Gx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:qx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:s_,envmap_vertex:Zx,fog_vertex:$x,fog_pars_vertex:Jx,fog_fragment:Kx,fog_pars_fragment:jx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:f_,lights_fragment_end:d_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:E_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:P_,normal_fragment_maps:I_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:H_,premultiplied_alpha_fragment:V_,project_vertex:G_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:$_,shadowmap_vertex:J_,shadowmask_pars_fragment:K_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:fv,background_frag:dv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:_v,depth_frag:vv,distance_vert:yv,distance_frag:Mv,equirect_vert:bv,equirect_frag:Sv,linedashed_vert:wv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Iv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:zv,points_frag:Hv,shadow_vert:Vv,shadow_frag:Gv,sprite_vert:Wv,sprite_frag:Xv},hr=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:ts});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=vn),new Ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new ne(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(i,t,e){return new hr(i,{minFilter:bi,generateMipmaps:t,type:en,colorSpace:Oa,depthBuffer:e})}function na(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:yn,blending:ts,depthTest:!1,depthWrite:!1})}function Zp(i){return na(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(i){return na(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,Jp=256,Yv=512,af=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ao(6/r),16),qv),o=Math.min(2*a,Jp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wc(a,!1,!1),n.texture.minFilter=vn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),Jp),Yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zv(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Vi={basic:{uniforms:Ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Et(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Ln([Lt.points,Lt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Ln([Lt.common,Lt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Ln([Lt.sprite,Lt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Ln([Lt.lights,Lt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Vi.physical={uniforms:Ln([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Hc={r:0,b:0,g:0},$v=new Ee,gm=new ae;gm.set(-1,0,0,0,1,0,0,0,1);function Jv(i,t,e,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===es||g===ws||g===xo||g===_o)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let y=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==y){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new af(i)),g.renderTarget=p.fromTexture(w,y,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function x(R){let w=!1,g=_(R);g===null?b(a,o):g&&g.isColor&&(b(g,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,w){let g=_(w);g&&g.isCubeTexture?(c===void 0&&(c=new ne(new gs(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:cr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=ye.getTransfer(g.colorSpace)!==Pe,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ne(new _s(2,2),new Ke({name:"BackgroundMaterial",uniforms:cr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ye.getTransfer(g.colorSpace)!==Pe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function b(R,w){R.getRGB(Hc,Zu(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,b(a,o)},render:x,addToRenderList:S,dispose:M}}function Kv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,O,F,L,D){let H=!1,k=d(I,L,F,O);r!==k&&(r=k,c(r.object)),H=f(I,L,F,D),H&&p(I,L,F,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(I,O,F,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,O,F,L){let D=L.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let k=I.isInstancedMesh===!0?I.id:0,Y=H[k];Y===void 0&&(Y={},H[k]=Y);let X=Y[F.id];X===void 0&&(X={},Y[F.id]=X);let K=X[D];return K===void 0&&(K=u(l()),X[D]=K),K}function u(I){let O=[],F=[],L=[];for(let D=0;D<e;D++)O[D]=0,F[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,O,F,L){let D=r.attributes,H=O.attributes,k=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=D[X],pt=H[X];if(pt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor)),ht===void 0||ht.attribute!==pt||pt&&ht.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(I,O,F,L){let D={},H=O.attributes,k=0,Y=F.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=H[X];ht===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let pt={};pt.attribute=ht,ht&&ht.data&&(pt.data=ht.data),D[X]=pt,k++}r.attributes=D,r.attributesNum=k,r.index=L}function _(){let I=r.newAttributes;for(let O=0,F=I.length;O<F;O++)I[O]=0}function m(I){x(I,0)}function x(I,O){let F=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;F[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),D[I]!==O&&(i.vertexAttribDivisor(I,O),D[I]=O)}function S(){let I=r.newAttributes,O=r.enabledAttributes;for(let F=0,L=O.length;F<L;F++)O[F]!==I[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function b(I,O,F,L,D,H,k){k===!0?i.vertexAttribIPointer(I,O,F,D,H):i.vertexAttribPointer(I,O,F,L,D,H)}function M(I,O,F,L){_();let D=L.attributes,H=F.getAttributes(),k=O.defaultAttributeValues;for(let Y in H){let X=H[Y];if(X.location>=0){let K=D[Y];if(K===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let ht=K.normalized,pt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let $=Ut.buffer,ft=Ut.type,It=Ut.bytesPerElement,Bt=ft===i.INT||ft===i.UNSIGNED_INT||K.gpuType===sc;if(K.isInterleavedBufferAttribute){let xt=K.data,Yt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Re=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)x(X.location+Ft,xt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ft=0;Ft<X.locationSize;Ft++)b(X.location+Ft,pt/X.locationSize,ft,ht,Yt*It,(Re+pt/X.locationSize*Ft)*It,Bt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)x(X.location+xt,K.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<X.locationSize;xt++)b(X.location+xt,pt/X.locationSize,ft,ht,pt*It,pt/X.locationSize*xt*It,Bt)}}else if(k!==void 0){let ht=k[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(X.location,ht);break;case 3:i.vertexAttrib3fv(X.location,ht);break;case 4:i.vertexAttrib4fv(X.location,ht);break;default:i.vertexAttrib1fv(X.location,ht)}}}}S()}function R(){C();for(let I in n){let O=n[I];for(let F in O){let L=O[F];for(let D in L){let H=L[D];for(let k in H)h(H[k].object),delete H[k];delete L[D]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let F in O){let L=O[F];for(let D in L){let H=L[D];for(let k in H)h(H[k].object),delete H[k];delete L[D]}}delete n[I.id]}function g(I){for(let O in n){let F=n[O];for(let L in F){let D=F[L];if(D[I.id]===void 0)continue;let H=D[I.id];for(let k in H)h(H[k].object),delete H[k];delete D[I.id]}}}function y(I){for(let O in n){let F=n[O],L=I.isInstancedMesh===!0?I.id:0,D=F[L];if(D!==void 0){for(let H in D){let k=D[H];for(let Y in k)h(k[Y].object),delete k[Y];delete D[H]}delete F[L],Object.keys(F).length===0&&delete n[O]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function jv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ni&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Yn&&g!==On&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:R,samples:w}}function ty(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,b=S*4,M=x.clippingState||null;l.value=M,M=h(p,u,b,f);for(let R=0;R!==b;++R)M[R]=e[R];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,M=f;b!==_;++b,M+=4)a.copy(d[b]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Kp=256,ey=3,ny=20,xm=256,_m=16,iy=3,sy=new N,ry=new Et,ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ry));let m=new Ss(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,Ao(t))}_fromTexture(t,e){t.mapping===es||t.mapping===ws?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-ey;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_m);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ay(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function oy(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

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
	`)}function ly(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function cy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===xo||f===_o)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new hr(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===xo||f===_o,_=f===es||f===ws;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new ea(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return p&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new ea(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===xo?u.mapping=es:f===_o&&(u.mapping=ws),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,b=m.count>=65535?Js:$s,M=new b(Math.ceil(S/3)*6,1),R=M.array;if(_!==null){let g=_.array;x=_.version;for(let y=0,C=0;y<S;y+=3){let A=g[y+0],I=g[y+1],O=g[y+2];R[C++]=A,R[C++]=I,R[C++]=I,R[C++]=O,R[C++]=O,R[C++]=A}}else{x=m.version;for(let g=0,y=0;g<S;g+=3){let C=g+0,A=g+1,I=g+2;R[y++]=C,R[y++]=A,R[y++]=A,R[y++]=I,R[y++]=I,R[y++]=C}}M.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function fy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function py(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*d),g=new za(w,M,R,d);g.type=On,g.needsUpdate=!0;let y=b*4;for(let A=0;A<d;A++){let I=m[A],O=x[A],F=S[A],L=M*R*4*A;for(let D=0;D<I.count;D++){let H=D*y;f===!0&&(s.fromBufferAttribute(I,D),w[L+H+0]=s.x,w[L+H+1]=s.y,w[L+H+2]=s.z,w[L+H+3]=0),p===!0&&(s.fromBufferAttribute(O,D),w[L+H+4]=s.x,w[L+H+5]=s.y,w[L+H+6]=s.z,w[L+H+7]=0),_===!0&&(s.fromBufferAttribute(F,D),w[L+H+8]=s.x,w[L+H+9]=s.y,w[L+H+10]=s.z,w[L+H+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new rt(M,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function my(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gy={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[ar]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function xy(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(h,d),f=new ir(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,S=null,b=[],M=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(w,g)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let g=a.width,y=a.height;b.length>0&&o===null&&(o=new tn(g,y,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new tn(g,y,{type:en,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ji(g,y),r===!0&&(c.format=zi,c.type=or)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let I=b[A];I.setSize&&I.setSize(g,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===ki&&b.length===0)return!1;if(S=g,g!==null){let y=g.width,C=g.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=x,m=!0;let g=performance.now(),y=(g-R)/1e3;R=g;let C=a,A=o;for(let I=0;I<b.length;I++){let O=b[I];O.enabled!==!1&&(O.render(w,A,C,y),O.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},ye.getTransfer(p)===Pe&&(d.defines.SRGB_TRANSFER="");let I=gy[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(S),w.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var vm=new Un,ym=new ji(1,1),Mm=new Xa(1),bm=new za,Sm=new Dl,wm=new Wa,jp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function by(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),fn(e,n)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),fn(e,n)}}function wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),fn(e,n)}}function Ey(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function Cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(ym):r=vm,e.setTexture2D(t||r,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sm,s)}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Mm):r=wm,e.setTextureCube(t||r,s)}function Fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bm,s)}function Oy(i){switch(i){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(i,t){i.uniform1fv(this.addr,t)}function ky(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function zy(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function Hy(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function Vy(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gy(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wy(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xy(i,t){i.uniform1iv(this.addr,t)}function qy(i,t){i.uniform2iv(this.addr,t)}function Yy(i,t){i.uniform3iv(this.addr,t)}function Zy(i,t){i.uniform4iv(this.addr,t)}function $y(i,t){i.uniform1uiv(this.addr,t)}function Jy(i,t){i.uniform2uiv(this.addr,t)}function Ky(i,t){i.uniform3uiv(this.addr,t)}function jy(i,t){i.uniform4uiv(this.addr,t)}function Qy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(ym):a=vm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sm,r[a])}function eM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(Mm):a=wm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bm,r[a])}function iM(i){switch(i){case 5126:return By;case 35664:return ky;case 35665:return zy;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return $y;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}var of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iM(e.type)}},cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function sM(i,t,e){let n=i.name,s=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),a=sf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){im(e,c===void 0?new of(o,i,t):new lf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new cf(o),im(e,d)),e=d}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rM=37297,aM=0;function oM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rm=new ae;function lM(i){ye._getMatrix(rm,ye.workingColorSpace,i);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function am(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+oM(i.getShaderSource(t),o)}else return r}function cM(i,t){let e=lM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hM={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[ar]:"ACESFilmic",[mo]:"AgX",[go]:"Neutral",[po]:"Custom"};function uM(i,t){let e=hM[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new N;function fM(){ye.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function pM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Co(i){return i!==""}function om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(gM,xM)}function xM(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hf(e)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(_M,vM)}function vM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yM={[sr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function MM(i){return yM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bM={[ws]:"ENVMAP_MODE_REFRACTION"};function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wM={[nc]:"ENVMAP_BLENDING_MULTIPLY",[Sp]:"ENVMAP_BLENDING_MIX",[wp]:"ENVMAP_BLENDING_ADD"};function EM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wM[i.combine]||"ENVMAP_BLENDING_NONE"}function TM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=MM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SM(e),d=EM(e),u=dM(e),f=pM(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(_=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?me.tonemapping_pars_fragment:"",e.toneMapping!==ki?uM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,cM("linearToOutputTexel",e.outputColorSpace),fM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),a=hf(a),a=om(a,e),a=lm(a,e),o=hf(o),o=om(o,e),o=lm(o,e),a=cm(a),o=cm(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+_+a,b=x+m+o,M=sm(s,s.VERTEX_SHADER,S),R=sm(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(R)||"",L=I.trim(),D=O.trim(),H=F.trim(),k=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let X=am(s,M,"vertex"),K=am(s,R,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+K)}else L!==""?te("WebGLProgram: Program Info Log:",L):(D===""||H==="")&&(Y=!1);Y&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(R),g=new ta(s,p),y=mM(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,rM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var AM=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ff(t),e.set(t,n)),n}},ff=class{constructor(t){this.id=AM++,this.code=t,this.usedTimes=0}};function RM(i){return i===Es||i===So||i===wo}function CM(i,t,e,n,s,r){let a=new kr,o=new uf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,C,A,I,O){let F=A.fog,L=I.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||D,H),Y=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=K!==void 0?K.length:0,pt=0;L.morphAttributes.position!==void 0&&(pt=1),L.morphAttributes.normal!==void 0&&(pt=2),L.morphAttributes.color!==void 0&&(pt=3);let Ut,$,ft,It;if(Y){let Pt=Vi[Y];Ut=Pt.vertexShader,$=Pt.fragmentShader}else{Ut=g.vertexShader,$=g.fragmentShader;let Pt=o.getVertexShaderStage(g),pe=o.getFragmentShaderStage(g);o.update(g,Pt,pe),ft=Pt.id,It=pe.id}let Bt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Yt=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Ft=!!g.map,oe=!!g.matcap,de=!!k,it=de&&k.isPMREMTexture===!0,_t=!!g.aoMap,mt=!!g.lightMap,kt=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,le=!!g.displacementMap,Zt=!!g.emissiveMap,xe=!!g.metalnessMap,be=!!g.roughnessMap,Ce=g.anisotropy>0,z=g.clearcoat>0,nn=g.diffuseRoughness>0,_e=g.dispersion>0,Oe=g.retroreflectivity>0,vt=g.iridescence>0,$e=g.sheen>0,jt=g.transmission>0,re=Ce&&!!g.anisotropyMap,P=z&&!!g.clearcoatMap,E=z&&!!g.clearcoatNormalMap,G=z&&!!g.clearcoatRoughnessMap,ot=nn&&!!g.diffuseRoughnessMap,st=vt&&!!g.iridescenceMap,yt=vt&&!!g.iridescenceThicknessMap,bt=$e&&!!g.sheenColorMap,tt=$e&&!!g.sheenRoughnessMap,et=!!g.specularMap,Mt=!!g.specularColorMap,zt=!!g.specularIntensityMap,U=jt&&!!g.transmissionMap,j=jt&&!!g.thicknessMap,lt=!!g.gradientMap,gt=!!g.alphaMap,At=g.alphaTest>0,Ct=!!g.alphaHash,ee=!!g.extensions,ct=ki;g.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let he=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Ut,fragmentShader:$,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&I.instanceColor!==null,instancingMorph:Yt&&I.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ft,matcap:oe,envMap:de,envMapMode:de&&k.mapping,envMapPMREM:it,envMapMaxLod:it?he.length-1:null,envMapSize:it?he[0].width:null,aoMap:_t,lightMap:mt,bumpMap:kt,normalMap:Tt,displacementMap:le,emissiveMap:Zt,normalMapObjectSpace:Tt&&g.normalMapType===Ap,normalMapTangentSpace:Tt&&g.normalMapType===Eo,packedNormalMap:Tt&&g.normalMapType===Eo&&RM(g.normalMap.format),metalnessMap:xe,roughnessMap:be,anisotropy:Ce,anisotropyMap:re,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:nn,diffuseRoughnessMap:ot,dispersion:_e,retroreflection:Oe,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:yt,sheen:$e,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:Mt,specularIntensityMap:zt,transmission:jt,transmissionMap:U,thicknessMap:j,gradientMap:lt,opaque:g.transparent===!1&&g.blending===jr&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:Ct,combine:g.combine,mapUv:Ft&&f(g.map.channel),aoMapUv:_t&&f(g.aoMap.channel),lightMapUv:mt&&f(g.lightMap.channel),bumpMapUv:kt&&f(g.bumpMap.channel),normalMapUv:Tt&&f(g.normalMap.channel),displacementMapUv:le&&f(g.displacementMap.channel),emissiveMapUv:Zt&&f(g.emissiveMap.channel),metalnessMapUv:xe&&f(g.metalnessMap.channel),roughnessMapUv:be&&f(g.roughnessMap.channel),anisotropyMapUv:re&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(g.sheenRoughnessMap.channel),specularMapUv:et&&f(g.specularMap.channel),specularColorMapUv:Mt&&f(g.specularColorMap.channel),specularIntensityMapUv:zt&&f(g.specularIntensityMap.channel),transmissionMapUv:U&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:gt&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Tt||Ce),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ft||gt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:pt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ft&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Pe,decodeVideoTextureEmissive:Zt&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ee&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&g.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)y.push(C),y.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(y,g),x(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function x(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let y=u[g.type],C;if(y){let A=Vi[y];C=is.clone(A.uniforms)}else C=g.uniforms;return C}function b(g,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new TM(i,y,g,s),c.push(C),h.set(y,C)),C}function M(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function PM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function IM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,x){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=p,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=m,S.group=x),t++,S}function l(u,f,p,_,m,x,S){S.reversedDepth===!0&&(m=-m);let b=o(u,f,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,f,p,_,m,x){let S=o(u,f,p,_,m,x);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||IM),n.length>1&&n.sort(f||um),s.length>1&&s.sort(f||um)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function LM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fm,i.set(n,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function DM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Et};break;case"SpotLight":e={position:new N,direction:new N,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function NM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var UM=0;function FM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function OM(i){let t=new DM,e=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ee,a=new Ee;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,x=0,S=0,b=0,M=0,R=0,w=0,g=0,y=0,C=0;c.sort(FM);for(let I=0,O=c.length;I<O;I++){let F=c[I],L=F.color,D=F.intensity,H=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Es?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=L.r*D,d+=L.g*D,u+=L.b*D;else if(F.isSunLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,K=e.get(F);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=k;let ht=X.getViewportCount();for(let pt=0;pt<ht;pt++)n.sunShadowMatrix[_+pt]=X.getMatrix(pt),n.sunShadowCascade[_+pt]=X._cascadeData[pt];_+=ht,p++}n.sun[f]=Y,f++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,K=e.get(F);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=F.shadow.matrix,R++}n.directional[m]=Y,m++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(L).multiplyScalar(D),Y.distance=H,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,n.spot[S]=Y;let X=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,X.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[S]=X.matrix,F.castShadow){let K=e.get(F);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=k,g++}S++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(L).multiplyScalar(D),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=Y,b++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let X=F.shadow,K=e.get(F);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=F.shadow.matrix,w++}n.point[x]=Y,x++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(D),Y.groundColor.copy(F.groundColor).multiplyScalar(D),n.hemi[M]=Y,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==S||A.rectAreaLength!==b||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==w||A.numSpotShadows!==g||A.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=x,A.spotLength=S,A.rectAreaLength=b,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=w,A.numSpotShadows=g,A.numSpotMaps=y,n.version=UM++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),u++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function dm(i){let t=new OM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function BM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dm(i),t.set(s,[o])):r>=a.length?(o=new dm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,HM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],VM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],pm=new Ee,Ro=new N,rf=new N;function GM(i,t,e){let n=new ms,s=new rt,r=new rt,a=new Ue,o=new zl,l=new Hl,c={},h=e.maxTextureSize,d={[Bi]:yn,[yn]:Bi,[on]:on},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:kM,fragmentShader:zM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let x=this.type;this.render=function(w,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===sp&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=x!==this.type;F&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=w.length;L<D;L++){let H=w[L],k=H.shadow;if(k===void 0){te("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Kr){if(H.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new tn(s.x,s.y,{format:Es,type:en,minFilter:vn,magFilter:vn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new ji(s.x,s.y,On),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze}else H.isPointLight?(k.map=new hr(s.x),k.map.depthTexture=new Xa(s.x,Si)):(k.map=new tn(s.x,s.y),k.map.depthTexture=new ji(s.x,s.y,Si)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Ni,this.type===sr?(k.map.depthTexture.compareFunction=X?Hu:zu,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,y);let ht=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let pt=0;pt<K;pt++){let Ut=k.getCamera(pt);if(H.isPointLight){let $=k.camera,ft=k.matrix,It=H.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),Ro.setFromMatrixPosition(H.matrixWorld),$.position.copy(Ro),rf.copy($.position),rf.add(HM[pt]),$.up.copy(VM[pt]),$.lookAt(rf),$.updateMatrixWorld(),ft.makeTranslation(-Ro.x,-Ro.y,-Ro.z),pm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pm,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(pt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=k.getFrustum(pt),M(g,y,Ut,H,ht,this.type)}k.isPointLightShadow!==!0&&this.type===Kr&&S(k,y),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,I)};function S(w,g){let y=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:Es,type:en}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,f,_,null)}function b(w,g,y,C){let A=null,I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=A.uuid,F=g.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let D=L[F];D===void 0&&(D=A.clone(),L[F]=D,g.addEventListener("dispose",R)),A=D}if(A.visible=g.visible,A.wireframe=g.wireframe,C===Kr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=y}return A}function M(w,g,y,C,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Kr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let L=t.update(w),D=w.material;if(Array.isArray(D)){let H=L.groups;for(let k=0,Y=H.length;k<Y;k++){let X=H[k],K=D[X.materialIndex];if(K&&K.visible){let ht=b(w,K,C,I);w.onBeforeShadow(i,w,g,y,L,ht,X),i.renderBufferDirect(y,null,L,ht,w,X),w.onAfterShadow(i,w,g,y,L,ht,X)}}}else if(D.visible){let H=b(w,D,C,I);w.onBeforeShadow(i,w,g,y,L,H,null),i.renderBufferDirect(y,null,L,H,w,null),w.onAfterShadow(i,w,g,y,L,H,null)}}let F=w.children;for(let L=0,D=F.length;L<D;L++)M(F[L],g,y,C,A,I)}function R(w){w.target.removeEventListener("dispose",R);for(let y in c){let C=c[y],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function WM(i,t){function e(){let U=!1,j=new Ue,lt=null,gt=new Ue(0,0,0,0);return{setMask:function(At){lt!==At&&!U&&(i.colorMask(At,At,At,At),lt=At)},setLocked:function(At){U=At},setClear:function(At,Ct,ee,ct,he){he===!0&&(At*=ct,Ct*=ct,ee*=ct),j.set(At,Ct,ee,ct),gt.equals(j)===!1&&(i.clearColor(At,Ct,ee,ct),gt.copy(j))},reset:function(){U=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,j=!1,lt=null,gt=null,At=null;return{setReversed:function(Ct){if(j!==Ct){let ee=t.get("EXT_clip_control");Ct?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;let ct=At;At=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(Ct){Ct?xt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Ct){lt!==Ct&&!U&&(i.depthMask(Ct),lt=Ct)},setFunc:function(Ct){if(j&&(Ct=Bp[Ct]),gt!==Ct){switch(Ct){case bl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,j&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){U=!1,lt=null,gt=null,At=null,j=!1}}}function s(){let U=!1,j=null,lt=null,gt=null,At=null,Ct=null,ee=null,ct=null,he=null;return{setTest:function(qt){U||(qt?xt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(qt){j!==qt&&!U&&(i.stencilMask(qt),j=qt)},setFunc:function(qt,Pt,pe){(lt!==qt||gt!==Pt||At!==pe)&&(i.stencilFunc(qt,Pt,pe),lt=qt,gt=Pt,At=pe)},setOp:function(qt,Pt,pe){(Ct!==qt||ee!==Pt||ct!==pe)&&(i.stencilOp(qt,Pt,pe),Ct=qt,ee=Pt,ct=pe)},setLocked:function(qt){U=qt},setClear:function(qt){he!==qt&&(i.clearStencil(qt),he=qt)},reset:function(){U=!1,j=null,lt=null,gt=null,At=null,Ct=null,ee=null,ct=null,he=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,x=null,S=null,b=null,M=null,R=null,w=null,g=null,y=new Et(0,0,0),C=0,A=!1,I=null,O=null,F=null,L=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Y>=2);let K=null,ht={},pt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),$=new Ue().fromArray(pt),ft=new Ue().fromArray(Ut);function It(U,j,lt,gt){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(U,Ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<lt;ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(j+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let Bt={};Bt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Dr),Tt(!1),le(Au),xt(i.CULL_FACE),mt(ts);function xt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Yt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Re(U,j){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[U]===j?!1:(i.bindFramebuffer(U,j),u[U]=j,!0)}function Ft(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function oe(U,j){let lt=p,gt=!1;if(U){lt=f.get(j),lt===void 0&&(lt=[],f.set(j,lt));let At=U.textures;if(lt.length!==At.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ee=At.length;Ct<ee;Ct++)lt[Ct]=i.COLOR_ATTACHMENT0+Ct;lt.length=At.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function de(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let it={[rr]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};it[lp]=i.MIN,it[cp]=i.MAX;let _t={[hp]:i.ZERO,[up]:i.ONE,[fp]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[_p]:i.SRC_ALPHA_SATURATE,[gp]:i.DST_COLOR,[pp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[xp]:i.ONE_MINUS_DST_COLOR,[mp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[yp]:i.ONE_MINUS_CONSTANT_COLOR,[Mp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,j,lt,gt,At,Ct,ee,ct,he,qt){if(U===ts){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),U!==rp){if(U!==x||qt!==A){if((S!==rr||R!==rr)&&(i.blendEquation(i.FUNC_ADD),S=rr,R=rr),qt)switch(U){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}b=null,M=null,w=null,g=null,y.set(0,0,0),C=0,x=U,A=qt}return}At=At||j,Ct=Ct||lt,ee=ee||gt,(j!==S||At!==R)&&(i.blendEquationSeparate(it[j],it[At]),S=j,R=At),(lt!==b||gt!==M||Ct!==w||ee!==g)&&(i.blendFuncSeparate(_t[lt],_t[gt],_t[Ct],_t[ee]),b=lt,M=gt,w=Ct,g=ee),(ct.equals(y)===!1||he!==C)&&(i.blendColor(ct.r,ct.g,ct.b,he),y.copy(ct),C=he),x=U,A=!1}function kt(U,j){U.side===on?Yt(i.CULL_FACE):xt(i.CULL_FACE);let lt=U.side===yn;j&&(lt=!lt),Tt(lt),U.blending===jr&&U.transparent===!1?mt(ts):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function le(U){U!==np?(xt(i.CULL_FACE),U!==O&&(U===Au?i.cullFace(i.BACK):U===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),O=U}function Zt(U){U!==F&&(k&&i.lineWidth(U),F=U)}function xe(U,j,lt){U?(xt(i.POLYGON_OFFSET_FILL),(L!==j||D!==lt)&&(L=j,D=lt,a.getReversed()&&(j=-j,lt=-lt),i.polygonOffset(j,lt))):Yt(i.POLYGON_OFFSET_FILL)}function be(U){U?xt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=i.TEXTURE0+H-1),K!==U&&(i.activeTexture(U),K=U)}function z(U,j,lt){lt===void 0&&(K===null?lt=i.TEXTURE0+H-1:lt=K);let gt=ht[lt];gt===void 0&&(gt={type:void 0,texture:void 0},ht[lt]=gt),(gt.type!==U||gt.texture!==j)&&(K!==lt&&(i.activeTexture(lt),K=lt),i.bindTexture(U,j||Bt[U]),gt.type=U,gt.texture=j)}function nn(){let U=ht[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function vt(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function $e(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function G(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ot(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function st(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function yt(U,j){d[U]!==j&&(i.pixelStorei(U,j),d[U]=j)}function bt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function tt(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function et(U,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let gt=lt.get(U);gt===void 0&&(gt=i.getUniformBlockIndex(j,U.name),i.uniformBlockBinding(j,gt,gt),lt.set(U,gt))}function Mt(U,j,lt){let At=c.get(j).get(U);l[At]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,lt),l[At]=lt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,ht={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,S=null,b=null,M=null,R=null,w=null,g=null,y=new Et(0,0,0),C=0,A=!1,I=null,O=null,F=null,L=null,D=null,$.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Yt,bindFramebuffer:Re,getBoundFramebuffer:Ft,drawBuffers:oe,useProgram:de,setBlending:mt,setMaterial:kt,setFlipSided:Tt,setCullFace:le,setLineWidth:Zt,setPolygonOffset:xe,setScissorTest:be,activeTexture:Ce,bindTexture:z,unbindTexture:nn,compressedTexImage2D:_e,compressedTexImage3D:Oe,texImage2D:G,texImage3D:ot,pixelStorei:yt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:Mt,texStorage2D:P,texStorage3D:E,texSubImage2D:vt,texSubImage3D:$e,compressedTexSubImage2D:jt,compressedTexSubImage3D:re,scissor:bt,viewport:tt,reset:zt}}function XM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return m?new OffscreenCanvas(P,E):ka("canvas")}function S(P,E,G){let ot=1,st=re(P);if((st.width>G||st.height>G)&&(ot=G/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(ot*st.width),bt=Math.floor(ot*st.height);u===void 0&&(u=x(yt,bt));let tt=E?x(yt,bt):u;return tt.width=yt,tt.height=bt,tt.getContext("2d").drawImage(P,0,0,yt,bt),te("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+yt+"x"+bt+")."),tt}else return"data"in P&&te("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function b(P){return P.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,E,G,ot,st,yt=!1){if(P!==null){if(i[P]!==void 0)return i[P];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let bt;ot&&(bt=t.get("EXT_texture_norm16"),bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),G===i.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),E===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),G===i.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),G===i.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=yt?Ba:ye.getTransfer(st);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=et===Pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),G===i.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(P,E){let G;return P?E===null||E===Si||E===or?G=i.DEPTH24_STENCIL8:E===On?G=i.DEPTH32F_STENCIL8:E===Qr&&(G=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===or?G=i.DEPTH_COMPONENT24:E===On?G=i.DEPTH_COMPONENT32F:E===Qr&&(G=i.DEPTH_COMPONENT16),G}function y(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ze&&P.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function I(P){F(P.target)}function O(P){L(P.target)}function F(P){P.removeEventListener("dispose",I),A(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function L(P){P.removeEventListener("dispose",O),A(P),Y(P)}function D(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):F(E))}p.clear(),d.clear()}function H(P){let E=n.get(P);if(E.__webglInit===void 0)return;let G=P.source,ot=f.get(G);if(ot){let st=ot[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(P),Object.keys(ot).length===0&&f.delete(G)}n.remove(P)}function k(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let G=P.source,ot=f.get(G);delete ot[E.__cacheKey],a.memory.textures--}function Y(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&F(G),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let yt=0;yt<E.__webglFramebuffer[st].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[st][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=P.textures;for(let st=0,yt=ot.length;st<yt;st++){let bt=n.get(ot[st]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(P)}let X=0;function K(){X=0}function ht(){return X}function pt(P){X=P}function Ut(){let P=X;return P>=s.maxTextures&&te("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function $(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ft(P,E){let G=n.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ot=P.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function It(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){mt(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Bt(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){mt(G,P,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function xt(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){kt(G,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Yt={[Nr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},Re={[Ze]:i.NEAREST,[ic]:i.NEAREST_MIPMAP_NEAREST,[Du]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Ep]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ft={[Cp]:i.NEVER,[Vu]:i.ALWAYS,[Pp]:i.LESS,[zu]:i.LEQUAL,[Ip]:i.EQUAL,[Hu]:i.GEQUAL,[Lp]:i.GREATER,[Dp]:i.NOTEQUAL};function oe(P,E){let G=E.magFilter,ot=E.minFilter;if(E.type===On&&E.format!==Ni&&E.format!==zi&&t.has("OES_texture_float_linear")===!1&&((G!==Ze||ot!==Ze&&ot!==ic)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ze,ot=ot!==Ze&&ot!==vn&&E.mipmaps.length>0?ic:Ze),i.texParameteri(P,i.TEXTURE_WRAP_S,Yt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Yt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Yt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Re[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Re[ot]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==Du&&E.minFilter!==bi||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),C(E));let ot=E.source,st=f.get(ot);st===void 0&&(st={},f.set(ot,st));let yt=$(E);if(yt!==P.__cacheKey){st[yt]===void 0&&(st[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[yt].usedTimes++;let bt=st[P.__cacheKey];bt!==void 0&&(st[P.__cacheKey].usedTimes--,bt.usedTimes===0&&k(E)),P.__cacheKey=yt,P.__webglTexture=st[yt].texture}return G}function it(P,E,G){return Math.floor(Math.floor(P/G)/E)}function _t(P,E,G,ot){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ot,E.data);else{yt.sort((zt,U)=>zt.start-U.start);let bt=0;for(let zt=1;zt<yt.length;zt++){let U=yt[bt],j=yt[zt],lt=U.start+U.count,gt=it(j.start,E.width,4),At=it(U.start,E.width,4);j.start<=lt+1&&gt===At&&it(j.start+j.count-1,E.width,4)===gt?U.count=Math.max(U.count,j.start+j.count-U.start):(++bt,yt[bt]=j)}yt.length=bt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let zt=0,U=yt.length;zt<U;zt++){let j=yt[zt],lt=Math.floor(j.start/4),gt=Math.ceil(j.count/4),At=lt%E.width,Ct=Math.floor(lt/E.width),ee=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,At,Ct,ee,ct,G,ot,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function mt(P,E,G){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let st=de(P,E),yt=E.source;e.bindTexture(ot,P.__webglTexture,i.TEXTURE0+G);let bt=n.get(yt);if(yt.version!==bt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=ye.getPrimaries(ye.workingColorSpace),he=E.colorSpace===ns?null:ye.getPrimaries(E.colorSpace),qt=E.colorSpace===ns||ct===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=S(E.image,!1,s.maxTextureSize);et=jt(E,et);let Mt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type),U=w(E.internalFormat,Mt,zt,E.normalized,E.colorSpace,E.isVideoTexture);oe(ot,E);let j,lt=E.mipmaps,gt=E.isVideoTexture!==!0,At=bt.__version===void 0||st===!0,Ct=yt.dataReady,ee=y(E,et);if(E.isDepthTexture)U=g(E.format===zi,E.type),At&&(gt?e.texStorage2D(i.TEXTURE_2D,1,U,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,U,et.width,et.height,0,Mt,zt,null));else if(E.isDataTexture)if(lt.length>0){gt&&At&&e.texStorage2D(i.TEXTURE_2D,ee,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)j=lt[ct],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,zt,j.data):e.texImage2D(i.TEXTURE_2D,ct,U,j.width,j.height,0,Mt,zt,j.data);E.generateMipmaps=!1}else gt?(At&&e.texStorage2D(i.TEXTURE_2D,ee,U,et.width,et.height),Ct&&_t(E,et,Mt,zt)):e.texImage2D(i.TEXTURE_2D,0,U,et.width,et.height,0,Mt,zt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,lt[0].width,lt[0].height,et.depth);for(let ct=0,he=lt.length;ct<he;ct++)if(j=lt[ct],E.format!==ni)if(Mt!==null)if(gt){if(Ct)if(E.layerUpdates.size>0){let qt=Ku(j.width,j.height,E.format,E.type);for(let Pt of E.layerUpdates){let pe=j.data.subarray(Pt*qt/j.data.BYTES_PER_ELEMENT,(Pt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Pt,j.width,j.height,1,Mt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,Mt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,U,j.width,j.height,et.depth,0,j.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,Mt,zt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,U,j.width,j.height,et.depth,0,Mt,zt,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(i.TEXTURE_2D,ee,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)j=lt[ct],E.format!==ni?Mt!==null?gt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,U,j.width,j.height,0,j.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,zt,j.data):e.texImage2D(i.TEXTURE_2D,ct,U,j.width,j.height,0,Mt,zt,j.data)}else if(E.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,et.width,et.height,et.depth),Ct)if(E.layerUpdates.size>0){let ct=Ku(et.width,et.height,E.format,E.type);for(let he of E.layerUpdates){let qt=et.data.subarray(he*ct/et.data.BYTES_PER_ELEMENT,(he+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,et.width,et.height,1,Mt,zt,qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,zt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,et.width,et.height,et.depth,0,Mt,zt,et.data);else if(E.isData3DTexture)gt?(At&&e.texStorage3D(i.TEXTURE_3D,ee,U,et.width,et.height,et.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,zt,et.data)):e.texImage3D(i.TEXTURE_3D,0,U,et.width,et.height,et.depth,0,Mt,zt,et.data);else if(E.isFramebufferTexture){if(At)if(gt)e.texStorage2D(i.TEXTURE_2D,ee,U,et.width,et.height);else{let ct=et.width,he=et.height;for(let qt=0;qt<ee;qt++)e.texImage2D(i.TEXTURE_2D,qt,U,ct,he,0,Mt,zt,null),ct>>=1,he>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),d.add(E),ct.onpaint=pe=>{let sn=pe.changedElements;for(let pi of d)sn.includes(pi.image)&&(pi.needsUpdate=!0)},ct.requestPaint();return}let he;try{he=ct.getElementImageDefaultSize(et)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ct.requestPaint();return}let qt=Math.ceil(he.width),Pt=Math.ceil(he.height);if(qt===0||Pt===0)return;(At||P.__width!==qt||P.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=qt,P.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:qt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(gt&&At){let ct=re(lt[0]);e.texStorage2D(i.TEXTURE_2D,ee,U,ct.width,ct.height)}for(let ct=0,he=lt.length;ct<he;ct++)j=lt[ct],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Mt,zt,j):e.texImage2D(i.TEXTURE_2D,ct,U,Mt,zt,j);E.generateMipmaps=!1}else if(gt){if(At){let ct=re(et);e.texStorage2D(i.TEXTURE_2D,ee,U,ct.width,ct.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,et)}else e.texImage2D(i.TEXTURE_2D,0,U,Mt,zt,et);b(E)&&E.mipmapsAutoUpdate===!0&&M(ot),bt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function kt(P,E,G){if(E.image.length!==6)return;let ot=de(P,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let yt=n.get(st);if(st.version!==yt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let bt=ye.getPrimaries(ye.workingColorSpace),tt=E.colorSpace===ns?null:ye.getPrimaries(E.colorSpace),et=E.colorSpace===ns||bt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,zt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!zt?U[Pt]=S(E.image[Pt],!0,s.maxCubemapSize):U[Pt]=zt?E.image[Pt].image:E.image[Pt],U[Pt]=jt(E,U[Pt]);let j=U[0],lt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),At=w(E.internalFormat,lt,gt,E.normalized,E.colorSpace),Ct=E.isVideoTexture!==!0,ee=yt.__version===void 0||ot===!0,ct=st.dataReady,he=y(E,j);oe(i.TEXTURE_CUBE_MAP,E);let qt;if(E.isDepthTexture){if(At=g(E.format===zi,E.type),ee)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,j.width,j.height,0,lt,gt,null)}else if(Mt){Ct&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,At,j.width,j.height);for(let Pt=0;Pt<6;Pt++){qt=U[Pt].mipmaps;for(let pe=0;pe<qt.length;pe++){let sn=qt[pe];E.format!==ni?lt!==null?Ct?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,sn.width,sn.height,lt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,At,sn.width,sn.height,0,sn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,sn.width,sn.height,lt,gt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,At,sn.width,sn.height,0,lt,gt,sn.data)}}}else{if(qt=E.mipmaps,Ct&&ee){qt.length>0&&he++;let Pt=re(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(zt){Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,lt,gt,U[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,U[Pt].width,U[Pt].height,0,lt,gt,U[Pt].data);for(let pe=0;pe<qt.length;pe++){let pi=qt[pe].image[Pt].image;Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,pi.width,pi.height,lt,gt,pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,At,pi.width,pi.height,0,lt,gt,pi.data)}}else{Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,lt,gt,U[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,lt,gt,U[Pt]);for(let pe=0;pe<qt.length;pe++){let sn=qt[pe];Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,lt,gt,sn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,At,lt,gt,sn.image[Pt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),yt.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,G,ot,st,yt){let bt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=w(G.internalFormat,bt,tt,G.normalized,G.colorSpace),Mt=n.get(E),zt=n.get(G);if(zt.__renderTarget=E,!Mt.__hasExternalTextures){let U=Math.max(1,E.width>>yt),j=Math.max(1,E.height>>yt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,yt,et,U,j,E.depth,0,bt,tt,null):e.texImage2D(st,yt,et,U,j,0,bt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,zt.__webglTexture,0,Oe(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,zt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,yt=g(E.stencilBuffer,st),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),yt,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{let ot=E.textures;for(let st=0;st<ot.length;st++){let yt=ot[st],bt=r.convert(yt.format,yt.colorSpace),tt=r.convert(yt.type),et=w(yt.internalFormat,bt,tt,yt.normalized,yt.colorSpace);vt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),et,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(P,E,G){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let yt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),ot?xt(E.depthTexture,0):ft(E.depthTexture,0);let bt=st.__webglTexture,tt=Oe(E),et=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Mt=E.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ni)vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else if(E.depthTexture.format===zi)vt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(P){let E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Zt(E.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?Zt(E.__webglFramebuffer[0],P,0):Zt(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),le(E.__webglDepthbuffer[ot],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),le(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,E,G){let ot=n.get(P);E!==void 0&&Tt(ot.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&xe(P)}function Ce(P){let E=P.texture,G=n.get(P),ot=n.get(E);P.addEventListener("dispose",O),C(P);let st=P.textures,yt=P.isWebGLCubeRenderTarget===!0,bt=st.length>1;if(bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),yt){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let tt=0,et=st.length;tt<et;tt++){let Mt=n.get(st[tt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&vt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let Mt=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),U=w(et.internalFormat,Mt,zt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),j=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),le(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Tt(G.__webglFramebuffer[tt][et],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Tt(G.__webglFramebuffer[tt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,et=st.length;tt<et;tt++){let Mt=st[tt],zt=n.get(Mt),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,zt.__webglTexture),oe(U,Mt),Tt(G.__webglFramebuffer,P,Mt,i.COLOR_ATTACHMENT0+tt,U,0),b(Mt)&&M(U)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),oe(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Tt(G.__webglFramebuffer[et],P,E,i.COLOR_ATTACHMENT0,tt,et);else Tt(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,tt,0);b(E)?M(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&xe(P)}function z(P){let E=P.textures;for(let G=0,ot=E.length;G<ot;G++){let st=E[G];if(b(st)&&st.mipmapsAutoUpdate===!0){let yt=R(P),bt=n.get(st).__webglTexture;e.bindTexture(yt,bt),M(yt),e.unbindTexture()}}}let nn=[];function _e(P){if(P.samples>0){if(vt(P)===!1){let E=P.textures,G=P.width,ot=P.height,st=i.COLOR_BUFFER_BIT,yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),tt=E.length>1;if(tt)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let zt=n.get(E[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,st,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let zt=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Oe(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function jt(P,E){let G=P.colorSpace,ot=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Oa&&G!==ns&&(ye.getTransfer(G)===Pe?(ot!==ni||st!==Yn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),E}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=ht,this.setTextureUnits=pt,this.setTexture2D=ft,this.setTexture2DArray=It,this.setTexture3D=Bt,this.setTextureCube=xt,this.rebindTextures=be,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=vt,this.dispose=D}function qM(i,t){function e(n,s=ns){let r,a=ye.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===ku)return i.RGB;if(n===ni)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===vo||n===yo||n===Mo||n===bo)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===_c||n===vc||n===So||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===kc||n===wo||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:YM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new df,x={},S=e.getContextAttributes(),b=null,M=null,R=[],w=[],g=new rt,y=null,C=null,A=new Nn;A.viewport=new Ue;let I=new Nn;I.viewport=new Ue;let O=[A,I],F=new tc,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=R[$];return ft===void 0&&(ft=new zr,R[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=R[$];return ft===void 0&&(ft=new zr,R[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=R[$];return ft===void 0&&(ft=new zr,R[$]=ft),ft.getHandSpace()};function H($){let ft=w.indexOf($.inputSource);if(ft===-1)return;let It=R[ft];It!==void 0&&(It.update($.inputSource,$.frame,c||a),It.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<R.length;$++){let ft=w[$];ft!==null&&(w[$]=null,R[$].disconnect(ft))}L=null,D=null,m.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Bt=null,xt=null;S.depth&&(xt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=S.stencil?zi:Ni,Bt=S.stencil?or:Si);let Yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new tn(u.textureWidth,u.textureHeight,{format:ni,type:Yn,depthTexture:new ji(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let ft=0;ft<$.removed.length;ft++){let It=$.removed[ft],Bt=w.indexOf(It);Bt>=0&&(w[Bt]=null,R[Bt].disconnect(It))}for(let ft=0;ft<$.added.length;ft++){let It=$.added[ft],Bt=w.indexOf(It);if(Bt===-1){for(let Yt=0;Yt<R.length;Yt++)if(Yt>=w.length){w.push(It),Bt=Yt;break}else if(w[Yt]===null){w[Yt]=It,Bt=Yt;break}if(Bt===-1)break}let xt=R[Bt];xt&&xt.connect(It)}}function X($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,It=$.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(It=m.depthFar)),F.near=I.near=A.near=ft,F.far=I.far=A.far=It,(L!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,D=F.far),F.layers.mask=$.layers.mask|6,A.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Bt=$.parent,xt=F.cameras;X(F,Bt);for(let Yt=0;Yt<xt.length;Yt++)X(xt[Yt],Bt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),K($,F,Bt)};function K($,ft,It){It===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return x[$]};let ht=null;function pt($,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Bt=!1;It.length!==F.cameras.length&&(F.cameras.length=0,Bt=!0);for(let Ft=0;Ft<It.length;Ft++){let oe=It[Ft],de=null;if(f!==null)de=f.getViewport(oe);else{let _t=d.getViewSubImage(u,oe);de=_t.viewport,Ft===0&&(t.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(M))}let it=O[Ft];it===void 0&&(it=new Nn,it.layers.enable(Ft),it.viewport=new Ue,O[Ft]=it),it.matrix.fromArray(oe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(oe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(de.x,de.y,de.width,de.height),Ft===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Bt===!0&&F.cameras.push(it)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ft=d.getDepthInformation(It[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<It.length;Ft++){let oe=It[Ft].camera;if(oe){let de=x[oe];de||(de=new qa,x[oe]=de);let it=d.getCameraImage(oe);de.sourceTexture=it}}}}for(let It=0;It<R.length;It++){let Bt=w[It],xt=R[It];Bt!==null&&xt!==void 0&&xt.update(Bt,ft,c||a)}ht&&ht($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ut=new mm;Ut.setAnimationLoop(pt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},$M=new Ee,Em=new ae;Em.set(-1,0,0,0,1,0,0,0,1);function JM(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Zu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,S,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,S,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===yn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===yn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let S=t.get(x),b=S.envMap,M=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,S,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*S,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,S){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let S=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KM(i,t,e,n){let s={},r={};function a(S,b){let M=b.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,b){let M=s[S.id];M===void 0&&(p(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(S,R);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let b=i.createBuffer(),M=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,g=M.length;w<g;w++){let y=M[w];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)h(y[C],w,C,R);else h(y,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,b,M,R){if(u(S,b,M,R)===!0){let w=S.__offset,g=S.value;if(Array.isArray(g)){let y=0;for(let C=0;C<g.length;C++){let A=g[C],I=_(A,!0);d(A,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function d(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function u(S,b,M,R){let w=S.value,g=b+"_"+M;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let y=R[g],C=!1;for(let A=0;A<w.length;A++)f(w[A],y,A)===!0&&(C=!0);return C}return f(w,R,g)}function f(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let R=b[M];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function p(S){let b=S.uniforms,M=0,R=16;for(let g=0,y=b.length;g<y;g++){let C=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,I=C.length;A<I;A++){let O=C[A],F=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(b[g])||Array.isArray(O.value),D=M;for(let k=0,Y=F.length;k<Y;k++){let X=F[k],K=_(X,L),ht=M%R,pt=ht%K.boundary,Ut=ht+pt;M+=pt,Ut!==0&&R-Ut<K.storage&&(M+=R-Ut),k===0&&(D=M),M+=K.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((M-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let w=M%R;return w>0&&(M+=R-w),S.__size=M,S.__cache={},this}function _(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):te("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){let b=S.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:x}}var jM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function QM(){return Hi===null&&(Hi=new Ks(jM,16,16,Es,en),Hi.name="DFG_LUT",Hi.minFilter=vn,Hi.magFilter=vn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Xc=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([hc,cc,lc]),x=new Set([Yn,Si,Qr,or,rc,ac]),S=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,O=null,F=null,L=null,D=null;this._outputColorSpace=_n;let H=0,k=0,Y=null,X=-1,K=null,ht=new Ue,pt=new Ue,Ut=null,$=new Et(0),ft=0,It=e.width,Bt=e.height,xt=1,Yt=null,Re=null,Ft=new Ue(0,0,It,Bt),oe=new Ue(0,0,It,Bt),de=!1,it=new ms,_t=new Nl,mt=!1,kt=!1,Tt=new Ee,le=new N,Zt=new Ue,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ce(){return Y===null?xt:1}let z=n;function nn(T,B){return e.getContext(T,B)}let _e,Oe,vt,$e,jt,re,P,E,G,ot,st,yt,bt,tt,et,Mt,zt,U,j,lt,gt,At,Ct;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),z===null){let B="webgl2";if(z=nn(B,T),z===null)throw nn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(T){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Qt("WebGLRenderer: "+T.message),T}function ee(){_e=new hy(z),_e.init(),gt=new qM(z,_e),Oe=new Qv(z,_e,t,gt),vt=new WM(z,_e),Oe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),L=z.createFramebuffer(),D=z.createFramebuffer(),$e=new dy(z),jt=new PM,re=new XM(z,_e,vt,jt,Oe,gt,$e),P=new cy(A),E=new fx(z),At=new Kv(z,E),G=new uy(z,E,$e,At),ot=new my(z,G,E,At,$e),U=new py(z,Oe,re),et=new ty(jt),st=new CM(A,P,_e,Oe,At,et),yt=new JM(A,jt),bt=new LM,tt=new BM(_e),zt=new Jv(A,P,vt,ot,p,l),Mt=new GM(A,ot,Oe),Ct=new KM(z,$e,Oe,vt),j=new jv(z,_e,$e),lt=new fy(z,_e,$e),$e.programs=st.programs,A.capabilities=Oe,A.extensions=_e,A.properties=jt,A.renderLists=bt,A.shadowMap=Mt,A.state=vt,A.info=$e}_!==Yn&&(C=new xy(_,e.width,e.height,o,s,r));let ct=new pf(A,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(It,Bt,!1))},this.getSize=function(T){return T.set(It,Bt)},this.setSize=function(T,B,Z=!0){if(ct.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,Bt=B,e.width=Math.floor(T*xt),e.height=Math.floor(B*xt),Z===!0&&(e.style.width=T+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(It*xt,Bt*xt).floor()},this.setDrawingBufferSize=function(T,B,Z){It=T,Bt=B,xt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(B*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===Yn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ht)},this.getViewport=function(T){return T.copy(Ft)},this.setViewport=function(T,B,Z,W){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,B,Z,W),vt.viewport(ht.copy(Ft).multiplyScalar(Ce()).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,B,Z,W){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,B,Z,W),vt.scissor(pt.copy(oe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){vt.setScissorTest(de=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Z=!0){let W=0;if(T){let q=!1;if(Y!==null){let St=Y.texture.format;q=m.has(St)}if(q){let St=Y.texture.type,Ht=x.has(St),wt=zt.getClearColor(),Dt=zt.getClearAlpha(),Jt=wt.r,ie=wt.g,Se=wt.b;Ht?(S[0]=Jt,S[1]=ie,S[2]=Se,S[3]=Dt,z.clearBufferuiv(z.COLOR,0,S)):(b[0]=Jt,b[1]=ie,b[2]=Se,b[3]=Dt,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),C!==null&&C.dispose(),zt.dispose(),bt.dispose(),tt.dispose(),re.dispose(),jt.dispose(),P.dispose(),ot.dispose(),G.dispose(),At.dispose(),Ct.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",od),ct.removeEventListener("sessionend",ld),ks.stop()};function he(T){T.preventDefault(),Wu("WebGLRenderer: Context Lost."),I=!0}function qt(){Wu("WebGLRenderer: Context Restored."),I=!1;let T=$e.autoReset,B=Mt.enabled,Z=Mt.autoUpdate,W=Mt.needsUpdate,q=Mt.type;ee(),$e.autoReset=T,Mt.enabled=B,Mt.autoUpdate=Z,Mt.needsUpdate=W,Mt.type=q}function Pt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let B=T.target;B.removeEventListener("dispose",pe),sn(B)}function sn(T){pi(T),jt.remove(T)}function pi(T){let B=jt.get(T).programs;B!==void 0&&(B.forEach(function(Z){st.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Z,W,q,St){B===null&&(B=xe);let Ht=q.isMesh&&q.matrixWorld.determinantAffine()<0,wt=L0(T,B,Z,W,q);vt.setMaterial(W,Ht);let Dt=Z.index,Jt=1;if(W.wireframe===!0){if(Dt=G.getWireframeAttribute(Z),Dt===void 0)return;Jt=2}let ie=Z.drawRange,Se=Z.attributes.position,Wt=ie.start*Jt,ve=(ie.start+ie.count)*Jt;St!==null&&(Wt=Math.max(Wt,St.start*Jt),ve=Math.min(ve,(St.start+St.count)*Jt)),Dt!==null?(Wt=Math.max(Wt,0),ve=Math.min(ve,Dt.count)):Se!=null&&(Wt=Math.max(Wt,0),ve=Math.min(ve,Se.count));let Je=ve-Wt;if(Je<0||Je===1/0)return;At.setup(q,W,wt,Z,Dt);let ke,Be=j;if(Dt!==null&&(ke=E.get(Dt),Be=lt,Be.setIndex(ke)),q.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Ce()),Be.setMode(z.LINES)):Be.setMode(z.TRIANGLES);else if(q.isLine){let An=W.linewidth;An===void 0&&(An=1),vt.setLineWidth(An*Ce()),q.isLineSegments?Be.setMode(z.LINES):q.isLineLoop?Be.setMode(z.LINE_LOOP):Be.setMode(z.LINE_STRIP)}else q.isPoints?Be.setMode(z.POINTS):q.isSprite&&Be.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let An=q._multiDrawStarts,Vt=q._multiDrawCounts,Dn=q._multiDrawCount,Le=Dt?E.get(Dt).bytesPerElement:1,zs=jt.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<Dn;Rn++)zs.setValue(z,"_gl_DrawID",Rn),Be.render(An[Rn]/Le,Vt[Rn])}else if(q.isInstancedMesh)Be.renderInstances(Wt,Je,q.count);else if(Z.isInstancedBufferGeometry){let An=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Vt=Math.min(Z.instanceCount,An);Be.renderInstances(Wt,Je,Vt)}else Be.render(Wt,Je)};function ad(T,B,Z,W){O!==null&&T.isNodeMaterial&&O.setObject(W,T),mt===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,wa(T,B,W),T.side=Bi,T.needsUpdate=!0,wa(T,B,W),T.side=on):wa(T,B,W)}this.compile=function(T,B,Z=null){Z===null&&(Z=T),O!==null&&O.renderStart(T,B,Z),w=tt.get(Z),w.init(B),y.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),kt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,kt),mt===!0&&et.setGlobalState(this.clippingPlanes,B),O!==null&&Mt.render(w.state.shadowsArray,Z,B);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ht=0;Ht<St.length;Ht++){let wt=St[Ht];ad(wt,Z,B,q),W.add(wt)}else ad(St,Z,B,q),W.add(St)}),w=y.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(T,B,Z=null){let W=this.compile(T,B,Z);return new Promise(q=>{function St(){if(W.forEach(function(Ht){let Dt=jt.get(Ht).currentProgram;(Dt===void 0||Dt.isReady())&&W.delete(Ht)}),W.size===0){q(T);return}setTimeout(St,10)}_e.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Vh=null;function P0(T){Vh&&Vh(T)}function od(){ks.stop()}function ld(){ks.start()}let ks=new mm;ks.setAnimationLoop(P0),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(T){Vh=T,ct.setAnimationLoop(T),T===null?ks.stop():ks.start()},ct.addEventListener("sessionstart",od),ct.addEventListener("sessionend",ld),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(T,B);let Z=ct.enabled===!0&&ct.isPresenting===!0,W=C!==null&&(Y===null||Z)&&C.begin(A,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,Y),w=tt.get(T,y.length),w.init(B),w.state.textureUnits=re.getTextureUnits(),y.push(w),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_t.setFromArrayCamera(B):it.setFromProjectionMatrix(Tt,oi,B.reversedDepth),kt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,kt),R=bt.get(T,g.length),R.init(),g.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&Gh(Ht,B,-1/0,A.sortObjects)}Gh(T,B,0,A.sortObjects),R.finish(),O!==null&&O.updateLights(w.state.lightsArray),A.sortObjects===!0&&R.sort(Yt,Re),be=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,be&&zt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&et.beginShadows();let q=w.state.shadowsArray;if(Mt.render(q,T,B),mt===!0&&et.endShadows(),(W&&C.hasRenderPass())===!1){let Ht=R.opaque,wt=R.transmissive;if(w.setupLights(),B.isArrayCamera){let Dt=B.cameras;if(wt.length>0)for(let Jt=0,ie=Dt.length;Jt<ie;Jt++){let Se=Dt[Jt];hd(Ht,wt,T,Se)}be&&zt.render(T);for(let Jt=0,ie=Dt.length;Jt<ie;Jt++){let Se=Dt[Jt];cd(R,T,Se,Se.viewport)}}else wt.length>0&&hd(Ht,wt,T,B),be&&zt.render(T),cd(R,T,B)}Y!==null&&k===0&&(re.updateMultisampleRenderTarget(Y),re.updateRenderTargetMipmap(Y)),W&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),At.resetDefaultState(),X=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],re.setTextureUnits(w.state.textureUnits),mt===!0&&et.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,O!==null&&O.renderEnd()};function Gh(T,B,Z,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ht=B.isArrayCamera?_t:it;if(!T.frustumCulled||T.intersectsFrustum(Ht)){W&&Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);let wt=ot.update(T),Dt=T.material;Dt.visible&&R.push(T,wt,Dt,Z,Zt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=B.isArrayCamera?_t:it;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let wt=ot.update(T),Dt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Zt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Zt.copy(wt.boundingSphere.center)),Zt.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(Dt)){let Jt=wt.groups;for(let ie=0,Se=Jt.length;ie<Se;ie++){let Wt=Jt[ie],ve=Dt[Wt.materialIndex];ve&&ve.visible&&R.push(T,wt,ve,Z,Zt.z,Wt,B)}}else Dt.visible&&R.push(T,wt,Dt,Z,Zt.z,null,B)}}}let St=T.children;for(let Ht=0,wt=St.length;Ht<wt;Ht++)Gh(St[Ht],B,Z,W)}function cd(T,B,Z,W){let{opaque:q,transmissive:St,transparent:Ht}=T;w.setupLightsView(Z),mt===!0&&et.setGlobalState(A.clippingPlanes,Z),W&&vt.viewport(ht.copy(W)),q.length>0&&Vo(q,B,Z),St.length>0&&Vo(St,B,Z),Ht.length>0&&Vo(Ht,B,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function hd(T,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Wt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new tn(1,1,{generateMipmaps:!0,type:Wt?en:Yn,minFilter:bi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let St=w.state.transmissionRenderTarget[W.id],Ht=W.viewport||ht;St.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),Dt=A.getActiveCubeFace(),Jt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor($),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),be&&zt.render(Z);let ie=A.toneMapping;A.toneMapping=ki;let Se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),mt===!0&&et.setGlobalState(A.clippingPlanes,W),Vo(T,Z,W),re.updateMultisampleRenderTarget(St),re.updateRenderTargetMipmap(St),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ve=0,Je=B.length;ve<Je;ve++){let ke=B[ve],{object:Be,geometry:An,material:Vt,group:Dn}=ke;if(Vt.side===on&&Be.layers.test(W.layers)){let Le=Vt.side;Vt.side=yn,Vt.needsUpdate=!0,ud(Be,Z,W,An,Vt,Dn),Vt.side=Le,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(re.updateMultisampleRenderTarget(St),re.updateRenderTargetMipmap(St))}A.setRenderTarget(wt,Dt,Jt),A.setClearColor($,ft),Se!==void 0&&(W.viewport=Se),A.toneMapping=ie}function Vo(T,B,Z){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Ht=T[q],{object:wt,geometry:Dt,group:Jt}=Ht,ie=Ht.material;ie.allowOverride===!0&&W!==null&&(ie=W),wt.layers.test(Z.layers)&&ud(wt,B,Z,Dt,ie,Jt)}}function ud(T,B,Z,W,q,St){O!==null&&q.isNodeMaterial&&O.setObject(T,q),T.onBeforeRender(A,B,Z,W,q,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,B,Z,W,T,St),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,A.renderBufferDirect(Z,B,W,q,T,St),q.side=Bi,q.needsUpdate=!0,A.renderBufferDirect(Z,B,W,q,T,St),q.side=on):A.renderBufferDirect(Z,B,W,q,T,St),T.onAfterRender(A,B,Z,W,q,St)}function fd(T){let B=0;for(let Z of T)Z.texture!==null&&B++;return B}function wa(T,B,Z){B.isScene!==!0&&(B=xe);let W=jt.get(T),q=w.state.lights,St=w.state.shadowsArray,Ht=q.state.version,wt=st.getParameters(T,q.state,St,B,Z,w.state.lightProbeGridArray),Dt=st.getProgramCacheKey(wt),Jt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=P.get(T.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",pe),Jt=new Map,W.programs=Jt,W.programVariants=new Map);let Se=Jt.get(Dt);if(Se!==void 0){if(W.currentProgram===Se&&W.lightsStateVersion===Ht)return pd(T,wt),Se}else wt.uniforms=st.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Z,wt),T.onBeforeCompile(wt,A),Se=st.acquireProgram(wt,Dt),Jt.set(Dt,Se),W.uniforms=wt.uniforms;let Wt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=et.uniform),pd(T,wt),W.needsLights=N0(T),W.lightsStateVersion=Ht,W.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.sunLights.value=q.state.sun,Wt.sunLightShadows.value=q.state.sunShadow,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.sunShadowMatrix.value=q.state.sunShadowMatrix,Wt.sunShadowCascade.value=q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=fd(w.state.lightProbeGridArray),W.currentProgram=Se,W.uniformsList=null,Se}function I0(T,B,Z,W,q){let St=jt.get(T),Ht=St.currentProgram.id+","+W+","+q,wt=St.programVariants.get(Ht);return wt===void 0?(wt=wa(T,B,Z),St.programVariants.set(Ht,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=q),wt}function dd(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ta.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function pd(T,B){let Z=jt.get(T);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function L0(T,B,Z,W,q){B.isScene!==!0&&(B=xe),re.resetTextureUnits();let St=B.fog,Ht=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,wt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ye.workingColorSpace,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Jt=P.get(W.envMap||Ht,Dt),ie=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Se=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Wt=!!Z.morphAttributes.position,ve=!!Z.morphAttributes.normal,Je=!!Z.morphAttributes.color,ke=ki;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,An=Be!==void 0?Be.length:0,Vt=jt.get(W),Dn=w.state.lights;if(mt===!0&&(kt===!0||T!==K)){let He=T===K&&W.id===X;et.setState(W,T,He)}let Le=!1,zs=!1;W.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Dn.state.version||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Jt||W.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==et.numPlanes||Vt.numIntersection!==et.numIntersection)||Vt.vertexAlphas!==ie||Vt.vertexTangents!==Se||Vt.morphTargets!==Wt||Vt.morphNormals!==ve||Vt.morphColors!==Je||Vt.morphTargetsCount!==An||Vt.numLightProbeGrids!==fd(w.state.lightProbeGridArray)?Le=!0:(Vt.outputColorSpace!==wt||Vt.toneMapping!==ke)&&(zs=!0):(Le=!0,Vt.__version=W.version);let Rn=Vt.currentProgram;(Le===!0||zs===!0)&&(Rn=zs===!0?I0(W,B,q,wt,ke):wa(W,B,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Rn,Vt));let Go=!1,hs=!1,Hs=!1,Ae=Rn.getUniforms(),pn=Vt.uniforms;if(vt.useProgram(Rn.program)&&(Go=!0,hs=!0,Hs=!0),W.id!==X&&(X=W.id,hs=!0),Go||K!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(z,"projectionMatrix",T.projectionMatrix),Ae.setValue(z,"viewMatrix",T.matrixWorldInverse);let cn=Ae.map.cameraPosition;cn!==void 0&&cn.setValue(z,le.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,hs=!0,Hs=!0)}if(Vt.needsLights&&(Dn.state.sunShadowMap.length>0&&Ae.setValue(z,"sunShadowMap",Dn.state.sunShadowMap,re),Dn.state.directionalShadowMap.length>0&&Ae.setValue(z,"directionalShadowMap",Dn.state.directionalShadowMap,re),Dn.state.spotShadowMap.length>0&&Ae.setValue(z,"spotShadowMap",Dn.state.spotShadowMap,re),Dn.state.pointShadowMap.length>0&&Ae.setValue(z,"pointShadowMap",Dn.state.pointShadowMap,re)),q.isSkinnedMesh){Ae.setOptional(z,q,"bindMatrix"),Ae.setOptional(z,q,"bindMatrixInverse");let He=q.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ae.setValue(z,"boneTexture",He.boneTexture,re))}q.isBatchedMesh&&(Ae.setOptional(z,q,"batchingTexture"),Ae.setValue(z,"batchingTexture",q._matricesTexture,re),Ae.setOptional(z,q,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",q._indirectTexture,re),Ae.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",q._colorsTexture,re));let mi=Z.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&U.update(q,Z,Rn),(hs||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Ae.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(pn.envMapIntensity.value=B.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=QM()),hs){if(Ae.setValue(z,"toneMappingExposure",A.toneMappingExposure),Vt.needsLights&&D0(pn,Hs),St&&W.fog===!0&&yt.refreshFogUniforms(pn,St),yt.refreshMaterialUniforms(pn,W,xt,Bt,w.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let He=M,cn=0;for(let Pi of w.state.lightProbeGridArray)Pi.texture!==null&&(He.textures[cn]=Pi.texture,He.min[cn]=Pi.boundingBox.min,He.max[cn]=Pi.boundingBox.max,He.resolution[cn]=Pi.resolution,He.intensity[cn]=Pi.intensity,cn++);for(let Pi in He)He[Pi].length=cn;pn.probesSH.value=He.textures,pn.probesMin.value=He.min,pn.probesMax.value=He.max,pn.probesResolution.value=He.resolution,pn.probesIntensity.value=He.intensity}ta.upload(z,dd(Vt),pn,re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ta.upload(z,dd(Vt),pn,re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(z,"center",q.center),Ae.setValue(z,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(z,"normalMatrix",q.normalMatrix),Ae.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let He=W.uniformsGroups;for(let cn=0,Pi=He.length;cn<Pi;cn++){let gd=He[cn];Ct.update(gd,Rn),Ct.bind(gd,Rn)}}return Rn}function D0(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function N0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,B,Z){let W=jt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),jt.get(T.texture).__webglTexture=B,jt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Z=jt.get(T);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Z=0){Y=T,H=B,k=Z;let W=null,q=!1,St=!1;if(T){let wt=jt.get(T);if(wt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),ht.copy(T.viewport),pt.copy(T.scissor),Ut=T.scissorTest,vt.viewport(ht),vt.scissor(pt),vt.setScissorTest(Ut),X=-1;return}else if(wt.__webglFramebuffer===void 0)re.setupRenderTarget(T);else if(wt.__hasExternalTextures)re.rebindTextures(T,jt.get(T.texture).__webglTexture,jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(wt.__boundDepthTexture!==ie){if(ie!==null&&jt.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(St=!0);let Jt=jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?W=Jt[B][Z]:W=Jt[B],q=!0):T.samples>0&&re.useMultisampledRTT(T)===!1?W=jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[Z]:W=Jt,ht.copy(T.viewport),pt.copy(T.scissor),Ut=T.scissorTest}else ht.copy(Ft).multiplyScalar(xt).round(),pt.copy(oe).multiplyScalar(xt).round(),Ut=de;if(Z!==0&&(W=F),vt.bindFramebuffer(z.FRAMEBUFFER,W)&&vt.drawBuffers(T,W),vt.viewport(ht),vt.scissor(pt),vt.setScissorTest(Ut),q){let wt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,Z)}else if(St){let wt=B;for(let Dt=0;Dt<T.textures.length;Dt++){let Jt=jt.get(T.textures[Dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Dt,Jt.__webglTexture,Z,wt)}}else if(T!==null&&Z!==0){let wt=jt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,Z)}X=-1};function md(T){let B=jt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Oe.textureFormatReadable(T.format),B.__typeReadable=Oe.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Z,W,q,St,Ht,wt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Jt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);try{let ie=T.textures[wt],Se=ie.format,Wt=ie.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let ve=md(ie);if(ve.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&Z>=0&&Z<=T.height-q&&z.readPixels(B,Z,W,q,gt.convert(Se),gt.convert(Wt),St)}finally{vt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Z,W,q,St,Ht,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(B>=0&&B<=T.width-W&&Z>=0&&Z<=T.height-q){let Jt=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let ie=T.textures[wt],Se=ie.format,Wt=ie.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let ve=md(ie);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),z.readPixels(B,Z,W,q,gt.convert(Se),gt.convert(Wt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt);let ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Op(z,ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Je),z.deleteSync(ke),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(T.image.width*W),St=Math.floor(T.image.height*W),Ht=B!==null?B.x:0,wt=B!==null?B.y:0;re.setTexture2D(T,0),vt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Ht,wt,q,St),vt.unbindTexture()},this.copyTextureToTexture=function(T,B,Z=null,W=null,q=0,St=0){let Ht,wt,Dt,Jt,ie,Se,Wt,ve,Je,ke=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Z!==null)Ht=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,ie=Z.min.y,Se=Z.isBox3?Z.min.z:0;else{let Ae=Math.pow(2,-q);Ht=Math.floor(T.width*Ae),wt=Math.floor(T.height*Ae),T.isDataArrayTexture?Dt=ke.depth:T.isData3DTexture?Dt=Math.floor(ke.depth*Ae):Dt=1,Jt=0,ie=0,Se=0}W!==null?(Wt=W.x,ve=W.y,Je=W.z):(Wt=0,ve=0,Je=0);let Be=gt.convert(B.format),An=gt.convert(B.type),Vt;B.isData3DTexture?(re.setTexture3D(B,0),Vt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),Vt=z.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),Vt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=vt.getParameter(z.UNPACK_ROW_LENGTH),Le=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=vt.getParameter(z.UNPACK_SKIP_PIXELS),Rn=vt.getParameter(z.UNPACK_SKIP_ROWS),Go=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,ke.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ke.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(z.UNPACK_SKIP_ROWS,ie),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Se);let hs=T.isDataArrayTexture||T.isData3DTexture,Hs=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Ae=jt.get(T),pn=jt.get(B),mi=jt.get(Ae.__renderTarget),He=jt.get(pn.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,mi.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let cn=0;cn<Dt;cn++)hs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,q,Se+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(B).__webglTexture,St,Je+cn)),z.blitFramebuffer(Jt,ie,Jt+Ht,ie+wt,Wt,ve,Wt+Ht,ve+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||jt.has(T)){let Ae=jt.get(T),pn=jt.get(B);vt.bindFramebuffer(z.READ_FRAMEBUFFER,L),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let mi=0;mi<Dt;mi++)hs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,q,Se+mi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,q),Hs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,St,Je+mi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,St),q!==0?z.blitFramebuffer(Jt,ie,Jt+Ht,ie+wt,Wt,ve,Wt+Ht,ve+wt,z.COLOR_BUFFER_BIT,z.NEAREST):Hs?z.copyTexSubImage3D(Vt,St,Wt,ve,Je+mi,Jt,ie,Ht,wt):z.copyTexSubImage2D(Vt,St,Wt,ve,Jt,ie,Ht,wt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hs?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Vt,St,Wt,ve,Je,Ht,wt,Dt,Be,An,ke.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,St,Wt,ve,Je,ke.width,ke.height,Dt,Be,ke.data):z.texSubImage3D(Vt,St,Wt,ve,Je,Ht,wt,Dt,Be,An,ke):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,Wt,ve,Ht,wt,Be,An,ke.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,Wt,ve,ke.width,ke.height,Be,ke.data):z.texSubImage2D(z.TEXTURE_2D,St,Wt,ve,Ht,wt,Be,An,ke);vt.pixelStorei(z.UNPACK_ROW_LENGTH,Dn),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),vt.pixelStorei(z.UNPACK_SKIP_ROWS,Rn),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Go),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),vt.unbindTexture()},this.initRenderTarget=function(T){jt.get(T).__webglFramebuffer===void 0&&re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?re.setTextureCube(T,0):T.isData3DTexture?re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?re.setTexture2DArray(T,0):re.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){H=0,k=0,Y=null,vt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},t1=new ir(-1,1,1,-1,0,1),mf=class extends Ne{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},e1=new mf,Ts=class{constructor(t){this._mesh=new ne(e1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,t1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zc=class extends si{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=is.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Po=class extends si{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends si{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Jc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zc(sa),this.copyPass.material.blending=ts,this.timer=new lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(a instanceof Po?n=!0:a instanceof $c&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends si{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Tm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ra=class i extends si{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new tn(r,a,{type:en,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new tn(r,a,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Tm;this.highPassUniforms=is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(sa.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,premultipliedAlpha:!0,blending:Mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new Ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ra.BlurDirectionX=new rt(1,0);ra.BlurDirectionY=new rt(0,1);var Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jc=class extends si{constructor(){super(),this.isOutputPass=!0,this.uniforms=is.clone(Io.uniforms),this.material=new $r({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new Ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qe=512,Qc={value:0};function aa(i,t,e){let n=i*374761393+t*668265263+e*1274126177|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function n1(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r;a=a*a*a*(a*(a*6-15)+10),o=o*o*o*(o*(o*6-15)+10);let l=s%e,c=(s+1)%e,h=r%e,d=(r+1)%e,u=aa(l,h,n),f=aa(c,h,n),p=aa(l,d,n),_=aa(c,d,n);return u+(f-u)*a+(p-u)*o+(u-f-p+_)*a*o}var wi;function th(){if(wi)return wi;let i=new Float32Array(qe*qe),t=new Float32Array(qe*qe),e=9;for(let r=0;r<qe;r++)for(let a=0;a<qe;a++){let o=0,l=.5,c=5;for(let m=0;m<6;m++)o+=l*n1(a/qe*c,r/qe*c,c,m),l*=.52,c*=2;i[r*qe+a]=o;let h=a/qe*e+(o-.5)*.9,d=r/qe*e+(o-.5)*.9,u=Math.floor(h),f=Math.floor(d),p=9,_=9;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let S=u+x,b=f+m,M=(S+e*2)%e,R=(b+e*2)%e,w=Math.hypot(S+aa(M,R,31)-h,b+aa(M,R,47)-d);w<p?(_=p,p=w):w<_&&(_=w)}t[r*qe+a]=Math.min(1,(_-p)*3.2)}let n=new Uint8Array(qe*qe*4),s=(r,a)=>i[(a+qe)%qe*qe+(r+qe)%qe];for(let r=0;r<qe;r++)for(let a=0;a<qe;a++){let o=r*qe+a,l=(s(a+1,r)-s(a-1,r))*7,c=(s(a,r+1)-s(a,r-1))*7;n[o*4]=ii.clamp(l*127+128,0,255),n[o*4+1]=ii.clamp(c*127+128,0,255),n[o*4+2]=ii.clamp(i[o]*255,0,255),n[o*4+3]=t[o]*255}return wi=new Ks(n,qe,qe,ni),wi.wrapS=wi.wrapT=Nr,wi.magFilter=vn,wi.minFilter=bi,wi.generateMipmaps=!0,wi.anisotropy=4,wi.needsUpdate=!0,wi}var As=i=>new Et(i),Am={a:"#888",b:"#ccc",crack:"#000",rim:"#000",scale:.45,bump:.5,crackDark:.5,r0:.5,r1:.9,metal:0,coat:.01,rainbow:0,star:0,env:1};function mn(i={},t={}){let e={...Am,...i},n=new Fn({metalness:e.metal,clearcoat:e.coat,clearcoatRoughness:.12,vertexColors:!!t.vertexColors,envMapIntensity:e.env,side:t.side??Bi}),s={uN:{value:th()},uT:Qc,uA:{value:As(e.a)},uB:{value:As(e.b)},uC:{value:As(e.crack)},uRim:{value:As(e.rim)},uScale:{value:e.scale},uBump:{value:e.bump},uCD:{value:e.crackDark},uR:{value:new rt(e.r0,e.r1)},uRainbow:{value:e.rainbow},uStar:{value:e.star},uFlash:{value:new Et(0,0,0)},uWob:{value:t.wobble??0},uBend:{value:new N},uL1:{value:new Ue},uL2:{value:new rt},uHard:{value:0},uPanel:{value:0},uBelly:{value:0}};return n.userData.u=s,n.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},n.customProgramCacheKey=()=>"skin"+(t.sphereRest?1:0),n}function oa(i,t,e,n){let s={...Am,...t},r=i.userData.u,a=ii.lerp;if(n&&n.chick&&(s.a="#f0a818",s.b="#ffe05a",s.crack="#000",s.rim="#3a2600",s.bump=.15,s.metal=0,s.r0=.7,s.r1=.9,s.coat=0,s.rainbow=0,s.star=0,s.env=.8,s.crackDark=0,s.rim=new Et("#3a2600").lerp(new Et("#a06bff"),Math.min(1,n.aura*6)),s.coat=Math.min(.9,n.shine*5),s.r0*=1-Math.min(.7,n.shine*4),s.r1*=1-Math.min(.6,n.shine*4),n={hard:Math.min(.6,n.hard*4),shine:0,aura:0}),n){if(s.r0*=1-.75*n.shine,s.r1*=1-.7*n.shine,s.coat=Math.max(s.coat,n.shine),s.env*=1+.3*n.shine,s.bump*=1-.5*n.shine,n.mecha){let o=new Et("#8fa0b3");s.a=new Et(s.a).lerp(o,.45).multiplyScalar(.7),s.b=new Et(s.b).lerp(o,.45),s.metal=1,s.r0=.2,s.r1=.4,s.bump=.08,s.crackDark=0}s.rim=new Et(s.rim).lerp(new Et("#a06bff"),n.aura*.75),r.uHard.value=a(r.uHard.value,n.mecha?0:n.hard,e),r.uPanel.value=a(r.uPanel.value,n.mecha?1:0,e),r.uBelly.value=a(r.uBelly.value,n.dragon&&i.userData.body?1:0,e)}r.uA.value.lerp(As(s.a),e),r.uB.value.lerp(As(s.b),e),r.uC.value.lerp(As(s.crack).multiplyScalar(s.glow??1),e),r.uRim.value.lerp(As(s.rim),e),r.uBump.value=a(r.uBump.value,s.bump,e),r.uCD.value=a(r.uCD.value,s.crackDark,e),r.uR.value.x=a(r.uR.value.x,s.r0,e),r.uR.value.y=a(r.uR.value.y,s.r1,e),r.uRainbow.value=a(r.uRainbow.value,s.rainbow,e),r.uStar.value=a(r.uStar.value,s.star,e),i.metalness=a(i.metalness,s.metal,e),i.clearcoat=Math.max(.01,a(i.clearcoat,s.coat,e)),i.envMapIntensity=a(i.envMapIntensity,s.env,e)}var i1=`{ float e = pow(limb.y, 1.5), p = abs(limb.x), sx = sign(limb.x);
  if (p > 3.5) transformed += e*vec3(.8*uL1.w, 0., .15*abs(uL1.w)); else if (p > 2.5) transformed += e*(sx>0.?uL2.x:uL2.y)*vec3(0.,.3,.6);
  else if (p > 1.5) transformed += e*(sx>0.?uL1.y:uL1.z)*vec3(-sx*.4,.3,.75); else if (p > .5) transformed += e*uL1.x*vec3(0.,-.3,.6); }`,eh=11;function Rm(i){let t=new ro,e={uN:{value:th()},uT:Qc,uLen:{value:0},uA:i.uA,uB:i.uB,uL1:i.uL1,uL2:i.uL2,uFlash:i.uFlash};return t.userData.u=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 rest; attribute vec2 limb; uniform float uT,uLen; uniform vec4 uL1; uniform vec2 uL2; varying float vS; varying vec3 vP,vNn; varying float vF;`).replace("#include <begin_vertex>",`vec3 transformed = position; vS = (float(gl_InstanceID)+1.)/${eh}.; vP = rest; vNn = normalize(rest);
        vF = (limb.x > .5 && limb.x < 1.5) ? 1.-smoothstep(.06,.27,rest.z)*(1.-smoothstep(.945,.985,rest.y)) : 1.; ${i1}
        float l = uLen*vF; transformed += normal*l*vS + vec3(sin(uT*2.+position.y*3.)*.02, -.35, 0.)*l*vS*vS;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uN; uniform vec3 uA,uB,uFlash; varying float vS,vF; varying vec3 vP,vNn;`).replace("#include <color_fragment>",`vec3 bw = pow(abs(vNn), vec3(4.)); bw /= (bw.x+bw.y+bw.z); vec3 q = vP*4.2;
        float h = texture2D(uN,q.zy).b*bw.x + texture2D(uN,q.xz+.3).b*bw.y + texture2D(uN,q.xy+.6).b*bw.z;
        if (vF < .15 || h < mix(.3,.6,vS)) discard; diffuseColor.rgb = mix(uA,uB,smoothstep(.42,.6,h)) * mix(.28,1.25,vS*vS*.6+vS*.4) + .015;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uFlash;`)},t}var Mn=[{id:"clay",name:"\u306D\u3093\u3069",a:"#8a4a2c",b:"#b96c42",bump:.45,r0:.55,r1:.85,crackDark:.1,coat:.15},{id:"rock",name:"\u3044\u308F",a:"#4d4a47",b:"#98928a",bump:1.1,r0:.7,r1:.95,crackDark:.75},{id:"iron",name:"\u3066\u3064",a:"#7f8790",b:"#c3cbd2",bump:.28,r0:.18,r1:.42,metal:1,crackDark:.35,env:1.3},{id:"gold",name:"\u304A\u3046\u3054\u3093",a:"#c9820f",b:"#f2b63a",bump:.22,r0:.16,r1:.34,metal:1,crackDark:.2,coat:.2,env:1.25},{id:"crystal",name:"\u30AF\u30EA\u30B9\u30BF\u30EB",a:"#1793c9",b:"#7fe6ff",bump:.3,r0:.03,r1:.12,metal:.25,crackDark:.3,rim:"#39c8ff",crack:"#0b5f8c",coat:1,env:1.9},{id:"magma",name:"\u30DE\u30B0\u30DE",rare:1,a:"#1a1210",b:"#3d2a24",bump:1,r0:.6,r1:.95,crack:"#ff4a08",glow:4.5,crackDark:.6},{id:"aurora",name:"\u30AA\u30FC\u30ED\u30E9",rare:1,a:"#ffffff",b:"#ffffff",bump:.12,r0:.05,r1:.16,metal:.75,crackDark:0,rainbow:1,coat:1,env:1.7},{id:"galaxy",name:"\u30AE\u30E3\u30E9\u30AF\u30B7\u30FC",rare:1,a:"#0a0620",b:"#2c1060",bump:.15,r0:.05,r1:.2,metal:.4,crackDark:0,star:1,rim:"#8a4dff",coat:1,env:1.2}];function nh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Cm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=Cm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Xe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Lm=new Float64Array(1),Pm=new Int32Array(Lm.buffer);function Dm(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),d=0;for(let w of n){let g=w.itemSize;for(let y=0;y<r;y++)for(let C=0;C<g;C++){let A=Math.trunc(w.getComponent(y,C)*l+c)+0;h[y*s+d+C]=A===A?A:.5}d+=g}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(a),S=0;for(let w=0;w<a;w++){let g=e?e.getX(w):w,y=_[g];if(y===4294967295){let C=g*s,A=-2128831035;for(let O=0;O<s;O++)Lm[0]=h[C+O],A^=Pm[0]^Pm[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let I=A&f;for(;;){let O=p[I];if(O===4294967295){m[S]=g,y=S++,p[I]=g;break}let F=O*s,L=!0;for(let D=0;D<s;D++)if(h[F+D]!==h[C+D]){L=!1;break}if(L){y=_[O];break}I=I+1&f}_[g]=y}x[w]=y}let b=m.subarray(0,S),M=new Map,R=i.clone();for(let w in i.attributes)R.setAttribute(w,Im(i.attributes[w],b,M));for(let w in i.morphAttributes)R.morphAttributes[w]=i.morphAttributes[w].map(g=>Im(g,b,M));return R.setIndex(S>65535?new Js(x.buffer,1):new $s(x,1)),R}function Im(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Nm=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function Rs(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function la(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=d=>d*d*(3-2*d),o=a(i-n),l=a(t-s),c=a(e-r),h=(d,u,f)=>d+(u-d)*f;return h(h(h(Rs(n,s,r),Rs(n+1,s,r),o),h(Rs(n,s+1,r),Rs(n+1,s+1,r),o),l),h(h(Rs(n,s,r+1),Rs(n+1,s,r+1),o),h(Rs(n,s+1,r+1),Rs(n+1,s+1,r+1),o),l),c)}var ce=(i,t,e)=>({c:i,r:Array.isArray(t)?t:[t,t,t],col:e}),Xt=(i,t,e,n,s)=>({a:i,b:t,ra:e,rb:n,col:s}),Ei=(...i)=>i.flatMap(t=>[t,t.c?{...t,c:[-t.c[0],t.c[1],t.c[2]]}:{...t,a:[-t.a[0],t.a[1],t.a[2]],b:[-t.b[0],t.b[1],t.b[2]]}]);function ih(i,t,e,n){if(i.c){let d=t-i.c[0],u=e-i.c[1],f=n-i.c[2],p=i.r,_=Math.hypot(d/p[0],u/p[1],f/p[2]),m=Math.hypot(d/(p[0]*p[0]),u/(p[1]*p[1]),f/(p[2]*p[2]));return m<1e-6?-Math.min(...p):_*(_-1)/m}let s=i.b[0]-i.a[0],r=i.b[1]-i.a[1],a=i.b[2]-i.a[2],o=t-i.a[0],l=e-i.a[1],c=n-i.a[2],h=Math.max(0,Math.min(1,(o*s+l*r+c*a)/(s*s+r*r+a*a)));return Math.hypot(o-s*h,l-r*h,c-a*h)-(i.ra+(i.rb-i.ra)*h)}function fr({prims:i,k:t=.25,carve:e=[],rough:n=0,rf:s=2.5,res:r=54}){let a=[9,9,9],o=[-9,-9,-9];for(let L of i)for(let D=0;D<3;D++){let H=L.c?[[L.c[D],L.r[D]]]:[[L.a[D],L.ra],[L.b[D],L.rb]];for(let[k,Y]of H)a[D]=Math.min(a[D],k-Y),o[D]=Math.max(o[D],k+Y)}let l=.12+n;for(let L=0;L<3;L++)a[L]-=l,o[L]+=l;let c=Math.max(o[0]-a[0],o[1]-a[1],o[2]-a[2])/r,h=Math.ceil((o[0]-a[0])/c)+1,d=Math.ceil((o[1]-a[1])/c)+1,u=Math.ceil((o[2]-a[2])/c)+1,f=(L,D,H)=>{let k=9;for(let Y of i)k=Nm(k,ih(Y,L,D,H),t);for(let Y of e)k=-Nm(-k,ih(Y,L,D,H),.06);return n&&(k+=(la(L*s+9,D*s+9,H*s+9)-.5+(la(L*s*2.3+5,D*s*2.3+5,H*s*2.3+5)-.5)*.5)*n*2),k},p=new Float32Array(h*d*u),_=(L,D,H)=>L+h*(D+d*H);for(let L=0;L<u;L++)for(let D=0;D<d;D++)for(let H=0;H<h;H++)p[_(H,D,L)]=f(a[0]+H*c,a[1]+D*c,a[2]+L*c);let m=new Int32Array(h*d*u).fill(-1),x=[],S=[],b=[0,1,2,3,4,5,6,7].map(L=>[L&1,L>>1&1,L>>2&1]),M=[];for(let L=0;L<8;L++)for(let D of[1,2,4])L&D||M.push([L,L|D]);for(let L=0;L<u-1;L++)for(let D=0;D<d-1;D++)for(let H=0;H<h-1;H++){let k=b.map(([Ut,$,ft])=>p[_(H+Ut,D+$,L+ft)]),Y=0;for(let Ut of k)Ut<0&&Y++;if(Y===0||Y===8)continue;let X=0,K=0,ht=0,pt=0;for(let[Ut,$]of M)if(k[Ut]<0!=k[$]<0){let ft=k[Ut]/(k[Ut]-k[$]),It=b[Ut],Bt=b[$];X+=It[0]+(Bt[0]-It[0])*ft,K+=It[1]+(Bt[1]-It[1])*ft,ht+=It[2]+(Bt[2]-It[2])*ft,pt++}m[_(H,D,L)]=x.length/3,x.push(a[0]+(H+X/pt)*c,a[1]+(D+K/pt)*c,a[2]+(L+ht/pt)*c)}let R=(L,D,H,k,Y)=>{L<0||D<0||H<0||k<0||(Y?S.push(L,H,D,L,k,H):S.push(L,D,H,L,H,k))};for(let L=1;L<u-1;L++)for(let D=1;D<d-1;D++)for(let H=1;H<h-1;H++){let k=p[_(H,D,L)]<0;k!==p[_(H+1,D,L)]<0&&R(m[_(H,D-1,L-1)],m[_(H,D,L-1)],m[_(H,D,L)],m[_(H,D-1,L)],!k),k!==p[_(H,D+1,L)]<0&&R(m[_(H-1,D,L-1)],m[_(H-1,D,L)],m[_(H,D,L)],m[_(H,D,L-1)],!k),k!==p[_(H,D,L+1)]<0&&R(m[_(H-1,D-1,L)],m[_(H,D-1,L)],m[_(H,D,L)],m[_(H-1,D,L)],!k)}let w=x.length/3,g=new Float32Array(x),y=new Float32Array(w*3),C=new Float32Array(w*3),A=c*.5,I=new Et,O=new Et;for(let L=0;L<w;L++){let D=g[L*3],H=g[L*3+1],k=g[L*3+2],Y,X,K;for(let pt=0;pt<2;pt++){let Ut=f(D,H,k);Y=f(D+A,H,k)-f(D-A,H,k),X=f(D,H+A,k)-f(D,H-A,k),K=f(D,H,k+A)-f(D,H,k-A);let $=Math.hypot(Y,X,K)||1;if(Y/=$,X/=$,K/=$,pt===0){let ft=Math.max(-c,Math.min(c,Ut))*.8;D-=Y*ft,H-=X*ft,k-=K*ft}}g[L*3]=D,g[L*3+1]=H,g[L*3+2]=k,y[L*3]=Y,y[L*3+1]=X,y[L*3+2]=K;let ht=0;I.setRGB(0,0,0);for(let pt of i){let Ut=Math.exp(-Math.max(0,ih(pt,D,H,k))*34);O.set(pt.col||"#ffffff"),I.r+=O.r*Ut,I.g+=O.g*Ut,I.b+=O.b*Ut,ht+=Ut}I.multiplyScalar(1/ht);for(let pt of e){let Ut=ih(pt,D,H,k);Ut<.03&&I.lerp(O.set(pt.col||"#3a0710"),Math.min(1,(.03-Ut)*30))}C[L*3]=I.r,C[L*3+1]=I.g,C[L*3+2]=I.b}let F=new Ne;return F.setAttribute("position",new Xe(g,3)),F.setAttribute("normal",new Xe(y,3)),F.setAttribute("color",new Xe(C,3)),F.setAttribute("rest",F.attributes.position),F.setIndex(S),F}var gf=new Map;function s1(i){if(gf.has(i))return gf.get(i);let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4efe4",e.fillRect(0,0,512,256);let n=128,s=128;e.strokeStyle="rgba(190,40,30,.35)",e.lineWidth=1;for(let c=0;c<26;c++){let h=Math.random()*6.28,d=118;e.beginPath(),e.moveTo(n+Math.cos(h)*d,s+Math.sin(h)*d);for(let u=1;u<6;u++){d-=9;let f=h+(Math.random()-.5)*.25;e.lineTo(n+Math.cos(f)*d,s+Math.sin(f)*d)}e.stroke()}let r=new Et(i),a=c=>"#"+r.clone().multiplyScalar(c).getHexString(),o=e.createRadialGradient(n,s,8,n,s,52);o.addColorStop(0,a(.5)),o.addColorStop(.45,a(1.25)),o.addColorStop(.85,a(.75)),o.addColorStop(1,"#120a06"),e.fillStyle=o,e.beginPath(),e.arc(n,s,52,0,7),e.fill();for(let c=0;c<90;c++){let h=c/90*6.283;e.strokeStyle=c%2?"rgba(255,255,255,.16)":"rgba(0,0,0,.2)",e.beginPath(),e.moveTo(n+Math.cos(h)*20,s+Math.sin(h)*20),e.lineTo(n+Math.cos(h)*47,s+Math.sin(h)*47),e.stroke()}e.fillStyle="#050303",e.beginPath(),e.arc(n,s,24,0,7),e.fill();let l=new Qs(t);return l.colorSpace=_n,l.anisotropy=4,gf.set(i,l),l}var r1=i=>(i.setAttribute("rest",i.attributes.position),i);function _f(i,t,e,n=.3){let s=new Ge,r=new ne(new hn(i,32,24),new Fn({map:s1(t),roughness:.25,clearcoat:1,clearcoatRoughness:.03}));s.add(r);let a=new Et("#ffffff"),o=r1(new hn(i*1.09,28,14,0,Math.PI*2,0,Math.PI/2));o.setAttribute("color",new Xe(new Float32Array(o.attributes.position.count*3).fill(a.r),3));let l=new ne(o,e),c=new ne(o,e);return s.add(l,c),l.castShadow=!0,s.userData.lid=(h,d=0)=>{l.rotation.set(.12-h*.62,0,0),c.rotation.set(Math.PI-.04+h*.6,0,0),s.children[1].rotation.z=-d*n*h},s.userData.ball=r,s.userData.lid(1,0),s}var sh=new Fn({color:"#f3e8cf",roughness:.35,clearcoat:.6});function Um(i){let t=new Ge,e=new ne(new hn(i,24,16),new yi({color:"#2a0508",roughness:.35}));e.scale.set(1,1,.3),t.add(e);for(let n of[-1,1]){let s=new ne(new hi(i*.17,i*.55,10),sh);s.position.set(n*i*.5,i*.6,i*.25),s.rotation.x=Math.PI,t.add(s)}return t}function a1(i,t,e,n,s,r){let a=new ne(new hi(n,s,10),sh);return a.position.set(i,t,e),r||(a.rotation.x=Math.PI),a.castShadow=!0,a}var Lo=[{id:"slime",el:"\u307F\u305A",elT:"zig",name:"\u30D7\u30EB\u30C9\u30ED",weak:"arm",atk:["rush","wave"],size:1.05,glow:"#58ff4a",skin:{a:"#8fbf7a",b:"#ffffff",bump:.1,r0:.04,r1:.14,crackDark:0,rim:"#2c9a22",coat:1,env:1.3},wob:.035,body:()=>({k:.5,prims:[ce([0,.75,0],[1,.85,.95],"#2fae2a"),ce([0,1.45,-.05],[.5,.45,.5],"#6be04a"),ce([0,.16,0],[1.3,.24,1.2],"#1d8a24"),...Ei(ce([.95,.2,.6],.3,"#1d8a24"),ce([1.25,.12,-.2],.24,"#1d8a24")),Xt([0,1.7,0],[.15,2.1,-.1],.2,.06,"#9cf26a")],carve:[ce([0,.62,1],[.5,.2,.35],"#0c3a10")]}),eyes:[[.36,1.18,.78,.23]],iris:"#ffd21f",teeth:[[.28,.74,.93,.07,.17,0],[.13,.5,.98,.06,.13,1]]},{id:"golem",el:"\u3044\u308F",elT:"hold",name:"\u30A4\u30EF\u30B4\u30ED\u30F3",weak:"head",atk:["wave","shot"],size:1.1,glow:"#ffa63d",skin:{a:"#6f6a64",b:"#ffffff",bump:1.2,r0:.7,r1:1,crackDark:.8,scale:.55,crack:"#5a2400"},wob:0,body:()=>({k:.12,rough:.14,rf:2.2,prims:[ce([0,1.25,0],[.95,.8,.7],"#8b8278"),ce([0,2,.15],[.52,.45,.48],"#a0968a"),ce([0,1.95,.5],[.45,.14,.2],"#6d655d"),...Ei(ce([.85,1.75,0],[.45,.35,.45],"#5f7a3c"),Xt([.42,.8,0],[.5,.25,.1],.33,.38,"#7a7168"))],carve:[ce([0,1.7,.62],[.3,.08,.3],"#1a0d06")]}),eyes:[[.22,2.1,.63,.15]],iris:"#ff8a1a",arm:{at:[1.1,1.7,.05],d:{k:.12,rough:.14,rf:2.4,res:40,prims:[Xt([0,0,0],[.35,-.6,.1],.28,.24,"#8b8278"),ce([.42,-1.05,.2],[.46,.44,.46],"#97897a")]}}},{id:"crab",el:"\u307F\u305A",elT:"zig",name:"\u30AC\u30B6\u30DF\u30AA\u30FC",weak:"leg",atk:["rush","wave","rush"],size:1.15,glow:"#ff6a3d",skin:{a:"#9a8a80",b:"#ffffff",bump:.45,r0:.22,r1:.5,crackDark:.3,scale:.7,coat:.8},wob:0,body:()=>({k:.12,rough:.03,rf:5,res:66,prims:[ce([0,.95,0],[1.05,.48,.75],"#c22a16"),ce([0,.72,.1],[.85,.35,.65],"#e9b48a"),...Ei(Xt([.35,1.3,-.1],[.45,1.65,-.2],.16,.02,"#f2c19a"),Xt([.8,1.15,-.1],[1.1,1.45,-.2],.15,.02,"#f2c19a"),Xt([.28,1.1,.6],[.34,1.5,.75],.09,.08,"#c22a16"),Xt([.8,.8,.2],[1.5,1.05,.35],.13,.1,"#b02211"),Xt([1.5,1.05,.35],[1.8,.05,.5],.1,.03,"#7c1409"),Xt([.8,.8,-.1],[1.55,1.15,-.25],.13,.1,"#b02211"),Xt([1.55,1.15,-.25],[1.95,.05,-.35],.1,.03,"#7c1409"),Xt([.7,.8,-.4],[1.3,1.1,-.8],.13,.1,"#b02211"),Xt([1.3,1.1,-.8],[1.6,.05,-1.1],.1,.03,"#7c1409"))],carve:[ce([0,.78,.8],[.28,.1,.25])]}),eyes:[[.34,1.58,.78,.15]],iris:"#35e0c8",teeth:[[.12,.84,.76,.05,.14,0]],arm:{at:[.85,1,.55],d:{k:.1,rough:.03,rf:5,res:46,prims:[Xt([0,0,0],[.45,.05,.45],.16,.15,"#b02211"),ce([.5,.3,.75],[.33,.36,.4],"#d43420"),Xt([.66,.5,.95],[.42,1,1.25],.2,.05,"#e9b48a"),Xt([.35,.45,.95],[.08,.85,1.2],.15,.04,"#e9b48a")]}}},{id:"mush",el:"\u3069\u304F",elT:"circ",name:"\u30C9\u30AF\u30DE\u30C3\u30B7\u30E5",weak:"tail",atk:["shot","rush"],size:1.1,glow:"#c86bff",skin:{a:"#a39a96",b:"#ffffff",bump:.35,r0:.35,r1:.7,crackDark:.12,scale:.6,coat:.35,rim:"#1c0826"},wob:.012,body:()=>({k:.14,res:62,prims:[Xt([0,.35,0],[0,1.3,0],.62,.5,"#e6d6b8"),ce([0,1.75,0],[1.25,.62,1.2],"#7a1fa0"),ce([0,1.42,0],[1.05,.16,1],"#d9c3e0"),...Ei(ce([.45,2.1,.72],[.22,.14,.18],"#f5e9a0"),ce([.95,1.85,.45],[.2,.17,.2],"#f5e9a0"),ce([.5,2.25,-.3],[.2,.12,.2],"#f5e9a0"),Xt([.35,.2,.1],[.45,.1,.35],.22,.2,"#b79e77")),ce([0,2.34,.2],[.24,.1,.24],"#f5e9a0")],carve:[ce([0,.6,.66],[.27,.15,.28])]}),eyes:[[.24,1.02,.47,.17]],iris:"#ff3b6b",teeth:[[.15,.72,.6,.05,.14,0],[0,.72,.63,.05,.12,0]],arm:{at:[.55,.95,.1],d:{k:.12,res:34,prims:[Xt([0,0,0],[.5,-.1,.25],.15,.13,"#e6d6b8"),ce([.62,-.08,.35],.22,"#7a1fa0")]}}},{id:"gyoro",el:"\u3084\u307F",elT:"hold",name:"\u30AE\u30E7\u30ED\u30EA\u30F3",weak:"arm",atk:["rush","shot","wave"],size:1.15,glow:"#6aa8ff",skin:{a:"#8b8fae",b:"#ffffff",bump:.75,r0:.4,r1:.75,crackDark:.45,scale:.9,rim:"#0a1440",coat:.3},wob:.006,body:()=>({k:.2,rough:.035,rf:5,res:60,prims:[ce([0,1.2,0],[.95,1,.85],"#2b4fb0"),ce([0,.85,.3],[.68,.6,.62],"#a9b8d8"),ce([0,1.62,.58],[.56,.52,.32],"#24408f"),...Ei(Xt([.5,1.95,-.05],[1,2.35,0],.22,.14,"#e0d3b0"),Xt([1,2.35,0],[.95,2.85,.15],.14,.02,"#f0e6c8"),Xt([.45,.4,.05],[.5,.15,.3],.3,.26,"#223a80"))],carve:[ce([0,.82,.92],[.5,.2,.4])]}),eyes:[[0,1.62,.66,.4]],iris:"#ff5a1f",teeth:[[.34,.95,.82,.07,.2,0],[.14,.99,.93,.06,.16,0],[.24,.66,.86,.06,.17,1]],arm:{at:[.9,1.3,.1],d:{k:.14,rough:.03,rf:5,res:40,prims:[Xt([0,0,0],[.45,-.45,.2],.22,.2,"#2b4fb0"),ce([.52,-.62,.32],.27,"#223a80"),Xt([.5,-.7,.5],[.45,-.85,.75],.09,.02,"#f0e6c8"),Xt([.68,-.66,.45],[.72,-.8,.7],.09,.02,"#f0e6c8")]}}},{id:"dragon",el:"\u307B\u306E\u304A",elT:"circ",name:"\u30DE\u30B0\u30DE\u30C9\u30E9\u30B4\u30F3",weak:"head",atk:["shot","wave","rush","shot"],size:1.35,boss:1,glow:"#ff5a10",skin:{a:"#7a6a66",b:"#ffffff",bump:1.1,r0:.45,r1:.85,crackDark:.6,scale:.55,crack:"#ff4306",glow:3.5,rim:"#2a0600"},wob:0,body:()=>({k:.16,rough:.05,rf:4,res:78,prims:[ce([0,1.05,-.1],[.78,.85,.75],"#4a2420"),ce([0,.95,.3],[.55,.65,.5],"#a8603a"),Xt([0,1.6,.05],[0,2.3,.3],.42,.33,"#4a2420"),ce([0,2.5,.45],[.45,.38,.5],"#54281f"),ce([0,2.42,.9],[.32,.22,.42],"#54281f"),ce([0,2.16,.78],[.28,.12,.42],"#8a4a30"),...Ei(Xt([.28,2.75,.25],[.55,3.2,-.2],.13,.03,"#e8d0a0"),Xt([.36,2.5,.2],[.75,2.6,-.15],.1,.02,"#e8d0a0"),Xt([.24,2.66,.75],[.36,2.72,.5],.1,.07,"#3a1a16"),Xt([.5,.6,.1],[.62,.2,.35],.35,.27,"#3f1f1b"),Xt([.55,.12,.5],[.58,.06,.75],.1,.03,"#e8d0a0"),Xt([.75,.12,.45],[.84,.06,.68],.09,.03,"#e8d0a0")),Xt([0,2.85,.2],[0,3.1,0],.12,.02,"#ff7a30"),Xt([0,2.3,-.1],[0,2.5,-.4],.14,.02,"#ff7a30"),Xt([0,1.8,-.5],[0,2,-.85],.15,.02,"#ff7a30"),Xt([0,.6,-.6],[.6,.3,-1.3],.38,.2,"#4a2420"),Xt([.6,.3,-1.3],[1.35,.5,-1.4],.2,.04,"#4a2420")],carve:[ce([0,2.27,1.05],[.26,.06,.45],"#ff5a10")]}),eyes:[[.3,2.68,.8,.16]],iris:"#ffd400",teeth:[[.2,2.24,1.12,.04,.13,0],[.09,2.24,1.24,.035,.11,0],[.16,2.28,1.02,.035,.1,1]],arm:{at:[.68,1.45,.25],d:{k:.1,rough:.04,rf:4,res:36,prims:[Xt([0,0,0],[.3,-.35,.3],.2,.16,"#4a2420"),Xt([.3,-.4,.4],[.24,-.5,.65],.08,.02,"#e8d0a0"),Xt([.4,-.35,.4],[.42,-.45,.65],.08,.02,"#e8d0a0")]}},wings:1}];function o1(){let t=fr({k:.08,res:52,prims:[[[0,0,0],[.9,.95,-.25],.1,.07],[[.9,.95,-.25],[2.1,.75,-.5],.07,.02],[[.9,.95,-.25],[1.75,-.15,-.45],.06,.02],[[.9,.95,-.25],[1.05,-.55,-.35],.06,.02]].map(([a,o,l,c])=>Xt(a,o,l,c,"#4a2420"))}),e=[[2.1,.75,-.5],[1.8,.35,-.42],[1.75,-.15,-.45],[1.35,-.15,-.36],[1.05,-.55,-.35],[.6,-.3,-.2],[0,-.35,0],[0,0,0]],n=[.9,.95,-.25],s=[];e.forEach(a=>n.push(...a));for(let a=1;a<e.length;a++)s.push(0,a,a+1);let r=new Ne;return r.setAttribute("position",new se(n,3)),r.setIndex(s),r.computeVertexNormals(),{bone:t,skin:r}}var xf=new Map;function Fm(i){if(xf.has(i))return xf.get(i);let t=Lo[i],e=mn(t.skin,{vertexColors:!0,wobble:t.wob});e.userData.u.uC.value.multiplyScalar(t.skin.glow??1);let n=new Ge,s=new Ge;n.add(s);let r=(u,f)=>{let p=new ne(u,e);return p.castShadow=p.receiveShadow=!0,f.add(p),p};r(fr(t.body()),s);let a=mn({...t.skin,a:"#555",b:"#777",crack:"#000"});a.color.set("#ffffff");{let u=new Et(t.body().prims[0].col);a.userData.u.uA.value.copy(u).multiplyScalar(.6),a.userData.u.uB.value.copy(u)}let o=[];for(let[u,f,p,_]of t.eyes)for(let m of u?[-1,1]:[0]){let x=_f(_,t.iris,a,.35);x.position.set(u*m,f,p),x.userData.side=m,x.userData.lid(.8,m),s.add(x),o.push(x)}for(let[u,f,p,_,m,x]of t.teeth||[])for(let S of u?[-1,1]:[1])s.add(a1(u*S,f,p,_,m,x));let l=[];if(t.arm){let u=fr(t.arm.d);for(let f of[1,-1]){let p=new Ge;p.position.set(t.arm.at[0]*f,t.arm.at[1],t.arm.at[2]),p.scale.x=f,r(u,p),s.add(p),l.push(p)}}let c=[];if(t.wings){let u=o1(),f=new Fn({color:"#8f2410",roughness:.55,side:on,emissive:"#5a1000",emissiveIntensity:.7});for(let p of[1,-1]){let _=new Ge;_.position.set(.35*p,1.75,-.4),_.scale.x=p,r(u.bone,_);let m=new ne(u.skin,f);m.castShadow=!0,_.add(m),s.add(_),c.push(_)}}s.scale.setScalar(t.size);let h=new ci().setFromObject(s),d={def:t,group:n,inner:s,mat:e,lid:a,eyes:o,arms:l,wings:c,height:h.max.y};return xf.set(i,d),d}var vf=(i,t,e)=>new N(i,t,e),l1=i=>(i.setAttribute("rest",i.attributes.position),i);function Om(i,t,e,n=0){let s=new Oi(i.map(d=>vf(...d))),r=26,a=12,o=[],l=[],c=s.computeFrenetFrames(r,!1);for(let d=0;d<=r;d++){let u=d/r,f=s.getPointAt(u),p=ii.lerp(t,e,u**.85)*(1+(n?.09*Math.max(0,Math.sin(u*n*6.283))*(1-u):0));for(let _=0;_<a;_++){let m=_/a*6.283,x=f.clone().addScaledVector(c.normals[d],Math.cos(m)*p).addScaledVector(c.binormals[d],Math.sin(m)*p);o.push(x.x,x.y,x.z)}}for(let d=0;d<r;d++)for(let u=0;u<a;u++){let f=d*a+u,p=d*a+(u+1)%a;l.push(f,p,f+a,p,p+a,f+a)}let h=new Ne;return h.setAttribute("position",new se(o,3)),h.setIndex(l),h.computeVertexNormals(),l1(h)}function c1(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#3a0d02",t.fillRect(0,0,256,128);let e=t.createRadialGradient(64,64,3,64,64,42);e.addColorStop(0,"#fff2a0"),e.addColorStop(.45,"#ffb300"),e.addColorStop(.85,"#d63a00"),e.addColorStop(1,"#3a0d02"),t.fillStyle=e,t.beginPath(),t.arc(64,64,42,0,7),t.fill();for(let s=0;s<60;s++){let r=s/60*6.283;t.strokeStyle=s%2?"rgba(255,240,160,.3)":"rgba(90,10,0,.35)",t.beginPath(),t.moveTo(64+Math.cos(r)*9,64+Math.sin(r)*9),t.lineTo(64+Math.cos(r)*40,64+Math.sin(r)*40),t.stroke()}t.fillStyle="#080200",t.beginPath(),t.ellipse(64,64,6.5,36,0,0,7),t.fill();let n=new Qs(i);return n.colorSpace=_n,new Fn({map:n,emissiveMap:n,emissive:"#ffffff",emissiveIntensity:.75,roughness:.15,clearcoat:1})}function Bm(i,t){let e=new Ge,n=new Ge,s=(c,h,d=e)=>{let u=new ne(c,h);return u.castShadow=!0,d.add(u),u};s(fr({k:.11,res:76,prims:[ce([0,.1,-.08],[.31,.27,.36]),Xt([0,.08,.15],[0,0,.74],.22,.135),ce([0,.05,.82],[.135,.095,.12]),Xt([0,.2,.3],[0,.11,.8],.07,.04),Xt([0,.3,.2],[0,.36,-.35],.07,.07),Xt([0,-.05,-.15],[0,-.28,-.42],.25,.3),...Ei(Xt([.13,.175,.5],[.285,.27,.14],.045,.062),Xt([.285,.27,.14],[.47,.35,-.3],.058,.008),ce([.235,-.06,.05],[.13,.17,.27]),Xt([.14,-.05,.3],[.1,-.07,.8],.075,.05),ce([.085,.115,.86],[.05,.045,.06]),Xt([.3,.02,-.12],[.66,.16,-.52],.1,.012),Xt([.3,-.12,-.12],[.62,-.1,-.5],.09,.012),Xt([.26,-.24,-.1],[.48,-.36,-.4],.075,.012))],carve:[...Ei(ce([.09,.115,.93],[.022,.024,.045]),ce([.262,.135,.3],[.06,.05,.1])),ce([0,-.27,.62],[.13,.15,.5])]}),i),n.position.set(0,-.13,0),e.add(n),s(fr({k:.08,res:56,prims:[Xt([0,-.05,.02],[0,-.06,.66],.15,.075),...Ei(Xt([.19,0,0],[.085,-.035,.7],.085,.05)),Xt([0,-.1,.6],[0,-.27,.5],.05,.01),...Ei(Xt([.15,-.08,.2],[.24,-.22,.05],.06,.01))],carve:[ce([0,.07,.42],[.075,.085,.36])]}),i,n);let r=new yi({color:"#7c1018",roughness:.35}),a=s(new hn(1,16,10),r,n);a.scale.set(.06,.022,.3),a.position.set(0,-.005,.38);let o=s(new hn(1,16,10),new yi({color:"#26040a",roughness:.6}));o.scale.set(.15,.08,.3),o.position.set(0,-.11,.2);let l=(c,h,d,u,f,p,_)=>{let m=s(new hi(u,f,8),sh,_);m.position.set(c,h,d),m.rotation.set(p?.12:Math.PI-.12,0,0)};for(let c of[-1,1]){[[.085,.84,.022,.1],[.122,.74,.03,.17],[.14,.62,.02,.085],[.152,.52,.023,.11],[.165,.42,.018,.075],[.18,.32,.018,.07]].forEach(([d,u,f,p])=>l(d*c,-.115-p*.28,u,f,p,!1,e)),[[.065,.7,.024,.12],[.1,.58,.018,.075],[.12,.46,.018,.075],[.14,.34,.016,.06]].forEach(([d,u,f,p])=>l(d*c,.02+p*.3,u,f,p,!0,n));let h=s(new hn(.07,24,18),e.userData.eye||=c1());h.position.set(.212*c,.14,.305),h.rotation.set(-.02,c*.75,0),h.scale.set(1,.85,1.05),s(Om([[.17*c,.3,-.12],[.27*c,.52,-.34],[.36*c,.68,-.72],[.36*c,.92,-1.1]],.1,.008,7),t),s(Om([[.27*c,.18,-.22],[.44*c,.24,-.46],[.54*c,.24,-.76]],.065,.006,5),t)}return e.userData.jaw=n,e}function km(){let i=[0,0,0],t=[.95,1.05,-.28],e=[[2.55,1,-.62],[2.3,.1,-.66],[1.7,-.55,-.58],[.95,-.85,-.42]],n=[.05,-.5,-.05],s=fr({k:.06,res:84,prims:[Xt(i,[.35,.72,-.2],.12,.085),Xt([.35,.72,-.2],t,.085,.07),Xt(t,[1.02,1.36,-.16],.05,.008),...e.flatMap(f=>{let p=[(t[0]+f[0])/2+.06,(t[1]+f[1])/2+.16,(t[2]+f[2])/2-.06];return[Xt(t,p,.052,.038),Xt(p,f,.038,.01)]})]}),r=[],a=[],o=[],l=12,c=10,h=f=>vf(...f),d=(f,p)=>{if(f===4)return h([.35,.72,-.2]).lerp(h(n),p);let _=h(e[f]),m=h(t).lerp(_,.5).add(vf(.06,.16,-.06)),x=h(t);return new tr(x,m.multiplyScalar(2).sub(x.clone().add(_).multiplyScalar(.5)),_).getPoint(p)};for(let f=0;f<4;f++){let p=r.length/3;for(let _=0;_<=l;_++)for(let m=0;m<=c;m++){let x=m/c,S=1-.24*Math.sin(Math.PI*x),b=_/l*S,M=d(f,b).lerp(d(f+1,b),x);M.z-=Math.sin(Math.PI*x)*.1*b,r.push(M.x,M.y,M.z);let R=Math.min(1,.35+Math.sin(Math.PI*x)*.75),w=R*(.65+.45*b);a.push(w,w*.9,w*.85)}for(let _=0;_<l;_++)for(let m=0;m<c;m++){let x=p+_*(c+1)+m;o.push(x,x+1,x+c+1,x+1,x+c+2,x+c+1)}}let u=new Ne;return u.setAttribute("position",new se(r,3)),u.setAttribute("color",new se(a,3)),u.setIndex(o),u.computeVertexNormals(),{bone:s,skin:u}}var Bn=["head","arm","leg","tail"],kn=[...Bn,"neck","back"],Cs={head:{name:"\u3042\u305F\u307E",at:[0,.9,.35],yaw:0,ang:90},arm:{name:"\u3046\u3067",at:[.98,.1,.15],yaw:0,ang:0},leg:{name:"\u3042\u3057",at:[.44,-.85,.2],yaw:0,ang:-45},neck:{name:"\u304F\u3073",at:[0,.68,.73],yaw:.35},back:{name:"\u305B\u306A\u304B",at:[0,.3,-.95],yaw:2.75},tail:{name:"\u3057\u3063\u307D",at:[0,-.3,-.95],yaw:2.55,ang:45}},ha={long:"\u306A\u304C\u304F",wide:"\u3075\u3068\u304F",tap:"\u304B\u305F\u304F",zig:"\u3051\u3092\u306F\u3084\u3059",circ:"\u307F\u304C\u304F",hold:"\u305F\u3081\u308B"},bn={egg:{name:"\u3072\u3088\u3053",r:{},f:["cface","cfeet","ctuft"],move:"\u3074\u3088\u3074\u3088 \u30E9\u30C3\u30B7\u30E5"},dragon:{name:"\u30C9\u30E9\u30B4\u30F3",r:{tap:1,wide:1},f:["dhead","wings","claws","feet","spikes"],move:"\u30C9\u30E9\u30B4\u30F3 \u30CE\u30F4\u30A1",atk:1.15,hp:1.1},mecha:{name:"\u30E1\u30AB",r:{tap:1,circ:1},f:["antenna","bolts","cannon","visor"],move:"\u30AE\u30AC \u30AD\u30E3\u30CE\u30F3",hp:1.25},bug:{name:"\u30E0\u30B7",r:{tap:1,long:1},f:["feelers","jaws","sting","feet"],move:"\u3069\u304F\u3070\u308A \u308C\u3093\u3060",spd:1.2},golem:{name:"\u30B4\u30FC\u30EC\u30E0",r:{tap:1},f:["rocks","fists"],move:"\u30E1\u30AC\u30C8\u30F3 \u30E9\u30C3\u30B7\u30E5",hp:1.3},giant:{name:"\u304D\u3087\u3058\u3093",r:{wide:1},f:["fists","horn"],move:"\u3058\u3057\u3093 \u30D1\u30F3\u30C1",atk:1.2},beast:{name:"\u3051\u3082\u306E",r:{zig:1,wide:.45},f:["ears","claws","feet"],move:"\u3057\u3063\u3077\u3046 \u30AF\u30ED\u30FC",spd:1.15,atk:1.05},bird:{name:"\u30C8\u30EA",r:{zig:1,long:1},f:["beak","crest","fwings","feet"],move:"\u30CF\u30EA\u30B1\u30FC\u30F3 \u30C0\u30A4\u30D6",spd:1.25},youkai:{name:"\u3088\u3046\u304B\u3044",r:{zig:1,hold:1},f:["ears","orbs","flame","claws"],move:"\u304D\u3064\u306D\u3073 \u3089\u3093\u3076",atk:1.1,spd:1.1},akuma:{name:"\u3042\u304F\u307E",r:{hold:1,wide:1},f:["horns","wings","sting","claws"],move:"\u30C0\u30FC\u30AF \u30CE\u30F4\u30A1",atk:1.25},spirit:{name:"\u305B\u3044\u308C\u3044",r:{hold:1,circ:.4},f:["halo","orbs"],move:"\u307B\u3057\u306E \u3044\u306E\u308A",hp:1.1,atk:1.1},serpent:{name:"\u3060\u3044\u3058\u3083",r:{long:1},f:["spikes","jaw","horns"],move:"\u305F\u3064\u307E\u304D \u30C6\u30FC\u30EB",spd:1.2},slime:{name:"\u30B9\u30E9\u30A4\u30E0",r:{circ:1},f:["bubbles"],move:"\u3077\u308B\u3077\u308B \u30B9\u30C8\u30FC\u30E0",hp:1.2}},ah=Object.keys(ha);function lh(i){let t=Math.hypot(...ah.map(e=>i[e]))||1;return Object.entries(bn).slice(1).map(([e,n])=>{let s=Math.hypot(...Object.values(n.r));return[e,ah.reduce((r,a)=>r+i[a]/t*((n.r[a]||0)/s),0)]}).sort((e,n)=>n[1]-e[1])}function zm(i){return ah.reduce((t,e)=>t+i[e],0)<5?"egg":lh(i)[0][0]}function yf(i,t){let e=bn[i].r,n=ah.reduce((r,a)=>r+t[a],0)||1,s=Object.values(e).reduce((r,a)=>r+a,0);return Object.keys(e).sort((r,a)=>t[r]/n/(e[r]/s)-t[a]/n/(e[a]/s))[0]}var ca=new N,rh=new N,h1=new N(0,1,0),u1=new Xn,Zn=i=>(i.setAttribute("rest",i.attributes.position),i);function Gi(i,t,e,n=10){let s=new hi(i,t,14,n);s.translate(0,t/2-.05,0);let r=s.attributes.position;for(let a=0;a<r.count;a++){let o=Math.max(0,r.getY(a)/t);r.setZ(a,r.getZ(a)+e*o*o)}return s.computeVertexNormals(),Zn(s)}function f1(){let i=new Ge,t=new hn(1,10,8);Zn(t),i.userData.parts=[];for(let e=0;e<11;e++){let n=e/10,s=.55+.75*Math.sin(.5+n*2.1),r=.95-n*2.2,a=new ne(t);a.scale.set(s/2,.1,.03);let o=.15+.95*Math.sin(n*1.5),l=.75*Math.sin((1-n)*1.4)+.05;a.position.set(o+Math.cos(r)*s*.42,l+Math.sin(r)*s*.42,-.1-n*.02-e*.008),a.rotation.z=r,a.castShadow=!0,i.add(a),i.userData.parts.push(a)}return i}var oh=class{constructor(t){this.clay=t,this.items=[],this.on=new Set,this.bone=mn({a:"#b79d6e",b:"#f4e6c4",bump:.35,r0:.25,r1:.5,scale:1.2,coat:.4,crackDark:.1}),this.steel=mn({a:"#4b5563",b:"#9aa7b6",bump:.08,r0:.2,r1:.4,metal:1,crackDark:0,env:1.3}),this.fire=new an({color:new Et(5,1.5,.25)}),this.neon=new an({color:new Et(.3,3.4,4.6)}),this.holy=new an({color:new Et(3,2.3,4.6)}),this.skin=new Fn({color:"#a33a1e",roughness:.45,side:on,clearcoat:.3,vertexColors:!0});let e=this.bone,n=this.steel,s=(b,M,R)=>t.nearest(b,M,R),r=(b,M)=>t.headVert(b,M),a=(b,M,R,w,g,y,C,A=1,I={})=>{let O=new Ge,F=Array.isArray(M)?M:[[M,R]];for(let[L,D,H]of F){let k=new ne(L,D);k.castShadow=!0,H&&k.position.set(...H),O.add(k)}return t.mesh.add(O),this.items.push({f:b,g:O,anchor:w,lean:new N(...g).normalize(),k:y,part:C,size:A,s:0,...I}),O},o=Gi(.15,.95,-.4),l=Gi(.12,.8,.12),c=Gi(.19,.6,-.08),h=Gi(.075,.36,.1,6),d=Gi(.14,.42,-.1,6),u=Gi(.17,.7,.35),f=(b,M,R=16)=>Zn(new xs(b,b,M,R)),p=b=>Zn(new hn(b,18,14)),_=(b,M,R)=>Zn(new gs(b,M,R)),m=b=>Zn(b.rotateX(Math.PI/2)),x=Zn(new vs(new Oi([[0,0,0],[0,.45,0],[0,.75,.25],[0,.8,.65]].map(b=>new N(...b))),20,.028,6)),S=Zn(new $a(.3,0));for(let b of[-1,1]){a("horns",o,e,r(.72,b*1.25),[b*.5,.9,.1],.55,"head"),a("ears",c,t.lidMat,r(.75,b*1.6),[b*.35,1,0],.6,"head",1.15);let M=()=>b>0?t.tips.armR:t.tips.armL,R=()=>b>0?t.tips.legR:t.tips.legL;for(let I of[-1,0,1])a("claws",h,e,M,[b*.8,I*.45,.75],.75,"arm",1.1),a("feet",h,e,R,[b*.1+I*.4,-.15,1],.9,"leg",1);let w=this._w||=km(),g=new Ge,y=new ne(w.bone,e),C=new ne(w.skin,this.skin);y.castShadow=C.castShadow=!0,g.add(y,C),t.mesh.add(g),this.items.push({f:"wings",g,anchor:s(b*.4,.3,-.85),wing:b,part:"arm",size:.95,s:0});let A=f1();A.userData.parts.forEach(I=>I.material=t.lidMat),t.mesh.add(A),this.items.push({f:"fwings",g:A,anchor:s(b*.5,.3,-.8),wing:b,part:"arm",size:1.15,s:0}),a("antenna",[[f(.025,.5),n,[0,.22,0]],[p(.075),this.neon,[0,.5,0]]],null,r(.55,b*1.57),[b*.5,1,0],.7,"head"),a("bolts",[[f(.13,.16,6),n],[f(.07,.24),this.neon]],null,r(1.5,b*1.57),[b,0,0],.9,"head",1.1),a("bolts",[[f(.1,.12,6),n]],null,t.limbVert("leg",.42,b*1.57,b),[b,0,0],.5,"leg"),a("cannon",[[_(.34,.3,.42),n,[0,.1,0]],[m(f(.12,.6)),n,[0,.14,.4]],[m(f(.075,.62)),this.neon,[0,.14,.41]]],null,t.limbVert("arm",.2,0,b),[0,1,0],1,"arm",1.05,{keep:1}),a("feelers",[[x,e],[p(.06),e,[0,.8,.66]]],null,r(.6,b*.75),[b*.45,1,.3],.7,"head",1.1),a("jaws",Gi(.08,.42,.18),e,r(1.95,b*.5),[b*.35,-.35,1],.9,"head",1,{keep:0}),a("rocks",S,t.lidMat,t.limbVert("arm",.2,0,b),[b*.4,1,0],.5,"arm",1.25),a("rocks",S,t.lidMat,t.limbVert("arm",.5,0,b),[0,1,0],.3,"arm",.7),a("rocks",S,t.lidMat,r(.4,b*1.4),[0,1,0],.4,"head",.75)}this.dh=Bm(t.lidMat,e),t.mesh.add(this.dh),this.items.push({f:"dhead",g:this.dh,head:1,part:"head",size:1,s:0});{let b=new Fn({color:"#120a08",roughness:.08,clearcoat:1}),M=new an({color:"#ffffff"}),R=new Fn({color:"#ff7a14",roughness:.4,clearcoat:.4}),w=new yi({color:"#ff8f86",roughness:.9});this.ceyes=[];for(let g of[-1,1]){this.ceyes.push(a("cface",[[p(.1),b,[0,.03,0]],[p(.03),M,[g*-.03,.115,-.045]],[p(.014),M,[g*.03,.125,.03]]],null,r(1.36,g*.62),[0,0,1],.25,"head",1.15)),a("cface",[[Zn(new hn(.085,16,10).scale(1,.3,.7)),w,[0,.03,0]]],null,r(1.72,g*.86),[g*.3,0,1],.2,"head",1.15);let y=[-1,0,1].map(C=>[Zn(new Ya(.035,.17,4,8).rotateX(Math.PI/2).rotateY(C*.55)),R,[C*.07,0,.1]]);a("cfeet",[...y,[f(.045,.16),R,[0,.07,0]]],null,()=>g>0?t.tips.legR:t.tips.legL,[0,1,0],1,"leg",1.15,{keep:1})}a("cface",[[Zn(new hi(.125,.26,4).rotateY(.785).scale(1,1,.72)),R,[0,.12,0]]],null,r(1.6,0),[0,-.15,1],.95,"head",1.15);for(let g of[-1,0,1])a("ctuft",Gi(.035,.26,.1,6),t.lidMat,r(.06,0),[g*.45,1,.1],1,"head",1.2-Math.abs(g)*.3)}a("visor",[[Zn(new Zr(.47,.055,10,40,2.5).rotateZ(.32).rotateX(Math.PI/2)),this.neon,[0,0,0]]],null,r(.9,0),[0,1,0],1,"head",1,{visor:1}),a("horn",l,e,r(.72,0),[0,.8,.7],.6,"head"),a("beak",[[Zn(new hi(.2,.55,4,1).rotateY(.785).scale(1.1,1,.75)),e,[0,.16,0]]],null,r(1.78,0),[0,-.12,1],.95,"head",1.25);for(let b of[-1,0,1])a("crest",Gi(.11,.55,-.35),t.lidMat,r(.35,b<0?0:Math.PI),[0,1,-.3*b-.2],.8,"head",1.2-Math.abs(b)*.25);[r(.35,Math.PI),r(1.15,Math.PI),s(0,.35,-.94),s(0,.12,-1),t.limbVert("tail",.3,-1.57),t.limbVert("tail",.5,-1.57),t.limbVert("tail",.68,-1.57)].forEach((b,M)=>a("spikes",d,e,b,[0,.8,-.5],.3,"tail",[.9,1.05,1.1,1,.9,.7,.5][M]));for(let[b,M]of[[.24,.8],[.15,.95],[.06,1.05]])a("spikes",d,e,t.limbVert("head",b,Math.PI),[0,.5,-.8],.4,"tail",M);this.span=0,a("sting",u,e,()=>t.tips.tail,[0,.8,-.6],.6,"tail"),a("flame",Gi(.17,.6,0),this.fire,()=>t.tips.tail,[0,1,-.2],.9,"tail"),a("halo",[[Zn(new Zr(.42,.04,10,48).rotateX(Math.PI/2)),this.holy,[0,.35,0]]],null,r(.02,0),[0,1,0],1,"head",1,{keep:1});for(let b=0;b<3;b++)a("orbs",p(.13),this.holy,s(0,0,1),[0,1,0],1,"tail",1,{orb:b}),a("bubbles",p(.16),t.lidMat,s(0,0,1),[0,1,0],1,"tail",1,{orb:b+.5})}set(t,e=3){let n=this.clay,s=t==="egg",r=t==="dragon";this.k=s?1:[1,.5,.72,.95,1.15][e],r&&e<2&&(this.on.delete("dhead"),this.on.add("horns"),this.on.delete("spikes")),n.chT=s?1:[0,.4,0,0,0][e],n.gk=s?.1:[1,.35,.65,.9,1.1][e],this.on=new Set(bn[t].f),n.jaw=this.on.has("jaw")?1.75:this.on.has("beak")?.01:1,n.fistT=this.on.has("fists")?1:0,n.drT=r?[0,.12,.62,1,1][e]:0,this.big=r||t==="akuma"?1.2:1,this.feather=["egg","bird","beast","spirit","youkai"].includes(t),n.boxT=t==="mecha"?1:t==="golem"?.4:0,n.mat.userData.u.uWob.value=t==="slime"?.03:0}update(t,e,n,s){for(let r of this.items){let a=r.f==="wings"||r.f==="fwings",o=a?(n.back||0)>=1&&r.f==="fwings"===this.feather?(.34+.8*this.clay.g.back)*(this.big||1):0:this.on.has(r.f)?r.size*(r.f[0]==="c"&&["cface","cfeet","ctuft"].includes(r.f)?1:this.k??1)*(.85+Math.min(.55,(n[r.part]||0)*.05)):0;if(r.s+=(o-r.s)*(1-Math.exp(-t*9)),r.g.visible=r.s>.02,!r.g.visible)continue;if(r.orb!==void 0){let c=e*1.6+r.orb*2.094;r.g.position.set(Math.cos(c)*1.25,.25+Math.sin(e*2+r.orb*2)*.25,Math.sin(c)*1.25),r.g.scale.setScalar(r.s);continue}if(r.head){let c=this.clay,h=c.limb.head;r.g.position.copy(c.headC),r.g.position.y-=.3*h,r.g.position.z+=.6*h,r.g.scale.setScalar(Math.min(1,r.s*1.15)*c.headR*2.1),r.g.rotation.set(.06+h*.25+Math.sin(e*1.7)*.025,Math.sin(e*.9)*.09,0),r.g.userData.jaw.rotation.x=.1+c.mouthOpen*.5+Math.sin(e*1.7)*.03;continue}let l=typeof r.anchor=="function"?r.anchor():r.anchor;if(this.clay.anchor(l,ca,rh),r.wing){r.g.position.copy(ca);{let c=r.s,h=this.clay.st.back;this.span=c,r.g.scale.set(c*r.wing*(1+.45*h),c*(1-.3*h),c)}r.g.rotation.set(0,r.wing*(Math.sin(e*4)*.25+s*.8),r.wing*Math.sin(e*4)*.12);continue}if(r.visor){let c=1+.42*this.clay.g.head;r.g.position.set(0,ca.y-.06*c,ca.z-.44*c),r.g.scale.setScalar(r.s>.5?c*1.08:r.s);continue}if(r.keep){r.g.position.copy(ca),r.g.scale.setScalar(r.s),r.g.quaternion.identity();continue}r.f==="cface"&&this.ceyes.includes(r.g)&&(r.blink=e%3.3<.11),rh.lerp(r.lean,r.k).normalize(),r.g.position.copy(ca).addScaledVector(rh,-.06),r.g.quaternion.copy(u1.setFromUnitVectors(h1,rh)),r.g.scale.setScalar(r.s),r.blink&&(r.g.scale.z*=.12),r.f==="flame"&&(r.g.scale.y*=1+Math.sin(e*23)*.18+Math.sin(e*37)*.1)}}};var zn=new N,dr=new N,d1=new Xn,ch=new N(0,0,1),{lerp:Ps,clamp:p1,smoothstep:Do}=ii,ss=20,No={head:{a:[0,1,0],w:1,r:[0,0,1]},arm:{a:[.98,.1,.12],w:.5,r:[0,1,0]},leg:{a:[.46,-.87,.06],w:.45,r:[0,0,1]},tail:{a:[0,-.3,-.95],w:.5,r:[1,0,0]}};for(let i in No){let t=No[i];t.A=new N(...t.a).normalize(),t.U=new N(...t.r).addScaledVector(t.A,-t.A.dot(new N(...t.r))).normalize(),t.V=new N().crossVectors(t.A,t.U)}var Hm=2.45,rs=.3,hh=class{constructor(){let t=new Qi(1,36);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Dm(t,1e-4),this.geo=t,this.pos=t.attributes.position.array;let e=this.count=this.pos.length/3;this.rest=new Float32Array(this.pos),this.off=new Float32Array(e*3),this.idx=t.index.array,t.setAttribute("rest",new Xe(this.rest,3)),t.setAttribute("normal",new Xe(new Float32Array(this.pos),3)),this.nor=t.attributes.normal.array,this.limbW=new Float32Array(e*2),t.setAttribute("limb",new Xe(this.limbW,2)),this.reg=new Int8Array(e),this.s=new Float32Array(e),this.cs=new Float32Array(e),this.sn=new Float32Array(e);for(let n=0;n<e;n++){zn.fromArray(this.rest,n*3);let s=zn.x<0?-1:1;zn.x=Math.abs(zn.x),Bn.forEach((r,a)=>{let o=No[r],l=Math.acos(p1(zn.dot(o.A),-1,1));if(l>=o.w)return;let c=zn.dot(o.U),h=zn.dot(o.V),d=Math.hypot(c,h)||1;this.reg[n]=a+1,this.s[n]=1-l/o.w,this.cs[n]=d<1e-5?1:c/d,this.sn[n]=h/d,this.limbW[n*2]=(a+1)*(r==="arm"||r==="leg"?s:1),this.limbW[n*2+1]=this.s[n]})}for(let n of["position","normal"])t.attributes[n].setUsage(To);this.buildNeighbours(),this.mat=mn(Mn[0],{sphereRest:!0}),this.lidMat=mn(Mn[0]),this.mat.userData.body=1,this.mesh=new ne(t,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fur=new js(t,Rm(this.mat.userData.u),eh);for(let n=0;n<eh;n++)this.fur.setMatrixAt(n,new Ee);this.fur.frustumCulled=!1,this.fur.visible=!1,this.mesh.add(this.fur),this.furT=0,this.ch=this.chT=0,this.gk=1,this.box=this.boxT=0,this.dr=this.drT=0,this.headC=new N,this.headR=.47,this.group=new Ge,this.group.add(this.mesh),this.eyes=[-1,1].map(n=>{let s=_f(.17,"#ffb41f",this.lidMat);return this.mesh.add(s),{obj:s,i:this.headVert(1.22,n*.6),s:n}}),this.mouth={obj:Um(.19),i:this.headVert(1.86,0)},this.mesh.add(this.mouth.obj),this.tips={armR:this.limbVert("arm",1,0,1),armL:this.limbVert("arm",1,0,-1),legR:this.limbVert("leg",.8,0,1),legL:this.limbVert("leg",.8,0,-1),tail:this.limbVert("tail",1,0,1)},this.g=Object.fromEntries(kn.map(n=>[n,0])),this.gT={...this.g},this.fist=this.fistT=0,this.jaw=1,this.st=Object.fromEntries(kn.map(n=>[n,0])),this.stT={...this.st},this.limb={head:0,armR:0,armL:0,tail:0,legR:0,legL:0},this.list=new Int32Array(e),this.acc=new Float32Array(e*3),this.lut=new Float32Array((ss+1)*13),this.open=this.openT=0,this.mouthOpen=.2,this.reset()}nearest(t,e,n){let s=Math.hypot(t,e,n),r=-9,a=0;for(let o=0;o<this.count;o++){let l=(this.rest[o*3]*t+this.rest[o*3+1]*e+this.rest[o*3+2]*n)/s;l>r&&(r=l,a=o)}return a}limbVert(t,e,n,s=1){let r=No[t],a=(1-e)*r.w;return zn.copy(r.A).multiplyScalar(Math.cos(a)).addScaledVector(r.U,Math.sin(a)*Math.cos(n)).addScaledVector(r.V,Math.sin(a)*Math.sin(n)),this.nearest(zn.x*s,zn.y,zn.z)}headVert(t,e){return this.limbVert("head",rs+(1-rs)*(1-t/Hm),e)}buildNeighbours(){let t=Array.from({length:this.count},()=>new Set);for(let n=0;n<this.idx.length;n+=3){let[s,r,a]=[this.idx[n],this.idx[n+1],this.idx[n+2]];t[s].add(r).add(a),t[r].add(s).add(a),t[a].add(s).add(r)}this.nStart=new Int32Array(this.count+1);let e=[];t.forEach((n,s)=>{this.nStart[s]=e.length;for(let r of n)e.push(r)}),this.nStart[this.count]=e.length,this.nList=new Int32Array(e)}reset(){this.off.fill(0);for(let t of kn)this.g[t]=this.gT[t]=this.st[t]=this.stT[t]=0;this.fist=this.fistT=0,this.box=this.boxT=this.dr=this.drT=0,this.ch=this.chT,this.furT=0,this.openT=0,this.build(),this.measure()}setGrow(t,e){for(let n of kn)this.gT[n]=this.gk*1.45*(1-Math.exp(-(t[n]||0)/260)),e&&(this.g[n]=this.gT[n]);e&&(this.build(),this.measure())}buildLimb(t){let e=this.g[t],n=1+.42*this.st[t],s=1-.34*this.st[t],r=No[t],a=this._c||=Array.from({length:ss+1},()=>new N),o=new N,l=new N,c=new N,h=this.lut;for(let d=0;d<=ss;d++){let u=d/ss;if(t==="arm"){let f=(.34+.95*e)*n*(1-.15*this.ch);if(a[d].set(.46+f*(u*.95-u*u*.28),.16-f*(.12*u+.34*u*u)*(1-.75*this.ch),.06+f*.42*u*u),this.dr){let p=this.dr;a[d].x+=p*(.12-.16*u*u)*(1+e*.3),a[d].y+=p*(.1-.16*u),a[d].z+=p*.3*u*u*(1+e)}}else if(t==="leg"){let f=(.7+.9*e-.3*this.ch)*n*(1+.4*this.dr)+.42*this.dr;a[d].set(.28+.1*u+.05*e,-.45-f*u,.02+.1*Math.sin(u*3.14)*e+this.dr*(.3*Math.sin(u*3.6)*(1-u*.55)+.05)),this.dr&&(a[d].x+=this.dr*.09)}else{let f=(.42+1.5*e)*n*(1+.28*this.dr);a[d].set(0,-.28+f*(-.12*Math.sin(u*3.14)+.62*u*u*u),-.36-f*(u-.24*u*u*u))}}for(let d=0;d<=ss;d++){let u=d/ss;o.subVectors(a[Math.min(ss,d+1)],a[Math.max(0,d-1)]).normalize(),l.copy(r.U).addScaledVector(o,-o.dot(r.U)).normalize(),c.crossVectors(o,l);let f;t==="arm"?f=Ps(.23+.07*e,.14+.05*e,u)+(.05+.09*e+.24*this.fist)*(1-.75*this.dr)*Math.exp(-(((u-.97)/.2)**2))+.05*e*Math.exp(-(((u-.3)/.16)**2))+this.dr*(.1*Math.exp(-(((u-.12)/.18)**2))+.045*Math.exp(-(((u-.6)/.16)**2))-.05*u):t==="leg"?f=Ps(.29+.1*e,.19+.05*e,Math.min(1,u*1.2))+.04*Math.exp(-(((u-1)/.15)**2))+this.dr*(.07*Math.exp(-(((u-.2)/.22)**2))-.08*Do(u,.35,.7)):f=Ps(.3+.07*e+.1*this.dr,.07+.03*e,u**.85),this.ch&&(f=Ps(f,t==="arm"?.2*(1-u*.55):t==="leg"?Ps(.16,.055,Math.min(1,u*2.2)):.2*(1-u*.8),this.ch)),f*=Ps(1,s,Math.min(1,u*2.5)),h.set([a[d].x,a[d].y,a[d].z,o.x,o.y,o.z,l.x,l.y,l.z,c.x,c.y,c.z,f],d*13)}}build(){let{pos:t,rest:e,off:n,reg:s,s:r,cs:a,sn:o,lut:l,g:c}=this,h=[null,"head","arm","leg","tail"],d=1+.05*(c.head+c.arm+c.leg+c.tail),u=c.head,f=this.dr,p=this.ch,_=.47+.2*u+.07*p,m=_*(1-.54*f),x=1+.3*this.st.head,S=1-.26*this.st.head,b=.42+.1*u+m*.86*x+f*(.5+.13*u)-p*.3,M=1.05*c.neck*(1+.5*this.st.neck)*(1+.15*f),R=(.05+.1*c.neck)*(1-.6*this.st.neck),w=.07+.1*u+f*.16+M*(.12+.2*f);b+=M,this.neckL=M,this.headC.set(0,b+f*.1,w),this.headR=_;let g=this.box,y=(C,A,I)=>1+g*(.9/Math.pow(Math.abs(C)**7+Math.abs(A)**7+Math.abs(I)**7,1/7)-1);for(let C=0;C<=4;C++){let A=h[C];C>1&&this.buildLimb(A);for(let I=0;I<this.count;I++){if(s[I]!==C)continue;let O=I*3,F=e[O]<0?-1:1,L=Math.abs(e[O]),D=e[O+1],H=e[O+2],k=g?y(L,D,H):1,Y=L*.55*d*k,X=D*.66*d*k-.02,K=H*(H>0?.56:.5)*d*k;if(D<0&&(Y*=1+.12*-D*(1-f*2.2),K*=1+.1*-D*(1-f*2)),p&&(Y*=1+.16*p,X*=1-.2*p,K*=1+(H>0?.12:.22)*p),f){let ht=Math.exp(-(((D-.38)/.42)**2));Y*=1+.34*f*ht,K*=1+.2*f*ht*(H>0?1:.5),X+=.1*f*Math.max(0,D)}if(C){let ht=r[I],pt,Ut,$,ft;if(C===1){let It=ht<rs?0:(ht-rs)/(1-rs),Bt=Hm*(1-It),xt=Math.atan2(o[I],a[I]),Yt=g?y(Math.sin(Bt)*Math.sin(xt),Math.cos(Bt),Math.sin(Bt)*Math.cos(xt)):1,Re=Math.sin(Bt)*m*Yt,Ft=Math.exp(-(((Bt-1.72)/.5)**2)-(xt/.72)**2);if(pt=Math.sin(xt)*Re*1.04*S,Ut=b+Math.cos(Bt)*m*.95*x*Yt-Ft*.03,$=w+Math.cos(xt)*Re*.98+Ft*(.1+.34*u)*(1-p),pt=Math.abs(pt),ft=Do(ht,0,rs*1.15),M>.01&&ht<rs*1.15){let oe=Math.min(1,M*1.6),de=Ps(ft,Do(ht,0,rs*.62),oe),it=Math.sin(Math.PI*ft);pt+=Math.abs(Math.sin(xt))*R*it,$+=Math.cos(xt)*R*it-it*M*.16,Y+=(pt-Y)*de,X+=(Ut-X)*ft,K+=($-K)*Ps(ft,de,.5),t[O]=Y*F+n[O],t[O+1]=X+n[O+1],t[O+2]=K+n[O+2];continue}}else{let Bt=Math.min(1,ht/.74)*ss,xt=Math.min(ss-1,Math.floor(Bt)),Yt=Bt-xt,Re=xt*13,Ft=mt=>l[Re+mt]+(l[Re+13+mt]-l[Re+mt])*Yt,oe=ht>.74?(ht-.74)/(1-.74)*1.5708:0,de=Ft(12)*(g?1+g*(.92/Math.pow(Math.abs(a[I])**7+Math.abs(o[I])**7,1/7)-1):1),it=de*Math.cos(oe),_t=de*Math.sin(oe)*(C===4?2.2:C===3?.55:1);pt=Ft(0)+Ft(3)*_t+(Ft(6)*a[I]+Ft(9)*o[I])*it,Ut=Ft(1)+Ft(4)*_t+(Ft(7)*a[I]+Ft(10)*o[I])*it,$=Ft(2)+Ft(5)*_t+(Ft(8)*a[I]+Ft(11)*o[I])*it,C===3&&a[I]>0&&($+=(1-p*.8)*Do(ht,.55,.78)*a[I]*Math.cos(oe)*(.12+.1*c.leg+.1*f)),ft=Do(ht,0,.3)}Y+=(pt-Y)*ft,X+=(Ut-X)*ft,K+=($-K)*ft}t[O]=Y*F+n[O],t[O+1]=X+n[O+1],t[O+2]=K+n[O+2]}}this.dirty=!0}normals(){let{pos:t,nor:e,idx:n}=this;e.fill(0);for(let s=0;s<n.length;s+=3){let r=n[s]*3,a=n[s+1]*3,o=n[s+2]*3,l=t[a]-t[r],c=t[a+1]-t[r+1],h=t[a+2]-t[r+2],d=t[o]-t[r],u=t[o+1]-t[r+1],f=t[o+2]-t[r+2],p=c*f-h*u,_=h*d-l*f,m=l*u-c*d;e[r]+=p,e[r+1]+=_,e[r+2]+=m,e[a]+=p,e[a+1]+=_,e[a+2]+=m,e[o]+=p,e[o+1]+=_,e[o+2]+=m}for(let s=0;s<e.length;s+=3){let r=Math.hypot(e[s],e[s+1],e[s+2])||1;e[s]/=r,e[s+1]/=r,e[s+2]/=r}}pick(t){let e=t.origin,n=t.direction,{pos:s,nor:r}=this,a=-1,o=1e9,l=-1,c=.3*.3;for(let h=0;h<this.count;h++){let d=h*3,u=s[d]-e.x,f=s[d+1]-e.y,p=s[d+2]-e.z;if(r[d]*n.x+r[d+1]*n.y+r[d+2]*n.z>.1)continue;let _=u*n.x+f*n.y+p*n.z,m=u*u+f*f+p*p-_*_;m<.0081?_<o&&(o=_,a=h):m<c&&(c=m,l=h)}return a>=0?a:l}partOf(t){if(this.reg[t]===1&&this.s[t]<rs*.9)return this.rest[t*3+2]<-.3?"back":"neck";if(!this.reg[t]&&this.rest[t*3+2]<-.35&&this.rest[t*3+1]>-.3)return"back";if(this.reg[t])return Bn[this.reg[t]-1];let e=Math.abs(this.rest[t*3]),n=this.rest[t*3+1],s=this.rest[t*3+2],r={head:n,arm:e,leg:-n,tail:-s};return Bn.reduce((a,o)=>r[o]>r[a]?o:a)}rub(t,e,n,s){let{pos:r,nor:a,off:o,list:l}=this,c=n*n,h=0;for(let d=0;d<this.count;d++){let u=d*3,f=r[u+1]-t.y,p=r[u+2]-t.z,_=f*f+p*p;if(_>c)continue;let m=Math.max(0,1-((r[u]-t.x)**2+_)/c),x=Math.max(0,1-((r[u]+t.x)**2+_)/c);if(!m&&!x)continue;l[h++]=d;let S=m*m,b=x*x,M=Math.max(1,S+b),R=s*(S+b);o[u]+=(S*e.x-b*e.x+a[u]*R)/M,o[u+1]+=((S+b)*e.y+a[u+1]*R)/M,o[u+2]+=((S+b)*e.z+a[u+2]*R)/M;let w=Math.hypot(o[u],o[u+1],o[u+2]),g=.2;if(w>g){let y=(g+(w-g)*.5)/w;o[u]*=y,o[u+1]*=y,o[u+2]*=y}}for(let d=0;d<h;d++){let u=l[d],f=u*3,p=this.nStart[u],_=this.nStart[u+1],m=0,x=0,S=0;for(let R=p;R<_;R++){let w=this.nList[R]*3;m+=o[w],x+=o[w+1],S+=o[w+2]}let b=.3,M=1/(_-p);o[f]+=(m*M-o[f])*b,o[f+1]+=(x*M-o[f+1])*b,o[f+2]+=(S*M-o[f+2])*b}this.need=!0}relax(t){for(let e=0;e<this.off.length;e++)this.off[e]*=1-t;this.need=!0}measure(){let{pos:t}=this,e=0,n=9,s=-9,r=9,a=-9;for(let o=0;o<t.length;o+=3)e=Math.max(e,Math.abs(t[o])),n=Math.min(n,t[o+1]),s=Math.max(s,t[o+1]),r=Math.min(r,t[o+2]),a=Math.max(a,t[o+2]);return this.info={H:s-n,W:e*2,D:a-r,bottom:n,top:s}}anchor(t,e,n){let s=t*3,r=this.limb,a=this.reg[t],o=this.s[t]**1.5,l=this.rest[s]>0?1:-1;if(e.fromArray(this.pos,s),n&&n.fromArray(this.nor,s),a===1)e.y-=.3*o*r.head,e.z+=.6*o*r.head;else if(a===2){let c=(l>0?r.armR:r.armL)*o;e.x-=l*.4*c,e.y+=.3*c,e.z+=.75*c}else if(a===3){let c=(l>0?r.legR:r.legL)*o;e.y+=.3*c,e.z+=.6*c}else a===4&&(e.x+=.8*o*r.tail,e.z+=.15*o*Math.abs(r.tail));return e}face(t,e){this.open+=(this.openT-this.open)*.18;let n=e&&t%3.7<.12?0:1,s=1+.25*this.g.head,r=this.dr<.5&&this.ch<.5;this.mouth.obj.visible=r;for(let a of this.eyes)a.obj.visible=r;for(let a of this.eyes)this.anchor(a.i,zn,dr),dr.lerp(ch,.4).normalize(),a.obj.position.copy(zn).addScaledVector(dr,-.045),a.obj.quaternion.setFromUnitVectors(ch,dr),a.obj.scale.setScalar(s),a.obj.userData.lid(this.open*n,a.s);this.anchor(this.mouth.i,zn,dr),dr.lerp(ch,.35).normalize(),this.mouth.obj.position.copy(zn),this.mouth.obj.quaternion.copy(d1.setFromUnitVectors(ch,dr)),this.mouth.obj.scale.set((.9+this.open*.2)*this.jaw*s,(.18+this.open*.22+this.mouthOpen*.55)*(.6+this.jaw*.4)*s,s)}update(t,e,n=.016){let s=1-Math.exp(-n*9),r=this.need;for(let l of kn){let c=this.stT[l]-this.st[l];Math.abs(c)>.002&&(this.st[l]+=c*s,r=!0);let h=this.gT[l]-this.g[l];Math.abs(h)>5e-4&&(this.g[l]+=h*s,r=!0)}Math.abs(this.fistT-this.fist)>.002&&(this.fist+=(this.fistT-this.fist)*s,r=!0),Math.abs(this.boxT-this.box)>.002&&(this.box+=(this.boxT-this.box)*s,r=!0),Math.abs(this.chT-this.ch)>.002&&(this.ch+=(this.chT-this.ch)*s,r=!0),Math.abs(this.drT-this.dr)>.002&&(this.dr+=(this.drT-this.dr)*s,r=!0);{let l=this.fur.material.userData.u.uLen;l.value+=(this.furT*.21-l.value)*s,this.fur.visible=l.value>.012}r&&(this.need=!1,this.build());let a=this.limb,o=this.mat.userData.u;o.uL1.value.set(a.head,a.armR,a.armL,a.tail),o.uL2.value.set(a.legR,a.legL),this.dirty&&(this.normals(),this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0,this.dirty=!1),this.face(t,e)}};var pr={cross:{name:"\u3070\u3064",move:"\u30AF\u30ED\u30B9 \u30B9\u30E9\u30C3\u30B7\u30E5",how:"\u3070\u3064\u3092 \u304B\u3051\uFF01",v:3.4,color:"#ff7a5a"},tri:{name:"\u3055\u3093\u304B\u304F",move:"\u30C8\u30E9\u30A4 \u30D6\u30EC\u30A4\u30AF",how:"\u3055\u3093\u304B\u304F\u3092 \u304B\u3051\uFF01",v:6.2,color:"#7dff8a"},sq:{name:"\u3057\u304B\u304F",move:"\u30AD\u30E5\u30FC\u30D6 \u30D7\u30EC\u30B9",how:"\u3057\u304B\u304F\u3092 \u304B\u3051\uFF01",v:8.5,color:"#6fd0ff"},star:{name:"\u307B\u3057",move:"\u30B9\u30BF\u30FC \u30E1\u30C6\u30AA",how:"\u3072\u3068\u3075\u3067\u3067 \u307B\u3057\uFF01",v:12.5,color:"#ffd23c"}},Mf=(i,t,e)=>Array.from({length:i+1},(n,s)=>{let r=e+s*t/i*Math.PI*2;return[Math.cos(r),Math.sin(r)]}),fh={cross:[[[-.75,-.75],[.75,.75]],[[.75,-.75],[-.75,.75]]],tri:[Mf(3,1,-Math.PI/2)],sq:[Mf(4,1,-Math.PI*.75)],star:[Mf(5,2,-Math.PI/2)]},Gm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wm=180/Math.PI;function Vm(i,t){let e=0;for(let o=1;o<i.length;o++)e+=Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]);let n=e/(t-1),s=[i[0]],r=0,a=i[0];for(let o=1;o<i.length;){let l=i[o],c=Math.hypot(l[0]-a[0],l[1]-a[1]);if(r+c>=n&&c>0){let h=(n-r)/c;a=[a[0]+(l[0]-a[0])*h,a[1]+(l[1]-a[1])*h],s.push(a),r=0}else r+=c,a=l,o++}for(;s.length<t;)s.push(i[i.length-1]);return s.slice(0,t)}function m1(i,t){if(i.length<8)return null;let e=1e9,n=-1e9,s=1e9,r=-1e9;for(let[g,y]of i)e=Math.min(e,g),n=Math.max(n,g),s=Math.min(s,y),r=Math.max(r,y);let a=n-e,o=r-s,l=Math.hypot(a,o);if(l<t*.16||Math.min(a,o)/Math.max(a,o)<.28)return null;let c=Vm(i,96),h=c[0],d=95,u=1e9;for(let g=78;g<96;g++){let y=Math.hypot(c[g][0]-h[0],c[g][1]-h[1]);y<u-l*.01&&(u=y,d=g)}if(u>l*.3)return null;c=Vm([...c.slice(0,d+1),h],97).slice(0,96);let f=96,p=5,_=[];for(let g=0;g<f;g++){let y=c[(g-p+f)%f],C=c[g],A=c[(g+p)%f];_.push(Gm(Math.atan2(A[1]-C[1],A[0]-C[0])-Math.atan2(C[1]-y[1],C[0]-y[0]))*Wm)}let m=0;for(let g of _)m+=g/p;let x=Math.sign(m),S=Math.abs(m),b=[];for(let g=0;g<f;g++){let y=_[g]*x;if(y<46)continue;let C=!0;for(let A=1;A<=6;A++)if(_[(g+A)%f]*x>y||_[(g-A+f)%f]*x>=y){C=!1;break}C&&b.push(y)}let M=b.length,R=Math.min(...b),w=b.reduce((g,y)=>g+y,0);if(M===5&&S>560&&S<880&&R>85)return"star";if(S<250||S>470)return null;{let g=0,y=0;for(let C=0;C<f;C++){let A=c[C],I=c[(C+1)%f];g+=(A[0]*I[1]-I[0]*A[1])/2,y+=Math.hypot(I[0]-A[0],I[1]-A[1])}if(12.57*Math.abs(g)/(y*y)<.3)return null}return M===3&&w>245&&R>60?"tri":M===4&&w>235?"sq":null}var uh=class{constructor(){this.pts=[],this.last=null,this.live=!1}start(t,e){this.pts=[[t,e]],this.live=!0,this.t=0,this.rub=!1,this.cor=0,this.ci=0,this.len=0}add(t,e,n){if(!this.live)return;let s=this.pts,r=s[s.length-1],a=Math.hypot(t-r[0],e-r[1]);if(a<Math.max(5,n*.012))return;s.push([t,e]),this.len+=a;let o=s.length-1,l=4;if(o-this.ci>=5&&o>=l*2){let c=s[o-2*l],h=s[o-l],d=Math.abs(Gm(Math.atan2(e-h[1],t-h[0])-Math.atan2(h[1]-c[1],h[0]-c[0])))*Wm;d>50&&(this.ci=o,this.cor++,d>163&&(this.rub=!0))}s.length>900&&(this.rub=!0)}get drawing(){return this.live&&!this.rub&&this.cor>0&&this.t<4}end(t,e){if(!this.live)return null;this.live=!1;let n=this.pts,s=n[0],r=n[n.length-1],a=Math.hypot(r[0]-s[0],r[1]-s[1]);if(a>e*.14&&a/this.len>.88){let o=this.last;return this.last={a:s,b:r,l:a,t},o&&t-o.t<1.5&&g1(o,this.last)?(this.last=null,"cross"):null}return this.last=null,m1(n,e)}cancel(){this.live=!1,this.pts=[],this.last=null}};function g1(i,t){let e=i.b[0]-i.a[0],n=i.b[1]-i.a[1],s=t.b[0]-t.a[0],r=t.b[1]-t.a[1],a=e*r-n*s;if(Math.abs(a)/(i.l*t.l)<.5)return!1;let o=t.a[0]-i.a[0],l=t.a[1]-i.a[1],c=(o*r-l*s)/a,h=(o*n-l*e)/a;return c>0&&c<1&&h>0&&h<1||c>-.12&&c<1.12&&h>-.12&&h<1.12}var Xm=new N(-.62,.3,-.72).normalize();function x1(){return new ne(new hn(50,48,32),new Ke({side:yn,depthWrite:!1,toneMapped:!1,uniforms:{uN:{value:th()},s:{value:Xm}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D uN; uniform vec3 s;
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
        gl_FragColor=vec4(c,1.); }`}))}function dh(i,t,e,n,s,r,a,o=5){let l=new Qi(1,o);l.deleteAttribute("uv");let c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=c.getY(h),f=c.getZ(h),_=.55+(la(d*1.6+i,u*1.6+i,f*1.6+7)*.8+la(d*4+i,u*7+3,f*4+i)*.28);c.setXYZ(h,d*_*t+s,u*_*e+r,f*_*n+a)}return l.computeVertexNormals(),l}function qm(i,t){let e=x1(),n=new Zs;n.add(e);let s=new hr(1024,{type:en,generateMipmaps:!0,minFilter:bi});new Ss(.1,100,s).update(i,n),t.background=s.texture;let r=(y,C,A,I,O,F,L)=>{let D=new ne(new _s(A,I),new an({color:new Et(y).multiplyScalar(C),side:on,toneMapped:!1}));D.position.set(O,F,L),D.lookAt(0,0,0),n.add(D)};r("#ffe2c4",5,12,7,8,11,14),r("#a9c8ff",3,6,16,-18,7,8),r("#ffb27a",4,5,14,19,6,-4);let a=new ea(i);t.environment=a.fromScene(n,.01).texture,t.environmentIntensity=.75,t.fog=new Ha("#b58078",14,70);let o=new Jr("#ffd9b0",3.1);o.position.set(4,9,7),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=4,o.shadow.bias=-8e-4,o.shadow.normalBias=.03,Object.assign(o.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:26});let l=new Jr("#ff8a45",3.4);l.position.copy(Xm).multiplyScalar(12),t.add(o,l);let c=new Yr(.01,46,96,40);c.rotateX(-Math.PI/2),c.deleteAttribute("uv");let h=c.attributes.position;for(let y=0;y<h.count;y++){let C=h.getX(y),A=h.getZ(y),I=Math.hypot(C,A);h.setY(y,I>5.5?(la(C*.35+50,2,A*.35+50)*1.1-.35)*Math.min(1,(I-5.5)/5)-.06:-.06)}c.computeVertexNormals(),c.setAttribute("rest",c.attributes.position);let d=new ne(c,mn({a:"#54402f",b:"#98795a",bump:.9,r0:.8,r1:1,crackDark:.35,scale:.16}));d.receiveShadow=!0,t.add(d);let u=[],f=(y,C,A,I)=>{for(let O=0;O<A;O++){let F=(O+I)/A*6.283,L=(O+1+I)/A*6.283,D=.022,H=new Xr,k=D/Math.max(y,.3),Y=D/C;H.absarc(0,0,C-D,F+Y,L-Y,!1),y>0?H.absarc(0,0,y+D,L-k,F+k,!0):H.lineTo(0,0);let X=new so(H,{depth:.16,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:7});X.rotateX(-Math.PI/2),X.translate(0,-.185+(O*37+A*11)%7*.005,0),X.deleteAttribute("uv"),u.push(X)}};f(0,1.25,6,0),f(1.25,2.6,12,.3),f(2.6,4,18,.1),f(4,5.5,24,.4);let p=nh(u);p.setAttribute("rest",p.attributes.position);let _=new ne(p,mn({a:"#6e5f54",b:"#b3a08c",bump:.8,r0:.55,r1:.92,crackDark:.3,scale:.3}));_.receiveShadow=!0,t.add(_);let m=[];for(let y=0;y<15;y++){let C=y/15*6.283+.25,A=8.6+y*53%7*.5,I=1.4+y*29%11*.36;Math.cos(C)>.5||Math.cos(C)<-.9||m.push(dh(y*3.1,1+y%3*.3,I*1.5,1.1,Math.sin(C)*A,I*.35,Math.cos(C)*A,9))}for(let y=0;y<26;y++){let C=y*2.4,A=6.1+y*17%9*.45,I=.14+y*13%7*.05;m.push(dh(y*1.7,I,I*.8,I,Math.sin(C)*A,.05,Math.cos(C)*A,3))}let x=nh(m);x.setAttribute("rest",x.attributes.position);let S=new ne(x,mn({a:"#4f3a33",b:"#9a7663",bump:1.1,r0:.75,r1:1,crackDark:.5,scale:.17}));S.castShadow=S.receiveShadow=!0,t.add(S);let b=[];for(let y=0;y<22;y++){let C=y/22*6.283,A=33+y*7%5*2.4;b.push(dh(y*5.3,6.5,6+y*31%7*1.1,5,Math.sin(C)*A,0,Math.cos(C)*A,10))}let M=nh(b);M.setAttribute("rest",M.attributes.position),t.add(new ne(M,mn({a:"#55383a",b:"#8d6560",bump:1,scale:.05})));let R=[[0,.95],[.98,.95],[1.05,.9],[1.05,.78],[.9,.7],[.82,.3],[.95,.14],[1.15,.08],[1.18,-.1]].map(y=>new rt(...y)),w=new nr(R.reverse(),64).toNonIndexed();w.deleteAttribute("uv"),w.computeVertexNormals(),w.setAttribute("rest",w.attributes.position);let g=new ne(w,mn({a:"#564a42",b:"#a8988a",bump:.9,r0:.5,r1:.9,crackDark:.5,scale:.4}));return g.castShadow=g.receiveShadow=!0,t.add(g),{key:o,rim:l,pedestal:g}}var ph=class{constructor(t){let e=this.n=900;this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*3),this.s=new Float32Array(e),this.a=new Float32Array(e),this.life=new Float32Array(e),this.max=new Float32Array(e).fill(1),this.g=new Float32Array(e),this.sz=new Float32Array(e),this.i=0;let n=new Ne;for(let[a,o,l]of[["position",this.p,3],["color",this.c,3],["size",this.s,1],["alpha",this.a,1]])n.setAttribute(a,new Xe(o,l).setUsage(To));this.mat=new Ke({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{h:{value:800}},vertexShader:"attribute float size,alpha; attribute vec3 color; varying vec4 c; uniform float h; void main(){ c=vec4(color,alpha); vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=pow(max(0.,1.-d),1.8); gl_FragColor=vec4(c.rgb*2.2*k*c.a+vec3(k*k*k*c.a),1.); }"}),this.pts=new Ga(n,this.mat),this.pts.frustumCulled=!1,t.add(this.pts);let s=dh(4,.16,.16,.16,0,0,0,2);s.setAttribute("rest",s.attributes.position),this.dm=mn({a:"#777",b:"#fff",bump:.8,scale:2}),this.dn=70,this.deb=new js(s,this.dm,this.dn),this.deb.castShadow=!0,this.deb.frustumCulled=!1,t.add(this.deb),this.d=Array.from({length:this.dn},()=>({p:new N(0,-9,0),v:new N,r:new qn,w:0,s:0})),this.rings=Array.from({length:5},()=>{let a=new ne(new Yr(.82,1,64),new an({transparent:!0,blending:Mi,depthWrite:!1,side:on,opacity:0}));return a.userData={t:9,d:1,s:1},a.visible=!1,t.add(a),a}),this.o=new In;let r=new Ke({transparent:!0,depthWrite:!1,depthTest:!1,blending:Mi,side:on,uniforms:{c:{value:new Et},k:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k; void main(){ float x=u.x*2.-1., y=(u.y*2.-1.); float w=(1.-x*x); float d=1.-smoothstep(0.,w,abs(y+.35*w-.2)); float a=d*smoothstep(0.,.25,k*1.9-u.x)*(1.-smoothstep(.35,1.,k)); gl_FragColor=vec4((c*2.2+vec3(d*d))*a,1.); }"});this.slashes=Array.from({length:6},()=>{let a=new ne(new _s(1,.26),r.clone());return a.visible=!1,a.renderOrder=5,a.userData={t:0},t.add(a),a}),this.si=0}spark(t,e,n=8,s=3,r=.12,a=.6,o=6,l=.5){let c=new Et(e);for(let h=0;h<n;h++){let d=this.i=(this.i+1)%this.n,u=d*3,f=Math.random()*6.283,p=Math.random()*2-1,_=Math.sqrt(1-p*p),m=s*(.3+Math.random());this.p[u]=t.x,this.p[u+1]=t.y,this.p[u+2]=t.z,this.v[u]=_*Math.cos(f)*m,this.v[u+1]=(p+l)*m,this.v[u+2]=_*Math.sin(f)*m,this.c[u]=c.r,this.c[u+1]=c.g,this.c[u+2]=c.b,this.sz[d]=r*(.5+Math.random()),this.max[d]=this.life[d]=a*(.5+Math.random()),this.g[d]=o}}gather(t,e,n=2,s=1.8){let r=new Et(e);for(let a=0;a<n;a++){let o=this.i=(this.i+1)%this.n,l=o*3,c=new N().randomDirection(),h=.4;this.p[l]=t.x+c.x*s,this.p[l+1]=Math.max(.05,t.y+c.y*s),this.p[l+2]=t.z+c.z*s;for(let d=0;d<3;d++)this.v[l+d]=(t.getComponent(d)-this.p[l+d])/h;this.c[l]=r.r,this.c[l+1]=r.g,this.c[l+2]=r.b,this.sz[o]=.14,this.max[o]=this.life[o]=h,this.g[o]=0}}ring(t,e,n=3,s=.45,r=!1,a){let o=this.rings.find(l=>!l.visible)||this.rings[0];o.visible=!0,o.position.copy(t),o.material.color.set(e).multiplyScalar(2),o.userData={t:0,d:s,s:n},r?o.rotation.set(-Math.PI/2,0,0):a&&o.quaternion.copy(a.quaternion)}slash(t,e,n,s,r){let a=this.slashes[this.si=(this.si+1)%6];a.visible=!0,a.position.copy(t),a.quaternion.copy(r.quaternion),a.rotateZ(-n),a.scale.set(s,s,1),a.material.uniforms.c.value.set(e),a.userData.t=0}burst(t,e,n=40){this.dm.userData.u.uB.value.set(e),this.dm.userData.u.uA.value.set(e).multiplyScalar(.35);for(let s=0;s<this.dn;s++){let r=this.d[s];if(s>=n){r.s=0;continue}r.p.copy(t).add(new N().randomDirection().multiplyScalar(.6)),r.v.randomDirection().multiplyScalar(3+Math.random()*5),r.v.y=Math.abs(r.v.y)+2,r.w=4+Math.random()*10,r.s=.5+Math.random()*1.7}}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.a[e]=0,this.s[e]=0;continue}this.life[e]-=t;let n=e*3,s=Math.max(0,this.life[e]/this.max[e]);this.v[n+1]-=this.g[e]*t,this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t,this.p[n+1]<.03&&this.g[e]>0&&(this.p[n+1]=.03,this.v[n+1]*=-.45),this.a[e]=s,this.s[e]=this.sz[e]*(.4+s*.6)}for(let e of Object.values(this.pts.geometry.attributes))e.needsUpdate=!0;this.d.forEach((e,n)=>{e.s>0&&(e.v.y-=14*t,e.p.addScaledVector(e.v,t),e.p.y<.08&&(e.p.y=.08,e.v.y*=-.35,e.v.x*=.7,e.v.z*=.7,e.w*=.6,e.s-=t*1.2),e.r.x+=e.w*t,e.r.y+=e.w*t*.7),this.o.position.copy(e.p),this.o.rotation.copy(e.r),this.o.scale.setScalar(Math.max(1e-4,e.s)),this.o.updateMatrix(),this.deb.setMatrixAt(n,this.o.matrix)}),this.deb.instanceMatrix.needsUpdate=!0;for(let e of this.slashes)e.visible&&(e.userData.t+=t/.24,e.material.uniforms.k.value=e.userData.t,e.userData.t>=1&&(e.visible=!1));for(let e of this.rings)if(e.visible){let n=e.userData;n.t+=t;let s=n.t/n.d;if(s>=1){e.visible=!1;continue}e.scale.setScalar(.2+n.s*(1-(1-s)**3)),e.material.opacity=(1-s)*.9}}};var gn={tap:{name:"\u304B\u305F\u304F",move:"\u308C\u3093\u3060\u30D1\u30F3\u30C1",how:"\u308C\u3093\u3060\u3067 \u30BF\u30C3\u30D7\uFF01",color:"#ffb070"},zig:{name:"\u3051\u3092\u306F\u3084\u3059",move:"\u3044\u306A\u305A\u307E",how:"\u30AE\u30B6\u30AE\u30B6\u306B \u3046\u3054\u304B\u305B\uFF01",color:"#ffe95a"},circ:{name:"\u307F\u304C\u304F",move:"\u305F\u3064\u307E\u304D",how:"\u307E\u308B\u304F \u3050\u308B\u3050\u308B\uFF01",color:"#7df0c8"},hold:{name:"\u305F\u3081\u308B",move:"\u306F\u3069\u3046\u307B\u3046",how:"\u304A\u3057\u3063\u3071\u306A\u3057 \u2192 \u306F\u306A\u305B\uFF01",color:"#b58cff"}},mh=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},gh=class{constructor(t){this.emit=t,this.loose=!1,this.reset(0,0)}reset(t,e){this.p=[t,e],this.c=[t,e],this.path=0,this.chords=[],this.h=null,this.newLoop(),this.hx=t,this.hy=e,this.hold=0,this.moved=!1}newLoop(){this.turn=0,this.area=0,this.peri=0}move(t,e,n){Math.hypot(t-this.hx,e-this.hy)>12&&(this.hx=t,this.hy=e,this.hold=0,this.moved=!0);let s=Math.max(7,n*.022),r=t-this.p[0],a=e-this.p[1],o=Math.hypot(r,a);if(o<s)return;let l=Math.atan2(a,r),c=this.p[0]-this.c[0],h=this.p[1]-this.c[1],d=Math.hypot(c,h);if(this.h!==null){let p=Math.atan2(Math.sin(l-this.h),Math.cos(l-this.h));Math.abs(p)>1.9||this.turn*p<0&&Math.abs(p)>.5?this.newLoop():this.turn+=p}this.h=l,this.peri+=o,this.area+=(this.p[0]*e-t*this.p[1])/2,this.peri===o&&(this.lx=this.p[0],this.ly=this.p[1]);let u=this.loose?1:2;if(Math.abs(this.turn)>5.6+(u-1)*6){let p=Math.abs(this.area+(t*this.ly-this.lx*e)/2),_=12.57*p*u/(this.peri*this.peri)>.5&&this.peri>n*.3;if(this.newLoop(),_){this.chords=[],this.c=[t,e],this.path=0,this.emit("circ"),this.p=[t,e];return}}if(d>s*1.5&&(c*r+h*a)/(d*o)<(this.loose?.45:.2)||d>n*.45){let p=d/Math.max(1,this.path)>(this.loose?.93:.86),_=Math.atan2(h,c);if(p&&d>n*.06){let m=this.chords,x=m.length,S=x?Math.sign(Math.sin(_-m[x-1].a)):0;m.push({a:_,side:S,l:d,x:(this.p[0]+this.c[0])/2,y:(this.p[1]+this.c[1])/2}),m.length>4&&m.shift();let b=m.length,M=m[b-1],R=m[b-2],w=m[b-3];b>=4&&mh(M.a,R.a)>.5&&mh(R.a,w.a)>.5&&M.side!==R.side&&mh(M.a,w.a)<.6?(this.chords=m.slice(this.loose?-2:-1),this.emit("zig")):this.loose&&b>=4&&this.drift(m)>.36?(this.chords=m.slice(-3),this.emit("zig")):(!R||mh(M.a,R.a)<=.5)&&this.emit("line",_)}this.c=[this.p[0],this.p[1]],this.path=0}this.path+=o,this.p=[t,e]}drift(t){let e=t[0],n=t[t.length-1],s=n.x-e.x,r=n.y-e.y,a=t.reduce((o,l)=>o+l.l,0)/t.length;return Math.abs(-Math.sin(e.a)*s+Math.cos(e.a)*r)/a}tick(t){this.hold+=t}};var we,Is,xh,_h,Uo,ua=0,fa=0,mr="calm",Ym=!1,bf=[0,2,4,7,9],je=i=>440*2**(i/12);function vh(){if(we){we.state!=="running"&&we.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;we=new i,we.resume();let t=we.createDynamicsCompressor();t.connect(we.destination),Is=we.createGain(),Is.gain.value=Ym?0:.7,Is.connect(t),xh=we.createBuffer(1,we.sampleRate,we.sampleRate);let e=xh.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let n=we.createBufferSource();n.buffer=xh,n.loop=!0,Uo=we.createBiquadFilter(),Uo.type="bandpass",Uo.Q.value=1.3,_h=we.createGain(),_h.gain.value=0,n.connect(Uo).connect(_h).connect(Is),n.start(),fa=we.currentTime+.1}function Zm(i){Ym=i,Is&&Is.gain.setTargetAtTime(i?0:.7,we.currentTime,.03)}function $m(i){we&&(i?we.suspend():we.resume())}function da(i){mr=i}function as(i,t=0){if(!we)return;let e=we.currentTime;_h.gain.setTargetAtTime(Math.min(.42,i*.3),e,.025),Uo.frequency.setTargetAtTime(500+t*500+Math.min(2600,i*1700),e,.04)}function Me(i,{t=0,d:e=.2,g:n=.2,type:s="sine",to:r,a=.004}={}){if(!we)return;let o=we.currentTime+t,l=we.createOscillator(),c=we.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+a),c.gain.exponentialRampToValueAtTime(8e-4,o+e),l.connect(c).connect(Is),l.start(o),l.stop(o+e+.02)}function Sn({t:i=0,d:t=.15,g:e=.3,f:n=1e3,to:s,type:r="lowpass",q:a=.7}={}){if(!we)return;let o=we.currentTime+i,l=we.createBufferSource(),c=we.createBiquadFilter(),h=we.createGain();l.buffer=xh,l.loop=!0,c.type=r,c.Q.value=a,c.frequency.setValueAtTime(n,o),s&&c.frequency.exponentialRampToValueAtTime(s,o+t),h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(8e-4,o+t),l.connect(c).connect(h).connect(Is),l.start(o,Math.random()*.5),l.stop(o+t+.02)}var Nt={tick(i){let t=bf[i%5]+12*(Math.floor(i/5)%3)-5;Me(je(t+12),{d:.16,g:.11,type:"triangle"}),Me(je(t+24),{d:.08,g:.04})},level(i){[0,4,7,12,16].forEach((t,e)=>Me(je(t+i*2-2),{t:e*.05,d:.35,g:.16,type:"triangle"})),Sn({d:.5,g:.12,f:3e3,to:9e3,type:"highpass"}),Me(90,{d:.35,g:.5,to:40})},rare(){[0,7,12,16,19,24,28].forEach((i,t)=>{Me(je(i),{t:t*.07,d:.7,g:.16,type:"triangle"}),Me(je(i+12),{t:t*.07+.02,d:.5,g:.06,type:"sawtooth"})}),Me(60,{d:.9,g:.6,to:30})},charge(i){Me(je(-5+i*5),{d:.25,g:.2,type:"square"}),Me(je(7+i*5),{t:.05,d:.3,g:.13,type:"triangle"})},swing(){Sn({d:.22,g:.3,f:500,to:3500,type:"bandpass",q:1.5})},hit(i=1){Sn({d:.13+i*.06,g:.5,f:2500+i*600,to:200}),Me(170,{d:.18+i*.07,g:.65,to:38}),Me(320,{d:.06,g:.2,type:"square",to:90})},flurry(i){Sn({d:.07,g:.3,f:3e3,to:400}),Me(150+i%8*28,{d:.09,g:.35,to:60})},counter(){[1200,1830,2710].forEach(i=>Me(i,{d:.9,g:.09})),this.hit(3)},hurt(){Me(220,{d:.35,g:.35,type:"sawtooth",to:60}),Sn({d:.25,g:.45,f:900,to:100})},dodge(){Sn({d:.2,g:.35,f:900,to:5200,type:"bandpass",q:1.2}),Me(500,{d:.14,g:.08,to:1100})},clang(){[1900,2850].forEach(i=>Me(i,{d:.12,g:.06,type:"square"})),Sn({d:.04,g:.15,f:5e3,type:"highpass"})},brk(){Sn({d:.35,g:.5,f:6e3,to:400}),[0,7,12].forEach((i,t)=>Me(je(i+7),{t:t*.04,d:.3,g:.13,type:"triangle"}))},piyo(){[0,.16,.42].forEach(i=>{Me(2100,{t:i,d:.09,g:.2,to:3300}),Me(3100,{t:i+.07,d:.08,g:.16,to:2300})})},orb(i){Me(je(bf[i%5]+12*Math.floor(i/5)),{d:.18,g:.14,type:"triangle"})},strike(i,t,e){let n={arm:190,leg:150,tail:120,head:95}[i];Sn({d:e?.2:.09,g:e?.55:.36,f:e?3800:2600,to:220}),Me(n+t%6*9,{d:e?.26:.12,g:e?.65:.42,to:40})},tele(i){i==="U"?(Me(95,{d:.5,g:.35,type:"sawtooth",to:55,a:.05}),Sn({d:.45,g:.25,f:250,q:2})):(Me(je(7),{d:.12,g:.16,type:"square"}),Me(je(7),{t:.14,d:.12,g:.16,type:"square"}))},warn(){Me(je(3),{d:.12,g:.16,type:"square"}),Me(je(3),{t:.16,d:.12,g:.16,type:"square"})},now(){Me(je(19),{d:.14,g:.2,type:"triangle"})},roar(i){Me(i?75:130,{d:i?1.1:.6,g:.4,type:"sawtooth",to:i?42:70,a:.06}),Sn({d:i?1.1:.6,g:.35,f:400,to:150,q:3})},boom(){Sn({d:1.1,g:.8,f:1800,to:50}),Me(110,{d:1,g:.8,to:24})},win(){[0,0,0,5,9,12].forEach((i,t)=>{let e=[0,.12,.24,.36,.5,.64][t];Me(je(i),{t:e,d:t===5?.9:.16,g:.17,type:"square"}),Me(je(i-5),{t:e,d:t===5?.9:.16,g:.1,type:"triangle"})})},lose(){[0,-2,-4,-7].forEach((i,t)=>Me(je(i-5),{t:t*.2,d:.4,g:.18,type:"triangle"}))},tap(){Me(je(7),{d:.09,g:.18,type:"triangle",to:je(14)})},stamp(){Me(140,{d:.14,g:.55,to:50}),Sn({d:.07,g:.35,f:2200})}},_1={calm:[0,,,,0,,,,-5,,,,-3,,,,],battle:[0,,0,,3,,0,,5,,3,,-2,,-2,0],boss:[0,0,,0,1,,0,,0,0,,0,-4,,-2,,]};function Jm(){if(!we||we.state!=="running")return;let i=mr==="calm"?100:mr==="boss"?148:136,t=60/i/4;for(fa<we.currentTime-.3&&(fa=we.currentTime);fa<we.currentTime+.12;){let e=ua%16,n=Math.max(0,fa-we.currentTime),s=_1[mr][e];s!==void 0&&Me(je(s-36),{t:n,d:t*1.8,g:mr==="calm"?.13:.2,type:mr==="calm"?"triangle":"sawtooth"}),mr==="calm"?([0,3,6,10,13].includes(e)&&Me(je(bf[(ua*7+(ua>>4))%5]-12+e%2*12),{t:n,d:.3,g:.05}),e%8===4&&Sn({t:n,d:.05,g:.05,f:5e3,type:"highpass"})):([0,6,8,11].includes(e)&&(Me(105,{t:n,d:.2,g:.45,to:42}),Sn({t:n,d:.04,g:.12,f:900})),(e===4||e===12)&&Sn({t:n,d:.13,g:.16,f:1800,type:"bandpass"}),e%2===0&&Sn({t:n,d:.03,g:.05,f:7e3,type:"highpass"}),ua%64>=32&&e%4===2&&Me(je([0,3,7,10][(ua>>2)%4]-0),{t:n,d:.15,g:.045,type:"square"})),fa+=t,ua++}}var ut=i=>document.getElementById(i),Ot=(i,t,e)=>new N(i,t,e),{clamp:Vn,lerp:Ie}=ii,Vf=new URLSearchParams(location.search).has("dev"),Km=["\u30C8\u30B2\u30C9\u30F3","\u30C4\u30F3\u30AC\u30FC","\u30CF\u30EA\u30B4\u30F3","\u30AC\u30B7\u30AC\u30B7","\u30CE\u30D3\u30ED\u30F3","\u30CB\u30E7\u30ED\u30AC","\u30BF\u30EF\u30B4\u30F3","\u30C9\u30C3\u30B7\u30F3","\u30BA\u30E2\u30E2","\u30C7\u30AB\u30DC\u30F3","\u30DE\u30EB\u30DD\u30F3","\u30DD\u30E8\u30BF","\u30B4\u30EF\u30C3\u30C1","\u30D3\u30EA\u30AC\u30F3","\u30E2\u30AF\u30BE\u30FC"],r0="surisuri-monster",fe={best:0,zukan:[],mats:["clay"],sp:[]};try{fe={...fe,...JSON.parse(localStorage.getItem(r0)||"{}")}}catch{}var Ci=()=>{try{localStorage.setItem(r0,JSON.stringify(fe))}catch{}},xr=ut("c"),wn=new Xc({canvas:xr,antialias:!0,powerPreference:"high-performance"});wn.toneMapping=ar;wn.toneMappingExposure=.92;wn.shadowMap.enabled=!0;wn.shadowMap.type=sr;var ln=new Zs,$t=new Nn(42,1,.1,120),ma=new Jc(wn,new tn(4,4,{type:en,samples:4})),y1=new ra(new rt(4,4),.18,.5,1.6);ma.addPass(new Kc(ln,$t));ma.addPass(y1);ma.addPass(new jc);var Eh=2;function Gf(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,[1.25,1.5,2][Eh]);wn.setPixelRatio(e),wn.setSize(i,t,!1),ma.setPixelRatio(e),ma.setSize(i,t),$t.aspect=i/t,$t.updateProjectionMatrix(),Rt&&(Rt.mat.uniforms.h.value=t*e*1.3)}var Nh=qm(wn,ln),Rt=new ph(ln),at=new hh,ga=new oh(at),$n=at.group;ln.add($n);addEventListener("resize",Gf);Gf();var Te=0,Nf=1,bh=0,Th=0,De=0,os=0,Uf=new Set,Os={out:i=>1-(1-i)**3,in:i=>i*i*i,io:i=>i*i*(3-2*i),back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2,lin:i=>i},Ai=(i,t,e=Os.io)=>new Promise(n=>{let s={t:0,d:i,f:r=>t(e(r)),r:n};Uf.add(s)}),gr=i=>Ai(i,()=>{}),Oo=i=>{Th=Math.max(Th,i)},cs=(i,t)=>{Nf=i,bh=t},En=i=>{try{navigator.vibrate?.(i)}catch{}};function Gn(i=.7,t="#fff"){let e=ut("flash");e.style.transition="none",e.style.background=t,e.style.opacity=i,e.offsetWidth,e.style.transition="opacity .35s",e.style.opacity=0}function Wn(i,t="#ffd23c",e=1.2,n=""){let s=document.createElement("span");if(s.textContent=i,s.style.color=t,ut("call").style.fontSize=`min(${Math.min(14.5,84/[...i].length)}vw, 19vh, 104px)`,s.style.setProperty("--d",e+"s"),n){let r=document.createElement("small");r.textContent=n,s.append(r)}ut("call").replaceChildren(s),s.onanimationend=()=>s.remove()}var Sf=Ot(0,0,0);function Us(i){return Sf.copy(i).project($t),[(Sf.x*.5+.5)*innerWidth,(-Sf.y*.5+.5)*innerHeight]}function ze(i,t,e=""){let[n,s]=Us(i),r=document.createElement("div");r.className="n "+e,r.textContent=t,r.style.left=Vn(e==="tip"?innerWidth/2:n+(Math.random()-.5)*70,60,innerWidth-60)+"px",r.style.top=Vn(s+(Math.random()-.5)*60,110,innerHeight-90)+"px",ut("nums").append(r),r.onanimationend=()=>r.remove(),ut("nums").childElementCount>26&&ut("nums").firstChild.remove()}var We=(i,t=!0)=>ut(i).classList.toggle("hide",!t);function di(i,t="52%"){i&&(ut("hintT").textContent=i,ut("hint").style.top=t,ut("hint").style.left=ge==="sculpt"&&$t.aspect>1?"35%":"50%"),We("hint",!!i),ut("near").style.opacity=i?0:1}var ge="title",V={stage:0,lv:0,power:0,mat:0,name:"",shot:"",exp:0,sp:"egg",parts:{head:0,arm:0,leg:0,tail:0},sh:{},tech:{}},Q={pos:Ot(0,2,0),yaw:0,yawT:0,sq:0,sqV:0,scale:1,tilt:0,roll:0,jig:Ot(0,0,0)},Gt=null,nt={home:Ot(.55,0,-2.5),pos:Ot(0,0,0),sq:0,sqV:0,lean:0,arms:0,yaw:0,hit:0,red:0,kx:0,crouch:0,roll:0,turn:0,armS:0,scale:1},dn={az:0,el:.12,dist:7,look:Ot(0,1.7,0)},Ls={az:0,el:.12,dist:7,look:Ot(0,1.7,0),k:3};function Wi(i,t,e,n,s,r,a=3,o){Object.assign(Ls,{az:i,el:t,dist:e,k:a}),Ls.look.set(n,s,r),o&&(Object.assign(dn,{az:i,el:t,dist:e}),dn.look.copy(Ls.look))}var Bo=(i,t)=>Math.max(i,t/Math.min($t.aspect,1.5));function Wf(i,t=!0){Gt&&ln.remove(Gt.group),Gt=Fm(i%Lo.length),ln.add(Gt.group),Gt.group.visible=!0,Gt.inner.visible=!0,nt.pos.set(t?.9:nt.home.x,0,t?-4.6:nt.home.z),nt.scale=1,nt.lean=nt.arms=nt.hit=nt.red=nt.kx=nt.crouch=nt.roll=nt.turn=nt.armS=0;let e=Math.floor(i/Lo.length),n=[["\u307F\u305A","zig","#5fa8ff"],["\u3044\u308F","hold","#b3a899"],["\u3069\u304F","circ","#c07bff"],["\u3084\u307F","hold","#77708c"],["\u307B\u306E\u304A","circ","#ff7a55"]],s=n.findIndex(a=>a[0]===Gt.def.el),r=n[(s+e)%5];return Gt.el=r[0],Gt.elT=r[1],Gt.mat.color.set(e%5?r[2]:"#fff"),Gt.label=(e%5?r[0]+"\u306E ":"")+Gt.def.name+(e>=5?" "+"\u2161\u2162\u2163\u2164"[Math.min(3,Math.floor(e/5)-1)]:""),Gt.group.children[0].scale.setScalar(Gt.def.size*(1+Math.min(e,20)*.012)),Gt}function a0(){Kt.on=!1,Hn.visible=!1,$n.visible=!0,ge="title",da("calm"),at.reset(),fe.run?R0():(M1(),V.mat=3),at.openT=1,ut("play").textContent=fe.run?"\u3064\u3065\u304D\u304B\u3089":"\u3042\u305D\u3076",ut("fresh").style.display=fe.run?"":"none",Wf(Math.floor(Math.random()*5));{let i=Math.min(1,2.5/(at.info.H+(V.sp==="dragon"&&V.age>1?1:0)));Q.scale=i*($t.aspect>1.15?1:.85)}Rh(!0),Q.yaw=0,Q.tilt=Q.roll=0,Nh.pedestal.position.y=0,["sculpt","battle","result","zukan","waza","ask","pick","hint"].forEach(i=>We(i,!1)),We("title"),ut("best").textContent=fe.run?`${fe.run.name} Lv.${fe.run.lv}\u30FB${fe.run.stage}\u305F\u3044 \u3052\u304D\u306F`:"",Wi(...o0(),2,!0)}var o0=()=>$t.aspect>1.15?[.1,.1,6.9,-1.35,1.75,0]:[.1,.1,Bo(6.8,4.1),0,1.95,0];function M1(){V.sp="dragon",V.lv=50,V.age=3,V.parts={head:400,arm:400,leg:400,tail:480,neck:230,back:420},V.sh=qf(),V.tech={...Yf(),tap:260},ga.set("dragon",3),at.furT=0,at.setGrow(V.parts,!0)}var dt={on:!1,unit:0,n:0,resolve:null,part:"head",sp:"",done:0},l0=18,xa=i=>16+1.1*i,b1=i=>i?34:18,Xf=[8,20,35,60],S1=[[90,7],[75,6],[60,5],[47,4],[35,3],[22,2],[14,1],[1,0]],w1=i=>S1.find(t=>i>=t[0])[1],qf=()=>Object.fromEntries(kn.map(i=>[i,[0,0]])),Yf=()=>({tap:0,zig:0,circ:0,hold:0}),c0=()=>Kt.on?{...Kt.st}:{long:Bn.reduce((i,t)=>i+V.sh[t][0],0),wide:Bn.reduce((i,t)=>i+V.sh[t][1],0),...V.tech},Uh=()=>{let i=c0();if(!Kt.on&&V.birth)for(let t in i)i[t]+=(V.birth[t]||0)*3;return i},wf=i=>1-Math.exp(-i/220),Zf=()=>({hard:wf(V.tech.tap||0),shine:wf(V.tech.circ||0),aura:wf(V.tech.hold||0),mecha:V.sp==="mecha",dragon:V.sp==="dragon",chick:V.sp==="egg"}),fi=i=>{let[t,e]=V.sh[i];return(t-e)/(t+e+5)},Ff=i=>{let t=fi(i);return t>.3?"\u306A\u304C\u3044":t<-.3?"\u3075\u3068\u3044":""},Ri=i=>Math.floor(Math.sqrt(Math.max(0,V.parts[i]-2)/3.2)),E1=i=>{let t=Ri(i),e=n=>2+3.2*n*n;return Vn((V.parts[i]-e(t))/(e(t+1)-e(t)),0,1)},Fh=()=>Object.fromEntries(kn.map(i=>[i,Ri(i)]));function $f(){let i=Fh(),t=(bn[V.sp]?.spd||1)-1,e=fi("leg"),n=Math.min(.42,.036*i.back)*(1+.25*fi("back"));return{fly:n,jump:Vn(.6+Math.min(.25,.022*i.leg)+.16*e,.5,1)+n,side:Vn(.5+Math.min(.18,.016*i.tail)+.1*fi("tail")+t*.4,.44,.85),see:Vn(.24+Math.min(.12,.012*i.neck)+.04*fi("neck"),.22,.4),guard:.45-.2*Math.max(0,-e)}}var yh=i=>i.toFixed(2)+"\u3073\u3087\u3046",T1={head:()=>"\u305F\u3066\u306E \u3053\u3046\u3052\u304D\u304C \u3064\u3088\u304F\u306A\u308B",arm:()=>"\u3088\u3053\u306E \u3053\u3046\u3052\u304D\u304C \u3064\u3088\u304F\u306A\u308B",neck:i=>`\u307F\u304D\u308A ${yh(i.see)}\u30FB\u305D\u3060\u3064\u3068 \u307F\u304D\u308A\u3084\u3059\u3044`,back:i=>`\u306F\u306D\uFF1A\u30B8\u30E3\u30F3\u30D7\u3067 \u3046\u304F \u3058\u304B\u3093 +${yh(i.fly)}`,leg:i=>`\u30B8\u30E3\u30F3\u30D7 ${yh(i.jump)}\u30FB${fi("leg")<-.3?"\u3075\u3068\u3044\u8DB3\u306F \u30AC\u30FC\u30C9\u304C \u304B\u305F\u3044":"\u306A\u304C\u3044\u307B\u3069 \u3068\u3079\u308B"}`,tail:i=>`\u3088\u3053\u3088\u3051 ${yh(i.side)}\u30FB\u305D\u3060\u3064\u3068 \u306A\u304C\u304F \u3088\u3051\u308B`},Ah=mn({a:"#d9c6a0",b:"#fff4d8",bump:.25,r0:.3,r1:.5,crackDark:0,coat:.5,scale:.9}),Hn=(()=>{let i=[];for(let n=0;n<=40;n++){let s=n/40*Math.PI;i.push(new rt(Math.sin(s)*(.86-.13*-Math.cos(s)),-Math.cos(s)*1.12))}let t=new nr(i,48);t.setAttribute("rest",t.attributes.position);let e=new ne(t,Ah);return e.castShadow=!0,e.visible=!1,ln.add(e),e})(),jm=["#c8553a","#3f7fb5","#5c9a3c","#8a55b0","#d39a22"],Kt={on:!1,k:0,wob:0,r:null,st:{},pend:0,last:"wide"},h0=()=>({long:0,wide:0,tap:0,zig:0,circ:0,hold:0});async function A1(){Object.assign(Kt,{on:!0,k:0,wob:0,st:h0(),pend:0,last:"",rec:[]}),_a();for(let i of ut("how").children)i.classList.remove("on");$n.visible=!1,Hn.visible=!0,Hn.scale.setScalar(1),Ah.userData.u.uA.value.set(jm[Math.floor(Math.random()*jm.length)]),Ah.userData.u.uB.value.set("#fff1d2"),ut("sculpt").classList.add("egg"),di(`\u305F\u307E\u3054\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3055\u308F\u308A\u304B\u305F\u3067 \u3051\u3044\u3068\u3046\u304C \u304B\u308F\u308B`,$t.aspect>1?"46%":"45%"),await new Promise(i=>Kt.r=i),di(""),Oh(Kt.last||"wide",0),C1(),cs(.35,.5),Gn(1),Nt.boom(),Nt.rare(),De=.5,En([40,30,90]),Rt.burst(Hn.position,"#fff1d2",46),Rt.spark(Hn.position,"#ffe9a8",130,8,.22,1,4),Rt.ring(Hn.position,"#ffe9a8",5,.6,!1,$t),Hn.visible=!1,$n.visible=!0,Kt.on=!1,at.openT=1,at.mouthOpen=1;{Nt.piyo();let i=bn[lh(Uh())[0][0]].name;Wn("\u3046\u307E\u308C\u305F\uFF01","#ffd23c",1.9,`${i}\u306E \u305D\u3057\u3064\u304C \u3042\u308B \u3072\u3088\u3053`)}Q.sqV+=9,await Ai(.7,i=>{Q.scale=Ie(.35,1,i)},Os.back),Q.scale=1,at.mouthOpen=.1,ut("sculpt").classList.remove("egg")}function Oh(i,t){if(i==="zig"||i==="circ"){for(let n of Kt.rec||[])Te-n.t<1.5&&(Kt.st[n.k]-=n.v,Kt.st[i]+=n.v);Kt.rec=[]}else(i==="long"||i==="wide")&&(Kt.rec||=[]).push({k:i,v:Kt.pend,t:Te});Kt.st[i]+=Kt.pend+t,Kt.pend=0,Kt.last=i;let e={long:"#58d8ff",wide:"#ff8a2a"}[i]||gn[i].color;Rt.ring(Hn.position,e,1.9,.3,!1,$t),Rt.spark(Hn.position.clone().add(Ot(0,0,.9)),e,10,4,.14,.5,2);for(let n of ut("how").children)n.classList.toggle("on",n.dataset.g===i)}function R1(i,t){Oh(i==="line"?Math.abs(Math.sin(t))>.707?"long":"wide":i,0)}function C1(){let i=Object.values(Kt.st).reduce((t,e)=>t+e,0)||1;V.birth=Object.fromEntries(Object.entries(Kt.st).map(([t,e])=>[t,e/i*10])),Kt.on=!1,u0(),_a()}function u0(){let i=V.birth||h0();for(let t of Bn)V.parts[t]=4,V.sh[t]=[i.long/4,i.wide/4],at.stT[t]=fi(t);for(let t of["tap","zig","circ","hold"])V.tech[t]=i[t];at.setGrow(V.parts),V.sp="",Bs(!0)}function Bh(i){if(!Kt.on||Kt.k>=1)return;let t=Math.floor(Kt.k*5);Kt.k=Math.min(1,Kt.k+i),Kt.wob+=i*3;let e=Ah.userData.u;e.uHard.value=Kt.k*.95,e.uC.value.set("#ffb52e").multiplyScalar(Kt.k**3*5),di(""),Math.floor(Kt.k*5)>t&&(Nt.clang(),Nt.tick(t*2),De=Math.max(De,.1+t*.03),En(20),Rt.spark(Hn.position.clone().add(Ot(0,.2,.8)),"#fff1d2",14,4,.12,.5,8),Kt.wob+=.5),Kt.k>=1&&Kt.r()}async function P1(i){ge="sculpt",da("calm"),["title","result","battle"].forEach(t=>We(t,!1)),Wf(V.stage),at.openT=1,at.mouthOpen=0,i&&(at.reset(),V.lv=1,V.power=0,V.mat=0,V.exp=l0,V.parts=Object.fromEntries(kn.map(t=>[t,0])),V.sh=qf(),V.tech=Yf(),dt.sp="",Bs(!0),oa(at.mat,Mn[0],1),oa(at.lidMat,Mn[0],1)),Q.yaw=Q.yawT=0,Q.tilt=Q.roll=0,Q.scale=1,at.measure(),Rh(!0),Nh.pedestal.position.y=0,Wi(...Jf(),3.5),ut("foeName").textContent=Gt.label,ut("weakT").textContent=Cs[Gt.def.weak].name,ut("elT").textContent=Gt.el,ut("elM").textContent=gn[Gt.elT].move,Object.assign(dt,{on:!0,unit:0,n:0,done:0,pend:0,cur:"",max:V.exp,rubbed:!1}),ko(i?"arm":Gt.def.weak),_a(),We("sculpt"),i&&(dt.on=!1,await A1(),dt.on=!0,zo(),J.onClay=!1),di(i?`\u3059\u304D\u306A \u3068\u3053\u308D\u3092 \u3059\u308A\u3059\u308A\uFF01
\u3046\u3054\u304B\u3057\u304B\u305F\u3067 \u308F\u3056\u304C \u304B\u308F\u308B`:"\u3082\u3063\u3068 \u305D\u3060\u3066\u3088\u3046\uFF01",$t.aspect>1?"36%":"45%"),await new Promise(t=>dt.resolve=t),dt.on=!1,as(0),di(""),We("sculpt",!1)}var Jf=()=>{let i=at.info,t=V.sp==="dragon"?1:0,e=Math.max(0,i.H+t*.75-2.2),n=1+Math.max(e*.2,(Math.max(i.W,Fh().back?ga.span*3.9*(1+.4*at.st.back):0)-2.9)*.16,0);return[0,.13,Bo(7.4,5.1)*n,($t.aspect>1?1.15:0)*n,($t.aspect<1?1.74:1.55)+e*.4,0]};function Rh(i){let t=.95-at.info.bottom*Q.scale;i?Q.pos.set(0,t,0):Q.pos.y+=(t-Q.pos.y)*.15}function ko(i,t=!0){dt.part=i,t&&(Q.yawT=Cs[i].yaw);for(let e of ut("parts").children)e.classList.toggle("on",e.dataset.p===i)}var I1={long:"\u305D\u3063\u3066 \u3053\u3059\u308B",wide:"\u3088\u3053\u304E\u3063\u3066 \u3053\u3059\u308B",tap:"\u30C8\u30F3\u30C8\u30F3 \u30BF\u30C3\u30D7",zig:"\u30AE\u30B6\u30AE\u30B6\u306B \u3053\u3059\u308B",circ:"\u3050\u308B\u3050\u308B \u3053\u3059\u308B",hold:"\u306A\u304C\u304A\u3057"};function Kf(){let i=fe.goal,t=Uh(),e=Object.values(t).reduce((r,a)=>r+a,0),n=i&&bn[i],s="";n&&(s=e<.02?Object.keys(n.r)[0]:yf(i,t)),ut("goal").classList.toggle("set",!!n),ut("goalT").textContent=n?"\u3081\u3056\u3059 "+n.name:"\u3081\u3056\u3059 \u3051\u3044\u3068\u3046\u3092 \u3048\u3089\u3076",ut("goalN").textContent=n?`\u3064\u304E\u306F ${ha[s]}\uFF1A${Kt.on&&s==="long"?"\u305F\u3066\u306B \u3053\u3059\u308B":Kt.on&&s==="wide"?"\u3088\u3053\u306B \u3053\u3059\u308B":I1[s]}`:"";for(let r of ut("how").children)r.classList.toggle("next",r.dataset.g===s)}function f0(){ut("pickL").replaceChildren(...Object.entries(bn).slice(1).map(([i,t])=>{let e=document.createElement("button"),n=document.createElement("b"),s=document.createElement("small"),r=Object.entries(t.r).sort((a,o)=>o[1]-a[1]).map(([a])=>ha[a]);return n.textContent=t.name,s.textContent=r.length>1?r.join("\uFF0B"):r[0]+" \u3060\u3051",e.append(n,s),e.className=fe.goal===i?"on":"",e.onclick=()=>{Nt.charge(2),fe.goal=i,Ci(),We("pick",!1),Kf()},e})),We("pick")}function _a(){for(let i of ut("parts").children){let t=i.dataset.p;i.children[1].textContent="Lv."+Ri(t)+" "+Ff(t),i.children[2].firstChild.style.transform=`scaleX(${E1(t)})`}{O1();let i=Ho(dt.part),[t,e]=dt.part==="head"?Us(Q.pos.clone().add(Ot(0,at.headC.y,.3))):dt.part==="neck"||dt.part==="back"?Us((dt.part==="neck"?Ot(0,.5+(at.headC.y-.5)*.3,.35):Ot(0,.25,-.5)).applyMatrix4(at.mesh.matrixWorld)):Us(at.anchor(at.tips[{arm:"armR",leg:"legR",tail:"tail"}[dt.part]],Ot(0,0,0)).applyMatrix4(at.mesh.matrixWorld));ut("guide").style.left=t+"px",ut("guide").style.top=e+"px",ut("guide").style.transform=`rotate(${Math.atan2(i[1],i[0])}rad)`,ut("guide").classList.toggle("off",J.id!==null&&J.onClay)}for(let i of ut("how").children){let t=i.dataset.g;gn[t]&&(i.children[2].textContent="Lv."+Ds(t))}{let i=Uh(),t=Object.values(i).reduce((e,n)=>e+n,0);if(ut("near").style.visibility=t<.02?"hidden":"visible",t>=.02){let e=lh(i).slice(0,3);[...ut("near").children].forEach((n,s)=>{let[r,a]=e[s],o=Math.round(Math.max(0,a)**3*100);n.children[0].textContent=bn[r].name,n.children[1].textContent=o<97?`+${ha[yf(r,i)]}`:"\u304B\u3093\u307A\u304D\uFF01",n.style.setProperty("--w",o+"%")})}}Kf(),ut("role").textContent=T1[dt.part]($f()),ut("spT").textContent=ba(),ut("lvT").textContent="Lv."+V.lv,ut("matT").textContent=Mn[V.mat].name,ut("sec").textContent=Math.ceil(V.exp),ut("clock").style.setProperty("--p",dt.max?V.exp/dt.max:0)}var jf=()=>Xf.filter(i=>V.lv>=i).length,d0=["","\u3053\u3069\u3082\u306E ","\u308F\u304B\u3044 ","","\u3067\u3093\u305B\u3064\u306E "],ba=()=>d0[V.sp==="egg"?0:jf()]+bn[V.sp].name;function Bs(i){let t=jf(),e=t===0?"egg":zm(Uh()),n=t!==V.age;if(at.furT=t===0?.28+.75*(1-Math.exp(-(V.tech.zig||0)/22)):Math.min(1.25,(1-Math.exp(-(V.tech.zig||0)/130))*[0,1,1.05,1.15,1.25][t]),e===V.sp&&!n&&!i||(V.sp=e,V.age=t,ga.set(e,t),at.setGrow(V.parts),i))return;if(n){fe.sp.includes(e)||(fe.sp.push(e),Ci()),Nt.rare(),Gn(1),cs(.3,.5),De=.45,Q.sqV+=10,En([30,30,100]),Rt.ring(Q.pos,"#ffe9a8",5.5,.7,!1,$t),Rt.spark(Q.pos,"#ffd23c",140,8,.22,1.1,3),Rt.spark(Q.pos,"#fff3b0",50,4,.16,1.4,1),Wn("\u3057\u3093\u304B\uFF01","#ffd23c",1.9,`${d0[t]}${bn[e].name}\u306B \u306A\u3063\u305F\uFF01`);return}let s=!fe.sp.includes(e);s&&(fe.sp.push(e),Ci()),Nt.charge(3),Gn(.45,"#ffe9a8"),Rt.ring(Q.pos,"#ffe9a8",4,.5,!1,$t),Rt.spark(Q.pos,"#ffd23c",50,6,.17,.8,4),De=Math.max(De,.2),Q.sqV+=6,En([20,20,50]),Wn(ba()+"\uFF01","#ffd23c",1.2,s?"\u3057\u3093\u3057\u3085 \u306F\u3063\u3051\u3093":"\u3057\u3085\u305E\u304F \u3078\u3093\u304B")}function Qf(){V.power-=xa(V.lv),V.lv++;let i=V.mat;V.mat=w1(V.lv);let t=Mn[V.mat],e=V.mat!==i&&V.lv>=Xf[0],n=t.rim||t.crack||t.b;fe.mats.includes(t.id)||(fe.mats.push(t.id),Ci()),e&&t.rare?(Nt.rare(),Gn(.9),cs(.35,.5),Wn(t.name+"\uFF01","#ffd23c",1.5,"\u30EC\u30A2 \u305D\u3056\u3044"),De=.35,Rt.spark(Q.pos,n,120,8,.24,1.1,4),En([30,40,30,40,90])):(Nt.level(V.lv),Gn(.35),ze(Q.pos.clone().add(Ot(0,1.2,0)),e?t.name+"\uFF01":"\u30EC\u30D9\u30EB\u30A2\u30C3\u30D7\uFF01","tx"),De=.16,Rt.spark(Q.pos,n,60,6,.18,.8,5),En(40)),Rt.ring(Q.pos,n,3.6,.5,!1,$t),Q.sqV+=5,jf()!==V.age&&Bs()}async function L1(){if(!dt.on||dt.rounding)return;dt.rounding=!0,Nt.swing(),Q.sqV-=7;let i=Math.max(0,kn.reduce((t,e)=>t+V.parts[e],0)-16);await Ai(.45,()=>at.relax(.2)),V.exp+=i,dt.max=V.exp,dt.done=0;for(let t of kn)V.parts[t]=0;V.sh=qf(),V.tech=Yf();for(let t of kn)at.stT[t]=0;u0(),dt.refund=i,_a(),dt.rounding=!1}var Qm=new co,t0=new rt,Ef=new Qn,Of=Ot(0,0,0),ri=Ot(0,0,0),Bf=new Ee,J={id:null,x:0,y:0,px:0,py:0,onClay:!1,depth:Ot(0,0,0),spd:0,sx:0,sy:0,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0,dir:new rt},D1=(i,t)=>(t0.set(i/innerWidth*2-1,1-t/innerHeight*2),Qm.setFromCamera(t0,$t),Qm.ray);function pa(i,t){at.mesh.updateWorldMatrix(!0,!1),Bf.copy(at.mesh.matrixWorld).invert();let e=D1(i,t).clone().applyMatrix4(Bf);return e.direction.normalize(),e}var Ti=new gh((i,t)=>{Kt.on?R1(i,t):ge==="battle"?i==="line"?j1(t):Ph(i):ge==="sculpt"&&B1(i,t)}),Qe=new uh,kf=()=>Math.min(innerWidth,innerHeight,700);function zo(){Object.assign(J,{sx:J.x,sy:J.y,t:0,still:0,dodged:!1,rev:0,dist:0,acc:0}),J.dir.set(0,0),Ti.loose=ge==="sculpt",Ti.reset(J.x,J.y)}xr.addEventListener("pointerdown",i=>{if(vh(),J.id===null){J.id=i.pointerId;try{xr.setPointerCapture(i.pointerId)}catch{}if(J.x=J.px=i.clientX,J.y=J.py=i.clientY,J.onClay=!1,J.part=null,zo(),Qe.start(J.x,J.y),Ma(),ge==="sculpt"&&dt.on){let t=at.pick(pa(J.x,J.y));t>=0&&(J.onClay=!0,J.depth.fromArray(at.pos,t*3))}}});xr.addEventListener("pointermove",i=>{if(i.pointerId===J.id){if(ge==="battle"){for(let t of i.getCoalescedEvents?.()||[])Qe.add(t.clientX,t.clientY,kf());Qe.add(i.clientX,i.clientY,kf())}J.x=i.clientX,J.y=i.clientY}});var N1=i=>{if(i.pointerId!==J.id)return;let t=J.t<.3,e=J.x-J.sx,n=J.y-J.sy;if(Kt.on&&t&&J.dist<12&&(Oh("tap",.045),Bh(.045),Nt.strike("arm",1,!1)),ge==="sculpt"&&dt.on&&J.onClay&&t&&!Ti.moved&&z1(),ge==="battle"&&v.on&&v.rush<=0&&!J.dodged){let s=Qe.end(Te,kf());if(Ma(),s){v.charge=0,J.id=null,w0(s);return}if(Qe.last&&Qe.last.t===Te&&!Jn()){let{a:r,b:a}=Qe.last,o=Math.abs(a[1]-r[1])/(Math.abs(a[0]-r[0])+1);if(o>.4&&o<2.5){J.id=null;return}}}else Qe.cancel();if(ge==="battle"&&v.on&&v.charge>0){let s=v.charge;v.charge=0,s>=1&&Ph("hold")}else ge==="battle"&&v.on&&!J.dodged&&(t&&J.rev===0&&Math.hypot(e,n)>p0()?ed(e,n):t&&J.dist<12&&Ph("tap"));J.id=null};xr.addEventListener("pointerup",N1);xr.addEventListener("pointercancel",i=>{i.pointerId===J.id&&(J.id=null,Qe.cancel(),Ma())});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest?.("#zukan, #waza, #pick")||i.preventDefault()},{passive:!1});var p0=()=>Math.max(30,Math.min(innerWidth,innerHeight)*.085);function U1(i){let t=J.x-J.px,e=J.y-J.py,n=Math.hypot(t,e),s=n/Math.min(innerWidth,innerHeight,700);if(J.spd=Ie(J.spd,J.id!==null?s/Math.max(i,.008):0,.35),J.t+=i,J.id!==null&&(Ti.tick(i),Ti.hold>.28&&H1(i)),J.id===null||n<.5){if(J.still+=i,J.id!==null&&J.still>.1&&J.dist>12&&!(v.charge>0)){let r=Ti.hold;zo(),Ti.hold=r}as(J.id===null?0:J.spd*.3);return}if(J.still=0,J.dist+=n,Kt.on){{let r=Math.min(s*.25,i*.21);Kt.pend+=r,Bh(r),Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700))}Rt.spark(Hn.position.clone().add(Ot((Math.random()-.5)*1.2,(Math.random()-.5)*1.5,.8)),"#ffe9b8",2,2,.1,.4,5),as(J.spd*.5,Kt.k),J.px=J.x,J.py=J.y;return}if(ge==="sculpt"&&dt.on){if(!J.onClay){let r=at.pick(pa(J.x,J.y));r>=0&&(J.onClay=!0,J.depth.fromArray(at.pos,r*3))}J.onClay?V1(i,s):(Q.yawT=Q.yaw+=t*.009,as(0))}else ge==="battle"&&Z1(s,t,e,n);J.px=J.x,J.py=J.y}var Tf=Ot(0,0,0),Af=Ot(0,0,0),Rf=Ot(0,0,0);function Ho(i,t=1){if(i==="head"||i==="neck")return[0,-1];if(i==="back")return[1,0];at.mesh.updateWorldMatrix(!0,!1);let e=c=>Us(c.applyMatrix4(at.mesh.matrixWorld)),n=i==="tail"?"tail":i+(t>0?"R":"L"),s=e(i==="arm"?Ot(.46*t,.16,.06):i==="leg"?Ot(.28*t,-.45,0):Ot(0,-.28,-.36)),r=e(Ot(0,0,0).fromArray(at.pos,at.tips[n]*3)),a=r[0]-s[0],o=r[1]-s[1],l=Math.hypot(a,o);return l<8?i==="leg"?[0,1]:[Math.sign(a)||1,0]:[a/l,o/l]}var F1=(i,t,e)=>{let[n,s]=Ho(t,e);return Ch(i,Math.atan2(s,n))<.785};function O1(){let[i,t]=Ho(dt.part),e=Math.atan2(t,i),n=(s,r)=>{document.querySelector(`#how [data-g=${s}]`).children[0].style.transform=`rotate(${r}rad)`};n("long",e),n("wide",e+Math.PI/2)}function B1(i,t){if(!dt.on||dt.pend<=0)return;let e=dt.pend,n=dt.pp,s=ri.clone();if(dt.pend=0,i==="line"){let r=Ff(n),a=F1(t,n,dt.side);V.sh[n][a?0:1]+=e,(dt.rec||=[]).push({part:n,i:a?0:1,use:e,t:Te}),at.stT[n]=fi(n),dt.cur=a?"long":"wide";let o=Ff(n);o&&o!==r&&(ze(s,o==="\u306A\u304C\u3044"?"\u306A\u304C\u304F \u306A\u3063\u305F\uFF01":"\u3075\u3068\u304F \u306A\u3063\u305F\uFF01","tx"),Nt.charge(2))}else{let r=0;for(let a of dt.rec||[])if(Te-a.t<1.5){let o=Math.min(a.use,V.sh[a.part][a.i]);V.sh[a.part][a.i]-=o,r+=o,at.stT[a.part]=fi(a.part)}dt.rec=[],td(i,e+r,s)}Bs();for(let r of ut("how").children)r.classList.toggle("on",r.dataset.g===dt.cur)}var Ds=i=>Math.floor(Math.sqrt((V.tech[i]||0)/4.5));function td(i,t,e){let n=Ds(i);dt.cur=i,V.tech[i]+=t,Rt.ring(e,gn[i].color,1.5,.3,!1,$t),Rt.spark(e,gn[i].color,16,4,.14,.5,2),Q.sqV+=3;let s={zig:"\u3082\u3075\u3063\uFF01",circ:"\u3064\u308B\u3093\uFF01",tap:"\u30AB\u30C1\u30C3\uFF01",hold:"\u30D4\u30AB\u30C3\uFF01"}[i];Ds(i)<=n&&(i!=="tap"||Math.random()<.5)&&ze(e,s,"fl"),i==="zig"&&(at.fur.material.userData.u.uLen.value+=.05),Ds(i)>n&&(ze(e,`${gn[i].move} Lv.${Ds(i)}`,"tx"),Nt.charge(3),Gn(.2,gn[i].color));for(let r of ut("how").children)r.classList.toggle("on",r.dataset.g===dt.cur)}var m0=(i,t)=>{i==="back"&&t<1&&Ri("back")>=1&&(Wn("\u306F\u306D\u304C \u306F\u3048\u305F\uFF01","#ffd23c",1.4,"\u305B\u306A\u304B\u3092 \u305D\u3060\u3066\u308B\u3068 \u304A\u304A\u304D\u304F\u306A\u308B"),Nt.rare(),Rt.spark(Fe(),"#fff3b0",70,6,.18,.9,3))};function g0(i,t){let e=Ri(t);V.exp=Math.max(0,V.exp-i),V.parts[t]+=i,at.setGrow(V.parts),dt.refund>0?dt.refund-=i:V.power+=i,Ri(t)>e&&(Nt.charge(1),ze(ri,`${Cs[t].name} Lv.${Ri(t)}`,"tx")),m0(t,e),dt.rubbed=!0,di(""),V.power>=xa(V.lv)&&Qf()}var k1={neck:["head","arm","back"],back:["tail","arm","neck","leg"],head:["neck"],tail:["back"]},x0=i=>{let t=at.partOf(i);if(dt.part==="arm"&&t==="leg"){for(let e of[at.tips.armR,at.tips.armL])if(Math.hypot(...[0,1,2].map(n=>at.pos[i*3+n]-at.pos[e*3+n]))<.75+at.g.arm*.4)return"arm"}return k1[dt.part]?.includes(t)?dt.part:t};function _0(){let i=at.pick(pa(J.x,J.y));if(i<0)return null;ri.fromArray(at.pos,i*3).applyMatrix4(at.mesh.matrixWorld);let t=x0(i);return t!==dt.part&&ko(t,!1),t}function z1(){let i=_0();if(!i)return;if(V.exp<=0){ze(ri,"\u3051\u3044\u3051\u3093\u3061\u304C \u306A\u3044\uFF01","sm");return}let t=Math.min(V.exp,2);Nt.strike("arm",Math.floor(V.tech.tap),!1),En(15),Q.sqV-=4,De=Math.max(De,.07),td("tap",t,ri.clone()),g0(t,i),Bs()}function H1(i){if(Kt.on){Rt.gather(Hn.position,gn.hold.color,3,1.5),Kt.ht=(Kt.ht||0)+i,Kt.pend+=i*.2,Bh(i*.2),Kt.ht>.35&&(Kt.ht=0,Oh("hold",0),Nt.orb(Math.floor(Kt.k*9)));return}if(ge==="sculpt"&&dt.on&&J.onClay&&V.exp>0){let t=_0();if(!t)return;Rt.gather(ri,gn.hold.color,2,1.1),dt.ht=(dt.ht||0)+i;let e=Math.min(V.exp,i*6);dt.hp=(dt.hp||0)+e,g0(e,t),dt.ht>.35&&(dt.ht=0,Nt.orb(dt.n++%10),td("hold",dt.hp,ri.clone()),dt.hp=0,Bs())}else if(ge==="battle"&&v.on&&v.rush<=0&&!v.dg&&v.hurt<=0){let t=v.charge;v.charge=Math.min(1,v.charge+i/.75),v.last=9,Rt.gather(Fe(),gn.hold.color,3,1.3),t<1&&v.charge>=1&&(Nt.charge(3),Rt.ring(Fe(),gn.hold.color,2.4,.3,!1,$t),ze(Fe().add(Ot(0,.9,0)),"\u306F\u306A\u305B\uFF01","tx"))}}function V1(i,t){let e=pa(J.px,J.py);if($t.getWorldDirection(Of).transformDirection(Bf),Ef.setFromNormalAndCoplanarPoint(Of,J.depth),!e.intersectPlane(Ef,Tf)||!pa(J.x,J.y).intersectPlane(Ef,Af))return;let n=Af.distanceTo(Tf),s=Vn(Math.ceil(n/.14),1,4),r=V.exp>0&&!dt.rounding,a=r?Math.min(V.exp,t*4.2,i*7.5):0;dt.side=J.depth.x<0?-1:1;let o=Ho(dt.part,dt.side),l=J.x-J.px,c=J.y-J.py,h=Math.abs(o[0]*l+o[1]*c)/(Math.hypot(l,c)||1);dt.along=Ie(dt.along??.7,h,.3),Rf.copy(Af).sub(Tf).multiplyScalar(.22/s);let d=dt.part;for(let p=1;p<=s;p++){let _=p/s,m=at.pick(pa(Ie(J.px,J.x,_),Ie(J.py,J.y,_)));m>=0?(J.depth.fromArray(at.pos,m*3),d=J.part||=x0(m)):J.depth.addScaledVector(Rf,2),r&&at.rub(J.depth,Rf,.4,a*.012/s)}Q.sqV+=Math.min(.5,t*2),Q.jig.x+=(J.x-J.px)*9e-4,dt.unit+=t,as(J.spd*.55,Vn(V.power/xa(V.lv),0,1)),ri.copy(J.depth).applyMatrix4(at.mesh.matrixWorld);let u=Mn[V.mat];if(!r){dt.pend>0&&Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700)),dt.unit>1&&(dt.unit=0,ze(ri,"\u3051\u3044\u3051\u3093\u3061\u304C \u306A\u3044\uFF01","sm"));return}d!==dt.part&&ko(d,!1),dt.rubbed||(dt.rubbed=!0,setTimeout(()=>di(""),1100));let f=Ri(d);V.exp=Math.max(0,V.exp-a),V.parts[d]+=a,at.setGrow(V.parts),dt.refund>0?dt.refund-=a:V.power+=a,dt.pend+=a,dt.pp=d,Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700)),t>.006&&Rt.spark(ri,dt.cur&&gn[dt.cur]?gn[dt.cur].color:dt.along>.707?"#58d8ff":"#ff8a2a",t>.03?5:2,2.6,.08,.5,7,.4),dt.unit>.8&&(dt.unit=0,dt.n++,Nt.tick(dt.n),En(6)),m0(d,f),Ri(d)>f&&(Nt.charge(1),ze(ri,`${Cs[d].name} Lv.${Ri(d)}`,"tx"),Q.sqV+=3,Rt.ring(ri,"#ffe9a8",1.3,.3,!1,$t)),V.power>=xa(V.lv)&&Qf()}var v={},zf=i=>Cs[i].ang*Math.PI/180,Ch=(i,t)=>{let e=Math.abs(i-t)%Math.PI;return e>Math.PI/2?Math.PI-e:e},G1={S:"\u3088\u3053\u306B \u3088\u3051\u308D\uFF01",U:"\u30B8\u30E3\u30F3\u30D7\uFF01"},va=(i=Q.scale)=>Ot($t.aspect<1?-.25:-.5,-at.info.bottom*i,2.3),v0=()=>$t.aspect<1?[.1,.34,Bo(9,4.5),.05,.75,0]:[.42,.24,8.4,0,1,0],xn=()=>Ot(nt.pos.x,nt.pos.y+Gt.height*.5,nt.pos.z),Fe=()=>Ot(Q.pos.x,Q.pos.y+(at.info.top+at.info.bottom)*.5*Q.scale,Q.pos.z),W1=()=>Ot(Math.cos(dn.az),0,-Math.sin(dn.az));function X1(i){let t=l0+i*20.5,e=1,n=t;for(;t>=xa(e);)t-=xa(e++);return{lv:e,p:Math.floor(Math.sqrt(Math.max(0,n/4-1)/3.2))}}var q1=(i,t)=>(1+.2*(i-1))*(.85+.1*t);async function Y1(){let i=V.stage,t=Gt.def,e=at.info,n=(()=>{let u=Fh();return u.head+=u.neck>>1,u})(),s=X1(i),r=Math.min(1,i/60);Object.assign(v,{on:!1,over:!1,t:0,eng:0,last:9,cool:0,combo:0,seq:0,side:1,gauge:v.gauge||0,rush:0,rushU:0,n:0,dg:null,dgCool:0,hurt:0,yaw:0,spin:0,hop:0,charge:0,tut:fe.tut?-1:0,open:0,elSaid:0,lastT:"",rep:0,wk:0,told:{},mk:null,brk:0,miss:0,cadP:1,chain:0,got:0,ctr:0,ctrM:1,ctrX:1,st:"idle",next:i?1.3:2.4,tele:0,act:null,ai:0,stun:0,shots:[],lv:n,eMax:Math.round(490*q1(s.lv,s.p)*(1+.45*r)*(t.boss?1.4:1)),pMax:Math.round(100+9*V.lv+18*Math.sqrt(Ds("tap"))+Bn.reduce((u,f)=>u+Math.max(0,-fi(f))*16,0)),atk:7*(1+.2*(V.lv-1)),cad:.19/(1+Math.min(.35,.025*n.leg)),hitP:(100+9*s.lv)*(Math.min(.31,.15+i*.04)+.07*r)*(t.boss?1.2:1)}),v.ag=$f(),v.eHp=v.eMax;{let u=bn[V.sp];v.atk*=u.atk||1,v.pMax=Math.round(v.pMax*(u.hp||1)),v.cad/=u.spd||1}v.pHp=v.pMax,at.openT=1;let a=Q.pos.clone(),o=Q.scale,l=1.7/Math.max(e.H,e.W*.9)*[.62,.78,.95,1.1,1.28][V.age||0],c=va(l),h=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));Wi(...v0(),2.6),Nt.swing(),da(t.boss?"boss":"battle"),Ai(.9,u=>{Nh.pedestal.position.y=-1.3*u},Os.in);let d=nt.pos.clone();return Ai(.9,u=>{nt.pos.lerpVectors(d,nt.home,u)}),await Ai(.75,u=>{Q.pos.lerpVectors(a,c,u),Q.pos.y+=Math.sin(u*Math.PI)*1.5,Q.scale=Ie(o,l,u),Q.yaw=Q.yawT=Ie(h,y0,u)}),De=.25,Q.sqV-=7,Nt.hit(1),Rt.ring(Ot(c.x,.06,c.z),"#ffcf9a",2.2,.4,!0),Rt.spark(Ot(c.x,.1,c.z),"#c98a5a",20,3,.16,.5,5),ut("eName").textContent=Gt.label,ut("eWeak").textContent=`${Gt.el}\u30BF\u30A4\u30D7\u30FB\u3088\u308F\u3066\u3093 ${Cs[t.weak].name}`,ut("pName").textContent=V.name,ut("pLv").textContent=`Lv.${V.lv} ${ba()}`,ut("combo").textContent="",ya(),We("battle"),Nt.roar(t.boss),nt.arms=1,nt.sqV+=6,De=t.boss?.45:.2,Wn(Gt.label,"#ff7a4a",1.1,t.boss?"\u30DC\u30B9 \u3068\u3046\u3058\u3087\u3046":""),await gr(1),nt.arms=0,ge="battle",v.on=!0,J.px=J.x,J.py=J.y,zo(),ls(),v.tut>=0&&Wn("\u308F\u3056\u306E \u308C\u3093\u3057\u3085\u3046","#ffd23c",1.3,"\u304A\u3066\u307B\u3093\u306E \u3068\u304A\u308A\u306B \u3046\u3054\u304B\u305D\u3046"),new Promise(u=>v.resolve=u)}var y0=2.75;function ya(){for(let[i,t,e]of[["eHp",v.eHp,v.eMax],["pHp",v.pHp,v.pMax]]){let n=`scaleX(${Vn(t/e,0,1)})`,s=ut(i);s.children[0].style.transform=n,s.children[1].style.transform=n}ut("fv").firstChild.style.transform=`scaleX(${v.rush>0?v.rush/3:Math.min(1,v.gauge)})`,ut("fv").classList.toggle("on",v.rush>0)}var Jn=()=>v.st==="tele"||v.st==="act";function Z1(i,t,e,n){if(!v.on||v.over)return;if(as(J.spd*.35,.4),J.dir.x*t+J.dir.y*e<0&&J.rev++,J.dir.set(t/n,e/n),v.rush>0){v.rushU+=i,v.rushU>.13&&(v.rushU=0,E0());return}let s=J.x-J.sx,r=J.y-J.sy;if(Jn()&&!J.dodged&&J.rev===0&&J.t<.35){Math.hypot(s,r)>p0()&&(J.dodged=!0,ed(s,r));return}v.charge=0,(J.rev>0||J.t>.2)&&Ti.move(J.x,J.y,Math.min(innerWidth,innerHeight,700))}function ed(i,t){let e=v.dg;if(!v.on||v.over||e&&!e.won||v.dgCool>0||v.rush>0||v.hurt>.25)return;J.dodged=!0;let n=Math.abs(i)>Math.abs(t)*.9?"side":t<0?"up":"back";v.dg={dir:n,s:Math.sign(i)||1,t:0,d:n==="up"?v.ag.jump:n==="side"?v.ag.side:.5,y0:e&&e.y||0},v.last=9,v.eng=Math.min(v.eng,.25),Nt.dodge(),En(12),Q.sqV+=n==="up"?7:3,Rt.spark(Ot(Q.pos.x,.1,Q.pos.z),"#d9a06f",14,3,.17,.4,3)}var M0=[["line",3,"\u3053\u306E \u3080\u304D\u306B \u3053\u3059\u308C\uFF01"],["zig",1,"\u30AE\u30B6\u30AE\u30B6\u3067 \u3044\u306A\u305A\u307E\uFF01"],["circ",1,"\u3050\u308B\u3050\u308B\u3067 \u305F\u3064\u307E\u304D\uFF01"],["cross",1,"\u3070\u3064\u3092 \u304B\u3044\u3066 \u30AF\u30ED\u30B9\uFF01"],["tri",1,"\u3055\u3093\u304B\u304F\u3092 \u304B\u3044\u3066 \u304A\u304A\u308F\u3056\uFF01"],["tap",5,"\u30C8\u30F3\u30C8\u30F3 \u308C\u3093\u3060\uFF01"],["hold",1,"\u306A\u304C\u304F \u304A\u3057\u3066 \u306F\u306A\u3059\u3068 \u30D3\u30FC\u30E0\uFF01"]],Sa=()=>v.eHp<v.eMax*.3,$1=()=>`${Gt.el}\u306B\u306F ${gn[Gt.elT].move}\uFF01`;function ls(){let i=V.stage,t=(r,a,o)=>{v.mk={k:r,p:null,a:0,n:0,need:a,spin:0,say:o},Fo(!0)};if(v.tut>=0){let r=M0[v.tut];r[0]==="line"?(v.mk={k:"line",p:"arm",a:0,n:0,need:r[1],spin:0,say:r[2]},Fo(!0)):t(...r);return}if(Sa())return t("tap",8,"\u3088\u308F\u3063\u305F\u3089 \u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01");let e=r=>{let a=Object.keys(pr).slice(0,i<2?1:i<4?2:i<7?3:4),o=r?a[a.length-1]:a[Math.floor(Math.random()*a.length)];v.lastSh=v.brk,t(o,1,pr[o].how),v.mk.life=6};if(v.open>0)return e(v.stun>0);if(v.brk>=1&&!v.elSaid)return v.elSaid=1,t(Gt.elT,Gt.elT==="hold"?1:2,$1());if(v.brk%3===2&&v.lastSh!==v.brk)return e(!1);let n=Bn.filter(r=>r!==v.mk?.p),s=n[Math.floor(Math.random()*n.length)];Math.random()<.35&&Gt.def.weak!==v.mk?.p&&(s=Gt.def.weak),v.mk={k:"line",p:s,a:zf(s),need:i<2?4:5,n:0,spin:i>=3&&Math.random()<Math.min(.6,.2+i*.05)?(Math.random()<.5?-1:1)*(.35+Math.min(.5,i*.04)):0},Fo(!0)}var b0=i=>Bn.reduce((t,e)=>Ch(i,zf(e))<Ch(i,zf(t))?e:t);function Fo(i){if(i&&v.mk){let a=v.mk.say||v.mk.k;v.mk.txt=v.tut>=0||!v.told[a],v.told[a]=1}let t=ut("mark"),e=v.on&&!v.over&&v.mk&&v.rush<=0&&(v.stun<=0||v.mk.k!=="line")&&!Jn();if(J1(),K1(e),t.style.display=e?"block":"none",!e)return;let[n,s]=Us(xn()),r=v.mk;t.style.left=Vn(n,90,innerWidth-90)+"px",t.style.top=s+"px",ut("mname").style.left=$t.aspect<1?innerWidth/2-Vn(n,90,innerWidth-90)+"px":0,ut("mline").style.transform=`rotate(${r.a}rad)`,ut("mname").textContent=r.txt?r.say||"\u3053\u306E \u3080\u304D\u306B \u3053\u3059\u308C\uFF01":"",t.className="k-"+r.k+(r.p===Gt.def.weak?" weak":""),ut("hold").style.transform=`scale(${v.charge})`,(i||r.n!==r.dn)&&(r.dn=r.n,ut("mpip").replaceChildren(...Array.from({length:r.need},(a,o)=>{let l=document.createElement("i");return o<r.n&&(l.className="f"),l}))),i&&(t.style.animation="none",t.offsetWidth,t.style.animation="")}function J1(){let i={zig:0,circ:0,tap:0,hold:0,line:0};v.on&&!v.over&&(i[Gt.elT]=1,Sa()&&(i.tap=2));for(let t of ut("shapes").children){let e=t.dataset.g;t.classList.toggle("hot",v.mk?.k===e),t.classList.toggle("tired",v.lastT===e&&v.rep>=2)}for(let t of ut("tips").children){let e=i[t.dataset.g];t.classList.toggle("el",e===1),t.classList.toggle("hot",e===2),t.classList.toggle("tired",v.lastT===t.dataset.g&&v.rep>=2)}}function K1(i){let t=ut("demo"),e=i&&v.tut>=0&&J.id===null;if(t.style.display=e?"block":"none",ut("skip").style.display=v.on&&v.tut>=0?"block":"none",!e)return;let n=Te,s=v.mk.k,r=c=>(c=(c%1+1)%1,c<.5?c*4-1:3-c*4),a=0,o=0,l=1;if(s==="line")a=Math.sin(n*9)*60;else if(s==="zig")a=r(n*.4)*90,o=r(n*2)*32;else if(pr[s]){let c=fh[s],h=n*.55%1*c.length,d=c[Math.floor(h)],u=h%1*(d.length-1),f=Math.floor(u),p=u-f;a=Ie(d[f][0],d[f+1][0],p)*80,o=Ie(d[f][1],d[f+1][1],p)*80}else s==="circ"?(a=Math.cos(n*7)*48,o=Math.sin(n*7)*48):s==="tap"?l=1-Math.max(0,Math.sin(n*20))*.22:l=n%1.5<1.1?.8:1.12;t.style.transform=`translate(${a}px, ${o}px) scale(${l})`}function S0(){v.tut=-1,fe.tut=1,Ci(),v.brk=0,v.told={},v.elSaid=0,v.next=2,v.open=0,v.eHp=v.eMax,v.rep=0,v.combo=0,ya(),Wn("\u307B\u3093\u3070\u3093 \u30B9\u30BF\u30FC\u30C8\uFF01","#ffd23c",1.2,"\u3066\u304D\u306E \u3046\u3054\u304D\u3092 \u307F\u3066 \u3088\u3051\u308D\uFF01"),ls()}var kh=()=>v.dg&&v.dg.won&&v.dg.dir==="up"&&v.ctr>0;function j1(i){if(!v.on||v.over||v.dg&&!kh()||v.hurt>0||v.rush>0||(v.last=0,v.eng<.72||v.cool>0))return;let t=v.mk,e=v.stun>0,n=e||t&&t.k==="line"&&!Jn()&&Ch(i,t.a)<.46,s=n&&!e?t.p:b0(i),r=fi(s),a=v.lv[s],o=s===Gt.def.weak;v.cool=v.cad*(r>0?1-.3*r:1),Fs(s,!1);let l=xn();l.x+=(Math.random()-.5)*.7,l.y+=(Math.random()-.5)*Gt.height*.35,l.z+=.9;let c=i,h=v.atk*(.68+.08*a)*(1+Math.max(0,-r)*.35)*(o?1.5:1);if(!n){if(Qe.live&&!Qe.rub)return;if(t&&pr[t.k]&&!Jn()){Nt.strike(s,0,!1),Rt.slash(l,"#ffb070",c,2,$t),Ns(Ih()*h*.4,"sm");return}if(Jn()||t&&t.k!=="line"){Nt.strike(s,0,!1),Rt.slash(l,"#ffb070",c,1.8,$t),Ns(h*.08,"sm");return}v.miss++,v.combo=0,ut("combo").textContent="",Nt.clang(),Rt.spark(l,"#cfd8e6",9,5,.09,.3,8),nt.sqV+=2,v.next-=.16,Ns(h*.06,"gd"),v.miss%5===0&&(v.next=0,ze(xn(),"\u306F\u3093\u3052\u304D\uFF01","bad")),v.miss%3===0&&ze(xn().add(Ot(0,Gt.height*.5,0)),"\u30AB\u30AD\u30F3\uFF01","gd");return}di(""),v.miss=0,v.rep=Math.max(0,v.rep-.5),v.combo++;let d=o?"#ffd23c":{arm:"#ffb070",head:"#ff7a5a",leg:"#7dff8a",tail:"#6fd0ff"}[s],u=!e&&++t.n>=t.need;Nt.strike(s,v.combo,u),Rt.slash(l,d,c,u?4.6:2.9,$t),Rt.spark(l,d,u?60:16,u?8:5,u?.2:.13,.45,5),Oo(u?.1:.03),De=Math.max(De,u?.42:.12),os=Math.max(os,u?.75:.15),En(u?45:12),v.gauge+=u?.02:0,nt.kx+=u?.5:.1;let f=ut("combo");f.textContent=v.combo>2?v.combo+" \u30B3\u30F3\u30DC":"",f.style.animation="none",f.offsetWidth,f.style.animation="",Ns(Ih()*h*(u?2.8:1)*(e?.75:1)*(1+Math.min(.6,v.combo*.012)),u||v.ctr>0?"big":o?"wk":"sm"),!v.over&&(u&&(Fs(s,!0),nd(l,d)),v.gauge>=1&&id())}function nd(i,t){if(Nt.brk(),v.tut>=0){Rt.ring(i,t,3,.3,!1,$t),ze(Fe().add(Ot(0,1.3,0)),"\u3067\u304D\u305F\uFF01","tx"),v.gauge=0,v.mk=null,++v.tut>=M0.length?S0():ls();return}Rt.ring(i,t,3,.3,!1,$t),v.brk++,v.brk%4===0&&!Sa()&&(zh(),v.stun=1.5,v.next=.5,Gn(.3,"#ffe9a8"),Wn("\u30C0\u30A6\u30F3\uFF01","#ffd23c",.9,"\u3044\u307E\u3060\uFF01 \u3059\u304D\u306B \u3053\u3059\u308C\uFF01")),ls()}function Ma(){let i=ge==="battle"&&v.on&&Qe.live&&!Qe.rub&&v.rush<=0&&Qe.len>30,t=ut("ink");t.style.display=i?"block":"none",i&&t.lastElementChild.setAttribute("points",Qe.pts.map(e=>e.map(Math.round).join()).join(" "))}var Sh=[],Q1={};function tb(i,t){let e=Q1[i]||=fh[i].flatMap(r=>r.slice(1).flatMap((a,o)=>{let l=r[o],c=Ot(l[0],-l[1],0),h=Ot(a[0],-a[1],0);return[new vs(new Wr(c,h),1,.085,8),new hn(.085,8,6).translate(h.x,h.y,0)]})),n=new Ge,s=new an({color:new Et(pr[i].color).multiplyScalar(2.4),transparent:!0});for(let r of e)n.add(new ne(r,s));ln.add(n),Sh.push({G3:n,m:s,t:0,hit:t})}function eb(i){for(let t=Sh.length;t--;){let e=Sh[t];e.t+=i;let n=Math.min(1,e.t/.26),s=n*n,r=Math.max(0,(e.t-.26)/.3),a=xn();a.z+=1.1,e.G3.position.lerpVectors(Fe().add(Ot(0,.9,.3)),a,s),e.G3.scale.setScalar(Ie(.35,1.5,s)*(1+r*1.1)),e.G3.lookAt($t.position),e.G3.rotateZ((1-s)*5),e.m.opacity=1-r,n>=1&&e.hit&&(e.hit(),e.hit=null),r>=1&&(ln.remove(e.G3),e.m.dispose(),Sh.splice(t,1))}}function w0(i){if(!v.on||v.over||v.rush>0||v.hurt>0||v.dg&&!kh())return;let t=pr[i],e=v.mk,n=e&&e.k===i&&!Jn();di(""),v.miss=0,v.last=0,v.combo++,v.rep=v.lastT===i?v.rep+1:0,v.lastT=i;let s=Math.max(.35,.75**v.rep),r=Bn.reduce((l,c)=>l+v.lv[c],0)/4,a=v.atk*t.v*(1+.118*r)*(n?1.25:1)*s*(Jn()?.4:1)*Math.max(1,Ih())*(1+Math.min(.6,v.combo*.012)),o=t.v>5;n&&e.n++,Wn(t.move+"\uFF01",t.color,.9),Nt.charge(i==="star"?3:2),Fs(i==="sq"?"leg":i==="star"?"head":"arm",!0),tb(i,()=>{if(!v.on||v.over)return;let l=xn();l.z+=.9,Nt.hit(o?3:2),(i==="star"||i==="sq")&&Nt.boom(),De=Math.max(De,.2+t.v*.035),os=1,Oo(.05+t.v*.006),En(30+t.v*6),o&&Gn(.12+t.v*.022,t.color),Rt.spark(l,t.color,30+t.v*11,5+t.v*.5,.2,.7,4),Rt.ring(l,t.color,2+t.v*.35,.4,!1,$t),nt.kx+=.2+t.v*.1,s<.6&&ze(l.clone().add(Ot(0,.9,0)),"\u304A\u306A\u3058 \u308F\u3056\u306F \u304D\u304B\u306A\u304F\u306A\u308B\uFF01","tip"),v.gauge+=n?.03:0,Ns(a,"big"),!v.over&&(n&&v.mk===e&&(v.open=0,nd(l,t.color)),v.gauge>=1&&id())})}function Ph(i){if(!v.on||v.over||v.dg&&!kh()||v.hurt>0)return;if(v.rush>0){E0();return}let t=gn[i],e=Ds(i),n=v.mk,s=n&&n.k===i&&!Jn(),r=xn();if(r.z+=.9,v.last=i==="hold"?9:0,di(""),v.miss=0,i==="tap"){if(v.eng<.6)return;Fs("arm",!1)}v.combo++;let a=s&&++n.n>=n.need,o=Gt.elT===i,l=i==="tap"&&Sa(),c;i!=="tap"&&(v.rep=v.lastT===i?v.rep+1:0,v.lastT=i);let h=i==="tap"?1:Math.max(.3,.7**v.rep),d=(s?1.4:.7)*(o?v.ctr>0?1.5:1.9:1)*(l?2:1)*h*(v.stun>0?1.25:1)*(Jn()?.25:1);if(h<.6?ze(xn().add(Ot(0,Gt.height*.6,0)),"\u304A\u306A\u3058 \u308F\u3056\u306F \u304D\u304B\u306A\u304F\u306A\u308B\uFF01","tip"):(o||l&&i!=="tap")&&ze(xn().add(Ot(0,Gt.height*.6,0)),l?"\u30C1\u30E3\u30F3\u30B9\uFF01":"\u3088\u308F\u3066\u3093\uFF01","wk"),i==="tap")c=v.atk*(.4+.055*e),Nt.strike("arm",v.combo,a),r.x+=(Math.random()-.5)*.9,r.y+=(Math.random()-.5)*.9,Rt.spark(r,t.color,12,4.5,.13,.35,5),Rt.ring(r,t.color,1,.18,!1,$t),Oo(.02);else{if(c=v.atk*(2.3+.28*e),ze(Fe().add(Ot(0,1,0)),t.move+"\uFF01","tx"),De=Math.max(De,.35),os=Math.max(os,.5),En(35),Oo(.05),i==="zig"){Fs("head",!0),Nt.counter(),Gn(.28,"#fff6b0");for(let f=0;f<3+Math.min(4,e);f++)setTimeout(()=>ib(xn().add(Ot((Math.random()-.5)*1.6,0,.5))),f*60)}if(i==="circ"){c*=1.3,Fs("tail",!0),v.spin=12.566,Nt.swing();for(let f=0;f<90;f++){let p=f*.42,_=.35+f*.014,m=Ot(nt.pos.x+Math.cos(p)*_,.1+f*.032,nt.pos.z+Math.sin(p)*_);Rt.spark(m,t.color,1,1.2,.24,.8,-1)}Rt.ring(Ot(r.x,.08,r.z-.9),t.color,4,.5,!0),nt.sqV+=9}i==="hold"&&(Nt.boom(),Gn(.3,"#d9c2ff"),at.mouthOpen=1,ui.t=0,ui.w=.5+Math.min(.6,e*.08),v.recoil=.5,c*=1.35,Rt.spark(r,t.color,90,8,.22,.7,3),Rt.ring(r,t.color,4,.45,!1,$t))}v.gauge+=a?.02:0,nt.kx+=i==="tap"?.08:.5;let u=ut("combo");u.textContent=v.combo>2?v.combo+" \u30B3\u30F3\u30DC":"",Ns(Ih()*c*d*(1+Math.min(.6,v.combo*.012))*(a?1.3:1),i==="tap"?a||v.ctr>0?"big":"sm":"big"),!v.over&&(a&&(i==="circ"&&(v.open=0),nd(r,t.color)),v.gauge>=1&&id())}var nb=new an({color:new Et(5,4.2,1.4),transparent:!0});function ib(i){let t=[];for(let s=0;s<=9;s++)t.push(Ot(i.x+(s===9?0:(Math.random()-.5)*.9),6-s*.6,i.z+(Math.random()-.5)*.3));let e=new vs(new Oi(t,!1,"catmullrom",0),30,.045,5),n=new ne(e,nb);ln.add(n),Rt.spark(i,"#fff3a0",14,5,.17,.4,5),setTimeout(()=>{ln.remove(n),e.dispose()},130)}var ui={t:9,w:.5,m:new ne(new xs(1,1,1,20,1,!0).rotateX(Math.PI/2),new an({color:new Et(2.2,1.2,4.5),transparent:!0,blending:Mi,depthWrite:!1,side:on}))};ui.m.visible=!1;ln.add(ui.m);function sb(i){ui.t+=i;let t=ui.t/.42,e=t<1;if(ui.m.visible=e,!e)return;let n=Fe().add(Ot(0,.25,-.3)),s=xn(),r=ui.w*Math.sin(Math.min(1,t*1.6+.2)*3.14)+.02;ui.m.position.lerpVectors(n,s,.5),ui.m.lookAt(s),ui.m.scale.set(r,r,n.distanceTo(s)+.6),ui.m.material.opacity=1-t*.5}function Fs(i,t){let e=at.limb;i==="arm"?(v.side*=-1,e[v.side>0?"armR":"armL"]=1.7,v.yaw=v.side*.5):i==="leg"?(e[v.side>0?"legR":"legL"]=2,v.hop=.55,v.tiltV=-.35):i==="tail"?(e.tail=-1.6,v.spin=6.283):(e.head=1.5,v.tiltV=t?.95:.6,v.hop=.3),at.mouthOpen=1,Q.sqV+=3}function Ns(i,t){i=Math.max(1,Math.round(i*(.9+Math.random()*.2))),v.eHp-=i,v.tut>=0&&(v.eHp=Math.max(v.eHp,v.eMax*.35),v.gauge=0);let e=xn();e.y+=Gt.height*.2,ze(e,i,t),nt.hit=1,nt.sqV-=t==="big"?9:3,ya(),v.eHp<=0&&!v.over?ub():!v.wk&&Sa()&&(v.wk=1,Wn("\u3088\u308F\u3063\u3066\u304D\u305F\uFF01","#ff7a4a",1,"\u308C\u3093\u3060\u3067 \u3068\u3069\u3081\uFF01"),v.rush<=0&&ls())}function id(){zh(),v.rush=3,v.n=0,v.stun=0,Gn(.6,"#8fe6ff"),Nt.rare(),Wn(bn[V.sp].move+"\uFF01","#35c6f0",1.3,"\u3059\u304D\u306B \u3046\u3054\u304B\u305B\uFF01"),De=.3,at.mouthOpen=1,cs(.3,.35),v.mk=null,v.charge=0}function E0(){let i=xn();i.x+=(Math.random()-.5)*1.3,i.y+=(Math.random()-.5)*Gt.height*.6,i.z+=.9,v.n++,Fs(Bn[v.n%4],!1),v.spin=v.n%4===3?6.283:v.spin,v.combo++,Nt.flurry(v.n),Rt.spark(i,v.n%2?"#7fe6ff":"#ffd23c",9,5,.15,.4,4),v.n%3===0&&Rt.ring(i,"#bff4ff",1.5,.22,!1,$t),De=Math.max(De,.12),En(8),ut("combo").textContent=v.combo+" \u30B3\u30F3\u30DC",Ns(v.atk*.5,"sm")}function rb(){v.rush=0,v.gauge=0,v.next=.8,Fs("head",!0);let i=xn();Gn(.5,"#ffe9a8"),Nt.hit(3),Nt.boom(),De=.6,os=1,cs(.3,.3),Rt.spark(i,"#ffd23c",110,9,.24,.9,4),Rt.ring(i,"#ffe9a8",5,.5,!1,$t),nt.kx+=1,v.stun=.9,Ns(v.atk*(2.4+v.n*.04),"big"),v.over||ls()}function zh(){v.ctr=0,ut("ctr").style.display="none",ut("mark").style.display=ut("demo").style.display=ut("skip").style.display="none",v.st="idle",v.act=null,nt.red=0,ut("warn").style.display="none";for(let i of v.shots)ln.remove(i.m);v.shots=[]}function ab(){let i=Gt.def.atk,t=v.kind=i[v.ai++%i.length];v.st="tele",v.teleM=v.tele=Math.max(.78,1.25-V.stage*.035),nt.red=1,v.need=t==="wave"?"U":"S",Nt.tele(v.need),ze(xn().add(Ot(0,Gt.height*.62,0)),"\uFF01","bad big"),J.id!==null&&J.still>.05&&zo();let e=ut("warn");if(fe["d"+v.need]){e.style.display="none";return}e.className=v.need,ut("wt").textContent=G1[v.need],e.style.display="grid",T0(),cs(.4,1.1)}function T0(){let i=Fe(),[t,e]=Us(i),n=ut("warn");n.style.left=Vn(t,130,innerWidth-130)+"px",n.style.top=Math.min(e,innerHeight-(innerHeight<520?250:335))+"px"}function ob(){v.st="act",ut("warn").style.display="none",v.act={k:v.kind,t:0,from:nt.pos.clone(),hit:!1,n:0,max:Gt.def.boss?3:V.stage>2?2:1},v.kind==="rush"&&(Nt.roar(Gt.def.boss),Nt.swing())}function wh(i,t){if(v.over)return!1;let e=v.dg;if(e&&e.t<e.d*.92&&e.dir===(i==="U"?"up":"side")){e.won=!0,fe["d"+i]||(fe["d"+i]=1,Ci());let o=e.t<v.ag.see;return v.gauge+=o?.34:.17,o?(Wn("\u307F\u304D\u3063\u305F\uFF01","#35c6f0",.9),Nt.counter(),Gn(.35,"#bff4ff"),cs(.22,.55),v.perfect=!0,En([20,20,60]),Rt.ring(Fe(),"#8ff0ff",3.2,.45,!1,$t),Rt.spark(Fe(),"#8ff0ff",40,5,.16,.6,2),os=.6):(ze(Fe().add(Ot(0,.9,0)),"\u304B\u308F\u3057\u305F\uFF01","tx"),Nt.orb(7)),ya(),!1}let s=e&&e.dir==="back",r=Math.round(v.hitP*(s?v.ag.guard:1)*(.9+Math.random()*.2));v.pHp-=r,ze(Fe(),r,"bad"),s&&ze(Fe().add(Ot(0,.7,0)),"\u30AC\u30FC\u30C9\uFF01","tx"),Qe.drawing&&ze(Fe().add(Ot(0,1.4,0)),"\u3068\u304E\u308C\u305F\uFF01","bad"),Qe.cancel(),Ma(),v.got=1,v.ctr=0,v.gauge=Math.max(0,v.gauge-.15),v.combo=0,ut("combo").textContent="",v.hurt=s?.2:.5,v.eng=0,v.last=9,Nt.hurt(),De=s?.25:.55,Oo(.08),Q.sqV-=9,Q.jig.z+=.5,En(70),Rt.spark(t||Fe(),"#ff6a3a",36,6,.18,.5,6);let a=ut("vig");return a.style.transition="none",a.style.opacity=s?.4:.85,a.offsetWidth,a.style.transition="opacity .5s",a.style.opacity=0,ya(),v.pHp<=0?db():s||ze(Fe().add(Ot(0,1.1,0)),{S:"\u3088\u3053\u304C \u305B\u3044\u304B\u3044",U:"\u30B8\u30E3\u30F3\u30D7\u304C \u305B\u3044\u304B\u3044"}[i],"tip"),!0}var Ih=()=>v.ctr>0?kh()?(v.dg.told||(v.dg.told=!0,ze(Fe().add(Ot(0,.9,0)),"\u304F\u3046\u3061\u3085\u3046 \u3053\u3046\u3052\u304D\uFF01","tx")),v.ctrX*1.2):v.ctrX:.6;function e0(i,t){t+=Math.min(.8,.05*(v.lv.back||0)),v.ctr=v.ctrM=t,v.ctrX=i,ut("ctrT").textContent=`\u30AB\u30A6\u30F3\u30BF\u30FC\uFF01 ${i}\u3070\u3044`,ut("ctr").style.display="block",ut("ctr").className=i>2.5?"big":"",Nt.charge(i>2.5?3:2),Rt.ring(Fe(),"#ffd23c",i>2.5?3.4:2.4,.35,!1,$t),Rt.spark(Fe(),"#ffd23c",40,5,.16,.6,2),Q.sqV+=4}function Cf(){let i=v.got;v.got=0,v.st="idle",v.act=null,nt.red=0,nt.arms=0;let t=V.stage;if(v.perfect)v.perfect=!1,v.chain=0,v.stun=1.8,v.open=2.8,e0(3,2.8),v.next=1;else if(t>=3&&v.chain<(t>=20?2:1)&&Math.random()<Math.min(.55,.25+t*.01)){v.chain++,v.open=0,v.next=.25,ze(xn().add(Ot(0,Gt.height*.5,0)),"\u308C\u3093\u305E\u304F\uFF01","bad");return}else v.chain=0,v.open=i?0:2,v.next=Math.max(.8,1.7-t*.03)+Math.random()*.7,i||(e0(2,2),v.next=Math.max(v.next,1.9));Sa()||ls()}var n0=()=>nt.home.x,Mh=()=>Ot(nt.pos.x,Gt.height*.95,nt.pos.z+.6),A0=new Qi(.3,3);function lb(i){let t=nt.home;if(v.stun>0){v.stun-=i*Lh(),nt.lean=Math.sin(Te*9)*.12,nt.red=0,Math.random()<.3&&Rt.spark(xn().add(Ot(0,Gt.height*.55,0)),"#ffe9a8",1,1.5,.12,.5,0);return}if(v.st==="idle"){v.tut<0&&(v.next-=i*Lh()),nt.pos.lerp(Of.copy(t),1-Math.exp(-i*8)),v.next<=0&&v.rush<=0&&ab();return}if(v.st==="tele"){v.tele-=i,T0();let n=1-v.tele/v.teleM,s=Math.min(1,n*3.2),r=Math.sin(Te*55)*.025*n;v.need==="U"?(nt.crouch=Ie(nt.crouch,.4,.2),nt.arms=Ie(nt.arms,-.7,.16),nt.pos.x=t.x+r,Math.random()<.5&&Rt.spark(Ot(nt.pos.x+(Math.random()-.5)*2.4,.08,nt.pos.z+.4),"#d09a68",1,1.6,.2,.5,3,1)):(nt.roll=Ie(nt.roll,Math.sin(Te*16)*.13,.3),nt.turn=Ie(nt.turn,0,.17),nt.lean=Ie(nt.lean,-.35,.17),nt.armS=Ie(nt.armS,1,.2),nt.pos.x=Ie(t.x,n0(),Os.io(s))+r,nt.pos.z=t.z-s*(v.kind==="rush"?.6:.1),v.kind==="shot"?Rt.gather(Mh(),Gt.def.glow,2,.8):Math.random()<.5&&Rt.spark(Mh(),"#ff6a3a",1,.6,.2,.35,0)),ut("warn").classList.toggle("now",v.tele<.32),v.tele<=0&&ob();return}let e=v.act;if(e.t+=i,e.k==="rush"){let n=ri.copy(va()).setY(0);if(n.z+=.2,nt.turn*=.88,nt.roll=Ie(nt.roll,0,.25),nt.armS=Ie(nt.armS,e.t<.3?-.5:0,.3),e.t<.3){let s=(e.t/.3)**2;nt.pos.lerpVectors(e.from,n,s),nt.lean=Ie(-.4,.55,s),Rt.spark(Ot(nt.pos.x,.1,nt.pos.z),"#c98a5a",2,2,.2,.5,2),!e.hit&&s>.62&&(e.hit=!0,wh(v.need))}else e.t<.5?nt.lean*=.85:e.t<.95?(nt.pos.lerpVectors(n,t,Os.io((e.t-.5)/.45)),nt.lean*=.9,nt.arms=0):Cf()}else if(e.k==="wave")if(nt.crouch=Ie(nt.crouch,e.t<.42?-.25:0,.35),e.t<.42)nt.pos.y=Math.sin(e.t/.42*Math.PI)*1.5,nt.arms=1;else{if(!e.land){e.land=!0,nt.pos.y=0,nt.sqV-=11,nt.arms=-.6,De=.5,Nt.boom();let s=Ot(nt.pos.x,.08,nt.pos.z);Rt.ring(s,"#ff8a3a",7.5,.75,!0),Rt.ring(s,"#ffe0a0",6,.75,!0),Rt.spark(s,"#c98a5a",60,7,.24,.8,9,.2)}!e.hit&&e.t>.42+.2&&(e.hit=!0,wh("U")),e.t>.42+.6&&Cf()}else{if(e.n<e.max&&e.t>e.n*.95){e.n++;let n=new ne(A0,new an({color:new Et(Gt.def.glow).multiplyScalar(2.6)}));ln.add(n),v.shots.push({m:n,t:0,from:Mh(),need:v.need}),nt.armS=-.6,nt.sqV+=5,Nt.swing()}{let n=e.n<e.max?1:0;nt.armS=Ie(nt.armS,n,.14),nt.roll=Ie(nt.roll,0,.16),nt.turn=Ie(nt.turn,0,.16),nt.pos.x=Ie(nt.pos.x,Ie(t.x,n0(),n),.14),n&&Rt.gather(Mh(),Gt.def.glow,1,.7)}e.n>=e.max&&!v.shots.length&&Cf()}for(let n of[...v.shots]){n.t+=i/.52;let s=va();s.y=.8,n.m.position.lerpVectors(n.from,s,n.t),n.m.position.y+=Math.sin(n.t*3.14)*.5,n.m.scale.setScalar(1+Math.sin(Te*40)*.12),Rt.spark(n.m.position,Gt.def.glow,2,.7,.2,.35,0),!n.hit&&n.t>.93&&(n.hit=!0,wh(n.need,n.m.position)&&(n.t=9)),n.t>1.35&&(ln.remove(n.m),v.shots.splice(v.shots.indexOf(n),1))}}function cb(i){let t=va(),e=nt.home.clone().lerp(t,.42),n=W1();e.y=t.y,e.addScaledVector(n,-.85),v.last+=i,v.cool-=i,v.dgCool-=i,v.hurt=Math.max(0,v.hurt-i);let s=v.rush>0||v.last<.38?1:0;v.eng+=(s-v.eng)*(1-Math.exp(-i*(s?15:7))),v.last>1.6&&(v.combo=0,ut("combo").textContent=""),Q.pos.lerpVectors(t,e,v.eng);let r=0;if(v.dg){let a=v.dg;a.t+=i;let o=Math.min(1,a.t/a.d),l=Math.sin(o*Math.PI);a.dir==="side"?(Q.pos.addScaledVector(n,a.s*(1.2+a.d*1.6)*Math.min(1,l*1.25)),a.y=l*.35+a.y0*(1-o),Q.pos.y+=a.y,r=a.s*Os.io(o)*6.283):a.dir==="up"?(a.y=Math.pow(Math.max(0,l),1-.9*v.ag.fly)*Math.min(2.9,1+a.d*1.8,Math.max(.9,3.5-at.info.H*Q.scale))+a.y0*(1-o),Q.pos.y+=a.y):Q.pos.z+=l*.9,Math.random()<.8&&Rt.spark(Fe(),"#9fe8ff",2,.8,.2,.3,0),o>=1&&(v.dg=null,v.dgCool=.06,Q.sqV-=4)}v.hop=Math.max(0,v.hop-i*2.6),v.yaw*=Math.exp(-i*10),v.tiltV=(v.tiltV||0)*Math.exp(-i*9),v.spin=Math.max(0,v.spin-i*34),Q.pos.y+=Math.sin(Math.min(1,v.hop*2)*Math.PI*.5)*v.hop*1.1,v.recoil=Math.max(0,(v.recoil||0)-i),Q.pos.z+=v.recoil*.8,v.hurt>0&&(Q.pos.z+=Math.sin(v.hurt/.5*Math.PI)*.8),Q.yaw=y0+v.yaw+v.spin,Q.tilt=v.tiltV+(v.eng-(v.pe||0))*2-(v.hurt>0?.5*v.hurt:0),v.pe=v.eng,Q.roll=r}var Lh=()=>Qe.drawing&&J.id!==null?.35:1;function hb(i){if(v.over){Qe.cancel(),Ma();return}if(Qe.live&&(Qe.t+=i,Ma()),eb(i),v.t+=i,v.slowHud=(v.slowHud||0)+i,v.rush>0&&(v.rush-=i,ya(),v.rush<=0&&rb()),!v.over&&(cb(i),lb(i),v.ctr>0?(Jn()||(v.ctr-=i*Lh()),ut("ctrB").style.transform=`scaleX(${Vn(v.ctr/v.ctrM,0,1)})`,Math.random()<.5&&Rt.spark(Fe().add(Ot((Math.random()-.5)*1.2,-.4,(Math.random()-.5)*1.2)),"#ffd23c",1,.6,.15,.6,-2,1),v.ctr<=0&&(ut("ctr").style.display="none")):ut("ctr").style.display="none",v.open>0&&!Jn()&&(v.open-=i*Lh()),v.mk?.life&&!Jn()&&(v.mk.life-=i)<=0&&(v.lastSh=v.brk,v.open=0,ls()),v.mk)){let t=v.mk;t.spin&&!Jn()&&v.stun<=0&&(t.a+=t.spin*i,t.p=b0(t.a)),Fo()}}async function ub(){v.over=!0,v.on=!1,zh(),di(""),as(0);let i=xn(),t=Gt.def.glow;v.rush=0,v.gauge=Math.min(.5,v.gauge),cs(.22,.7),Gn(.8),Nt.hit(3),De=.5,En([60,40,120]),await gr(.28),Gt.group.visible=!1,Nt.boom(),De=.75,Rt.burst(i,Gt.def.body().prims[0].col,60),Rt.spark(i,t,190,10,.3,1.3,5),Rt.spark(i,"#fff0c0",60,6,.2,1.6,2),Rt.ring(i,t,6,.7,!1,$t),Rt.ring(Ot(i.x,.07,i.z),"#ffd0a0",7,.8,!0),at.mouthOpen=1;let e=va(),n=Q.pos.clone();Ai(.4,l=>{Q.pos.lerpVectors(n,e,l),Q.tilt*=.8,Q.roll*=.8});let s=b1(Gt.def.boss);await gr(.45),Wn("\u3052\u304D\u306F\uFF01","#ffd23c",1.3),Nt.win(),da("calm"),We("battle",!1);let r=Array.from({length:16},(l,c)=>{let h=new ne(A0,fb);h.scale.setScalar(.42),ln.add(h);let d=Ot(i.x+(Math.random()-.5)*4.5,.25,i.z+Math.random()*3);return{m:h,e:d,d:.55+c*.055}}),a=Q.yaw;Wi(.25,.18,Bo(6.6,4),e.x,1.15,e.z-.2,3.2);let o=0;await Ai(1.9,l=>{let c=l*1.9;Q.yaw=Ie(a,6.283+.25,Math.min(1,l*2.2)),Q.pos.y=e.y+Math.abs(Math.sin(l*12.57))*.5*(l>.25?1:0),r.forEach((h,d)=>{if(!h.x){if(c<.5){let u=c/.5;h.m.position.lerpVectors(i,h.e,u),h.m.position.y+=Math.sin(u*3.14)*1.8}else if(c>h.d){let u=Math.min(1,(c-h.d)/.3);h.m.position.lerpVectors(h.e,Fe(),u*u),u>=1&&(h.x=1,ln.remove(h.m),Nt.orb(o++),Rt.spark(Fe(),"#9dff6a",6,3,.13,.4,2),Q.sqV+=2)}}})},Os.lin),r.forEach(l=>ln.remove(l.m)),V.exp+=s,ze(Fe().add(Ot(0,1,0)),`\u3051\u3044\u3051\u3093\u3061 +${s}`,"exp"),Nt.charge(3),await gr(.7),v.resolve(!0)}var fb=new an({color:new Et(.9,3.2,.5)});async function db(){v.over=!0,v.on=!1,zh(),as(0),di(""),cs(.3,.6),da("calm"),Nt.lose(),at.openT=0,at.mouthOpen=.6;let i=Q.pos.y,t=Q.tilt,e=va();await Ai(.8,n=>{Q.roll=n*1.5,Q.tilt=t*(1-n),Q.pos.y=Ie(i,e.y*.65,n)},Os.in),await gr(.6),v.resolve(!1)}function i0(){let i=[$n.position.clone(),$t.position.clone(),$t.quaternion.clone(),$t.aspect],t=wn.getSize(new rt),e=wn.getPixelRatio(),n=Math.max(at.info.H,at.info.W)*Q.scale,s=Fe();Gt&&(Gt.group.visible=!1),$n.rotation.set(0,0,0),at.openT=at.open=1,at.face(1,!1),wn.setPixelRatio(1),wn.setSize(240,240,!1),$t.aspect=1,$t.position.set(s.x+.9,s.y+.5,s.z+n*1.75),$t.lookAt(s),$t.updateProjectionMatrix(),wn.render(ln,$t);let r=xr.toDataURL("image/jpeg",.8);return wn.setPixelRatio(e),wn.setSize(t.x,t.y,!1),$t.position.copy(i[1]),$t.quaternion.copy(i[2]),$t.aspect=i[3],$t.updateProjectionMatrix(),Gt&&(Gt.group.visible=!0),r}var pb=["stage","lv","power","mat","exp","parts","sh","tech","birth","sp","age","name","id"];function Pf(){fe.run=Object.fromEntries(pb.map(i=>[i,V[i]])),Ci()}function R0(){Object.assign(V,structuredClone(fe.run)),V.parts.back===void 0&&(V.parts.neck=0,V.parts.back=["dragon","akuma","bird"].includes(V.sp)?V.parts.arm:0,V.sh.neck=[0,0],V.sh.back=[0,0]),at.reset();for(let i of kn)at.stT[i]=at.st[i]=fi(i);Bs(!0),at.ch=at.chT,at.dr=at.drT,at.box=at.boxT,at.setGrow(V.parts,!0);for(let i of[at.mat,at.lidMat])oa(i,Mn[V.mat],1,Zf())}function mb(){let i={id:V.id,n:V.name,i:V.shot,s:V.stage,l:V.lv,m:V.sp==="egg"?"\u3075\u308F\u3075\u308F":Mn[V.mat].name,t:ba()},t=fe.zukan.findIndex(e=>e.id&&e.id===V.id);t>=0&&fe.zukan.splice(t,1),fe.zukan.unshift(i),fe.zukan.length=Math.min(fe.zukan.length,24)}async function gb(i){at.measure();let t=bn[V.sp];i&&(V.name=Km[Math.floor(Math.random()*Km.length)]);let e=i||V.shownAge!==V.age;V.shownAge=V.age,Q.yawT=null,Q.yaw=Math.atan2(Math.sin(Q.yaw),Math.cos(Q.yaw));let n=Q.yaw;if(Wi(.2,.05,Bo(5.4,3.5),0,Q.pos.y,0,5),await Ai(.45,s=>{Q.yaw=n*(1-s)}),!e){V.shot=i0();return}for(let s=0;s<3;s++)Q.sqV+=4+s*3,De=.08+s*.06,Nt.stamp(),Rt.spark(Q.pos,"#ffd890",14,4,.12,.5,5),await gr(.2-s*.04);at.openT=1,at.open=1,at.mouthOpen=1,Gn(.9),De=.45,V.sp==="egg"?Nt.piyo():Nt.roar(!1),Nt.rare(),Rt.ring(Q.pos,"#ffe9a8",5,.6,!1,$t),Rt.spark(Q.pos,"#ffd23c",110,8,.2,1,4),En([30,30,100]),Wn(V.name,"#ffd23c",1.6,V.sp==="egg"?"\u3072\u3088\u3053":`${Mn[V.mat].name}\u306E ${ba()}`),await gr(1.5),at.mouthOpen=.2,V.shot=i0()}var If=!1;async function Hh(i){if(If)return;If=!0,Nt.tap(),We("ask",!1),v.gauge=0;let t=!!i||!fe.run,e;for(t?(V.stage=0,V.id=Date.now(),V.shownAge=-1):(R0(),V.shownAge=V.age);await P1(t),await gb(t),t=!1,Pf(),mb(),Ci(),e=await Y1(),!!e;)V.stage++,V.stage>fe.best&&(fe.best=V.stage,Ci()),Pf(),await xb();V.exp+=5,Pf(),We("battle",!1),ut("rTitle").textContent="\u304A\u3057\u3044\uFF01",ut("rImg").src=V.shot,ut("rName").textContent=V.name;let n=Xf.find(s=>V.lv<s);ut("rInfo").textContent=`${V.stage}\u305F\u3044 \u3052\u304D\u306F\u30FBLv.${V.lv} ${ba()}`+(n?`
\u3064\u304E\u306E \u3057\u3093\u304B\u306F Lv.${n}`:""),ge="result",We("result"),If=!1}async function xb(){let i=Q.pos.clone(),t=Q.scale,e=Q.yaw%6.283;ge="move",await Ai(.7,n=>{Q.pos.lerpVectors(i,Ot(0,.95-at.info.bottom,0),n),Q.pos.y+=Math.sin(n*3.14)*1.4,Q.scale=Ie(t,1,n),Q.yaw=e*(1-n),Q.tilt*=.9,Q.roll*=.9,Nh.pedestal.position.y=-1.3*(1-n)})}var Tn=(i,t)=>ut(i).addEventListener("click",()=>{vh(),t()});Tn("play",()=>Hh(!1));Tn("again",()=>Hh(!1));Tn("fresh",()=>{Nt.tap(),We("ask")});Tn("askY",()=>Hh(!0));Tn("askN",()=>{Nt.tap(),We("ask",!1)});Tn("toTitle",()=>{Nt.tap(),a0()});Tn("done",()=>{dt.on&&ge==="sculpt"&&(Nt.tap(),dt.resolve())});Tn("round",L1);Tn("goal",()=>{Nt.tap(),f0()});Tn("pickX",()=>{Nt.tap(),fe.goal="",Ci(),We("pick",!1),Kf()});for(let i of ut("parts").children)i.addEventListener("click",()=>{vh(),dt.on&&(Nt.tap(),ko(i.dataset.p))});Tn("snd",()=>{let i=ut("snd").classList.toggle("off");Zm(i)});Tn("zukanBtn",()=>{Nt.tap(),ut("spl").replaceChildren(...Object.keys(bn).slice(1).map(t=>{let e=document.createElement("span"),n=fe.sp.includes(t);e.className=n?"":"no";let s=document.createElement("b"),r=document.createElement("small");s.textContent=n?bn[t].name:"\uFF1F\uFF1F\uFF1F";let a=Object.entries(bn[t].r).sort((o,l)=>l[1]-o[1]).map(([o])=>ha[o]);return r.textContent=a.length>1?a.join("\uFF0B"):a[0]+" \u3060\u3051",e.append(s,r),e})),ut("mats").replaceChildren(...Mn.map(t=>{let e=document.createElement("span"),n=fe.mats.includes(t.id);return e.textContent=n?t.name:"\uFF1F\uFF1F\uFF1F",e.className=n?"":"no",e}));let i=fe.zukan.map(t=>{let e=document.createElement("div"),n=new Image,s=document.createElement("b");return n.src=t.i,n.alt="",s.textContent=t.n,e.append(n,s,`${t.m}\u30FB${t.t}\u30FB${t.s}\u305F\u3044`),e});if(!i.length){let t=document.createElement("p");t.textContent="\u3064\u304F\u3063\u305F \u30E2\u30F3\u30B9\u30BF\u30FC\u304C \u3053\u3053\u306B \u306A\u3089\u3076\u3088",i.push(t)}ut("zList").replaceChildren(...i),We("zukan"),We("title",!1)});Tn("wazaBtn",()=>{Nt.tap(),We("waza"),We("title",!1)});Tn("wClose",()=>{We("waza",!1),We("title")});Tn("reTut",()=>{fe.tut=0,Ci(),We("waza",!1),Hh(!1)});Tn("skip",()=>{v.tut>=0&&v.on&&S0()});Tn("zClose",()=>{We("zukan",!1),We("title")});var Hf=!1;document.addEventListener("visibilitychange",()=>{Hf=document.hidden,$m(Hf),Dh=performance.now()});var Dh=performance.now(),Lf=0,Df=0,s0=new qn;function sd(i){Jm(),bh>0&&(bh-=i,bh<=0&&(Nf=1)),U1(i);let t=i*Nf;Th>0&&(Th-=i,t=0),Te+=t,Qc.value=Te;for(let f of[...Uf]){f.t+=t;let p=Math.min(1,f.t/f.d);f.f(p),p>=1&&(Uf.delete(f),f.r())}ge==="sculpt"&&dt.on&&((dt.chk=(dt.chk||0)+t)>.12&&(dt.chk=0,at.measure(),_a(),Wi(...Jf(),3)),Rh(),(J.id===null||J.onClay)&&(Q.yaw+=(Q.yawT-Q.yaw)*(1-Math.exp(-t*7))),V.exp<=0&&!dt.rounding?(dt.done+=t,dt.done>1.6&&dt.resolve()):dt.done=0),ge==="title"&&(Q.yaw=Math.sin(Te*.7)*.55,at.measure&&Rh()),ge==="battle"&&hb(t),Q.sqV+=(-Q.sq*190-Q.sqV*11)*t,Q.sq=Vn(Q.sq+Q.sqV*t,-.35,.3),Q.jig.multiplyScalar(.86);let e=Q.scale,n=Math.sin(Te*3)*.012,s=1+Q.sq+n,r=1/Math.sqrt(s),a=at.info.bottom;$n.position.copy(Q.pos),$n.position.y+=a*e*(1-s),$n.position.x+=Q.jig.x,$n.position.z+=Q.jig.z,$n.scale.set(e*r,e*s,e*r),s0.set(Q.tilt,Q.yaw,Q.roll,"YXZ"),$n.rotation.copy(s0);{let f=1-Math.exp(-i*7),p=Zf();oa(at.mat,Mn[V.mat],f,p),oa(at.lidMat,Mn[V.mat],f,p)}let o=ge==="battle"&&v.rush>0?1:0,l=o*(.5+.5*Math.sin(Te*22))*.35;{let f=at.limb,p=Math.exp(-t*11),_=ge==="battle"?1:ge==="sculpt"?0:.6,m=Te*(ge==="battle"?7:3);for(let S in f)f[S]*=p;let x=(S,b)=>{f[S]+=b*_*(1-p)};x("armR",Math.sin(m)*.3+.15),x("armL",-Math.sin(m)*.3+.15),x("legR",-Math.sin(m)*.16),x("legL",Math.sin(m)*.16),x("tail",Math.sin(m*.6)*.55),x("head",Math.sin(m*.5)*.1),ge==="battle"&&v.rush<=0&&v.last>.2&&(at.mouthOpen*=.9)}if(at.mat.userData.u.uFlash.value.setRGB(l*.2,l*.8,l),ge==="battle"&&v.ctr>0){let f=.16+.12*Math.sin(Te*20);at.mat.userData.u.uFlash.value.setRGB(f,f*.7,0)}if(at.lidMat.userData.u.uFlash.value.copy(at.mat.userData.u.uFlash.value),at.update(Te,!0,i),ga.update(t,Te,ge==="title"?{head:3,arm:3,leg:3,tail:3,back:fe.run?Ri("back"):3}:Fh(),v.dg||v.rush>0?1:0),ga.skin.color.set(V.sp==="akuma"?"#2a0f3a":Mn[V.mat].b).multiplyScalar(V.sp==="akuma"?1:.6),Gt){if(nt.sqV+=(-nt.sq*170-nt.sqV*10)*t,nt.sq=Vn(nt.sq+nt.sqV*t,-.35,.3),nt.hit=Math.max(0,nt.hit-t*5),ge!=="battle"||v.st==="idle"){nt.lean*=.9;for(let M of["crouch","roll","turn","armS"])nt[M]*=.86}nt.kx*=Math.exp(-t*7);let f=Gt,p=Math.sin(Te*2.2),_=(1+nt.sq+p*.018)*(1-nt.crouch),m=1/Math.sqrt(_);f.group.scale.set(m,_,m),f.group.position.copy(nt.pos),f.group.position.z-=nt.hit*.12+nt.kx,nt.red&&(f.group.position.x+=Math.sin(Te*60)*.03),f.group.rotation.set(nt.lean,Math.atan2($n.position.x-nt.pos.x,$n.position.z-nt.pos.z)*.8+nt.turn,nt.roll),f.arms.forEach((M,R)=>{let w=R?-1:1,g=ge==="battle"?nt.armS:0;M.rotation.set(-(nt.arms+g*1.5)*1.5+Math.sin(Te*2.2+R)*.1,0,w*(nt.arms*.35+g*.5+Math.sin(Te*2.2+R*2)*.07))}),f.wings.forEach((M,R)=>{M.rotation.y=(R?-1:1)*(Math.sin(Te*3)*.3+nt.arms*.3),M.rotation.z=(R?-1:1)*Math.sin(Te*3)*.15});let x=nt.hit*.55,S=nt.red*(.16+.14*Math.sin(Te*24));f.mat.userData.u.uFlash.value.setRGB(x+S,x*.9+S*.1,x*.8);let b=(Te+1)%4.3<.13?0:.8;f.eyes.forEach(M=>M.userData.lid(b,M.userData.side))}if(Kt.on){(Kt.hud=(Kt.hud||0)+i)>.12&&(Kt.hud=0,_a()),Kt.wob*=Math.exp(-i*4);let f=Math.sin(Te*24)*(.03+Kt.wob*.12)+Math.sin(Te*2)*.02;Hn.position.set(0,2.05,0),Hn.rotation.set(0,Te*.2,f),Hn.position.x=-f*1.1}if(Math.random()<.25&&Rt.spark(Ot((Math.random()-.5)*12,.3,(Math.random()-.5)*10-1),"#ff8a3a",1,.5,.06,4,-.25,1),Rt.update(t),sb(t),ge!=="title"&&V.tech.hold>=6&&Math.random()<.12+Ds("hold")*.03&&Rt.spark(Fe().add(Ot((Math.random()-.5)*1.3,-.4,(Math.random()-.5)*1.3)),gn.hold.color,1,.5,.16,.9,-1.6,1),ge!=="title"&&V.tech.circ>=6){let f=Te*5,p=Fe();Math.random()<.5&&Rt.spark(Ot(p.x+Math.cos(f)*1.15,Q.pos.y+.1+at.info.bottom*.2,p.z+Math.sin(f)*1.15),gn.circ.color,1,.2,.15,.5,0)}let c=1-Math.exp(-i*Ls.k);dn.az=Ie(dn.az,Ls.az,c),dn.el=Ie(dn.el,Ls.el,c),dn.dist=Ie(dn.dist,Ls.dist,c),dn.look.lerp(Ls.look,c),De*=Math.exp(-i*6),os*=Math.exp(-i*7);let h=dn.az+Math.sin(Te*.3)*.03,d=Math.cos(dn.el),u=dn.dist*(1-os*.12);$t.position.set(dn.look.x+Math.sin(h)*d*u,Math.max(.3,dn.look.y+Math.sin(dn.el)*u),dn.look.z+Math.cos(h)*d*u),$t.lookAt(dn.look),$t.position.x+=(Math.random()-.5)*De*.6,$t.position.y+=(Math.random()-.5)*De*.6}function rd(){Eh>0?ma.render():wn.render(ln,$t)}function C0(i){if(requestAnimationFrame(C0),Hf)return;let t=(i-Dh)/1e3;Dh=i,!(t<=0)&&(t<.25&&(Lf+=t,++Df>=90&&(Lf/Df>.024&&Eh>0&&!Vf&&(Eh--,Gf()),Lf=0,Df=0)),sd(Math.min(t,.05)),rd())}a0();sd(.016);rd();document.fonts?.ready.then(()=>{ut("load").style.opacity=0,setTimeout(()=>ut("load").remove(),450)});Vf&&(window.G={ink:Qe,shape:w0,PATHS:fh,FOES:Lo,agile:$f,dodge:ed,impact:wh,GROW:kn,openPick:f0,limbAxis:Ho,clock:()=>Te,Egg:Kt,crackEgg:Bh,styles:c0,setSpecies:Bs,look:Zf,tech:i=>Ph(i),newMark:i=>{ls(),i&&(v.mk={k:i,p:null,a:0,n:0,need:2,spin:0},Fo(!0))},screenOf:i=>{let t=at.nearest(...Cs[i].at),e=at.anchor(t,Ot(0,0,0));return at.mesh.updateWorldMatrix(!0,!1),Us(e.applyMatrix4(at.mesh.matrixWorld))},G:V,B:v,S:dt,feats:ga,selectPart:ko,PARTS:Bn,clay:at,heroS:Q,foeS:nt,P:J,spawnFoe:Wf,tick:sd,draw:rd,setCam:Wi,MATS:Mn,get foe(){return Gt},get mode(){return ge},renderer:wn,save:fe,levelUp:Qf});Vf||requestAnimationFrame(i=>{Dh=i,C0(i+1)});addEventListener("resize",()=>{ge==="battle"?Wi(...v0(),3):ge==="sculpt"?Wi(...Jf(),3.5):ge==="title"&&Wi(...o0(),2)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
