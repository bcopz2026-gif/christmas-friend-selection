(()=>{var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gu=0,Wc=1,Vu=2;var Rs=1,sl=2,Sr=3,fs=0,bn=1,An=2,Cs=0,br=1,pn=2,Xc=3,qc=4,Wu=5;var Ps=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,Ku=201,$u=202,ju=203,Yc=204,Zc=205,Qu=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,Sa=0,ba=1,Ea=2,ir=3,Ta=4,wa=5,Aa=6,Ra=7,Jc=0,cf=1,hf=2,Ai=0,Kc=1,$c=2,jc=3,Qc=4,th=5,eh=6,Ao=7;var nh=300,Is=301,Er=302,rl=303,ol=304,sr=1e3,bi=1001,Ca=1002,Sn=1003,uf=1004;var Ro=1005;var Gn=1006,al=1007;var qi=1008;var Zn=1009,ih=1010,sh=1011,Tr=1012,ll=1013,yi=1014,hi=1015,si=1016,cl=1017,hl=1018,Ls=1020,rh=35902,oh=35899,ah=1021,lh=1022,Mi=1023,Vi=1026,Yi=1027,ul=1028,fl=1029,ds=1030,dl=1031;var pl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,ml=35840,gl=35841,_l=35842,xl=35843,yl=36196,Ml=37492,vl=37496,Sl=37488,bl=37489,Do=37490,El=37491,Tl=37808,wl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,Hl=36494,kl=36495,Gl=36283,Vl=36284,No=36285,Wl=36286;var Zr=2300,Pa=2301,Ma=2302,Ic=2303,Lc=2400,Dc=2401,Nc=2402;var ff=3200;var Xl=0,df=1,Zi="",kn="srgb",Jr="srgb-linear",Kr="linear",Ie="srgb";var va=7680;var pf=519,mf=512,gf=513,_f=514,ch=515,xf=516,yf=517,hh=518,uh=519,fh=35044;var dh="300 es",ai=2e3,rr=2001;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=$r("canvas");return i.style.display="block",i}var eu={},or=null;function jr(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=vf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=vf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Es(...i){let t=i.join(" ");t in eu||(eu[t]=!0,Jt(...i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bf={[Sa]:Sa,[Ea]:Aa,[Ta]:Ta,[ir]:wa,[ba]:ba,[Aa]:Ea,[Ra]:Ra,[wa]:ir},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Wr=Math.PI/180,ar=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function Xr(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return Xr(i,t,1-Math.exp(-e*n))}function Jd(i,t=1){return t-Math.abs(ph(i,t*2)-t)}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qd(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(nu=i);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*Wr}function ip(i){return i*ar}function sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gh(i,t){if(t.constructor===Float32Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _h(i,t){if(t.constructor===Float32Array)return i;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fe={DEG2RAD:Wr,RAD2DEG:ar,generateUUID:Ji,clamp:le,euclideanModulo:ph,mapLinear:qd,inverseLerp:Yd,lerp:Xr,damp:Zd,pingpong:Jd,smoothstep:Kd,smootherstep:$d,randInt:jd,randFloat:Qd,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:mh,setQuaternionFromProperEuler:op,normalize:_h,denormalize:gh},at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let x=1-a;if(m<.9995){let b=Math.acos(m),v=Math.sin(b);x=Math.sin(x*b)/v,a=Math.sin(a*b)/v,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+y*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+y*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new L,iu=new un,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],x=s[6],b=s[1],v=s[4],M=s[7],E=s[2],g=s[5],_=s[8];return r[0]=o*y+a*b+l*E,r[3]=o*m+a*v+l*g,r[6]=o*x+a*M+l*_,r[1]=c*y+h*b+u*E,r[4]=c*m+h*v+u*g,r[7]=c*x+h*M+u*_,r[2]=f*y+d*b+p*E,r[5]=f*m+d*v+p*g,r[8]=f*x+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ee,su=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var Se=ap();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=$r("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var cp=0,cc=new L,Vn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Gn,o=qi,a=Mi,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ji(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=nh;Vn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(d+1)/2,E=(x+1)/2,g=(h+f)/4,_=(u+y)/4,S=(p+m)/4;return v>M&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=g/n,r=_/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=g/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Qi.crossVectors(n,Qn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Qi.crossVectors(n,Qn)),Qi.normalize(),Wo.crossVectors(Qn,Qi),s[0]=Qi.x,s[4]=Wo.x,s[8]=Qn.x,s[1]=Qi.y,s[5]=Wo.y,s[9]=Qn.y,s[2]=Qi.z,s[6]=Wo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],x=n[14],b=n[3],v=n[7],M=n[11],E=n[15],g=s[0],_=s[4],S=s[8],C=s[12],A=s[1],I=s[5],N=s[9],D=s[13],R=s[2],O=s[6],k=s[10],H=s[14],K=s[3],G=s[7],j=s[11],et=s[15];return r[0]=o*g+a*A+l*R+c*K,r[4]=o*_+a*I+l*O+c*G,r[8]=o*S+a*N+l*k+c*j,r[12]=o*C+a*D+l*H+c*et,r[1]=h*g+u*A+f*R+d*K,r[5]=h*_+u*I+f*O+d*G,r[9]=h*S+u*N+f*k+d*j,r[13]=h*C+u*D+f*H+d*et,r[2]=p*g+y*A+m*R+x*K,r[6]=p*_+y*I+m*O+x*G,r[10]=p*S+y*N+m*k+x*j,r[14]=p*C+y*D+m*H+x*et,r[3]=b*g+v*A+M*R+E*K,r[7]=b*_+v*I+M*O+E*G,r[11]=b*S+v*N+M*k+E*j,r[15]=b*C+v*D+M*H+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],x=t[15],b=l*d-c*f,v=a*d-c*u,M=a*f-l*u,E=o*d-c*h,g=o*f-l*h,_=o*u-a*h;return e*(y*b-m*v+x*M)-n*(p*b-m*E+x*g)+s*(p*v-y*E+x*_)-r*(p*M-y*g+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],x=t[15],b=e*a-n*o,v=e*l-s*o,M=e*c-r*o,E=n*l-s*a,g=n*c-r*a,_=s*c-r*l,S=h*y-u*p,C=h*m-f*p,A=h*x-d*p,I=u*m-f*y,N=u*x-d*y,D=f*x-d*m,R=b*D-v*N+M*I+E*A-g*C+_*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(a*D-l*N+c*I)*O,t[1]=(s*N-n*D-r*I)*O,t[2]=(y*_-m*g+x*E)*O,t[3]=(f*g-u*_-d*E)*O,t[4]=(l*A-o*D-c*C)*O,t[5]=(e*D-s*A+r*C)*O,t[6]=(m*M-p*_-x*v)*O,t[7]=(h*_-f*M+d*v)*O,t[8]=(o*N-a*A+c*S)*O,t[9]=(n*A-e*N-r*S)*O,t[10]=(p*g-y*M+x*b)*O,t[11]=(u*M-h*g-d*b)*O,t[12]=(a*C-o*I-l*S)*O,t[13]=(e*I-n*C+s*S)*O,t[14]=(y*v-p*E-m*b)*O,t[15]=(h*E-u*v+f*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,m=o*u,x=a*u,b=l*c,v=l*h,M=l*u,E=n.x,g=n.y,_=n.z;return s[0]=(1-(y+x))*E,s[1]=(d+M)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(d-M)*g,s[5]=(1-(f+x))*g,s[6]=(m+b)*g,s[7]=0,s[8]=(p+v)*_,s[9]=(m-b)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===rr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===ai)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===rr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new L,di=new re,hp=new L(0,0,0),up=new L(1,1,1),Qi=new L,Wo=new L,Qn=new L,ou=new re,au=new un,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,lu=new L,Hs=new un,Fi=new re,Xo=new L,Dr=new L,dp=new L,pp=new un,cu=new L(1,0,0),hu=new L(0,1,0),uu=new L(0,0,1),fu={type:"added"},mp={type:"removed"},ks={type:"childadded",child:null},hc={type:"childremoved",child:null},we=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Xn,n=new un,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Dr,Xo,this.up):Fi.lookAt(Xo,Dr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new L(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},qo={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=ph(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return Se.workingToColorSpace(Dn.copy(this),t),Math.round(le(Dn.r*255,0,255))*65536+Math.round(le(Dn.g*255,0,255))*256+Math.round(le(Dn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=kn){Se.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(qo);let n=Xr(ts.h,qo.h,e),s=Xr(ts.s,qo.s,e),r=Xr(ts.l,qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new ft;ft.NAMES=Ef;var ur=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new L,Oi=new L,fc=new L,Bi=new L,Gs=new L,Vs=new L,du=new L,dc=new L,pc=new L,mc=new L,gc=new He,_c=new He,xc=new He,ki=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Oi.subVectors(n,e),fc.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Oi),l=pi.dot(fc),c=Oi.dot(Oi),h=Oi.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Oi.subVectors(t,e),pi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),pi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Vs.subVectors(r,n),dc.subVectors(t,n);let l=Gs.dot(dc),c=Vs.dot(dc);if(l<=0&&c<=0)return e.copy(n);pc.subVectors(t,s);let h=Gs.dot(pc),u=Vs.dot(pc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);mc.subVectors(t,r);let d=Gs.dot(mc),p=Vs.dot(mc);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Vs,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return du.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(du,a);let x=1/(m+y+f);return o=y*x,a=f*x,e.copy(n).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Zo.subVectors(this.max,Nr),Ws.subVectors(t.a,Nr),Xs.subVectors(t.b,Nr),qs.subVectors(t.c,Nr),es.subVectors(Xs,Ws),ns.subVectors(qs,Xs),ys.subVectors(Ws,qs);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ys.z,ys.y,es.z,0,-es.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-es.y,es.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return!yc(e,Ws,Xs,qs,Zo)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,Ws,Xs,qs,Zo))?!1:(Jo.crossVectors(es,ns),e=[Jo.x,Jo.y,Jo.z],yc(e,Ws,Xs,qs,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new L,new L,new L,new L,new L,new L,new L,new L],mi=new L,Yo=new Ei,Ws=new L,Xs=new L,qs=new L,es=new L,ns=new L,ys=new L,Nr=new L,Zo=new L,Jo=new L,Ms=new L;function yc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new L,Ko=new at,_p=0,Re=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_h(t,this.array)}};var to=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},xp=new Ei,Ur=new L,Mc=new L,Ti=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Mc)),this.expandByPoint(Ur.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yp=0,oi=new re,vc=new we,Ys=new L,ti=new Ei,Fr=new Ei,Mn=new L,De=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ti.min,Fr.min),ti.expandByPoint(Mn),Mn.addVectors(ti.max,Fr.max),ti.expandByPoint(Mn)):(ti.expandByPoint(Fr.min),ti.expandByPoint(Fr.max))}ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),Mn.add(Ys)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let h=new L,u=new L,f=new L,d=new at,p=new at,y=new at,m=new L,x=new L;function b(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let N=1/(p.x*y.y-y.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(N),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[I].add(m),l[C].add(x),l[A].add(x),l[I].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,A=v.length;C<A;++C){let I=v[C],N=I.start,D=I.count;for(let R=N,O=N+D;R<O;R+=3)b(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new L,E=new L,g=new L,_=new L;function S(C){g.fromBufferAttribute(s,C),_.copy(g);let A=a[C];M.copy(A),M.sub(g.multiplyScalar(g.dot(A))).normalize(),E.crossVectors(_,A);let N=E.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Re(f,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new L,fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_h(t,this.data.array)}},Sc=new L,Mp=new L,vp=new ee,vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vp.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=br,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dr=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Or=new L,Js=new L,Ks=new L,$s=new at,Br=new at,Tf=new re,$o=new L,zr=new L,jo=new L,mu=new at,bc=new at,gu=new at,io=class extends we{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new no(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new fr(n,3,0,!1)),Zs.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Qo($o.set(-.5,-.5,0),Ks,o,Js,s,r),Qo(zr.set(.5,-.5,0),Ks,o,Js,s,r),Qo(jo.set(.5,.5,0),Ks,o,Js,s,r),mu.set(0,0),bc.set(1,0),gu.set(1,1);let a=t.ray.intersectTriangle($o,zr,jo,!1,Or);if(a===null&&(Qo(zr.set(-.5,.5,0),Ks,o,Js,s,r),bc.set(0,1),a=t.ray.intersectTriangle($o,jo,zr,!1,Or),a===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:ki.getInterpolation(Or,$o,zr,jo,mu,bc,gu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Qo(i,t,e,n,s,r){$s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*$s.x-s*$s.y,Br.y=s*$s.x+r*$s.y):Br.copy($s),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Tf)}var Hi=new L,Ec=new L,ta=new L,ea=new L,Wi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ec.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(Ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ta),a=ea.dot(this.direction),l=-ea.dot(ta),c=ea.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(ta,f),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=n.x-o.x,b=n.y-o.y,v=n.z-o.z,M=Math.abs(l),E=Math.abs(c),g=Math.abs(h),_,S,C,A,I,N,D,R,O,k,H,K;if(M>=E&&M>=g?(C=l,N=u,O=p,K=x,l>=0?(_=c,S=h,A=f,I=d,D=y,R=m,k=b,H=v):(_=h,S=c,A=d,I=f,D=m,R=y,k=v,H=b)):E>=g?(C=c,N=f,O=y,K=b,c>=0?(_=h,S=l,A=d,I=u,D=m,R=p,k=v,H=x):(_=l,S=h,A=u,I=d,D=p,R=m,k=x,H=v)):(C=h,N=d,O=m,K=v,h>=0?(_=l,S=c,A=u,I=f,D=p,R=y,k=x,H=b):(_=c,S=l,A=f,I=u,D=y,R=p,k=b,H=x)),C===0)return null;let G=_/C,j=S/C,et=1/C,wt=A-G*N,zt=I-j*N,J=D-G*O,Et=R-j*O,Dt=k-G*K,Gt=H-j*K,At=Dt*Et-Gt*J,Xt=wt*Gt-zt*Dt,Ne=J*zt-Et*wt;if(s){if(At<0||Xt<0||Ne<0)return null}else if((At<0||Xt<0||Ne<0)&&(At>0||Xt>0||Ne>0))return null;let qt=At+Xt+Ne;if(qt===0)return null;let rt=et*(At*N+Xt*O+Ne*K);return(qt>0?rt<0:rt>0)?null:this.at(rt/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new re,vs=new Wi,na=new Ti,xu=new L,ia=new L,sa=new L,ra=new L,Tc=new L,oa=new L,yu=new L,aa=new L,Wt=class extends we{constructor(t=new De,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tc.fromBufferAttribute(u,t),o?oa.addScaledVector(Tc,h):oa.addScaledVector(Tc.sub(e),h))}e.add(oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(na.containsPoint(vs.origin)===!1&&(vs.intersectSphere(na,xu)===null||vs.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),vs.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],x=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,E=v;M<E;M+=3){let g=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=la(this,x,t,n,c,h,u,g,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let b=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=la(this,o,t,n,c,h,u,b,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],x=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,E=v;M<E;M+=3){let g=M,_=M+1,S=M+2;s=la(this,x,t,n,c,h,u,g,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,x=y;m<x;m+=3){let b=m,v=m+1,M=m+2;s=la(this,o,t,n,c,h,u,b,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bp(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fs,a),l===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function la(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ia),i.getVertexPosition(l,sa),i.getVertexPosition(c,ra);let h=bp(i,t,e,n,ia,sa,ra,yu);if(h){let u=new L;ki.getBarycoord(yu,ia,sa,ra,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ki.getNormal(ia,sa,ra,f.normal),h.face=f,h.barycoord=u}return h}var so=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,h=Sn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new re,Mu=new re,ca=[],vu=new Ei,Ep=new re,Hr=new Wt,kr=new Ti,Ue=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),vu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),kr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Mu.multiplyMatrices(n,js),Hr.matrixWorld=Mu,Hr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,ul,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Ti,Tp=new at(.5,.5),ha=new L,ss=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],x=r[11],b=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,x-p,E-b).normalize(),s[1].setComponents(c+o,d+h,x+p,E+b).normalize(),s[2].setComponents(c+a,d+u,x+y,E+v).normalize(),s[3].setComponents(c-a,d-u,x-y,E-v).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,x-m,E-M).normalize();else if(s[4].setComponents(c-l,d-f,x-m,E-M).normalize(),e===ai)s[5].setComponents(c+l,d+f,x+m,E+M).normalize();else if(e===rr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Tp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new re,Na=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rs=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ua=new L,Fa=new L,bu=new re,Gr=new Wi,ua=new Ti,wc=new L,Eu=new L,Ts=class extends we{constructor(t=new De,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ua.fromBufferAttribute(e,s-1),Fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Fa);t.setAttribute("lineDistance",new _e(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;bu.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let x=h.getX(y),b=h.getX(y+1),v=fa(this,t,Gr,l,x,b,y);v&&e.push(v)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),x=fa(this,t,Gr,l,y,m,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let x=fa(this,t,Gr,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=fa(this,t,Gr,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,s),Fa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ua,Fa,wc,Eu)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:Eu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Oa=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tu=new re,Uc=new Wi,da=new Ti,pa=new L,os=class extends we{constructor(t=new De,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Tu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);pa.fromBufferAttribute(u,m),wu(pa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)pa.fromBufferAttribute(u,p),wu(pa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wu(i,t,e,n,s,r,o){let a=Uc.distanceSqToPoint(i);if(a<e){let l=new L;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends Vn{constructor(t=[],e=Is,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oo=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Vn{constructor(t,e,n=yi,s,r,o,a=Sn,l=Sn,c,h=Vi,u=1){if(h!==Vi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends Xi{constructor(t,e=yi,n=Is,s,r,o=Sn,a=Sn,l,c=Vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function p(y,m,x,b,v,M,E,g,_,S,C){let A=M/_,I=E/S,N=M/2,D=E/2,R=g/2,O=_+1,k=S+1,H=0,K=0,G=new L;for(let j=0;j<k;j++){let et=j*I-D;for(let wt=0;wt<O;wt++){let zt=wt*A-N;G[y]=zt*b,G[m]=et*v,G[x]=R,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[x]=g>0?1:-1,h.push(G.x,G.y,G.z),u.push(wt/_),u.push(1-j/S),H+=1}}for(let j=0;j<S;j++)for(let et=0;et<_;et++){let wt=f+et+O*j,zt=f+et+O*(j+1),J=f+(et+1)+O*(j+1),Et=f+(et+1)+O*j;l.push(wt,zt,Et),l.push(zt,J,Et),K+=6}a.addGroup(d,K,C),d+=K,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ei=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Je=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=n/2,x=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function b(){let M=new L,E=new L,g=0,_=(e-t)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,I=A*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,R=D*l+a,O=Math.sin(R),k=Math.cos(R);E.x=I*O,E.y=-A*n+m,E.z=I*k,u.push(E.x,E.y,E.z),M.set(O,_,k).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-A),C.push(p++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=y[C][S],I=y[C+1][S],N=y[C+1][S+1],D=y[C][S+1];(t>0||C!==0)&&(h.push(A,I,D),g+=3),(e>0||C!==r-1)&&(h.push(I,N,D),g+=3)}c.addGroup(x,g,0),x+=g}function v(M){let E=p,g=new at,_=new L,S=0,C=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let R=N/s*l+a,O=Math.cos(R),k=Math.sin(R);_.x=C*k,_.y=m*A,_.z=C*O,u.push(_.x,_.y,_.z),f.push(0,A,0),g.x=O*.5+.5,g.y=k*.5*A+.5,d.push(g.x,g.y),p++}for(let N=0;N<s;N++){let D=E+N,R=I+N;M===!0?h.push(R,R+1,D):h.push(R+1,R,D),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class i extends Je{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new L,M=new L,E=new L;for(let g=0;g<e.length;g+=3)d(e[g+0],v),d(e[g+1],M),d(e[g+2],E),l(v,M,E,b)}function l(b,v,M,E){let g=E+1,_=[];for(let S=0;S<=g;S++){_[S]=[];let C=b.clone().lerp(M,S/g),A=v.clone().lerp(M,S/g),I=g-S;for(let N=0;N<=I;N++)N===0&&S===g?_[S][N]=C:_[S][N]=C.clone().lerp(A,N/I)}for(let S=0;S<g;S++)for(let C=0;C<2*(g-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function c(b){let v=new L;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(b),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let b=new L;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let M=m(b)/2/Math.PI+.5,E=x(b)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],M=o[b+2],E=o[b+4],g=Math.max(v,M,E),_=Math.min(v,M,E);g>.9&&_<.1&&(v<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,v){let M=b*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let b=new L,v=new L,M=new L,E=new L,g=new at,_=new at,S=new at;for(let C=0,A=0;C<r.length;C+=9,A+=6){b.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),g.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),E.copy(b).add(v).add(M).divideScalar(3);let I=m(E);y(g,A+0,b,I),y(_,A+2,v,I),y(S,A+4,M,I)}}function y(b,v,M,E){E<0&&b.x===1&&(o[v]=b.x-1),M.x===0&&M.z===0&&(o[v]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function x(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},za=class extends mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Au=new L,Ru=new L,Ac=new xh,Rc=new xh,Cc=new xh,Yn=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),c=Ru);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Ac.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),Rc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),Cc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Rc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Cc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function wp(i,t){let e=1-i;return e*e*t}function Ap(i,t){return 2*(1-i)*i*t}function Rp(i,t){return i*i*t}function qr(i,t,e,n){return wp(i,t)+Ap(i,e)+Rp(i,n)}function Cp(i,t){let e=1-i;return e*e*e*t}function Pp(i,t){let e=1-i;return 3*e*e*i*t}function Ip(i,t){return 3*(1-i)*i*i*t}function Lp(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return Cp(i,t)+Pp(i,e)+Ip(i,n)+Lp(i,s)}var co=class extends ni{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends ni{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y),Yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends ni{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends ni{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends ni{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y),qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cu(a,l.x,c.x,h.x,u.x),Cu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:Yn,CubicBezierCurve:co,CubicBezierCurve3:Ha,EllipseCurve:mr,LineCurve:ho,LineCurve3:ka,QuadraticBezierCurve:uo,QuadraticBezierCurve3:fo,SplineCurve:po}),Va=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ho(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new uo(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new co(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends mo{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}};function Dp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return go(r,o,e,a,l,c,0),o}function wf(i,t,e,n,s){let r;if(s===Jp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pu(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(xo(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ze(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Up(i,n,s,r):Np(i)){t.push(l.i,i.i,c.i),xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fp(ws(i),t),go(i,t,e,n,s,r,2)):o===2&&Op(i,t,e,n,s,r):go(ws(i),t,e,n,s,r,1);break}}}function Np(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Vr(s,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Up(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),x=Fc(d,p,t,e,n),b=Fc(y,m,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=x&&M&&M.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Vr(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Vr(a,h,l,u,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Vr(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Vr(a,h,l,u,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&Rf(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),xo(e),xo(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function Op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qp(o,a)){let l=Cf(o,a);o=ws(o,o.next),l=ws(l,l.next),go(o,t,e,n,s,r,0),go(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xp(c))}s.sort(zp);for(let r=0;r<s.length;r++)e=Hp(s[r],e);return e}function zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hp(i,t){let e=kp(i,t);if(!e)return t;let n=Cf(e,i);return ws(n,n.next),ws(e,e.next)}function kp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Af(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Gp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Gp(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function Vp(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wp(s)}function Wp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Af(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Af(i,t,e,n,s,r,o,a)}function qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yp(i,t)&&(_o(i,t)&&_o(t,i)&&Zp(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||_r(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Rf(i,t,e,n){let s=ga(Ze(i,t,e)),r=ga(Ze(i,t,n)),o=ga(Ze(e,n,i)),a=ga(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||o===0&&ma(e,i,n)||a===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function Yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function Zp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cf(i,t){let e=Oc(i.i,i.x,i.y),n=Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bc=class{static triangulate(t,e,n=2){return Dp(t,e,n)}},bs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Lu(n,t);let o=t.length;e.forEach(Iu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lu(n,e[l]);let a=Bc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yo=class i extends De{constructor(t=new gr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Kp,v,M=!1,E,g,_,S;if(x){v=x.getSpacedPoints(h),M=!0,f=!1;let V=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,V),g=new L,_=new L,S=new L}f||(m=0,d=0,p=0,y=0);let C=a.extractPoints(c),A=C.shape,I=C.holes;if(!bs.isClockWise(A)){A=A.reverse();for(let V=0,Q=I.length;V<Q;V++){let lt=I[V];bs.isClockWise(lt)&&(I[V]=lt.reverse())}}function D(V){let lt=10000000000000001e-36,Tt=V[0];for(let _t=1;_t<=V.length;_t++){let ie=_t%V.length,kt=V[ie],ge=kt.x-Tt.x,ye=kt.y-Tt.y,Ae=ge*ge+ye*ye,B=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Tt.x),Math.abs(Tt.y)),sn=lt*B*B;if(Ae<=sn){V.splice(ie,1),_t--;continue}Tt=kt}}D(A),I.forEach(D);let R=I.length,O=A;for(let V=0;V<R;V++){let Q=I[V];A=A.concat(Q)}function k(V,Q,lt){return Q||$t("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Q,lt)}let H=A.length;function K(V,Q,lt){let Tt,_t,ie,kt=V.x-Q.x,ge=V.y-Q.y,ye=lt.x-V.x,Ae=lt.y-V.y,B=kt*kt+ge*ge,sn=kt*Ae-ge*ye;if(Math.abs(sn)>Number.EPSILON){let pe=Math.sqrt(B),Be=Math.sqrt(ye*ye+Ae*Ae),vt=Q.x-ge/pe,Ke=Q.y+kt/pe,Zt=lt.x-Ae/Be,te=lt.y+ye/Be,P=((Zt-vt)*Ae-(te-Ke)*ye)/(kt*Ae-ge*ye);Tt=vt+kt*P-V.x,_t=Ke+ge*P-V.y;let T=Tt*Tt+_t*_t;if(T<=2)return new at(Tt,_t);ie=Math.sqrt(T/2)}else{let pe=!1;kt>Number.EPSILON?ye>Number.EPSILON&&(pe=!0):kt<-Number.EPSILON?ye<-Number.EPSILON&&(pe=!0):Math.sign(ge)===Math.sign(Ae)&&(pe=!0),pe?(Tt=-ge,_t=kt,ie=Math.sqrt(B)):(Tt=kt,_t=ge,ie=Math.sqrt(B/2))}return new at(Tt/ie,_t/ie)}let G=[];for(let V=0,Q=O.length,lt=Q-1,Tt=V+1;V<Q;V++,lt++,Tt++)lt===Q&&(lt=0),Tt===Q&&(Tt=0),G[V]=K(O[V],O[lt],O[Tt]);let j=[],et,wt=G.concat();for(let V=0,Q=R;V<Q;V++){let lt=I[V];et=[];for(let Tt=0,_t=lt.length,ie=_t-1,kt=Tt+1;Tt<_t;Tt++,ie++,kt++)ie===_t&&(ie=0),kt===_t&&(kt=0),et[Tt]=K(lt[Tt],lt[ie],lt[kt]);j.push(et),wt=wt.concat(et)}let zt;if(m===0)zt=bs.triangulateShape(O,I);else{let V=[],Q=[];for(let lt=0;lt<m;lt++){let Tt=lt/m,_t=d*Math.cos(Tt*Math.PI/2),ie=p*Math.sin(Tt*Math.PI/2)+y;for(let kt=0,ge=O.length;kt<ge;kt++){let ye=k(O[kt],G[kt],ie);Xt(ye.x,ye.y,-_t),Tt===0&&V.push(ye)}for(let kt=0,ge=R;kt<ge;kt++){let ye=I[kt];et=j[kt];let Ae=[];for(let B=0,sn=ye.length;B<sn;B++){let pe=k(ye[B],et[B],ie);Xt(pe.x,pe.y,-_t),Tt===0&&Ae.push(pe)}Tt===0&&Q.push(Ae)}}zt=bs.triangulateShape(V,Q)}let J=zt.length,Et=p+y;for(let V=0;V<H;V++){let Q=f?k(A[V],wt[V],Et):A[V];M?(_.copy(E.normals[0]).multiplyScalar(Q.x),g.copy(E.binormals[0]).multiplyScalar(Q.y),S.copy(v[0]).add(_).add(g),Xt(S.x,S.y,S.z)):Xt(Q.x,Q.y,0)}for(let V=1;V<=h;V++)for(let Q=0;Q<H;Q++){let lt=f?k(A[Q],wt[Q],Et):A[Q];M?(_.copy(E.normals[V]).multiplyScalar(lt.x),g.copy(E.binormals[V]).multiplyScalar(lt.y),S.copy(v[V]).add(_).add(g),Xt(S.x,S.y,S.z)):Xt(lt.x,lt.y,u/h*V)}for(let V=m-1;V>=0;V--){let Q=V/m,lt=d*Math.cos(Q*Math.PI/2),Tt=p*Math.sin(Q*Math.PI/2)+y;for(let _t=0,ie=O.length;_t<ie;_t++){let kt=k(O[_t],G[_t],Tt);Xt(kt.x,kt.y,u+lt)}for(let _t=0,ie=I.length;_t<ie;_t++){let kt=I[_t];et=j[_t];for(let ge=0,ye=kt.length;ge<ye;ge++){let Ae=k(kt[ge],et[ge],Tt);M?Xt(Ae.x,Ae.y+v[h-1].y,v[h-1].x+lt):Xt(Ae.x,Ae.y,u+lt)}}}Dt(),Gt();function Dt(){let V=s.length/3;if(f){let Q=0,lt=H*Q;for(let Tt=0;Tt<J;Tt++){let _t=zt[Tt];Ne(_t[2]+lt,_t[1]+lt,_t[0]+lt)}Q=h+m*2,lt=H*Q;for(let Tt=0;Tt<J;Tt++){let _t=zt[Tt];Ne(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let Q=0;Q<J;Q++){let lt=zt[Q];Ne(lt[2],lt[1],lt[0])}for(let Q=0;Q<J;Q++){let lt=zt[Q];Ne(lt[0]+H*h,lt[1]+H*h,lt[2]+H*h)}}n.addGroup(V,s.length/3-V,0)}function Gt(){let V=s.length/3,Q=0;At(O,Q),Q+=O.length;for(let lt=0,Tt=I.length;lt<Tt;lt++){let _t=I[lt];At(_t,Q),Q+=_t.length}n.addGroup(V,s.length/3-V,1)}function At(V,Q){let lt=V.length;for(;--lt>=0;){let Tt=lt,_t=lt-1;_t<0&&(_t=V.length-1);for(let ie=0,kt=h+m*2;ie<kt;ie++){let ge=H*ie,ye=H*(ie+1),Ae=Q+Tt+ge,B=Q+_t+ge,sn=Q+_t+ye,pe=Q+Tt+ye;qt(Ae,B,sn,pe)}}}function Xt(V,Q,lt){l.push(V),l.push(Q),l.push(lt)}function Ne(V,Q,lt){rt(V),rt(Q),rt(lt);let Tt=s.length/3,_t=b.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);pt(_t[0]),pt(_t[1]),pt(_t[2])}function qt(V,Q,lt,Tt){rt(V),rt(Q),rt(Tt),rt(Q),rt(lt),rt(Tt);let _t=s.length/3,ie=b.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);pt(ie[0]),pt(ie[1]),pt(ie[3]),pt(ie[1]),pt(ie[2]),pt(ie[3])}function rt(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function pt(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $p(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ga[s.type]().fromJSON(s)),new i(n,t.options)}},Kp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-p),new at(y,1-x)]:[new at(a,1-l),new at(h,1-u),new at(d,1-p),new at(m,1-x)]}};function $p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ci=class i extends Ba{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},dn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],y=[],m=[];for(let x=0;x<h;x++){let b=x*f-o;for(let v=0;v<c;v++){let M=v*u-r;p.push(M,-b,0),y.push(0,0,1),m.push(v/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<a;b++){let v=b+c*x,M=b+c*(x+1),E=b+1+c*(x+1),g=b+1+c*x;d.push(v,M,g),d.push(M,E,g)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class i extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,p=new at;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let x=0;x<n;x++){let b=x+m,v=b,M=b+n+1,E=b+n+2,g=b+1;a.push(v,M,g),a.push(M,E,g)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var je=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],y=[],m=[];for(let x=0;x<=n;x++){let b=[],v=x/n,M=o+v*a,E=t*Math.cos(M),g=Math.sqrt(t*t-E*E),_=0;x===0&&o===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-g*Math.cos(A),u.y=E,u.z=g*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(C+_,1-v),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let v=h[x][b+1],M=h[x][b],E=h[x+1][b],g=h[x+1][b+1];(x!==0||o>0)&&d.push(v,M,g),(x!==n-1||l<Math.PI)&&d.push(M,E,g)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var de=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let x=0;x<=s;x++){let b=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,v=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(x,b,M),l.push(b,v,M)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xi=class i extends De{constructor(t=new fo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new at,h=new L,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),x()}function m(v){h=t.getPointAt(v/e,h);let M=o.normals[v],E=o.binormals[v];for(let g=0;g<=s;g++){let _=g/s*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+S*E.x,l.y=C*M.y+S*E.y,l.z=C*M.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let E=(s+1)*(v-1)+(M-1),g=(s+1)*v+(M-1),_=(s+1)*v+M,S=(s+1)*(v-1)+M;p.push(E,g,S),p.push(g,_,S)}}function b(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Yl={clone:Ds,merge:Un},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qe=class extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,a=2*e-n;break;case Nc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:o=t,l=2*n-e;break;case Nc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,x=-f*m+2*f*y-f*p,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*y+.5*p,M=d*m-d*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+b*o[c+E]+v*o[l+E]+M*o[u+E];return r}},Za=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ja=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],x=d*f+p*2,b=u[x],v=u[x+1],M=t*f+p*2,E=h[M],g=h[M+1],_=n0(n,e,b,E,s);r[p]=Pf(_,y,v,g,m)}return r}};function Pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Pa;var ls=class extends ii{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Zr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var ja=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends ii{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Zr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new el,nl=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pc=new re,Fu=new L,Ou=new L,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new L,ya=new un,Si=new L,bo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,ya,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xa,ya,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new L,Bu=new at,zu=new at,Nn=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zc=class extends So{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},wi=class extends yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Eo=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends So{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,Mr=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new Nn(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new Nn(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new Nn(tr,er,t,e);a.layers=this.layers,this.add(a);let l=new Nn(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new Nn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",i0=new RegExp("["+Mh+"]","g"),vh="[^"+Mh+"]",s0="[^"+Mh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",vh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],kc=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=kc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var Hu=new re,To=class{constructor(t,e,n=0,s=1/0){this.ray=new Wi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gc(t[s],this,n,e);return n.sort(ku),n}};function ku(i,t){return i.distance-t.distance}function Gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gc(r[o],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var wo=class extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Sh(i,t,e,n){let s=u0(n);switch(e){case ah:return i*t;case ul:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case xl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case Do:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case Zn:case ih:return{byteLength:1,components:1};case Tr:case sh:case si:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case yi:case ll:case hi:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:_0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:v0,alphatest_pars_fragment:S0,aomap_fragment:b0,aomap_pars_fragment:E0,batching_pars_vertex:T0,batching_vertex:w0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:z0,common:H0,defaultnormal_vertex:k0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:K0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:lm,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,lightprobes_pars_fragment:xm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Sm,map_fragment:bm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:vg,depth_vert:Sg,depth_frag:bg,distance_vert:Eg,distance_frag:Tg,equirect_vert:wg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:Hg,meshphysical_frag:kg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Jg},Ct={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ci={basic:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Un([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Un([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ft(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Un([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Un([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Un([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Un([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Un([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Un([Ct.lights,Ct.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:Un([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Zl={r:0,b:0,g:0},Kg=new re,td=new ee;td.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let o=new ft(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let M=b.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(b){let v=!1,M=d(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,v){let M=d(v);M&&M.isCubeTexture?(c===void 0&&(c=new Wt(new fn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,g,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Wt(new dn(2,2),new an({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,v){b.getRGB(Zl,yh(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,v,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:p,addToRenderList:y,dispose:x}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,N,D,R,O){let k=!1,H=u(I,R,D,N);r!==H&&(r=H,c(r.object)),k=d(I,R,D,O),k&&p(I,R,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(I,N,D,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,D,R){let O=R.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let H=I.isInstancedMesh===!0?I.id:0,K=k[H];K===void 0&&(K={},k[H]=K);let G=K[D.id];G===void 0&&(G={},K[D.id]=G);let j=G[O];return j===void 0&&(j=f(l()),G[O]=j),j}function f(I){let N=[],D=[],R=[];for(let O=0;O<e;O++)N[O]=0,D[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:R,object:I,attributes:{},index:null}}function d(I,N,D,R){let O=r.attributes,k=N.attributes,H=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let et=O[G],wt=k[G];if(wt===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor)),et===void 0||et.attribute!==wt||wt&&et.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function p(I,N,D,R){let O={},k=N.attributes,H=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let et=k[G];et===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let wt={};wt.attribute=et,et&&et.data&&(wt.data=et.data),O[G]=wt,H++}r.attributes=O,r.attributesNum=H,r.index=R}function y(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function m(I){x(I,0)}function x(I,N){let D=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;D[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),O[I]!==N&&(i.vertexAttribDivisor(I,N),O[I]=N)}function b(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,R=N.length;D<R;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function v(I,N,D,R,O,k,H){H===!0?i.vertexAttribIPointer(I,N,D,O,k):i.vertexAttribPointer(I,N,D,R,O,k)}function M(I,N,D,R){y();let O=R.attributes,k=D.getAttributes(),H=N.defaultAttributeValues;for(let K in k){let G=k[K];if(G.location>=0){let j=O[K];if(j===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let et=j.normalized,wt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let J=zt.buffer,Et=zt.type,Dt=zt.bytesPerElement,Gt=Et===i.INT||Et===i.UNSIGNED_INT||j.gpuType===ll;if(j.isInterleavedBufferAttribute){let At=j.data,Xt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Ne=j.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let qt=0;qt<G.locationSize;qt++)x(G.location+qt,At.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let qt=0;qt<G.locationSize;qt++)m(G.location+qt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let qt=0;qt<G.locationSize;qt++)v(G.location+qt,wt/G.locationSize,Et,et,Xt*Dt,(Ne+wt/G.locationSize*qt)*Dt,Gt)}else{if(j.isInstancedBufferAttribute){for(let At=0;At<G.locationSize;At++)x(G.location+At,j.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let At=0;At<G.locationSize;At++)m(G.location+At);i.bindBuffer(i.ARRAY_BUFFER,J);for(let At=0;At<G.locationSize;At++)v(G.location+At,wt/G.locationSize,Et,et,wt*Dt,wt/G.locationSize*At*Dt,Gt)}}else if(H!==void 0){let et=H[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(G.location,et);break;case 3:i.vertexAttrib3fv(G.location,et);break;case 4:i.vertexAttrib4fv(G.location,et);break;default:i.vertexAttrib1fv(G.location,et)}}}}b()}function E(){C();for(let I in n){let N=n[I];for(let D in N){let R=N[D];for(let O in R){let k=R[O];for(let H in k)h(k[H].object),delete k[H];delete R[O]}}delete n[I]}}function g(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let R=N[D];for(let O in R){let k=R[O];for(let H in k)h(k[H].object),delete k[H];delete R[O]}}delete n[I.id]}function _(I){for(let N in n){let D=n[N];for(let R in D){let O=D[R];if(O[I.id]===void 0)continue;let k=O[I.id];for(let H in k)h(k[H].object),delete k[H];delete O[I.id]}}}function S(I){for(let N in n){let D=n[N],R=I.isInstancedMesh===!0?I.id:0,O=D[R];if(O!==void 0){for(let k in O){let H=O[k];for(let K in H)h(H[K].object),delete H[K];delete O[k]}delete D[R],Object.keys(D).length===0&&delete n[N]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:g,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Qg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==hi&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),g=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:g}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,M=x.clippingState||null;l.value=M,M=h(p,f,v,d);for(let E=0;E!==v;++E)M[E]=e[E];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let x=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<x)&&(m=new Float32Array(x));for(let v=0,M=d;v!==y;++v,M+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Oo=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Gn),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Lf=256,n_=3,i_=20,ed=256,nd=16,s_=3,r_=new L,o_=new ft,Ar=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Wt(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(o_));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lf,mh(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===Er?this._setSize(t.image.length===0?Lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Df(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Df(i,t,e){return new Oo(i,{minFilter:qi,generateMipmaps:t,type:si,colorSpace:Jr,depthBuffer:e})}function Bo(i,t,e){return new an({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:bn,blending:Cs,depthTest:!1,depthWrite:!1})}function a_(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function l_(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function c_(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function Nf(){return Bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return Bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rl||d===ol)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Oo(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===rl||d===ol,y=d===Is||d===Er;if(p||y){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===rl?f.mapping=Is:d===ol&&(f.mapping=Er),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,v=m.count>=65535?eo:to,M=new v(Math.ceil(b/3)*6,1),E=M.array;if(y!==null){let _=y.array;x=y.version;for(let S=0,C=0;S<b;S+=3){let A=_[S+0],I=_[S+1],N=_[S+2];E[C++]=A,E[C++]=I,E[C++]=I,E[C++]=N,E[C++]=N,E[C++]=A}}else{x=m.version;for(let _=0,S=0;_<b;_+=3){let C=_+0,A=_+1,I=_+2;E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=I,E[S++]=I,E[S++]=C}}M.version=x;let g=r.get(p);g&&t.remove(g),r.set(p,M)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function d_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),y===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let g=new Float32Array(M*E*4*u),_=new Qr(g,M,E,u);_.type=hi,_.needsUpdate=!0;let S=v*4;for(let A=0;A<u;A++){let I=m[A],N=x[A],D=b[A],R=M*E*4*A;for(let O=0;O<I.count;O++){let k=O*S;d===!0&&(s.fromBufferAttribute(I,O),g[R+k+0]=s.x,g[R+k+1]=s.y,g[R+k+2]=s.z,g[R+k+3]=0),p===!0&&(s.fromBufferAttribute(N,O),g[R+k+4]=s.x,g[R+k+5]=s.y,g[R+k+6]=s.z,g[R+k+7]=0),y===!0&&(s.fromBufferAttribute(D,O),g[R+k+8]=s.x,g[R+k+9]=s.y,g[R+k+10]=s.z,g[R+k+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new at(M,E)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var __={[Kc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function x_(i,t,e,n,s,r){let o=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new De;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,u),d=new Eo(-1,1,1,-1,0,1),p=null,y=null,m=!1,x,b=null,v=[],M=!1;this.setSize=function(E,g){o.setSize(E,g),a!==null&&a.setSize(E,g),l!==null&&l.setSize(E,g);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(E,g)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;let g=o.width,_=o.height;v.length>0&&a===null&&(a=new Wn(g,_,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(g,_,{type:si,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Xi(g,_),r===!0&&(c.format=Yi,c.type=Ls)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<v.length;C++){let A=v[C];A.setSize&&A.setSize(g,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,g){if(m||E.toneMapping===Ai&&v.length===0)return!1;if(b=g,g!==null){let _=g.width,S=g.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(E,g){E.toneMapping=x,m=!0;let _=o,S=a;for(let C=0;C<v.length;C++){let A=v[C];A.enabled!==!1&&(A.render(E,S,_,g),A.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,u.defines={},Se.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let C=__[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var id=new Vn,sd=new Xi(1,1),rd=new ao(1),od=new Qr,ad=new Da,ld=new ro,Ff=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),Hf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),gn(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),gn(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),gn(e,n)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(sd):r=id,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(rd):r=ld,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||od,s)}function B_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return v_;case 35666:return S_;case 35674:return b_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function H_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function k_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function G_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function $_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(sd):o=id;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ex(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ad,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(rd):o=ld;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||od,r[o])}function sx(i){switch(i){case 5126:return z_;case 35664:return H_;case 35665:return k_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return $_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kf(e,c===void 0?new Th(a,i,t):new wh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ah(a),kf(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);rx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new ee;function cx(i){Se._getMatrix(Vf,Se.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),a)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[Kc]:"Linear",[$c]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[Ao]:"Neutral",[th]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new L;function dx(){Se.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(_x,xx)}function xx(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rh(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(yx,Mx)}function Mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vx={[Rs]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Er]:"ENVMAP_MODE_REFRACTION"};function Ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ax(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(e),u=wx(e),f=px(e),d=mx(r),p=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(y=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ai?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Rh(o),o=Xf(o,e),o=qf(o,e),a=Rh(a),a=Xf(a,e),a=qf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+y+o,v=x+m+a,M=Gf(s,s.VERTEX_SHADER,b),E=Gf(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function g(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",R=I.trim(),O=N.trim(),k=D.trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let G=Wf(s,M,"vertex"),j=Wf(s,E,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+G+`
`+j)}else R!==""?Jt("WebGLProgram: Program Info Log:",R):(O===""||k==="")&&(K=!1);K&&(A.diagnostics={runnable:H,programLog:R,vertexShader:{log:O,prefix:y},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new wr(s,p),S=gx(s,p)}let _;this.getUniforms=function(){return _===void 0&&g(this),_};let S;this.getAttributes=function(){return S===void 0&&g(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,ox)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Rx=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i){return i===ds||i===Do||i===No}function Px(i,t,e,n,s,r){let o=new cr,a=new Ch,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,A,I,N){let D=A.fog,R=I.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||O,k),K=f[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let j=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=j!==void 0?j.length:0,wt=0;R.morphAttributes.position!==void 0&&(wt=1),R.morphAttributes.normal!==void 0&&(wt=2),R.morphAttributes.color!==void 0&&(wt=3);let zt,J,Et,Dt;if(K){let Rt=Ci[K];zt=Rt.vertexShader,J=Rt.fragmentShader}else{zt=_.vertexShader,J=_.fragmentShader;let Rt=a.getVertexShaderStage(_),Le=a.getFragmentShaderStage(_);a.update(_,Rt,Le),Et=Rt.id,Dt=Le.id}let Gt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Xt=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,qt=!!_.map,rt=!!_.matcap,pt=!!H,V=pt&&H.isPMREMTexture===!0,Q=!!_.aoMap,lt=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,ie=!!_.displacementMap,kt=!!_.emissiveMap,ge=!!_.metalnessMap,ye=!!_.roughnessMap,Ae=_.anisotropy>0,B=_.clearcoat>0,sn=_.diffuseRoughness>0,pe=_.dispersion>0,Be=_.retroreflectivity>0,vt=_.iridescence>0,Ke=_.sheen>0,Zt=_.transmission>0,te=Ae&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,q=B&&!!_.clearcoatRoughnessMap,ct=sn&&!!_.diffuseRoughnessMap,st=vt&&!!_.iridescenceMap,mt=vt&&!!_.iridescenceThicknessMap,St=Ke&&!!_.sheenColorMap,tt=Ke&&!!_.sheenRoughnessMap,nt=!!_.specularMap,xt=!!_.specularColorMap,U=!!_.specularIntensityMap,it=Zt&&!!_.transmissionMap,$=Zt&&!!_.thicknessMap,yt=!!_.gradientMap,ut=!!_.alphaMap,gt=_.alphaTest>0,Vt=!!_.alphaHash,he=!!_.extensions,ht=Ai;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Yt=V?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ae={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:zt,fragmentShader:J,defines:_.defines,customVertexShaderID:Et,customFragmentShaderID:Dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&I.instanceColor!==null,instancingMorph:Xt&&I.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:rt,envMap:pt,envMapMode:pt&&H.mapping,envMapPMREM:V,envMapMaxLod:V?Yt.length-1:null,envMapSize:V?Yt[0].width:null,aoMap:Q,lightMap:lt,bumpMap:Tt,normalMap:_t,displacementMap:ie,emissiveMap:kt,normalMapObjectSpace:_t&&_.normalMapType===df,normalMapTangentSpace:_t&&_.normalMapType===Xl,packedNormalMap:_t&&_.normalMapType===Xl&&Cx(_.normalMap.format),metalnessMap:ge,roughnessMap:ye,anisotropy:Ae,anisotropyMap:te,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:sn,diffuseRoughnessMap:ct,dispersion:pe,retroreflection:Be,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Ke,sheenColorMap:St,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:xt,specularIntensityMap:U,transmission:Zt,transmissionMap:it,thicknessMap:$,gradientMap:yt,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:gt,alphaHash:Vt,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:Q&&d(_.aoMap.channel),lightMapUv:lt&&d(_.lightMap.channel),bumpMapUv:Tt&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:ie&&d(_.displacementMap.channel),emissiveMapUv:kt&&d(_.emissiveMap.channel),metalnessMapUv:ge&&d(_.metalnessMap.channel),roughnessMapUv:ye&&d(_.roughnessMap.channel),anisotropyMapUv:te&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:xt&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:ut&&d(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_t||Ae),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(qt||ut),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:wt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Se.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&Se.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),x(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let S=f[_.type],C;if(S){let A=Ci[S];C=Yl.clone(A.uniforms)}else C=_.uniforms;return C}function v(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Ax(i,S,_,s),c.push(C),h.set(S,C)),C}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function g(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:g}}function Ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,x){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:x},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=o(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=x),t++,b}function l(f,d,p,y,m,x,b){b.reversedDepth===!0&&(m=-m);let v=a(f,d,p,y,m,x);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(f,d,p,y,m,x){let b=a(f,d,p,y,m,x);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||Lx),n.length>1&&n.sort(d||Jf),s.length>1&&s.sort(d||Jf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ft};break;case"SpotLight":e={position:new L,direction:new L,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new re,o=new re;function a(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,y=0,m=0,x=0,b=0,v=0,M=0,E=0,g=0,_=0,S=0,C=0,A=0;c.sort(Ox);for(let N=0,D=c.length;N<D;N++){let R=c[N],O=R.color,k=R.intensity,H=R.distance,K=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ds?K=R.shadow.map.texture:K=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*k,u+=O.g*k,f+=O.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],k);A++}else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=K;let wt=j.getViewportCount();for(let zt=0;zt<wt;zt++)n.sunShadowMatrix[y+zt]=j.getMatrix(zt),n.sunShadowCascade[y+zt]=j._cascadeData[zt];y+=wt,p++}n.sun[d]=G,d++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=G,m++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[b]=G;let j=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[b]=j.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=K,_++}b++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=G,v++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let j=R.shadow,et=e.get(R);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[x]=et,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=R.shadow.matrix,g++}n.point[x]=G,x++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[M]=G,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==b||I.rectAreaLength!==v||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==E||I.numPointShadows!==g||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=v,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=g,n.pointShadowMap.length=g,n.pointShadowMatrix.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=d,I.directionalLength=m,I.pointLength=x,I.spotLength=b,I.rectAreaLength=v,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=E,I.numPointShadows=g,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=A,n.version=Fx++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,x=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let M=c[b];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function $f(i){let t=new Bx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $f(i),t.set(s,[a])):r>=o.length?(a=new $f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Vx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jf=new re,Uo=new L,Eh=new L;function Wx(i,t,e){let n=new ss,s=new at,r=new at,o=new He,a=new Xa,l=new qa,c={},h=e.maxTextureSize,u={[fs]:bn,[bn]:fs,[An]:An},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Hx,fragmentShader:kx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let x=this.type;this.render=function(g,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||g.length===0)return;this.type===sl&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=g.length;R<O;R++){let k=g[R],H=k.shadow;if(H===void 0){Jt("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sr){if(k.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Wn(s.x,s.y,{format:ds,type:si,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Xi(s.x,s.y,hi),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Sn,H.map.depthTexture.magFilter=Sn}else k.isPointLight?(H.map=new Oo(s.x),H.map.depthTexture=new ao(s.x,yi)):(H.map=new Wn(s.x,s.y),H.map.depthTexture=new Xi(s.x,s.y,yi)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Vi,this.type===Rs?(H.map.depthTexture.compareFunction=G?hh:ch,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Sn,H.map.depthTexture.magFilter=Sn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,S);let et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let wt=0;wt<j;wt++){let zt=H.getCamera(wt);if(k.isPointLight){let J=H.camera,Et=H.matrix,Dt=k.distance||J.far;Dt!==J.far&&(J.far=Dt,J.updateProjectionMatrix()),Uo.setFromMatrixPosition(k.matrixWorld),J.position.copy(Uo),Eh.copy(J.position),Eh.add(Gx[wt]),J.up.copy(Vx[wt]),J.lookAt(Eh),J.updateMatrixWorld(),Et.makeTranslation(-Uo.x,-Uo.y,-Uo.z),jf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jf,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(wt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o)}n=H.getFrustum(wt),M(_,S,zt,k,et,this.type)}H.isPointLightShadow!==!0&&this.type===Sr&&b(H,S),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,I)};function b(g,_){let S=t.update(y);f.defines.VSM_SAMPLES!==g.blurSamples&&(f.defines.VSM_SAMPLES=g.blurSamples,d.defines.VSM_SAMPLES=g.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),g.mapPass===null?g.mapPass=new Wn(s.x,s.y,{format:ds,type:si}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),f.uniforms.shadow_pass.value=g.map.depthTexture,f.uniforms.resolution.value.set(g.map.width,g.map.height),f.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,y,null),d.uniforms.shadow_pass.value=g.mapPass.texture,d.uniforms.resolution.value.set(g.map.width,g.map.height),d.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(_,null,S,d,y,null)}function v(g,_,S,C){let A=null,I=S.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,D=_.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let O=R[D];O===void 0&&(O=A.clone(),R[D]=O,_.addEventListener("dispose",E)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Sr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function M(g,_,S,C,A,I){if(g.visible===!1)return;if(g.layers.test(A)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&I===Sr)&&(!g.frustumCulled||g.intersectsFrustum(n))){g.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,g.matrixWorld);let R=t.update(g),O=g.material;if(Array.isArray(O)){let k=R.groups;for(let H=0,K=k.length;H<K;H++){let G=k[H],j=O[G.materialIndex];if(j&&j.visible){let et=v(g,j,C,I);g.onBeforeShadow(i,g,_,S,R,et,G),i.renderBufferDirect(S,null,R,et,g,G),g.onAfterShadow(i,g,_,S,R,et,G)}}}else if(O.visible){let k=v(g,O,C,I);g.onBeforeShadow(i,g,_,S,R,k,null),i.renderBufferDirect(S,null,R,k,g,null),g.onAfterShadow(i,g,_,S,R,k,null)}}let D=g.children;for(let R=0,O=D.length;R<O;R++)M(D[R],_,S,C,A,I)}function E(g){g.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],A=g.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Xx(i,t){function e(){let U=!1,it=new He,$=null,yt=new He(0,0,0,0);return{setMask:function(ut){$!==ut&&!U&&(i.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){U=ut},setClear:function(ut,gt,Vt,he,ht){ht===!0&&(ut*=he,gt*=he,Vt*=he),it.set(ut,gt,Vt,he),yt.equals(it)===!1&&(i.clearColor(ut,gt,Vt,he),yt.copy(it))},reset:function(){U=!1,$=null,yt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,$=null,yt=null,ut=null;return{setReversed:function(gt){if(it!==gt){let Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),it=gt;let he=ut;ut=null,this.setClear(he)}},getReversed:function(){return it},setTest:function(gt){gt?At(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(gt){$!==gt&&!U&&(i.depthMask(gt),$=gt)},setFunc:function(gt){if(it&&(gt=bf[gt]),yt!==gt){switch(gt){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){ut!==gt&&(ut=gt,it&&(gt=1-gt),i.clearDepth(gt))},reset:function(){U=!1,$=null,yt=null,ut=null,it=!1}}}function s(){let U=!1,it=null,$=null,yt=null,ut=null,gt=null,Vt=null,he=null,ht=null;return{setTest:function(Yt){U||(Yt?At(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!U&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,ae,Rt){($!==Yt||yt!==ae||ut!==Rt)&&(i.stencilFunc(Yt,ae,Rt),$=Yt,yt=ae,ut=Rt)},setOp:function(Yt,ae,Rt){(gt!==Yt||Vt!==ae||he!==Rt)&&(i.stencilOp(Yt,ae,Rt),gt=Yt,Vt=ae,he=Rt)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ht!==Yt&&(i.clearStencil(Yt),ht=Yt)},reset:function(){U=!1,it=null,$=null,yt=null,ut=null,gt=null,Vt=null,he=null,ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,x=null,b=null,v=null,M=null,E=null,g=null,_=null,S=new ft(0,0,0),C=0,A=!1,I=null,N=null,D=null,R=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=K>=2);let j=null,et={},wt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),J=new He().fromArray(wt),Et=new He().fromArray(zt);function Dt(U,it,$,yt){let ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(it+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}let Gt={};Gt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(ir),Tt(!1),_t(Wc),At(i.CULL_FACE),Q(Cs);function At(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Xt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ne(U,it){return f[U]!==it?(i.bindFramebuffer(U,it),f[U]=it,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function qt(U,it){let $=p,yt=!1;if(U){$=d.get(it),$===void 0&&($=[],d.set(it,$));let ut=U.textures;if($.length!==ut.length||$[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Vt=ut.length;gt<Vt;gt++)$[gt]=i.COLOR_ATTACHMENT0+gt;$.length=ut.length,yt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,yt=!0);yt&&i.drawBuffers($)}function rt(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let pt={[Ps]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};pt[Yu]=i.MIN,pt[Zu]=i.MAX;let V={[Ju]:i.ZERO,[Ku]:i.ONE,[$u]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(U,it,$,yt,ut,gt,Vt,he,ht,Yt){if(U===Cs){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(At(i.BLEND),m=!0),U!==Wu){if(U!==x||Yt!==A){if((b!==Ps||E!==Ps)&&(i.blendEquation(i.FUNC_ADD),b=Ps,E=Ps),Yt)switch(U){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",U);break}else switch(U){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",U);break}v=null,M=null,g=null,_=null,S.set(0,0,0),C=0,x=U,A=Yt}return}ut=ut||it,gt=gt||$,Vt=Vt||yt,(it!==b||ut!==E)&&(i.blendEquationSeparate(pt[it],pt[ut]),b=it,E=ut),($!==v||yt!==M||gt!==g||Vt!==_)&&(i.blendFuncSeparate(V[$],V[yt],V[gt],V[Vt]),v=$,M=yt,g=gt,_=Vt),(he.equals(S)===!1||ht!==C)&&(i.blendColor(he.r,he.g,he.b,ht),S.copy(he),C=ht),x=U,A=!1}function lt(U,it){U.side===An?Xt(i.CULL_FACE):At(i.CULL_FACE);let $=U.side===bn;it&&($=!$),Tt($),U.blending===br&&U.transparent===!1?Q(Cs):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let yt=U.stencilWrite;a.setTest(yt),yt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function _t(U){U!==Gu?(At(i.CULL_FACE),U!==N&&(U===Wc?i.cullFace(i.BACK):U===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),N=U}function ie(U){U!==D&&(H&&i.lineWidth(U),D=U)}function kt(U,it,$){U?(At(i.POLYGON_OFFSET_FILL),(R!==it||O!==$)&&(R=it,O=$,o.getReversed()&&(it=-it,$=-$),i.polygonOffset(it,$))):Xt(i.POLYGON_OFFSET_FILL)}function ge(U){U?At(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function ye(U){U===void 0&&(U=i.TEXTURE0+k-1),j!==U&&(i.activeTexture(U),j=U)}function Ae(U,it,$){$===void 0&&(j===null?$=i.TEXTURE0+k-1:$=j);let yt=et[$];yt===void 0&&(yt={type:void 0,texture:void 0},et[$]=yt),(yt.type!==U||yt.texture!==it)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(U,it||Gt[U]),yt.type=U,yt.texture=it)}function B(){let U=et[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function sn(){try{i.compressedTexImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Be(){try{i.texSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function vt(){try{i.texSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function te(){try{i.texStorage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function q(){try{i.texImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function ct(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function st(U,it){u[U]!==it&&(i.pixelStorei(U,it),u[U]=it)}function mt(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function St(U){Et.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Et.copy(U))}function tt(U,it){let $=c.get(it);$===void 0&&($=new WeakMap,c.set(it,$));let yt=$.get(U);yt===void 0&&(yt=i.getUniformBlockIndex(it,U.name),i.uniformBlockBinding(it,yt,yt),$.set(U,yt))}function nt(U,it,$){let ut=c.get(it).get(U);l[ut]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,$),l[ut]=$)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,x=null,b=null,v=null,M=null,E=null,g=null,_=null,S=new ft(0,0,0),C=0,A=!1,I=null,N=null,D=null,R=null,O=null,J.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Xt,bindFramebuffer:Ne,drawBuffers:qt,useProgram:rt,setBlending:Q,setMaterial:lt,setFlipSided:Tt,setCullFace:_t,setLineWidth:ie,setPolygonOffset:kt,setScissorTest:ge,activeTexture:ye,bindTexture:Ae,unbindTexture:B,compressedTexImage2D:sn,compressedTexImage3D:pe,texImage2D:T,texImage3D:q,pixelStorei:st,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:nt,texStorage2D:te,texStorage3D:P,texSubImage2D:Be,texSubImage3D:vt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Zt,scissor:mt,viewport:St,reset:xt}}function qx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return m?new OffscreenCanvas(P,T):$r("canvas")}function b(P,T,q){let ct=1,st=te(P);if((st.width>q||st.height>q)&&(ct=q/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let mt=Math.floor(ct*st.width),St=Math.floor(ct*st.height);f===void 0&&(f=x(mt,St));let tt=T?x(mt,St):f;return tt.width=mt,tt.height=St,tt.getContext("2d").drawImage(P,0,0,mt,St),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+St+")."),tt}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function v(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(P,T,q,ct,st,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&St&&(tt=St.R16_EXT),q===i.SHORT&&St&&(tt=St.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),T===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&St&&(tt=St.RG16_EXT),q===i.SHORT&&St&&(tt=St.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&St&&(tt=St.RGB16_EXT),q===i.SHORT&&St&&(tt=St.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){let nt=mt?Kr:Se.getTransfer(st);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=nt===Ie?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&St&&(tt=St.RGBA16_EXT),q===i.SHORT&&St&&(tt=St.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(P,T){let q;return P?T===null||T===yi||T===Ls?q=i.DEPTH24_STENCIL8:T===hi?q=i.DEPTH32F_STENCIL8:T===Tr&&(q=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Ls?q=i.DEPTH_COMPONENT24:T===hi?q=i.DEPTH_COMPONENT32F:T===Tr&&(q=i.DEPTH_COMPONENT16),q}function S(P,T){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Gn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),y.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function I(P){D(P.target)}function N(P){R(P.target)}function D(P){P.removeEventListener("dispose",I),A(P),k(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function R(P){P.removeEventListener("dispose",N),A(P),K(P)}function O(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):D(T))}p.clear(),u.clear()}function k(P){let T=n.get(P);if(T.__webglInit===void 0)return;let q=P.source,ct=d.get(q);if(ct){let st=ct[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(P),Object.keys(ct).length===0&&d.delete(q)}n.remove(P)}function H(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let q=P.source,ct=d.get(q);delete ct[T.__cacheKey],o.memory.textures--}function K(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&D(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let mt=0;mt<T.__webglFramebuffer[st].length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[st][mt]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=P.textures;for(let st=0,mt=ct.length;st<mt;st++){let St=n.get(ct[st]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[st])}n.remove(P)}let G=0;function j(){G=0}function et(){return G}function wt(P){G=P}function zt(){let P=G;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function J(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Et(P,T){let q=n.get(P);if(P.isVideoTexture&&Ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ct=P.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function Dt(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){lt(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function Gt(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){lt(q,P,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function At(P,T){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Tt(q,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let Xt={[sr]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},Ne={[Sn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},qt={[mf]:i.NEVER,[uh]:i.ALWAYS,[gf]:i.LESS,[ch]:i.LEQUAL,[_f]:i.EQUAL,[hh]:i.GEQUAL,[xf]:i.GREATER,[yf]:i.NOTEQUAL};function rt(P,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Gn||T.magFilter===al||T.magFilter===Ro||T.magFilter===qi||T.minFilter===Gn||T.minFilter===al||T.minFilter===Ro||T.minFilter===qi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Xt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ne[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ne[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,qt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Ro&&T.minFilter!==qi||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pt(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let ct=T.source,st=d.get(ct);st===void 0&&(st={},d.set(ct,st));let mt=J(T);if(mt!==P.__cacheKey){st[mt]===void 0&&(st[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[mt].usedTimes++;let St=st[P.__cacheKey];St!==void 0&&(st[P.__cacheKey].usedTimes--,St.usedTimes===0&&H(T)),P.__cacheKey=mt,P.__webglTexture=st[mt].texture}return q}function V(P,T,q){return Math.floor(Math.floor(P/q)/T)}function Q(P,T,q,ct){let mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,ct,T.data);else{mt.sort((U,it)=>U.start-it.start);let St=0;for(let U=1;U<mt.length;U++){let it=mt[St],$=mt[U],yt=it.start+it.count,ut=V($.start,T.width,4),gt=V(it.start,T.width,4);$.start<=yt+1&&ut===gt&&V($.start+$.count-1,T.width,4)===ut?it.count=Math.max(it.count,$.start+$.count-it.start):(++St,mt[St]=$)}mt.length=St+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,it=mt.length;U<it;U++){let $=mt[U],yt=Math.floor($.start/4),ut=Math.ceil($.count/4),gt=yt%T.width,Vt=Math.floor(yt/T.width),he=ut,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Vt,he,ht,q,ct,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function lt(P,T,q){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let st=pt(P,T),mt=T.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+q);let St=n.get(mt);if(mt.version!==St.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=Se.getPrimaries(Se.workingColorSpace),Yt=T.colorSpace===Zi?null:Se.getPrimaries(T.colorSpace),ae=T.colorSpace===Zi||ht===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=b(T.image,!1,s.maxTextureSize);nt=Zt(T,nt);let xt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),it=g(T.internalFormat,xt,U,T.normalized,T.colorSpace,T.isVideoTexture);rt(ct,T);let $,yt=T.mipmaps,ut=T.isVideoTexture!==!0,gt=St.__version===void 0||st===!0,Vt=mt.dataReady,he=S(T,nt);if(T.isDepthTexture)it=_(T.format===Yi,T.type),gt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,U,null));else if(T.isDataTexture)if(yt.length>0){ut&&gt&&e.texStorage2D(i.TEXTURE_2D,he,it,yt[0].width,yt[0].height);for(let ht=0,Yt=yt.length;ht<Yt;ht++)$=yt[ht],ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,xt,U,$.data):e.texImage2D(i.TEXTURE_2D,ht,it,$.width,$.height,0,xt,U,$.data);T.generateMipmaps=!1}else ut?(gt&&e.texStorage2D(i.TEXTURE_2D,he,it,nt.width,nt.height),Vt&&Q(T,nt,xt,U)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,U,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,it,yt[0].width,yt[0].height,nt.depth);for(let ht=0,Yt=yt.length;ht<Yt;ht++)if($=yt[ht],T.format!==Mi)if(xt!==null)if(ut){if(Vt)if(T.layerUpdates.size>0){let ae=Sh($.width,$.height,T.format,T.type);for(let Rt of T.layerUpdates){let Le=$.data.subarray(Rt*ae/$.data.BYTES_PER_ELEMENT,(Rt+1)*ae/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Rt,$.width,$.height,1,xt,Le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,nt.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,it,$.width,$.height,nt.depth,0,$.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,nt.depth,xt,U,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,it,$.width,$.height,nt.depth,0,xt,U,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&gt&&e.texStorage2D(i.TEXTURE_2D,he,it,yt[0].width,yt[0].height);for(let ht=0,Yt=yt.length;ht<Yt;ht++)$=yt[ht],T.format!==Mi?xt!==null?ut?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,it,$.width,$.height,0,$.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,$.width,$.height,xt,U,$.data):e.texImage2D(i.TEXTURE_2D,ht,it,$.width,$.height,0,xt,U,$.data)}else if(T.isDataArrayTexture)if(ut){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,it,nt.width,nt.height,nt.depth),Vt)if(T.layerUpdates.size>0){let ht=Sh(nt.width,nt.height,T.format,T.type);for(let Yt of T.layerUpdates){let ae=nt.data.subarray(Yt*ht/nt.data.BYTES_PER_ELEMENT,(Yt+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,nt.width,nt.height,1,xt,U,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,U,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,xt,U,nt.data);else if(T.isData3DTexture)ut?(gt&&e.texStorage3D(i.TEXTURE_3D,he,it,nt.width,nt.height,nt.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,U,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,xt,U,nt.data);else if(T.isFramebufferTexture){if(gt)if(ut)e.texStorage2D(i.TEXTURE_2D,he,it,nt.width,nt.height);else{let ht=nt.width,Yt=nt.height;for(let ae=0;ae<he;ae++)e.texImage2D(i.TEXTURE_2D,ae,it,ht,Yt,0,xt,U,null),ht>>=1,Yt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),nt.parentNode!==ht){ht.appendChild(nt),u.add(T),ht.onpaint=Yt=>{let ae=Yt.changedElements;for(let Rt of u)ae.includes(Rt.image)&&(Rt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let ae=i.RGBA,Rt=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Rt,Le,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(ut&&gt){let ht=te(yt[0]);e.texStorage2D(i.TEXTURE_2D,he,it,ht.width,ht.height)}for(let ht=0,Yt=yt.length;ht<Yt;ht++)$=yt[ht],ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,U,$):e.texImage2D(i.TEXTURE_2D,ht,it,xt,U,$);T.generateMipmaps=!1}else if(ut){if(gt){let ht=te(nt);e.texStorage2D(i.TEXTURE_2D,he,it,ht.width,ht.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,U,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,xt,U,nt);v(T)&&T.mipmapsAutoUpdate===!0&&M(ct),St.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Tt(P,T,q){if(T.image.length!==6)return;let ct=pt(P,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let mt=n.get(st);if(st.version!==mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let St=Se.getPrimaries(Se.workingColorSpace),tt=T.colorSpace===Zi?null:Se.getPrimaries(T.colorSpace),nt=T.colorSpace===Zi||St===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,it=[];for(let Rt=0;Rt<6;Rt++)!xt&&!U?it[Rt]=b(T.image[Rt],!0,s.maxCubemapSize):it[Rt]=U?T.image[Rt].image:T.image[Rt],it[Rt]=Zt(T,it[Rt]);let $=it[0],yt=r.convert(T.format,T.colorSpace),ut=r.convert(T.type),gt=g(T.internalFormat,yt,ut,T.normalized,T.colorSpace),Vt=T.isVideoTexture!==!0,he=mt.__version===void 0||ct===!0,ht=st.dataReady,Yt=S(T,$);rt(i.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(gt=_(T.format===Yi,T.type),he)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,gt,$.width,$.height,0,yt,ut,null)}else if(xt){Vt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,$.width,$.height);for(let Rt=0;Rt<6;Rt++){ae=it[Rt].mipmaps;for(let Le=0;Le<ae.length;Le++){let xn=ae[Le];T.format!==Mi?yt!==null?Vt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le,0,0,xn.width,xn.height,yt,xn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le,gt,xn.width,xn.height,0,xn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le,0,0,xn.width,xn.height,yt,ut,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le,gt,xn.width,xn.height,0,yt,ut,xn.data)}}}else{if(ae=T.mipmaps,Vt&&he){ae.length>0&&Yt++;let Rt=te(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(U){Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,it[Rt].width,it[Rt].height,yt,ut,it[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,gt,it[Rt].width,it[Rt].height,0,yt,ut,it[Rt].data);for(let Le=0;Le<ae.length;Le++){let $i=ae[Le].image[Rt].image;Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le+1,0,0,$i.width,$i.height,yt,ut,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le+1,gt,$i.width,$i.height,0,yt,ut,$i.data)}}else{Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,yt,ut,it[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,gt,yt,ut,it[Rt]);for(let Le=0;Le<ae.length;Le++){let xn=ae[Le];Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le+1,0,0,yt,ut,xn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Le+1,gt,yt,ut,xn.image[Rt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),mt.__version=st.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _t(P,T,q,ct,st,mt){let St=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),nt=g(q.internalFormat,St,tt,q.normalized,q.colorSpace),xt=n.get(T),U=n.get(q);if(U.__renderTarget=T,!xt.__hasExternalTextures){let it=Math.max(1,T.width>>mt),$=Math.max(1,T.height>>mt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,nt,it,$,T.depth,0,St,tt,null):e.texImage2D(st,mt,nt,it,$,0,St,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,st,U.__webglTexture,0,Be(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,st,U.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ct=T.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,mt=_(T.stencilBuffer,st),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),mt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let ct=T.textures;for(let st=0;st<ct.length;st++){let mt=ct[st],St=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),nt=g(mt.internalFormat,St,tt,mt.normalized,mt.colorSpace);vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),nt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(P,T,q){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let mt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),ct?At(T.depthTexture,0):Et(T.depthTexture,0);let St=st.__webglTexture,tt=Be(T),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=T.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,St,0);else if(T.depthTexture.format===Yi)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(P){let T=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ct}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)kt(T.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],P,0):kt(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),ie(T.__webglDepthbuffer[ct],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ie(T.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,q){let ct=n.get(P);T!==void 0&&_t(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ge(P)}function Ae(P){let T=P.texture,q=n.get(P),ct=n.get(T);P.addEventListener("dispose",N),C(P);let st=P.textures,mt=P.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),mt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(St)for(let tt=0,nt=st.length;tt<nt;tt++){let xt=n.get(st[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let nt=st[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let xt=r.convert(nt.format,nt.colorSpace),U=r.convert(nt.type),it=g(nt.internalFormat,xt,U,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),$=Be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,it,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)_t(q.__webglFramebuffer[tt][nt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else _t(q.__webglFramebuffer[tt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let tt=0,nt=st.length;tt<nt;tt++){let xt=st[tt],U=n.get(xt),it=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,U.__webglTexture),rt(it,xt),_t(q.__webglFramebuffer,P,xt,i.COLOR_ATTACHMENT0+tt,it,0),v(xt)&&M(it)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),rt(tt,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)_t(q.__webglFramebuffer[nt],P,T,i.COLOR_ATTACHMENT0,tt,nt);else _t(q.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,tt,0);v(T)?M(tt):T.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ge(P)}function B(P){let T=P.textures;for(let q=0,ct=T.length;q<ct;q++){let st=T[q];if(v(st)&&st.mipmapsAutoUpdate===!0){let mt=E(P),St=n.get(st).__webglTexture;e.bindTexture(mt,St),M(mt),e.unbindTexture()}}}let sn=[];function pe(P){if(P.samples>0){if(vt(P)===!1){let T=P.textures,q=P.width,ct=P.height,st=i.COLOR_BUFFER_BIT,mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),tt=T.length>1;if(tt)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let U=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,st,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&sn.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let U=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Be(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Zt(P,T){let q=P.colorSpace,ct=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Jr&&q!==Zi&&(Se.getTransfer(q)===Ie?(ct!==Mi||st!==Zn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),T}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=wt,this.setTexture2D=Et,this.setTexture2DArray=Dt,this.setTexture3D=Gt,this.setTextureCube=At,this.rebindTextures=ye,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=vt,this.dispose=O}function Yx(i,t){function e(n,s=Zi){let r,o=Se.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===lh)return i.RGB;if(n===Mi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===vl||n===Sl||n===bl||n===Do||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Hl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===No||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Ih,x={},b=e.getContextAttributes(),v=null,M=null,E=[],g=[],_=new at,S=null,C=null,A=new Nn;A.viewport=new He;let I=new Nn;I.viewport=new He;let N=[A,I],D=new il,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Et=E[J];return Et===void 0&&(Et=new hr,E[J]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(J){let Et=E[J];return Et===void 0&&(Et=new hr,E[J]=Et),Et.getGripSpace()},this.getHand=function(J){let Et=E[J];return Et===void 0&&(Et=new hr,E[J]=Et),Et.getHandSpace()};function k(J){let Et=g.indexOf(J.inputSource);if(Et===-1)return;let Dt=E[Et];Dt!==void 0&&(Dt.update(J.inputSource,J.frame,c||o),Dt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let J=0;J<E.length;J++){let Et=g[J];Et!==null&&(g[J]=null,E[J].disconnect(Et))}R=null,O=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(v),d=null,f=null,u=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Gt=null,At=null;b.depth&&(At=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=b.stencil?Yi:Vi,Gt=b.stencil?Ls:yi);let Xt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Wn(f.textureWidth,f.textureHeight,{format:Mi,type:Zn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wn(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(J){for(let Et=0;Et<J.removed.length;Et++){let Dt=J.removed[Et],Gt=g.indexOf(Dt);Gt>=0&&(g[Gt]=null,E[Gt].disconnect(Dt))}for(let Et=0;Et<J.added.length;Et++){let Dt=J.added[Et],Gt=g.indexOf(Dt);if(Gt===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=g.length){g.push(Dt),Gt=Xt;break}else if(g[Xt]===null){g[Xt]=Dt,Gt=Xt;break}if(Gt===-1)break}let At=E[Gt];At&&At.connect(Dt)}}function G(J,Et){Et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Et=J.near,Dt=J.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),D.near=I.near=A.near=Et,D.far=I.far=A.far=Dt,(R!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,O=D.far),D.layers.mask=J.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Gt=J.parent,At=D.cameras;G(D,Gt);for(let Xt=0;Xt<At.length;Xt++)G(At[Xt],Gt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),j(J,D,Gt)};function j(J,Et,Dt){Dt===null?J.matrix.copy(Et.matrixWorld):(J.matrix.copy(Dt.matrixWorld),J.matrix.invert(),J.matrix.multiply(Et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Et.projectionMatrix),J.projectionMatrixInverse.copy(Et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return x[J]};let et=null;function wt(J,Et){if(h=Et.getViewerPose(c||o),p=Et,h!==null){let Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,Gt=!0);for(let qt=0;qt<Dt.length;qt++){let rt=Dt[qt],pt=null;if(d!==null)pt=d.getViewport(rt);else{let Q=u.getViewSubImage(f,rt);pt=Q.viewport,qt===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let V=N[qt];V===void 0&&(V=new Nn,V.layers.enable(qt),V.viewport=new He,N[qt]=V),V.matrix.fromArray(rt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(rt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(pt.x,pt.y,pt.width,pt.height),qt===0&&(D.matrix.copy(V.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Gt===!0&&D.cameras.push(V)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let qt=u.getDepthInformation(Dt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(At&&At.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Dt.length;qt++){let rt=Dt[qt].camera;if(rt){let pt=x[rt];pt||(pt=new lo,x[rt]=pt);let V=u.getCameraImage(rt);pt.sourceTexture=V}}}}for(let Dt=0;Dt<E.length;Dt++){let Gt=g[Dt],At=E[Dt];Gt!==null&&At!==void 0&&At.update(Gt,Et,c||o)}et&&et(J,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),p=null}let zt=new Qf;zt.setAnimationLoop(wt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},Kx=new re,cd=new ee;cd.set(-1,0,0,0,1,0,0,0,1);function $x(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,yh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,b,v,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,b,v):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===bn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===bn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let b=t.get(x),v=b.envMap,M=b.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,b,v){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*b,m.scale.value=v*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,b){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let b=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function o(b,v){let M=v.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,v){let M=s[b.id];M===void 0&&(p(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(b,E);let g=t.render.frame;r[b.id]!==g&&(c(b),r[b.id]=g)}function l(b){let v=i.createBuffer(),M=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],M=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let g=0,_=M.length;g<_;g++){let S=M[g];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],g,C,E);else h(S,g,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,v,M,E){if(f(b,v,M,E)===!0){let g=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let A=_[C],I=y(A,!0);u(A,b.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,b.__data)}}function u(b,v,M){typeof b=="number"||typeof b=="boolean"?v[M]=b:b.isMatrix3?(v[M]=b.elements[0],v[M+1]=b.elements[1],v[M+2]=b.elements[2],v[M+3]=0,v[M+4]=b.elements[3],v[M+5]=b.elements[4],v[M+6]=b.elements[5],v[M+7]=0,v[M+8]=b.elements[6],v[M+9]=b.elements[7],v[M+10]=b.elements[8],v[M+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-M),M):b.toArray(v,M)}function f(b,v,M,E){let g=b.value,_=v+"_"+M;if(Array.isArray(g)){E[_]===void 0&&(E[_]=[]);let S=E[_],C=!1;for(let A=0;A<g.length;A++)d(g[A],S,A)===!0&&(C=!0);return C}return d(g,E,_)}function d(b,v,M){if(v[M]===void 0)return typeof b=="number"||typeof b=="boolean"?v[M]=b:ArrayBuffer.isView(b)?v[M]=b.slice():v[M]=b.clone(),!0;{let E=v[M];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return v[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let v=b.uniforms,M=0,E=16;for(let _=0,S=v.length;_<S;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let A=0,I=C.length;A<I;A++){let N=C[A],D=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(v[_])||Array.isArray(N.value),O=M;for(let H=0,K=D.length;H<K;H++){let G=D[H],j=y(G,R),et=M%E,wt=et%j.boundary,zt=et+wt;M+=wt,zt!==0&&E-zt<j.storage&&(M+=E-zt),H===0&&(O=M),M+=j.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let g=M%E;return g>0&&(M+=E-g),b.__size=M,b.__cache={},this}function y(b,v){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let v=b.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:x}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function t1(){return Ri===null&&(Ri=new so(Qx,16,16,ds,si),Ri.name="DFG_LUT",Ri.minFilter=Gn,Ri.magFilter=Gn,Ri.wrapS=bi,Ri.wrapT=bi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Kl=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([pl,dl,fl]),x=new Set([Zn,yi,Tr,Ls,cl,hl]),b=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,g=null,_=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,D=null,R=null,O=null;this._outputColorSpace=kn;let k=0,H=0,K=null,G=-1,j=null,et=new He,wt=new He,zt=null,J=new ft(0),Et=0,Dt=e.width,Gt=e.height,At=1,Xt=null,Ne=null,qt=new He(0,0,Dt,Gt),rt=new He(0,0,Dt,Gt),pt=!1,V=new ss,Q=new Na,lt=!1,Tt=!1,_t=new re,ie=new L,kt=new He,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ae(){return K===null?At:1}let B=n;function sn(w,F){return e.getContext(w,F)}let pe,Be,vt,Ke,Zt,te,P,T,q,ct,st,mt,St,tt,nt,xt,U,it,$,yt,ut,gt,Vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){let F="webgl2";if(B=sn(F,w),B===null)throw sn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),$t("WebGLRenderer: "+w.message),w}function he(){pe=new u_(B),pe.init(),ut=new Yx(B,pe),Be=new t_(B,pe,t,ut),vt=new Xx(B,pe),Be.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),R=B.createFramebuffer(),O=B.createFramebuffer(),Ke=new p_(B),Zt=new Ix,te=new qx(B,pe,vt,Zt,Be,ut,Ke),P=new h_(A),T=new g0(B),gt=new jg(B,T),q=new f_(B,T,Ke,gt),ct=new g_(B,q,T,gt,Ke),it=new m_(B,Be,te),nt=new e_(Zt),st=new Px(A,P,pe,Be,gt,nt),mt=new $x(A,Zt),St=new Dx,tt=new zx(pe),U=new $g(A,P,vt,ct,p,l),xt=new Wx(A,ct,Be),Vt=new jx(B,Ke,Be,vt),$=new Qg(B,pe,Ke),yt=new d_(B,pe,Ke),Ke.programs=st.programs,A.capabilities=Be,A.extensions=pe,A.properties=Zt,A.renderLists=St,A.shadowMap=xt,A.state=vt,A.info=Ke}y!==Zn&&(C=new x_(y,e.width,e.height,a,s,r));let ht=new Lh(A,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(w){w!==void 0&&(At=w,this.setSize(Dt,Gt,!1))},this.getSize=function(w){return w.set(Dt,Gt)},this.setSize=function(w,F,Z=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=w,Gt=F,e.width=Math.floor(w*At),e.height=Math.floor(F*At),Z===!0&&(e.style.width=w+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Dt*At,Gt*At).floor()},this.setDrawingBufferSize=function(w,F,Z){Dt=w,Gt=F,At=Z,e.width=Math.floor(w*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(y===Zn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,F,Z,W){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,F,Z,W),vt.viewport(et.copy(qt).multiplyScalar(Ae()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,F,Z,W){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,F,Z,W),vt.scissor(wt.copy(rt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(w){vt.setScissorTest(pt=w)},this.setOpaqueSort=function(w){Xt=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Z=!0){let W=0;if(w){let Y=!1;if(K!==null){let bt=K.texture.format;Y=m.has(bt)}if(Y){let bt=K.texture.type,Ut=x.has(bt),Mt=U.getClearColor(),Pt=U.getClearAlpha(),Ht=Mt.r,se=Mt.g,Me=Mt.b;Ut?(b[0]=Ht,b[1]=se,b[2]=Me,b[3]=Pt,B.clearBufferuiv(B.COLOR,0,b)):(v[0]=Ht,v[1]=se,v[2]=Me,v[3]=Pt,B.clearBufferiv(B.COLOR,0,v))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),U.dispose(),St.dispose(),tt.dispose(),te.dispose(),Zt.dispose(),P.dispose(),ct.dispose(),q.dispose(),gt.dispose(),Vt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Xh),ht.removeEventListener("sessionend",qh),gs.stop()};function Yt(w){w.preventDefault(),jr("WebGLRenderer: Context Lost."),I=!0}function ae(){jr("WebGLRenderer: Context Restored."),I=!1;let w=Ke.autoReset,F=xt.enabled,Z=xt.autoUpdate,W=xt.needsUpdate,Y=xt.type;he(),Ke.autoReset=w,xt.enabled=F,xt.autoUpdate=Z,xt.needsUpdate=W,xt.type=Y}function Rt(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Le(w){let F=w.target;F.removeEventListener("dispose",Le),xn(F)}function xn(w){$i(w),Zt.remove(w)}function $i(w){let F=Zt.get(w).programs;F!==void 0&&(F.forEach(function(Z){st.releaseProgram(Z)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Z,W,Y,bt){F===null&&(F=ge);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=kd(w,F,Z,W,Y);vt.setMaterial(W,Ut);let Pt=Z.index,Ht=1;if(W.wireframe===!0){if(Pt=q.getWireframeAttribute(Z),Pt===void 0)return;Ht=2}let se=Z.drawRange,Me=Z.attributes.position,Ft=se.start*Ht,ve=(se.start+se.count)*Ht;bt!==null&&(Ft=Math.max(Ft,bt.start*Ht),ve=Math.min(ve,(bt.start+bt.count)*Ht)),Pt!==null?(Ft=Math.max(Ft,0),ve=Math.min(ve,Pt.count)):Me!=null&&(Ft=Math.max(Ft,0),ve=Math.min(ve,Me.count));let rn=ve-Ft;if(rn<0||rn===1/0)return;gt.setup(Y,W,Mt,Z,Pt);let ke,ze=$;if(Pt!==null&&(ke=T.get(Pt),ze=yt,ze.setIndex(ke)),Y.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Ae()),ze.setMode(B.LINES)):ze.setMode(B.TRIANGLES);else if(Y.isLine){let Pn=W.linewidth;Pn===void 0&&(Pn=1),vt.setLineWidth(Pn*Ae()),Y.isLineSegments?ze.setMode(B.LINES):Y.isLineLoop?ze.setMode(B.LINE_LOOP):ze.setMode(B.LINE_STRIP)}else Y.isPoints?ze.setMode(B.POINTS):Y.isSprite&&ze.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Pn=Y._multiDrawStarts,Ot=Y._multiDrawCounts,zn=Y._multiDrawCount,Ce=Pt?T.get(Pt).bytesPerElement:1,_s=Zt.get(W).currentProgram.getUniforms();for(let In=0;In<zn;In++)_s.setValue(B,"_gl_DrawID",In),ze.render(Pn[In]/Ce,Ot[In])}else if(Y.isInstancedMesh)ze.renderInstances(Ft,rn,Y.count);else if(Z.isInstancedBufferGeometry){let Pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,Pn);ze.renderInstances(Ft,rn,Ot)}else ze.render(Ft,rn)};function Wh(w,F,Z,W){N!==null&&w.isNodeMaterial&&N.setObject(W,w),lt===!0&&nt.setState(w,Z,!1),w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,Lr(w,F,W),w.side=fs,w.needsUpdate=!0,Lr(w,F,W),w.side=An):Lr(w,F,W)}this.compile=function(w,F,Z=null){Z===null&&(Z=w),N!==null&&N.renderStart(w,F,Z),g=tt.get(Z),g.init(F),S.push(g),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights(),N!==null&&N.updateLights(g.state.lightsArray),Tt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,Tt),lt===!0&&nt.setGlobalState(this.clippingPlanes,F),N!==null&&xt.render(g.state.shadowsArray,Z,F);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let Mt=bt[Ut];Wh(Mt,Z,F,Y),W.add(Mt)}else Wh(bt,Z,F,Y),W.add(bt)}),g=S.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(w,F,Z=null){let W=this.compile(w,F,Z);return new Promise(Y=>{function bt(){if(W.forEach(function(Ut){let Pt=Zt.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(Ut)}),W.size===0){Y(w);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let sc=null;function zd(w){sc&&sc(w)}function Xh(){gs.stop()}function qh(){gs.start()}let gs=new Qf;gs.setAnimationLoop(zd),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(w){sc=w,ht.setAnimationLoop(w),w===null?gs.stop():gs.start()},ht.addEventListener("sessionstart",Xh),ht.addEventListener("sessionend",qh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(w,F);let Z=ht.enabled===!0&&ht.isPresenting===!0,W=C!==null&&(K===null||Z)&&C.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,K),g=tt.get(w,S.length),g.init(F),g.state.textureUnits=te.getTextureUnits(),S.push(g),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Q.setFromArrayCamera(F):V.setFromProjectionMatrix(_t,ai,F.reversedDepth),Tt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,Tt),E=St.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&rc(Ut,F,-1/0,A.sortObjects)}rc(w,F,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(g.state.lightsArray),A.sortObjects===!0&&E.sort(Xt,Ne),ye=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ye&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&nt.beginShadows();let Y=g.state.shadowsArray;if(xt.render(Y,w,F),lt===!0&&nt.endShadows(),(W&&C.hasRenderPass())===!1){let Ut=E.opaque,Mt=E.transmissive;if(g.setupLights(),F.isArrayCamera){let Pt=F.cameras;if(Mt.length>0)for(let Ht=0,se=Pt.length;Ht<se;Ht++){let Me=Pt[Ht];Zh(Ut,Mt,w,Me)}ye&&U.render(w);for(let Ht=0,se=Pt.length;Ht<se;Ht++){let Me=Pt[Ht];Yh(E,w,Me,Me.viewport)}}else Mt.length>0&&Zh(Ut,Mt,w,F),ye&&U.render(w),Yh(E,w,F)}K!==null&&H===0&&(te.updateMultisampleRenderTarget(K),te.updateRenderTargetMipmap(K)),W&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),gt.resetDefaultState(),G=-1,j=null,S.pop(),S.length>0?(g=S[S.length-1],te.setTextureUnits(g.state.textureUnits),lt===!0&&nt.setGlobalState(A.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function rc(w,F,Z,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){let Ut=F.isArrayCamera?Q:V;if(!w.frustumCulled||w.intersectsFrustum(Ut)){W&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);let Mt=ct.update(w),Pt=w.material;Pt.visible&&E.push(w,Mt,Pt,Z,kt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=F.isArrayCamera?Q:V;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let Mt=ct.update(w),Pt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(Pt)){let Ht=Mt.groups;for(let se=0,Me=Ht.length;se<Me;se++){let Ft=Ht[se],ve=Pt[Ft.materialIndex];ve&&ve.visible&&E.push(w,Mt,ve,Z,kt.z,Ft,F)}}else Pt.visible&&E.push(w,Mt,Pt,Z,kt.z,null,F)}}}let bt=w.children;for(let Ut=0,Mt=bt.length;Ut<Mt;Ut++)rc(bt[Ut],F,Z,W)}function Yh(w,F,Z,W){let{opaque:Y,transmissive:bt,transparent:Ut}=w;g.setupLightsView(Z),lt===!0&&nt.setGlobalState(A.clippingPlanes,Z),W&&vt.viewport(et.copy(W)),Y.length>0&&Go(Y,F,Z),bt.length>0&&Go(bt,F,Z),Ut.length>0&&Go(Ut,F,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Zh(w,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[W.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[W.id]=new Wn(1,1,{generateMipmaps:!0,type:Ft?si:Zn,minFilter:qi,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=g.state.transmissionRenderTarget[W.id],Ut=W.viewport||et;bt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(J),Et=A.getClearAlpha(),Et<1&&A.setClearColor(16777215,.5),A.clear(),ye&&U.render(Z);let se=A.toneMapping;A.toneMapping=Ai;let Me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),g.setupLightsView(W),lt===!0&&nt.setGlobalState(A.clippingPlanes,W),Go(w,Z,W),te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ve=0,rn=F.length;ve<rn;ve++){let ke=F[ve],{object:ze,geometry:Pn,material:Ot,group:zn}=ke;if(Ot.side===An&&ze.layers.test(W.layers)){let Ce=Ot.side;Ot.side=bn,Ot.needsUpdate=!0,Jh(ze,Z,W,Pn,Ot,zn),Ot.side=Ce,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt))}A.setRenderTarget(Mt,Pt,Ht),A.setClearColor(J,Et),Me!==void 0&&(W.viewport=Me),A.toneMapping=se}function Go(w,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,bt=w.length;Y<bt;Y++){let Ut=w[Y],{object:Mt,geometry:Pt,group:Ht}=Ut,se=Ut.material;se.allowOverride===!0&&W!==null&&(se=W),Mt.layers.test(Z.layers)&&Jh(Mt,F,Z,Pt,se,Ht)}}function Jh(w,F,Z,W,Y,bt){N!==null&&Y.isNodeMaterial&&N.setObject(w,Y),w.onBeforeRender(A,F,Z,W,Y,bt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,F,Z,W,w,bt),Y.transparent===!0&&Y.side===An&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,A.renderBufferDirect(Z,F,W,Y,w,bt),Y.side=fs,Y.needsUpdate=!0,A.renderBufferDirect(Z,F,W,Y,w,bt),Y.side=An):A.renderBufferDirect(Z,F,W,Y,w,bt),w.onAfterRender(A,F,Z,W,Y,bt)}function Kh(w){let F=0;for(let Z of w)Z.texture!==null&&F++;return F}function Lr(w,F,Z){F.isScene!==!0&&(F=ge);let W=Zt.get(w),Y=g.state.lights,bt=g.state.shadowsArray,Ut=Y.state.version,Mt=st.getParameters(w,Y.state,bt,F,Z,g.state.lightProbeGridArray),Pt=st.getProgramCacheKey(Mt),Ht=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=P.get(w.envMap||W.environment,se),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",Le),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let Me=Ht.get(Pt);if(Me!==void 0){if(W.currentProgram===Me&&W.lightsStateVersion===Ut)return jh(w,Mt),Me}else Mt.uniforms=st.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Z,Mt),w.onBeforeCompile(Mt,A),Me=st.acquireProgram(Mt,Pt),Ht.set(Pt,Me),W.uniforms=Mt.uniforms;let Ft=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),jh(w,Mt),W.needsLights=Vd(w),W.lightsStateVersion=Ut,W.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.lightProbe.value=Y.state.probe,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Kh(g.state.lightProbeGridArray),W.currentProgram=Me,W.uniformsList=null,Me}function Hd(w,F,Z,W,Y){let bt=Zt.get(w),Ut=bt.currentProgram.id+","+W+","+Y,Mt=bt.programVariants.get(Ut);return Mt===void 0?(Mt=Lr(w,F,Z),bt.programVariants.set(Ut,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=Y),Mt}function $h(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=wr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function jh(w,F){let Z=Zt.get(w);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function kd(w,F,Z,W,Y){F.isScene!==!0&&(F=ge),te.resetTextureUnits();let bt=F.fog,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Mt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Se.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=P.get(W.envMap||Ut,Pt),se=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Me=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!Z.morphAttributes.position,ve=!!Z.morphAttributes.normal,rn=!!Z.morphAttributes.color,ke=Ai;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ke=A.toneMapping);let ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pn=ze!==void 0?ze.length:0,Ot=Zt.get(W),zn=g.state.lights;if(lt===!0&&(Tt===!0||w!==j)){let Ye=w===j&&W.id===G;nt.setState(W,w,Ye)}let Ce=!1,_s=!1;W.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==zn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Ht||W.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==se||Ot.vertexTangents!==Me||Ot.morphTargets!==Ft||Ot.morphNormals!==ve||Ot.morphColors!==rn||Ot.morphTargetsCount!==Pn||Ot.numLightProbeGrids!==Kh(g.state.lightProbeGridArray)?Ce=!0:(Ot.outputColorSpace!==Mt||Ot.toneMapping!==ke)&&(_s=!0):(Ce=!0,Ot.__version=W.version);let In=Ot.currentProgram;(Ce===!0||_s===!0)&&(In=_s===!0?Hd(W,F,Y,Mt,ke):Lr(W,F,Y),N&&W.isNodeMaterial&&N.onUpdateProgram(W,In,Ot));let Vo=!1,ji=!1,xs=!1,Te=In.getUniforms(),wn=Ot.uniforms;if(vt.useProgram(In.program)&&(Vo=!0,ji=!0,xs=!0),W.id!==G&&(G=W.id,ji=!0),Vo||j!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",w.projectionMatrix),Te.setValue(B,"viewMatrix",w.matrixWorldInverse);let yn=Te.map.cameraPosition;yn!==void 0&&yn.setValue(B,ie.setFromMatrixPosition(w.matrixWorld)),Be.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Te.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,ji=!0,xs=!0)}if(Ot.needsLights&&(zn.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",zn.state.sunShadowMap,te),zn.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",zn.state.directionalShadowMap,te),zn.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",zn.state.spotShadowMap,te),zn.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",zn.state.pointShadowMap,te)),Y.isSkinnedMesh){Te.setOptional(B,Y,"bindMatrix"),Te.setOptional(B,Y,"bindMatrixInverse");let Ye=Y.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Te.setValue(B,"boneTexture",Ye.boneTexture,te))}Y.isBatchedMesh&&(Te.setOptional(B,Y,"batchingTexture"),Te.setValue(B,"batchingTexture",Y._matricesTexture,te),Te.setOptional(B,Y,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",Y._indirectTexture,te),Te.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",Y._colorsTexture,te));let fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&it.update(Y,Z,In),(ji||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,Te.setValue(B,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(wn.envMapIntensity.value=F.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=t1()),ji){if(Te.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&Gd(wn,xs),bt&&W.fog===!0&&mt.refreshFogUniforms(wn,bt),mt.refreshMaterialUniforms(wn,W,At,Gt,g.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ye=M,yn=0;for(let Ui of g.state.lightProbeGridArray)Ui.texture!==null&&(Ye.textures[yn]=Ui.texture,Ye.min[yn]=Ui.boundingBox.min,Ye.max[yn]=Ui.boundingBox.max,Ye.resolution[yn]=Ui.resolution,yn++);for(let Ui in Ye)Ye[Ui].length=yn;wn.probesSH.value=Ye.textures,wn.probesMin.value=Ye.min,wn.probesMax.value=Ye.max,wn.probesResolution.value=Ye.resolution}wr.upload(B,$h(Ot),wn,te)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wr.upload(B,$h(Ot),wn,te),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Te.setValue(B,"center",Y.center),Te.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Te.setValue(B,"normalMatrix",Y.normalMatrix),Te.setValue(B,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ye=W.uniformsGroups;for(let yn=0,Ui=Ye.length;yn<Ui;yn++){let tu=Ye[yn];Vt.update(tu,In),Vt.bind(tu,In)}}return In}function Gd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Vd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,F,Z){let W=Zt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Zt.get(w.texture).__webglTexture=F,Zt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Z=Zt.get(w);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Z=0){K=w,k=F,H=Z;let W=null,Y=!1,bt=!1;if(w){let Mt=Zt.get(w);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),et.copy(w.viewport),wt.copy(w.scissor),zt=w.scissorTest,vt.viewport(et),vt.scissor(wt),vt.setScissorTest(zt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(Mt.__hasExternalTextures)te.rebindTextures(w,Zt.get(w.texture).__webglTexture,Zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(Mt.__boundDepthTexture!==se){if(se!==null&&Zt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Ht=Zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?W=Ht[F][Z]:W=Ht[F],Y=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?W=Zt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[Z]:W=Ht,et.copy(w.viewport),wt.copy(w.scissor),zt=w.scissorTest}else et.copy(qt).multiplyScalar(At).floor(),wt.copy(rt).multiplyScalar(At).floor(),zt=pt;if(Z!==0&&(W=D),vt.bindFramebuffer(B.FRAMEBUFFER,W)&&vt.drawBuffers(w,W),vt.viewport(et),vt.scissor(wt),vt.setScissorTest(zt),Y){let Mt=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,Z)}else if(bt){let Mt=F;for(let Pt=0;Pt<w.textures.length;Pt++){let Ht=Zt.get(w.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,Z,Mt)}}else if(w!==null&&Z!==0){let Mt=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,Z)}G=-1};function Qh(w){let F=Zt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Be.textureFormatReadable(w.format),F.__typeReadable=Be.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Z,W,Y,bt,Ut,Mt=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){vt.bindFramebuffer(B.FRAMEBUFFER,Pt);try{let Ht=w.textures[Mt],se=Ht.format,Me=Ht.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ft=Qh(Ht);if(Ft.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&Z>=0&&Z<=w.height-Y&&B.readPixels(F,Z,W,Y,ut.convert(se),ut.convert(Me),bt)}finally{let Ht=K!==null?Zt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,F,Z,W,Y,bt,Ut,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(F>=0&&F<=w.width-W&&Z>=0&&Z<=w.height-Y){vt.bindFramebuffer(B.FRAMEBUFFER,Pt);let Ht=w.textures[Mt],se=Ht.format,Me=Ht.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ft=Qh(Ht);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(F,Z,W,Y,ut.convert(se),ut.convert(Me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=K!==null?Zt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,rn);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Sf(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ve),B.deleteSync(ke),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Z=0){let W=Math.pow(2,-Z),Y=Math.floor(w.image.width*W),bt=Math.floor(w.image.height*W),Ut=F!==null?F.x:0,Mt=F!==null?F.y:0;te.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ut,Mt,Y,bt),vt.unbindTexture()},this.copyTextureToTexture=function(w,F,Z=null,W=null,Y=0,bt=0){let Ut,Mt,Pt,Ht,se,Me,Ft,ve,rn,ke=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(Z!==null)Ut=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Pt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,se=Z.min.y,Me=Z.isBox3?Z.min.z:0;else{let Te=Math.pow(2,-Y);Ut=Math.floor(ke.width*Te),Mt=Math.floor(ke.height*Te),w.isDataArrayTexture?Pt=ke.depth:w.isData3DTexture?Pt=Math.floor(ke.depth*Te):Pt=1,Ht=0,se=0,Me=0}W!==null?(Ft=W.x,ve=W.y,rn=W.z):(Ft=0,ve=0,rn=0);let ze=ut.convert(F.format),Pn=ut.convert(F.type),Ot;F.isData3DTexture?(te.setTexture3D(F,0),Ot=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(te.setTexture2DArray(F,0),Ot=B.TEXTURE_2D_ARRAY):(te.setTexture2D(F,0),Ot=B.TEXTURE_2D),vt.activeTexture(B.TEXTURE0),vt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let zn=vt.getParameter(B.UNPACK_ROW_LENGTH),Ce=vt.getParameter(B.UNPACK_IMAGE_HEIGHT),_s=vt.getParameter(B.UNPACK_SKIP_PIXELS),In=vt.getParameter(B.UNPACK_SKIP_ROWS),Vo=vt.getParameter(B.UNPACK_SKIP_IMAGES);vt.pixelStorei(B.UNPACK_ROW_LENGTH,ke.width),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ke.height),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),vt.pixelStorei(B.UNPACK_SKIP_ROWS,se),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,Me);let ji=w.isDataArrayTexture||w.isData3DTexture,xs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Te=Zt.get(w),wn=Zt.get(F),fi=Zt.get(Te.__renderTarget),Ye=Zt.get(wn.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,fi.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let yn=0;yn<Pt;yn++)ji&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(w).__webglTexture,Y,Me+yn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(F).__webglTexture,bt,rn+yn)),B.blitFramebuffer(Ht,se,Ht+Ut,se+Mt,Ft,ve,Ft+Ut,ve+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Zt.has(w)){let Te=Zt.get(w),wn=Zt.get(F);vt.bindFramebuffer(B.READ_FRAMEBUFFER,R),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let fi=0;fi<Pt;fi++)ji?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,Y,Me+fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,Y),xs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,bt,rn+fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,bt),Y!==0?B.blitFramebuffer(Ht,se,Ht+Ut,se+Mt,Ft,ve,Ft+Ut,ve+Mt,B.COLOR_BUFFER_BIT,B.NEAREST):xs?B.copyTexSubImage3D(Ot,bt,Ft,ve,rn+fi,Ht,se,Ut,Mt):B.copyTexSubImage2D(Ot,bt,Ft,ve,Ht,se,Ut,Mt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ot,bt,Ft,ve,rn,Ut,Mt,Pt,ze,Pn,ke.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,bt,Ft,ve,rn,Ut,Mt,Pt,ze,ke.data):B.texSubImage3D(Ot,bt,Ft,ve,rn,Ut,Mt,Pt,ze,Pn,ke):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,Ft,ve,Ut,Mt,ze,Pn,ke.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,Ft,ve,ke.width,ke.height,ze,ke.data):B.texSubImage2D(B.TEXTURE_2D,bt,Ft,ve,Ut,Mt,ze,Pn,ke);vt.pixelStorei(B.UNPACK_ROW_LENGTH,zn),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,_s),vt.pixelStorei(B.UNPACK_SKIP_ROWS,In),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,Vo),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(w){Zt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){k=0,H=0,K=null,vt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var hd={type:"change"},Nh={type:"start"},fd={type:"end"},Ql=new Wi,ud=new vn,e1=Math.cos(70*Fe.DEG2RAD),_n=new L,Jn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dh=1e-6,tc=class extends wo{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new un,this._lastTargetPosition=new L,this._quat=new un().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new L,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new L,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i1.bind(this),this._onPointerDown=n1.bind(this),this._onPointerUp=s1.bind(this),this._onContextMenu=u1.bind(this),this._onMouseWheel=a1.bind(this),this._onKeyDown=l1.bind(this),this._onTouchStart=c1.bind(this),this._onTouchMove=h1.bind(this),this._onMouseDown=r1.bind(this),this._onMouseMove=o1.bind(this),this._interceptControlDown=f1.bind(this),this._interceptControlUp=d1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hd),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jn:n>Math.PI&&(n-=Jn),s<-Math.PI?s+=Jn:s>Math.PI&&(s-=Jn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=_n.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<e1?this.object.lookAt(this.target):(ud.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(ud,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dh||this._lastTargetPosition.distanceToSquared(this.target)>Dh?(this.dispatchEvent(hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Jn/60*this.autoRotateSpeed*t:Jn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;_n.copy(s).sub(this.target);let r=_n.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function n1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function i1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function s1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function r1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Nh)}function o1(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function a1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fd))}function l1(i){this.enabled!==!1&&this._handleKeyDown(i)}function c1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Nh)}function h1(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function u1(i){this.enabled!==!1&&i.preventDefault()}function f1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function d1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zo=class i extends Wt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new ft(e.color):new ft(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new vn,u=new L,f=new L,d=new L,p=new re,y=new L(0,0,-1),m=new He,x=new L,b=new L,v=new He,M=new re,E=new Wn(r,o,{samples:c,type:si}),g=new an({name:l.name!==void 0?l.name:"unspecified",uniforms:Yl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});g.uniforms.tDiffuse.value=E.texture,g.uniforms.color.value=s,g.uniforms.textureMatrix.value=M,this.material=g,this.onBeforeRender=function(_,S,C){let A=this.getReflectionCamera(C);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(C.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),x.subVectors(f,d),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(f),p.extractRotation(C.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(d),b.subVectors(f,y),b.reflect(u).negate(),b.add(f),A.position.copy(x),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(b),A.far=C.far,A.updateMatrixWorld(),A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(A.projectionMatrix),M.multiply(A.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;A.isOrthographicCamera?(v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-C.far,v.w=1):(v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14]),m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,A.isOrthographicCamera?(N.elements[10]=m.z-a,N.elements[14]=m.w-1):(N.elements[10]=m.z+1-a,N.elements[14]=m.w),n.visible=!1;let D=_.getRenderTarget(),R=_.xr.enabled,O=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(E),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(S,A),_.xr.enabled=R,_.shadowMap.autoUpdate=O,_.setRenderTarget(D);let k=C.viewport;k!==void 0&&_.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let S=this._reflectionCameras.get(_);return S===void 0&&(S=_.clone(),this._reflectionCameras.set(_,S)),S}}};zo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Kn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=dd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Pi=200;function dt(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.applyMatrix4(new re().compose(new L(...e),new un().setFromEuler(new Xn(...s)),new L(...n)));let o=new ft(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var me=(i,t=24)=>new je(i,t,Math.round(t*.8)),Ns=(i,t,e,n=20)=>new Je(i,t,e,n),$n=(i,t,e=30)=>new de(i,t,14,e),ln=(i,t,e)=>new fn(i,t,e),Ho=[Math.PI/2,0,0],Pr="#d41727",p1="#a30f1c",ui="#fdfbf7",Us="#f7f4ee",Uh="#1b1411",Fh="#f7c29e";function m1(){let i=[dt(me(.37,22),Pr,[0,.72,0],[1,1.06,.94]),dt(Ns(.32,.4,.24),Pr,[0,.56,0]),dt($n(.38,.056),ui,[0,.45,0],[1,.93,1],Ho),dt($n(.36,.044),Uh,[0,.65,0],[1,.93,1.28],Ho),dt(Ns(.048,.048,.36),ui,[0,.85,.328],[1,1,.5],[-.3,0,0]),dt($n(.195,.056),ui,[0,1.04,0],[1,1,1],Ho)];for(let o=0;o<14;o++){let a=o/14*Math.PI*2;i.push(dt(me(.072,10),Us,[Math.cos(a)*.38,.45,Math.sin(a)*.35],[1,.82,1]))}for(let o=0;o<10;o++){let a=o/10*Math.PI*2;i.push(dt(me(.056,10),Us,[Math.cos(a)*.19,1.03,Math.sin(a)*.19],[1,.8,1]))}let t=[dt(ln(.15,.025,.03),"#ffd56b",[0,.705,.375]),dt(ln(.15,.025,.03),"#ffd56b",[0,.595,.375]),dt(ln(.028,.13,.03),"#ffd56b",[-.062,.65,.375]),dt(ln(.028,.13,.03),"#ffd56b",[.062,.65,.375]),dt(ln(.045,.022,.032),"#ffe89e",[-.02,.65,.38]),dt(me(.045,10),"#ffd56b",[0,.94,.345]),dt(me(.045,10),"#ffd56b",[0,.82,.365]),dt(me(.045,10),"#ffd56b",[0,.53,.378]),dt(ln(.11,.025,.025),"#ffd56b",[-.2,.56,.33],[1,1,1],[0,-.42,0]),dt(ln(.11,.025,.025),"#ffd56b",[.2,.56,.33],[1,1,1],[0,.42,0])],e=[dt(me(.255,22),Fh,[0,1.24,0]),dt(me(.175,18),ui,[0,1.07,.145],[1.18,1.06,.72]),dt(me(.11,14),Us,[-.145,1.12,.145]),dt(me(.11,14),Us,[.145,1.12,.145]),dt(me(.095,14),ui,[0,.93,.195]),dt(me(.075,12),Us,[-.085,.98,.18]),dt(me(.075,12),Us,[.085,.98,.18]),dt(me(.07,14),ui,[-.068,1.165,.252],[1.4,.62,.72],[0,0,.28]),dt(me(.07,14),ui,[.068,1.165,.252],[1.4,.62,.72],[0,0,-.28]),dt(me(.052,14),"#eb7e70",[0,1.215,.272]),dt(me(.015,8),"#ffd4cc",[.014,1.23,.315]),dt(me(.048,12),"#f48f88",[-.148,1.215,.195],[1,.78,.5]),dt(me(.048,12),"#f48f88",[.148,1.215,.195],[1,.78,.5]),dt(me(.042,10),Fh,[-.25,1.24,.01],[.7,1.1,.8]),dt(me(.042,10),Fh,[.25,1.24,.01],[.7,1.1,.8]),dt(me(.155,18),ui,[0,1.19,-.14],[1.55,1,.9]),dt($n(.22,.056),ui,[0,1.37,-.01],[1,1,1],[Math.PI/2-.12,0,0]),dt(new li(.225,.27,24),Pr,[0,1.5,-.03],[1,1,1],[-.12,0,-.08]),dt(new li(.115,.27,20),Pr,[.09,1.62,-.06],[1,1,1],[0,0,-1.2]),dt(me(.078,16),ui,[.225,1.6,-.06]),dt(me(.032,10),"#1f6b45",[-.17,1.4,.16],[1.6,.6,.9],[.2,0,.4]),dt(me(.032,10),"#277d52",[-.13,1.43,.17],[1.6,.6,.9],[.2,0,-.3]),dt(me(.02,8),"#e63946",[-.15,1.41,.195]),dt(me(.018,8),"#e63946",[-.125,1.39,.2]),dt($n(.052,.009,16),"#f2cb79",[-.085,1.27,.26]),dt($n(.052,.009,16),"#f2cb79",[.085,1.27,.26]),dt(ln(.07,.012,.012),"#f2cb79",[0,1.275,.265])];for(let o=0;o<12;o++){let a=o/12*Math.PI*2;e.push(dt(me(.052,10),Us,[Math.cos(a)*.22,1.37+Math.sin(a)*.02,Math.sin(a)*.22-.01]))}for(let o of[-.085,.085])e.push(dt(me(.038,12),"#1d1410",[o,1.275,.232]),dt(me(.013,8),"#ffffff",[o+.012,1.292,.267]),dt(me(.008,6),"#ffffff",[o-.01,1.268,.264]),dt(me(.044,12),ui,[o,1.334,.226],[1.35,.45,.62]));let n=[dt(me(.115,14),Pr),dt(Ns(.088,.098,.3,14),Pr,[0,-.15,0]),dt($n(.088,.04,20),ui,[0,-.3,0],[1,1,1],Ho),dt(me(.085,14),"#1f6b45",[0,-.38,.01],[.95,1.15,1.05]),dt(me(.038,10),"#277d52",[.06,-.36,.05],[1,1.3,.9],[0,0,-.5])],s=[dt(Ns(.112,.092,.24,14),p1,[0,-.11,0]),dt($n(.102,.026,18),"#4f3726",[0,-.22,0],[1,1,1],Ho),dt(Ns(.1,.108,.16,16),Uh,[0,-.29,0]),dt(me(.112,16),Uh,[0,-.36,.055],[1,.62,1.52]),dt(ln(.06,.04,.02),"#f2cb79",[0,-.31,.112]),dt(ln(.15,.026,.24),"#2b221e",[0,-.405,.05])],r=[dt(me(.32,18),"#955f32",[0,0,0],[1,1.14,.94]),dt(Ns(.08,.13,.16,14),"#955f32",[.06,.34,0],[1,1,1],[0,0,-.35]),dt($n(.095,.024,20),"#e8ba58",[.05,.32,0],[1,1,1],[Math.PI/2,-.35,0]),dt(ln(.15,.15,.15),"#1f7a4c",[.09,.44,0],[1,1,1],[.4,.5,.2]),dt(ln(.16,.035,.16),"#ffd56b",[.09,.44,0],[1,1,1],[.4,.5,.2]),dt(ln(.12,.12,.12),"#d62828",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),dt(ln(.13,.03,.13),"#ffd56b",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),dt(Ns(.022,.022,.2,10),"#ffffff",[-.01,.48,-.06],[1,1,1],[.2,0,.3]),dt($n(.045,.018,14),"#e63946",[.02,.58,-.04],[1,1,1],[.2,0,.3])];return{torso:i,buckle:t,head:e,arm:n,leg:s,sack:r}}function pd(i){let t=new Qe({vertexColors:!0,roughness:.56,sheen:.85,sheenRoughness:.42,sheenColor:new ft("#ffe0d6")}),e=new Qe({vertexColors:!0,roughness:.14,metalness:.94,clearcoat:1,clearcoatRoughness:.06}),n=m1(),s={};for(let[u,f]of Object.entries(n)){let d=u==="arm"||u==="leg"?2:1,p=new Ue(Kn(f),u==="buckle"?e:t,Pi*d);p.castShadow=u!=="buckle",p.receiveShadow=!1,p.frustumCulled=!1,i.add(p),s[u]=p}let r=(u,f=0,d=0,p=0)=>{let y=new we;return y.position.set(f,d,p),u.add(y),y},o=new we,a=r(o),l={root:o,body:a,head:r(a),armL:r(a,-.34,.95,0),armR:r(a,.34,.95,0),legL:r(a,-.14,.42,0),legR:r(a,.14,.42,0),sack:r(a,-.1,.82,-.4)};function c(u,f,d){let p=f.moving?Math.sin(f.walkPhase):0,y=f.moving?Math.cos(f.walkPhase):0,m=f.vanishing?1-f.vanishTimer/1.1:0,x=f.size*f.visible;f.vanishing&&(x*=m<.3?1+m:Math.max(0,1.3*(1-(m-.3)/.7)));let b=f.jumpTimer>0?Math.abs(Math.sin(f.jumpTimer*Math.PI*3))*.38:0,v=f.y||0;if(a.rotation.set(0,0,0),a.scale.set(1,1,1),l.head.rotation.set(0,0,0),l.sack.rotation.set(0,0,0),o.position.set(f.x,v+b+m*1.6,f.z),o.rotation.y=f.yaw+m*9,o.scale.setScalar(x),f.climbing){let M=Math.sin(f.walkPhase*1.25);a.position.y=Math.abs(M)*.08,a.rotation.set(.22,0,M*.08),l.head.rotation.set(-.18,M*.1,0),l.legL.rotation.x=Math.max(-.2,M*.95),l.legR.rotation.x=Math.max(-.2,-M*.95),l.armL.rotation.set(-1.35+M*.55,0,-.35),l.armR.rotation.set(-1.35-M*.55,0,.35),l.sack.position.y=.84,l.sack.rotation.set(-.15,0,M*.14)}else{let M=f.moving?.65:0;a.position.y=f.moving?Math.abs(y)*.075:Math.sin(d*2.2+u)*.014,a.rotation.set(f.moving?.06:0,0,p*.06),l.head.rotation.set(f.moving?-.02:Math.sin(d*1.5+u)*.04,f.moving?0:Math.sin(d*.9+u*2)*.16,-p*.04),l.legL.rotation.x=p*M,l.legR.rotation.x=-p*M,l.armL.rotation.set(-p*.58,0,-.24),f.waveTimer>0?l.armR.rotation.set(0,0,2.42+Math.sin(d*11)*.34):l.armR.rotation.set(p*.58,0,.24),l.sack.position.y=.82+(f.moving?Math.abs(p)*.07:0),l.sack.rotation.z=p*.12}o.updateMatrixWorld(!0),s.torso.setMatrixAt(u,a.matrixWorld),s.buckle.setMatrixAt(u,a.matrixWorld),s.head.setMatrixAt(u,l.head.matrixWorld),s.arm.setMatrixAt(u*2,l.armL.matrixWorld),s.arm.setMatrixAt(u*2+1,l.armR.matrixWorld),s.leg.setMatrixAt(u*2,l.legL.matrixWorld),s.leg.setMatrixAt(u*2+1,l.legR.matrixWorld),s.sack.setMatrixAt(u,l.sack.matrixWorld)}function h(u){for(let[f,d]of Object.entries(s))d.count=u*(f==="arm"||f==="leg"?2:1),d.instanceMatrix.needsUpdate=!0}return{pose:c,commit:h}}function md(i){let t=["#d62828","#1b7a46","#1d5ec4","#9b2266","#d98a1c"],e=new be({color:"#ffffff",roughness:.34,metalness:.12,envMapIntensity:1.2}),n=new be({color:"#ffd670",roughness:.16,metalness:.88,emissive:new ft("#6b460a"),emissiveIntensity:.25,envMapIntensity:2}),s=new ce({color:"#fff3b8",transparent:!0,opacity:.92}),r=ln(.84,.72,.84);r.translate(0,.36,0);let o=[dt(ln(.87,.73,.14),"#ffd670",[0,.365,0]),dt(ln(.14,.73,.87),"#ffd670",[0,.365,0])],a=Kn(o),l=[dt(ln(.92,.16,.92),"#ffffff",[0,.08,.45])],c=Kn(l),h=[dt(ln(.95,.175,.15),"#ffd670",[0,.082,.45]),dt(ln(.15,.175,.95),"#ffd670",[0,.082,.45]),dt($n(.14,.036,14),"#ffe596",[-.11,.22,.45],[1,1,1],[.35,.4,.45]),dt($n(.14,.036,14),"#ffe596",[.11,.22,.45],[1,1,1],[.35,-.4,-.45]),dt($n(.12,.032,12),"#ffe596",[0,.22,.34],[1,1,1],[-.4,0,0]),dt($n(.12,.032,12),"#ffe596",[0,.22,.56],[1,1,1],[.4,0,0]),dt(me(.065,10),"#fff3bd",[0,.21,.45])],u=Kn(h),f=new Je(.18,.34,1.4,12);f.translate(0,.7,0);let d=new Ue(r,e,Pi),p=new Ue(a,n,Pi),y=new Ue(c,e,Pi),m=new Ue(u,n,Pi),x=new Ue(f,s,Pi);d.castShadow=!0,d.receiveShadow=!0,y.castShadow=!0;for(let A of[d,p,y,m,x])A.frustumCulled=!1,i.add(A);let b=new we,v=new we,M=new we,E=new ft,g=-1;function _(A){if(g!==A){g=A;for(let I=0;I<A;I++)E.set(t[I%t.length]),d.setColorAt(I,E),y.setColorAt(I,E.clone().offsetHSL(0,0,.06));d.instanceColor&&(d.instanceColor.needsUpdate=!0),y.instanceColor&&(y.instanceColor.needsUpdate=!0)}}function S(A,I,N,D=!1,R=!1){let O=I.vanishing?1-I.vanishTimer/1.1:0,k=I.jumpTimer>0?Math.abs(Math.sin(I.jumpTimer*Math.PI*3))*.32:0,H=D||R?.14+Math.sin(N*4.5+A)*.06:Math.sin(N*2+A*.7)*.03,K=I.size*I.visible;I.vanishing&&(K*=O<.72?1+O*.25:Math.max(.01,1.18*(1-(O-.72)/.28)));let G=(I.y||0)+k+H+O*.45,j=(I.yaw||0)+(D?Math.sin(N*3)*.15:0)+O*3.8;b.position.set(I.x,G,I.z),b.rotation.set(0,j,0),b.scale.setScalar(K),b.updateMatrix(),d.setMatrixAt(A,b.matrix),p.setMatrixAt(A,b.matrix);let et=I.vanishing?-Math.min(1,O*2.1)*2.05:D||R?-Math.abs(Math.sin(N*5))*.22:0;v.position.set(0,.72,-.45),v.rotation.set(et,0,0),v.scale.setScalar(1),v.updateMatrix(),v.matrixWorld.multiplyMatrices(b.matrix,v.matrix),y.setMatrixAt(A,v.matrixWorld),m.setMatrixAt(A,v.matrixWorld);let wt=I.vanishing?Math.max(.05,Math.sin(Math.min(1,O*1.4)*Math.PI)*2.4):D||R?.35:.001;M.position.set(0,.35,0),M.rotation.set(0,0,0),M.scale.set(I.vanishing?.9+O*.8:.7,wt,I.vanishing?.9+O*.8:.7),M.updateMatrix(),M.matrixWorld.multiplyMatrices(b.matrix,M.matrix),x.setMatrixAt(A,M.matrixWorld)}function C(A){_(A);for(let I of[d,p,y,m,x])I.count=A,I.instanceMatrix.needsUpdate=!0}return{pose:S,commit:C}}var en=typeof navigator<"u"&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,Li=7,Kt=(i=0,t=1)=>i+(Li=Li*16807%2147483647)/2147483647*(t-i);function tn(i,t,e,n=!0){let s=document.createElement("canvas"),r=en&&Math.max(i,t)>1024?1024/Math.max(i,t):1;s.width=Math.round(i*r),s.height=Math.round(t*r);let o=s.getContext("2d");r!==1&&o.scale(r,r),e(o,i,t);let a=new oo(s);return n&&(a.colorSpace=kn),a.anisotropy=en?4:8,a}var Fs=tn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,.5)"),t.addColorStop(.65,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),vi=tn(256,256,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e);for(let n=0;n<3200;n++){let s=Math.floor(110+Math.random()*44);i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(Math.random()*t,Math.random()*e,2,2)}},!1);vi.wrapS=vi.wrapT=sr;vi.repeat.set(6,6);var Ee=(i,t={})=>new be({color:i,roughness:.55,...t}),On=(i,t=2)=>new ce({color:new ft(i).multiplyScalar(t)}),Ov=new be({vertexColors:!0,roughness:.65}),Fn=en?new be({color:"#f5f7fd",roughness:.2,metalness:.1,envMapIntensity:1.4}):new Qe({color:"#f5f7fd",roughness:.2,metalness:.1,clearcoat:.65,clearcoatRoughness:.14,bumpMap:vi,bumpScale:.015,envMapIntensity:1.5}),Rn=en?new be({color:"#e3eaf8",roughness:.28,metalness:.1,envMapIntensity:1.25}):new Qe({color:"#e3eaf8",roughness:.28,metalness:.1,clearcoat:.45,clearcoatRoughness:.2,bumpMap:vi,bumpScale:.018,envMapIntensity:1.3}),Ge=en?new be({color:"#f4cd78",roughness:.18,metalness:.9,emissive:"#6b4712",emissiveIntensity:.34,envMapIntensity:2.1}):new Qe({color:"#f4cd78",roughness:.16,metalness:.92,clearcoat:1,clearcoatRoughness:.06,emissive:"#6b4712",emissiveIntensity:.34,envMapIntensity:2.3}),gd=new Map,$e=(i,t)=>gd.get(i)||gd.set(i,t()).get(i);function X(i,t,e,n=0,s=0,r=0,o=!0){let a=new Wt(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Oe=(i,t,e)=>new fn(i,t,e),xe=(i,t=18)=>new je(i,t,Math.round(t*.75)),jt=(i,t,e,n=16)=>new Je(i,t,e,n),Bn=(i,t,e=20)=>new li(i,t,e),Ii=(i,t,e)=>new L(i,t,e);function Xe(i,t,e,n,s,r,o=.75){let a=new io(new dr({map:Fs,color:t,opacity:o*.24,blending:pn,depthWrite:!1,fog:!1}));return a.scale.setScalar(e*.42),a.position.set(n,s,r),i.add(a),a}function ko(i,t,e,n,s,r,o=.48){let a=new Wt(new dn(e,n),new ce({map:Fs,color:t,opacity:o*.28,transparent:!0,blending:pn,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.set(s,.035+Kt(0,.008),r),i.add(a),a}function Bh(i,t=[]){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),n=new Map,s=[];i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||t.includes(r)||Array.isArray(r.material))return;for(let l=r;l&&l!==i;l=l.parent)if(t.includes(l))return;let o=`${r.material.uuid}${r.castShadow}`;n.has(o)||n.set(o,{material:r.material,shadow:r.castShadow,list:[]});let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();n.get(o).list.push(a.applyMatrix4(e.clone().multiply(r.matrixWorld))),s.push(r)}),s.forEach(r=>r.removeFromParent());for(let r of n.values())X(i,Kn(r.list),r.material,0,0,0,r.shadow);return i}function _d(){return tn(256,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(225,252,255,0.98)"),n.addColorStop(.25,"rgba(130,228,255,0.85)"),n.addColorStop(.7,"rgba(95,205,255,0.55)"),n.addColorStop(1,"rgba(210,248,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<65;s++)i.fillStyle=`rgba(255,255,255,${Kt(.16,.55)})`,i.fillRect(Kt(0,t),Kt(0,e*.8),Kt(1.5,5),Kt(40,140))})}function nc(i,t,e,n,s,r,o,a){let l=Math.abs(r-s),c=X(i,new de(t,.08,8,Math.max(16,o*2),l),Rn,0,e+.62,n,!1);c.rotation.x=Math.PI/2,c.rotation.z=-s;let h=X(i,new de(t,.032,6,Math.max(16,o*2),l),Ge,0,e+.69,n,!1);h.rotation.x=Math.PI/2,h.rotation.z=-s;for(let u=0;u<=o;u++){let f=s+u/o*(r-s),d=Math.cos(f)*t,p=n+Math.sin(f)*t;u%4===0?(X(i,Oe(.3,.72,.3),Rn,d,e+.36,p,!1),X(i,Oe(.36,.1,.36),Ge,d,e+.74,p,!1),X(i,xe(.12,10),a,d,e+.9,p,!1)):(X(i,jt(.055,.08,.58,8),Rn,d,e+.29,p,!1),X(i,xe(.085,8),Rn,d,e+.28,p,!1).scale.y=.7)}}function ec(i,t,e,n,s){let r=new Bt;r.position.set(t,0,e);let o=Ee("#261b2e",{roughness:.95}),a=Ee("#195b3c",{roughness:.7}),l=Ee("#2b7d53",{roughness:.68}),c=Ee("#f579b6",{emissive:"#7c1f50",emissiveIntensity:.28}),h=Ee("#fff3e2",{emissive:"#ffe4b5",emissiveIntensity:.18});X(r,jt(n+.24,n+.3,.18,28),Rn,0,.09,0),X(r,jt(n,n+.14,.42,28),Fn,0,.36,0),X(r,new de(n+.02,.09,10,36),Rn,0,.58,0,!1).rotation.x=Math.PI/2,X(r,new de(n+.04,.04,8,36),s,0,.62,0,!1).rotation.x=Math.PI/2,X(r,jt(n*.9,n*.9,.12,24),o,0,.53,0,!1),Li=Math.round(Math.abs(t*13+e*7))+19;for(let u=0;u<22;u++){let f=u/22*Math.PI*2+Kt(-.15,.15),d=Kt(.15,n*.78),p=Math.cos(f)*d,y=Math.sin(f)*d,m=.62+(1-d/n)*.28;X(r,xe(Kt(.22,.36),10),u%2?a:l,p,m,y,!1).scale.set(1.2,.75,1.2),u%2===0&&X(r,xe(.11,8),u%4===0?h:c,p+Kt(-.08,.08),m+.2,y+Kt(-.08,.08),!1)}for(let u=0;u<6;u++){let f=u/6*Math.PI*2;X(r,xe(.06,8),s,Math.cos(f)*n*.8,.85,Math.sin(f)*n*.8,!1)}return i.add(r),r}function Oh(i,t,e,n,s,r,o,a){let l=new Bt;l.position.set(t,e,n),l.scale.setScalar(s);let c=Ee(r,{roughness:.82}),h=o.map(d=>Ee(d.color,{roughness:.64,emissive:d.emissive||"#000000",emissiveIntensity:d.ei||0})),u=On(a,2.4);X(l,jt(.18,.32,1.8,10),c,0,.9,0);let f=[[-.55,1.75,.3,.6],[.6,1.85,-.25,-.65],[.15,1.95,.55,-.45],[-.25,2.05,-.5,.5]];for(let[d,p,y,m]of f)X(l,jt(.08,.14,1.1,8),c,d*.65,p,y*.65).rotation.set(y*.7,0,m);Li=Math.round(Math.abs(t*17+n*11))+5;for(let d=0;d<24;d++){let p=d/24*Math.PI*2+Kt(-.2,.2),y=d<12?1.05:d<20?.65:.2,m=2.15+(1-y)*1.15+Kt(-.15,.25),x=.42+(1-y)*.22+Kt(-.08,.12);X(l,xe(x,12),h[d%h.length],Math.cos(p)*y,m,Math.sin(p)*y,!1),d%2===0&&X(l,xe(.055,8),u,Math.cos(p)*(y+.15),m-.1,Math.sin(p)*(y+.15),!1)}return Xe(l,a,3.6,0,2.5,0,.42),i.add(l),l}function xd(i,t,e,n,s){Li=Math.round(t*31+e*17);let r=[];r.push(dt(Bn(t,e,11),"#36365a",[0,-e*.5,0],[1,1,1],[Math.PI,0,0]));for(let o=0;o<14;o++){let a=o/14*Math.PI*2+Kt(-.2,.2),l=Kt(t*.35,t*.78),c=Kt(t*.24,t*.45),h=Kt(e*.4,e*.85);r.push(dt(Bn(c,h,7),o%2?"#42416b":"#2c2d4e",[Math.cos(a)*l,-h*.42,Math.sin(a)*l],[1,1,1],[Math.PI+Kt(-.14,.14),Kt(0,3),Kt(-.14,.14)]))}X(i,Kn(r),n,0,0,0,!1);for(let o=0;o<5;o++){let a=o/5*Math.PI*2+.4,l=X(i,new ci(t*.14,0),s,Math.cos(a)*t*.55,-e*.42,Math.sin(a)*t*.55,!1);l.scale.set(.6,2.2,.6),l.rotation.set(Kt(-.4,.4),0,Kt(-.4,.4))}}function yd(){let i=new Bt,t=h=>(u,f,d)=>{Li=99,u.fillStyle=h?"#3b3b3b":"#b8c6de",u.fillRect(0,0,f,d);let p=f/2,y=d/2,m=14;for(let x=0;x<m;x++){let b=x/m*(f*.49),v=(x+1)/m*(f*.49),M=Math.max(12,Math.round(10+x*6));for(let E=0;E<M;E++){let g=E/M*Math.PI*2+x%2*(Math.PI/M),_=(E+1)/M*Math.PI*2+x%2*(Math.PI/M),S=Kt(0,1);u.fillStyle=h?`hsl(0,0%,${22+S*18}%)`:`hsl(224,${20+S*14}%,${84+S*12}%)`,u.strokeStyle=h?"#707070":"rgba(58,80,136,0.52)",u.lineWidth=3,u.beginPath(),u.arc(p,y,v-2,g+.003,_-.003),u.arc(p,y,Math.max(4,b+2),_-.003,g+.003,!0),u.closePath(),u.fill(),u.stroke()}}for(let x=0;x<160;x++){u.strokeStyle=h?"rgba(100,100,100,0.2)":`rgba(115,136,176,${Kt(.08,.24)})`,u.lineWidth=Kt(1,3.5),u.beginPath();let b=Kt(0,f),v=Kt(0,d);u.moveTo(b,v),u.bezierCurveTo(b+Kt(-160,160),v+Kt(-110,110),b+Kt(-160,160),v+Kt(-110,110),b+Kt(-220,220),v+Kt(-190,190)),u.stroke()}for(let x of[220,410,610,810,960])u.strokeStyle=h?"#141414":"rgba(255, 218, 125, 0.95)",u.lineWidth=h?10:12,u.beginPath(),u.arc(p,y,x,0,Math.PI*2),u.stroke();for(let x=0;x<12;x++){let b=x/12*Math.PI*2;u.strokeStyle=h?"#181818":"rgba(255, 218, 125, 0.55)",u.lineWidth=6,u.beginPath(),u.moveTo(p+Math.cos(b)*220,y+Math.sin(b)*220),u.lineTo(p+Math.cos(b)*960,y+Math.sin(b)*960),u.stroke()}},e=tn(2048,2048,t(!1)),n=tn(1024,1024,t(!0),!1),s=en?new be({map:e,roughnessMap:n,roughness:.22,metalness:.14,transparent:!0,opacity:.88,envMapIntensity:1.4}):new Qe({map:e,roughnessMap:n,bumpMap:n,bumpScale:.35,roughness:.18,metalness:.12,clearcoat:.92,clearcoatRoughness:.08,transparent:!0,opacity:.82,envMapIntensity:1.4}),r=X(i,new ei(30.5,112),s,0,0,2,!1);r.rotation.x=-Math.PI/2,r.renderOrder=1;let o=tn(512,512,(h,u,f)=>{let d=h.createRadialGradient(u/2,f/2,u*.14,u/2,f/2,u*.49);d.addColorStop(0,"rgba(218, 234, 255, 0.96)"),d.addColorStop(.26,"rgba(116, 152, 206, 0.78)"),d.addColorStop(.62,"rgba(38, 66, 122, 0.42)"),d.addColorStop(1,"rgba(12, 22, 52, 0)"),h.fillStyle=d,h.fillRect(0,0,u,f)}),a=new be({map:o,color:new ft("#b4d8f8"),roughness:.88,metalness:.04,transparent:!0,depthWrite:!1}),l=X(i,new ei(155,64),a,0,-.22,-10,!1);l.rotation.x=-Math.PI/2;let c=On("#ffd578",2.1);X(i,new de(30.2,.32,12,84),Rn,0,.14,2,!1).rotation.x=Math.PI/2,X(i,new de(30.2,.12,10,84),c,0,.32,2,!1).rotation.x=Math.PI/2;for(let h of[6.4,11.6,17.2,22.8])X(i,new de(h,.06,8,72),c,0,.032,2,!1).rotation.x=Math.PI/2;return nc(i,29.8,.24,2,-Math.PI*.34,Math.PI*.14,18,c),nc(i,29.8,.24,2,Math.PI*.86,Math.PI*1.34,18,c),ec(i,-12.8,8.2,2.5,c),ec(i,12.8,8.2,2.5,c),ec(i,-15.8,-1.5,1.8,c),ec(i,15.8,-1.5,1.8,c),{group:i,map:e,apronMat:a}}function Md(){let i=new Bt;Li=73;let t=new dn(240,68,120,32);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=new Float32Array(e.count*3),s=new ft("#222a4d"),r=new ft("#364575"),o=new ft("#eef5ff"),a=new ft;for(let d=0;d<e.count;d++){let p=e.getX(d),y=e.getZ(d),m=p*.042,x=y*.065,b=1-Math.abs(Math.sin(m*1.4+Math.cos(x*1.2)*.9)),v=1-Math.abs(Math.cos(m*2.9-Math.sin(x*2.1)*.7)),M=Math.sin(p*.18+y*.14)*.5+.5,E=Math.sin((y+34)/68*Math.PI),g=.55+.45*Math.min(1,Math.abs(p)/36),_=Math.max(0,(b*22+v*10+M*3.5)*E*g);e.setY(d,_-2);let S=p*p*.0022;e.setZ(d,y-86+S);let C=Fe.smoothstep(_,11,20);a.copy(s).lerp(r,M*.65).lerp(o,C),a.toArray(n,d*3)}t.setAttribute("color",new Re(n,3)),t.computeVertexNormals();let l=new Wt(t,new be({vertexColors:!0,roughness:.78,metalness:.05,bumpMap:vi,bumpScale:.25}));i.add(l);let c=Kn([dt(Bn(1.6,4.8,10),"#104c32",[0,2.4,0]),dt(Bn(1.2,3.4,10),"#e8f3ff",[0,3.7,0])]),h=72,u=new Ue(c,new be({vertexColors:!0,roughness:.72}),h),f=new we;for(let d=0;d<h;d++){let p=-Math.PI*.92+d/(h-1)*Math.PI*.84,y=Kt(48,66);f.position.set(Math.cos(p)*y*1.3,-1.5+Kt(0,1.8),Math.sin(p)*y*.75-24),f.scale.setScalar(Kt(.8,1.55)),f.rotation.set(0,Kt(0,6.28),0),f.updateMatrix(),u.setMatrixAt(d,f.matrix)}return i.add(u),i}function vd(){let i=new Bt,t=On("#74e6ff",2.8),e=On("#ffd574",2.3);for(let D=0;D<6;D++){let R=9.4-D*.42,O=.08+D*.16;X(i,jt(R,R+.18,.16,44),Fn,0,O,0,!0);let k=X(i,new de(R,.025,6,48),e,0,O+.085,0,!1);k.rotation.x=Math.PI/2}nc(i,6.9,.96,0,Math.PI*.15,Math.PI*.85,14,e),nc(i,6.9,.96,0,-Math.PI*.85,-Math.PI*.15,14,e);let n=1.6,s=.98;X(i,jt(2.9,3.2,.45,36),Fn,0,s+.22,n,!0),X(i,new de(2.95,.12,10,40),Rn,0,s+.46,n,!1).rotation.x=Math.PI/2,X(i,new de(2.98,.04,8,40),e,0,s+.54,n,!1).rotation.x=Math.PI/2,X(i,jt(2.75,2.75,.12,32),t,0,s+.4,n,!1),X(i,jt(.55,.85,1.35,20),Fn,0,s+1.05,n,!0),X(i,jt(1.6,.8,.35,28),Fn,0,s+1.75,n,!0),X(i,jt(1.45,1.45,.08,24),t,0,s+1.9,n,!1);for(let D=0;D<8;D++){let R=D/8*Math.PI*2;X(i,xe(.11,10),Ge,Math.cos(R)*.55,s+1.93,n+Math.sin(R)*.55,!1);let O=new Yn([Ii(Math.cos(R)*.55,s+1.95,n+Math.sin(R)*.55),Ii(Math.cos(R)*1.45,s+2.75,n+Math.sin(R)*1.45),Ii(Math.cos(R)*2.25,s+.45,n+Math.sin(R)*2.25)]);X(i,new xi(O,18,.045,8,!1),t,0,0,0,!1)}let r=X(i,Bn(.52,4.6,24),On("#9ef0ff",2.4),0,s+3.85,n,!1);r.rotation.x=Math.PI;let o=new ce({color:"#b6f4ff",transparent:!0,opacity:.45,blending:pn,depthWrite:!1}),a=X(i,new xr(.9,1.05,48),o.clone(),0,s+.47,n,!1);a.rotation.x=-Math.PI/2;let l=X(i,new xr(1.7,1.85,48),o.clone(),0,s+.47,n,!1);l.rotation.x=-Math.PI/2,Xe(i,"#74e6ff",6.5,0,s+2.4,n,.72);let c=[[-4.6,-1.2,9.6,.9],[4.6,-1.2,9.6,.9],[-2.7,-2.9,13,1],[2.7,-2.9,13,1],[-6.4,-.2,6.8,.72],[6.4,-.2,6.8,.72],[-1.4,-4.2,10.8,.75],[1.4,-4.2,10.8,.75]];for(let[D,R,O,k]of c){X(i,Oe(k*1.65,1.2,k*1.65),Rn,D,1.5,R),X(i,jt(k*.62,k*.85,O*.62,12),Fn,D,O*.31+1.8,R),X(i,jt(k*.78,k*.78,.2,16),Ge,D,O*.62+1.8,R),X(i,jt(k*.85,k*.85,.14,16),Ge,D,O*.34+1.8,R),X(i,jt(k*.92,k*.92,.16,16),Ge,D,2.15,R);for(let H=0;H<4;H++){let K=H/4*Math.PI*2;X(i,Oe(.12,O*.48,.12),t,D+Math.cos(K)*k*.7,O*.31+1.8,R+Math.sin(K)*k*.7,!1)}X(i,Bn(k*.68,O*.38,12),Ge,D,O*.62+O*.19+1.9,R),X(i,jt(.05,.08,1.1,8),Ge,D,O+1.95,R,!1),X(i,xe(.2,10),e,D,O+2.55,R,!1)}for(let D of[-1,1]){let R=X(i,new de(4.9,.22,10,32,Math.PI*.62),Fn,D*1.35,5.8,-1.9);R.rotation.z=Math.PI*.19,R.rotation.y=D*.38;let O=X(i,new de(4.72,.06,8,32,Math.PI*.62),e,D*1.35,5.8,-1.85,!1);O.rotation.z=Math.PI*.19,O.rotation.y=D*.38}let h=-1.6,u=$e("grandPine",()=>Ee("#135c36",{roughness:.72})),f=$e("grandPineDeep",()=>Ee("#0d4628",{roughness:.75})),d=$e("grandTrunk",()=>Ee("#5d3820",{roughness:.85})),p=$e("grandSnow",()=>Ee("#eff6ff",{roughness:.44})),y=$e("grandRedOrn",()=>Ee("#e02b3c",{roughness:.22,metalness:.28,envMapIntensity:1.6})),m=$e("grandCyanOrn",()=>Ee("#64ddff",{roughness:.18,metalness:.35,envMapIntensity:1.8}));X(i,jt(.48,.72,2.2,12),d,0,2,h),[[3.55,2.8,3.2],[3.05,2.55,4.6],[2.52,2.35,6],[2,2.1,7.3],[1.5,1.85,8.5],[1.05,1.55,9.6],[.62,1.25,10.6]].forEach(([D,R,O],k)=>{X(i,Bn(D,R,18),k%2?u:f,0,O,h),X(i,Bn(D*.94,R*.38,18),p,0,O+R*.34,h,!1);let H=Math.max(8,Math.round(D*6));for(let K=0;K<H;K++){let G=K/H*Math.PI*2+k*.45,j=D*.94,et=O-R*.44+Math.sin(K*1.4)*.1,wt=Math.cos(G)*j,zt=h+Math.sin(G)*j;K%3===0?X(i,xe(.14,8),K%6===0?y:m,wt,et-.08,zt,!1):X(i,xe(.085,8),K%2?e:t,wt,et,zt,!1)}});let b=["#d62828","#1f7a4c","#2b5b84","#b5179e","#e09f3e"];for(let D=0;D<10;D++){let R=D/10*Math.PI*2+.25,O=2.6+D%2*.65,k=Math.cos(R)*O,H=h+Math.sin(R)*O,K=.56+D%3*.12,G=.46+D%2*.14;X(i,Oe(K,G,K),Ee(b[D%b.length],{roughness:.42}),k,1+G/2,H).rotation.y=R,X(i,Oe(K*1.04,G*.18,K*1.04),Ge,k,1+G*.88,H,!1).rotation.y=R}let v=new Bt;v.position.set(0,12.3,h),i.add(v);let M=X(v,new ci(.95,0),On("#ffeaa2",2.4),0,0,0,!1);M.scale.set(1,1.35,.55);let E=new Qe({color:"#ffd97d",emissive:"#c88218",emissiveIntensity:.7,roughness:.08,metalness:.5,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2,transparent:!0,opacity:.86,flatShading:!0}),g=X(v,new ci(1.45,0),E,0,0,0,!1);g.scale.set(1.05,1.35,.65);for(let D=0;D<6;D++){let R=D/6*Math.PI*2;X(v,new ci(.24,0),On(D%2?"#ffe89e":"#9cecff",2),Math.cos(R)*2.15,Math.sin(R*2)*.65,Math.sin(R)*2.15,!1).scale.set(.7,1.5,.7)}let _=Xe(v,"#ffe28e",11.5,0,0,0,.85),S=(D,R,O,k,H)=>{let K=new Bt;K.rotation.set(O,k,H),X(K,new de(D,R,14,64),Ge,0,0,0,!1),X(K,new de(D,R*.34,8,64),e,0,0,0,!1);for(let G=0;G<8;G++){let j=G/8*Math.PI*2;X(K,xe(R*1.45,10),G%2?e:t,Math.cos(j)*D,Math.sin(j)*D,0,!1)}return v.add(K),K},C=S(2.95,.13,.65,.2,.35),A=S(3.65,.11,-.55,.4,-.45);X(v,new de(1.9,.045,10,48),Ge,0,0,0,!1).rotation.x=Math.PI/2;let I=X(i,jt(.14,.38,36,12),new ce({color:"#ffe2a6",transparent:!0,opacity:.14,blending:pn,depthWrite:!1}),0,23,h,!1),N=new wi("#ffd68a",46,28,1.5);return N.position.set(0,7.2,2.2),i.add(N),ko(i,"#ffd47e",18,14,0,2.4,.36),{group:i,crystal:g,innerCrystal:M,crystalGroup:v,crystalHalo:_,ring1:C,ring2:A,fountainJet:r,ripple1:a,ripple2:l,beam:I,lamp:N}}function Sd(){let i=new Bt,t=new Qe({color:"#ffd188",roughness:.08,metalness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:"#ffb347",emissiveIntensity:.65,envMapIntensity:1.8,transparent:!0,opacity:.72}),e=On("#ffd574",2.2),n=On("#ffe39a",2.6);X(i,jt(6.4,6.8,.22,36),Rn,0,.11,0,!0),X(i,jt(5.7,6,.22,36),Fn,0,.32,0,!0),X(i,new de(6.42,.045,8,48),e,0,.22,0,!1).rotation.x=Math.PI/2,X(i,new de(5.72,.045,8,48),e,0,.43,0,!1).rotation.x=Math.PI/2,X(i,jt(4.3,4.3,.08,28),Ee("#422316"),0,.45,0,!1);for(let a=0;a<4;a++){let l=-.15+a/3*Math.PI*.85;X(i,xe(.24,10),n,Math.sin(l)*3.1,3.25,Math.cos(l)*3.1,!1),X(i,jt(.03,.03,.65,6),Ge,Math.sin(l)*3.1,3.6,Math.cos(l)*3.1,!1)}X(i,new Je(4.75,4.75,3.7,36,1,!1,-.35,Math.PI*1.15),t,0,2.25,0,!1);for(let a=0;a<=8;a++){let l=-.35+a/8*Math.PI*1.15;X(i,Oe(.14,3.8,.22),Ge,Math.sin(l)*4.82,2.25,Math.cos(l)*4.82)}for(let a of[1.2,2.6,3.85]){let l=X(i,new de(4.82,.055,8,36,Math.PI*1.15),Ge,0,a,0,!1);l.rotation.x=Math.PI/2,l.rotation.z=-Math.PI*.5+.35}X(i,jt(6.15,5.75,.36,40),Fn,0,4.25,0,!0),X(i,jt(5.1,5.4,.28,36),Rn,0,4.56,0,!0),X(i,new de(6.16,.11,10,48),e,0,4.22,0,!1).rotation.x=Math.PI/2,X(i,new de(5.12,.06,8,44),e,0,4.68,0,!1).rotation.x=Math.PI/2;for(let a=0;a<20;a++){let l=a/20*Math.PI*2;X(i,xe(.06,8),n,Math.cos(l)*5.9,4.02,Math.sin(l)*5.9,!1)}let s=tn(1024,384,(a,l,c)=>{a.fillStyle="rgba(28, 16, 10, 0.94)",a.fillRect(0,0,l,c),a.strokeStyle="rgba(255, 218, 130, 0.85)",a.lineWidth=8,a.strokeRect(12,12,l-24,c-24),a.fillStyle="#ffe8aa",a.textAlign="center",a.shadowColor="rgba(255, 200, 90, 0.75)",a.shadowBlur=en?0:18,a.font='700 46px "Playfair Display", Georgia, serif',a.fillText("\u2605",l/2,78),a.font='700 112px "Playfair Display", Georgia, serif',a.fillText("BCOPZ",l/2,202),a.font='600 44px "Outfit", system-ui, sans-serif',a.fillStyle="#fff5dc",a.fillText("FRIEND SELECTION",l/2,290)});X(i,Oe(4.5,1.65,.14),new ce({map:s}),2.55,2.75,4.25,!1).rotation.y=.55;let r=Ee("#5c3520",{roughness:.65});for(let[a,l]of[[5.6,2.8],[4.2,5.1],[6.2,.4]]){X(i,jt(.45,.45,.06,20),Fn,a,.82,l,!1),X(i,new de(.45,.02,8,24),Ge,a,.82,l,!1).rotation.x=Math.PI/2,X(i,jt(.06,.22,.8,12),Ge,a,.4,l,!1),X(i,xe(.09,10),n,a,.94,l,!1),X(i,jt(.045,.035,.07,10),Fn,a-.18,.88,l+.14,!1),X(i,jt(.045,.035,.07,10),Fn,a+.18,.88,l-.14,!1);for(let c of[-1,1]){let h=a+c*.68;X(i,jt(.2,.2,.05,14),r,h,.46,l,!1),X(i,jt(.03,.04,.46,8),Ge,h,.23,l,!1),X(i,Oe(.05,.4,.34),r,h+c*.18,.68,l,!1)}}Oh(i,5.7,.2,5.2,.88,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578"),Oh(i,-.6,.2,6.2,.78,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578");let o=new wi("#ffc66d",32,18,1.6);return o.position.set(2.8,2.4,5.4),i.add(o),ko(i,"#ffc468",10,9,2.6,4.8,.48),{group:i,glow:o}}function bd(){let i=new Bt,t=_d(),e=Ee("#38395d",{roughness:.88,flatShading:!0}),n=Ee("#1e6245",{roughness:.75}),s=On("#7ce6ff",2.2),r=On("#ffd574",2.2);xd(i,5.5,6.8,e,s),X(i,jt(5.7,5.4,.5,28),Fn,0,.18,0,!0),X(i,jt(5.2,5.2,.22,28),n,0,.48,0,!1),X(i,new de(5.72,.09,10,42),r,0,.45,0,!1).rotation.x=Math.PI/2;for(let f=0;f<6;f++){let d=-Math.PI*.75+f/5*Math.PI*1.1;X(i,jt(.12,.15,1.5,14),Rn,Math.cos(d)*4.8,1.25,Math.sin(d)*4.8,!1),X(i,xe(.14,12),r,Math.cos(d)*4.8,2.08,Math.sin(d)*4.8,!1)}for(let[f,d]of[[2.8,2.6],[-3.2,-2.1]])X(i,Oe(.36,.65,.36),Rn,f,.82,d,!1),X(i,xe(.14,10),r,f,1.25,d,!1),X(i,Bn(.3,.25,4),Ge,f,1.46,d,!1).rotation.y=Math.PI/4;Oh(i,-.3,.5,-.4,1.75,"#563222",[{color:"#ff5db1",emissive:"#941c64",ei:.42},{color:"#ff8ad0",emissive:"#ad2a78",ei:.38},{color:"#e64998",emissive:"#821856",ei:.35}],"#ffd578"),Xe(i,"#ffd478",8,-.2,4.4,.2,.68);let o=new ce({map:t,transparent:!0,opacity:.92,side:An,blending:pn,depthWrite:!1}),a=X(i,new dn(2.3,10.2,4,8),o,-1.6,-4.7,4.4,!1);a.rotation.y=-.35;let l=X(i,new dn(1.5,9.6,4,8),o,-1.45,-4.5,4.55,!1);l.rotation.y=-.35,Xe(i,"#a6f0ff",4.2,-1.6,.15,4.5,.65);let c=new Yn([Ii(-3.4,.35,3.8),Ii(-6.8,-.8,5.4),Ii(-9.4,-2.5,3.6),Ii(-11.2,-4.3,.6)]),h=X(i,new xi(c,32,.72,10,!1),Fn,0,0,0,!1);h.scale.y=.24;let u=22;for(let f=0;f<=u;f++){let d=f/u,p=c.getPoint(d),y=c.getTangent(d),m=Ii(-y.z,0,y.x).normalize(),x=X(i,Oe(1.38,.14,.44),Rn,p.x,p.y+.08,p.z,!1);if(x.rotation.y=Math.atan2(y.x,y.z),f%2===0)for(let b of[-1,1]){let v=p.x+m.x*b*.66,M=p.z+m.z*b*.66;X(i,jt(.035,.045,.55,6),Ge,v,p.y+.36,M,!1),f%4===0&&X(i,xe(.065,8),r,v,p.y+.68,M,!1)}}for(let f of[-1,1]){let d=[];for(let p=0;p<=16;p++){let y=p/16,m=c.getPoint(y),x=c.getTangent(y),b=Ii(-x.z,0,x.x).normalize();d.push(Ii(m.x+b.x*f*.66,m.y+.62,m.z+b.z*f*.66))}X(i,new xi(new Yn(d),24,.05,6,!1),r,0,0,0,!1)}return{group:i,wfMap:t}}function Ed(){let i=new Bt,t=_d(),e=Ee("#383a60",{roughness:.88,flatShading:!0}),n=Ee("#1e5b44",{roughness:.78}),s=On("#ffd574",2.1),r=On("#7ce6ff",2.2),o=[],a=[[-22,11.5,-36,1.35,!0],[-13,18.8,-52,.95,!1],[14,19.6,-48,1.18,!0],[25,13.8,-38,.88,!1]];for(let[l,c,h,u,f]of a){let d=new Bt;d.position.set(l,c,h),d.scale.setScalar(u),d.userData.baseY=c,d.userData.phase=l*.3,xd(d,3.7,5.4,e,r),X(d,jt(3.8,3.5,.45,22),Fn,0,.15,0,!1),X(d,jt(3.4,3.4,.18,22),n,0,.42,0,!1),X(d,new de(3.82,.06,8,28),s,0,.38,0,!1).rotation.x=Math.PI/2;for(let[p,y,m,x]of[[0,0,3.6,.85],[-1.45,.5,2.4,.55],[1.35,-.4,2.7,.6]])X(d,jt(x*.8,x,m,10),Fn,p,m*.5+.4,y,!1),X(d,Bn(x*.95,m*.55,10),Ge,p,m+m*.27+.4,y,!1),X(d,xe(.18,8),s,p,m+m*.56+.45,y,!1),X(d,Oe(.14,m*.5,.14),r,p,m*.5+.4,y+x*.85,!1);f&&(X(d,new dn(1.45,9),new ce({map:t,transparent:!0,opacity:.88,side:An,blending:pn,depthWrite:!1}),.2,-4.2,3.4,!1),Xe(d,"#9ceeff",3.2,.2,.1,3.4,.55)),i.add(d),o.push(d)}return{group:i,islands:o}}function Td(){let i=new Bt,t=$e("futGold",()=>Ee("#c9963f",{metalness:.88,roughness:.25})),e=$e("bollardGlass",()=>On("#ffe394",2.6));X(i,jt(.24,.32,.24,16),Rn,0,.12,0),X(i,jt(.16,.22,.26,16),t,0,.36,0),X(i,jt(.08,.11,2.05,14),t,0,1.5,0),X(i,jt(.19,.19,.12,16),t,0,2.5,0),X(i,jt(.16,.16,.72,16),e,0,2.9,0,!1);for(let r=0;r<4;r++){let o=r/4*Math.PI*2;X(i,Oe(.04,.74,.04),t,Math.cos(o)*.18,2.9,Math.sin(o)*.18,!1)}X(i,Bn(.27,.26,16),t,0,3.38,0),X(i,xe(.08,8),e,0,3.55,0,!1);let n=$e("lampPine",()=>Ee("#1d633d",{roughness:.72})),s=$e("lampBow",()=>Ee("#d62828",{roughness:.45}));return X(i,new de(.19,.065,8,18),n,0,2.38,0,!1).rotation.x=Math.PI/2,X(i,xe(.085,8),s,0,2.38,.24,!1).scale.set(1.5,.85,.7),X(i,xe(.045,8),Ge,-.14,2.26,.16,!1),X(i,xe(.045,8),Ge,.14,2.26,.16,!1),Xe(i,"#ffcb6e",3,0,2.9,0,.65),ko(i,"#ffc060",7.8,7.8,0,0,.48),i}function wd(){let i=new Bt,t=new ce({color:"#ffe29a",fog:!1}),e=(r,o,a,l=0,c=1,h=1)=>{let u=new Wt(r,t);return u.position.set(o,a,0),u.rotation.z=l,u.scale.set(c,h,.3),i.add(u),u},n=new gr;n.moveTo(-1.5,.9),n.quadraticCurveTo(-1.3,0,-.4,0),n.lineTo(.7,0),n.quadraticCurveTo(1.4,.2,1.2,.8),n.quadraticCurveTo(.6,.4,-.5,.55),n.lineTo(-1.5,.9),e(new yo(n,{depth:.3,bevelEnabled:!1}),0,0),e(new de(1.5,.06,6,24,Math.PI*.55),0,1.2,Math.PI*1.22),e(xe(.42),-.3,.85),e(xe(.24),-.15,1.38),e(Bn(.2,.5,8),-.35,1.65,.7),e(xe(.45),-1.05,1.05);let s=[];for(let r=0;r<3;r++){let o=2.7+r*1.8;e(xe(.4),o,.7,0,1.5,.8),e(jt(.12,.18,.7,8),o+.55,1.05,-.6),e(xe(.2),o+.8,1.4,0,1.4,1);for(let a of[-1,1])e(jt(.025,.035,.55,5),o+.75+a*.1,1.8,-a*.45);for(let a of[-.35,.3])s.push(e(jt(.05,.05,.75,6),o+a,.25,a*2));e(Oe(1.3,.03,.05),o-.95,.75)}return Xe(i,"#ffd474",1.2,7.4,1.35,.3,1),{group:i,legs:s}}function Ad(i="BCOPZ"){let t=new Bt,e=$e("boardWood",()=>Ee("#784828",{roughness:.68,metalness:.05,envMapIntensity:.9})),n=$e("boardSnow",()=>Ee("#eef5ff",{roughness:.42,metalness:.02,envMapIntensity:1})),s=$e("boardCrimson",()=>Ee("#941624",{roughness:.46,metalness:.14,envMapIntensity:1.15})),r=$e("boardCrimsonBack",()=>Ee("#640c16",{roughness:.52,metalness:.1})),o=$e("boardHollyLeaf",()=>Ee("#1d7042",{roughness:.4,metalness:.08,envMapIntensity:1.1})),a=$e("boardHollyDark",()=>Ee("#124d2c",{roughness:.48,metalness:.05})),l=$e("boardBerry",()=>Ee("#e03140",{roughness:.2,metalness:.15,envMapIntensity:1.5})),c=$e("boardWire",()=>Ee("#c9a258",{roughness:.35,metalness:.7}));ko(t,"#080c1c",14.5,2.2,0,0,.44),ko(t,"#ffd484",7.8,2.8,0,.25,.28);let h=new wi("#ffd688",5.2,9,1.75);h.position.set(0,1.35,.95),t.add(h),X(t,Oe(4.96,.16,.68),Rn,0,.08,0),X(t,Oe(4.56,.12,.48),Ge,0,.19,0);for(let[E,g,_,S,C]of[[-2.05,.33,1.1,.14,.32],[.1,.35,1.35,.12,.28],[2.05,.33,1.05,.14,.32],[-1.4,-.32,1.2,.13,.28],[1.4,-.32,1.2,.13,.28]])X(t,xe(.5,10),n,E,S*.35,g,!1).scale.set(_,S*1.4,C);X(t,Oe(3.96,.42,.16),s,0,.44,0),X(t,Oe(4.02,.045,.18),Ge,0,.65,0),X(t,Oe(4.02,.045,.18),Ge,0,.23,0);for(let E of[-1,1]){let g=X(t,Oe(.7,.36,.1),r,E*2.18,.4,-.09);g.rotation.y=E*.34,g.rotation.z=E*-.06}let u=tn(768,128,(E,g,_)=>{let S=E.createLinearGradient(0,0,0,_);S.addColorStop(0,"#b01b2b"),S.addColorStop(.5,"#921422"),S.addColorStop(1,"#690c16"),E.fillStyle=S,E.fillRect(0,0,g,_),E.strokeStyle="rgba(255, 218, 134, 0.88)",E.lineWidth=4,E.strokeRect(5,5,g-10,_-10),E.fillStyle="#fff5dc",E.textAlign="center",E.textBaseline="middle",E.shadowColor="rgba(0,0,0,0.45)",E.shadowBlur=en?0:6,E.font='700 46px "Outfit", system-ui, sans-serif',E.fillText("\u2744  MERRY CHRISTMAS  \u2744",g/2,_/2+2)}),f=new be({map:u,roughness:.44,metalness:.16,emissive:new ft("#2e060b"),emissiveIntensity:.35,envMapIntensity:1.15});X(t,new dn(3.86,.35),f,0,.44,.084,!1);let d=X(t,new dn(3.86,.35),f,0,.44,-.084,!1);d.rotation.y=Math.PI;let p=E=>tn(1024,300,(g,_,S)=>{if(g.clearRect(0,0,_,S),g.textAlign="center",g.textBaseline="middle",g.font='800 220px "Playfair Display", Georgia, serif',E){let C=g.createLinearGradient(0,42,0,S-42);C.addColorStop(0,"#fffdf6"),C.addColorStop(.32,"#ffebb0"),C.addColorStop(.7,"#e2ae52"),C.addColorStop(1,"#a66d20"),g.lineJoin="round",g.lineWidth=6,g.strokeStyle="#8a5718",g.strokeText(i,_/2,S/2+8),g.fillStyle=C,g.fillText(i,_/2,S/2+8),g.lineWidth=2,g.strokeStyle="rgba(255, 250, 224, 0.85)",g.strokeText(i,_/2,S/2+8)}else g.lineJoin="round",g.lineWidth=8,g.strokeStyle="#5c360c",g.strokeText(i,_/2,S/2+8),g.fillStyle="#8c571c",g.fillText(i,_/2,S/2+8)}),y=new be({map:p(!0),alphaTest:.35,side:An,roughness:.22,metalness:.82,emissive:new ft("#6e4710"),emissiveIntensity:.24,envMapIntensity:2.15}),m=new be({map:p(!1),alphaTest:.35,side:An,roughness:.36,metalness:.68,emissive:new ft("#3a2206"),emissiveIntensity:.18,envMapIntensity:1.4}),x=new dn(4.4,1.3),b=10;for(let E=0;E<b;E++){let g=E===b-1||E===0;X(t,x,g?y:m,0,1.24,-.11+E*.024,!1)}Xe(t,"#ffd472",3.2,0,1.22,.14,.16);for(let E of[-1,1]){let g=E*2.24;for(let[_,S,C,A,I,N,D]of[[0,.05,0,.15,E*.4,E*-.5,!1],[E*.14,.22,-.04,.1,E*.2,E*-1.05,!0],[E*.18,-.1,.03,-.1,E*.3,E*.35,!1],[E*-.1,.14,.05,.2,E*-.2,E*.65,!0]]){let R=X(t,xe(.18,10),D?a:o,g+_,.44+S,.14+C);R.scale.set(1.75,.72,.28),R.rotation.set(A,I,N)}for(let[_,S,C]of[[0,.04,.09],[E*-.11,.14,.07],[E*-.07,-.06,.1]])X(t,xe(.082,10),l,g+_,.44+S,.14+C)}let v=On("#ffe096",2),M=[];for(let E of[-1,1]){let g=E*2.65,_=E*6.95,S=4,C=N=>-Math.pow(Math.abs(N)-2.4,2)*.042,A=Array.from({length:S},(N,D)=>{let R=Fe.lerp(g,_,D/(S-1));return[R,C(R)]});for(let N=0;N<A.length;N++){let[D,R]=A[N];X(t,Oe(.24,.14,.22),Rn,D,.07,R),X(t,Oe(.18,.94,.16),e,D,.52,R);let O=X(t,Bn(.14,.16,4),e,D,1.06,R);if(O.rotation.y=Math.PI/4,X(t,xe(.11,8),n,D,1.09,R,!1).scale.set(1.25,.45,1.2),(N===0||N===A.length-1)&&(X(t,Oe(.22,.05,.2),Ge,D,.99,R,!1),X(t,xe(.085,8),v,D,1.21,R,!1),Xe(t,"#ffd470",.75,D,1.21,R,.36)),X(t,xe(.16,8),n,D,.03,R+.06,!1).scale.set(1.3,.32,1.15),N<A.length-1){let[k,H]=A[N+1],K=(D+k)/2,G=(R+H)/2,j=Math.hypot(k-D,H-R),et=-Math.atan2(H-R,k-D),wt=X(t,Oe(j,.1,.08),e,K,.74,G);wt.rotation.y=et;let zt=X(t,Oe(j,.1,.08),e,K,.38,G);zt.rotation.y=et;let J=X(t,Oe(j*.94,.035,.085),n,K,.8,G,!1);J.rotation.y=et}}let I=7;for(let N=0;N<I;N++){let D=N/(I-1),R=Fe.lerp(g,_,D),O=C(R)+.09,k=Math.sin(D*Math.PI*3)*.08,H=.88-Math.abs(k),K=new ce({color:"#ffe596"}),G=X(t,xe(.055,8),K,R,H,O,!1);if(M.push({mesh:G,phase:N*.9+(E>0?1.5:0)}),Xe(t,"#ffd470",.48,R,H,O+.01,.38),N<I-1){let j=(N+1)/(I-1),et=Fe.lerp(g,_,j),wt=C(et)+.08,zt=Math.hypot(et-R,wt-O),J=X(t,Oe(zt,.016,.016),c,(R+et)/2,H,(O+wt)/2,!1);J.rotation.y=-Math.atan2(wt-O,et-R),J.rotation.z=Math.cos(D*Math.PI*3)*.1*E}}}return{group:t,update(E){for(let g of M){let _=.74+.26*Math.sin(E*3.1+g.phase);g.mesh.material.color.setRGB(1*_,.88*_,.56*_)}}}}function Rd(){let i=new Bt,t=tn(256,256,(n,s,r)=>{let o=n.createRadialGradient(s*.42,r*.38,12,s/2,r/2,s*.5);o.addColorStop(0,"#fffef6"),o.addColorStop(.65,"#f0f5ff"),o.addColorStop(1,"#c7daf7"),n.fillStyle=o,n.fillRect(0,0,s,r),Li=51;for(let a=0;a<24;a++)n.fillStyle=`rgba(145, 172, 214, ${Kt(.08,.2)})`,n.beginPath(),n.arc(Kt(26,s-26),Kt(26,r-26),Kt(6,22),0,Math.PI*2),n.fill()}),e=X(i,new je(5.6,28,22),new ce({map:t,fog:!1}),0,0,0,!1);return e.renderOrder=-1,Xe(i,"#d8ecff",34,0,0,0,.62),i.position.set(-42,37,-124),i}function Cd(){let i=new Bt,t=tn(512,512,(c,h,u)=>{let f=c.createRadialGradient(h/2,u/2,20,h/2,u/2,h*.48);f.addColorStop(0,"#8ed8f8"),f.addColorStop(.55,"#59aee6"),f.addColorStop(.88,"#84c4ec"),f.addColorStop(1,"#dbeeff"),c.fillStyle=f,c.fillRect(0,0,h,u),c.strokeStyle="rgba(240, 250, 255, 0.45)",c.lineWidth=2,Li=83;for(let d=0;d<22;d++){c.beginPath();let p=Kt(40,h-40),y=Kt(40,u-40);c.moveTo(p,y),c.lineTo(p+Kt(-90,90),y+Kt(-90,90)),c.stroke()}}),e=new be({map:t,roughness:.08,metalness:.45,envMapIntensity:2.2}),n=$e("lakeSnow",()=>Ee("#eaf3ff",{roughness:.55})),s=$e("lakePine",()=>Ee("#135232",{roughness:.72})),r=$e("lakeTrunk",()=>Ee("#56341e",{roughness:.86})),o=$e("lakeDock",()=>Ee("#784828",{roughness:.72})),a=On("#ffe394",2.4),l=[{x:-34.5,z:-1.5,rx:12.5,rz:16.5,dockDir:1},{x:34.5,z:1.5,rx:12.5,rz:16.5,dockDir:-1}];for(let c of l){let h=new Bt;h.position.set(c.x,-.14,c.z);let u=X(h,new ei(1,48),e,0,.04,0,!1);u.rotation.x=-Math.PI/2,u.scale.set(c.rx,c.rz,1),Li=Math.round(Math.abs(c.x)*19);for(let p=0;p<20;p++){let y=p/20*Math.PI*2,m=Math.cos(y)*(c.rx+Kt(-.2,.9)),x=Math.sin(y)*(c.rz+Kt(-.2,.9));if(X(h,xe(Kt(.9,1.7),10),n,m,.05,x,!1).scale.set(1.4,.35,1.2),Math.cos(y)*c.dockDir<.35&&p%2===0){let b=Math.cos(y)*(c.rx+Kt(1.8,3.6)),v=Math.sin(y)*(c.rz+Kt(1.8,3.6)),M=Kt(2.8,4.4);X(h,jt(.16,.24,1.2,8),r,b,.55,v,!1),X(h,Bn(M*.36,M*.72,10),s,b,1.2+M*.25,v,!1),X(h,Bn(M*.28,M*.52,10),s,b,1.6+M*.48,v,!1),X(h,Bn(M*.24,M*.28,10),n,b,1.78+M*.56,v,!1)}}let f=c.dockDir*(c.rx-1.8);X(h,Oe(4.2,.14,1.7),o,f,.18,0,!1);for(let p of[-.68,.68])X(h,jt(.1,.12,.65,8),o,f-c.dockDir*1.8,.32,p,!1);let d=f-c.dockDir*1.7;X(h,jt(.06,.08,1.15,8),o,d,.75,.72,!1),X(h,xe(.12,8),a,d,1.38,.72,!1),Xe(h,"#ffd678",1.8,d,1.38,.72,.52),i.add(h)}return i}var Pd=311,Ir=(i=0,t=1)=>i+(Pd=Pd*16807%2147483647)/2147483647*(t-i),ic=2;function _1(){return tn(2048,2048,(i,t,e)=>{let n=t/2,s=e/2,r=t/61;i.clearRect(0,0,t,e),i.lineCap="round";let o=[{R:8.6,A:1.5,n:3,ph:.4,a0:.15,a1:2.9,wd:1.5},{R:8.6,A:1.5,n:3,ph:.4,a0:3.5,a1:6,wd:1.5},{R:15.2,A:2.2,n:4,ph:1.7,a0:.5,a1:3.4,wd:1.9},{R:15.2,A:2.2,n:4,ph:1.7,a0:3.9,a1:6.1,wd:1.9},{R:21.6,A:2.6,n:5,ph:2.6,a0:0,a1:2.4,wd:2.2},{R:21.6,A:2.6,n:5,ph:2.6,a0:2.9,a1:5.4,wd:2.2}],a=(l,c)=>{i.beginPath();for(let h=0;h<=160;h++){let u=l.a0+h/160*(l.a1-l.a0),f=(l.R+Math.sin(u*l.n+l.ph)*l.A+c)*r,d=n+Math.cos(u)*f,p=s+Math.sin(u)*f;h?i.lineTo(d,p):i.moveTo(d,p)}};for(let l of o){i.shadowColor="rgba(0,0,0,.55)",i.shadowBlur=en?0:14,i.strokeStyle="rgba(18,22,48,.78)",i.lineWidth=l.wd*2*r,a(l,0),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(190,205,240,.18)",i.lineWidth=1.4;for(let c=-.6;c<=.6;c+=.3)a(l,c*l.wd),i.stroke();i.shadowColor="#ffd27a",i.shadowBlur=en?0:10,i.strokeStyle="rgba(255,221,140,.95)",i.lineWidth=5,a(l,l.wd),i.stroke(),a(l,-l.wd),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,240,200,.5)",i.lineWidth=1.6,a(l,l.wd*.82),i.stroke(),a(l,-l.wd*.82),i.stroke(),i.fillStyle="rgba(255,226,150,.9)";for(let c=0;c<=38;c++){let h=l.a0+c/38*(l.a1-l.a0),u=(l.R+Math.sin(h*l.n+l.ph)*l.A)*r;i.beginPath(),i.arc(n+Math.cos(h)*u,s+Math.sin(h)*u,3.2,0,6.283),i.fill()}}})}function x1(){return tn(1024,1024,(i,t,e)=>{let n=t/2,s=e/2;i.clearRect(0,0,t,e),i.shadowColor="#ffd47a",i.shadowBlur=en?0:8,i.strokeStyle="rgba(255,226,150,.95)";for(let[o,a]of[[470,4],[430,2],[330,3],[210,2]])i.lineWidth=a,i.beginPath(),i.arc(n,s,o,0,6.283),i.stroke();for(let o=0;o<120;o++){let a=o/120*6.283,l=o%10===0,c=o%5===0,h=l?392:c?410:420;i.lineWidth=l?4:2,i.beginPath(),i.moveTo(n+Math.cos(a)*h,s+Math.sin(a)*h),i.lineTo(n+Math.cos(a)*430,s+Math.sin(a)*430),i.stroke()}i.fillStyle="rgba(255,240,190,.95)";let r=(o,a,l,c)=>{i.beginPath();for(let h=0;h<8;h++){let u=h/8*6.283-1.5708,f=h%2?c:l;i.lineTo(o+Math.cos(u)*f,a+Math.sin(u)*f)}i.closePath(),i.fill()};for(let o=0;o<12;o++){let a=o/12*6.283;r(n+Math.cos(a)*270,s+Math.sin(a)*270,o%3?14:24,4)}i.lineWidth=1.6,i.strokeStyle="rgba(255,226,150,.6)";for(let o=0;o<6;o++){let a=o/6*3.1416;i.beginPath(),i.moveTo(n+Math.cos(a)*330,s+Math.sin(a)*330),i.lineTo(n-Math.cos(a)*330,s-Math.sin(a)*330),i.stroke()}i.beginPath();for(let o=0;o<6;o++){let a=o/6*6.283;i.lineTo(n+Math.cos(a)*210,s+Math.sin(a)*210)}i.closePath(),i.stroke(),r(n,s,60,12)},!0)}function zh(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i*3);for(let u=0;u<i;u++){let f=t(u);r.set([f.x,f.y,f.z],u*3),o[u]=Ir();let d=new ft(typeof e=="function"?e(u):e);a.set([d.r,d.g,d.b],u*3)}let l=new De;l.setAttribute("position",new Re(r,3)),l.setAttribute("seed",new Re(o,1)),l.setAttribute("col",new Re(a,3));let c=new an({transparent:!0,depthWrite:!1,blending:pn,uniforms:{...s,map:{value:Fs},size:{value:n},px:{value:520}},vertexShader:`attribute float seed; attribute vec3 col; uniform float time,size,px; varying float a; varying vec3 c;
      void main(){ c=col; a=.35+.65*pow(.5+.5*sin(time*(1.2+seed*2.6)+seed*50.),2.);
      vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*(.6+.7*a)*px/-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:"uniform sampler2D map; varying float a; varying vec3 c; void main(){ gl_FragColor=vec4(c*a*1.6,1.)*texture2D(map,gl_PointCoord).a; }"}),h=new os(l,c);return h.frustumCulled=!1,h}function Id(i){let t=new Bt;i.add(t);let e={value:0},n={time:e},s=new ce({color:new ft("#ffd574").multiplyScalar(2.2)}),r=new be({color:"#e6ecf8",roughness:.28,metalness:.15}),o=_1(),a=new Wt(new ei(30.5,72),new be({map:o,emissiveMap:o,emissive:"#ffffff",emissiveIntensity:.22,transparent:!0,depthWrite:!1,roughness:.16,metalness:.25,envMapIntensity:1.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.rotation.x=-Math.PI/2,a.position.set(0,.022,ic),a.receiveShadow=!0,t.add(a);let l=new Wt(new dn(15,15),new ce({map:x1(),transparent:!0,opacity:.4,depthWrite:!1,blending:pn,polygonOffset:!0,polygonOffsetFactor:-3}));l.rotation.x=-Math.PI/2,l.position.set(0,.04,ic+1.5),t.add(l);let c=30,h=29.2,u=new Ue(new Je(.1,.16,1.5,10),r,c),f=new Ue(new Je(.17,.17,.07,12),new be({color:"#ffd478",metalness:.9,roughness:.2}),c),d=new Ue(new je(.2,14,10),s,c),p=new Ue(new de(.18,.055,8,16),new be({color:"#1d633d",roughness:.72}),c),y=new Ue(new je(.05,8,6),new be({color:"#d62828",roughness:.4}),c),m=new re,x=new re().makeRotationX(Math.PI/2),b=[];for(let _=0;_<c;_++){let S=_/c*Math.PI*2,C=Math.cos(S)*h,A=ic+Math.sin(S)*h;b.push(new L(C,1.5,A)),u.setMatrixAt(_,m.makeTranslation(C,.75,A)),f.setMatrixAt(_,m.makeTranslation(C,1.28,A)),d.setMatrixAt(_,m.makeTranslation(C,1.68,A)),p.setMatrixAt(_,m.makeTranslation(C,1.44,A).multiply(x)),y.setMatrixAt(_,m.makeTranslation(C-Math.cos(S)*.22,1.44,A-Math.sin(S)*.22))}t.add(u,f,d,p,y),u.castShadow=!0;let v=new rs({color:"#ffe2a0",transparent:!0,opacity:.55}),M=[];for(let _=0;_<c;_++){let S=b[_],C=b[(_+1)%c],A=[];for(let I=0;I<=16;I++){let N=I/16,D=S.clone().lerp(C,N);D.y=1.6-Math.sin(N*Math.PI)*.55,A.push(D),I%2===1&&M.push(D)}t.add(new Ts(new De().setFromPoints(A),v))}let E=["#ffd88a","#fff4d8","#ffa8c4","#9fe8ff"];t.add(zh(M.length,_=>M[_],_=>E[_%4],.5,n));for(let _=0;_<c;_+=3)Xe(t,"#ffcf7a",2.4,b[_].x,1.68,b[_].z,.35);t.add(zh(650,()=>{let _=Ir(0,6.283),S=Math.sqrt(Ir())*28;return new L(Math.cos(_)*S,.07,ic+Math.sin(_)*S)},_=>_%3?"#ffe9b0":"#bfe6ff",.22,n));let g=zh(120,()=>new L(Ir(-9,9),Ir(1,15),-10.8+Ir(-5,5)),"#ffe08a",.34,n);return t.add(g),{group:t,update(_){e.value=_,l.rotation.z=_*.05,g.position.y=Math.sin(_*.6)*.35}}}var Ld=409,Di=(i=0,t=1)=>i+(Ld=Ld*16807%2147483647)/2147483647*(t-i),oe=(i,t,e)=>new L(i,t,e);function z(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new re().compose(new L(...e),new un().setFromEuler(new Xn(...s)),new L(...n)));let o=new ft(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var Nt=(i,t,e)=>new fn(i,t,e),ne=(i,t=18)=>new je(i,t,Math.round(t*.8)),fe=(i,t,e,n=16)=>new Je(i,t,e,n),nn=(i,t,e=16)=>new li(i,t,e),ri=(i,t,e=24)=>new de(i,t,10,e),En=en?new be({vertexColors:!0,roughness:.64,metalness:.04}):new Qe({vertexColors:!0,roughness:.64,metalness:.04,sheen:.48,sheenRoughness:.6,sheenColor:new ft("#fff6eb"),bumpMap:vi,bumpScale:.014}),Ki=en?new be({vertexColors:!0,roughness:.46,metalness:.02}):new Qe({vertexColors:!0,roughness:.46,metalness:.02,sheen:.9,sheenRoughness:.35,sheenColor:new ft("#e8f4ff"),bumpMap:vi,bumpScale:.02}),cn=en?new be({vertexColors:!0,roughness:.18,metalness:.82,envMapIntensity:1.7}):new Qe({vertexColors:!0,roughness:.16,metalness:.82,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.8}),qn=new ce({vertexColors:!0});function hn(i,t,e=!0){for(let[n,s]of t){if(!s.length)continue;let r=new Wt(Kn(s),n);r.castShadow=e&&n!==qn,r.receiveShadow=n!==qn,i.add(r)}}function ps(i,t,e,n,s,r,o,a,l,c,h=0){let u=[0,h,0];i.push(z(Nt(r,o,a),l,[e,n+o/2,s],[1,1,1],u)),i.push(z(Nt(r*1.04,o*.18,a*1.04),l,[e,n+o*.92,s],[1,1,1],u)),t.push(z(Nt(r*1.06,o*1.04,a*.16),c,[e,n+o/2,s],[1,1,1],u),z(Nt(r*.16,o*1.04,a*1.06),c,[e,n+o/2,s],[1,1,1],u),z(ri(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e-r*.09,n+o+.04,s],[1,1,1],[.4,h,.35]),z(ri(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e+r*.09,n+o+.04,s],[1,1,1],[.4,h,-.35]))}function Hh(i,t,e,n,s,r=.32,o=0){let a=[0,o,0];i.push(z(ri(r,r*.28,14),"#1f683e",[e,n,s],[1,1,1],a));for(let h=0;h<6;h++){let u=h/6*Math.PI*2,f=Math.cos(o)*Math.cos(u)*r,d=-Math.sin(o)*Math.cos(u)*r;t.push(z(ne(r*.14,8),h%2?"#ffd468":"#e63946",[e+f,n+Math.sin(u)*r,s+d]))}let l=e+Math.sin(o)*r*.25,c=s+Math.cos(o)*r*.25;i.push(z(ne(r*.22,8),"#d62828",[l,n-r*.85,c],[1.4,.8,.7],a))}function Fd(i,t,e,n,s,r,o,a=.28){for(let l=0;l<=o;l++){let c=l/o,h=a*Di(.55,1.25);i.push(z(nn(.045,h,6),"#d8f3ff",[Fe.lerp(t,s,c),e-h*.5,Fe.lerp(n,r,c)],[1,1,1],[Math.PI,0,0]))}}function Dd(i){let{w:t,h:e,d:n,wallCol:s,roofCol:r,trimCol:o,awningCol:a,signLabel:l,hasChimney:c=!0}=i,h=new Bt,u=[],f=[],d=[],p=[];u.push(z(Nt(t+.36,.5,n+.36),"#5d6584",[0,.25,0])),f.push(z(ne(.45,10),"#eef6ff",[t*.42,.2,n*.54],[1.6,.45,.75])),f.push(z(ne(.4,10),"#eef6ff",[-t*.4,.18,n*.54],[1.4,.42,.7])),u.push(z(Nt(t,e,n),s,[0,.5+e/2,0]));for(let S of[-1,1])u.push(z(fe(.11,.11,e+.05,10),o,[S*(t/2),.5+e/2,n/2])),u.push(z(fe(.11,.11,e+.05,10),o,[S*(t/2),.5+e/2,-n/2])),u.push(z(Nt(.12,1.35,.08),o,[S*t*.25,.5+e*.76,n/2+.02],[1,1,1],[0,0,S*.68]));u.push(z(Nt(t+.16,.16,n+.16),o,[0,.5+e*.52,0]));let y=t*.62,m=.5+e,x=Math.hypot(t*.56,y),b=Math.atan2(y,t*.5);for(let S of[-1,1]){let C=S*(t*.28),A=m+y*.48;u.push(z(Nt(x,.2,n+.55),r,[C,A,0],[1,1,1],[0,0,-S*b])),f.push(z(Nt(x*.96,.22,n+.62),"#f4f9ff",[C,A+.14,0],[1,1,1],[0,0,-S*b])),f.push(z(ne(.32,10),"#f4f9ff",[S*(t*.52),m-.04,0],[.9,.55,n*1.55]))}u.push(z(nn(t*.68,y,4),s,[0,m+y*.46,0],[1.02,1,n/(t*.92)],[0,Math.PI/4,0])),Fd(f,-t*.52,m-.1,n*.56,t*.52,n*.56,7,.26),u.push(z(Nt(1.15,.95,1.15),s,[0,m+y*.42,n*.26])),f.push(z(nn(.9,.65,4),"#f4f9ff",[0,m+y*.42+.72,n*.26],[1,1,1],[0,Math.PI/4,0])),p.push(z(Nt(.62,.56,.08),"#ffdf8c",[0,m+y*.42,n*.26+.58])),u.push(z(Nt(.95,1.45,.16),"#543222",[-t*.24,1.22,n/2+.04])),u.push(z(fe(.47,.47,.16,12),"#543222",[-t*.24,1.95,n/2+.04],[1,1,1],[Math.PI/2,0,0])),d.push(z(ne(.065,8),"#ffd875",[-t*.24+.28,1.24,n/2+.14])),Hh(u,d,-t*.24,1.56,n/2+.16,.26,0),u.push(z(Nt(.16,.06,.2),o,[-t*.24-.62,1.92,n/2+.12])),p.push(z(ne(.09,10),"#ffe394",[-t*.24-.62,1.8,n/2+.2])),u.push(z(Nt(.85,.04,.42),"#9e2a2b",[-t*.24,.52,n/2+.28])),ps(u,d,-t*.24+.48,.5,n/2+.34,.3,.24,.28,"#1f7a4c","#ffd468",.2);let v=Math.min(1.5,t*.36);p.push(z(Nt(v,1.05,.1),"#ffe296",[t*.2,1.4,n/2+.03])),u.push(z(Nt(v+.18,.1,.2),o,[t*.2,1.95,n/2+.06]),z(Nt(v+.2,.22,.3),"#6b4228",[t*.2,.85,n/2+.14]),z(Nt(.08,1.05,.12),o,[t*.2,1.4,n/2+.06])),f.push(z(ne(.18,8),"#f4f9ff",[t*.2,1,n/2+.22],[v*2.2,.55,.7]));for(let S=-1;S<=1;S++)u.push(z(ne(.11,8),"#1f683e",[t*.2+S*.32,1.03,n/2+.22])),d.push(z(ne(.05,6),"#e63946",[t*.2+S*.32,1.1,n/2+.25]));let M=t*.86,E=7;for(let S=0;S<E;S++){let C=S%2===0?a:"#fff6ea",A=-M/2+(S+.5)/E*M;u.push(z(Nt(M/E,.12,.78),C,[A,2.34,n/2+.32],[1,1,1],[.34,0,0])),u.push(z(ne(M/(E*2),8),C,[A,2.18,n/2+.68],[1,.8,.5]))}let g=.5+e*.75;for(let S of[-1,1]){let C=S*(t*.25);p.push(z(Nt(.76,.88,.08),"#ffe59e",[C,g,n/2+.03])),u.push(z(Nt(.07,.88,.12),o,[C,g,n/2+.05]),z(Nt(.76,.07,.12),o,[C,g,n/2+.05]),z(Nt(.22,.9,.1),r,[C-.5,g,n/2+.04]),z(Nt(.22,.9,.1),r,[C+.5,g,n/2+.04])),f.push(z(Nt(.88,.12,.22),"#f4f9ff",[C,g-.46,n/2+.1]))}if(l){let S=tn(512,160,(A,I,N)=>{A.fillStyle="#2b1610",A.fillRect(0,0,I,N),A.strokeStyle="#ffd574",A.lineWidth=8,A.strokeRect(10,10,I-20,N-20),A.fillStyle="#fff4d2",A.textAlign="center",A.textBaseline="middle",A.font='700 48px "Outfit", system-ui, sans-serif',A.fillText(l,I/2,N/2)}),C=new Wt(Nt(1.9,.58,.1),new ce({map:S}));C.position.set(0,2.75,n/2+.12),h.add(C)}let _=null;if(c){let S=t*.28,C=-n*.18,A=m+y*.65;u.push(z(Nt(.68,1.5,.68),"#736578",[S,A,C])),u.push(z(Nt(.82,.18,.82),"#584d5e",[S,A+.78,C])),f.push(z(ne(.4,10),"#f4f9ff",[S,A+.9,C],[1.1,.35,1.1])),_=oe(S,A+1,C)}return hn(h,[[En,u],[Ki,f],[cn,d],[qn,p]]),Xe(h,"#ffd480",4.2,0,2,n/2+1.1,.22),{group:h,chimneyTop:_}}function y1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(z(Nt(3.4,.7,3.4),"#5b6484",[0,.35,0])),t.push(z(Nt(2.7,5.2,2.7),"#e3cfb4",[0,3.3,0]));for(let[u,f]of[[-1.35,-1.35],[1.35,-1.35],[-1.35,1.35],[1.35,1.35]])t.push(z(Nt(.28,5.3,.28),"#5a3928",[u,3.3,f]));t.push(z(Nt(3,.28,3),"#5a3928",[0,6,0])),e.push(z(Nt(3.08,.16,3.08),"#f4f9ff",[0,6.18,0]));for(let[u,f]of[[-1.05,-1.05],[1.05,-1.05],[-1.05,1.05],[1.05,1.05]])t.push(z(fe(.16,.18,2.1,12),"#5a3928",[u,7.25,f])),t.push(z(nn(.24,.65,4),"#736578",[u*1.28,6.55,f*1.28],[1,1,1],[0,Math.PI/4,0])),n.push(z(ne(.08,10),"#ffd468",[u*1.28,6.92,f*1.28]));t.push(z(nn(2.15,3.6,4),"#9e2a2b",[0,10,0],[1,1,1],[0,Math.PI/4,0])),e.push(z(nn(2.22,1.4,4),"#f4f9ff",[0,10.95,0],[1,1,1],[0,Math.PI/4,0])),n.push(z(fe(.06,.09,.9,8),"#ffd56b",[0,12.1,0])),s.push(z(ne(.32,10),"#ffe394",[0,7.6,0]));let r=new Wt(z(nn(.45,.72,14),"#ffd369",[0,-.35,0]),cn);r.position.set(0,7.95,0),i.add(r);let o=new Wt(z(new ci(.42,0),"#ffe48f",[0,0,0],[1,1.25,.45]),qn);o.position.set(0,12.65,0),i.add(o);let a=tn(256,256,(u,f,d)=>{u.fillStyle="#fff7df",u.beginPath(),u.arc(f/2,d/2,118,0,Math.PI*2),u.fill(),u.strokeStyle="#5a3928",u.lineWidth=10,u.stroke(),u.fillStyle="#2b1b12";for(let p=0;p<12;p++){let y=p/12*Math.PI*2;u.beginPath(),u.arc(f/2+Math.cos(y)*92,d/2+Math.sin(y)*92,p%3===0?7:4,0,Math.PI*2),u.fill()}}),l=new ce({map:a});for(let[u,f,d,p]of[[0,4.7,1.38,0],[1.38,4.7,0,Math.PI/2],[-1.38,4.7,0,-Math.PI/2]]){let y=new Wt(new ei(.86,24),l);y.position.set(u,f,d),y.rotation.y=p,i.add(y),n.push(z(ri(.88,.08,20),"#ffd369",[u,f,d],[1,1,1],[0,p,0]))}let c=new Wt(Nt(.05,.62,.04),new ce({color:"#2b1b12"}));c.geometry.translate(0,.25,0),c.position.set(0,4.7,1.4);let h=new Wt(Nt(.07,.42,.04),new ce({color:"#5a3928"}));return h.geometry.translate(0,.16,0),h.position.set(0,4.7,1.395),h.rotation.z=.85,i.add(c,h),s.push(z(Nt(.82,1.3,.08),"#ffe08c",[0,2,1.36])),Hh(t,n,0,3.25,1.42,.34,0),hn(i,[[En,t],[Ki,e],[cn,n],[qn,s]]),Xe(i,"#ffd478",5.5,0,7.6,0,.38),{group:i,bell:r,star:o,handMin:c}}function Nd(i){let t=new Bt,e=[],n=[],s=[],r=[];e.push(z(Nt(3,.95,1.75),"#6b4228",[0,.48,0]),z(Nt(3.16,.14,1.96),"#8c5838",[0,.98,.06]));for(let d of[-1.36,1.36]){e.push(z(fe(.09,.1,2.55,12),"#d62828",[d,1.35,.72]));for(let p=0;p<4;p++)e.push(z(fe(.098,.098,.14,12),"#fff8f0",[d,.6+p*.52,.72]));e.push(z(fe(.09,.1,2.45,12),"#5a3520",[d,1.3,-.72]))}s.push(z(ne(.11,10),"#ffd468",[-1.52,3.05,0])),s.push(z(ne(.11,10),"#ffd468",[1.52,3.05,0])),e.push(z(Nt(2.9,1.6,.12),"#51301d",[0,1.8,-.75]));let o=i==="cocoa"?"#c92a2a":"#1f7a4c";for(let d=0;d<8;d++){let p=d%2===0?o:"#fff5e4",y=-1.5+(d+.5)*(3/8);e.push(z(Nt(3/8,.14,1.3),p,[y,2.75,.45],[1,1,1],[.35,0,0])),e.push(z(Nt(3/8,.14,1.2),p,[y,2.72,-.45],[1,1,1],[-.35,0,0]))}n.push(z(ne(.45,10),"#f4f9ff",[0,3.05,0],[3.6,.45,1.2])),Fd(n,-1.45,2.45,.95,1.45,.95,6,.22),e.push(z(fe(.09,.09,2.9,10),"#1c633b",[0,2.38,.82],[1,1,1],[0,0,Math.PI/2]));for(let d=0;d<7;d++){let p=-1.2+d*.4;r.push(z(ne(.065,8),d%2?"#ffd875":"#ff9fb8",[p,2.3,.88]))}let a=i==="cocoa"?"HOT COCOA":"TOYS & GIFTS",l=tn(512,128,(d,p,y)=>{d.fillStyle="#2b1610",d.fillRect(0,0,p,y),d.strokeStyle="#ffd574",d.lineWidth=7,d.strokeRect(8,8,p-16,y-16),d.fillStyle="#fff5dc",d.textAlign="center",d.textBaseline="middle",d.font='700 44px "Outfit", system-ui, sans-serif',d.fillText(a,p/2,y/2)}),c=new Wt(Nt(1.9,.46,.08),new ce({map:l}));if(c.position.set(0,2.95,.56),t.add(c),i==="cocoa"){for(let[d,p,y]of[[-.85,.3,"#d62828"],[-.52,.42,"#1f7a4c"],[-.2,.26,"#d62828"]])e.push(z(fe(.085,.075,.16,10),y,[d,1.13,p])),n.push(z(ne(.075,8),"#fffaf2",[d,1.22,p],[1,.75,1]));e.push(z(Nt(.54,.36,.44),"#a65e2e",[.45,1.23,.3])),n.push(z(nn(.42,.34,4),"#fff8ee",[.45,1.54,.3],[1,1,1],[0,Math.PI/4,0])),r.push(z(Nt(.14,.18,.04),"#ffe08c",[.45,1.18,.53]));for(let d of[.95,1.18])s.push(z(fe(.08,.08,.26,10),"#ff6b6b",[d,1.18,.35])),s.push(z(ne(.075,8),"#ffd468",[d,1.32,.35]))}else e.push(z(fe(.08,.09,.28,10),"#d62828",[-.75,1.2,.32]),z(ne(.08,10),"#f6be9a",[-.75,1.38,.32]),z(fe(.09,.08,.16,10),"#1d1b2e",[-.75,1.5,.32])),e.push(z(fe(.14,.16,.1,12),"#6b4228",[.05,1.1,.35])),r.push(z(ne(.16,12),"#d8f5ff",[.05,1.26,.35])),e.push(z(Nt(.42,.18,.18),"#1f7a4c",[.85,1.14,.32])),e.push(z(fe(.07,.07,.22,10),"#d62828",[.92,1.26,.32],[1,1,1],[0,0,Math.PI/2])),s.push(z(fe(.04,.06,.14,8),"#ffd468",[1,1.35,.32]));ps(e,s,-1.78,0,.3,.56,.44,.52,"#d62828","#ffd468",.2),ps(e,s,-1.75,.44,.28,.38,.32,.38,"#1f7a4c","#ffe6a0",-.3),ps(e,s,1.76,0,.35,.5,.4,.48,"#2b6cb0","#ffd468",-.25);let h=new Bt;h.position.set(1.18,2.34,.72);let u=[],f=[];return u.push(z(fe(.018,.018,.32,6),"#3a2a1e",[0,-.16,0])),f.push(z(ne(.11,10),"#ffe394",[0,-.36,0])),u.push(z(nn(.15,.12,8),"#3a2a1e",[0,-.26,0])),hn(h,[[En,u],[qn,f]],!1),t.add(h),hn(t,[[En,e],[Ki,n],[cn,s],[qn,r]]),Xe(t,"#ffd078",4.6,0,1.9,.5,.26),{group:t,lanternPivot:h}}function M1(i=1){let t=new Bt;t.scale.setScalar(i);let e=[],n=[],s=[],r=[];e.push(z(fe(.95,1.05,.28,18),"#dce4f4",[0,.14,0])),e.push(z(fe(.28,.38,.9,10),"#5a3520",[0,.55,0]));let o=[[1.65,1.4,1.35],[1.38,1.25,2.05],[1.1,1.15,2.75],[.82,1,3.38],[.54,.85,3.92]],a=["#ff595e","#ffd166","#7fe2ff","#ff9ce6"];o.forEach(([u,f,d],p)=>{e.push(z(nn(u,f,14),p%2?"#195c3c":"#1e6b46",[0,d,0])),n.push(z(nn(u*.92,f*.35,14),"#f0f7ff",[0,d+f*.25,0]));let y=9-p;for(let m=0;m<y;m++){let x=m/y*Math.PI*2+p*.5,b=Math.cos(x)*u*.78,v=Math.sin(x)*u*.78,M=d-f*.24;s.push(z(ne(.095,8),a[(m+p)%a.length],[b,M,v])),m%2===0&&r.push(z(ne(.055,6),"#ffe69c",[b*1.06,M+.12,v*1.06]))}});let l=[];for(let u=0;u<=48;u++){let f=u/48,d=Fe.lerp(1.58,.22,f),p=f*Math.PI*8;l.push(oe(Math.cos(p)*d,.88+f*3.35,Math.sin(p)*d))}s.push(z(new xi(new Yn(l),54,.032,6,!1),"#ffd468"));let c=new Wt(z(new ci(.32,0),"#ffe99e",[0,0,0],[1,1.3,.45]),qn);c.position.set(0,4.52,0),t.add(c);let h=[[-1.25,0,.65,.48,.38,.46,"#d62828","#ffd468",.3],[1.18,0,.72,.44,.34,.44,"#2b6cb0","#fff2c6",-.4],[.2,0,1.25,.52,.36,.42,"#1f7a4c","#ffd468",.15],[-.52,0,1.24,.38,.3,.38,"#9c36b5","#ffe08c",-.25],[1.12,0,-.68,.46,.42,.46,"#e85d04","#fff4d6",.5]];for(let u of h)ps(e,s,...u);return hn(t,[[En,e],[Ki,n],[cn,s],[qn,r]]),Xe(t,"#ffe08a",4.6,0,4.5,0,.45),{group:t,star:c}}function v1(){let i=new Bt,t=[],e=[],n=[];t.push(z(Nt(4.8,.5,3.6),"#4f597a",[0,.25,0]));for(let h of[-1.25,1.25])for(let u of[-1,1])e.push(z(fe(.14,.18,7.6,10),"#f2cb79",[u*1.45,3.6,h],[1,1,1],[0,0,-u*.38]));hn(i,[[En,t],[cn,e]]);let s=new Bt;s.position.set(0,6.9,0);let r=[],o=[],a=5;for(let h of[-.65,.65])r.push(z(ri(a,.11,48),"#f2cb79",[0,0,h])),r.push(z(ri(a*.65,.06,36),"#d62828",[0,0,h]));r.push(z(fe(.36,.36,1.8,16),"#f2cb79",[0,0,0],[1,1,1],[Math.PI/2,0,0]));let l=[],c=["#d62828","#1f7a4c","#2b6cb0","#9c36b5"];for(let h=0;h<10;h++){let u=h/10*Math.PI*2,f=Math.cos(u)*a,d=Math.sin(u)*a;for(let b of[-.65,.65])r.push(z(fe(.04,.04,a,6),"#f2cb79",[f*.5,d*.5,b],[1,1,1],[0,0,u-Math.PI/2])),o.push(z(ne(.11,8),h%2?"#ffe394":"#7fe2ff",[f,d,b*1.12]));let p=new Bt;p.position.set(f,d,0);let y=[],m=[],x=[];m.push(z(fe(.03,.03,.4,6),"#f2cb79",[0,-.2,0])),y.push(z(Nt(.86,.62,.86),c[h%c.length],[0,-.68,0])),m.push(z(nn(.68,.38,4),"#f2cb79",[0,-.24,0],[1,1,1],[0,Math.PI/4,0])),x.push(z(Nt(.7,.24,.88),"#ffe394",[0,-.64,0])),hn(p,[[En,y],[cn,m],[qn,x]],!1),s.add(p),l.push(p)}return hn(s,[[cn,r],[qn,o]],!1),i.add(s),{group:i,wheel:s,gondolas:l}}function S1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(z(fe(2.45,2.6,.34,32),"#5a3520",[0,.17,0])),n.push(z(ri(2.48,.06,32),"#f2cb79",[0,.34,0],[1,1,1],[Math.PI/2,0,0])),hn(i,[[En,t],[cn,n]]);let r=new Bt,o=[],a=[],l=[],c=[];l.push(z(fe(.32,.38,2.9,16),"#f2cb79",[0,1.78,0]));for(let u=0;u<12;u++){let f=u/12*Math.PI*2;o.push(z(nn(.75,1.35,6),u%2?"#c92a2a":"#fff5e4",[Math.cos(f)*1.35,3.45,Math.sin(f)*1.35],[1,1,1],[0,-f,0]))}o.push(z(nn(2.55,1.35,24),"#c92a2a",[0,3.65,0])),a.push(z(nn(2.58,.45,24),"#f4f9ff",[0,4.1,0])),l.push(z(ri(2.55,.08,32),"#f2cb79",[0,3,0],[1,1,1],[Math.PI/2,0,0])),c.push(z(new ci(.32,0),"#ffe99e",[0,4.55,0],[1,1.3,.5]));for(let u=0;u<12;u++){let f=u/12*Math.PI*2;c.push(z(ne(.08,8),u%2?"#ffe394":"#8ae6ff",[Math.cos(f)*2.58,2.98,Math.sin(f)*2.58]))}hn(r,[[En,o],[Ki,a],[cn,l],[qn,c]],!1);let h=[];for(let u=0;u<6;u++){let f=u/6*Math.PI*2,d=Math.cos(f)*1.75,p=Math.sin(f)*1.75,y=new Wt(z(fe(.035,.035,2.65,8),"#f2cb79",[d,1.65,p]),cn);r.add(y);let m=new Bt;m.position.set(d,1.25,p),m.rotation.y=-f+Math.PI/2;let x=[],b=[];b.push(z(ne(.24,12),u%2?"#fff6e8":"#f2cb79",[0,0,0],[.75,.75,1.45])),b.push(z(ne(.14,10),u%2?"#fff6e8":"#f2cb79",[0,.24,.26],[.75,.85,1.15])),x.push(z(Nt(.28,.12,.22),"#d62828",[0,.16,0])),hn(m,[[En,x],[cn,b]],!1),r.add(m),h.push({mesh:m,phase:u*1.05})}return i.add(r),{group:i,rotor:r,steeds:h}}function b1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(z(fe(1.05,1.35,3.6,16),"#f5e3c6",[0,1.8,0]),z(nn(1.38,1.6,16),"#b81d24",[0,4.4,0])),e.push(z(nn(1.42,.65,16),"#f4f9ff",[0,4.88,0])),n.push(z(ri(1.08,.06,20),"#f2cb79",[0,3.6,0],[1,1,1],[Math.PI/2,0,0])),s.push(z(ne(.26,12),"#ffe394",[0,2.2,1.12])),hn(i,[[En,t],[Ki,e],[cn,n],[qn,s]]);let r=new Bt;r.position.set(0,3.35,1.18);let o=[],a=[];a.push(z(ne(.18,12),"#f2cb79",[0,0,.08]));for(let l=0;l<4;l++){let c=l/4*Math.PI*2,h=new Bt;h.rotation.z=c,o.push(z(Nt(.12,2,.06),"#5a3520",[Math.cos(c)*1,Math.sin(c)*1,0],[1,1,1],[0,0,c+Math.PI/2]),z(Nt(.46,1.45,.04),l%2?"#d62828":"#fff5e4",[Math.cos(c)*1.25-Math.sin(c)*.22,Math.sin(c)*1.25+Math.cos(c)*.22,.03],[1,1,1],[.22,0,c+Math.PI/2]))}return hn(r,[[En,o],[cn,a]],!1),i.add(r),{group:i,blades:r}}function E1(i="#d62828"){let t=new Bt,e=[],n=[],s=[],r=[];n.push(z(ne(.62,16),"#f4f9ff",[0,.52,0],[1.05,.92,1.05]),z(ne(.45,16),"#f4f9ff",[0,1.24,0],[1.02,.95,1.02]),z(ne(.32,16),"#f4f9ff",[0,1.84,0])),e.push(z(nn(.055,.26,10),"#f77f00",[0,1.84,.38],[1,1,1],[Math.PI/2,0,0]));for(let o of[-.1,.1])e.push(z(ne(.036,8),"#1c1926",[o,1.92,.29]));for(let o=-2;o<=2;o++)e.push(z(ne(.022,6),"#1c1926",[o*.055,1.73+Math.abs(o)*.015,.3]));for(let o of[1.05,1.24,1.42])e.push(z(ne(.042,8),"#1c1926",[0,o,.44]));return e.push(z(ri(.3,.075,16),i,[0,1.56,0],[1,1,1],[Math.PI/2,0,0]),z(Nt(.13,.42,.06),i,[.18,1.35,.33],[1,1,1],[-.18,0,-.22]),z(Nt(.11,.34,.06),"#ffd468",[.07,1.38,.34],[1,1,1],[-.15,0,.12])),e.push(z(fe(.36,.36,.05,16),"#221e2e",[0,2.12,0],[1,1,1],[-.08,0,.06]),z(fe(.22,.24,.38,14),"#221e2e",[-.02,2.32,-.02],[1,1,1],[-.08,0,.06]),z(fe(.245,.245,.08,14),"#d62828",[-.01,2.18,0],[1,1,1],[-.08,0,.06])),s.push(z(ne(.045,8),"#e63946",[.22,2.18,.14])),e.push(z(fe(.028,.04,.65,8),"#6b4228",[-.52,1.36,.05],[1,1,1],[0,0,.95]),z(fe(.028,.04,.65,8),"#6b4228",[.52,1.36,.05],[1,1,1],[0,0,-.95])),r.push(z(ne(.09,10),"#ffe28a",[.78,1.24,.14])),e.push(z(nn(.12,.1,8),"#3a2a1e",[.78,1.33,.14])),hn(t,[[En,e],[Ki,n],[cn,s],[qn,r]]),Xe(t,"#ffd478",1.8,.78,1.24,.14,.32),t}function Ud(i){let t=new Bt,e=[],n=[],s=[];return e.push(z(fe(.16,.22,.25,10),"#5d6584",[0,.12,0]),z(fe(.09,.11,2.1,10),"#6b4228",[0,1.15,0])),n.push(z(ne(.15,10),"#f4f9ff",[0,2.22,0],[1.1,.65,1.1])),i.forEach((r,o)=>{let a=tn(384,96,(c,h,u)=>{c.fillStyle=o%2===0?"#7c4728":"#5c331b",c.fillRect(0,0,h,u),c.strokeStyle="#ffd574",c.lineWidth=5,c.strokeRect(6,6,h-12,u-12),c.fillStyle="#fff6de",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Outfit", system-ui, sans-serif',c.fillText(r,h/2,u/2)}),l=new Wt(Nt(1.35,.34,.08),new ce({map:a}));l.position.set(o%2?-.15:.15,1.86-o*.44,.08),l.rotation.z=o%2?.06:-.06,t.add(l),n.push(z(Nt(1.28,.07,.11),"#f4f9ff",[l.position.x,l.position.y+.19,.08],[1,1,1],[0,0,l.rotation.z]))}),e.push(z(ne(.09,10),"#d62828",[.06,2.34,.02],[1.2,.9,.9])),s.push(z(nn(.03,.07,6),"#ffd166",[.16,2.35,.02],[1,1,1],[0,0,-Math.PI/2])),hn(t,[[En,e],[Ki,n],[cn,s]]),t}function T1(){let i=new Bt,t=[],e=[],n=[];t.push(z(Nt(1.85,.09,.56),"#7a4a2a",[0,.48,0]),z(Nt(1.85,.44,.08),"#7a4a2a",[0,.84,-.24],[1,1,1],[-.14,0,0]));for(let s of[-.84,.84])t.push(z(Nt(.09,.48,.56),"#2c324a",[s,.24,0]),z(Nt(.09,.62,.09),"#2c324a",[s,.72,-.24]),z(ri(.14,.035,10),"#2c324a",[s,.62,.12],[.7,1,1],[0,Math.PI/2,0]));return e.push(z(ne(.28,10),"#f4f9ff",[.35,.56,.04],[2.1,.28,.7])),ps(t,n,-.45,.53,.04,.34,.26,.32,"#d62828","#ffd468",.25),hn(i,[[En,t],[Ki,e],[cn,n]]),i}function Od(i){let t=new Bt;i.add(t);let e=[],n={clockTower:null,lanterns:[],snowmen:[],treeStars:[],ferris:null,carousel:null,windmill:null},s=[{x:-15.8,z:-18.5,ry:.45,w:4.2,h:4,d:3.6,wallCol:"#f5dec4",roofCol:"#b81d24",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"BAKERY"},{x:-21.2,z:-14.2,ry:.72,w:3.8,h:3.5,d:3.4,wallCol:"#99c2eb",roofCol:"#1d4e89",trimCol:"#3f2518",awningCol:"#198754",signLabel:"SWEETS"},{x:-24.5,z:-8.6,ry:1.05,w:4,h:3.8,d:3.5,wallCol:"#f0b7aa",roofCol:"#9e1b32",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"GIFTS"},{x:15.8,z:-18.5,ry:-.45,w:4.2,h:3.9,d:3.6,wallCol:"#f5e3c6",roofCol:"#157a48",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"TOYS"},{x:21.4,z:-14.2,ry:-.72,w:3.9,h:3.6,d:3.4,wallCol:"#e89892",roofCol:"#a81c2c",trimCol:"#3f2518",awningCol:"#198754",signLabel:"CAFE"},{x:24.5,z:-8.6,ry:-1.05,w:4,h:3.8,d:3.5,wallCol:"#a8c5eb",roofCol:"#264b8a",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"CAROLS"}];for(let rt of s){let pt=Dd(rt);if(pt.group.position.set(rt.x,0,rt.z),pt.group.rotation.y=rt.ry,t.add(pt.group),pt.chimneyTop){let V=pt.chimneyTop.clone().applyAxisAngle(oe(0,1,0),rt.ry).add(oe(rt.x,0,rt.z));e.push(V)}}let r=y1();r.group.position.set(-19.5,0,-21.2),r.group.rotation.y=.52,t.add(r.group),n.clockTower=r;let o=Dd({w:5.2,h:4.8,d:4.2,wallCol:"#eed3b3",roofCol:"#a81d25",trimCol:"#4f2d1c",awningCol:"#1f7a4c",signLabel:"SANTA WORKSHOP"});o.group.position.set(20.2,0,-21),o.group.rotation.y=-.55;let a=[],l=[];for(let rt of[-1.45,1.45])a.push(z(fe(.18,.2,2.2,10),"#d62828",[rt,1.1,2.22]),z(fe(.195,.195,.36,10),"#fff7ee",[rt,.6,2.22]),z(fe(.195,.195,.36,10),"#fff7ee",[rt,1.4,2.22]));hn(o.group,[[En,a]]);let c=new Bt;c.position.set(0,5.2,2.15),l.push(z(ri(.7,.12,16),"#f2cb79",[0,0,0]));for(let rt=0;rt<8;rt++){let pt=rt/8*Math.PI*2;l.push(z(Nt(.18,.28,.12),"#f2cb79",[Math.cos(pt)*.78,Math.sin(pt)*.78,0],[1,1,1],[0,0,pt]))}l.push(z(ne(.24,10),"#ffe28a",[0,0,.05])),hn(c,[[cn,l]],!1),o.group.add(c),Xe(o.group,"#ffd27a",5.5,0,2.6,2.4,.45),n.workshopGear=c,t.add(o.group),o.chimneyTop&&e.push(o.chimneyTop.clone().applyAxisAngle(oe(0,1,0),-.55).add(oe(20.2,0,-21)));let h=Nd("cocoa");h.group.position.set(-15.2,0,13.8),h.group.rotation.y=.65,t.add(h.group),n.lanterns.push(h.lanternPivot);let u=Nd("toys");u.group.position.set(15.2,0,13.8),u.group.rotation.y=-.65,t.add(u.group),n.lanterns.push(u.lanternPivot);for(let[rt,pt,V]of[[-11.6,15.8,1.08],[11.6,15.8,1.08],[-19.4,5.2,.95],[19.4,5.2,.95]]){let Q=M1(V);Q.group.position.set(rt,0,pt),t.add(Q.group),n.treeStars.push(Q.star)}let f=v1();f.group.position.set(26.2,0,-16.5),f.group.rotation.y=-.45,t.add(f.group),n.ferris=f;let d=S1();d.group.position.set(-21.6,0,9.5),t.add(d.group),n.carousel=d;let p=b1();p.group.position.set(21.6,0,9.5),p.group.rotation.y=-.52,t.add(p.group),n.windmill=p;for(let[rt,pt,V,Q]of[[-9.6,12.2,.45,"#d62828"],[9.6,12.2,-.45,"#1f7a4c"]]){let lt=E1(Q);lt.position.set(rt,0,pt),lt.rotation.y=V,t.add(lt),n.snowmen.push({mesh:lt,baseY:0,phase:rt})}let y=Ud(["Merry Christmas \u2661","BCOPZ Town \u2192"]);y.position.set(-14.2,0,9.8),y.rotation.y=.42,t.add(y);let m=Ud(["Spread Love \u2665","\u2190 Sky Garden"]);m.position.set(14.2,0,9.8),m.rotation.y=-.42,t.add(m);let x=[[-19.8,1.2,1.35],[19.8,1.2,-1.35],[-17.2,9.8,.82],[17.2,9.8,-.82],[-8.4,-15.6,.25],[8.4,-15.6,-.25]];for(let[rt,pt,V]of x){let Q=T1();Q.position.set(rt,0,pt),Q.rotation.y=V,t.add(Q)}let b=new Yn([oe(0,0,0),oe(0,.72,0),oe(.06,.92,0),oe(.2,.94,0),oe(.28,.8,0)]),v=new Wt(new xi(b,16,.048,8,!1),new be({color:"#e63946",roughness:.3})),M=new Wt(new Je(.052,.052,.14,8),new be({color:"#fff8f0",roughness:.35})),E=[];for(let rt=0;rt<6;rt++){let pt=rt/5;E.push([-14.6+pt*5.2,11.4+pt*3.8,.4]),E.push([14.6-pt*5.2,11.4+pt*3.8,Math.PI-.4])}for(let rt of[-1,1])E.push([rt*9.8,-5.2,rt>0?Math.PI:0]),E.push([rt*10.6,-2.4,rt>0?Math.PI:0]);let g=new Ue(v.geometry,v.material,E.length),_=new Ue(M.geometry,M.material,E.length*2),S=new we;E.forEach(([rt,pt,V],Q)=>{S.position.set(rt,0,pt),S.rotation.set(0,V,0),S.scale.setScalar(1),S.updateMatrix(),g.setMatrixAt(Q,S.matrix),S.position.set(rt,.24,pt),S.updateMatrix(),_.setMatrixAt(Q*2,S.matrix),S.position.set(rt,.54,pt),S.updateMatrix(),_.setMatrixAt(Q*2+1,S.matrix)}),t.add(g,_);let C=[],A=[];for(let[rt,pt,V,Q]of[[-12.8,8.2,2.5,1],[12.8,8.2,2.5,-1],[-15.8,-1.5,1.8,1],[15.8,-1.5,1.8,-1]])ps(C,A,rt+Q*(V+.38),0,pt+.85,.44,.34,.42,"#d62828","#ffd468",.3*Q),ps(C,A,rt+Q*(V+.12),0,pt+1.35,.34,.28,.34,"#1f7a4c","#ffe6a0",-.25*Q),Hh(C,A,rt,.36,pt+V+.12,.24,0);hn(t,[[En,C],[cn,A]]);let I=ne(1,12),N=new Qe({color:"#eef6ff",roughness:.55,sheen:.75,sheenColor:new ft("#dceeff")}),D=24,R=new Ue(I,N,D);for(let rt=0;rt<D;rt++){let pt=rt/D*Math.PI*2,V=28.6+Di(-.6,.8);S.position.set(Math.cos(pt)*V,.08,2+Math.sin(pt)*V),S.rotation.set(0,pt,0),S.scale.set(Di(1.8,3.2),Di(.22,.42),Di(1,1.8)),S.updateMatrix(),R.setMatrixAt(rt,S.matrix)}R.receiveShadow=!0,t.add(R);let O=[[oe(-15.2,3.1,13.8),oe(-19.4,4.1,5.2)],[oe(-19.4,4.1,5.2),oe(-24.5,4.4,-8.6)],[oe(-24.5,4.4,-8.6),oe(-21.2,4.4,-14.2)],[oe(-21.2,4.4,-14.2),oe(-15.8,4.6,-18.5)],[oe(15.2,3.1,13.8),oe(19.4,4.1,5.2)],[oe(19.4,4.1,5.2),oe(24.5,4.4,-8.6)],[oe(24.5,4.4,-8.6),oe(21.4,4.4,-14.2)],[oe(21.4,4.4,-14.2),oe(15.8,4.6,-18.5)]],k=new rs({color:"#f2cb79",transparent:!0,opacity:.6}),H=[];for(let[rt,pt]of O){let V=[];for(let Q=0;Q<=14;Q++){let lt=Q/14,Tt=rt.clone().lerp(pt,lt);Tt.y-=Math.sin(lt*Math.PI)*1.15,V.push(Tt),Q>0&&Q<14&&Q%2===0&&H.push(Tt)}t.add(new Ts(new De().setFromPoints(V),k))}let K=["#ffe294","#ff8fab","#8ae6ff","#fff5d6"],G=new Ue(ne(.085,8),new ce({color:"#ffffff"}),H.length),j=new ft;H.forEach((rt,pt)=>{S.position.copy(rt),S.rotation.set(0,0,0),S.scale.setScalar(1),S.updateMatrix(),G.setMatrixAt(pt,S.matrix),G.setColorAt(pt,j.set(K[pt%K.length]).multiplyScalar(1.6))}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),t.add(G);let et=new Yn([oe(-32,16.5,-28),oe(-16,17.8,-36),oe(0,18.6,-30),oe(16,17.8,-36),oe(32,16.5,-28),oe(24,15.2,-18),oe(0,14.8,-22),oe(-24,15.2,-18)],!0),wt=new ce({color:"#f6d482",transparent:!0,opacity:.7}),zt=new Wt(new xi(et,120,.06,6,!0),wt);t.add(zt);let J=(rt,pt)=>{let V=new Bt,Q=[],lt=[],Tt=[];if(rt)Q.push(z(Nt(1.1,.72,2.2),pt,[0,.45,0]),z(fe(.42,.42,1.35,12),"#9e1c26",[0,.68,.45],[1,1,1],[Math.PI/2,0,0]),z(Nt(1.14,.85,.9),pt,[0,.92,-.55]),z(fe(.14,.1,.55,10),"#2c324a",[0,1.25,.82])),lt.push(z(ri(.44,.04,14),"#ffd468",[0,.68,.95]),z(nn(.48,.5,4),"#ffd468",[0,.35,1.32],[1,.7,1],[Math.PI/2,Math.PI/4,0])),Tt.push(z(ne(.18,10),"#fff2b2",[0,.72,1.18])),Tt.push(z(Nt(.86,.36,.06),"#ffe08c",[0,1,-.55])),Xe(V,"#ffe28a",3.6,0,.75,1.35,.65);else{Q.push(z(Nt(1.04,.85,1.85),pt,[0,.55,0]),z(Nt(1.14,.14,1.98),"#f4f9ff",[0,1.02,0])),lt.push(z(Nt(1.08,.1,1.9),"#ffd468",[0,.22,0]));for(let _t of[-.52,0,.52])Tt.push(z(Nt(1.08,.34,.3),"#ffe394",[0,.62,_t]))}for(let _t of[-.65,.65])for(let ie of[-.54,.54])lt.push(z(fe(.18,.18,.08,10),"#ffd468",[ie,.18,_t],[1,1,1],[0,0,Math.PI/2]));return hn(V,[[En,Q],[cn,lt],[qn,Tt]],!1),V},Et=[J(!0,"#c81d25"),J(!1,"#1f6842"),J(!1,"#c81d25"),J(!1,"#2b5b84")];Et.forEach(rt=>t.add(rt));let Dt=24,Gt=new Ue(new Je(.28,.2,.52,10),new ce({color:"#ffd884"}),Dt),At=Array.from({length:Dt},(rt,pt)=>({x:Di(-46,46),baseY:Di(8,28),z:Di(-68,-26),speed:Di(.28,.55),phase:pt*.8+Di(0,3)}));t.add(Gt);let Xt=[{pos:oe(-15.2,0,13.8),r:2.3},{pos:oe(15.2,0,13.8),r:2.3},{pos:oe(-11.6,0,15.8),r:1.7},{pos:oe(11.6,0,15.8),r:1.7},{pos:oe(-9.6,0,12.2),r:1.1},{pos:oe(9.6,0,12.2),r:1.1},{pos:oe(-14.2,0,9.8),r:.9},{pos:oe(14.2,0,9.8),r:.9}],Ne=new L,qt=new L;return{group:t,obstacles:Xt,update(rt){n.clockTower&&(n.clockTower.star.rotation.y=rt*.9,n.clockTower.bell.rotation.z=Math.sin(rt*2.1)*.16,n.clockTower.handMin.rotation.z=-rt*.25),n.treeStars.forEach((V,Q)=>{V.rotation.y=rt*.8+Q}),n.ferris&&(n.ferris.wheel.rotation.z=rt*.22,n.ferris.gondolas.forEach(V=>{V.rotation.z=-n.ferris.wheel.rotation.z})),n.carousel&&(n.carousel.rotor.rotation.y=rt*.65,n.carousel.steeds.forEach(V=>{V.mesh.position.y=1.25+Math.sin(rt*3.4+V.phase)*.28})),n.windmill&&(n.windmill.blades.rotation.z=-rt*.95),n.workshopGear&&(n.workshopGear.rotation.z=rt*.65),H.forEach((V,Q)=>{let lt=1.1+.75*Math.sin(rt*4.5-Q*.7);G.setColorAt(Q,j.set(K[Q%K.length]).multiplyScalar(lt))}),G.instanceColor&&(G.instanceColor.needsUpdate=!0),n.lanterns.forEach((V,Q)=>{V.rotation.z=Math.sin(rt*1.9+Q*1.4)*.08}),n.snowmen.forEach(V=>{let Q=Math.abs(Math.sin(rt*3.2+V.phase))*.06;V.mesh.position.y=V.baseY+Q,V.mesh.rotation.z=Math.sin(rt*2.2+V.phase)*.065});let pt=rt*.024%1;Et.forEach((V,Q)=>{let lt=(pt-Q*.019+1)%1,Tt=(lt+.005)%1;et.getPointAt(lt,Ne),et.getPointAt(Tt,qt),V.position.copy(Ne),V.lookAt(qt)}),At.forEach((V,Q)=>{let lt=7+(V.baseY+rt*V.speed)%24;S.position.set(V.x+Math.sin(rt*.5+V.phase)*1.1,lt,V.z),S.rotation.set(Math.sin(rt*.8+V.phase)*.06,rt*.3+V.phase,Math.cos(rt*.7+V.phase)*.06),S.scale.setScalar(.85+.15*Math.sin(rt*2+V.phase)),S.updateMatrix(),Gt.setMatrixAt(Q,S.matrix)}),Gt.instanceMatrix.needsUpdate=!0}}}var qe=(i,t,e)=>new L(i,t,e);function ot(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new re().compose(new L(...e),new un().setFromEuler(new Xn(...s)),new L(...n)));let o=new ft(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var Ve=(i,t,e)=>new fn(i,t,e),Qt=(i,t=18)=>new je(i,t,Math.round(t*.8)),Cn=(i,t,e,n=16)=>new Je(i,t,e,n),kh=(i,t,e=16)=>new li(i,t,e),jn=(i,t,e=22)=>new de(i,t,10,e),Tn=en?new be({vertexColors:!0,roughness:.52,metalness:.06}):new Qe({vertexColors:!0,roughness:.52,metalness:.06,sheen:.6,sheenColor:new ft("#ffffff"),bumpMap:vi,bumpScale:.012}),ms=en?new be({vertexColors:!0,roughness:.16,metalness:.85,envMapIntensity:1.75}):new Qe({vertexColors:!0,roughness:.14,metalness:.85,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.85}),Os=new ce({vertexColors:!0});function Ni(i,t){for(let[e,n]of t){if(!n.length)continue;let s=new Wt(Kn(n),e);s.castShadow=e!==Os,s.receiveShadow=e!==Os,i.add(s)}}function w1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[];n.push(ot(Qt(.28,14),"#1f2437",[0,.34,0],[1,1.25,.95]),ot(Qt(.22,12),"#f8fbff",[0,.32,.12],[.92,1.15,.75]),ot(Qt(.21,12),"#1f2437",[0,.68,0]),ot(kh(.06,.14,8),"#ff8c00",[0,.66,.23],[1,1,1],[Math.PI/2,0,0]),ot(Qt(.032,8),"#ffffff",[-.075,.72,.17]),ot(Qt(.032,8),"#ffffff",[.075,.72,.17]),ot(Qt(.018,6),"#111",[-.075,.72,.198]),ot(Qt(.018,6),"#111",[.075,.72,.198]),ot(jn(.18,.048,14),i,[0,.54,0],[1,1,1],[Math.PI/2,0,0]),ot(Ve(.08,.2,.04),i,[.1,.44,.18],[1,1,1],[0,0,-.25]),ot(Ve(.12,.04,.16),"#ff8c00",[-.11,.03,.08]),ot(Ve(.12,.04,.16),"#ff8c00",[.11,.03,.08]),ot(Qt(.032,8),"#ff8fa3",[-.13,.65,.15]),ot(Qt(.032,8),"#ff8fa3",[.13,.65,.15]),ot(jn(.21,.02,16),i,[0,.72,0],[1,1,1],[0,Math.PI/2,0]),ot(Qt(.065,10),"#fff6ee",[-.21,.7,0]),ot(Qt(.065,10),"#fff6ee",[.21,.7,0])),s.push(ot(Qt(.04,6),"#ffe38e",[0,.54,.22])),Ni(e,[[Tn,n],[Os,s]]);let r=new Wt(ot(Qt(.08,10),"#1f2437",[-.06,-.1,0],[.55,1.8,.9]),Tn);r.position.set(-.24,.46,0);let o=new Wt(ot(Qt(.08,10),"#1f2437",[.06,-.1,0],[.55,1.8,.9]),Tn);return o.position.set(.24,.46,0),e.add(r,o),{root:t,body:e,wingL:r,wingR:o}}function A1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[],r=[];n.push(ot(Qt(.32,14),"#8c5230",[0,.52,0],[.85,.85,1.35]),ot(Qt(.14,10),"#f3e5d0",[0,.52,-.44]),ot(Cn(.11,.14,.34,10),"#8c5230",[0,.74,.28],[1,1,1],[.35,0,0]),ot(Qt(.19,12),"#9c5e38",[0,.94,.38],[.95,.95,1.18]),ot(Qt(.05,8),"#221814",[-.08,.98,.51]),ot(Qt(.05,8),"#221814",[.08,.98,.51]),ot(jn(.14,.038,12),"#d62828",[0,.72,.26],[1,1,1],[Math.PI/2-.3,0,0]),ot(Qt(.18,12),"#f8efe4",[0,.62,.22],[1,1.1,.85]),ot(jn(.28,.028,16),"#d62828",[0,.54,-.02],[1,.9,1.1])),s.push(ot(Cn(.02,.028,.36,8),"#e6ba64",[-.11,1.18,.34],[1,1,1],[0,0,.35]),ot(Cn(.02,.028,.36,8),"#e6ba64",[.11,1.18,.34],[1,1,1],[0,0,-.35]),ot(Cn(.015,.02,.18,6),"#e6ba64",[-.2,1.24,.36],[1,1,1],[.3,0,.85]),ot(Cn(.015,.02,.18,6),"#e6ba64",[.2,1.24,.36],[1,1,1],[.3,0,-.85]),ot(Qt(.045,8),"#ffd468",[0,.65,.4]),ot(Qt(.036,8),"#ffd468",[-.09,.68,.36]),ot(Qt(.036,8),"#ffd468",[.09,.68,.36])),r.push(ot(Qt(.055,8),i,[0,.93,.6])),Ni(e,[[Tn,n],[ms,s],[Os,r]]);let o=[];for(let[a,l]of[[-.14,.24],[.14,.24],[-.14,-.24],[.14,-.24]]){let c=new Wt(ot(Cn(.045,.038,.38,8),"#6e3d21",[0,-.18,0]),Tn);c.position.set(a,.38,l),e.add(c),o.push(c)}return{root:t,body:e,legs:o}}function R1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[];n.push(ot(Ve(.54,.48,.54),i,[0,.38,0]),ot(Qt(.045,8),"#ffffff",[-.1,.44,.28]),ot(Qt(.045,8),"#ffffff",[.1,.44,.28]),ot(Qt(.024,6),"#111",[-.1,.44,.315]),ot(Qt(.024,6),"#111",[.1,.44,.315])),s.push(ot(Ve(.58,.48,.1),"#ffd468",[0,.38,0]),ot(Ve(.1,.48,.58),"#ffd468",[0,.38,0])),Ni(e,[[Tn,n],[ms,s]]);let r=new Bt;r.position.set(0,.62,-.26);let o=[],a=[];o.push(ot(Ve(.58,.11,.58),i,[0,0,.26])),a.push(ot(jn(.12,.035,12),"#ffd468",[-.08,.1,.26],[1,1,1],[.4,0,.35]),ot(jn(.12,.035,12),"#ffd468",[.08,.1,.26],[1,1,1],[.4,0,-.35])),Ni(r,[[Tn,o],[ms,a]]),e.add(r);let l=new Wt(ot(Qt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),Tn);l.position.set(-.13,0,0);let c=new Wt(ot(Qt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),Tn);return c.position.set(.13,0,0),t.add(l,c),{root:t,body:e,lid:r,footL:l,footR:c}}function C1(i){let t=new Bt,e=[];e.push(ot(Qt(.24,16),"#f8fbff",[0,.22,0],[.92,.88,1.15]),ot(Qt(.18,14),"#f8fbff",[0,.44,.14]),ot(Qt(.1,10),"#ffffff",[0,.22,-.24]),ot(Qt(.025,8),"#ff8fa3",[0,.44,.31]),ot(Qt(.022,6),"#1f1c2e",[-.065,.48,.26]),ot(Qt(.022,6),"#1f1c2e",[.065,.48,.26])),Ni(t,[[Tn,e]]);let n=new Wt(ot(Qt(.055,10),i,[0,.14,0],[.7,2.2,.5]),Tn);n.position.set(-.07,.58,.12);let s=new Wt(ot(Qt(.055,10),i,[0,.14,0],[.7,2.2,.5]),Tn);return s.position.set(.07,.58,.12),t.add(n,s),{root:t,earL:n,earR:s}}function P1(){let i=new Bt,t=[],e=[];t.push(ot(Cn(.06,.08,2.2,12),"#d62828",[0,1.1,0]));for(let a=0;a<5;a++)t.push(ot(Cn(.065,.065,.16,12),"#fff8f0",[0,.3+a*.42,0]));Ni(i,[[Tn,t]]);let n=new Bt;n.position.set(0,2.15,.1);let s=[],r=[],o=["#ff595e","#ffd166","#56f5c8","#4cc9f0","#ff9ce6","#ffffff"];for(let a=0;a<6;a++){let l=a/6*Math.PI*2;s.push(ot(kh(.24,.72,6),o[a],[Math.cos(l)*.42,Math.sin(l)*.42,0],[.55,1,.25],[0,0,l-Math.PI/2]))}return r.push(ot(Qt(.14,12),"#ffe394",[0,0,.06])),Ni(n,[[ms,s],[Os,r]],!1),i.add(n),{root:i,rotor:n}}function I1(i){let t=new Bt,e=[],n=[];e.push(ot(Ve(.38,.44,.28),i,[0,.62,0]),ot(Ve(.32,.3,.28),"#f6be9a",[0,.99,0]),ot(Ve(.24,.08,.08),"#ffffff",[0,.88,.15]),ot(Qt(.03,6),"#111",[-.07,1.03,.15]),ot(Qt(.03,6),"#111",[.07,1.03,.15]),ot(Cn(.19,.21,.34,12),"#1f2437",[0,1.31,0]),ot(Ve(.14,.36,.12),i,[-.27,.66,0]),ot(Ve(.14,.36,.12),i,[.27,.66,0]),ot(Ve(.07,.48,.3),"#f8fbff",[0,.66,0],[1,1,1],[0,0,.48]),ot(Cn(.12,.12,.16,14),"#d62828",[0,.5,.24]),ot(Cn(.13,.13,.03,14),"#fff8ee",[0,.58,.24])),n.push(ot(Ve(.4,.08,.3),"#ffd468",[0,.5,0]),ot(Qt(.06,10),"#ffd468",[-.27,.86,0]),ot(Qt(.06,10),"#ffd468",[.27,.86,0]),ot(Qt(.06,10),"#ffd468",[0,1.54,0]),ot(Ve(.28,.04,.04),"#ffd468",[0,.72,.16]),ot(jn(.125,.015,14),"#ffd468",[0,.56,.24],[1,1,1],[Math.PI/2,0,0])),Ni(t,[[Tn,e],[ms,n]]);let s=new Wt(ot(Ve(.12,.38,.14),"#1f2437",[0,-.19,0]),Tn);s.position.set(-.1,.4,0);let r=new Wt(ot(Ve(.12,.38,.14),"#1f2437",[0,-.19,0]),Tn);r.position.set(.1,.4,0);let o=new Wt(Kn([ot(Cn(.025,.025,.2,8),"#ffd468",[0,0,-.1],[1,1,1],[Math.PI/2,0,0]),ot(jn(.08,.02,10),"#ffd468",[0,.07,-.2]),ot(jn(.08,.02,10),"#ffd468",[0,-.07,-.2])]),ms);return o.position.set(0,.66,-.15),t.add(s,r,o),{root:t,legL:s,legR:r,key:o}}function L1(){let i=[],t=(e,n)=>{let s=new Bt,r=[],o=[],a=[];if(e)r.push(ot(Ve(.76,.46,1.38),n,[0,.32,0]),ot(Cn(.28,.28,.82,12),"#9e1c26",[0,.5,.28],[1,1,1],[Math.PI/2,0,0]),ot(Ve(.78,.55,.58),n,[0,.64,-.36]),ot(Cn(.1,.07,.36,10),"#25293d",[0,.88,.52])),o.push(ot(jn(.29,.03,14),"#ffd468",[0,.5,.65]),ot(Cn(.09,.09,.14,12),"#ffd468",[0,.82,.22]),ot(Ve(.04,.04,.85),"#ffd468",[-.42,.13,0]),ot(Ve(.04,.04,.85),"#ffd468",[.42,.13,0]),ot(kh(.32,.34,4),"#ffd468",[0,.24,.85],[1,.7,1],[Math.PI/2,Math.PI/4,0])),a.push(ot(Qt(.12,10),"#fff2b2",[0,.52,.78])),a.push(ot(Ve(.62,.24,.04),"#ffe08c",[0,.7,-.36])),Xe(s,"#ffe28a",2.4,0,.55,.95,.55);else{r.push(ot(Ve(.72,.54,1.15),n,[0,.38,0]),ot(Ve(.78,.09,1.22),"#f4f9ff",[0,.68,0])),o.push(ot(Ve(.74,.07,1.18),"#ffd468",[0,.16,0]));for(let l of[-.32,.32])a.push(ot(Ve(.75,.22,.22),"#ffe394",[0,.42,l]))}for(let l of[-.4,.4])for(let c of[-.38,.38])o.push(ot(Cn(.12,.12,.06,10),"#ffd468",[c,.12,l],[1,1,1],[0,0,Math.PI/2]));return Ni(s,[[Tn,r],[ms,o],[Os,a]]),s};return i.push(t(!0,"#d62828"),t(!1,"#1f7a4c"),t(!1,"#2b6cb0")),i}function D1(i){let t=new Bt,e=[],n=[],s=[];n.push(ot(Qt(.42,24),i,[0,.42,0]),ot(jn(.425,.035,24),"#ffd468",[0,.42,0],[1,1,1],[Math.PI/2,0,0]),ot(jn(.422,.02,24),"#fff4d6",[0,.56,0],[.94,.94,1],[Math.PI/2,0,0]),ot(jn(.422,.02,24),"#fff4d6",[0,.28,0],[.94,.94,1],[Math.PI/2,0,0]),ot(Cn(.09,.11,.12,16),"#ffd468",[0,.86,0]),ot(jn(.06,.02,16),"#ffd468",[0,.96,0]));for(let r=0;r<6;r++){let o=r/6*Math.PI*2;s.push(ot(Qt(.055,10),"#fff2b2",[Math.cos(o)*.43,.42,Math.sin(o)*.43]))}return Ni(t,[[Tn,e],[ms,n],[Os,s]]),t}function Bd(i){let t=new Bt;i.add(t);let e=[],n=new Map,s=(v,M,E,g)=>{let _=new Wt(new je(E,8,6),new ce({visible:!1}));return _.userData={id:v,label:M,land:!0},i.add(_),e.push(_),n.set(v,g),_},r=new Yn([qe(0,0,2.2),qe(6.8,0,3.6),qe(8.6,0,6.2),qe(4.2,0,7.8),qe(0,0,5.2),qe(-4.2,0,7.8),qe(-8.6,0,6.2),qe(-6.8,0,3.6)],!0),o=new Ue(Qt(.055,6),new ce({color:"#ffd884",transparent:!0,opacity:.45}),48),a=new we;for(let v=0;v<48;v++)r.getPointAt(v/48,a.position),a.position.y=.03,a.updateMatrix(),o.setMatrixAt(v,a.matrix);t.add(o);let l=L1();l.forEach(v=>t.add(v));let c={t:0,boost:0,proxy:null};c.proxy=s("land-train","\u{1F682} Toot Santa's Plaza Train!",1.15,{color:"#ffd166",trigger(v){c.boost=3.5,v.burst(l[0].position.clone().add(qe(0,.9,0)),"#ffd166",32,3.5,.24,1),v.burst(l[0].position.clone().add(qe(0,1.1,0)),"#ffffff",18,2.2,.28,1.1,.4)}});let h=[{cx:-6.2,cz:7.4,rx:3.2,rz:2,speed:.42,phase:.2,scarf:"#ff595e"},{cx:6.4,cz:7.2,rx:3,rz:2.2,speed:-.38,phase:1.7,scarf:"#4cc9f0"},{cx:-8.2,cz:2,rx:2.4,rz:2.8,speed:.36,phase:3.1,scarf:"#ffd166"},{cx:8.2,cz:2.2,rx:2.4,rz:2.6,speed:-.4,phase:4.5,scarf:"#80ed99"}].map((v,M)=>{let E=w1(v.scarf);t.add(E.root);let g={...v,...E,flip:0,slide:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-penguin-${M}`,"\u{1F427} Tickle Belly-Sliding Penguin!",.72,{color:"#8ce6ff",trigger(_){g.flip=1.1,g.slide=2,_.burst(g.pos.clone().add(qe(0,.6,0)),"#9beeff",26,3.2,.22,.9)}}),g}),u=[{cx:-10.8,cz:10.6,rx:2.1,rz:1.5,speed:.55,phase:.5,nose:"#ff4d6d"},{cx:10.8,cz:10.6,rx:2.1,rz:1.5,speed:-.52,phase:2.4,nose:"#ffe082"}].map((v,M)=>{let E=A1(v.nose);t.add(E.root);let g={...v,...E,leap:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-reindeer-${M}`,"\u{1F98C} Pet Prancing Reindeer!",.85,{color:"#ffd166",trigger(_){g.leap=1.4,_.burst(g.pos.clone().add(qe(0,.9,0)),"#ffd478",28,3.4,.24,.95)}}),g}),f=[{cx:-3.8,cz:9.2,rx:2.4,rz:1.4,speed:.68,phase:1.1,col:"#e63946"},{cx:3.8,cz:9.4,rx:2.4,rz:1.4,speed:-.64,phase:3.8,col:"#2a9d8f"}].map((v,M)=>{let E=R1(v.col);t.add(E.root);let g={...v,...E,panic:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-gift-${M}`,"\u{1F381} Catch the Runaway Gift!",.72,{color:"#ffd478",trigger(_){g.panic=1.8,_.burst(g.pos.clone().add(qe(0,.6,0)),"#ffd166",30,3.8,.22,.9),_.burst(g.pos.clone().add(qe(0,.6,0)),"#ff758f",16,3,.2,.8)}}),g}),d=[{cx:-14,cz:3.6,rx:1.4,rz:2.4,speed:.45,phase:0,col:"#c92a2a"},{cx:14,cz:3.6,rx:1.4,rz:2.4,speed:-.45,phase:2,col:"#1f6842"}].map((v,M)=>{let E=I1(v.col);t.add(E.root);let g={...v,...E,turbo:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-nutcracker-${M}`,"\u{1F482} Wind Up Toy Nutcracker!",.82,{color:"#ff9ce6",trigger(_){g.turbo=2.4,_.burst(g.pos.clone().add(qe(0,1.1,0)),"#ffd478",24,3,.22,.85)}}),g}),p=[{cx:-17.2,cz:7.4,rx:1.3,rz:1.5,speed:.48,phase:.8,col:"#d62828"},{cx:17.2,cz:7.4,rx:1.3,rz:1.5,speed:-.48,phase:2.6,col:"#3a86ff"}].map((v,M)=>{let E=D1(v.col);t.add(E);let g={...v,mesh:E,boing:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-bauble-${M}`,"\u{1F52E} Bounce Giant Bauble!",.72,{color:"#8ce6ff",trigger(_){g.boing=1.6,_.burst(g.pos.clone().add(qe(0,.7,0)),"#7fe2ff",24,3.2,.24,.9)}}),g}),y=[{cx:-7.8,cz:13.8,rx:1.6,rz:1.1,speed:.72,phase:.4,ear:"#f8fbff"},{cx:7.8,cz:13.8,rx:1.6,rz:1.1,speed:-.68,phase:2.2,ear:"#ffe0eb"}].map((v,M)=>{let E=C1(v.ear);t.add(E.root);let g={...v,...E,hopBoost:0,pos:qe(v.cx,0,v.cz)};return g.proxy=s(`land-bunny-${M}`,"\u{1F430} Boop Hopping Snow-Bunny!",.65,{color:"#ffffff",trigger(_){g.hopBoost=1.6,_.burst(g.pos.clone().add(qe(0,.5,0)),"#ffd4f0",20,3,.2,.85)}}),g}),m=[{x:-13.6,z:16.5,ry:.35},{x:13.6,z:16.5,ry:-.35}].map((v,M)=>{let E=P1();E.root.position.set(v.x,0,v.z),E.root.rotation.y=v.ry,t.add(E.root);let g={...v,...E,spinBoost:0};return g.proxy=s(`land-pinwheel-${M}`,"\u{1F3A1} Spin Holiday Pinwheel!",.9,{color:"#ffd478",trigger(_){g.spinBoost=2.8,_.burst(qe(v.x,2.2,v.z),"#ffd478",24,3.2,.22,.9)}}),g.proxy.position.set(v.x,2.1,v.z),g}),x=new L,b=new L;return{group:t,proxies:e,obstacles:[{pos:c.proxy.position,r:1.3}],interact(v,M){let E=n.get(v);E&&E.trigger(M)},update(v,M){c.boost>0&&(c.boost=Math.max(0,c.boost-M));let E=c.boost>0?.14:.048;c.t=(c.t+M*E)%1,l.forEach((g,_)=>{let S=(c.t-_*.032+1)%1,C=(S+.006)%1;r.getPointAt(S,x),r.getPointAt(C,b),g.position.copy(x),g.position.y=Math.abs(Math.sin(v*(c.boost>0?18:9)+_))*.04,g.lookAt(b.x,g.position.y,b.z)}),c.proxy.position.copy(l[0].position).add(qe(0,.5,0)),h.forEach((g,_)=>{g.flip>0&&(g.flip=Math.max(0,g.flip-M)),g.slide>0?g.slide=Math.max(0,g.slide-M):Math.random()<M*.12&&(g.slide=2.2);let S=g.slide>0?1.8:1;g.phase+=M*g.speed*S;let C=g.cx+Math.cos(g.phase)*g.rx,A=g.cz+Math.sin(g.phase)*g.rz,I=g.cx+Math.cos(g.phase+g.speed*.04)*g.rx,N=g.cz+Math.sin(g.phase+g.speed*.04)*g.rz;g.pos.set(C,0,A);let D=g.flip>0?Math.sin((1-g.flip/1.1)*Math.PI)*1.35:0;g.root.position.set(C,D,A),g.root.rotation.y=Math.atan2(I-C,N-A),g.root.rotation.x=g.flip>0?(1-g.flip/1.1)*Math.PI*2:0,g.slide>0&&g.flip<=0?(g.body.rotation.x=Math.PI*.42,g.body.position.y=.24,g.wingL.rotation.z=-.7+Math.sin(v*14+_)*.35,g.wingR.rotation.z=.7-Math.sin(v*14+_)*.35):(g.body.rotation.x=0,g.body.rotation.z=Math.sin(v*9+_)*.18,g.body.position.y=Math.abs(Math.sin(v*9+_))*.05,g.wingL.rotation.z=Math.sin(v*12+_)*.35,g.wingR.rotation.z=-Math.sin(v*12+_)*.35),g.proxy.position.set(C,.5+D,A)}),u.forEach((g,_)=>{g.leap>0&&(g.leap=Math.max(0,g.leap-M));let S=g.leap>0?1.8:1;g.phase+=M*g.speed*S;let C=g.cx+Math.cos(g.phase)*g.rx,A=g.cz+Math.sin(g.phase)*g.rz,I=g.cx+Math.cos(g.phase+g.speed*.04)*g.rx,N=g.cz+Math.sin(g.phase+g.speed*.04)*g.rz;g.pos.set(C,0,A);let D=Math.abs(Math.sin(v*7+_))*.16+(g.leap>0?Math.sin((1-g.leap/1.4)*Math.PI)*1.4:0);g.root.position.set(C,D,A),g.root.rotation.y=Math.atan2(I-C,N-A),g.body.rotation.x=Math.sin(v*7+_)*.12;let R=Math.sin(v*10+_)*.65;g.legs[0].rotation.x=R,g.legs[1].rotation.x=-R,g.legs[2].rotation.x=-R,g.legs[3].rotation.x=R,g.proxy.position.set(C,.7+D,A)}),f.forEach((g,_)=>{g.panic>0&&(g.panic=Math.max(0,g.panic-M));let S=g.panic>0?2.4:1;g.phase+=M*g.speed*S;let C=g.cx+Math.cos(g.phase)*g.rx,A=g.cz+Math.sin(g.phase)*g.rz,I=g.cx+Math.cos(g.phase+g.speed*.04)*g.rx,N=g.cz+Math.sin(g.phase+g.speed*.04)*g.rz;g.pos.set(C,0,A);let D=Math.abs(Math.sin(v*(g.panic>0?15:8)+_))*(g.panic>0?.55:.14);g.root.position.set(C,D,A),g.root.rotation.y=Math.atan2(I-C,N-A),g.body.rotation.z=Math.sin(v*11+_)*.14,g.lid.rotation.x=-Math.max(0,Math.sin(v*(g.panic>0?16:6)+_))*(g.panic>0?.55:.25);let R=Math.sin(v*(g.panic>0?18:11)+_)*.8;g.footL.rotation.x=R,g.footR.rotation.x=-R,g.proxy.position.set(C,.45+D,A)}),d.forEach((g,_)=>{g.turbo>0&&(g.turbo=Math.max(0,g.turbo-M));let S=g.turbo>0?2.5:1;g.phase+=M*g.speed*S;let C=g.cx+Math.cos(g.phase)*g.rx,A=g.cz+Math.sin(g.phase)*g.rz,I=g.cx+Math.cos(g.phase+g.speed*.04)*g.rx,N=g.cz+Math.sin(g.phase+g.speed*.04)*g.rz;g.pos.set(C,0,A);let D=Math.sin(v*(g.turbo>0?14:6)+_);g.root.position.set(C,Math.abs(D)*.08,A),g.root.rotation.y=Math.atan2(I-C,N-A),g.legL.rotation.x=D*.6,g.legR.rotation.x=-D*.6,g.key.rotation.z+=M*(g.turbo>0?14:4),g.proxy.position.set(C,.8,A)}),p.forEach((g,_)=>{g.boing>0&&(g.boing=Math.max(0,g.boing-M)),g.phase+=M*g.speed;let S=g.cx+Math.cos(g.phase)*g.rx,C=g.cz+Math.sin(g.phase)*g.rz;g.pos.set(S,0,C);let A=Math.abs(Math.sin(v*4.5+_))*.35+(g.boing>0?Math.sin((1-g.boing/1.6)*Math.PI)*1.7:0);g.mesh.position.set(S,A,C),g.mesh.rotation.y=v*1.4+_,g.mesh.rotation.x=Math.sin(v*2+_)*.25,g.proxy.position.set(S,.45+A,C)}),y.forEach((g,_)=>{g.hopBoost>0&&(g.hopBoost=Math.max(0,g.hopBoost-M)),g.phase+=M*g.speed*(g.hopBoost>0?1.8:1);let S=g.cx+Math.cos(g.phase)*g.rx,C=g.cz+Math.sin(g.phase)*g.rz,A=g.cx+Math.cos(g.phase+g.speed*.04)*g.rx,I=g.cz+Math.sin(g.phase+g.speed*.04)*g.rz;g.pos.set(S,0,C);let N=Math.abs(Math.sin(v*6.5+_))*.28+(g.hopBoost>0?Math.sin((1-g.hopBoost/1.6)*Math.PI)*1.4:0);g.root.position.set(S,N,C),g.root.rotation.y=Math.atan2(A-S,I-C),g.earL.rotation.x=Math.sin(v*12+_)*.22,g.earR.rotation.x=-Math.sin(v*12+_)*.22,g.proxy.position.set(S,.4+N,C)}),m.forEach((g,_)=>{g.spinBoost>0&&(g.spinBoost=Math.max(0,g.spinBoost-M)),g.rotor.rotation.z+=M*(g.spinBoost>0?14:2.8)*(_%2?-1:1)})}}}var N1={classic:{top:"#020614",mid:"#112259",low:"#453d8c",horizon:"#e89862",fog:"#1f2a54",hemi:"#d8e6ff",groundHemi:"#191e42",sun:"#ffe8c6",a:"#38d9ff",b:"#ffd166",bloom:.3,aurora:.38},candlelight:{top:"#0a0314",mid:"#2e103b",low:"#8c323b",horizon:"#f29d44",fog:"#3b1c2e",hemi:"#ffe0be",groundHemi:"#241022",sun:"#ffd89e",a:"#ffaa33",b:"#ff5c8a",bloom:.32,aurora:.3},frost:{top:"#020817",mid:"#07254d",low:"#0e4f7d",horizon:"#2ba4d8",fog:"#103052",hemi:"#cceeff",groundHemi:"#132240",sun:"#fff4e0",a:"#00f5b8",b:"#38d9ff",bloom:.3,aurora:1},crimson:{top:"#10020d",mid:"#3b0a24",low:"#8c2444",horizon:"#eb6f75",fog:"#3b1224",hemi:"#ffd2de",groundHemi:"#260c1a",sun:"#ffe0d4",a:"#ff4d79",b:"#ffd166",bloom:.32,aurora:.35}},It=(i,t)=>i+Math.random()*(t-i),Lt=(i,t,e)=>new L(i,t,e),Gh=class{constructor(t,e,n){this.max=e,this.next=0,this.items=Array.from({length:e},()=>({life:0}));let s=new De;s.setAttribute("position",new Re(new Float32Array(e*3),3)),s.setAttribute("color",new Re(new Float32Array(e*4),4)),s.setAttribute("size",new Re(new Float32Array(e),1)),this.material=new an({transparent:!0,depthWrite:!1,blending:n,uniforms:{map:{value:Fs},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 color; uniform float scale; varying vec4 c; void main(){ c=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor=c*texture2D(map,gl_PointCoord); }"}),this.points=new os(s,this.material),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,n,s,r,o=0,a=0){Object.assign(this.items[this.next=(this.next+1)%this.max],{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,c:new ft(n),size:s,life:r,max:r,gravity:o,grow:a})}burst(t,e,n,s,r,o,a=2){for(let l=0;l<n;l++){let c=Lt(It(-1,1),It(-1,1),It(-1,1)).normalize().multiplyScalar(It(.3,1)*s);this.emit(t,c,e,r*It(.5,1.3),o*It(.6,1.2),a)}}update(t){let{position:e,color:n,size:s}=this.points.geometry.attributes;this.items.forEach((r,o)=>{if(r.life<=0)return s.setX(o,0);r.life-=t,r.vy-=r.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,e.setXYZ(o,r.x,r.y,r.z),n.setXYZW(o,r.c.r,r.c.g,r.c.b,Math.max(0,Math.min(1,r.life/r.max*1.6))),s.setX(o,r.size+r.grow*(r.max-r.life))}),e.needsUpdate=n.needsUpdate=s.needsUpdate=!0}},Vh=class{constructor(t,e={}){this.canvas=t,this.onSelectSanta=e.onSelectSanta||(()=>{}),this.onHoverSanta=e.onHoverSanta||(()=>{}),this.onPropInteract=e.onPropInteract||(()=>{}),this.onProximityChange=e.onProximityChange||(()=>{}),this.santas=[],this.ambientSantas=Array.from({length:12},(n,s)=>({santaIndex:s+1,x:Math.cos(s/12*Math.PI*2)*(10+s%3*4.5),z:-2+Math.sin(s/12*Math.PI*2)*10,heading:s/12*Math.PI*2,yaw:0,speed:It(.95,1.45),walkPhase:It(0,6.28),pauseTimer:0,waveTimer:0,jumpTimer:0,vanishTimer:0,y:0,climbing:!1,vanishing:!1,visible:1,moving:!0,size:.96+s%3*.06})),this.keys={},this.touchMove={x:0,z:0},this.nearestTarget=null,this._lastProxKey="",this.revealedIds=new Set,this.participantMap=new Map,this.hideRevealed=!0,this.showNameTags=!0,this.highlightedSantaId=null,this.themeId="frost",this.hovered=null,this.timers={tree:0,church:0,snowman:0,sleigh:0},this.time=0,this.tags=[],this.layer=document.createElement("div"),this.layer.className="tag-layer",t.parentElement.insertBefore(this.layer,t.nextSibling),this.bounds={hw:13,z0:-2.5,z1:11};try{this.renderer=new Kl({canvas:t,antialias:!0,powerPreference:"high-performance"})}catch{this.renderer=null,this.layer.innerHTML='<p class="no-webgl">3D graphics are not available in this browser. You can still use \u201CRandom Pick\u201D and the roster.</p>';return}this.mobile=en,this.quality=this.mobile?1:2,this.renderer.toneMapping=Ao,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.mobile?Rs:sl,this._buildScene(),this._buildCamera(),this._bindEvents(),this.setTheme("frost"),this._applyQuality(!1)}_buildScene(){let t=this.scene=new ur;t.fog=null,this.uni={time:{value:0},top:{value:new ft},mid:{value:new ft},low:{value:new ft},horizon:{value:new ft},a:{value:new ft},b:{value:new ft},strength:{value:.25},scale:{value:1}};let e=this.uni;this.sky=new Wt(new je(190,36,24),new an({side:bn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 top,mid,low,horizon; uniform float time; varying vec3 p;
        void main(){
          vec3 d = normalize(p);
          float h = d.y;
          vec3 c = mix(horizon, low, smoothstep(-0.02, 0.12, h));
          c = mix(c, mid, smoothstep(0.10, 0.30, h));
          c = mix(c, top, smoothstep(0.26, 0.62, h));
          c = mix(c, mix(horizon * 0.48, top * 0.9, smoothstep(0.02, -0.32, h)), smoothstep(0.02, -0.14, h));
          // Right-horizon crisp twilight glow behind Sky Garden
          float sunGlow = pow(max(0.0, dot(normalize(vec3(d.x, max(0.0, d.y), d.z)), normalize(vec3(0.55, 0.06, -0.82)))), 4.5);
          c = mix(c, horizon * 1.12, sunGlow * 0.42);
          gl_FragColor = vec4(c, 1.);
        }`})),t.add(this.sky);for(let u=0;u<4;u++){let f=new Wt(new dn(250,38,120,1),new an({transparent:!0,depthWrite:!1,fog:!1,side:An,blending:pn,uniforms:{time:e.time,a:e.a,b:e.b,strength:e.strength,seed:{value:u*2.1}},vertexShader:"uniform float time,seed; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(p.x*.04+time*.28+seed)*8.; p.z+=cos(p.x*.065+time*.22+seed)*11.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float time,seed,strength; uniform vec3 a,b; varying vec2 v; void main(){ float ray=.5+.5*sin(v.x*105.+sin(v.x*25.+time*.45+seed)*4.5); float f=smoothstep(0.,.18,v.y)*pow(max(0.,1.-v.y),1.45)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x); gl_FragColor=vec4(mix(a,b,v.y+.35*sin(v.x*5.+seed)),f*ray*strength*.62); }"}));f.position.set((u-1.5)*20,22+u*5.2,-124-u*6),t.add(f)}let n=(u,f,d)=>{let p=new Float32Array(u*3),y=new Float32Array(u);for(let b=0;b<u;b++)f().toArray(p,b*3),y[b]=Math.random();let m=new De;m.setAttribute("position",new Re(p,3)),m.setAttribute("seed",new Re(y,1));let x=new os(m,d);return x.frustumCulled=!1,t.add(x),x};n(this.mobile?900:1600,()=>{let u=It(0,6.283),f=Math.pow(Math.random(),1.15)*.9+.08,d=Math.sqrt(1-f*f);return Lt(Math.cos(u)*d,f,Math.sin(u)*d).multiplyScalar(170)},new an({transparent:!0,depthWrite:!1,fog:!1,blending:pn,uniforms:e,vertexShader:"attribute float seed; uniform float time,scale; varying float a; void main(){ a=.42+.58*sin(time*(1.+seed*3.)+seed*40.); gl_PointSize=(1.1+seed*seed*2.8)*scale; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.95,.97,1.,a*smoothstep(.5,.1,d)); }"})),this.snow=(this.mobile?[[140,.045,.55],[75,.075,.85]]:[[260,.045,.55],[140,.075,.85]]).map(([u,f,d])=>n(u,()=>Lt(It(-28,28),It(0,20),It(-20,14)),new an({transparent:!0,depthWrite:!1,blending:pn,uniforms:{time:e.time,scale:e.scale,size:{value:f},speed:{value:d}},vertexShader:"attribute float seed; uniform float time,scale,size,speed; varying float a; varying vec3 col; void main(){ vec3 p=position; p.y=mod(p.y-time*speed*(.6+seed*.5),20.); p.x+=sin(time*.7+seed*30.)*.55; p.z+=cos(time*.5+seed*17.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); a=.45+.45*seed; col=mix(vec3(0.85,0.96,1.0), vec3(1.0,0.9,0.65), step(0.65, seed)); gl_PointSize=min(12.,size*scale*650./max(1.,-m.z)); gl_Position=projectionMatrix*m; }",fragmentShader:"varying float a; varying vec3 col; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,a*smoothstep(.5,.12,d)); }"}))),this.sleigh=wd(),this.sleigh.group.scale.setScalar(.95),t.add(this.sleigh.group),this.hemi=new vo("#cceeff","#132240",.78),this.sun=new As("#fff2dc",1.62),this.sun.position.set(16,22,18),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:24,bottom:-20,near:1,far:80}),this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4;let s=new As("#48cfff",.85);s.position.set(-10,14,-24);let r=new As("#fff0de",.44);r.position.set(-4,9,26),t.add(this.hemi,this.sun,s,r);let o=this.floor=yd();this.mobile||(this.reflector=new zo(new ei(30.4,96),{clipBias:.003,textureWidth:1024,textureHeight:1024,color:4149888,multisample:2}),this.reflector.rotation.x=-Math.PI/2,this.reflector.position.set(0,-.02,2),t.add(this.reflector)),t.add(this.floor.group,Md()),this.moon=Rd(),this.lakes=Cd(),t.add(this.moon,this.lakes),this.details=Id(t),this.city=Od(t),this.land=Bd(t),this.citadel=vd(),this.pavilion=Sd(),this.skyGarden=bd(),this.islands=Ed(),this.nameBoard=Ad(window.BCOPZ_CONFIG?.batchName||"BCOPZ"),this.lamps=[0,1,2,3].map(()=>Td()),t.add(this.citadel.group,this.pavilion.group,this.skyGarden.group,this.islands.group,this.nameBoard.group,...this.lamps),Bh(this.pavilion.group),this.lamps.forEach(u=>Bh(u)),this.lampLights=[0,1].map(()=>{let u=new wi("#ffc468",22,16,1.6);return t.add(u),u});for(let u of[-13.5,13.5]){let f=new wi("#ffca76",20,18,1.5);f.position.set(u,3.8,12.5),t.add(f)}this.giftBoxes=md(t),this.actors=pd(t);let a=new dn(1,1).rotateX(-Math.PI/2),l=(u,f,d,p=Fs)=>{let y=new Ue(a,new ce({map:p,color:u,opacity:f,transparent:!0,depthWrite:!1}),d);return y.frustumCulled=!1,y.count=0,t.add(y),y};this.contact=l("#121630",.48,Pi),this.prints=l("#4c5c88",.14,260),this.printList=[];let c=tn(512,512,u=>{let f=u.createRadialGradient(256,256,20,256,256,240);f.addColorStop(0,"rgba(255,240,180,0.65)"),f.addColorStop(.55,"rgba(255,205,95,0.22)"),f.addColorStop(1,"rgba(255,200,80,0)"),u.fillStyle=f,u.fillRect(0,0,512,512),u.strokeStyle="#ffffff",u.shadowColor="#ffe28a",u.shadowBlur=this.mobile?0:18,u.lineWidth=10,u.beginPath(),u.arc(256,256,150,0,Math.PI*2),u.stroke(),u.lineWidth=5,u.beginPath(),u.arc(256,256,195,0,Math.PI*2),u.stroke(),u.lineWidth=4,u.setLineDash([22,16]),u.beginPath(),u.arc(256,256,224,0,Math.PI*2),u.stroke()});this.rings=l("#ffffff",1,Pi,c),this.rings.material.blending=pn,this.rings.setColorAt(0,new ft),this.proxRing=new Wt(new de(.92,.05,10,36).rotateX(Math.PI/2),new ce({color:"#7ef0ff",transparent:!0,opacity:.88})),this.proxRing.visible=!1,t.add(this.proxRing),this.fx=new Gh(t,this.mobile?800:1800,pn),this.rockets=[],this.ray=new To,this.proxies=[];let h=(u,f,d)=>{let p=new Wt(d,new ce({visible:!1}));return p.userData={id:u,label:f},t.add(p),this.proxies.push(p),p};this.hit={citadel:h("citadel","\u{1F384} Grand Christmas Tree \u2014 Tap or [E]!",new Je(4.5,5.5,14,12)),workshop:h("workshop","\u{1F385} Santa's Workshop \u2014 Tap or [E]!",new fn(6.5,6,5.5)),lakeL:h("lake","\u2744\uFE0F Frozen Crystal Lake \u2014 Tap or [E]!",new Je(12,12,1.8,16)),lakeR:h("lake","\u2744\uFE0F Frozen Crystal Lake \u2014 Tap or [E]!",new Je(12,12,1.8,16)),pavilion:h("pavilion","\u{1F3DB} Explore Santa Town Pavilion!",new fn(9,5,9)),garden:h("garden","\u{1F338} Visit Sky Garden Island!",new je(6,10,8)),islands:h("islands","\u2728 Wish Upon Magic Islands!",new fn(20,8,10)),board:h("board","\u{1F384} BCOPZ Merry Christmas!",new fn(6.5,2,1.1))},this.proxies.push(...this.land.proxies)}_layout(t){let e=t<.95,n=e?6.6:Math.min(15.5,8.2+(t-.95)*8),s=e?12.6:9.4;this.bounds={hw:n,z0:-4.2,z1:s},this.citadel.group.position.set(0,0,-10.8),this.citadel.group.scale.setScalar(e?.85:1),this.pavilion.group.position.set(e?-7.2:-n-2.6,0,e?-4:-1.5),this.pavilion.group.rotation.y=.35,this.pavilion.group.scale.setScalar(e?.72:1),this.skyGarden.group.position.set(e?6.8:n+3.4,e?4.2:4.8,e?-7.5:-4.2),this.skyGarden.group.scale.setScalar(e?.72:1),this.nameBoard.group.position.set(0,0,e?14:10.7),this.nameBoard.group.scale.setScalar(e?.72:1);let r=[[-n*.62,-3.5],[n*.62,-3.5],[-n-.5,6.2],[n+.5,6.2]];this.lamps.forEach((o,a)=>o.position.set(r[a][0],0,r[a][1])),this.lampLights.forEach((o,a)=>o.position.set(r[a+2][0],3,r[a+2][1])),this.hit.citadel.position.set(0,6.5,-10.8),this.hit.workshop.position.set(20.2,2.6,-21),this.hit.lakeL.position.set(-34.5,.5,-1.5),this.hit.lakeR.position.set(34.5,.5,1.5),this.hit.pavilion.position.copy(this.pavilion.group.position).add(Lt(2,2.2,2)),this.hit.garden.position.copy(this.skyGarden.group.position).add(Lt(0,2.5,0)),this.hit.islands.position.set(-14,14,-40),this.hit.board.position.set(0,.95,e?14:10.7),this.hit.board.scale.setScalar(e?.72:1),this.home=e?{pos:Lt(0,14,38),target:Lt(0,5,0),fov:2*Fe.radToDeg(Math.atan(8.6/(39*t)))}:{pos:Lt(0,9.2,28.4),target:Lt(0,4.3,-1.5),fov:Math.max(40,2*Fe.radToDeg(Math.atan(15/(25*t))))},this.camera.fov=Math.min(68,this.home.fov),this.camera.updateProjectionMatrix(),this.tall=e}_buildCamera(){this.camera=new Nn(42,1.6,.5,420);let t=this.controls=new tc(this.camera,this.canvas);t.enableDamping=!0,t.dampingFactor=.065,t.rotateSpeed=.52,t.zoomToCursor=!1,t.minDistance=4.5,t.maxDistance=58,t.minPolarAngle=.35,t.maxPolarAngle=1.48,t.screenSpacePanning=!0,t.addEventListener("start",()=>this.flight=null);let e=new ur;e.add(new Wt(new je(20,16,10),new ce({color:"#2c3c72",side:bn})));for(let[s,r,o,a,l,c]of[["#ffd68a",7,8,6,8,2.8],["#7fe0ff",5.5,-10,10,2,3.2],["#ffe4b8",5,-4,2,-12,2.2],["#ff9eb8",3.5,14,4,-8,2]]){let h=new Wt(new je(c),new ce({color:new ft(s).multiplyScalar(r)}));h.position.set(o,a,l),e.add(h)}let n=new Ar(this.renderer);this.scene.environment=n.fromScene(e,.04).texture,this.scene.environmentIntensity=.68,n.dispose()}_syncPixelRatio(){let t=window.devicePixelRatio||1,e=this.quality===2?2:t>=1.5?1.5:t;this.pixelRatio=Math.min(t,e),this.renderer.setPixelRatio(this.pixelRatio)}_applyQuality(t=!0){let e=this.quality;this._syncPixelRatio(),this.sun.castShadow=e>0;let n=e===2?2048:1024;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.snow[0].visible=e>0,this.reflector&&(this.reflector.visible=e>0),this._resize(t)}_resize(t=!1){let e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;if(!e||!n)return;let s=this.tall;this._syncPixelRatio(),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this._layout(e/n),this.width=e,this.height=n,this.uni.scale.value=this.pixelRatio*n/900,this.fx.material.uniforms.scale.value=this.pixelRatio*n/(2*Math.tan(Fe.degToRad(this.camera.fov/2))),(!t||s!==this.tall)&&this.resetCamera(!0)}flyToLandmark(t){if(this.camera){if(t==="plaza")return this.resetCamera();if(t==="tree"||t==="citadel")this.flight={target:Lt(0,4.6,-11.4),pos:Lt(0,8.2,5.5)};else if(t==="workshop")this.flight={target:Lt(20.2,2.5,-21),pos:Lt(13.5,5.8,-11.5)};else if(t==="lake")this.flight={target:Lt(-31.5,1,-1.5),pos:Lt(-17.5,6.5,8.5)};else if(t==="town"||t==="village")this.flight={target:Lt(-17.5,2.6,-15.5),pos:Lt(-8.5,6.8,-2.5)};else if(t==="island")this.flight={target:Lt(-4,11.5,-24),pos:Lt(-2,11.5,16)};else if(t==="garden"){let e=this.skyGarden.group.position.clone().add(Lt(-1.5,2.2,0));this.flight={target:e,pos:e.clone().add(Lt(-8.5,3.2,14.5))}}}}setMoveInput(t,e){this.touchMove.x=Fe.clamp(t||0,-1,1),this.touchMove.z=Fe.clamp(e||0,-1,1)}interactNearest(){let t=this.nearestTarget;return t?t.kind==="gift"?(t.santa.jumpTimer=.65,this.onSelectSanta(t.santa),!0):t.kind==="prop"?(this._interact(t.prop),!0):!1:!1}updateParticipant(t){t&&this.participantMap.set(t.id,t)}setParticipants(t,e){this.participantMap=new Map(t.map(u=>[u.id,u]));let n=e&&e.length===t.length?e:t.map(u=>u.id),s=Math.min(Pi,n.length),{hw:r,z0:o,z1:a}=this.bounds,l=Math.max(1,Math.ceil(Math.sqrt(s*r*2/(a-o)))),c=Math.max(1,Math.ceil(s/l)),h=Math.max(.76,Math.min(1.12,1.12-(s-65)*.0026));this.santas=n.slice(0,s).map((u,f)=>{let d=f%l,p=Math.floor(f/l),y=-r+(d+.5)/l*r*2+It(-.22,.22),m=o+(p+.5)/c*(a-o)+It(-.18,.18),x=this.santas[f]||{santaIndex:f+1,x:y,z:m,heading:It(0,6.283),yaw:It(-.45,.45),speed:0,walkPhase:It(0,6.283),pauseTimer:0,waveTimer:0,jumpTimer:0,vanishTimer:0,y:0,climbing:!1,vanishing:!1,visible:1,moving:!1};return x.participantId=u,x.size=h*(.94+f%4*.03),x.y=this._surfaceAt(x.x,x.z),x}),this.hovered&&!this.santas.includes(this.hovered)&&(this.hovered=null)}setTheme(t){let e=N1[t];if(!(!e||!this.scene)){this.themeId=t;for(let n of["top","mid","low","horizon","a","b"])this.uni[n].value.set(e[n]);this.uni.strength.value=e.aurora,this.scene.fog&&this.scene.fog.color.set(e.fog),this.hemi.color.set(e.hemi),this.hemi.groundColor.set(e.groundHemi),this.sun.color.set(e.sun),this.floor?.apronMat&&this.floor.apronMat.color.set(e.hemi).lerp(new ft(e.low),.38),this.bloomBase=e.bloom}}setRevealedIds(t){this.revealedIds=new Set(t);for(let e of this.santas)this.revealedIds.has(e.participantId)||(e.vanishing=!1,e.vanishTimer=0)}setOptions({hideRevealed:t,showNameTags:e}){typeof t=="boolean"&&(this.hideRevealed=t),typeof e=="boolean"&&(this.showNameTags=e)}_chest(t,e=.9){return Lt(t.x,(t.y||0)+e*t.size,t.z)}_surfaceAt(t,e){let n=0,s=this.tall?.85:1,r=Math.hypot(t,e+10.8)/s,o=Math.hypot(t,e+9.2)/s;if(r<9.4&&o>3.2){let h=Fe.clamp((9.4-r)/2.2,0,1);n=Math.max(n,(.16+h*.8)*s)}let a=this.pavilion.group.position,l=this.tall?.72:1,c=Math.hypot(t-a.x,e-a.z)/l;c<6.8&&c>4.6&&(n=Math.max(n,(c<6?.42:.21)*l));for(let[h,u,f]of[[-12.8,8.2,2.5],[12.8,8.2,2.5],[-15.8,-1.5,1.8],[15.8,-1.5,1.8]]){let d=Math.hypot(t-h,e-u);d<f+.15&&(n=Math.max(n,d<f*.72?.72:.6))}for(let[h,u]of[[-11.6,15.8],[11.6,15.8],[-19.4,5.2],[19.4,5.2]])Math.hypot(t-h,e-u)<1.15&&(n=Math.max(n,.28));for(let[h,u]of[[-19.8,1.2],[19.8,1.2],[-17.2,9.8],[17.2,9.8],[-8.4,-15.6],[8.4,-15.6]])Math.hypot(t-h,e-u)<.95&&(n=Math.max(n,.52));return n}_isShown(t){return t.vanishing||!(this.hideRevealed&&this.revealedIds.has(t.participantId))}startSantaVanish(t){if(!t||(t.vanishing=!0,t.vanishTimer=1.1,t.waveTimer=1.1,!this.fx))return;let e=this._chest(t);this.fx.burst(e,"#ffd166",90,5,.34,1.2),this.fx.burst(e,"#88e6ff",40,7,.24,.8,0),this.fx.burst(e,"#ffffff",35,2,.6,1,.5),this.fx.emit(e,Lt(0,0,0),"#ffd98a",4.5,.5)}restoreSanta(t){t.vanishing=!1,t.vanishTimer=0,this.fx?.burst(this._chest(t),"#ffd166",40,2.5,.28,1)}spawnSparkles(t,e,n=18,s="#ffd166"){this.fx?.burst(Lt(t,1,e),s,n,3,.25,1)}highlightSanta(t){this.highlightedSantaId=t;let e=this.santas.find(n=>n.santaIndex===t);!e||!this.camera||(e.pauseTimer=4,this.fx.burst(this._chest(e,1.4),"#ffd166",35,2.4,.26,1),this._flyTo(this._chest(e),14))}_flyTo(t,e){let n=this.camera.position.clone().sub(this.controls.target).normalize();this.flight={target:t.clone(),pos:t.clone().addScaledVector(n,e)}}resetCamera(t){this.camera&&(this.flight={target:this.home.target.clone(),pos:this.home.pos.clone()},t===!0&&(this.camera.position.copy(this.home.pos),this.controls.target.copy(this.home.target),this.flight=null,this.controls.update()))}adjustZoom(t){if(!this.camera)return;let e=this.camera.position.clone().sub(this.controls.target),n=Fe.clamp(e.length()*(1-t),8.5,48);this.flight={target:this.controls.target.clone(),pos:this.controls.target.clone().add(e.setLength(n))}}spawnShootingStar(t){this.shooting={pos:t?t.clone():Lt(It(-50,30),It(22,34),-80),vel:Lt(It(30,45),It(-12,-6),0),life:1.1}}_screen(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.width,y:(1-e.y)/2*this.height,visible:e.z<1}}_pickSanta(t,e){let n=null,s=1/0;for(let r of this.santas){if(r.vanishing||!this._isShown(r))continue;let o=this._screen(Lt(r.x,r.y||0,r.z)),a=this._screen(Lt(r.x,(r.y||0)+1.7*r.size,r.z)),l=Math.max(16,o.y-a.y),c=Math.max(20,l*.65);if(Math.abs(t-o.x)>c||e<a.y-4||e>o.y+6)continue;let h=this.camera.position.distanceToSquared(Lt(r.x,(r.y||0)+1,r.z));h<s&&(n=r,s=h)}return n}_rayFrom(t,e){return this.ray.setFromCamera(new at(t/this.width*2-1,1-e/this.height*2),this.camera),this.ray}_pickProp(t,e){return this._rayFrom(t,e).intersectObjects(this.proxies,!1)[0]?.object||null}_interact(t){let e=t.userData.id;if(e==="citadel")this.timers.tree=3.2,this.fx.burst(Lt(0,12.2,-12.4),"#ffd478",95,7,.42,1.6),this.fx.burst(Lt(0,10.6,-12.4),"#8ae6ff",75,6,.36,1.5);else if(e==="workshop")this.fx.burst(Lt(20.2,3.6,-19.5),"#ffd478",80,5.2,.34,1.4),this.fx.burst(Lt(20.2,4.4,-19.5),"#ff5c7c",50,4.2,.28,1.2);else if(e==="lake"){let n=this.controls.target.x>0?34.5:-34.5;this.fx.burst(Lt(n,.8,0),"#9ceeff",85,5.5,.32,1.4)}else if(e==="pavilion")this.timers.church=2.6,this.fx.burst(this.pavilion.group.position.clone().add(Lt(2.5,3.6,3.5)),"#ffd478",55,4,.32,1.3,.5);else if(e==="garden")this.timers.snowman=2.4,this.fx.burst(this.skyGarden.group.position.clone().add(Lt(0,4.2,0)),"#ff9ce6",65,3.6,.34,1.4);else if(e==="islands"){this.timers.sleigh=3,this.spawnShootingStar();let n=["#ffd166","#7fe0ff","#ff9ce6","#ffffff"];for(let s=0;s<6;s++)this.rockets.push({delay:s*.2,at:Lt(It(-10,10),It(7,13),It(-4,6)),color:n[s%4]})}else if(e==="board"){let n=this.nameBoard.group.position;this.fx.burst(Lt(n.x,1.35,n.z),"#ffd478",75,4.2,.32,1.3),this.fx.burst(Lt(n.x,1.1,n.z),"#ff5c7c",45,3.6,.26,1.1)}else t.userData.land&&this.land.interact(e,this.fx);this.onPropInteract(e)}_bindEvents(){let t,e=()=>{clearTimeout(t),t=setTimeout(()=>this._resize(!0),120)};window.addEventListener("resize",e),typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e),this._resizeObserver.observe(this.canvas));let n=window.devicePixelRatio||1,s=()=>{let u=matchMedia(`(resolution: ${n}dppx)`),f=()=>{u.removeEventListener("change",f),n=window.devicePixelRatio||1,this._resize(!0),s()};u.addEventListener("change",f)};s();let r=this.canvas,o=u=>{let f=r.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]},a=null,l=0,c=0;r.addEventListener("pointerdown",u=>{l++,a=l===1&&u.button===0?{x:u.clientX,y:u.clientY,moved:!1}:null}),r.addEventListener("pointermove",u=>{if(a&&Math.hypot(u.clientX-a.x,u.clientY-a.y)>7&&(a.moved=!0),u.pointerType==="touch")return;let[f,d]=o(u);if(this.pointer={x:f,y:d},u.buttons===0&&this.time-c>.05){c=this.time;let p=this._rayFrom(f,d).ray;this.fx.emit(p.at(12,new L),Lt(It(-.2,.2),It(0,.5),0),"#ffeaa7",.09,.5)}});let h=()=>{l=Math.max(0,l-1)};r.addEventListener("pointercancel",()=>{h(),a=null}),window.addEventListener("pointerup",h),r.addEventListener("pointerup",u=>{if(!a||a.moved)return;a=null;let[f,d]=o(u),p=this._pickSanta(f,d);if(p){p.waveTimer=2,p.jumpTimer=.65,this.onSelectSanta(p);return}let y=this._pickProp(f,d);if(y)return this._interact(y);let m=this._rayFrom(f,d).ray,x=m.intersectPlane(new vn(Lt(0,1,0),0),new L);x&&x.length()<32?this.fx.burst(x.setY(.2),"#8ce6ff",16,1.8,.18,.7):(this.spawnShootingStar(m.at(110,new L)),this.onPropInteract("sky"))}),r.addEventListener("pointerleave",()=>{this.pointer=null}),r.addEventListener("dblclick",u=>{let[f,d]=o(u);if(this._pickSanta(f,d))return;if(this.camera.position.distanceTo(this.controls.target)<this.home.pos.distanceTo(this.home.target)*.8)return this.resetCamera();let p=this._rayFrom(f,d).intersectObjects(this.proxies,!1)[0]?.point||this.ray.ray.intersectPlane(new vn(Lt(0,1,0),-1),new L);p&&p.length()<30&&this._flyTo(p,14)}),r.addEventListener("webglcontextlost",u=>u.preventDefault()),r.addEventListener("webglcontextrestored",()=>location.reload()),window.addEventListener("keydown",u=>{let f=document.activeElement?.tagName;f==="INPUT"||f==="TEXTAREA"||document.querySelector(".modal-backdrop:not(.hidden)")||(this.keys[u.code]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(u.code)&&(this.flight=null,u.code.startsWith("Arrow")&&u.preventDefault()),(u.code==="KeyE"||u.code==="Space")&&!u.repeat&&this.interactNearest()&&u.preventDefault())}),window.addEventListener("keyup",u=>{this.keys[u.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.touchMove={x:0,z:0}})}start(){if(!this.renderer)return;let t=this.mobile?1:2,e=performance.now(),n=0,s=e,r=0,o=0,a=(l=performance.now())=>{n=0,s=l,r=0,o=0};document.addEventListener("visibilitychange",()=>a()),window.addEventListener("focus",()=>a()),this.renderer.setAnimationLoop(l=>{let c=Math.min(.05,(l-e)/1e3);if((l-e>300||document.hidden)&&(n=0,s=l),e=l,this.update(c),this.renderer.render(this.scene,this.camera),document.hidden||document.hasFocus&&!document.hasFocus()){n=0,s=l;return}if(n++,l-s>3e3){let h=n*1e3/(l-s);n=0,s=l,h<24?(o=0,++r>=2&&this.quality>0&&(this.quality--,r=0,this._applyQuality(!0))):h>=48?(r=0,++o>=2&&this.quality<t&&(this.quality++,o=0,this._applyQuality(!0))):(r=0,o=0)}})}_walk(t){let{hw:e,z0:n,z1:s}=this.bounds,r=this.tall?.85:1,o=this.pavilion.group.position,a=this.tall?.72:1,l=[...this.lamps.map(h=>h.position),Lt(0,0,-9.2),Lt(0,0,-12.4),Lt(o.x,0,o.z),Lt(-15.2,0,13.8),Lt(15.2,0,13.8),Lt(-9.6,0,12.2),Lt(9.6,0,12.2),...this.land.obstacles.map(h=>h.pos)],c=[.85,.85,.85,.85,3.3*r,4.1*r,4.7*a,2.2,2.2,.95,.95,...this.land.obstacles.map(h=>h.r)];for(let h of this.santas)h.waveTimer=Math.max(0,h.waveTimer-t),h.jumpTimer=Math.max(0,h.jumpTimer-t),h.visible=this._isShown(h)?1:0,h.vanishing&&(h.vanishTimer-=t,Math.random()<t*24&&this.fx.emit(Lt(h.x+It(-.25,.25),(h.y||0)+.9,h.z+It(-.25,.25)),Lt(It(-.5,.5),It(1.4,2.8),It(-.5,.5)),Math.random()<.5?"#ffd478":"#8ae6ff",.22,.8),h.vanishTimer<=0&&(h.vanishTimer=0,h.vanishing=!1,h.visible=this._isShown(h)?1:0));for(let h of this.ambientSantas){h.waveTimer=Math.max(0,h.waveTimer-t),h.jumpTimer=Math.max(0,h.jumpTimer-t),h.moving=!1,h.climbing=!1;let u=Math.atan2(this.controls.target.x-h.x,this.controls.target.z-h.z),f=Math.hypot(this.controls.target.x-h.x,this.controls.target.z-h.z),d=h.yaw;if(f<5.5)h.waveTimer=Math.max(h.waveTimer,.5),d=u;else if(h.pauseTimer>0)h.pauseTimer-=t,d=Math.atan2(this.camera.position.x-h.x,this.camera.position.z-h.z);else if(Math.random()<t*.16)h.pauseTimer=It(.9,2.2),h.waveTimer=h.pauseTimer;else{Math.random()<t*.85&&(h.heading+=It(-.85,.85));let x=Math.sin(h.heading),b=Math.cos(h.heading),v=(_,S,C,A)=>{let I=h.x-_,N=h.z-S,D=Math.hypot(I,N);if(D<C&&D>.01){let R=(C-D)/C*A;x+=I/D*R,b+=N/D*R}};for(let _ of this.ambientSantas)_!==h&&v(_.x,_.z,1.5,2.6);for(let _ of this.santas)_.visible&&v(_.x,_.z,1.25,2.2);l.forEach((_,S)=>v(_.x,_.z,c[S]+.45,4)),h.x<-e-4&&(x+=1.5),h.x>e+4&&(x-=1.5),h.z<-16&&(b+=1.5),h.z>s&&(b-=1.5);let M=Math.hypot(x,b)||1;h.heading=Math.atan2(x,b),h.x=Fe.clamp(h.x+x/M*h.speed*t,-e-5,e+5),h.z=Fe.clamp(h.z+b/M*h.speed*t,-17,s+.3),h.moving=!0,d=h.heading;let E=h.walkPhase;h.walkPhase+=t*(4.2+h.speed*3);let g=Math.floor(h.walkPhase/Math.PI);if(g!==Math.floor(E/Math.PI)){let _=g%2?.14:-.14;this.printList.push({x:h.x+Math.cos(h.yaw)*_,y:(h.y||0)+.04,z:h.z-Math.sin(h.yaw)*_,yaw:h.yaw,life:1.8}),this.printList.length>260&&this.printList.shift()}}let p=this._surfaceAt(h.x,h.z),y=h.y||0,m=p-y;h.y=y+m*Math.min(1,t*8),m>.04&&h.moving?h.climbing=!0:m<-.16&&h.jumpTimer<=0&&(h.jumpTimer=.35),h.yaw+=Math.atan2(Math.sin(d-h.yaw),Math.cos(d-h.yaw))*Math.min(1,t*8)}}_updateMovement(t){let e=this.keys,n=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0)+this.touchMove.x,s=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)+this.touchMove.z;if(!n&&!s)return;let r=Math.hypot(n,s)||1;n/=r,s/=r;let o=new L;this.camera.getWorldDirection(o),o.y=0,o.lengthSq()<1e-4&&o.set(0,0,-1),o.normalize();let a=new L().crossVectors(o,Lt(0,1,0)).normalize(),l=e.ShiftLeft||e.ShiftRight?1.55:1,c=t*10.5*l,h=(o.x*s+a.x*n)*c,u=(o.z*s+a.z*n)*c,f=this.controls.target,d=Fe.clamp(f.x+h,-36,36),p=Fe.clamp(f.z+u,-24,24),y=d-f.x,m=p-f.z;f.x=d,f.z=p;let b=(Math.max(.9,this._surfaceAt(d,p)+1.15)-f.y)*Math.min(1,t*5);f.y+=b,this.camera.position.x+=y,this.camera.position.z+=m,this.camera.position.y=Math.max(1.8,this.camera.position.y+b),Math.random()<t*10&&this.fx.emit(Lt(d+It(-.4,.4),.15,p+It(-.4,.4)),Lt(0,It(.3,.8),0),"#9ceeff",.14,.7)}_updateProximity(t){let e=this.controls.target.x,n=this.controls.target.z,s=null,r=1/0;for(let a of this.santas){if(!a.visible||a.vanishing||this.revealedIds.has(a.participantId))continue;let l=Math.hypot(a.x-e,a.z-n);l<4.6&&l<r&&(r=l,s={kind:"gift",santa:a,x:a.x,y:(a.y||0)+.12,z:a.z,r:a.size*1.15,label:`\u{1F381} Gift Box #${String(a.santaIndex).padStart(2,"0")}`,hint:"Press [E] or Tap to Open"})}if(!s)for(let a of this.proxies){let l=a.userData.id==="lake"?13:8.5,c=Math.hypot(a.position.x-e,a.position.z-n);c<l&&c<r&&(r=c,s={kind:"prop",prop:a,x:a.position.x,y:.18,z:a.position.z,r:2.2,label:a.userData.label,hint:"Press [E] or Tap to Interact"})}if(this.nearestTarget=s,s){this.proxRing.visible=!0,this.proxRing.position.set(s.x,s.y,s.z);let a=s.r*(1+Math.sin(t*5)*.08);this.proxRing.scale.setScalar(a),this.proxRing.material.color.set(s.kind==="gift"?"#ffd875":"#7ef0ff")}else this.proxRing.visible=!1;let o=s?`${s.kind}:${s.label}`:"";o!==this._lastProxKey&&(this._lastProxKey=o,this.onProximityChange(s?{label:s.label,hint:s.hint}:null))}update(t){this.time+=t;let e=this.time,n=this.timers;this.uni.time.value=e;for(let p in n)n[p]=Math.max(0,n[p]-t);if(this.flight){let p=1-Math.exp(-t*5);this.camera.position.lerp(this.flight.pos,p),this.controls.target.lerp(this.flight.target,p),this.camera.position.distanceTo(this.flight.pos)<.05&&(this.flight=null)}this._updateMovement(t);let s=this.controls.target;s.set(Fe.clamp(s.x,-36,36),Fe.clamp(s.y,.5,16),Fe.clamp(s.z,-24,24)),this.controls.update();let r=this.pointer?this._pickSanta(this.pointer.x,this.pointer.y):null;r!==this.hovered&&(this.hovered=r,this.onHoverSanta(r));let o=this.pointer&&!r?this._pickProp(this.pointer.x,this.pointer.y):null;this.canvas.style.cursor=r||o?"pointer":"grab",this._walk(t),this._updateProximity(e);let a=this.dummy||=new we,l=(p,y,m,x,b,v,M,E=0)=>{a.position.set(m,x,b),a.rotation.set(0,E,0),a.scale.set(v,1,M),a.updateMatrix(),p.setMatrixAt(y,a.matrix)},c=0,h=new ft;this.santas.forEach((p,y)=>{let m=p.y||0,x=p===this.hovered,b=this.highlightedSantaId===p.santaIndex,v=this.nearestTarget?.santa===p;this.giftBoxes.pose(y,p,e,x||b,v);let M=p.visible*p.size*(p.vanishing?p.vanishTimer/1.1:1);if(l(this.contact,y,p.x,m+.045,p.z,M*1.25,M*1.05),p.visible&&!p.vanishing&&(x||b||v||this.revealedIds.has(p.participantId))){let E=p.size*(x||b||v?2.5+Math.sin(e*5)*.14:1.5);l(this.rings,c,p.x,m+.075,p.z,E,E,e*1.2),this.rings.setColorAt(c++,h.set(b||v?"#78ecff":x?"#ffd875":"#4fbf8a").multiplyScalar(x||b||v?2.2:.85)),(x||b||v)&&Math.random()<t*16&&this.fx.emit(Lt(p.x+It(-.7,.7),m+.15,p.z+It(-.7,.7)),Lt(0,It(.7,1.6),0),"#ffd875",.14,.85)}}),this.giftBoxes.commit(this.santas.length),this.ambientSantas.forEach((p,y)=>this.actors.pose(y,p,e)),this.actors.commit(this.ambientSantas.length),this.contact.count=this.santas.length,this.rings.count=c,this.printList=this.printList.filter(p=>(p.life-=t)>0),this.printList.forEach((p,y)=>{let m=Math.min(1,p.life);l(this.prints,y,p.x,p.y??.04,p.z,.2*m,.32*m,p.yaw)}),this.prints.count=this.printList.length;for(let p of[this.contact,this.rings,this.prints])p.instanceMatrix.needsUpdate=!0;this.rings.instanceColor&&(this.rings.instanceColor.needsUpdate=!0);let u=n.tree>0?1+Math.abs(Math.sin(e*9))*.8:1;if(this.citadel.crystal.rotation.y=e*.45,this.citadel.innerCrystal.rotation.y=-e*.75,this.details.update(e),this.city.update(e),this.land.update(e,t),this.nameBoard?.update(e),this.citadel.crystalGroup.position.y=12.3+Math.sin(e*1.4)*.18,this.citadel.ring1.rotation.y+=t*.75*u,this.citadel.ring1.rotation.x+=t*.3,this.citadel.ring2.rotation.y-=t*.55*u,this.citadel.ring2.rotation.z+=t*.25,this.citadel.crystalHalo.scale.setScalar((4.5+Math.sin(e*2)*.35)*u),this.citadel.fountainJet.scale.y=1+Math.sin(e*6)*.08*u,this.citadel.ripple1){let p=e*.55%1,y=(e*.55+.5)%1;this.citadel.ripple1.scale.setScalar(.6+p*1.8),this.citadel.ripple1.material.opacity=(1-p)*.5,this.citadel.ripple2.scale.setScalar(.6+y*1.8),this.citadel.ripple2.material.opacity=(1-y)*.5}if(this.citadel.lamp.intensity=50*u,Math.random()<t*28&&this.fx.emit(Lt(It(-.6,.6),4.2,-9.2+It(-.6,.6)),Lt(It(-1.1,1.1),It(1.4,2.8),It(-1.1,1.1)),"#9cf0ff",It(.14,.28),It(.7,1.2),3.4),Math.random()<t*16){let p=It(0,6.283),y=It(2.5,4.2);this.fx.emit(Lt(Math.cos(p)*y,11.4+It(-1.5,1.5),-11.5+Math.sin(p)*y),Lt(0,It(.2,.7),0),Math.random()<.5?"#ffd578":"#8ce6ff",It(.16,.3),It(1,1.8))}this.islands.islands.forEach(p=>{p.position.y=p.userData.baseY+Math.sin(e*.7+p.userData.phase)*.45}),this.skyGarden.group.position.y=(this.tall?4.2:4.8)+Math.sin(e*.8)*.22,this.skyGarden.wfMap.offset.y=-(e*.55)%1,this.sleighT=((this.sleighT??.28)+t*(n.sleigh>0?.14:.025))%1;let f=-65+this.sleighT*130,d=20+Math.sin(this.sleighT*9)*1.6;if(this.sleigh.group.position.set(f,d,-76),this.sleigh.group.rotation.z=Math.cos(this.sleighT*9)*.09,this.sleigh.legs.forEach((p,y)=>p.rotation.z=Math.sin(e*9+y*1.7)*.7),this.fx.emit(Lt(f-1.6,d+.4+It(-.3,.3),-76),Lt(It(-1.5,-.3),It(-.8,.4),0),Math.random()<.6?"#ffd166":"#8ae6ff",It(.4,.9),It(.8,2)),e>(this.nextStar??=5)&&(this.nextStar=e+It(8,16),this.spawnShootingStar()),e>(this.nextFirework??=4)){this.nextFirework=e+It(6,10);let p=["#ffd166","#4ef7c0","#5be0ff","#ff85a1"];this.rockets.push({delay:0,at:Lt(It(-24,24),It(18,28),It(-44,-26)),color:p[Math.floor(It(0,p.length))]})}if(this.shooting){let p=this.shooting;for(let y=0;y<4;y++)p.pos.addScaledVector(p.vel,t/4),this.fx.emit(p.pos,Lt(0,0,0),"#fff6d8",.9,.5);(p.life-=t)<=0&&(this.shooting=null)}this.rockets=this.rockets.filter(p=>(p.delay-=t)>0?!0:(this.fx.burst(p.at,p.color,110,6.5,.38,1.7,2.4),this.fx.emit(p.at,Lt(0,0,0),p.color,6,.35),!1)),Math.random()<t*7&&this.fx.emit(Lt(It(-this.bounds.hw,this.bounds.hw),It(.4,3.5),It(-3,10)),Lt(It(-.2,.2),It(-.05,.25),It(-.2,.2)),Math.random()<.5?"#ffe39a":"#9ceaff",.11,It(1.5,3.5)),this.fx.update(t),this._updateTags(o)}_updateTags(t){let e=0,n=(s,r,o)=>{let a=this._screen(r);if(!a.visible)return;let l=this.tags[e]||(this.tags[e]=this.layer.appendChild(document.createElement("div")));e++,l.textContent!==s&&(l.textContent=s),l.className=`tag ${o}`,l.style.display="",l.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%)`};for(let s of this.santas){if(!s.visible||s.vanishing)continue;let r=s===this.hovered,o=this.highlightedSantaId===s.santaIndex,a=this.revealedIds.has(s.participantId);if(!r&&!o&&!(a&&this.showNameTags))continue;let l=this.participantMap.get(s.participantId),c=a&&l&&(this.showNameTags||r)?`\u2713 ${l.name}`:`\u{1F381} Gift #${String(s.santaIndex).padStart(2,"0")}`;n(c,Lt(s.x,(s.y||0)+1.55*s.size,s.z),a?"done":r||o?"hot":"")}t&&n(t.userData.label,Lt(t.position.x,t.position.y+2,t.position.z),"prop");for(let s=e;s<this.tags.length;s++)this.tags[s].style.display="none"}};window.ChristmasWorld={WorldEngine:Vh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
