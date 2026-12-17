(()=>{var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,qc=1,Yu=2;var ws=1,Zu=2,Sr=3,us=0,Mn=1,Tn=2,As=0,br=1,hn=2,Yc=3,Zc=4,Ju=5;var Rs=100,Ku=101,$u=102,ju=103,Qu=104,tf=200,ef=201,nf=202,sf=203,Jc=204,Kc=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,Ta=0,wa=1,Aa=2,er=3,Ra=4,Ca=5,Pa=6,Ia=7,$c=0,pf=1,mf=2,wi=0,jc=1,Qc=2,th=3,eh=4,nh=5,ih=6,Co=7;var sh=300,Cs=301,Er=302,al=303,ll=304,nr=1e3,bi=1001,La=1002,xn=1003,gf=1004;var Po=1005;var En=1006,cl=1007;var gi=1008;var qn=1009,rh=1010,oh=1011,Tr=1012,hl=1013,_i=1014,oi=1015,xi=1016,ul=1017,fl=1018,Ps=1020,ah=35902,lh=35899,ch=1021,hh=1022,yi=1023,Vi=1026,qi=1027,dl=1028,pl=1029,fs=1030,ml=1031;var gl=1033,Io=33776,Lo=33777,Do=33778,No=33779,_l=35840,xl=35841,yl=35842,Ml=35843,vl=36196,Sl=37492,bl=37496,El=37488,Tl=37489,Uo=37490,wl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,Hl=37821,kl=36492,Gl=36494,Vl=36495,Wl=36283,Xl=36284,Fo=36285,ql=36286;var Zr=2300,Da=2301,ba=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var _f=3200;var Yl=0,xf=1,Yi="",Hn="srgb",Jr="srgb-linear",Kr="linear",Ie="srgb";var Ea=7680;var yf=519,Mf=512,vf=513,Sf=514,uh=515,bf=516,Ef=517,fh=518,dh=519,ph=35044;var mh="300 es",si=2e3,ir=2001;function Kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=$r("canvas");return i.style.display="block",i}var iu={},sr=null;function jr(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=wf(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=wf(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bs(...i){let t=i.join(" ");t in iu||(iu[t]=!0,Yt(...i))}function Af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rf={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[er]:Ca,[wa]:wa,[Pa]:Aa,[Ia]:Ia,[Ca]:er},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],su=1234567,Wr=Math.PI/180,rr=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function gh(i,t){return(i%t+t)%t}function jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qd(i,t,e){return i!==t?(e-i)/(t-i):0}function Xr(i,t,e){return(1-e)*i+e*t}function tp(i,t,e,n){return Xr(i,t,1-Math.exp(-e*n))}function ep(i,t=1){return t-Math.abs(gh(i,t*2)-t)}function np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rp(i,t){return i+Math.random()*(t-i)}function op(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(su=i);let t=su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(i){return i*Wr}function cp(i){return i*rr}function hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,t){if(t.constructor===Float32Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yh(i,t){if(t.constructor===Float32Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fe={DEG2RAD:Wr,RAD2DEG:rr,generateUUID:Zi,clamp:le,euclideanModulo:gh,mapLinear:jd,inverseLerp:Qd,lerp:Xr,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:_h,setQuaternionFromProperEuler:fp,normalize:yh,denormalize:xh},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+_*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+_*a;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new N,ru=new an,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],S=s[1],b=s[4],v=s[7],C=s[2],R=s[5],x=s[8];return r[0]=o*_+a*S+l*C,r[3]=o*m+a*b+l*R,r[6]=o*g+a*v+l*x,r[1]=c*_+u*S+h*C,r[4]=c*m+u*b+h*R,r[7]=c*g+u*v+h*x,r[2]=d*_+f*S+p*C,r[5]=d*m+f*b+p*R,r[8]=d*g+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new ee,ou=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var be=dp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=$r("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var mp=0,uc=new N,Gn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=En,o=gi,a=yi,l=qn,c=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Zi(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=sh;Gn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,C=(g+1)/2,R=(u+d)/4,x=(h+_)/4,y=(p+m)/4;return b>v&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=x/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(h-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,_=c*h;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ji.crossVectors(n,Kn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ji.crossVectors(n,Kn)),ji.normalize(),Yo.crossVectors(Kn,ji),s[0]=ji.x,s[4]=Yo.x,s[8]=Kn.x,s[1]=ji.y,s[5]=Yo.y,s[9]=Kn.y,s[2]=ji.z,s[6]=Yo.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],S=n[3],b=n[7],v=n[11],C=n[15],R=s[0],x=s[4],y=s[8],E=s[12],A=s[1],L=s[5],M=s[9],D=s[13],P=s[2],U=s[6],B=s[10],z=s[14],J=s[3],G=s[7],$=s[11],st=s[15];return r[0]=o*R+a*A+l*P+c*J,r[4]=o*x+a*L+l*U+c*G,r[8]=o*y+a*M+l*B+c*$,r[12]=o*E+a*D+l*z+c*st,r[1]=u*R+h*A+d*P+f*J,r[5]=u*x+h*L+d*U+f*G,r[9]=u*y+h*M+d*B+f*$,r[13]=u*E+h*D+d*z+f*st,r[2]=p*R+_*A+m*P+g*J,r[6]=p*x+_*L+m*U+g*G,r[10]=p*y+_*M+m*B+g*$,r[14]=p*E+_*D+m*z+g*st,r[3]=S*R+b*A+v*P+C*J,r[7]=S*x+b*L+v*U+C*G,r[11]=S*y+b*M+v*B+C*$,r[15]=S*E+b*D+v*z+C*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],S=l*f-c*d,b=a*f-c*h,v=a*d-l*h,C=o*f-c*u,R=o*d-l*u,x=o*h-a*u;return e*(_*S-m*b+g*v)-n*(p*S-m*C+g*R)+s*(p*b-_*C+g*x)-r*(p*v-_*R+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],S=e*a-n*o,b=e*l-s*o,v=e*c-r*o,C=n*l-s*a,R=n*c-r*a,x=s*c-r*l,y=u*_-h*p,E=u*m-d*p,A=u*g-f*p,L=h*m-d*_,M=h*g-f*_,D=d*g-f*m,P=S*D-b*M+v*L+C*A-R*E+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(a*D-l*M+c*L)*U,t[1]=(s*M-n*D-r*L)*U,t[2]=(_*x-m*R+g*C)*U,t[3]=(d*R-h*x-f*C)*U,t[4]=(l*A-o*D-c*E)*U,t[5]=(e*D-s*A+r*E)*U,t[6]=(m*v-p*x-g*b)*U,t[7]=(u*x-d*v+f*b)*U,t[8]=(o*M-a*A+c*y)*U,t[9]=(n*A-e*M-r*y)*U,t[10]=(p*R-_*v+g*S)*U,t[11]=(h*v-u*R-f*S)*U,t[12]=(a*E-o*L-l*y)*U,t[13]=(e*L-n*E+s*y)*U,t[14]=(_*b-p*C-m*S)*U,t[15]=(u*C-h*b+d*S)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,_=o*u,m=o*h,g=a*h,S=l*c,b=l*u,v=l*h,C=n.x,R=n.y,x=n.z;return s[0]=(1-(_+g))*C,s[1]=(f+v)*C,s[2]=(p-b)*C,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+g))*R,s[6]=(m+S)*R,s[7]=0,s[8]=(p+b)*x,s[9]=(m-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let c=1/o,u=1/a,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ir)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===si)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ir)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new N,ci=new ce,gp=new N(0,0,0),_p=new N(1,1,1),ji=new N,Yo=new N,Kn=new N,lu=new ce,cu=new an,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,hu=new N,Bs=new an,Fi=new ce,Zo=new N,Dr=new N,yp=new N,Mp=new an,uu=new N(1,0,0),fu=new N(0,1,0),du=new N(0,0,1),pu={type:"added"},vp={type:"removed"},zs={type:"childadded",child:null},fc={type:"childremoved",child:null},Le=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Vn,n=new an,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ee}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Dr,Zo,this.up):Fi.lookAt(Zo,Dr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),zs.child=t,this.dispatchEvent(zs),zs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new N(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=gh(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dc(o,r,t+1/3),this.g=dc(o,r,t),this.b=dc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return be.workingToColorSpace(Dn.copy(this),t),Math.round(le(Dn.r*255,0,255))*65536+Math.round(le(Dn.g*255,0,255))*256+Math.round(le(Dn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Hn){be.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Jo);let n=Xr(Qi.h,Jo.h,e),s=Xr(Qi.s,Jo.s,e),r=Xr(Qi.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new At;At.NAMES=Cf;var cr=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new N,Oi=new N,pc=new N,Bi=new N,Hs=new N,ks=new N,mu=new N,mc=new N,gc=new N,_c=new N,xc=new Xe,yc=new Xe,Mc=new Xe,ki=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Oi.subVectors(n,e),pc.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(Oi),l=hi.dot(pc),c=Oi.dot(Oi),u=Oi.dot(pc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Oi.subVectors(t,e),hi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),ks.subVectors(r,n),mc.subVectors(t,n);let l=Hs.dot(mc),c=ks.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);let u=Hs.dot(gc),h=ks.dot(gc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Hs,o);_c.subVectors(t,r);let f=Hs.dot(_c),p=ks.dot(_c);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ks,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return mu.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(mu,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(Hs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),$o.subVectors(this.max,Nr),Gs.subVectors(t.a,Nr),Vs.subVectors(t.b,Nr),Ws.subVectors(t.c,Nr),ts.subVectors(Vs,Gs),es.subVectors(Ws,Vs),xs.subVectors(Gs,Ws);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-xs.z,xs.y,ts.z,0,-ts.x,es.z,0,-es.x,xs.z,0,-xs.x,-ts.y,ts.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return!vc(e,Gs,Vs,Ws,$o)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Gs,Vs,Ws,$o))?!1:(jo.crossVectors(ts,es),e=[jo.x,jo.y,jo.z],vc(e,Gs,Vs,Ws,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,Ko=new Ei,Gs=new N,Vs=new N,Ws=new N,ts=new N,es=new N,xs=new N,Nr=new N,$o=new N,jo=new N,ys=new N;function vc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new N,Qo=new lt,bp=0,Re=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}};var to=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=new Ei,Ur=new N,Sc=new N,Ti=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Sc)),this.expandByPoint(Ur.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tp=0,ii=new ce,bc=new Le,Xs=new N,$n=new Ei,Fr=new Ei,_n=new N,Ne=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors($n.min,Fr.min),$n.expandByPoint(_n),_n.addVectors($n.max,Fr.max),$n.expandByPoint(_n)):($n.expandByPoint(Fr.min),$n.expandByPoint(Fr.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),_n.add(Xs)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new N,l[E]=new N;let u=new N,h=new N,d=new N,f=new lt,p=new lt,_=new lt,m=new N,g=new N;function S(E,A,L){c[E]=c[A]=c[L]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let M=1/(p.x*_.y-_.x*p.y);isFinite(M)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(M),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(M),a[E].add(m),a[A].add(m),a[L].add(m),l[E].add(g),l[A].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,A=b.length;E<A;++E){let L=b[E],M=L.start,D=L.count;for(let P=M,U=M+D;P<U;P+=3)S(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new N,C=new N,R=new N,x=new N;function y(E){R.fromBufferAttribute(s,E),x.copy(R);let A=a[E];v.copy(A),v.sub(R.multiplyScalar(R.dot(A))).normalize(),C.crossVectors(x,A);let M=C.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,M)}for(let E=0,A=n.count;E<A;++E)c[E]&&y(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Re(d,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new N,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}},Ec=new N,wp=new N,Ap=new ee,kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rp=0,di=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=br,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Or=new N,Ys=new N,Zs=new N,Js=new lt,Br=new lt,Pf=new ce,ta=new N,zr=new N,ea=new N,_u=new lt,Tc=new lt,xu=new lt,io=class extends Le{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new no(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new hr(n,3,0,!1)),qs.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Zs,o,Ys,s,r),na(zr.set(.5,-.5,0),Zs,o,Ys,s,r),na(ea.set(.5,.5,0),Zs,o,Ys,s,r),_u.set(0,0),Tc.set(1,0),xu.set(1,1);let a=t.ray.intersectTriangle(ta,zr,ea,!1,Or);if(a===null&&(na(zr.set(-.5,.5,0),Zs,o,Ys,s,r),Tc.set(0,1),a=t.ray.intersectTriangle(ta,ea,zr,!1,Or),a===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:ki.getInterpolation(Or,ta,zr,ea,_u,Tc,xu,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function na(i,t,e,n,s,r){Js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Js.x-s*Js.y,Br.y=s*Js.x+r*Js.y):Br.copy(Js),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Pf)}var Hi=new N,wc=new N,ia=new N,sa=new N,Wi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wc).addScaledVector(ia,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,v=Math.abs(l),C=Math.abs(c),R=Math.abs(u),x,y,E,A,L,M,D,P,U,B,z,J;if(v>=C&&v>=R?(E=l,M=h,U=p,J=g,l>=0?(x=c,y=u,A=d,L=f,D=_,P=m,B=S,z=b):(x=u,y=c,A=f,L=d,D=m,P=_,B=b,z=S)):C>=R?(E=c,M=d,U=_,J=S,c>=0?(x=u,y=l,A=f,L=h,D=m,P=p,B=b,z=g):(x=l,y=u,A=h,L=f,D=p,P=m,B=g,z=b)):(E=u,M=f,U=m,J=b,u>=0?(x=l,y=c,A=h,L=d,D=p,P=_,B=g,z=S):(x=c,y=l,A=d,L=h,D=_,P=p,B=S,z=g)),E===0)return null;let G=x/E,$=y/E,st=1/E,Tt=A-G*M,Ut=L-$*M,K=D-G*U,pt=P-$*U,It=B-G*J,zt=z-$*J,Et=It*pt-zt*K,Vt=Tt*zt-Ut*It,Ue=K*Ut-pt*Tt;if(s){if(Et<0||Vt<0||Ue<0)return null}else if((Et<0||Vt<0||Ue<0)&&(Et>0||Vt>0||Ue>0))return null;let Wt=Et+Vt+Ue;if(Wt===0)return null;let oe=st*(Et*M+Vt*U+Ue*J);return(Wt>0?oe<0:oe>0)?null:this.at(oe/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new ce,Ms=new Wi,ra=new Ti,Mu=new N,oa=new N,aa=new N,la=new N,Ac=new N,ca=new N,vu=new N,ha=new N,Zt=class extends Le{constructor(t=new Ne,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ac.fromBufferAttribute(h,t),o?ca.addScaledVector(Ac,u):ca.addScaledVector(Ac.sub(e),u))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(ra.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ra,Mu)===null||Ms.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=b;v<C;v+=3){let R=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);s=ua(this,g,t,n,c,u,h,R,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let S=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=ua(this,o,t,n,c,u,h,S,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=b;v<C;v+=3){let R=v,x=v+1,y=v+2;s=ua(this,g,t,n,c,u,h,R,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let S=m,b=m+1,v=m+2;s=ua(this,o,t,n,c,u,h,S,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===us,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let u=Cp(i,t,e,n,oa,aa,la,vu);if(u){let h=new N;ki.getBarycoord(vu,oa,aa,la,h),s&&(u.uv=ki.getInterpolatedAttribute(s,a,l,c,h,new lt)),r&&(u.uv1=ki.getInterpolatedAttribute(r,a,l,c,h,new lt)),o&&(u.normal=ki.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};ki.getNormal(oa,aa,la,d.normal),u.face=d,u.barycoord=h}return u}var so=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,u=xn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new ce,Su=new ce,fa=[],bu=new Ei,Pp=new ce,Hr=new Zt,kr=new Ti,Je=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),bu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),kr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Su.multiplyMatrices(n,Ks),Hr.matrixWorld=Su,Hr.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,dl,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new Ti,Ip=new lt(.5,.5),da=new N,is=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],S=r[12],b=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,g-p,C-S).normalize(),s[1].setComponents(c+o,f+u,g+p,C+S).normalize(),s[2].setComponents(c+a,f+h,g+_,C+b).normalize(),s[3].setComponents(c-a,f-h,g-_,C-b).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,C-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,C-v).normalize(),e===si)s[5].setComponents(c+l,f+d,g+m,C+v).normalize();else if(e===ir)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Ip.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new ce,Oa=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ss=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new N,za=new N,Tu=new ce,Gr=new Wi,pa=new Ti,Rc=new N,wu=new N,dr=class extends Le{constructor(t=new Ne,e=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new me(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Tu.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(Tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=u.getX(_),S=u.getX(_+1),b=ma(this,t,Gr,l,g,S,_);b&&e.push(b)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(f),g=ma(this,t,Gr,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=ma(this,t,Gr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ma(this,t,Gr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,za,Rc,wu)>n)return;Rc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rc);if(!(c<t.near||c>t.far))return{distance:c,point:wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Au=new N,Ru=new N,ro=class extends dr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Au.fromBufferAttribute(e,s),Ru.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(Ru);t.setAttribute("lineDistance",new me(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ha=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new ce,Oc=new Wi,ga=new Ti,_a=new N,rs=class extends Le{constructor(t=new Ne,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Cu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(Cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);_a.fromBufferAttribute(h,m),Pu(_a,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,_=f;p<_;p++)_a.fromBufferAttribute(h,p),Pu(_a,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pu(i,t,e,n,s,r,o){let a=Oc.distanceSqToPoint(i);if(a<e){let l=new N;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends Gn{constructor(t=[],e=Cs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ao=class extends Gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Gn{constructor(t,e,n=_i,s,r,o,a=xn,l=xn,c,u=Vi,h=1){if(u!==Vi&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Xi{constructor(t,e=_i,n=Cs,s,r,o=xn,a=xn,l,c=Vi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2));function p(_,m,g,S,b,v,C,R,x,y,E){let A=v/x,L=C/y,M=v/2,D=C/2,P=R/2,U=x+1,B=y+1,z=0,J=0,G=new N;for(let $=0;$<B;$++){let st=$*L-D;for(let Tt=0;Tt<U;Tt++){let Ut=Tt*A-M;G[_]=Ut*S,G[m]=st*b,G[g]=P,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=R>0?1:-1,u.push(G.x,G.y,G.z),h.push(Tt/x),h.push(1-$/y),z+=1}}for(let $=0;$<y;$++)for(let st=0;st<x;st++){let Tt=d+st+U*$,Ut=d+st+U*($+1),K=d+(st+1)+U*($+1),pt=d+(st+1)+U*$;l.push(Tt,Ut,pt),l.push(Ut,K,pt),J+=6}a.addGroup(f,J,E),f+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pi=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,u=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,_=[],m=n/2,g=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function S(){let v=new N,C=new N,R=0,x=(e-t)/n;for(let y=0;y<=r;y++){let E=[],A=y/r,L=A*(e-t)+t;for(let M=0;M<=s;M++){let D=M/s,P=D*l+a,U=Math.sin(P),B=Math.cos(P);C.x=L*U,C.y=-A*n+m,C.z=L*B,h.push(C.x,C.y,C.z),v.set(U,x,B).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-A),E.push(p++)}_.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let A=_[E][y],L=_[E+1][y],M=_[E+1][y+1],D=_[E][y+1];(t>0||E!==0)&&(u.push(A,L,D),R+=3),(e>0||E!==r-1)&&(u.push(L,M,D),R+=3)}c.addGroup(g,R,0),g+=R}function b(v){let C=p,R=new lt,x=new N,y=0,E=v===!0?t:e,A=v===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let M=0;M<=s;M++){let P=M/s*l+a,U=Math.cos(P),B=Math.sin(P);x.x=E*B,x.y=m*A,x.z=E*U,h.push(x.x,x.y,x.z),d.push(0,A,0),R.x=U*.5+.5,R.y=B*.5*A+.5,f.push(R.x,R.y),p++}for(let M=0;M<s;M++){let D=C+M,P=L+M;v===!0?u.push(P,P+1,D):u.push(P+1,P,D),y+=3}c.addGroup(g,y,v===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class i extends $e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new N,v=new N,C=new N;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],v),f(e[R+2],C),l(b,v,C,S)}function l(S,b,v,C){let R=C+1,x=[];for(let y=0;y<=R;y++){x[y]=[];let E=S.clone().lerp(v,y/R),A=b.clone().lerp(v,y/R),L=R-y;for(let M=0;M<=L;M++)M===0&&y===R?x[y][M]=E:x[y][M]=E.clone().lerp(A,M/L)}for(let y=0;y<R;y++)for(let E=0;E<2*(R-y)-1;E++){let A=Math.floor(E/2);E%2===0?(d(x[y][A+1]),d(x[y+1][A]),d(x[y][A])):(d(x[y][A+1]),d(x[y+1][A+1]),d(x[y+1][A]))}}function c(S){let b=new N;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(S),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){let S=new N;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let v=m(S)/2/Math.PI+.5,C=g(S)/Math.PI+.5;o.push(v,1-C)}p(),h()}function h(){for(let S=0;S<o.length;S+=6){let b=o[S+0],v=o[S+2],C=o[S+4],R=Math.max(b,v,C),x=Math.min(b,v,C);R>.9&&x<.1&&(b<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,b){let v=S*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let S=new N,b=new N,v=new N,C=new N,R=new lt,x=new lt,y=new lt;for(let E=0,A=0;E<r.length;E+=9,A+=6){S.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),R.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),y.set(o[A+4],o[A+5]),C.copy(S).add(b).add(v).divideScalar(3);let L=m(C);_(R,A+0,S,L),_(x,A+2,b,L),_(y,A+4,v,L)}}function _(S,b,v,C){C<0&&S.x===1&&(o[b]=S.x-1),v.x===0&&v.z===0&&(o[b]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new ce;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Iu=new N,Lu=new N,Cc=new Mh,Pc=new Mh,Ic=new Mh,Xn=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Cc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,m),Pc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,m),Ic.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Pc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ic.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Lp(i,t){let e=1-i;return e*e*t}function Dp(i,t){return 2*(1-i)*i*t}function Np(i,t){return i*i*t}function qr(i,t,e,n){return Lp(i,t)+Dp(i,e)+Np(i,n)}function Up(i,t){let e=1-i;return e*e*e*t}function Fp(i,t){let e=1-i;return 3*e*e*i*t}function Op(i,t){return 3*(1-i)*i*i*t}function Bp(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return Up(i,t)+Fp(i,e)+Op(i,n)+Bp(i,s)}var ho=class extends Qn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Qn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,s.x,r.x,o.x,a.x),Yr(t,s.y,r.y,o.y,a.y),Yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Qn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Qn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Qn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Qn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,s.x,r.x,o.x),qr(t,s.y,r.y,o.y),qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Du(a,l.x,c.x,u.x,h.x),Du(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Xa=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Xn,CubicBezierCurve:ho,CubicBezierCurve3:Va,EllipseCurve:pr,LineCurve:uo,LineCurve3:Wa,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),qa=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends qa{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ho(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends go{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function zp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=If(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return _o(r,o,e,a,l,c,0),o}function If(i,t,e,n,s){let r;if(s===e0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nu(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(yo(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kp(i,n,s,r):Hp(i)){t.push(l.i,i.i,c.i),yo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gp(Es(i),t),_o(i,t,e,n,s,r,2)):o===2&&Vp(i,t,e,n,s,r):_o(Es(i),t,e,n,s,r,1);break}}}function Hp(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Vr(s,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),g=Bc(f,p,t,e,n),S=Bc(_,m,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=g&&v&&v.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Vr(a,u,l,h,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Vr(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Vr(a,u,l,h,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Vr(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&Df(n,e,e.next,s)&&xo(n,s)&&xo(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function Vp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jp(o,a)){let l=Nf(o,a);o=Es(o,o.next),l=Es(l,l.next),_o(o,t,e,n,s,r,0),_o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=If(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($p(c))}s.sort(Xp);for(let r=0;r<s.length;r++)e=qp(s[r],e);return e}function Xp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qp(i,t){let e=Yp(i,t);if(!e)return t;let n=Nf(e,i);return Es(n,n.next),Es(e,e.next)}function Yp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);xo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Zp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Zp(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function Jp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Lf(i,t,e,n,s,r,o,a)}function jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qp(i,t)&&(xo(i,t)&&xo(t,i)&&t0(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||gr(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Df(i,t,e,n){let s=ya(Ze(i,t,e)),r=ya(Ze(i,t,n)),o=ya(Ze(e,n,i)),a=ya(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&xa(i,e,t)||r===0&&xa(i,n,t)||o===0&&xa(e,i,n)||a===0&&xa(e,t,n))}function xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function Qp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function t0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nf(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hc=class{static triangulate(t,e,n=2){return zp(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Fu(n,t);let o=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fu(n,e[l]);let a=Hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mo=class i extends Ne{constructor(t=new mr([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:n0,b,v=!1,C,R,x,y;if(g){b=g.getSpacedPoints(u),v=!0,d=!1;let X=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(u,X),R=new N,x=new N,y=new N}d||(m=0,f=0,p=0,_=0);let E=a.extractPoints(c),A=E.shape,L=E.holes;if(!Ss.isClockWise(A)){A=A.reverse();for(let X=0,j=L.length;X<j;X++){let tt=L[X];Ss.isClockWise(tt)&&(L[X]=tt.reverse())}}function D(X){let tt=10000000000000001e-36,ft=X[0];for(let ut=1;ut<=X.length;ut++){let Qt=ut%X.length,Ht=X[Qt],_e=Ht.x-ft.x,Me=Ht.y-ft.y,Ae=_e*_e+Me*Me,H=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(ft.x),Math.abs(ft.y)),nn=tt*H*H;if(Ae<=nn){X.splice(Qt,1),ut--;continue}ft=Ht}}D(A),L.forEach(D);let P=L.length,U=A;for(let X=0;X<P;X++){let j=L[X];A=A.concat(j)}function B(X,j,tt){return j||Kt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(j,tt)}let z=A.length;function J(X,j,tt){let ft,ut,Qt,Ht=X.x-j.x,_e=X.y-j.y,Me=tt.x-X.x,Ae=tt.y-X.y,H=Ht*Ht+_e*_e,nn=Ht*Ae-_e*Me;if(Math.abs(nn)>Number.EPSILON){let pe=Math.sqrt(H),Be=Math.sqrt(Me*Me+Ae*Ae),vt=j.x-_e/pe,Ke=j.y+Ht/pe,qt=tt.x-Ae/Be,te=tt.y+Me/Be,I=((qt-vt)*Ae-(te-Ke)*Me)/(Ht*Ae-_e*Me);ft=vt+Ht*I-X.x,ut=Ke+_e*I-X.y;let T=ft*ft+ut*ut;if(T<=2)return new lt(ft,ut);Qt=Math.sqrt(T/2)}else{let pe=!1;Ht>Number.EPSILON?Me>Number.EPSILON&&(pe=!0):Ht<-Number.EPSILON?Me<-Number.EPSILON&&(pe=!0):Math.sign(_e)===Math.sign(Ae)&&(pe=!0),pe?(ft=-_e,ut=Ht,Qt=Math.sqrt(H)):(ft=Ht,ut=_e,Qt=Math.sqrt(H/2))}return new lt(ft/Qt,ut/Qt)}let G=[];for(let X=0,j=U.length,tt=j-1,ft=X+1;X<j;X++,tt++,ft++)tt===j&&(tt=0),ft===j&&(ft=0),G[X]=J(U[X],U[tt],U[ft]);let $=[],st,Tt=G.concat();for(let X=0,j=P;X<j;X++){let tt=L[X];st=[];for(let ft=0,ut=tt.length,Qt=ut-1,Ht=ft+1;ft<ut;ft++,Qt++,Ht++)Qt===ut&&(Qt=0),Ht===ut&&(Ht=0),st[ft]=J(tt[ft],tt[Qt],tt[Ht]);$.push(st),Tt=Tt.concat(st)}let Ut;if(m===0)Ut=Ss.triangulateShape(U,L);else{let X=[],j=[];for(let tt=0;tt<m;tt++){let ft=tt/m,ut=f*Math.cos(ft*Math.PI/2),Qt=p*Math.sin(ft*Math.PI/2)+_;for(let Ht=0,_e=U.length;Ht<_e;Ht++){let Me=B(U[Ht],G[Ht],Qt);Vt(Me.x,Me.y,-ut),ft===0&&X.push(Me)}for(let Ht=0,_e=P;Ht<_e;Ht++){let Me=L[Ht];st=$[Ht];let Ae=[];for(let H=0,nn=Me.length;H<nn;H++){let pe=B(Me[H],st[H],Qt);Vt(pe.x,pe.y,-ut),ft===0&&Ae.push(pe)}ft===0&&j.push(Ae)}}Ut=Ss.triangulateShape(X,j)}let K=Ut.length,pt=p+_;for(let X=0;X<z;X++){let j=d?B(A[X],Tt[X],pt):A[X];v?(x.copy(C.normals[0]).multiplyScalar(j.x),R.copy(C.binormals[0]).multiplyScalar(j.y),y.copy(b[0]).add(x).add(R),Vt(y.x,y.y,y.z)):Vt(j.x,j.y,0)}for(let X=1;X<=u;X++)for(let j=0;j<z;j++){let tt=d?B(A[j],Tt[j],pt):A[j];v?(x.copy(C.normals[X]).multiplyScalar(tt.x),R.copy(C.binormals[X]).multiplyScalar(tt.y),y.copy(b[X]).add(x).add(R),Vt(y.x,y.y,y.z)):Vt(tt.x,tt.y,h/u*X)}for(let X=m-1;X>=0;X--){let j=X/m,tt=f*Math.cos(j*Math.PI/2),ft=p*Math.sin(j*Math.PI/2)+_;for(let ut=0,Qt=U.length;ut<Qt;ut++){let Ht=B(U[ut],G[ut],ft);Vt(Ht.x,Ht.y,h+tt)}for(let ut=0,Qt=L.length;ut<Qt;ut++){let Ht=L[ut];st=$[ut];for(let _e=0,Me=Ht.length;_e<Me;_e++){let Ae=B(Ht[_e],st[_e],ft);v?Vt(Ae.x,Ae.y+b[u-1].y,b[u-1].x+tt):Vt(Ae.x,Ae.y,h+tt)}}}It(),zt();function It(){let X=s.length/3;if(d){let j=0,tt=z*j;for(let ft=0;ft<K;ft++){let ut=Ut[ft];Ue(ut[2]+tt,ut[1]+tt,ut[0]+tt)}j=u+m*2,tt=z*j;for(let ft=0;ft<K;ft++){let ut=Ut[ft];Ue(ut[0]+tt,ut[1]+tt,ut[2]+tt)}}else{for(let j=0;j<K;j++){let tt=Ut[j];Ue(tt[2],tt[1],tt[0])}for(let j=0;j<K;j++){let tt=Ut[j];Ue(tt[0]+z*u,tt[1]+z*u,tt[2]+z*u)}}n.addGroup(X,s.length/3-X,0)}function zt(){let X=s.length/3,j=0;Et(U,j),j+=U.length;for(let tt=0,ft=L.length;tt<ft;tt++){let ut=L[tt];Et(ut,j),j+=ut.length}n.addGroup(X,s.length/3-X,1)}function Et(X,j){let tt=X.length;for(;--tt>=0;){let ft=tt,ut=tt-1;ut<0&&(ut=X.length-1);for(let Qt=0,Ht=u+m*2;Qt<Ht;Qt++){let _e=z*Qt,Me=z*(Qt+1),Ae=j+ft+_e,H=j+ut+_e,nn=j+ut+Me,pe=j+ft+Me;Wt(Ae,H,nn,pe)}}}function Vt(X,j,tt){l.push(X),l.push(j),l.push(tt)}function Ue(X,j,tt){oe(X),oe(j),oe(tt);let ft=s.length/3,ut=S.generateTopUV(n,s,ft-3,ft-2,ft-1);ot(ut[0]),ot(ut[1]),ot(ut[2])}function Wt(X,j,tt,ft){oe(X),oe(j),oe(ft),oe(j),oe(tt),oe(ft);let ut=s.length/3,Qt=S.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);ot(Qt[0]),ot(Qt[1]),ot(Qt[3]),ot(Qt[1]),ot(Qt[2]),ot(Qt[3])}function oe(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function ot(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new i(n,t.options)}},n0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-h),new lt(d,1-p),new lt(_,1-g)]:[new lt(a,1-l),new lt(u,1-h),new lt(f,1-p),new lt(m,1-g)]}};function i0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ti=class i extends ka{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},cn=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let S=g*d-o;for(let b=0;b<c;b++){let v=b*h-r;p.push(v,-S,0),_.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,v=S+c*(g+1),C=S+1+c*(g+1),R=S+1+c*g;f.push(b,v,R),f.push(v,C,R)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_r=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new N,p=new lt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let S=g+m,b=S,v=S+n+1,C=S+n+2,R=S+1;a.push(b,v,R),a.push(v,C,R)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qe=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,d=new N,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let S=[],b=g/n,v=o+b*a,C=t*Math.cos(v),R=Math.sqrt(t*t-C*C),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let E=y/e,A=s+E*r;h.x=-R*Math.cos(A),h.y=C,h.z=R*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-b),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let b=u[g][S+1],v=u[g][S],C=u[g+1][S],R=u[g+1][S+1];(g!==0||o>0)&&f.push(b,v,R),(g!==n-1||l<Math.PI)&&f.push(v,C,R)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xe=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new N,f=new N,p=new N;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(S),f.y=(t+e*Math.cos(m))*Math.sin(S),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,S=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,S,v),l.push(S,b,v)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var mi=class i extends Ne{constructor(t=new po(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new lt,u=new N,h=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),S(),g()}function m(b){u=t.getPointAt(b/e,u);let v=o.normals[b],C=o.binormals[b];for(let R=0;R<=s;R++){let x=R/s*Math.PI*2,y=Math.sin(x),E=-Math.cos(x);l.x=E*v.x+y*C.x,l.y=E*v.y+y*C.y,l.z=E*v.z+y*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let C=(s+1)*(b-1)+(v-1),R=(s+1)*b+(v-1),x=(s+1)*b+v,y=(s+1)*(b-1)+v;p.push(C,R,y),p.push(R,x,y)}}function S(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function s0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Uf={clone:Is,merge:Un},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=s0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Za=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*n-e;break;case Fc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+S*o[c+C]+b*o[l+C]+v*o[h+C];return r}},$a=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ja=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,S=h[g],b=h[g+1],v=t*d+p*2,C=u[v],R=u[v+1],x=l0(n,e,S,C,s);r[p]=Ff(x,_,b,R,m)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function a0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function l0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=a0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$d(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Da;var as=class extends ei{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Zr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends ei{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Zr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bo=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new ce,Hu=new N,ku=new N,Eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new N,Sa=new an,Si=new N,To=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,Sa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Sa,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(va,Sa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Sa,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new N,Gu=new lt,Vu=new lt,Nn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Vu),e.subVectors(Vu,Gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends Eo{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wo=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends Eo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,Qs=1,Mr=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Nn(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Nn(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Nn(js,Qs,t,e);a.layers=this.layers,this.add(a);let l=new Nn(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Nn(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",c0=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",h0="[^"+Sh.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",bh),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],Vc=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=m0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Vc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var Wu=new ce,Ao=class{constructor(t,e,n=0,s=1/0){this.ray=new Wi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Xu),n}};function Xu(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ro=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Eh(i,t,e,n){let s=_0(n);switch(e){case ch:return i*t;case dl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case vl:case Sl:case El:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Uo:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fo:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(i){switch(i){case qn:case rh:return{byteLength:1,components:1};case Tr:case oh:case xi:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case _i:case hl:case oi:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Kg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:b0,alphahash_pars_fragment:E0,alphamap_fragment:T0,alphamap_pars_fragment:w0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:k0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:K0,emissivemap_pars_fragment:$0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:_m,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:vm,lights_fragment_maps:Sm,lights_fragment_end:bm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:km,normal_pars_fragment:Gm,normal_pars_vertex:Vm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:$m,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:xg,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:vg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:wg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Hg,meshmatcap_frag:kg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Kg,points_frag:$g,shadow_vert:jg,shadow_frag:Qg,sprite_vert:t_,sprite_frag:e_},Rt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ri={basic:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Un([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Un([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new At(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Un([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Un([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Un([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Un([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Un([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Un([Rt.lights,Rt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ri.physical={uniforms:Un([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Jl={r:0,b:0,g:0},n_=new ce,od=new ee;od.set(-1,0,0,0,1,0,0,0,1);function i_(i,t,e,n,s,r){let o=new At(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=S.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(S){let b=!1,v=f(S);v===null?m(o,a):v&&v.isColor&&(m(v,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,b){let v=f(b);v&&v.isCubeTexture?(c===void 0&&(c=new Zt(new ln(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Is(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=be.getTransfer(v.colorSpace)!==Ie,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new cn(2,2),new yn({name:"BackgroundMaterial",uniforms:Is(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=be.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,b){S.getRGB(Jl,vh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:p,addToRenderList:_,dispose:g}}function s_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,M,D,P,U){let B=!1,z=h(L,P,D,M);r!==z&&(r=z,c(r.object)),B=f(L,P,D,U),B&&p(L,P,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(L,M,D,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,M,D,P){let U=P.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let z=L.isInstancedMesh===!0?L.id:0,J=B[z];J===void 0&&(J={},B[z]=J);let G=J[D.id];G===void 0&&(G={},J[D.id]=G);let $=G[U];return $===void 0&&($=d(l()),G[U]=$),$}function d(L){let M=[],D=[],P=[];for(let U=0;U<e;U++)M[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:D,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,M,D,P){let U=r.attributes,B=M.attributes,z=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let st=U[G],Tt=B[G];if(Tt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Tt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Tt=L.instanceColor)),st===void 0||st.attribute!==Tt||Tt&&st.data!==Tt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(L,M,D,P){let U={},B=M.attributes,z=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let st=B[G];st===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let Tt={};Tt.attribute=st,st&&st.data&&(Tt.data=st.data),U[G]=Tt,z++}r.attributes=U,r.attributesNum=z,r.index=P}function _(){let L=r.newAttributes;for(let M=0,D=L.length;M<D;M++)L[M]=0}function m(L){g(L,0)}function g(L,M){let D=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;D[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),U[L]!==M&&(i.vertexAttribDivisor(L,M),U[L]=M)}function S(){let L=r.newAttributes,M=r.enabledAttributes;for(let D=0,P=M.length;D<P;D++)M[D]!==L[D]&&(i.disableVertexAttribArray(D),M[D]=0)}function b(L,M,D,P,U,B,z){z===!0?i.vertexAttribIPointer(L,M,D,U,B):i.vertexAttribPointer(L,M,D,P,U,B)}function v(L,M,D,P){_();let U=P.attributes,B=D.getAttributes(),z=M.defaultAttributeValues;for(let J in B){let G=B[J];if(G.location>=0){let $=U[J];if($===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let st=$.normalized,Tt=$.itemSize,Ut=t.get($);if(Ut===void 0)continue;let K=Ut.buffer,pt=Ut.type,It=Ut.bytesPerElement,zt=pt===i.INT||pt===i.UNSIGNED_INT||$.gpuType===hl;if($.isInterleavedBufferAttribute){let Et=$.data,Vt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ue=$.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Wt=0;Wt<G.locationSize;Wt++)g(G.location+Wt,Et.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)m(G.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Wt=0;Wt<G.locationSize;Wt++)b(G.location+Wt,Tt/G.locationSize,pt,st,Vt*It,(Ue+Tt/G.locationSize*Wt)*It,zt)}else{if($.isInstancedBufferAttribute){for(let Et=0;Et<G.locationSize;Et++)g(G.location+Et,$.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Et=0;Et<G.locationSize;Et++)m(G.location+Et);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Et=0;Et<G.locationSize;Et++)b(G.location+Et,Tt/G.locationSize,pt,st,Tt*It,Tt/G.locationSize*Et*It,zt)}}else if(z!==void 0){let st=z[J];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}S()}function C(){E();for(let L in n){let M=n[L];for(let D in M){let P=M[D];for(let U in P){let B=P[U];for(let z in B)u(B[z].object),delete B[z];delete P[U]}}delete n[L]}}function R(L){if(n[L.id]===void 0)return;let M=n[L.id];for(let D in M){let P=M[D];for(let U in P){let B=P[U];for(let z in B)u(B[z].object),delete B[z];delete P[U]}}delete n[L.id]}function x(L){for(let M in n){let D=n[M];for(let P in D){let U=D[P];if(U[L.id]===void 0)continue;let B=U[L.id];for(let z in B)u(B[z].object),delete B[z];delete U[L.id]}}}function y(L){for(let M in n){let D=n[M],P=L.isInstancedMesh===!0?L.id:0,U=D[P];if(U!==void 0){for(let B in U){let z=U[B];for(let J in z)u(z[J].object),delete z[J];delete U[B]}delete D[P],Object.keys(D).length===0&&delete n[M]}}}function E(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function r_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function o_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qn&&x!==oi&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,maxSamples:C,samples:R}}function a_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,b=S*4,v=g.clippingState||null;l.value=v,v=u(p,d,b,f);for(let C=0;C!==b;++C)v[C]=e[C];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(h[b]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var zo=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:As});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=En),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Bf=256,l_=3,c_=20,ad=256,ld=16,h_=3,u_=new N,f_=new At,Ar=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Zt(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=u_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(f_));let m=new Mr(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,_h(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===Er?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),n=Math.log2(t)-l_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=p_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ld);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-h_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function zf(i,t,e){return new zo(i,{minFilter:gi,generateMipmaps:t,type:xi,colorSpace:Jr,depthBuffer:e})}function Ho(i,t,e){return new yn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Mn,blending:As,depthTest:!1,depthWrite:!1})}function d_(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function p_(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function m_(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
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
	`)}function Hf(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ll)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new zo(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===al||f===ll,_=f===Cs||f===Er;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===al?d.mapping=Cs:f===ll&&(d.mapping=Er),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function __(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bs("WebGLRenderer: "+n+" extension not supported."),s}}}function x_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?eo:to,v=new b(Math.ceil(S/3)*6,1),C=v.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,E=0;y<S;y+=3){let A=x[y+0],L=x[y+1],M=x[y+2];C[E++]=A,C[E++]=L,C[E++]=L,C[E++]=M,C[E++]=M,C[E++]=A}}else{g=m.version;for(let x=0,y=0;x<S;x+=3){let E=x+0,A=x+1,L=x+2;C[y++]=E,C[y++]=A,C[y++]=A,C[y++]=L,C[y++]=L,C[y++]=E}}v.version=g;let R=r.get(p);R&&t.remove(R),r.set(p,v)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function y_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function M_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,t,e){let n=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*C*4*h),x=new Qr(R,v,C,h);x.type=oi,x.needsUpdate=!0;let y=b*4;for(let A=0;A<h;A++){let L=m[A],M=g[A],D=S[A],P=v*C*4*A;for(let U=0;U<L.count;U++){let B=U*y;f===!0&&(s.fromBufferAttribute(L,U),R[P+B+0]=s.x,R[P+B+1]=s.y,R[P+B+2]=s.z,R[P+B+3]=0),p===!0&&(s.fromBufferAttribute(M,U),R[P+B+4]=s.x,R[P+B+5]=s.y,R[P+B+6]=s.z,R[P+B+7]=0),_===!0&&(s.fromBufferAttribute(D,U),R[P+B+8]=s.x,R[P+B+9]=s.y,R[P+B+10]=s.z,R[P+B+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new lt(v,C)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function S_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var b_={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function E_(i,t,e,n,s,r){let o=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ne;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let h=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zt(u,h),f=new wo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,S=null,b=[],v=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),l!==null&&l.setSize(C,R);for(let x=0;x<b.length;x++){let y=b[x];y.setSize&&y.setSize(C,R)}},this.setEffects=function(C){b=C,v=b.length>0&&b[0].isRenderPass===!0;let R=o.width,x=o.height;b.length>0&&a===null&&(a=new jn(R,x,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(R,x,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(E=>E.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Xi(R,x),r===!0&&(c.format=qi,c.type=Ps)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let E=0;E<b.length;E++){let A=b[E];A.setSize&&A.setSize(R,x),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(C,R){if(m||C.toneMapping===wi&&b.length===0)return!1;if(S=R,R!==null){let x=R.width,y=R.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return v===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=wi,!0},this.hasRenderPass=function(){return v},this.end=function(C,R){C.toneMapping=g,m=!0;let x=o,y=a;for(let E=0;E<b.length;E++){let A=b[E];A.enabled!==!1&&(A.render(C,y,x,R),A.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(p!==C.outputColorSpace||_!==C.toneMapping){p=C.outputColorSpace,_=C.toneMapping,h.defines={},be.getTransfer(p)===Ie&&(h.defines.SRGB_TRANSFER="");let E=b_[_];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(S),C.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var cd=new Gn,hd=new Xi(1,1),ud=new lo(1),fd=new Qr,dd=new Fa,pd=new oo,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),fn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),fn(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),fn(e,n)}}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(hd):r=cd,e.setTexture2D(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(ud):r=pd,e.setTextureCube(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function W_(i){switch(i){case 5126:return T_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(i,t){i.uniform1fv(this.addr,t)}function q_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Y_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Z_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function J_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function Q_(i,t){i.uniform2iv(this.addr,t)}function tx(i,t){i.uniform3iv(this.addr,t)}function ex(i,t){i.uniform4iv(this.addr,t)}function nx(i,t){i.uniform1uiv(this.addr,t)}function ix(i,t){i.uniform2uiv(this.addr,t)}function sx(i,t){i.uniform3uiv(this.addr,t)}function rx(i,t){i.uniform4uiv(this.addr,t)}function ox(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ql(hd):o=cd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ax(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function lx(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ql(ud):o=pd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function cx(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fd,r[o])}function hx(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return K_;case 35676:return $_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hx(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function ux(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yf(e,c===void 0?new Ah(a,i,t):new Rh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ch(a),Yf(e,h)),e=h}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ux(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fx=37297,dx=0;function px(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new ee;function mx(i){be._getMatrix(Jf,be.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(t),a)}else return r}function gx(i,t){let e=mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _x={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[Co]:"Neutral",[nh]:"Custom"};function xx(i,t){let e=_x[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new N;function yx(){be.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function vx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bo(i){return i!==""}function $f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(bx,Ex)}function Ex(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(Tx,wx)}function wx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ax={[ws]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Rx(i){return Ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[Er]:"ENVMAP_MODE_REFRACTION"};function Px(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[$c]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function Lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Dx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Px(e),h=Lx(e),d=Mx(e),f=vx(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(_=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?fe.tonemapping_pars_fragment:"",e.toneMapping!==wi?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,gx("linearToOutputTexel",e.outputColorSpace),yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Ph(o),o=$f(o,e),o=jf(o,e),a=Ph(a),a=$f(a,e),a=jf(a,e),o=Qf(o),a=Qf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+o,b=g+m+a,v=Zf(s,s.VERTEX_SHADER,S),C=Zf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",M=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(C)||"",P=L.trim(),U=M.trim(),B=D.trim(),z=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,C);else{let G=Kf(s,v,"vertex"),$=Kf(s,C,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+G+`
`+$)}else P!==""?Yt("WebGLProgram: Program Info Log:",P):(U===""||B==="")&&(J=!1);J&&(A.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(v),s.deleteShader(C),x=new wr(s,p),y=Sx(s,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,fx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=C,this}var Nx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};function Ux(i){return i===fs||i===Uo||i===Fo}function Fx(i,t,e,n,s,r){let o=new ar,a=new Ih,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,E,A,L,M){let D=A.fog,P=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,B),J=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=$!==void 0?$.length:0,Tt=0;P.morphAttributes.position!==void 0&&(Tt=1),P.morphAttributes.normal!==void 0&&(Tt=2),P.morphAttributes.color!==void 0&&(Tt=3);let Ut,K,pt,It;if(J){let wt=Ri[J];Ut=wt.vertexShader,K=wt.fragmentShader}else{Ut=x.vertexShader,K=x.fragmentShader;let wt=a.getVertexShaderStage(x),De=a.getFragmentShaderStage(x);a.update(x,wt,De),pt=wt.id,It=De.id}let zt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Vt=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,Wt=!!x.map,oe=!!x.matcap,ot=!!z,X=ot&&z.isPMREMTexture===!0,j=!!x.aoMap,tt=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Qt=!!x.displacementMap,Ht=!!x.emissiveMap,_e=!!x.metalnessMap,Me=!!x.roughnessMap,Ae=x.anisotropy>0,H=x.clearcoat>0,nn=x.diffuseRoughness>0,pe=x.dispersion>0,Be=x.retroreflectivity>0,vt=x.iridescence>0,Ke=x.sheen>0,qt=x.transmission>0,te=Ae&&!!x.anisotropyMap,I=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,q=H&&!!x.clearcoatRoughnessMap,ct=nn&&!!x.diffuseRoughnessMap,rt=vt&&!!x.iridescenceMap,gt=vt&&!!x.iridescenceThicknessMap,St=Ke&&!!x.sheenColorMap,et=Ke&&!!x.sheenRoughnessMap,nt=!!x.specularMap,xt=!!x.specularColorMap,F=!!x.specularIntensityMap,it=qt&&!!x.transmissionMap,Q=qt&&!!x.thicknessMap,yt=!!x.gradientMap,dt=!!x.alphaMap,_t=x.alphaTest>0,Gt=!!x.alphaHash,ue=!!x.extensions,ht=wi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Xt=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ae={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:K,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&L.instanceColor!==null,instancingMorph:Vt&&L.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:oe,envMap:ot,envMapMode:ot&&z.mapping,envMapPMREM:X,envMapMaxLod:X?Xt.length-1:null,envMapSize:X?Xt[0].width:null,aoMap:j,lightMap:tt,bumpMap:ft,normalMap:ut,displacementMap:Qt,emissiveMap:Ht,normalMapObjectSpace:ut&&x.normalMapType===xf,normalMapTangentSpace:ut&&x.normalMapType===Yl,packedNormalMap:ut&&x.normalMapType===Yl&&Ux(x.normalMap.format),metalnessMap:_e,roughnessMap:Me,anisotropy:Ae,anisotropyMap:te,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:nn,diffuseRoughnessMap:ct,dispersion:pe,retroreflection:Be,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:gt,sheen:Ke,sheenColorMap:St,sheenRoughnessMap:et,specularMap:nt,specularColorMap:xt,specularIntensityMap:F,transmission:qt,transmissionMap:it,thicknessMap:Q,gradientMap:yt,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Gt,combine:x.combine,mapUv:Wt&&f(x.map.channel),aoMapUv:j&&f(x.aoMap.channel),lightMapUv:tt&&f(x.lightMap.channel),bumpMapUv:ft&&f(x.bumpMap.channel),normalMapUv:ut&&f(x.normalMap.channel),displacementMapUv:Qt&&f(x.displacementMap.channel),emissiveMapUv:Ht&&f(x.emissiveMap.channel),metalnessMapUv:_e&&f(x.metalnessMap.channel),roughnessMapUv:Me&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:it&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||Ae),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Wt||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Tt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:M.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tn,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ue&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)y.push(E),y.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let y=d[x.type],E;if(y){let A=Ri[y];E=Uf.clone(A.uniforms)}else E=x.uniforms;return E}function b(x,y){let E=u.get(y);return E!==void 0?++E.usedTimes:(E=new Dx(i,y,x,s),c.push(E),u.set(y,E)),E}function v(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:R}}function Ox(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,f,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let b=a(d,f,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,_,m,g){let S=a(d,f,p,_,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(d,f){e.length>1&&e.sort(d||Bx),n.length>1&&n.sort(f||ed),s.length>1&&s.sort(f||ed)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wx(i){let t=new Hx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ce,o=new ce;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,S=0,b=0,v=0,C=0,R=0,x=0,y=0,E=0,A=0;c.sort(Vx);for(let M=0,D=c.length;M<D;M++){let P=c[M],U=P.color,B=P.intensity,z=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===fs?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);A++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,st=e.get(P);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=J;let Tt=$.getViewportCount();for(let Ut=0;Ut<Tt;Ut++)n.sunShadowMatrix[_+Ut]=$.getMatrix(Ut),n.sunShadowCascade[_+Ut]=$._cascadeData[Ut];_+=Tt,p++}n.sun[f]=G,f++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,st=e.get(P);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[S]=G;let $=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[S]=$.matrix,P.castShadow){let st=e.get(P);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,n.spotShadow[S]=st,n.spotShadowMap[S]=J,x++}S++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=G,b++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let $=P.shadow,st=e.get(P);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,st.shadowCameraNear=$.camera.near,st.shadowCameraFar=$.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,R++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[v]=G,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==S||L.rectAreaLength!==b||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==C||L.numPointShadows!==R||L.numSpotShadows!==x||L.numSpotMaps!==y||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=S,L.rectAreaLength=b,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=C,L.numPointShadows=R,L.numSpotShadows=x,L.numSpotMaps=y,L.numLightProbes=A,n.version=Gx++)}function l(c,u){let h=0,d=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let v=c[S];if(v.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(v.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function id(i){let t=new Wx(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new id(i),t.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`,Zx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Jx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],sd=new ce,Oo=new N,wh=new N;function Kx(i,t,e){let n=new is,s=new lt,r=new lt,o=new Xe,a=new Za,l=new Ja,c={},u=e.maxTextureSize,h={[us]:Mn,[Mn]:us,[Tn]:Tn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(R,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Zu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),M=i.state;M.setBlending(As),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=R.length;P<U;P++){let B=R[P],z=B.shadow;if(z===void 0){Yt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Sr){if(B.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new jn(s.x,s.y,{format:fs,type:xi,minFilter:En,magFilter:En,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Xi(s.x,s.y,oi),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn}else B.isPointLight?(z.map=new zo(s.x),z.map.depthTexture=new lo(s.x,_i)):(z.map=new jn(s.x,s.y),z.map.depthTexture=new Xi(s.x,s.y,_i)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Vi,this.type===ws?(z.map.depthTexture.compareFunction=G?fh:uh,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,y);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Tt=0;Tt<$;Tt++){let Ut=z.getCamera(Tt);if(B.isPointLight){let K=z.camera,pt=z.matrix,It=B.distance||K.far;It!==K.far&&(K.far=It,K.updateProjectionMatrix()),Oo.setFromMatrixPosition(B.matrixWorld),K.position.copy(Oo),wh.copy(K.position),wh.add(Zx[Tt]),K.up.copy(Jx[Tt]),K.lookAt(wh),K.updateMatrixWorld(),pt.makeTranslation(-Oo.x,-Oo.y,-Oo.z),sd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sd,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(Tt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),M.viewport(o)}n=z.getFrustum(Tt),v(x,y,Ut,B,st,this.type)}z.isPointLightShadow!==!0&&this.type===Sr&&S(z,y),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,L)};function S(R,x){let y=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new jn(s.x,s.y,{format:fs,type:xi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function b(R,x,y,E){let A=null,L=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let M=A.uuid,D=x.uuid,P=c[M];P===void 0&&(P={},c[M]=P);let U=P[D];U===void 0&&(U=A.clone(),P[D]=U,x.addEventListener("dispose",C)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,E===Sr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let M=i.properties.get(A);M.light=y}return A}function v(R,x,y,E,A,L){if(R.visible===!1)return;if(R.layers.test(A)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===Sr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);let P=t.update(R),U=R.material;if(Array.isArray(U)){let B=P.groups;for(let z=0,J=B.length;z<J;z++){let G=B[z],$=U[G.materialIndex];if($&&$.visible){let st=b(R,$,E,L);R.onBeforeShadow(i,R,x,y,P,st,G),i.renderBufferDirect(y,null,P,st,R,G),R.onAfterShadow(i,R,x,y,P,st,G)}}}else if(U.visible){let B=b(R,U,E,L);R.onBeforeShadow(i,R,x,y,P,B,null),i.renderBufferDirect(y,null,P,B,R,null),R.onAfterShadow(i,R,x,y,P,B,null)}}let D=R.children;for(let P=0,U=D.length;P<U;P++)v(D[P],x,y,E,A,L)}function C(R){R.target.removeEventListener("dispose",C);for(let y in c){let E=c[y],A=R.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function $x(i,t){function e(){let F=!1,it=new Xe,Q=null,yt=new Xe(0,0,0,0);return{setMask:function(dt){Q!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){F=dt},setClear:function(dt,_t,Gt,ue,ht){ht===!0&&(dt*=ue,_t*=ue,Gt*=ue),it.set(dt,_t,Gt,ue),yt.equals(it)===!1&&(i.clearColor(dt,_t,Gt,ue),yt.copy(it))},reset:function(){F=!1,Q=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,Q=null,yt=null,dt=null;return{setReversed:function(_t){if(it!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;let ue=dt;dt=null,this.setClear(ue)}},getReversed:function(){return it},setTest:function(_t){_t?Et(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!F&&(i.depthMask(_t),Q=_t)},setFunc:function(_t){if(it&&(_t=Rf[_t]),yt!==_t){switch(_t){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=_t}},setLocked:function(_t){F=_t},setClear:function(_t){dt!==_t&&(dt=_t,it&&(_t=1-_t),i.clearDepth(_t))},reset:function(){F=!1,Q=null,yt=null,dt=null,it=!1}}}function s(){let F=!1,it=null,Q=null,yt=null,dt=null,_t=null,Gt=null,ue=null,ht=null;return{setTest:function(Xt){F||(Xt?Et(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!F&&(i.stencilMask(Xt),it=Xt)},setFunc:function(Xt,ae,wt){(Q!==Xt||yt!==ae||dt!==wt)&&(i.stencilFunc(Xt,ae,wt),Q=Xt,yt=ae,dt=wt)},setOp:function(Xt,ae,wt){(_t!==Xt||Gt!==ae||ue!==wt)&&(i.stencilOp(Xt,ae,wt),_t=Xt,Gt=ae,ue=wt)},setLocked:function(Xt){F=Xt},setClear:function(Xt){ht!==Xt&&(i.clearStencil(Xt),ht=Xt)},reset:function(){F=!1,it=null,Q=null,yt=null,dt=null,_t=null,Gt=null,ue=null,ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,S=null,b=null,v=null,C=null,R=null,x=null,y=new At(0,0,0),E=0,A=!1,L=null,M=null,D=null,P=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=J>=2);let $=null,st={},Tt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),K=new Xe().fromArray(Tt),pt=new Xe().fromArray(Ut);function It(F,it,Q,yt){let dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(F,_t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Q;Gt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}let zt={};zt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(i.DEPTH_TEST),o.setFunc(er),ft(!1),ut(qc),Et(i.CULL_FACE),j(As);function Et(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Vt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ue(F,it){return d[F]!==it?(i.bindFramebuffer(F,it),d[F]=it,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Wt(F,it){let Q=p,yt=!1;if(F){Q=f.get(it),Q===void 0&&(Q=[],f.set(it,Q));let dt=F.textures;if(Q.length!==dt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Gt=dt.length;_t<Gt;_t++)Q[_t]=i.COLOR_ATTACHMENT0+_t;Q.length=dt.length,yt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,yt=!0);yt&&i.drawBuffers(Q)}function oe(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ot={[Rs]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};ot[ju]=i.MIN,ot[Qu]=i.MAX;let X={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function j(F,it,Q,yt,dt,_t,Gt,ue,ht,Xt){if(F===As){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(Et(i.BLEND),m=!0),F!==Ju){if(F!==g||Xt!==A){if((S!==Rs||C!==Rs)&&(i.blendEquation(i.FUNC_ADD),S=Rs,C=Rs),Xt)switch(F){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}b=null,v=null,R=null,x=null,y.set(0,0,0),E=0,g=F,A=Xt}return}dt=dt||it,_t=_t||Q,Gt=Gt||yt,(it!==S||dt!==C)&&(i.blendEquationSeparate(ot[it],ot[dt]),S=it,C=dt),(Q!==b||yt!==v||_t!==R||Gt!==x)&&(i.blendFuncSeparate(X[Q],X[yt],X[_t],X[Gt]),b=Q,v=yt,R=_t,x=Gt),(ue.equals(y)===!1||ht!==E)&&(i.blendColor(ue.r,ue.g,ue.b,ht),y.copy(ue),E=ht),g=F,A=!1}function tt(F,it){F.side===Tn?Vt(i.CULL_FACE):Et(i.CULL_FACE);let Q=F.side===Mn;it&&(Q=!Q),ft(Q),F.blending===br&&F.transparent===!1?j(As):j(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;a.setTest(yt),yt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ht(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function ut(F){F!==qu?(Et(i.CULL_FACE),F!==M&&(F===qc?i.cullFace(i.BACK):F===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),M=F}function Qt(F){F!==D&&(z&&i.lineWidth(F),D=F)}function Ht(F,it,Q){F?(Et(i.POLYGON_OFFSET_FILL),(P!==it||U!==Q)&&(P=it,U=Q,o.getReversed()&&(it=-it,Q=-Q),i.polygonOffset(it,Q))):Vt(i.POLYGON_OFFSET_FILL)}function _e(F){F?Et(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Me(F){F===void 0&&(F=i.TEXTURE0+B-1),$!==F&&(i.activeTexture(F),$=F)}function Ae(F,it,Q){Q===void 0&&($===null?Q=i.TEXTURE0+B-1:Q=$);let yt=st[Q];yt===void 0&&(yt={type:void 0,texture:void 0},st[Q]=yt),(yt.type!==F||yt.texture!==it)&&($!==Q&&(i.activeTexture(Q),$=Q),i.bindTexture(F,it||zt[F]),yt.type=F,yt.texture=it)}function H(){let F=st[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Be(){try{i.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function vt(){try{i.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function te(){try{i.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function I(){try{i.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function q(){try{i.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ct(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function rt(F,it){h[F]!==it&&(i.pixelStorei(F,it),h[F]=it)}function gt(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function St(F){pt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),pt.copy(F))}function et(F,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let yt=Q.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,yt,yt),Q.set(F,yt))}function nt(F,it,Q){let dt=c.get(it).get(F);l[dt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,Q),l[dt]=Q)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,st={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,S=null,b=null,v=null,C=null,R=null,x=null,y=new At(0,0,0),E=0,A=!1,L=null,M=null,D=null,P=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:Vt,bindFramebuffer:Ue,drawBuffers:Wt,useProgram:oe,setBlending:j,setMaterial:tt,setFlipSided:ft,setCullFace:ut,setLineWidth:Qt,setPolygonOffset:Ht,setScissorTest:_e,activeTexture:Me,bindTexture:Ae,unbindTexture:H,compressedTexImage2D:nn,compressedTexImage3D:pe,texImage2D:T,texImage3D:q,pixelStorei:rt,getParameter:ct,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:te,texStorage3D:I,texSubImage2D:Be,texSubImage3D:vt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:qt,scissor:gt,viewport:St,reset:xt}}function jx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):$r("canvas")}function S(I,T,q){let ct=1,rt=te(I);if((rt.width>q||rt.height>q)&&(ct=q/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let gt=Math.floor(ct*rt.width),St=Math.floor(ct*rt.height);d===void 0&&(d=g(gt,St));let et=T?g(gt,St):d;return et.width=gt,et.height=St,et.getContext("2d").drawImage(I,0,0,gt,St),Yt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+St+")."),et}else return"data"in I&&Yt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function b(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,T,q,ct,rt,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&St&&(et=St.R16_EXT),q===i.SHORT&&St&&(et=St.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),T===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&St&&(et=St.RG16_EXT),q===i.SHORT&&St&&(et=St.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&St&&(et=St.RGB16_EXT),q===i.SHORT&&St&&(et=St.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let nt=gt?Kr:be.getTransfer(rt);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=nt===Ie?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&St&&(et=St.RGBA16_EXT),q===i.SHORT&&St&&(et=St.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(I,T){let q;return I?T===null||T===_i||T===Ps?q=i.DEPTH24_STENCIL8:T===oi?q=i.DEPTH32F_STENCIL8:T===Tr&&(q=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_i||T===Ps?q=i.DEPTH_COMPONENT24:T===oi?q=i.DEPTH_COMPONENT32F:T===Tr&&(q=i.DEPTH_COMPONENT16),q}function y(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),_.register(I,T,T)}function A(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function L(I){D(I.target)}function M(I){P(I.target)}function D(I){I.removeEventListener("dispose",L),A(I),B(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",M),A(I),J(I)}function U(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):D(T))}p.clear(),h.clear()}function B(I){let T=n.get(I);if(T.__webglInit===void 0)return;let q=I.source,ct=f.get(q);if(ct){let rt=ct[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&z(I),Object.keys(ct).length===0&&f.delete(q)}n.remove(I)}function z(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let q=I.source,ct=f.get(q);delete ct[T.__cacheKey],o.memory.textures--}function J(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&D(q),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let gt=0;gt<T.__webglFramebuffer[rt].length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][gt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=I.textures;for(let rt=0,gt=ct.length;rt<gt;rt++){let St=n.get(ct[rt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(I)}let G=0;function $(){G=0}function st(){return G}function Tt(I){G=I}function Ut(){let I=G;return I>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pt(I,T){let q=n.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let ct=I.image;if(ct===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(q,I,T);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function It(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){tt(q,I,T);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function zt(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){tt(q,I,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function Et(I,T){let q=n.get(I);if(I.version>0&&q.__version!==I.version){ft(q,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let Vt={[nr]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Ue={[xn]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Wt={[Mf]:i.NEVER,[dh]:i.ALWAYS,[vf]:i.LESS,[uh]:i.LEQUAL,[Sf]:i.EQUAL,[fh]:i.GEQUAL,[bf]:i.GREATER,[Ef]:i.NOTEQUAL};function oe(I,T){if(T.type===oi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===En||T.magFilter===cl||T.magFilter===Po||T.magFilter===gi||T.minFilter===En||T.minFilter===cl||T.minFilter===Po||T.minFilter===gi)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Vt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Vt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Vt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ue[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ue[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Po&&T.minFilter!==gi||T.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ot(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),E(T));let ct=T.source,rt=f.get(ct);rt===void 0&&(rt={},f.set(ct,rt));let gt=K(T);if(gt!==I.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[gt].usedTimes++;let St=rt[I.__cacheKey];St!==void 0&&(rt[I.__cacheKey].usedTimes--,St.usedTimes===0&&z(T)),I.__cacheKey=gt,I.__webglTexture=rt[gt].texture}return q}function X(I,T,q){return Math.floor(Math.floor(I/q)/T)}function j(I,T,q,ct){let gt=I.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,ct,T.data);else{gt.sort((F,it)=>F.start-it.start);let St=0;for(let F=1;F<gt.length;F++){let it=gt[St],Q=gt[F],yt=it.start+it.count,dt=X(Q.start,T.width,4),_t=X(it.start,T.width,4);Q.start<=yt+1&&dt===_t&&X(Q.start+Q.count-1,T.width,4)===dt?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++St,gt[St]=Q)}gt.length=St+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,it=gt.length;F<it;F++){let Q=gt[F],yt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),_t=yt%T.width,Gt=Math.floor(yt/T.width),ue=dt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Gt,ue,ht,q,ct,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function tt(I,T,q){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=ot(I,T),gt=T.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+q);let St=n.get(gt);if(gt.version!==St.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=be.getPrimaries(be.workingColorSpace),Xt=T.colorSpace===Yi?null:be.getPrimaries(T.colorSpace),ae=T.colorSpace===Yi||ht===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=S(T.image,!1,s.maxTextureSize);nt=qt(T,nt);let xt=r.convert(T.format,T.colorSpace),F=r.convert(T.type),it=R(T.internalFormat,xt,F,T.normalized,T.colorSpace,T.isVideoTexture);oe(ct,T);let Q,yt=T.mipmaps,dt=T.isVideoTexture!==!0,_t=St.__version===void 0||rt===!0,Gt=gt.dataReady,ue=y(T,nt);if(T.isDepthTexture)it=x(T.format===qi,T.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,F,null));else if(T.isDataTexture)if(yt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,it,yt[0].width,yt[0].height);for(let ht=0,Xt=yt.length;ht<Xt;ht++)Q=yt[ht],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,F,Q.data):e.texImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,xt,F,Q.data);T.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,ue,it,nt.width,nt.height),Gt&&j(T,nt,xt,F)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,xt,F,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,it,yt[0].width,yt[0].height,nt.depth);for(let ht=0,Xt=yt.length;ht<Xt;ht++)if(Q=yt[ht],T.format!==yi)if(xt!==null)if(dt){if(Gt)if(T.layerUpdates.size>0){let ae=Eh(Q.width,Q.height,T.format,T.type);for(let wt of T.layerUpdates){let De=Q.data.subarray(wt*ae/Q.data.BYTES_PER_ELEMENT,(wt+1)*ae/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,wt,Q.width,Q.height,1,xt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,nt.depth,xt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,it,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,nt.depth,xt,F,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,it,Q.width,Q.height,nt.depth,0,xt,F,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,it,yt[0].width,yt[0].height);for(let ht=0,Xt=yt.length;ht<Xt;ht++)Q=yt[ht],T.format!==yi?xt!==null?dt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,Q.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,xt,F,Q.data):e.texImage2D(i.TEXTURE_2D,ht,it,Q.width,Q.height,0,xt,F,Q.data)}else if(T.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,it,nt.width,nt.height,nt.depth),Gt)if(T.layerUpdates.size>0){let ht=Eh(nt.width,nt.height,T.format,T.type);for(let Xt of T.layerUpdates){let ae=nt.data.subarray(Xt*ht/nt.data.BYTES_PER_ELEMENT,(Xt+1)*ht/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,nt.width,nt.height,1,xt,F,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,F,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,xt,F,nt.data);else if(T.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,ue,it,nt.width,nt.height,nt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,F,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,xt,F,nt.data);else if(T.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,ue,it,nt.width,nt.height);else{let ht=nt.width,Xt=nt.height;for(let ae=0;ae<ue;ae++)e.texImage2D(i.TEXTURE_2D,ae,it,ht,Xt,0,xt,F,null),ht>>=1,Xt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),nt.parentNode!==ht){ht.appendChild(nt),h.add(T),ht.onpaint=Xt=>{let ae=Xt.changedElements;for(let wt of h)ae.includes(wt.image)&&(wt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let ae=i.RGBA,wt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,wt,De,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(dt&&_t){let ht=te(yt[0]);e.texStorage2D(i.TEXTURE_2D,ue,it,ht.width,ht.height)}for(let ht=0,Xt=yt.length;ht<Xt;ht++)Q=yt[ht],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt,F,Q):e.texImage2D(i.TEXTURE_2D,ht,it,xt,F,Q);T.generateMipmaps=!1}else if(dt){if(_t){let ht=te(nt);e.texStorage2D(i.TEXTURE_2D,ue,it,ht.width,ht.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,F,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,xt,F,nt);b(T)&&T.mipmapsAutoUpdate===!0&&v(ct),St.__version=gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ft(I,T,q){if(T.image.length!==6)return;let ct=ot(I,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let gt=n.get(rt);if(rt.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let St=be.getPrimaries(be.workingColorSpace),et=T.colorSpace===Yi?null:be.getPrimaries(T.colorSpace),nt=T.colorSpace===Yi||St===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,it=[];for(let wt=0;wt<6;wt++)!xt&&!F?it[wt]=S(T.image[wt],!0,s.maxCubemapSize):it[wt]=F?T.image[wt].image:T.image[wt],it[wt]=qt(T,it[wt]);let Q=it[0],yt=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),_t=R(T.internalFormat,yt,dt,T.normalized,T.colorSpace),Gt=T.isVideoTexture!==!0,ue=gt.__version===void 0||ct===!0,ht=rt.dataReady,Xt=y(T,Q);oe(i.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(_t=x(T.format===qi,T.type),ue)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,Q.width,Q.height,0,yt,dt,null)}else if(xt){Gt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,_t,Q.width,Q.height);for(let wt=0;wt<6;wt++){ae=it[wt].mipmaps;for(let De=0;De<ae.length;De++){let mn=ae[De];T.format!==yi?yt!==null?Gt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De,0,0,mn.width,mn.height,yt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De,_t,mn.width,mn.height,0,mn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De,0,0,mn.width,mn.height,yt,dt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De,_t,mn.width,mn.height,0,yt,dt,mn.data)}}}else{if(ae=T.mipmaps,Gt&&ue){ae.length>0&&Xt++;let wt=te(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(F){Gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,it[wt].width,it[wt].height,yt,dt,it[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,it[wt].width,it[wt].height,0,yt,dt,it[wt].data);for(let De=0;De<ae.length;De++){let Ki=ae[De].image[wt].image;Gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De+1,0,0,Ki.width,Ki.height,yt,dt,Ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De+1,_t,Ki.width,Ki.height,0,yt,dt,Ki.data)}}else{Gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,yt,dt,it[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,yt,dt,it[wt]);for(let De=0;De<ae.length;De++){let mn=ae[De];Gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De+1,0,0,yt,dt,mn.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,De+1,_t,yt,dt,mn.image[wt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),gt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ut(I,T,q,ct,rt,gt){let St=r.convert(q.format,q.colorSpace),et=r.convert(q.type),nt=R(q.internalFormat,St,et,q.normalized,q.colorSpace),xt=n.get(T),F=n.get(q);if(F.__renderTarget=T,!xt.__hasExternalTextures){let it=Math.max(1,T.width>>gt),Q=Math.max(1,T.height>>gt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,nt,it,Q,T.depth,0,St,et,null):e.texImage2D(rt,gt,nt,it,Q,0,St,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,F.__webglTexture,0,Be(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,F.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ct=T.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,gt=x(T.stencilBuffer,rt),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),gt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let ct=T.textures;for(let rt=0;rt<ct.length;rt++){let gt=ct[rt],St=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),nt=R(gt.internalFormat,St,et,gt.normalized,gt.colorSpace);vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),nt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(I,T,q){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let gt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),ct?Et(T.depthTexture,0):pt(T.depthTexture,0);let St=rt.__webglTexture,et=Be(T),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=T.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,St,0);else if(T.depthTexture.format===qi)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,nt,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(I){let T=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=ct}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)Ht(T.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?Ht(T.__webglFramebuffer[0],I,0):Ht(T.__webglFramebuffer,I,0);else if(q){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[ct],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(I,T,q){let ct=n.get(I);T!==void 0&&ut(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_e(I)}function Ae(I){let T=I.texture,q=n.get(I),ct=n.get(T);I.addEventListener("dispose",M),E(I);let rt=I.textures,gt=I.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),gt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[et][nt]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(St)for(let et=0,nt=rt.length;et<nt;et++){let xt=n.get(rt[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let nt=rt[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let xt=r.convert(nt.format,nt.colorSpace),F=r.convert(nt.type),it=R(nt.internalFormat,xt,F,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),Q=Be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,it,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),oe(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)ut(q.__webglFramebuffer[et][nt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else ut(q.__webglFramebuffer[et],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let et=0,nt=rt.length;et<nt;et++){let xt=rt[et],F=n.get(xt),it=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,F.__webglTexture),oe(it,xt),ut(q.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+et,it,0),b(xt)&&v(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),oe(et,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)ut(q.__webglFramebuffer[nt],I,T,i.COLOR_ATTACHMENT0,et,nt);else ut(q.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,et,0);b(T)?v(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&_e(I)}function H(I){let T=I.textures;for(let q=0,ct=T.length;q<ct;q++){let rt=T[q];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let gt=C(I),St=n.get(rt).__webglTexture;e.bindTexture(gt,St),v(gt),e.unbindTexture()}}}let nn=[];function pe(I){if(I.samples>0){if(vt(I)===!1){let T=I.textures,q=I.width,ct=I.height,rt=i.COLOR_BUFFER_BIT,gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),et=T.length>1;if(et)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let F=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,rt,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let F=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Be(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function qt(I,T){let q=I.colorSpace,ct=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Jr&&q!==Yi&&(be.getTransfer(q)===Ie?(ct!==yi||rt!==qn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),T}function te(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=Tt,this.setTexture2D=pt,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=Et,this.rebindTextures=Me,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=vt,this.dispose=U}function Qx(i,t){function e(n,s=Yi){let r,o=be.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===oh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===yi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Io||n===Lo||n===Do||n===No)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===Sl||n===bl||n===El||n===Tl||n===Uo||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===Sl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Fo||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Dh,g={},S=e.getContextAttributes(),b=null,v=null,C=[],R=[],x=new lt,y=null,E=null,A=new Nn;A.viewport=new Xe;let L=new Nn;L.viewport=new Xe;let M=[A,L],D=new ol,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pt=C[K];return pt===void 0&&(pt=new lr,C[K]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(K){let pt=C[K];return pt===void 0&&(pt=new lr,C[K]=pt),pt.getGripSpace()},this.getHand=function(K){let pt=C[K];return pt===void 0&&(pt=new lr,C[K]=pt),pt.getHandSpace()};function B(K){let pt=R.indexOf(K.inputSource);if(pt===-1)return;let It=C[pt];It!==void 0&&(It.update(K.inputSource,K.frame,c||o),It.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let K=0;K<C.length;K++){let pt=R[K];pt!==null&&(R[K]=null,C[K].disconnect(pt))}P=null,U=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(b),f=null,d=null,h=null,s=null,v=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,Et=null;S.depth&&(Et=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=S.stencil?qi:Vi,zt=S.stencil?Ps:_i);let Vt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new jn(d.textureWidth,d.textureHeight,{format:yi,type:qn,depthTexture:new Xi(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let It={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new jn(f.framebufferWidth,f.framebufferHeight,{format:yi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(K){for(let pt=0;pt<K.removed.length;pt++){let It=K.removed[pt],zt=R.indexOf(It);zt>=0&&(R[zt]=null,C[zt].disconnect(It))}for(let pt=0;pt<K.added.length;pt++){let It=K.added[pt],zt=R.indexOf(It);if(zt===-1){for(let Vt=0;Vt<C.length;Vt++)if(Vt>=R.length){R.push(It),zt=Vt;break}else if(R[Vt]===null){R[Vt]=It,zt=Vt;break}if(zt===-1)break}let Et=C[zt];Et&&Et.connect(It)}}function G(K,pt){pt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pt=K.near,It=K.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),D.near=L.near=A.near=pt,D.far=L.far=A.far=It,(P!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,U=D.far),D.layers.mask=K.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let zt=K.parent,Et=D.cameras;G(D,zt);for(let Vt=0;Vt<Et.length;Vt++)G(Et[Vt],zt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),$(K,D,zt)};function $(K,pt,It){It===null?K.matrix.copy(pt.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(pt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pt.projectionMatrix),K.projectionMatrixInverse.copy(pt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=rr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return g[K]};let st=null;function Tt(K,pt){if(u=pt.getViewerPose(c||o),p=pt,u!==null){let It=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;It.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let Wt=0;Wt<It.length;Wt++){let oe=It[Wt],ot=null;if(f!==null)ot=f.getViewport(oe);else{let j=h.getViewSubImage(d,oe);ot=j.viewport,Wt===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let X=M[Wt];X===void 0&&(X=new Nn,X.layers.enable(Wt),X.viewport=new Xe,M[Wt]=X),X.matrix.fromArray(oe.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(oe.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ot.x,ot.y,ot.width,ot.height),Wt===0&&(D.matrix.copy(X.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(X)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Wt=h.getDepthInformation(It[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Wt=0;Wt<It.length;Wt++){let oe=It[Wt].camera;if(oe){let ot=g[oe];ot||(ot=new co,g[oe]=ot);let X=h.getCameraImage(oe);ot.sourceTexture=X}}}}for(let It=0;It<C.length;It++){let zt=R[It],Et=C[It];zt!==null&&Et!==void 0&&Et.update(zt,pt,c||o)}st&&st(K,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let Ut=new rd;Ut.setAnimationLoop(Tt),this.setAnimationLoop=function(K){st=K},this.dispose=function(){}}},n1=new ce,md=new ee;md.set(-1,0,0,0,1,0,0,0,1);function i1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,v=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,t,e,n){let s={},r={};function o(S,b){let v=b.program;n.uniformBlockBinding(S,v,s[S.id])}function a(S,b){let v=s[S.id];v===void 0&&(p(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(S,C);let R=t.render.frame;r[S.id]!==R&&(c(S),r[S.id]=R)}function l(S){let b=i.createBuffer(),v=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,x=v.length;R<x;R++){let y=v[R];if(Array.isArray(y))for(let E=0,A=y.length;E<A;E++)u(y[E],R,E,C);else u(y,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,b,v,C){if(d(S,b,v,C)===!0){let R=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let E=0;E<x.length;E++){let A=x[E],L=_(A,!0);h(A,S.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,S.__data)}}function h(S,b,v){typeof S=="number"||typeof S=="boolean"?b[v]=S:S.isMatrix3?(b[v]=S.elements[0],b[v+1]=S.elements[1],b[v+2]=S.elements[2],b[v+3]=0,b[v+4]=S.elements[3],b[v+5]=S.elements[4],b[v+6]=S.elements[5],b[v+7]=0,b[v+8]=S.elements[6],b[v+9]=S.elements[7],b[v+10]=S.elements[8],b[v+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-v),v):S.toArray(b,v)}function d(S,b,v,C){let R=S.value,x=b+"_"+v;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);let y=C[x],E=!1;for(let A=0;A<R.length;A++)f(R[A],y,A)===!0&&(E=!0);return E}return f(R,C,x)}function f(S,b,v){if(b[v]===void 0)return typeof S=="number"||typeof S=="boolean"?b[v]=S:ArrayBuffer.isView(S)?b[v]=S.slice():b[v]=S.clone(),!0;{let C=b[v];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function p(S){let b=S.uniforms,v=0,C=16;for(let x=0,y=b.length;x<y;x++){let E=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,L=E.length;A<L;A++){let M=E[A],D=Array.isArray(M.value)?M.value:[M.value],P=Array.isArray(b[x])||Array.isArray(M.value),U=v;for(let z=0,J=D.length;z<J;z++){let G=D[z],$=_(G,P),st=v%C,Tt=st%$.boundary,Ut=st+Tt;v+=Tt,Ut!==0&&C-Ut<$.storage&&(v+=C-Ut),z===0&&(U=v),v+=$.storage}let B=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new B((v-U)/Float32Array.BYTES_PER_ELEMENT),M.__offset=U}}let R=v%C;return R>0&&(v+=C-R),S.__size=v,S.__cache={},this}function _(S,b){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(S){let b=S.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function o1(){return Ai===null&&(Ai=new so(r1,16,16,fs,xi),Ai.name="DFG_LUT",Ai.minFilter=En,Ai.magFilter=En,Ai.wrapS=bi,Ai.wrapT=bi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var $l=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([gl,ml,pl]),g=new Set([qn,_i,Tr,Ps,ul,fl]),S=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},C=null,R=null,x=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,M=null,D=null,P=null,U=null;this._outputColorSpace=Hn;let B=0,z=0,J=null,G=-1,$=null,st=new Xe,Tt=new Xe,Ut=null,K=new At(0),pt=0,It=e.width,zt=e.height,Et=1,Vt=null,Ue=null,Wt=new Xe(0,0,It,zt),oe=new Xe(0,0,It,zt),ot=!1,X=new is,j=new Oa,tt=!1,ft=!1,ut=new ce,Qt=new N,Ht=new Xe,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ae(){return J===null?Et:1}let H=n;function nn(w,O){return e.getContext(w,O)}let pe,Be,vt,Ke,qt,te,I,T,q,ct,rt,gt,St,et,nt,xt,F,it,Q,yt,dt,_t,Gt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let O="webgl2";if(H=nn(O,w),H===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Kt("WebGLRenderer: "+w.message),w}function ue(){pe=new __(H),pe.init(),dt=new Qx(H,pe),Be=new o_(H,pe,t,dt),vt=new $x(H,pe),Be.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),D=H.createFramebuffer(),P=H.createFramebuffer(),U=H.createFramebuffer(),Ke=new M_(H),qt=new Ox,te=new jx(H,pe,vt,qt,Be,dt,Ke),I=new g_(A),T=new S0(H),_t=new s_(H,T),q=new x_(H,T,Ke,_t),ct=new S_(H,q,T,_t,Ke),it=new v_(H,Be,te),nt=new a_(qt),rt=new Fx(A,I,pe,Be,_t,nt),gt=new i1(A,qt),St=new zx,et=new Xx(pe),F=new i_(A,I,vt,ct,p,l),xt=new Kx(A,ct,Be),Gt=new s1(H,Ke,Be,vt),Q=new r_(H,pe,Ke),yt=new y_(H,pe,Ke),Ke.programs=rt.programs,A.capabilities=Be,A.extensions=pe,A.properties=qt,A.renderLists=St,A.shadowMap=xt,A.state=vt,A.info=Ke}_!==qn&&(E=new E_(_,e.width,e.height,a,s,r));let ht=new Nh(A,H);this.xr=ht,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(w){w!==void 0&&(Et=w,this.setSize(It,zt,!1))},this.getSize=function(w){return w.set(It,zt)},this.setSize=function(w,O,Z=!0){if(ht.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=w,zt=O,e.width=Math.floor(w*Et),e.height=Math.floor(O*Et),Z===!0&&(e.style.width=w+"px",e.style.height=O+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(It*Et,zt*Et).floor()},this.setDrawingBufferSize=function(w,O,Z){It=w,zt=O,Et=Z,e.width=Math.floor(w*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===qn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(Wt)},this.setViewport=function(w,O,Z,V){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,O,Z,V),vt.viewport(st.copy(Wt).multiplyScalar(Ae()).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,O,Z,V){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,O,Z,V),vt.scissor(Tt.copy(oe).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){vt.setScissorTest(ot=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){Ue=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let V=0;if(w){let Y=!1;if(J!==null){let bt=J.texture.format;Y=m.has(bt)}if(Y){let bt=J.texture.type,Nt=g.has(bt),Mt=F.getClearColor(),Ct=F.getClearAlpha(),kt=Mt.r,ie=Mt.g,ve=Mt.b;Nt?(S[0]=kt,S[1]=ie,S[2]=ve,S[3]=Ct,H.clearBufferuiv(H.COLOR,0,S)):(b[0]=kt,b[1]=ie,b[2]=ve,b[3]=Ct,H.clearBufferiv(H.COLOR,0,b))}else V|=H.COLOR_BUFFER_BIT}O&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),M=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),F.dispose(),St.dispose(),et.dispose(),te.dispose(),qt.dispose(),I.dispose(),ct.dispose(),q.dispose(),_t.dispose(),Gt.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Yh),ht.removeEventListener("sessionend",Zh),ms.stop()};function Xt(w){w.preventDefault(),jr("WebGLRenderer: Context Lost."),L=!0}function ae(){jr("WebGLRenderer: Context Restored."),L=!1;let w=Ke.autoReset,O=xt.enabled,Z=xt.autoUpdate,V=xt.needsUpdate,Y=xt.type;ue(),Ke.autoReset=w,xt.enabled=O,xt.autoUpdate=Z,xt.needsUpdate=V,xt.type=Y}function wt(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let O=w.target;O.removeEventListener("dispose",De),mn(O)}function mn(w){Ki(w),qt.remove(w)}function Ki(w){let O=qt.get(w).programs;O!==void 0&&(O.forEach(function(Z){rt.releaseProgram(Z)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,V,Y,bt){O===null&&(O=_e);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=Yd(w,O,Z,V,Y);vt.setMaterial(V,Nt);let Ct=Z.index,kt=1;if(V.wireframe===!0){if(Ct=q.getWireframeAttribute(Z),Ct===void 0)return;kt=2}let ie=Z.drawRange,ve=Z.attributes.position,Ft=ie.start*kt,Se=(ie.start+ie.count)*kt;bt!==null&&(Ft=Math.max(Ft,bt.start*kt),Se=Math.min(Se,(bt.start+bt.count)*kt)),Ct!==null?(Ft=Math.max(Ft,0),Se=Math.min(Se,Ct.count)):ve!=null&&(Ft=Math.max(Ft,0),Se=Math.min(Se,ve.count));let sn=Se-Ft;if(sn<0||sn===1/0)return;_t.setup(Y,V,Mt,Z,Ct);let He,ze=Q;if(Ct!==null&&(He=T.get(Ct),ze=yt,ze.setIndex(He)),Y.isMesh)V.wireframe===!0?(vt.setLineWidth(V.wireframeLinewidth*Ae()),ze.setMode(H.LINES)):ze.setMode(H.TRIANGLES);else if(Y.isLine){let Pn=V.linewidth;Pn===void 0&&(Pn=1),vt.setLineWidth(Pn*Ae()),Y.isLineSegments?ze.setMode(H.LINES):Y.isLineLoop?ze.setMode(H.LINE_LOOP):ze.setMode(H.LINE_STRIP)}else Y.isPoints?ze.setMode(H.POINTS):Y.isSprite&&ze.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Pn=Y._multiDrawStarts,Ot=Y._multiDrawCounts,Bn=Y._multiDrawCount,Ce=Ct?T.get(Ct).bytesPerElement:1,gs=qt.get(V).currentProgram.getUniforms();for(let In=0;In<Bn;In++)gs.setValue(H,"_gl_DrawID",In),ze.render(Pn[In]/Ce,Ot[In])}else if(Y.isInstancedMesh)ze.renderInstances(Ft,sn,Y.count);else if(Z.isInstancedBufferGeometry){let Pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,Pn);ze.renderInstances(Ft,sn,Ot)}else ze.render(Ft,sn)};function qh(w,O,Z,V){M!==null&&w.isNodeMaterial&&M.setObject(V,w),tt===!0&&nt.setState(w,Z,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,Lr(w,O,V),w.side=us,w.needsUpdate=!0,Lr(w,O,V),w.side=Tn):Lr(w,O,V)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),M!==null&&M.renderStart(w,O,Z),R=et.get(Z),R.init(O),y.push(R),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),R.setupLights(),M!==null&&M.updateLights(R.state.lightsArray),ft=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,ft),tt===!0&&nt.setGlobalState(this.clippingPlanes,O),M!==null&&xt.render(R.state.shadowsArray,Z,O);let V=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let Mt=bt[Nt];qh(Mt,Z,O,Y),V.add(Mt)}else qh(bt,Z,O,Y),V.add(bt)}),R=y.pop(),M!==null&&M.renderEnd(),V},this.compileAsync=function(w,O,Z=null){let V=this.compile(w,O,Z);return new Promise(Y=>{function bt(){if(V.forEach(function(Nt){let Ct=qt.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Nt)}),V.size===0){Y(w);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let oc=null;function Xd(w){oc&&oc(w)}function Yh(){ms.stop()}function Zh(){ms.start()}let ms=new rd;ms.setAnimationLoop(Xd),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(w){oc=w,ht.setAnimationLoop(w),w===null?ms.stop():ms.start()},ht.addEventListener("sessionstart",Yh),ht.addEventListener("sessionend",Zh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;M!==null&&M.renderStart(w,O);let Z=ht.enabled===!0&&ht.isPresenting===!0,V=E!==null&&(J===null||Z)&&E.begin(A,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,J),R=et.get(w,y.length),R.init(O),R.state.textureUnits=te.getTextureUnits(),y.push(R),ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?j.setFromArrayCamera(O):X.setFromProjectionMatrix(ut,si,O.reversedDepth),ft=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,ft),C=St.get(w,x.length),C.init(),x.push(C),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&ac(Nt,O,-1/0,A.sortObjects)}ac(w,O,0,A.sortObjects),C.finish(),M!==null&&M.updateLights(R.state.lightsArray),A.sortObjects===!0&&C.sort(Vt,Ue),Me=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Me&&F.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),tt===!0&&nt.beginShadows();let Y=R.state.shadowsArray;if(xt.render(Y,w,O),tt===!0&&nt.endShadows(),(V&&E.hasRenderPass())===!1){let Nt=C.opaque,Mt=C.transmissive;if(R.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(Mt.length>0)for(let kt=0,ie=Ct.length;kt<ie;kt++){let ve=Ct[kt];Kh(Nt,Mt,w,ve)}Me&&F.render(w);for(let kt=0,ie=Ct.length;kt<ie;kt++){let ve=Ct[kt];Jh(C,w,ve,ve.viewport)}}else Mt.length>0&&Kh(Nt,Mt,w,O),Me&&F.render(w),Jh(C,w,O)}J!==null&&z===0&&(te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J)),V&&E.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),_t.resetDefaultState(),G=-1,$=null,y.pop(),y.length>0?(R=y[y.length-1],te.setTextureUnits(R.state.textureUnits),tt===!0&&nt.setGlobalState(A.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,M!==null&&M.renderEnd()};function ac(w,O,Z,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){let Nt=O.isArrayCamera?j:X;if(!w.frustumCulled||w.intersectsFrustum(Nt)){V&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);let Mt=ct.update(w),Ct=w.material;Ct.visible&&C.push(w,Mt,Ct,Z,Ht.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=O.isArrayCamera?j:X;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let Mt=ct.update(w),Ct=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ht.copy(Mt.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Ct)){let kt=Mt.groups;for(let ie=0,ve=kt.length;ie<ve;ie++){let Ft=kt[ie],Se=Ct[Ft.materialIndex];Se&&Se.visible&&C.push(w,Mt,Se,Z,Ht.z,Ft,O)}}else Ct.visible&&C.push(w,Mt,Ct,Z,Ht.z,null,O)}}}let bt=w.children;for(let Nt=0,Mt=bt.length;Nt<Mt;Nt++)ac(bt[Nt],O,Z,V)}function Jh(w,O,Z,V){let{opaque:Y,transmissive:bt,transparent:Nt}=w;R.setupLightsView(Z),tt===!0&&nt.setGlobalState(A.clippingPlanes,Z),V&&vt.viewport(st.copy(V)),Y.length>0&&Xo(Y,O,Z),bt.length>0&&Xo(bt,O,Z),Nt.length>0&&Xo(Nt,O,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Kh(w,O,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new jn(1,1,{generateMipmaps:!0,type:Ft?xi:qn,minFilter:gi,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let bt=R.state.transmissionRenderTarget[V.id],Nt=V.viewport||st;bt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Ct=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(K),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Me&&F.render(Z);let ie=A.toneMapping;A.toneMapping=wi;let ve=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),tt===!0&&nt.setGlobalState(A.clippingPlanes,V),Xo(w,Z,V),te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Se=0,sn=O.length;Se<sn;Se++){let He=O[Se],{object:ze,geometry:Pn,material:Ot,group:Bn}=He;if(Ot.side===Tn&&ze.layers.test(V.layers)){let Ce=Ot.side;Ot.side=Mn,Ot.needsUpdate=!0,$h(ze,Z,V,Pn,Ot,Bn),Ot.side=Ce,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt))}A.setRenderTarget(Mt,Ct,kt),A.setClearColor(K,pt),ve!==void 0&&(V.viewport=ve),A.toneMapping=ie}function Xo(w,O,Z){let V=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,bt=w.length;Y<bt;Y++){let Nt=w[Y],{object:Mt,geometry:Ct,group:kt}=Nt,ie=Nt.material;ie.allowOverride===!0&&V!==null&&(ie=V),Mt.layers.test(Z.layers)&&$h(Mt,O,Z,Ct,ie,kt)}}function $h(w,O,Z,V,Y,bt){M!==null&&Y.isNodeMaterial&&M.setObject(w,Y),w.onBeforeRender(A,O,Z,V,Y,bt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,O,Z,V,w,bt),Y.transparent===!0&&Y.side===Tn&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,A.renderBufferDirect(Z,O,V,Y,w,bt),Y.side=us,Y.needsUpdate=!0,A.renderBufferDirect(Z,O,V,Y,w,bt),Y.side=Tn):A.renderBufferDirect(Z,O,V,Y,w,bt),w.onAfterRender(A,O,Z,V,Y,bt)}function jh(w){let O=0;for(let Z of w)Z.texture!==null&&O++;return O}function Lr(w,O,Z){O.isScene!==!0&&(O=_e);let V=qt.get(w),Y=R.state.lights,bt=R.state.shadowsArray,Nt=Y.state.version,Mt=rt.getParameters(w,Y.state,bt,O,Z,R.state.lightProbeGridArray),Ct=rt.getProgramCacheKey(Mt),kt=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=I.get(w.envMap||V.environment,ie),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",De),kt=new Map,V.programs=kt,V.programVariants=new Map);let ve=kt.get(Ct);if(ve!==void 0){if(V.currentProgram===ve&&V.lightsStateVersion===Nt)return tu(w,Mt),ve}else Mt.uniforms=rt.getUniforms(w),M!==null&&w.isNodeMaterial&&M.build(w,Z,Mt),w.onBeforeCompile(Mt,A),ve=rt.acquireProgram(Mt,Ct),kt.set(Ct,ve),V.uniforms=Mt.uniforms;let Ft=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),tu(w,Mt),V.needsLights=Jd(w),V.lightsStateVersion=Nt,V.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.lightProbe.value=Y.state.probe,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=jh(R.state.lightProbeGridArray),V.currentProgram=ve,V.uniformsList=null,ve}function qd(w,O,Z,V,Y){let bt=qt.get(w),Nt=bt.currentProgram.id+","+V+","+Y,Mt=bt.programVariants.get(Nt);return Mt===void 0?(Mt=Lr(w,O,Z),bt.programVariants.set(Nt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=Y),Mt}function Qh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=wr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function tu(w,O){let Z=qt.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Yd(w,O,Z,V,Y){O.isScene!==!0&&(O=_e),te.resetTextureUnits();let bt=O.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Mt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:be.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,kt=I.get(V.envMap||Nt,Ct),ie=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ve=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!Z.morphAttributes.position,Se=!!Z.morphAttributes.normal,sn=!!Z.morphAttributes.color,He=wi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(He=A.toneMapping);let ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pn=ze!==void 0?ze.length:0,Ot=qt.get(V),Bn=R.state.lights;if(tt===!0&&(ft===!0||w!==$)){let Ye=w===$&&V.id===G;nt.setState(V,w,Ye)}let Ce=!1,gs=!1;V.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Bn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==kt||V.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==ie||Ot.vertexTangents!==ve||Ot.morphTargets!==Ft||Ot.morphNormals!==Se||Ot.morphColors!==sn||Ot.morphTargetsCount!==Pn||Ot.numLightProbeGrids!==jh(R.state.lightProbeGridArray)?Ce=!0:(Ot.outputColorSpace!==Mt||Ot.toneMapping!==He)&&(gs=!0):(Ce=!0,Ot.__version=V.version);let In=Ot.currentProgram;(Ce===!0||gs===!0)&&(In=gs===!0?qd(V,O,Y,Mt,He):Lr(V,O,Y),M&&V.isNodeMaterial&&M.onUpdateProgram(V,In,Ot));let qo=!1,$i=!1,_s=!1,we=In.getUniforms(),bn=Ot.uniforms;if(vt.useProgram(In.program)&&(qo=!0,$i=!0,_s=!0),V.id!==G&&(G=V.id,$i=!0),qo||$!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(H,"projectionMatrix",w.projectionMatrix),we.setValue(H,"viewMatrix",w.matrixWorldInverse);let gn=we.map.cameraPosition;gn!==void 0&&gn.setValue(H,Qt.setFromMatrixPosition(w.matrixWorld)),Be.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,$i=!0,_s=!0)}if(Ot.needsLights&&(Bn.state.sunShadowMap.length>0&&we.setValue(H,"sunShadowMap",Bn.state.sunShadowMap,te),Bn.state.directionalShadowMap.length>0&&we.setValue(H,"directionalShadowMap",Bn.state.directionalShadowMap,te),Bn.state.spotShadowMap.length>0&&we.setValue(H,"spotShadowMap",Bn.state.spotShadowMap,te),Bn.state.pointShadowMap.length>0&&we.setValue(H,"pointShadowMap",Bn.state.pointShadowMap,te)),Y.isSkinnedMesh){we.setOptional(H,Y,"bindMatrix"),we.setOptional(H,Y,"bindMatrixInverse");let Ye=Y.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),we.setValue(H,"boneTexture",Ye.boneTexture,te))}Y.isBatchedMesh&&(we.setOptional(H,Y,"batchingTexture"),we.setValue(H,"batchingTexture",Y._matricesTexture,te),we.setOptional(H,Y,"batchingIdTexture"),we.setValue(H,"batchingIdTexture",Y._indirectTexture,te),we.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&we.setValue(H,"batchingColorTexture",Y._colorsTexture,te));let li=Z.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&it.update(Y,Z,In),($i||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,we.setValue(H,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=o1()),$i){if(we.setValue(H,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&Zd(bn,_s),bt&&V.fog===!0&&gt.refreshFogUniforms(bn,bt),gt.refreshMaterialUniforms(bn,V,Et,zt,R.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ye=v,gn=0;for(let Ui of R.state.lightProbeGridArray)Ui.texture!==null&&(Ye.textures[gn]=Ui.texture,Ye.min[gn]=Ui.boundingBox.min,Ye.max[gn]=Ui.boundingBox.max,Ye.resolution[gn]=Ui.resolution,gn++);for(let Ui in Ye)Ye[Ui].length=gn;bn.probesSH.value=Ye.textures,bn.probesMin.value=Ye.min,bn.probesMax.value=Ye.max,bn.probesResolution.value=Ye.resolution}wr.upload(H,Qh(Ot),bn,te)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wr.upload(H,Qh(Ot),bn,te),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(H,"center",Y.center),we.setValue(H,"modelViewMatrix",Y.modelViewMatrix),we.setValue(H,"normalMatrix",Y.normalMatrix),we.setValue(H,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let Ye=V.uniformsGroups;for(let gn=0,Ui=Ye.length;gn<Ui;gn++){let nu=Ye[gn];Gt.update(nu,In),Gt.bind(nu,In)}}return In}function Zd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,O,Z){let V=qt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=O,qt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=qt.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){J=w,B=O,z=Z;let V=null,Y=!1,bt=!1;if(w){let Mt=qt.get(w);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,Mt.__webglFramebuffer),st.copy(w.viewport),Tt.copy(w.scissor),Ut=w.scissorTest,vt.viewport(st),vt.scissor(Tt),vt.setScissorTest(Ut),G=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(Mt.__hasExternalTextures)te.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(Mt.__boundDepthTexture!==ie){if(ie!==null&&qt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let kt=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?V=kt[O][Z]:V=kt[O],Y=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?V=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[Z]:V=kt,st.copy(w.viewport),Tt.copy(w.scissor),Ut=w.scissorTest}else st.copy(Wt).multiplyScalar(Et).floor(),Tt.copy(oe).multiplyScalar(Et).floor(),Ut=ot;if(Z!==0&&(V=D),vt.bindFramebuffer(H.FRAMEBUFFER,V)&&vt.drawBuffers(w,V),vt.viewport(st),vt.scissor(Tt),vt.setScissorTest(Ut),Y){let Mt=qt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,Z)}else if(bt){let Mt=O;for(let Ct=0;Ct<w.textures.length;Ct++){let kt=qt.get(w.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,Z,Mt)}}else if(w!==null&&Z!==0){let Mt=qt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,Z)}G=-1};function eu(w){let O=qt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Be.textureFormatReadable(w.format),O.__typeReadable=Be.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,V,Y,bt,Nt,Mt=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){vt.bindFramebuffer(H.FRAMEBUFFER,Ct);try{let kt=w.textures[Mt],ie=kt.format,ve=kt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Ft=eu(kt);if(Ft.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&Z>=0&&Z<=w.height-Y&&H.readPixels(O,Z,V,Y,dt.convert(ie),dt.convert(ve),bt)}finally{let kt=J!==null?qt.get(J).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,V,Y,bt,Nt,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(O>=0&&O<=w.width-V&&Z>=0&&Z<=w.height-Y){vt.bindFramebuffer(H.FRAMEBUFFER,Ct);let kt=w.textures[Mt],ie=kt.format,ve=kt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Ft=eu(kt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(O,Z,V,Y,dt.convert(ie),dt.convert(ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let sn=J!==null?qt.get(J).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,sn);let He=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Af(H,He,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Se),H.deleteSync(He),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let V=Math.pow(2,-Z),Y=Math.floor(w.image.width*V),bt=Math.floor(w.image.height*V),Nt=O!==null?O.x:0,Mt=O!==null?O.y:0;te.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Nt,Mt,Y,bt),vt.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,V=null,Y=0,bt=0){let Nt,Mt,Ct,kt,ie,ve,Ft,Se,sn,He=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(Z!==null)Nt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,ie=Z.min.y,ve=Z.isBox3?Z.min.z:0;else{let we=Math.pow(2,-Y);Nt=Math.floor(He.width*we),Mt=Math.floor(He.height*we),w.isDataArrayTexture?Ct=He.depth:w.isData3DTexture?Ct=Math.floor(He.depth*we):Ct=1,kt=0,ie=0,ve=0}V!==null?(Ft=V.x,Se=V.y,sn=V.z):(Ft=0,Se=0,sn=0);let ze=dt.convert(O.format),Pn=dt.convert(O.type),Ot;O.isData3DTexture?(te.setTexture3D(O,0),Ot=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Ot=H.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Ot=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Bn=vt.getParameter(H.UNPACK_ROW_LENGTH),Ce=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),gs=vt.getParameter(H.UNPACK_SKIP_PIXELS),In=vt.getParameter(H.UNPACK_SKIP_ROWS),qo=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,He.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,He.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,kt),vt.pixelStorei(H.UNPACK_SKIP_ROWS,ie),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,ve);let $i=w.isDataArrayTexture||w.isData3DTexture,_s=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let we=qt.get(w),bn=qt.get(O),li=qt.get(we.__renderTarget),Ye=qt.get(bn.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,li.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let gn=0;gn<Ct;gn++)$i&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,Y,ve+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(O).__webglTexture,bt,sn+gn)),H.blitFramebuffer(kt,ie,kt+Nt,ie+Mt,Ft,Se,Ft+Nt,Se+Mt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||qt.has(w)){let we=qt.get(w),bn=qt.get(O);vt.bindFramebuffer(H.READ_FRAMEBUFFER,P),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let li=0;li<Ct;li++)$i?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,we.__webglTexture,Y,ve+li):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,Y),_s?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,bt,sn+li):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,bt),Y!==0?H.blitFramebuffer(kt,ie,kt+Nt,ie+Mt,Ft,Se,Ft+Nt,Se+Mt,H.COLOR_BUFFER_BIT,H.NEAREST):_s?H.copyTexSubImage3D(Ot,bt,Ft,Se,sn+li,kt,ie,Nt,Mt):H.copyTexSubImage2D(Ot,bt,Ft,Se,kt,ie,Nt,Mt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else _s?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Ot,bt,Ft,Se,sn,Nt,Mt,Ct,ze,Pn,He.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Ot,bt,Ft,Se,sn,Nt,Mt,Ct,ze,He.data):H.texSubImage3D(Ot,bt,Ft,Se,sn,Nt,Mt,Ct,ze,Pn,He):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Ft,Se,Nt,Mt,ze,Pn,He.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Ft,Se,He.width,He.height,ze,He.data):H.texSubImage2D(H.TEXTURE_2D,bt,Ft,Se,Nt,Mt,ze,Pn,He);vt.pixelStorei(H.UNPACK_ROW_LENGTH,Bn),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ce),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,gs),vt.pixelStorei(H.UNPACK_SKIP_ROWS,In),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,qo),bt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){B=0,z=0,J=null,vt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var gd={type:"change"},Fh={type:"start"},xd={type:"end"},tc=new Wi,_d=new kn,a1=Math.cos(70*Fe.DEG2RAD),dn=new N,Yn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uh=1e-6,ec=class extends Ro{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new an,this._lastTargetPosition=new N,this._quat=new an().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new N,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new N,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=c1.bind(this),this._onPointerDown=l1.bind(this),this._onPointerUp=h1.bind(this),this._onContextMenu=_1.bind(this),this._onMouseWheel=d1.bind(this),this._onKeyDown=p1.bind(this),this._onTouchStart=m1.bind(this),this._onTouchMove=g1.bind(this),this._onMouseDown=u1.bind(this),this._onMouseMove=f1.bind(this),this._interceptControlDown=x1.bind(this),this._interceptControlUp=y1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gd),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=dn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tc.origin.copy(this.object.position),tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tc.direction))<a1?this.object.lookAt(this.target):(_d.setFromNormalAndCoplanarPoint(this.object.up,this.target),tc.intersectPlane(_d,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uh||this._lastTargetPosition.distanceToSquared(this.target)>Uh?(this.dispatchEvent(gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function l1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function c1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function h1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xd),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function u1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Fh)}function f1(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function d1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Fh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xd))}function p1(i){this.enabled!==!1&&this._handleKeyDown(i)}function m1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Fh)}function g1(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function _1(i){this.enabled!==!1&&i.preventDefault()}function x1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=yd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let p=yd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function yd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+h,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Rn=typeof navigator<"u"&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;function M1(){try{let i=document.createElement("canvas"),t=i.getContext("webgl")||i.getContext("experimental-webgl");if(!t)return!1;let e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)||""):"";return t.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|Microsoft Basic Render|llvmpipe|Software Rasterizer|Intel.*(HD|UHD)\s*Graphics|Intel\(R\)\s*Iris|GMA|Radeon.*(Vega [23]|R[2345]\b|TM\)\s*Graphics)|Mali-4|Adreno\s*[345]/i.test(n)}catch{return!1}}var mt=typeof navigator<"u"&&(typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4||typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4)||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||M1(),Pi=7,Jt=(i=0,t=1)=>i+(Pi=Pi*16807%2147483647)/2147483647*(t-i);function tn(i,t,e,n=!0){let s=document.createElement("canvas"),r=mt?1024:0,o=r&&Math.max(i,t)>r?r/Math.max(i,t):1;s.width=Math.round(i*o),s.height=Math.round(t*o);let a=s.getContext("2d");o!==1&&a.scale(o,o),e(a,i,t);let l=new ao(s);return n&&(l.colorSpace=Hn),l.generateMipmaps=!0,l.minFilter=gi,l.magFilter=En,l.anisotropy=mt?2:Rn?4:8,l}var Ls=tn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,.5)"),t.addColorStop(.65,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),vi=tn(256,256,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e);for(let n=0;n<3200;n++){let s=Math.floor(110+Math.random()*44);i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(Math.random()*t,Math.random()*e,2,2)}},!1);vi.wrapS=vi.wrapT=nr;vi.repeat.set(6,6);var Ee=(i,t={})=>new ge({color:i,roughness:.55,...t}),wn=(i,t=2)=>new he({color:new At(i).multiplyScalar(t)}),Hv=new ge({vertexColors:!0,roughness:.65}),Fn=new ge({color:"#f5f7fd",roughness:.2,metalness:.12,bumpMap:mt?null:vi,bumpScale:.015,envMapIntensity:1.55}),An=new ge({color:"#e3eaf8",roughness:.26,metalness:.12,bumpMap:mt?null:vi,bumpScale:.018,envMapIntensity:1.35}),ke=new ge({color:"#f4cd78",roughness:.2,metalness:mt?.36:.88,emissive:"#6b4712",emissiveIntensity:mt?.44:.34,envMapIntensity:2.2}),Md=new Map,je=(i,t)=>Md.get(i)||Md.set(i,t()).get(i);function W(i,t,e,n=0,s=0,r=0,o=!0){let a=new Zt(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Bh=i=>mt?Math.max(8,Math.round(i*.68)):Rn?Math.max(10,Math.round(i*.85)):i,Oe=(i,t,e)=>new ln(i,t,e),ye=(i,t=18)=>{let e=Bh(t);return new Qe(i,e,Math.max(5,Math.round(e*.75)))},$t=(i,t,e,n=16)=>new $e(i,t,e,Bh(n)),On=(i,t,e=20)=>new ri(i,t,Bh(e)),Ci=(i,t,e)=>new N(i,t,e);function Ge(i,t,e,n,s,r,o=.75){let a=new io(new ur({map:Ls,color:t,opacity:o*.24,blending:hn,depthWrite:!1,fog:!1}));return a.scale.setScalar(e*.42),a.position.set(n,s,r),i.add(a),a}function ko(i,t,e,n,s,r,o=.48){if(mt)return null;let a=new Zt(new cn(e,n),new he({map:Ls,color:t,opacity:o*.28,transparent:!0,blending:hn,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.set(s,.035+Jt(0,.008),r),i.add(a),a}function Ii(i,t=[]){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),n=new Map,s=[];i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||t.includes(r)||Array.isArray(r.material))return;for(let c=r;c&&c!==i;c=c.parent)if(t.includes(c))return;let o=r.geometry,a=`${r.material.uuid}_${r.castShadow}_${!!o.attributes.color}_${!!o.attributes.uv}_${!!o.attributes.normal}`;n.has(a)||n.set(a,{material:r.material,shadow:r.castShadow,list:[]});let l=o.index?o.toNonIndexed():o.clone();n.get(a).list.push(l.applyMatrix4(e.clone().multiply(r.matrixWorld))),s.push(r)}),s.forEach(r=>r.removeFromParent());for(let r of n.values()){let o=Mi(r.list,!1);o&&W(i,o,r.material,0,0,0,r.shadow)}return i}function vd(){return tn(256,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(225,252,255,0.98)"),n.addColorStop(.25,"rgba(130,228,255,0.85)"),n.addColorStop(.7,"rgba(95,205,255,0.55)"),n.addColorStop(1,"rgba(210,248,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<65;s++)i.fillStyle=`rgba(255,255,255,${Jt(.16,.55)})`,i.fillRect(Jt(0,t),Jt(0,e*.8),Jt(1.5,5),Jt(40,140))})}function ic(i,t,e,n,s,r,o,a){let l=Math.abs(r-s),c=W(i,new xe(t,.08,8,Math.max(16,o*2),l),An,0,e+.62,n,!1);c.rotation.x=Math.PI/2,c.rotation.z=-s;let u=W(i,new xe(t,.032,6,Math.max(16,o*2),l),ke,0,e+.69,n,!1);u.rotation.x=Math.PI/2,u.rotation.z=-s;for(let h=0;h<=o;h++){let d=s+h/o*(r-s),f=Math.cos(d)*t,p=n+Math.sin(d)*t;h%4===0?(W(i,Oe(.3,.72,.3),An,f,e+.36,p,!1),W(i,Oe(.36,.1,.36),ke,f,e+.74,p,!1),W(i,ye(.12,10),a,f,e+.9,p,!1)):(W(i,$t(.055,.08,.58,8),An,f,e+.29,p,!1),W(i,ye(.085,8),An,f,e+.28,p,!1).scale.y=.7)}}function nc(i,t,e,n,s){let r=new Bt;r.position.set(t,0,e);let o=Ee("#261b2e",{roughness:.95}),a=Ee("#195b3c",{roughness:.7}),l=Ee("#2b7d53",{roughness:.68}),c=Ee("#f579b6",{emissive:"#7c1f50",emissiveIntensity:.28}),u=Ee("#fff3e2",{emissive:"#ffe4b5",emissiveIntensity:.18});W(r,$t(n+.24,n+.3,.18,28),An,0,.09,0),W(r,$t(n,n+.14,.42,28),Fn,0,.36,0),W(r,new xe(n+.02,.09,10,36),An,0,.58,0,!1).rotation.x=Math.PI/2,W(r,new xe(n+.04,.04,8,36),s,0,.62,0,!1).rotation.x=Math.PI/2,W(r,$t(n*.9,n*.9,.12,24),o,0,.53,0,!1),Pi=Math.round(Math.abs(t*13+e*7))+19;for(let h=0;h<22;h++){let d=h/22*Math.PI*2+Jt(-.15,.15),f=Jt(.15,n*.78),p=Math.cos(d)*f,_=Math.sin(d)*f,m=.62+(1-f/n)*.28;W(r,ye(Jt(.22,.36),10),h%2?a:l,p,m,_,!1).scale.set(1.2,.75,1.2),h%2===0&&W(r,ye(.11,8),h%4===0?u:c,p+Jt(-.08,.08),m+.2,_+Jt(-.08,.08),!1)}for(let h=0;h<6;h++){let d=h/6*Math.PI*2;W(r,ye(.06,8),s,Math.cos(d)*n*.8,.85,Math.sin(d)*n*.8,!1)}return i.add(r),r}function Oh(i,t,e,n,s,r,o,a){let l=new Bt;l.position.set(t,e,n),l.scale.setScalar(s);let c=Ee(r,{roughness:.82}),u=o.map(f=>Ee(f.color,{roughness:.64,emissive:f.emissive||"#000000",emissiveIntensity:f.ei||0})),h=wn(a,2.4);W(l,$t(.18,.32,1.8,10),c,0,.9,0);let d=[[-.55,1.75,.3,.6],[.6,1.85,-.25,-.65],[.15,1.95,.55,-.45],[-.25,2.05,-.5,.5]];for(let[f,p,_,m]of d)W(l,$t(.08,.14,1.1,8),c,f*.65,p,_*.65).rotation.set(_*.7,0,m);Pi=Math.round(Math.abs(t*17+n*11))+5;for(let f=0;f<24;f++){let p=f/24*Math.PI*2+Jt(-.2,.2),_=f<12?1.05:f<20?.65:.2,m=2.15+(1-_)*1.15+Jt(-.15,.25),g=.42+(1-_)*.22+Jt(-.08,.12);W(l,ye(g,12),u[f%u.length],Math.cos(p)*_,m,Math.sin(p)*_,!1),f%2===0&&W(l,ye(.055,8),h,Math.cos(p)*(_+.15),m-.1,Math.sin(p)*(_+.15),!1)}return mt||Ge(l,a,3.6,0,2.5,0,.42),i.add(l),l}function Sd(i,t,e,n,s){Pi=Math.round(t*31+e*17);let r=[];r.push(Lt(On(t,e,11),"#36365a",[0,-e*.5,0],[1,1,1],[Math.PI,0,0]));for(let o=0;o<14;o++){let a=o/14*Math.PI*2+Jt(-.2,.2),l=Jt(t*.35,t*.78),c=Jt(t*.24,t*.45),u=Jt(e*.4,e*.85);r.push(Lt(On(c,u,7),o%2?"#42416b":"#2c2d4e",[Math.cos(a)*l,-u*.42,Math.sin(a)*l],[1,1,1],[Math.PI+Jt(-.14,.14),Jt(0,3),Jt(-.14,.14)]))}W(i,Mi(r),n,0,0,0,!1);for(let o=0;o<5;o++){let a=o/5*Math.PI*2+.4,l=W(i,new ti(t*.14,0),s,Math.cos(a)*t*.55,-e*.42,Math.sin(a)*t*.55,!1);l.scale.set(.6,2.2,.6),l.rotation.set(Jt(-.4,.4),0,Jt(-.4,.4))}}function bd(){let i=new Bt,t=u=>(h,d,f)=>{Pi=99,h.fillStyle=u?"#3b3b3b":"#b8c6de",h.fillRect(0,0,d,f);let p=d/2,_=f/2,m=14;for(let g=0;g<m;g++){let S=g/m*(d*.49),b=(g+1)/m*(d*.49),v=Math.max(12,Math.round(10+g*6));for(let C=0;C<v;C++){let R=C/v*Math.PI*2+g%2*(Math.PI/v),x=(C+1)/v*Math.PI*2+g%2*(Math.PI/v),y=Jt(0,1);h.fillStyle=u?`hsl(0,0%,${22+y*18}%)`:`hsl(224,${20+y*14}%,${84+y*12}%)`,h.strokeStyle=u?"#707070":"rgba(58,80,136,0.52)",h.lineWidth=3,h.beginPath(),h.arc(p,_,b-2,R+.003,x-.003),h.arc(p,_,Math.max(4,S+2),x-.003,R+.003,!0),h.closePath(),h.fill(),h.stroke()}}for(let g=0;g<160;g++){h.strokeStyle=u?"rgba(100,100,100,0.2)":`rgba(115,136,176,${Jt(.08,.24)})`,h.lineWidth=Jt(1,3.5),h.beginPath();let S=Jt(0,d),b=Jt(0,f);h.moveTo(S,b),h.bezierCurveTo(S+Jt(-160,160),b+Jt(-110,110),S+Jt(-160,160),b+Jt(-110,110),S+Jt(-220,220),b+Jt(-190,190)),h.stroke()}for(let g of[220,410,610,810,960])h.strokeStyle=u?"#141414":"rgba(255, 218, 125, 0.95)",h.lineWidth=u?10:12,h.beginPath(),h.arc(p,_,g,0,Math.PI*2),h.stroke();for(let g=0;g<12;g++){let S=g/12*Math.PI*2;h.strokeStyle=u?"#181818":"rgba(255, 218, 125, 0.55)",h.lineWidth=6,h.beginPath(),h.moveTo(p+Math.cos(S)*220,_+Math.sin(S)*220),h.lineTo(p+Math.cos(S)*960,_+Math.sin(S)*960),h.stroke()}},e=tn(2048,2048,t(!1)),n=mt?null:tn(1024,1024,t(!0),!1),s=new ge({map:e,roughnessMap:n,bumpMap:n,bumpScale:.28,roughness:mt?.24:.19,metalness:.15,transparent:!1,envMapIntensity:1.68}),r=W(i,new pi(30.5,mt?64:Rn?88:112),s,0,0,2,!1);r.rotation.x=-Math.PI/2,r.renderOrder=1;let o=tn(512,512,(u,h,d)=>{let f=u.createRadialGradient(h/2,d/2,h*.14,h/2,d/2,h*.49);f.addColorStop(0,"rgba(218, 234, 255, 0.96)"),f.addColorStop(.26,"rgba(116, 152, 206, 0.78)"),f.addColorStop(.62,"rgba(38, 66, 122, 0.42)"),f.addColorStop(1,"rgba(12, 22, 52, 0)"),u.fillStyle=f,u.fillRect(0,0,h,d)}),a=new he({map:o,color:new At("#b4d8f8"),transparent:!0,depthWrite:!1}),l=W(i,new pi(155,mt?40:64),a,0,-.22,-10,!1);l.rotation.x=-Math.PI/2;let c=wn("#ffd578",2.1);W(i,new xe(30.2,.32,12,84),An,0,.14,2,!1).rotation.x=Math.PI/2,W(i,new xe(30.2,.12,10,84),c,0,.32,2,!1).rotation.x=Math.PI/2;for(let u of[6.4,11.6,17.2,22.8])W(i,new xe(u,.06,8,72),c,0,.032,2,!1).rotation.x=Math.PI/2;return ic(i,29.8,.24,2,-Math.PI*.34,Math.PI*.14,18,c),ic(i,29.8,.24,2,Math.PI*.86,Math.PI*1.34,18,c),nc(i,-12.8,8.2,2.5,c),nc(i,12.8,8.2,2.5,c),nc(i,-15.8,-1.5,1.8,c),nc(i,15.8,-1.5,1.8,c),{group:i,map:e,apronMat:a}}function Ed(){let i=new Bt;Pi=73;let t=new cn(240,68,mt?64:Rn?84:120,mt?22:30);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=new Float32Array(e.count*3),s=new At("#222a4d"),r=new At("#364575"),o=new At("#eef5ff"),a=new At;for(let f=0;f<e.count;f++){let p=e.getX(f),_=e.getZ(f),m=p*.042,g=_*.065,S=1-Math.abs(Math.sin(m*1.4+Math.cos(g*1.2)*.9)),b=1-Math.abs(Math.cos(m*2.9-Math.sin(g*2.1)*.7)),v=Math.sin(p*.18+_*.14)*.5+.5,C=Math.sin((_+34)/68*Math.PI),R=.55+.45*Math.min(1,Math.abs(p)/36),x=Math.max(0,(S*22+b*10+v*3.5)*C*R);e.setY(f,x-2);let y=p*p*.0022;e.setZ(f,_-86+y);let E=Fe.smoothstep(x,11,20);a.copy(s).lerp(r,v*.65).lerp(o,E),a.toArray(n,f*3)}t.setAttribute("color",new Re(n,3)),t.computeVertexNormals();let l=new Zt(t,new ge({vertexColors:!0,roughness:.78,metalness:.05,bumpMap:mt?null:vi,bumpScale:.25}));i.add(l);let c=Mi([Lt(On(1.6,4.8,10),"#104c32",[0,2.4,0]),Lt(On(1.2,3.4,10),"#e8f3ff",[0,3.7,0])]),u=72,h=new Je(c,new ge({vertexColors:!0,roughness:.72}),u),d=new Le;for(let f=0;f<u;f++){let p=-Math.PI*.92+f/(u-1)*Math.PI*.84,_=Jt(48,66);d.position.set(Math.cos(p)*_*1.3,-1.5+Jt(0,1.8),Math.sin(p)*_*.75-24),d.scale.setScalar(Jt(.8,1.55)),d.rotation.set(0,Jt(0,6.28),0),d.updateMatrix(),h.setMatrixAt(f,d.matrix)}return i.add(h),i}function Td(){let i=new Bt,t=wn("#74e6ff",2.8),e=wn("#ffd574",2.3);for(let D=0;D<6;D++){let P=9.4-D*.42,U=.08+D*.16;W(i,$t(P,P+.18,.16,44),Fn,0,U,0,!0);let B=W(i,new xe(P,.025,6,48),e,0,U+.085,0,!1);B.rotation.x=Math.PI/2}ic(i,6.9,.96,0,Math.PI*.15,Math.PI*.85,14,e),ic(i,6.9,.96,0,-Math.PI*.85,-Math.PI*.15,14,e);let n=1.6,s=.98;W(i,$t(2.9,3.2,.45,36),Fn,0,s+.22,n,!0),W(i,new xe(2.95,.12,10,40),An,0,s+.46,n,!1).rotation.x=Math.PI/2,W(i,new xe(2.98,.04,8,40),e,0,s+.54,n,!1).rotation.x=Math.PI/2,W(i,$t(2.75,2.75,.12,32),t,0,s+.4,n,!1),W(i,$t(.55,.85,1.35,20),Fn,0,s+1.05,n,!0),W(i,$t(1.6,.8,.35,28),Fn,0,s+1.75,n,!0),W(i,$t(1.45,1.45,.08,24),t,0,s+1.9,n,!1);for(let D=0;D<8;D++){let P=D/8*Math.PI*2;W(i,ye(.11,10),ke,Math.cos(P)*.55,s+1.93,n+Math.sin(P)*.55,!1);let U=new Xn([Ci(Math.cos(P)*.55,s+1.95,n+Math.sin(P)*.55),Ci(Math.cos(P)*1.45,s+2.75,n+Math.sin(P)*1.45),Ci(Math.cos(P)*2.25,s+.45,n+Math.sin(P)*2.25)]);W(i,new mi(U,18,.045,8,!1),t,0,0,0,!1)}let r=W(i,On(.52,4.6,24),wn("#9ef0ff",2.4),0,s+3.85,n,!1);r.rotation.x=Math.PI;let o=new he({color:"#b6f4ff",transparent:!0,opacity:.45,blending:hn,depthWrite:!1}),a=W(i,new _r(.9,1.05,48),o.clone(),0,s+.47,n,!1);a.rotation.x=-Math.PI/2;let l=W(i,new _r(1.7,1.85,48),o.clone(),0,s+.47,n,!1);l.rotation.x=-Math.PI/2,Ge(i,"#74e6ff",6.5,0,s+2.4,n,.72);let c=[[-4.6,-1.2,9.6,.9],[4.6,-1.2,9.6,.9],[-2.7,-2.9,13,1],[2.7,-2.9,13,1],[-6.4,-.2,6.8,.72],[6.4,-.2,6.8,.72],[-1.4,-4.2,10.8,.75],[1.4,-4.2,10.8,.75]];for(let[D,P,U,B]of c){W(i,Oe(B*1.65,1.2,B*1.65),An,D,1.5,P),W(i,$t(B*.62,B*.85,U*.62,12),Fn,D,U*.31+1.8,P),W(i,$t(B*.78,B*.78,.2,16),ke,D,U*.62+1.8,P),W(i,$t(B*.85,B*.85,.14,16),ke,D,U*.34+1.8,P),W(i,$t(B*.92,B*.92,.16,16),ke,D,2.15,P);for(let z=0;z<4;z++){let J=z/4*Math.PI*2;W(i,Oe(.12,U*.48,.12),t,D+Math.cos(J)*B*.7,U*.31+1.8,P+Math.sin(J)*B*.7,!1)}W(i,On(B*.68,U*.38,12),ke,D,U*.62+U*.19+1.9,P),W(i,$t(.05,.08,1.1,8),ke,D,U+1.95,P,!1),W(i,ye(.2,10),e,D,U+2.55,P,!1)}for(let D of[-1,1]){let P=W(i,new xe(4.9,.22,10,32,Math.PI*.62),Fn,D*1.35,5.8,-1.9);P.rotation.z=Math.PI*.19,P.rotation.y=D*.38;let U=W(i,new xe(4.72,.06,8,32,Math.PI*.62),e,D*1.35,5.8,-1.85,!1);U.rotation.z=Math.PI*.19,U.rotation.y=D*.38}let u=-1.6,h=je("grandPine",()=>Ee("#135c36",{roughness:.72})),d=je("grandPineDeep",()=>Ee("#0d4628",{roughness:.75})),f=je("grandTrunk",()=>Ee("#5d3820",{roughness:.85})),p=je("grandSnow",()=>Ee("#eff6ff",{roughness:.44})),_=je("grandRedOrn",()=>Ee("#e02b3c",{roughness:.22,metalness:.28,envMapIntensity:1.6})),m=je("grandCyanOrn",()=>Ee("#64ddff",{roughness:.18,metalness:.35,envMapIntensity:1.8}));W(i,$t(.48,.72,2.2,12),f,0,2,u),[[3.55,2.8,3.2],[3.05,2.55,4.6],[2.52,2.35,6],[2,2.1,7.3],[1.5,1.85,8.5],[1.05,1.55,9.6],[.62,1.25,10.6]].forEach(([D,P,U],B)=>{W(i,On(D,P,18),B%2?h:d,0,U,u),W(i,On(D*.94,P*.38,18),p,0,U+P*.34,u,!1);let z=Math.max(8,Math.round(D*6));for(let J=0;J<z;J++){let G=J/z*Math.PI*2+B*.45,$=D*.94,st=U-P*.44+Math.sin(J*1.4)*.1,Tt=Math.cos(G)*$,Ut=u+Math.sin(G)*$;J%3===0?W(i,ye(.14,8),J%6===0?_:m,Tt,st-.08,Ut,!1):W(i,ye(.085,8),J%2?e:t,Tt,st,Ut,!1)}});let S=["#d62828","#1f7a4c","#2b5b84","#b5179e","#e09f3e"];for(let D=0;D<10;D++){let P=D/10*Math.PI*2+.25,U=2.6+D%2*.65,B=Math.cos(P)*U,z=u+Math.sin(P)*U,J=.56+D%3*.12,G=.46+D%2*.14;W(i,Oe(J,G,J),Ee(S[D%S.length],{roughness:.42}),B,1+G/2,z).rotation.y=P,W(i,Oe(J*1.04,G*.18,J*1.04),ke,B,1+G*.88,z,!1).rotation.y=P}let b=new Bt;b.position.set(0,12.3,u),i.add(b);let v=W(b,new ti(.95,0),wn("#ffeaa2",2.4),0,0,0,!1);v.scale.set(1,1.35,.55);let C=Rn||mt?new ge({color:"#ffd97d",emissive:"#c88218",emissiveIntensity:.72,roughness:.14,metalness:mt?.36:.55,envMapIntensity:1.9,transparent:!0,opacity:.88,flatShading:!0}):new vo({color:"#ffd97d",emissive:"#c88218",emissiveIntensity:.7,roughness:.08,metalness:.5,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2,transparent:!0,opacity:.86,flatShading:!0}),R=W(b,new ti(1.45,0),C,0,0,0,!1);R.scale.set(1.05,1.35,.65);for(let D=0;D<6;D++){let P=D/6*Math.PI*2;W(b,new ti(.24,0),wn(D%2?"#ffe89e":"#9cecff",2),Math.cos(P)*2.15,Math.sin(P*2)*.65,Math.sin(P)*2.15,!1).scale.set(.7,1.5,.7)}let x=Ge(b,"#ffe28e",11.5,0,0,0,.85),y=(D,P,U,B,z)=>{let J=new Bt;J.rotation.set(U,B,z),W(J,new xe(D,P,14,64),ke,0,0,0,!1),W(J,new xe(D,P*.34,8,64),e,0,0,0,!1);for(let G=0;G<8;G++){let $=G/8*Math.PI*2;W(J,ye(P*1.45,10),G%2?e:t,Math.cos($)*D,Math.sin($)*D,0,!1)}return b.add(J),J},E=y(2.95,.13,.65,.2,.35),A=y(3.65,.11,-.55,.4,-.45);W(b,new xe(1.9,.045,10,48),ke,0,0,0,!1).rotation.x=Math.PI/2;let L=W(i,$t(.14,.38,36,12),new he({color:"#ffe2a6",transparent:!0,opacity:.14,blending:hn,depthWrite:!1}),0,23,u,!1),M=new Ts("#ffd68a",46,28,1.5);return M.position.set(0,7.2,2.2),i.add(M),ko(i,"#ffd47e",18,14,0,2.4,.36),{group:i,crystal:R,innerCrystal:v,crystalGroup:b,crystalHalo:x,ring1:E,ring2:A,fountainJet:r,ripple1:a,ripple2:l,beam:L,lamp:M}}function wd(){let i=new Bt,t=new ge({color:"#ffd188",roughness:.12,metalness:.12,emissive:"#ffb347",emissiveIntensity:.72,envMapIntensity:1.8,transparent:!0,opacity:.76}),e=wn("#ffd574",2.2),n=wn("#ffe39a",2.6);W(i,$t(6.4,6.8,.22,36),An,0,.11,0,!0),W(i,$t(5.7,6,.22,36),Fn,0,.32,0,!0),W(i,new xe(6.42,.045,8,48),e,0,.22,0,!1).rotation.x=Math.PI/2,W(i,new xe(5.72,.045,8,48),e,0,.43,0,!1).rotation.x=Math.PI/2,W(i,$t(4.3,4.3,.08,28),Ee("#422316"),0,.45,0,!1);for(let o=0;o<4;o++){let a=-.15+o/3*Math.PI*.85;W(i,ye(.24,10),n,Math.sin(a)*3.1,3.25,Math.cos(a)*3.1,!1),W(i,$t(.03,.03,.65,6),ke,Math.sin(a)*3.1,3.6,Math.cos(a)*3.1,!1)}W(i,new $e(4.75,4.75,3.7,36,1,!1,-.35,Math.PI*1.15),t,0,2.25,0,!1);for(let o=0;o<=8;o++){let a=-.35+o/8*Math.PI*1.15;W(i,Oe(.14,3.8,.22),ke,Math.sin(a)*4.82,2.25,Math.cos(a)*4.82)}for(let o of[1.2,2.6,3.85]){let a=W(i,new xe(4.82,.055,8,36,Math.PI*1.15),ke,0,o,0,!1);a.rotation.x=Math.PI/2,a.rotation.z=-Math.PI*.5+.35}W(i,$t(6.15,5.75,.36,40),Fn,0,4.25,0,!0),W(i,$t(5.1,5.4,.28,36),An,0,4.56,0,!0),W(i,new xe(6.16,.11,10,48),e,0,4.22,0,!1).rotation.x=Math.PI/2,W(i,new xe(5.12,.06,8,44),e,0,4.68,0,!1).rotation.x=Math.PI/2;for(let o=0;o<20;o++){let a=o/20*Math.PI*2;W(i,ye(.06,8),n,Math.cos(a)*5.9,4.02,Math.sin(a)*5.9,!1)}let s=tn(1024,384,(o,a,l)=>{o.fillStyle="rgba(28, 16, 10, 0.94)",o.fillRect(0,0,a,l),o.strokeStyle="rgba(255, 218, 130, 0.85)",o.lineWidth=8,o.strokeRect(12,12,a-24,l-24),o.fillStyle="#ffe8aa",o.textAlign="center",o.shadowColor="rgba(255, 200, 90, 0.75)",o.shadowBlur=Rn?0:18,o.font='700 46px "Playfair Display", Georgia, serif',o.fillText("\u2605",a/2,78),o.font='700 112px "Playfair Display", Georgia, serif',o.fillText("BCOPZ",a/2,202),o.font='600 44px "Outfit", system-ui, sans-serif',o.fillStyle="#fff5dc",o.fillText("FRIEND SELECTION",a/2,290)});W(i,Oe(4.5,1.65,.14),new he({map:s}),2.55,2.75,4.25,!1).rotation.y=.55;let r=Ee("#5c3520",{roughness:.65});for(let[o,a]of[[5.6,2.8],[4.2,5.1],[6.2,.4]]){W(i,$t(.45,.45,.06,20),Fn,o,.82,a,!1),W(i,new xe(.45,.02,8,24),ke,o,.82,a,!1).rotation.x=Math.PI/2,W(i,$t(.06,.22,.8,12),ke,o,.4,a,!1),W(i,ye(.09,10),n,o,.94,a,!1),W(i,$t(.045,.035,.07,10),Fn,o-.18,.88,a+.14,!1),W(i,$t(.045,.035,.07,10),Fn,o+.18,.88,a-.14,!1);for(let l of[-1,1]){let c=o+l*.68;W(i,$t(.2,.2,.05,14),r,c,.46,a,!1),W(i,$t(.03,.04,.46,8),ke,c,.23,a,!1),W(i,Oe(.05,.4,.34),r,c+l*.18,.68,a,!1)}}return Oh(i,5.7,.2,5.2,.88,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578"),Oh(i,-.6,.2,6.2,.78,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578"),ko(i,"#ffc468",11,10,2.6,4.8,.56),{group:i}}function Ad(){let i=new Bt,t=vd(),e=Ee("#38395d",{roughness:.88,flatShading:!0}),n=Ee("#1e6245",{roughness:.75}),s=wn("#7ce6ff",2.2),r=wn("#ffd574",2.2);Sd(i,5.5,6.8,e,s),W(i,$t(5.7,5.4,.5,28),Fn,0,.18,0,!0),W(i,$t(5.2,5.2,.22,28),n,0,.48,0,!1),W(i,new xe(5.72,.09,10,42),r,0,.45,0,!1).rotation.x=Math.PI/2;for(let d=0;d<6;d++){let f=-Math.PI*.75+d/5*Math.PI*1.1;W(i,$t(.12,.15,1.5,14),An,Math.cos(f)*4.8,1.25,Math.sin(f)*4.8,!1),W(i,ye(.14,12),r,Math.cos(f)*4.8,2.08,Math.sin(f)*4.8,!1)}for(let[d,f]of[[2.8,2.6],[-3.2,-2.1]])W(i,Oe(.36,.65,.36),An,d,.82,f,!1),W(i,ye(.14,10),r,d,1.25,f,!1),W(i,On(.3,.25,4),ke,d,1.46,f,!1).rotation.y=Math.PI/4;Oh(i,-.3,.5,-.4,1.75,"#563222",[{color:"#ff5db1",emissive:"#941c64",ei:.42},{color:"#ff8ad0",emissive:"#ad2a78",ei:.38},{color:"#e64998",emissive:"#821856",ei:.35}],"#ffd578"),mt||Ge(i,"#ffd478",8,-.2,4.4,.2,.68);let o=new he({map:t,transparent:!0,opacity:.92,side:Tn,blending:hn,depthWrite:!1}),a=W(i,new cn(2.3,10.2,4,8),o,-1.6,-4.7,4.4,!1);a.rotation.y=-.35;let l=W(i,new cn(1.5,9.6,4,8),o,-1.45,-4.5,4.55,!1);l.rotation.y=-.35,mt||Ge(i,"#a6f0ff",4.2,-1.6,.15,4.5,.65);let c=new Xn([Ci(-3.4,.35,3.8),Ci(-6.8,-.8,5.4),Ci(-9.4,-2.5,3.6),Ci(-11.2,-4.3,.6)]),u=W(i,new mi(c,32,.72,10,!1),Fn,0,0,0,!1);u.scale.y=.24;let h=22;for(let d=0;d<=h;d++){let f=d/h,p=c.getPoint(f),_=c.getTangent(f),m=Ci(-_.z,0,_.x).normalize(),g=W(i,Oe(1.38,.14,.44),An,p.x,p.y+.08,p.z,!1);if(g.rotation.y=Math.atan2(_.x,_.z),d%2===0)for(let S of[-1,1]){let b=p.x+m.x*S*.66,v=p.z+m.z*S*.66;W(i,$t(.035,.045,.55,6),ke,b,p.y+.36,v,!1),d%4===0&&W(i,ye(.065,8),r,b,p.y+.68,v,!1)}}for(let d of[-1,1]){let f=[];for(let p=0;p<=16;p++){let _=p/16,m=c.getPoint(_),g=c.getTangent(_),S=Ci(-g.z,0,g.x).normalize();f.push(Ci(m.x+S.x*d*.66,m.y+.62,m.z+S.z*d*.66))}W(i,new mi(new Xn(f),24,.05,6,!1),r,0,0,0,!1)}return{group:i,wfMap:t}}function Rd(){let i=new Bt,t=vd(),e=Ee("#383a60",{roughness:.88,flatShading:!0}),n=Ee("#1e5b44",{roughness:.78}),s=wn("#ffd574",2.1),r=wn("#7ce6ff",2.2),o=[],a=[[-22,11.5,-36,1.35,!0],[-13,18.8,-52,.95,!1],[14,19.6,-48,1.18,!0],[25,13.8,-38,.88,!1]];for(let[l,c,u,h,d]of a){let f=new Bt;f.position.set(l,c,u),f.scale.setScalar(h),f.userData.baseY=c,f.userData.phase=l*.3,Sd(f,3.7,5.4,e,r),W(f,$t(3.8,3.5,.45,22),Fn,0,.15,0,!1),W(f,$t(3.4,3.4,.18,22),n,0,.42,0,!1),W(f,new xe(3.82,.06,8,28),s,0,.38,0,!1).rotation.x=Math.PI/2;for(let[p,_,m,g]of[[0,0,3.6,.85],[-1.45,.5,2.4,.55],[1.35,-.4,2.7,.6]])W(f,$t(g*.8,g,m,10),Fn,p,m*.5+.4,_,!1),W(f,On(g*.95,m*.55,10),ke,p,m+m*.27+.4,_,!1),W(f,ye(.18,8),s,p,m+m*.56+.45,_,!1),W(f,Oe(.14,m*.5,.14),r,p,m*.5+.4,_+g*.85,!1);d&&(W(f,new cn(1.45,9),new he({map:t,transparent:!0,opacity:.88,side:Tn,blending:hn,depthWrite:!1}),.2,-4.2,3.4,!1),mt||Ge(f,"#9ceeff",3.2,.2,.1,3.4,.55)),i.add(f),o.push(f)}return{group:i,islands:o}}function Cd(){let i=new Bt,t=je("futGold",()=>Ee("#c9963f",{metalness:.88,roughness:.25})),e=je("bollardGlass",()=>wn("#ffe394",2.6));W(i,$t(.24,.32,.24,16),An,0,.12,0),W(i,$t(.16,.22,.26,16),t,0,.36,0),W(i,$t(.08,.11,2.05,14),t,0,1.5,0),W(i,$t(.19,.19,.12,16),t,0,2.5,0),W(i,$t(.16,.16,.72,16),e,0,2.9,0,!1);for(let r=0;r<4;r++){let o=r/4*Math.PI*2;W(i,Oe(.04,.74,.04),t,Math.cos(o)*.18,2.9,Math.sin(o)*.18,!1)}W(i,On(.27,.26,16),t,0,3.38,0),W(i,ye(.08,8),e,0,3.55,0,!1);let n=je("lampPine",()=>Ee("#1d633d",{roughness:.72})),s=je("lampBow",()=>Ee("#d62828",{roughness:.45}));return W(i,new xe(.19,.065,8,18),n,0,2.38,0,!1).rotation.x=Math.PI/2,W(i,ye(.085,8),s,0,2.38,.24,!1).scale.set(1.5,.85,.7),W(i,ye(.045,8),ke,-.14,2.26,.16,!1),W(i,ye(.045,8),ke,.14,2.26,.16,!1),mt||Ge(i,"#ffcb6e",3,0,2.9,0,.65),ko(i,"#ffc060",7.8,7.8,0,0,.48),i}function Pd(){let i=new Bt,t=new he({color:"#ffe29a",fog:!1}),e=(r,o,a,l=0,c=1,u=1)=>{let h=new Zt(r,t);return h.position.set(o,a,0),h.rotation.z=l,h.scale.set(c,u,.3),i.add(h),h},n=new mr;n.moveTo(-1.5,.9),n.quadraticCurveTo(-1.3,0,-.4,0),n.lineTo(.7,0),n.quadraticCurveTo(1.4,.2,1.2,.8),n.quadraticCurveTo(.6,.4,-.5,.55),n.lineTo(-1.5,.9),e(new Mo(n,{depth:.3,bevelEnabled:!1}),0,0),e(new xe(1.5,.06,6,24,Math.PI*.55),0,1.2,Math.PI*1.22),e(ye(.42),-.3,.85),e(ye(.24),-.15,1.38),e(On(.2,.5,8),-.35,1.65,.7),e(ye(.45),-1.05,1.05);let s=[];for(let r=0;r<3;r++){let o=2.7+r*1.8;e(ye(.4),o,.7,0,1.5,.8),e($t(.12,.18,.7,8),o+.55,1.05,-.6),e(ye(.2),o+.8,1.4,0,1.4,1);for(let a of[-1,1])e($t(.025,.035,.55,5),o+.75+a*.1,1.8,-a*.45);for(let a of[-.35,.3])s.push(e($t(.05,.05,.75,6),o+a,.25,a*2));e(Oe(1.3,.03,.05),o-.95,.75)}return Ge(i,"#ffd474",1.2,7.4,1.35,.3,1),{group:i,legs:s}}function Id(i="BCOPZ"){let t=new Bt,e=je("boardWood",()=>Ee("#784828",{roughness:.68,metalness:.05,envMapIntensity:.9})),n=je("boardSnow",()=>Ee("#eef5ff",{roughness:.42,metalness:.02,envMapIntensity:1})),s=je("boardCrimson",()=>Ee("#941624",{roughness:.46,metalness:.14,envMapIntensity:1.15})),r=je("boardCrimsonBack",()=>Ee("#640c16",{roughness:.52,metalness:.1})),o=je("boardHollyLeaf",()=>Ee("#1d7042",{roughness:.4,metalness:.08,envMapIntensity:1.1})),a=je("boardHollyDark",()=>Ee("#124d2c",{roughness:.48,metalness:.05})),l=je("boardBerry",()=>Ee("#e03140",{roughness:.2,metalness:.15,envMapIntensity:1.5})),c=je("boardWire",()=>Ee("#c9a258",{roughness:.35,metalness:.7}));ko(t,"#080c1c",14.5,2.2,0,0,.44),ko(t,"#ffd484",8.2,3,0,.25,.34),W(t,Oe(4.96,.16,.68),An,0,.08,0),W(t,Oe(4.56,.12,.48),ke,0,.19,0);for(let[y,E,A,L,M]of[[-2.05,.33,1.1,.14,.32],[.1,.35,1.35,.12,.28],[2.05,.33,1.05,.14,.32],[-1.4,-.32,1.2,.13,.28],[1.4,-.32,1.2,.13,.28]])W(t,ye(.5,10),n,y,L*.35,E,!1).scale.set(A,L*1.4,M);W(t,Oe(3.96,.42,.16),s,0,.44,0),W(t,Oe(4.02,.045,.18),ke,0,.65,0),W(t,Oe(4.02,.045,.18),ke,0,.23,0);for(let y of[-1,1]){let E=W(t,Oe(.7,.36,.1),r,y*2.18,.4,-.09);E.rotation.y=y*.34,E.rotation.z=y*-.06}let u=tn(768,128,(y,E,A)=>{let L=y.createLinearGradient(0,0,0,A);L.addColorStop(0,"#b01b2b"),L.addColorStop(.5,"#921422"),L.addColorStop(1,"#690c16"),y.fillStyle=L,y.fillRect(0,0,E,A),y.strokeStyle="rgba(255, 218, 134, 0.88)",y.lineWidth=4,y.strokeRect(5,5,E-10,A-10),y.fillStyle="#fff5dc",y.textAlign="center",y.textBaseline="middle",y.shadowColor="rgba(0,0,0,0.45)",y.shadowBlur=Rn?0:6,y.font='700 46px "Outfit", system-ui, sans-serif',y.fillText("\u2744  MERRY CHRISTMAS  \u2744",E/2,A/2+2)}),h=new ge({map:u,roughness:.44,metalness:.16,emissive:new At("#2e060b"),emissiveIntensity:.35,envMapIntensity:1.15});W(t,new cn(3.86,.35),h,0,.44,.084,!1);let d=W(t,new cn(3.86,.35),h,0,.44,-.084,!1);d.rotation.y=Math.PI;let f=y=>tn(1024,300,(E,A,L)=>{if(E.clearRect(0,0,A,L),E.textAlign="center",E.textBaseline="middle",E.font='800 220px "Playfair Display", Georgia, serif',y){let M=E.createLinearGradient(0,42,0,L-42);M.addColorStop(0,"#fffdf6"),M.addColorStop(.32,"#ffebb0"),M.addColorStop(.7,"#e2ae52"),M.addColorStop(1,"#a66d20"),E.lineJoin="round",E.lineWidth=6,E.strokeStyle="#8a5718",E.strokeText(i,A/2,L/2+8),E.fillStyle=M,E.fillText(i,A/2,L/2+8),E.lineWidth=2,E.strokeStyle="rgba(255, 250, 224, 0.85)",E.strokeText(i,A/2,L/2+8)}else E.lineJoin="round",E.lineWidth=8,E.strokeStyle="#5c360c",E.strokeText(i,A/2,L/2+8),E.fillStyle="#8c571c",E.fillText(i,A/2,L/2+8)}),p=new ge({map:f(!0),alphaTest:.35,side:Tn,roughness:.22,metalness:mt?.36:.82,emissive:new At("#6e4710"),emissiveIntensity:mt?.38:.28,envMapIntensity:2.2}),_=new ge({map:f(!1),alphaTest:.35,side:Tn,roughness:.34,metalness:mt?.28:.68,emissive:new At("#3a2206"),emissiveIntensity:mt?.28:.22,envMapIntensity:1.45}),m=new cn(4.4,1.3),g=mt?4:8,S=g>1?.22/(g-1):0;for(let y=0;y<g;y++){let E=y===g-1||y===0;W(t,m,E?p:_,0,1.24,-.11+y*S,!1)}let b=Ge(t,"#ffd472",3.6,0,1.22,.14,.24),v=wn("#fff0b5",2.2),C=[-2.42,2.42].map((y,E)=>{let A=W(t,new ti(.16,0),v,y,1.3,.08,!1);return A.scale.set(.85,1.35,.45),A.userData.phase=E*1.6,mt||Ge(t,"#ffe28e",1.15,y,1.3,.08,.48),A});for(let y of[-1,1]){let E=y*2.24;for(let[A,L,M,D,P,U,B]of[[0,.05,0,.15,y*.4,y*-.5,!1],[y*.14,.22,-.04,.1,y*.2,y*-1.05,!0],[y*.18,-.1,.03,-.1,y*.3,y*.35,!1],[y*-.1,.14,.05,.2,y*-.2,y*.65,!0]]){let z=W(t,ye(.18,10),B?a:o,E+A,.44+L,.14+M);z.scale.set(1.75,.72,.28),z.rotation.set(D,P,U)}for(let[A,L,M]of[[0,.04,.09],[y*-.11,.14,.07],[y*-.07,-.06,.1]])W(t,ye(.082,10),l,E+A,.44+L,.14+M)}let R=wn("#ffe096",2),x=[];for(let y of[-1,1]){let E=y*2.65,A=y*6.95,L=4,M=U=>-Math.pow(Math.abs(U)-2.4,2)*.042,D=Array.from({length:L},(U,B)=>{let z=Fe.lerp(E,A,B/(L-1));return[z,M(z)]});for(let U=0;U<D.length;U++){let[B,z]=D[U];W(t,Oe(.24,.14,.22),An,B,.07,z),W(t,Oe(.18,.94,.16),e,B,.52,z);let J=W(t,On(.14,.16,4),e,B,1.06,z);if(J.rotation.y=Math.PI/4,W(t,ye(.11,8),n,B,1.09,z,!1).scale.set(1.25,.45,1.2),(U===0||U===D.length-1)&&(W(t,Oe(.22,.05,.2),ke,B,.99,z,!1),W(t,ye(.085,8),R,B,1.21,z,!1),mt||Ge(t,"#ffd470",.75,B,1.21,z,.36)),W(t,ye(.16,8),n,B,.03,z+.06,!1).scale.set(1.3,.32,1.15),U<D.length-1){let[G,$]=D[U+1],st=(B+G)/2,Tt=(z+$)/2,Ut=Math.hypot(G-B,$-z),K=-Math.atan2($-z,G-B),pt=W(t,Oe(Ut,.1,.08),e,st,.74,Tt);pt.rotation.y=K;let It=W(t,Oe(Ut,.1,.08),e,st,.38,Tt);It.rotation.y=K;let zt=W(t,Oe(Ut*.94,.035,.085),n,st,.8,Tt,!1);zt.rotation.y=K}}let P=7;for(let U=0;U<P;U++){let B=U/(P-1),z=Fe.lerp(E,A,B),J=M(z)+.09,G=Math.sin(B*Math.PI*3)*.08,$=.88-Math.abs(G),st=new he({color:"#ffe596"}),Tt=W(t,ye(.055,8),st,z,$,J,!1);if(x.push({mesh:Tt,phase:U*.9+(y>0?1.5:0)}),mt||Ge(t,"#ffd470",.48,z,$,J+.01,.38),U<P-1){let Ut=(U+1)/(P-1),K=Fe.lerp(E,A,Ut),pt=M(K)+.08,It=Math.hypot(K-z,pt-J),zt=W(t,Oe(It,.016,.016),c,(z+K)/2,$,(J+pt)/2,!1);zt.rotation.y=-Math.atan2(pt-J,K-z),zt.rotation.z=Math.cos(B*Math.PI*3)*.1*y}}}return{group:t,bulbs:[...x.map(y=>y.mesh),...C],update(y){for(let A of x){let L=.74+.26*Math.sin(y*3.1+A.phase);A.mesh.material.color.setRGB(1*L,.88*L,.56*L)}let E=.5+.5*Math.sin(y*2.4);p.emissiveIntensity=.2+E*.28,b.scale.setScalar(1.45+E*.35),b.material.opacity=.22+E*.14;for(let A of C)A.rotation.y=y*1.6+A.userData.phase,A.position.y=1.3+Math.sin(y*2.6+A.userData.phase)*.09}}}function Ld(){let i=new Bt,t=tn(256,256,(n,s,r)=>{let o=n.createRadialGradient(s*.42,r*.38,12,s/2,r/2,s*.5);o.addColorStop(0,"#fffef6"),o.addColorStop(.65,"#f0f5ff"),o.addColorStop(1,"#c7daf7"),n.fillStyle=o,n.fillRect(0,0,s,r),Pi=51;for(let a=0;a<24;a++)n.fillStyle=`rgba(145, 172, 214, ${Jt(.08,.2)})`,n.beginPath(),n.arc(Jt(26,s-26),Jt(26,r-26),Jt(6,22),0,Math.PI*2),n.fill()}),e=W(i,new Qe(5.6,28,22),new he({map:t,fog:!1}),0,0,0,!1);return e.renderOrder=-1,Ge(i,"#d8ecff",34,0,0,0,.62),i.position.set(-42,37,-124),i}function Dd(){let i=new Bt,t=tn(512,512,(c,u,h)=>{let d=c.createRadialGradient(u/2,h/2,20,u/2,h/2,u*.48);d.addColorStop(0,"#8ed8f8"),d.addColorStop(.55,"#59aee6"),d.addColorStop(.88,"#84c4ec"),d.addColorStop(1,"#dbeeff"),c.fillStyle=d,c.fillRect(0,0,u,h),c.strokeStyle="rgba(240, 250, 255, 0.45)",c.lineWidth=2,Pi=83;for(let f=0;f<22;f++){c.beginPath();let p=Jt(40,u-40),_=Jt(40,h-40);c.moveTo(p,_),c.lineTo(p+Jt(-90,90),_+Jt(-90,90)),c.stroke()}}),e=new ge({map:t,roughness:.08,metalness:.45,envMapIntensity:2.2}),n=je("lakeSnow",()=>Ee("#eaf3ff",{roughness:.55})),s=je("lakePine",()=>Ee("#135232",{roughness:.72})),r=je("lakeTrunk",()=>Ee("#56341e",{roughness:.86})),o=je("lakeDock",()=>Ee("#784828",{roughness:.72})),a=wn("#ffe394",2.4),l=[{x:-34.5,z:-1.5,rx:12.5,rz:16.5,dockDir:1},{x:34.5,z:1.5,rx:12.5,rz:16.5,dockDir:-1}];for(let c of l){let u=new Bt;u.position.set(c.x,-.14,c.z);let h=W(u,new pi(1,mt?30:48),e,0,.04,0,!1);h.rotation.x=-Math.PI/2,h.scale.set(c.rx,c.rz,1),Pi=Math.round(Math.abs(c.x)*19);let d=mt?12:20;for(let _=0;_<d;_++){let m=_/d*Math.PI*2,g=Math.cos(m)*(c.rx+Jt(-.2,.9)),S=Math.sin(m)*(c.rz+Jt(-.2,.9));if(W(u,ye(Jt(.9,1.7),8),n,g,.05,S,!1).scale.set(1.4,.35,1.2),Math.cos(m)*c.dockDir<.35&&_%2===0){let b=Math.cos(m)*(c.rx+Jt(1.8,3.6)),v=Math.sin(m)*(c.rz+Jt(1.8,3.6)),C=Jt(2.8,4.4);W(u,$t(.16,.24,1.2,8),r,b,.55,v,!1),W(u,On(C*.36,C*.72,10),s,b,1.2+C*.25,v,!1),W(u,On(C*.28,C*.52,10),s,b,1.6+C*.48,v,!1),W(u,On(C*.24,C*.28,10),n,b,1.78+C*.56,v,!1)}}let f=c.dockDir*(c.rx-1.8);W(u,Oe(4.2,.14,1.7),o,f,.18,0,!1);for(let _ of[-.68,.68])W(u,$t(.1,.12,.65,8),o,f-c.dockDir*1.8,.32,_,!1);let p=f-c.dockDir*1.7;W(u,$t(.06,.08,1.15,8),o,p,.75,.72,!1),W(u,ye(.12,8),a,p,1.38,.72,!1),mt||Ge(u,"#ffd678",1.8,p,1.38,.72,.52),i.add(u)}return i}var Wo=200;function Lt(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.applyMatrix4(new ce().compose(new N(...e),new an().setFromEuler(new Vn(...s)),new N(...n)));let o=new At(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var Vo=i=>mt?Math.max(6,Math.round(i*.48)):Rn?Math.max(8,Math.round(i*.78)):i,Te=(i,t=24)=>{let e=Vo(t);return new Qe(i,e,Math.max(5,Math.round(e*.74)))},Ds=(i,t,e,n=20)=>new $e(i,t,e,Vo(n)),Li=(i,t,e=30)=>new xe(i,t,mt?6:10,Vo(e)),Zn=(i,t,e)=>new ln(i,t,e),Go=[Math.PI/2,0,0],Pr="#d41727",S1="#a30f1c",ai="#fdfbf7",Ns="#f7f4ee",zh="#1b1411",Hh="#f7c29e";function b1(){let i=[Lt(Te(.37,22),Pr,[0,.72,0],[1,1.06,.94]),Lt(Ds(.32,.4,.24),Pr,[0,.56,0]),Lt(Li(.38,.056),ai,[0,.45,0],[1,.93,1],Go),Lt(Li(.36,.044),zh,[0,.65,0],[1,.93,1.28],Go),Lt(Ds(.048,.048,.36),ai,[0,.85,.328],[1,1,.5],[-.3,0,0]),Lt(Li(.195,.056),ai,[0,1.04,0],[1,1,1],Go)],t=mt?8:14;for(let c=0;c<t;c++){let u=c/t*Math.PI*2;i.push(Lt(Te(.072,10),Ns,[Math.cos(u)*.38,.45,Math.sin(u)*.35],[1,.82,1]))}let e=mt?6:10;for(let c=0;c<e;c++){let u=c/e*Math.PI*2;i.push(Lt(Te(.056,10),Ns,[Math.cos(u)*.19,1.03,Math.sin(u)*.19],[1,.8,1]))}let n=[Lt(Zn(.15,.025,.03),"#ffd56b",[0,.705,.375]),Lt(Zn(.15,.025,.03),"#ffd56b",[0,.595,.375]),Lt(Zn(.028,.13,.03),"#ffd56b",[-.062,.65,.375]),Lt(Zn(.028,.13,.03),"#ffd56b",[.062,.65,.375]),Lt(Zn(.045,.022,.032),"#ffe89e",[-.02,.65,.38]),Lt(Te(.045,10),"#ffd56b",[0,.94,.345]),Lt(Te(.045,10),"#ffd56b",[0,.82,.365]),Lt(Te(.045,10),"#ffd56b",[0,.53,.378]),Lt(Zn(.11,.025,.025),"#ffd56b",[-.2,.56,.33],[1,1,1],[0,-.42,0]),Lt(Zn(.11,.025,.025),"#ffd56b",[.2,.56,.33],[1,1,1],[0,.42,0])],s=[Lt(Te(.255,22),Hh,[0,1.24,0]),Lt(Te(.175,18),ai,[0,1.07,.145],[1.18,1.06,.72]),Lt(Te(.11,14),Ns,[-.145,1.12,.145]),Lt(Te(.11,14),Ns,[.145,1.12,.145]),Lt(Te(.095,14),ai,[0,.93,.195]),Lt(Te(.075,12),Ns,[-.085,.98,.18]),Lt(Te(.075,12),Ns,[.085,.98,.18]),Lt(Te(.07,14),ai,[-.068,1.165,.252],[1.4,.62,.72],[0,0,.28]),Lt(Te(.07,14),ai,[.068,1.165,.252],[1.4,.62,.72],[0,0,-.28]),Lt(Te(.052,14),"#eb7e70",[0,1.215,.272]),Lt(Te(.048,12),"#f48f88",[-.148,1.215,.195],[1,.78,.5]),Lt(Te(.048,12),"#f48f88",[.148,1.215,.195],[1,.78,.5]),Lt(Te(.042,10),Hh,[-.25,1.24,.01],[.7,1.1,.8]),Lt(Te(.042,10),Hh,[.25,1.24,.01],[.7,1.1,.8]),Lt(Te(.155,18),ai,[0,1.19,-.14],[1.55,1,.9]),Lt(Li(.22,.056),ai,[0,1.37,-.01],[1,1,1],[Math.PI/2-.12,0,0]),Lt(new ri(.225,.27,Vo(24)),Pr,[0,1.5,-.03],[1,1,1],[-.12,0,-.08]),Lt(new ri(.115,.27,Vo(20)),Pr,[.09,1.62,-.06],[1,1,1],[0,0,-1.2]),Lt(Te(.078,16),ai,[.225,1.6,-.06]),Lt(Te(.032,10),"#1f6b45",[-.17,1.4,.16],[1.6,.6,.9],[.2,0,.4]),Lt(Te(.032,10),"#277d52",[-.13,1.43,.17],[1.6,.6,.9],[.2,0,-.3]),Lt(Te(.02,8),"#e63946",[-.15,1.41,.195]),Lt(Li(.052,.009,16),"#f2cb79",[-.085,1.27,.26]),Lt(Li(.052,.009,16),"#f2cb79",[.085,1.27,.26]),Lt(Zn(.07,.012,.012),"#f2cb79",[0,1.275,.265])],r=mt?7:12;for(let c=0;c<r;c++){let u=c/r*Math.PI*2;s.push(Lt(Te(.052,10),Ns,[Math.cos(u)*.22,1.37+Math.sin(u)*.02,Math.sin(u)*.22-.01]))}for(let c of[-.085,.085])s.push(Lt(Te(.038,12),"#1d1410",[c,1.275,.232]),Lt(Te(.013,8),"#ffffff",[c+.012,1.292,.267]),Lt(Te(.044,12),ai,[c,1.334,.226],[1.35,.45,.62]));let o=[Lt(Te(.115,14),Pr),Lt(Ds(.088,.098,.3,14),Pr,[0,-.15,0]),Lt(Li(.088,.04,20),ai,[0,-.3,0],[1,1,1],Go),Lt(Te(.085,14),"#1f6b45",[0,-.38,.01],[.95,1.15,1.05]),Lt(Te(.038,10),"#277d52",[.06,-.36,.05],[1,1.3,.9],[0,0,-.5])],a=[Lt(Ds(.112,.092,.24,14),S1,[0,-.11,0]),Lt(Li(.102,.026,18),"#4f3726",[0,-.22,0],[1,1,1],Go),Lt(Ds(.1,.108,.16,16),zh,[0,-.29,0]),Lt(Te(.112,16),zh,[0,-.36,.055],[1,.62,1.52]),Lt(Zn(.06,.04,.02),"#f2cb79",[0,-.31,.112]),Lt(Zn(.15,.026,.24),"#2b221e",[0,-.405,.05])],l=[Lt(Te(.32,18),"#955f32",[0,0,0],[1,1.14,.94]),Lt(Ds(.08,.13,.16,14),"#955f32",[.06,.34,0],[1,1,1],[0,0,-.35]),Lt(Li(.095,.024,20),"#e8ba58",[.05,.32,0],[1,1,1],[Math.PI/2,-.35,0]),Lt(Zn(.15,.15,.15),"#1f7a4c",[.09,.44,0],[1,1,1],[.4,.5,.2]),Lt(Zn(.16,.035,.16),"#ffd56b",[.09,.44,0],[1,1,1],[.4,.5,.2]),Lt(Zn(.12,.12,.12),"#d62828",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),Lt(Zn(.13,.03,.13),"#ffd56b",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),Lt(Ds(.022,.022,.2,10),"#ffffff",[-.01,.48,-.06],[1,1,1],[.2,0,.3]),Lt(Li(.045,.018,14),"#e63946",[.02,.58,-.04],[1,1,1],[.2,0,.3])];return{torso:i,buckle:n,head:s,arm:o,leg:a,sack:l}}function Nd(i){let t=new ge({vertexColors:!0,roughness:.54,metalness:.05,envMapIntensity:1.05}),e=new ge({vertexColors:!0,roughness:.18,metalness:mt?.36:.88,emissive:"#5e410d",emissiveIntensity:mt?.32:.05,envMapIntensity:1.85}),n=b1(),s={};for(let[h,d]of Object.entries(n)){let f=h==="arm"||h==="leg"?2:1,p=new Je(Mi(d),h==="buckle"?e:t,Wo*f);p.castShadow=h!=="buckle",p.receiveShadow=!1,p.frustumCulled=!1,i.add(p),s[h]=p}let r=(h,d=0,f=0,p=0)=>{let _=new Le;return _.position.set(d,f,p),h.add(_),_},o=new Le,a=r(o),l={root:o,body:a,head:r(a),armL:r(a,-.34,.95,0),armR:r(a,.34,.95,0),legL:r(a,-.14,.42,0),legR:r(a,.14,.42,0),sack:r(a,-.1,.82,-.4)};function c(h,d,f){let p=d.moving?Math.sin(d.walkPhase):0,_=d.moving?Math.cos(d.walkPhase):0,m=d.vanishing?1-d.vanishTimer/1.1:0,g=d.size*d.visible;d.vanishing&&(g*=m<.3?1+m:Math.max(0,1.3*(1-(m-.3)/.7)));let S=d.jumpTimer>0?Math.abs(Math.sin(d.jumpTimer*Math.PI*3))*.38:0,b=d.y||0;if(a.rotation.set(0,0,0),a.scale.set(1,1,1),l.head.rotation.set(0,0,0),l.sack.rotation.set(0,0,0),o.position.set(d.x,b+S+m*1.6,d.z),o.rotation.y=d.yaw+m*9,o.scale.setScalar(g),d.climbing){let v=Math.sin(d.walkPhase*1.25);a.position.y=Math.abs(v)*.08,a.rotation.set(.22,0,v*.08),l.head.rotation.set(-.18,v*.1,0),l.legL.rotation.x=Math.max(-.2,v*.95),l.legR.rotation.x=Math.max(-.2,-v*.95),l.armL.rotation.set(-1.35+v*.55,0,-.35),l.armR.rotation.set(-1.35-v*.55,0,.35),l.sack.position.y=.84,l.sack.rotation.set(-.15,0,v*.14)}else{let v=d.moving?.65:0,C=d.santaIndex||h;a.position.y=d.moving?Math.abs(_)*.075:Math.sin(f*2.2+C)*.014,a.rotation.set(d.moving?.06:0,0,p*.06),l.head.rotation.set(d.moving?-.02:Math.sin(f*1.5+C)*.04,d.moving?0:Math.sin(f*.9+C*2)*.16,-p*.04),l.legL.rotation.x=p*v,l.legR.rotation.x=-p*v,l.armL.rotation.set(-p*.58,0,-.24),d.waveTimer>0?l.armR.rotation.set(0,0,2.42+Math.sin(f*11)*.34):l.armR.rotation.set(p*.58,0,.24),l.sack.position.y=.82+(d.moving?Math.abs(p)*.07:0),l.sack.rotation.z=p*.12}o.updateMatrixWorld(!0),s.torso.setMatrixAt(h,a.matrixWorld),s.buckle.setMatrixAt(h,a.matrixWorld),s.head.setMatrixAt(h,l.head.matrixWorld),s.arm.setMatrixAt(h*2,l.armL.matrixWorld),s.arm.setMatrixAt(h*2+1,l.armR.matrixWorld),s.leg.setMatrixAt(h*2,l.legL.matrixWorld),s.leg.setMatrixAt(h*2+1,l.legR.matrixWorld),s.sack.setMatrixAt(h,l.sack.matrixWorld)}function u(h){for(let[d,f]of Object.entries(s))f.count=h*(d==="arm"||d==="leg"?2:1),f.instanceMatrix.needsUpdate=!0}return{pose:c,commit:u}}var Ud=311,Ir=(i=0,t=1)=>i+(Ud=Ud*16807%2147483647)/2147483647*(t-i),sc=2;function E1(){return tn(2048,2048,(i,t,e)=>{let n=t/2,s=e/2,r=t/61;i.clearRect(0,0,t,e),i.lineCap="round";let o=[{R:8.6,A:1.5,n:3,ph:.4,a0:.15,a1:2.9,wd:1.5},{R:8.6,A:1.5,n:3,ph:.4,a0:3.5,a1:6,wd:1.5},{R:15.2,A:2.2,n:4,ph:1.7,a0:.5,a1:3.4,wd:1.9},{R:15.2,A:2.2,n:4,ph:1.7,a0:3.9,a1:6.1,wd:1.9},{R:21.6,A:2.6,n:5,ph:2.6,a0:0,a1:2.4,wd:2.2},{R:21.6,A:2.6,n:5,ph:2.6,a0:2.9,a1:5.4,wd:2.2}],a=(l,c)=>{i.beginPath();for(let u=0;u<=160;u++){let h=l.a0+u/160*(l.a1-l.a0),d=(l.R+Math.sin(h*l.n+l.ph)*l.A+c)*r,f=n+Math.cos(h)*d,p=s+Math.sin(h)*d;u?i.lineTo(f,p):i.moveTo(f,p)}};for(let l of o){i.shadowColor="rgba(0,0,0,.55)",i.shadowBlur=Rn?0:14,i.strokeStyle="rgba(18,22,48,.78)",i.lineWidth=l.wd*2*r,a(l,0),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(190,205,240,.18)",i.lineWidth=1.4;for(let c=-.6;c<=.6;c+=.3)a(l,c*l.wd),i.stroke();i.shadowColor="#ffd27a",i.shadowBlur=Rn?0:10,i.strokeStyle="rgba(255,221,140,.95)",i.lineWidth=5,a(l,l.wd),i.stroke(),a(l,-l.wd),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,240,200,.5)",i.lineWidth=1.6,a(l,l.wd*.82),i.stroke(),a(l,-l.wd*.82),i.stroke(),i.fillStyle="rgba(255,226,150,.9)";for(let c=0;c<=38;c++){let u=l.a0+c/38*(l.a1-l.a0),h=(l.R+Math.sin(u*l.n+l.ph)*l.A)*r;i.beginPath(),i.arc(n+Math.cos(u)*h,s+Math.sin(u)*h,3.2,0,6.283),i.fill()}}})}function T1(){return tn(1024,1024,(i,t,e)=>{let n=t/2,s=e/2;i.clearRect(0,0,t,e),i.shadowColor="#ffd47a",i.shadowBlur=Rn?0:8,i.strokeStyle="rgba(255,226,150,.95)";for(let[o,a]of[[470,4],[430,2],[330,3],[210,2]])i.lineWidth=a,i.beginPath(),i.arc(n,s,o,0,6.283),i.stroke();for(let o=0;o<120;o++){let a=o/120*6.283,l=o%10===0,c=o%5===0,u=l?392:c?410:420;i.lineWidth=l?4:2,i.beginPath(),i.moveTo(n+Math.cos(a)*u,s+Math.sin(a)*u),i.lineTo(n+Math.cos(a)*430,s+Math.sin(a)*430),i.stroke()}i.fillStyle="rgba(255,240,190,.95)";let r=(o,a,l,c)=>{i.beginPath();for(let u=0;u<8;u++){let h=u/8*6.283-1.5708,d=u%2?c:l;i.lineTo(o+Math.cos(h)*d,a+Math.sin(h)*d)}i.closePath(),i.fill()};for(let o=0;o<12;o++){let a=o/12*6.283;r(n+Math.cos(a)*270,s+Math.sin(a)*270,o%3?14:24,4)}i.lineWidth=1.6,i.strokeStyle="rgba(255,226,150,.6)";for(let o=0;o<6;o++){let a=o/6*3.1416;i.beginPath(),i.moveTo(n+Math.cos(a)*330,s+Math.sin(a)*330),i.lineTo(n-Math.cos(a)*330,s-Math.sin(a)*330),i.stroke()}i.beginPath();for(let o=0;o<6;o++){let a=o/6*6.283;i.lineTo(n+Math.cos(a)*210,s+Math.sin(a)*210)}i.closePath(),i.stroke(),r(n,s,60,12)},!0)}function kh(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i*3);for(let h=0;h<i;h++){let d=t(h);r.set([d.x,d.y,d.z],h*3),o[h]=Ir();let f=new At(typeof e=="function"?e(h):e);a.set([f.r,f.g,f.b],h*3)}let l=new Ne;l.setAttribute("position",new Re(r,3)),l.setAttribute("seed",new Re(o,1)),l.setAttribute("col",new Re(a,3));let c=new yn({transparent:!0,depthWrite:!1,blending:hn,uniforms:{...s,map:{value:Ls},size:{value:n},px:{value:520}},vertexShader:`attribute float seed; attribute vec3 col; uniform float time,size,px; varying float a; varying vec3 c;
      void main(){ c=col; a=.35+.65*pow(.5+.5*sin(time*(1.2+seed*2.6)+seed*50.),2.);
      vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*(.6+.7*a)*px/-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:"uniform sampler2D map; varying float a; varying vec3 c; void main(){ gl_FragColor=vec4(c*a*1.6,1.)*texture2D(map,gl_PointCoord).a; }"}),u=new rs(l,c);return u.frustumCulled=!1,u}function Fd(i){let t=new Bt;i.add(t);let e={value:0},n={time:e},s=new he({color:new At("#ffd574").multiplyScalar(2.2)}),r=new ge({color:"#e6ecf8",roughness:.28,metalness:.15}),o=E1(),a=mt?new he({map:o,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}):new ge({map:o,emissiveMap:o,emissive:"#ffffff",emissiveIntensity:.22,transparent:!0,depthWrite:!1,roughness:.16,metalness:.25,envMapIntensity:1.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new Zt(new pi(30.5,mt?40:72),a);l.rotation.x=-Math.PI/2,l.position.set(0,.022,sc),l.receiveShadow=!mt,t.add(l);let c=new Zt(new cn(15,15),new he({map:T1(),transparent:!0,opacity:.4,depthWrite:!1,blending:hn,polygonOffset:!0,polygonOffsetFactor:-3}));c.rotation.x=-Math.PI/2,c.position.set(0,.04,sc+1.5),t.add(c);let u=30,h=29.2,d=new Je(new $e(.1,.16,1.5,mt?7:10),r,u),f=new Je(new $e(.17,.17,.07,mt?8:12),new ge({color:"#ffd478",metalness:mt?.36:.9,roughness:.2}),u),p=new Je(new Qe(.2,mt?8:14,mt?6:10),s,u),_=new Je(new xe(.18,.055,mt?6:8,mt?10:16),new ge({color:"#1d633d",roughness:.72}),u),m=new Je(new Qe(.05,6,5),new ge({color:"#d62828",roughness:.4}),u),g=new ce,S=new ce().makeRotationX(Math.PI/2),b=[];for(let E=0;E<u;E++){let A=E/u*Math.PI*2,L=Math.cos(A)*h,M=sc+Math.sin(A)*h;b.push(new N(L,1.5,M)),d.setMatrixAt(E,g.makeTranslation(L,.75,M)),f.setMatrixAt(E,g.makeTranslation(L,1.28,M)),p.setMatrixAt(E,g.makeTranslation(L,1.68,M)),_.setMatrixAt(E,g.makeTranslation(L,1.44,M).multiply(S)),m.setMatrixAt(E,g.makeTranslation(L-Math.cos(A)*.22,1.44,M-Math.sin(A)*.22))}t.add(d,f,p,_,m),d.castShadow=!mt;let v=new ss({color:"#ffe2a0",transparent:!0,opacity:.55}),C=[],R=[];for(let E=0;E<u;E++){let A=b[E],L=b[(E+1)%u],M=null;for(let D=0;D<=14;D++){let P=D/14,U=A.clone().lerp(L,P);U.y=1.6-Math.sin(P*Math.PI)*.55,M&&R.push(M,U),M=U,D%2===1&&C.push(U)}}t.add(new ro(new Ne().setFromPoints(R),v));let x=["#ffd88a","#fff4d8","#ffa8c4","#9fe8ff"];if(t.add(kh(C.length,E=>C[E],E=>x[E%4],.5,n)),!mt)for(let E=0;E<u;E+=3)Ge(t,"#ffcf7a",2.4,b[E].x,1.68,b[E].z,.35);t.add(kh(mt?36:Rn?220:650,()=>{let E=Ir(0,6.283),A=Math.sqrt(Ir())*28;return new N(Math.cos(E)*A,.07,sc+Math.sin(E)*A)},E=>E%3?"#ffe9b0":"#bfe6ff",.22,n));let y=kh(mt?14:Rn?48:120,()=>new N(Ir(-9,9),Ir(1,15),-10.8+Ir(-5,5)),"#ffe08a",.34,n);return t.add(y),{group:t,update(E){e.value=E,c.rotation.z=E*.05,y.position.y=Math.sin(E*.6)*.35}}}var Od=409,Di=(i=0,t=1)=>i+(Od=Od*16807%2147483647)/2147483647*(t-i),se=(i,t,e)=>new N(i,t,e);function k(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new ce().compose(new N(...e),new an().setFromEuler(new Vn(...s)),new N(...n)));let o=new At(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var Dt=(i,t,e)=>new ln(i,t,e),ne=(i,t=18)=>new Qe(i,t,Math.round(t*.8)),de=(i,t,e,n=16)=>new $e(i,t,e,n),en=(i,t,e=16)=>new ri(i,t,e),ni=(i,t,e=24)=>new xe(i,t,10,e),vn=new ge({vertexColors:!0,roughness:.62,metalness:.05,bumpMap:mt?null:vi,bumpScale:.014,envMapIntensity:1.15}),Ji=new ge({vertexColors:!0,roughness:.44,metalness:.04,bumpMap:mt?null:vi,bumpScale:.02,envMapIntensity:1.25}),pn=new ge({vertexColors:!0,roughness:.18,metalness:mt?.36:.84,envMapIntensity:1.85}),Wn=new he({vertexColors:!0});function on(i,t,e=!0){for(let[n,s]of t){if(!s.length)continue;let r=new Zt(Mi(s),n);r.castShadow=e&&n!==Wn,r.receiveShadow=n!==Wn,i.add(r)}}function ds(i,t,e,n,s,r,o,a,l,c,u=0){let h=[0,u,0];i.push(k(Dt(r,o,a),l,[e,n+o/2,s],[1,1,1],h)),i.push(k(Dt(r*1.04,o*.18,a*1.04),l,[e,n+o*.92,s],[1,1,1],h)),t.push(k(Dt(r*1.06,o*1.04,a*.16),c,[e,n+o/2,s],[1,1,1],h),k(Dt(r*.16,o*1.04,a*1.06),c,[e,n+o/2,s],[1,1,1],h),k(ni(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e-r*.09,n+o+.04,s],[1,1,1],[.4,u,.35]),k(ni(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e+r*.09,n+o+.04,s],[1,1,1],[.4,u,-.35]))}function Gh(i,t,e,n,s,r=.32,o=0){let a=[0,o,0];i.push(k(ni(r,r*.28,14),"#1f683e",[e,n,s],[1,1,1],a));for(let u=0;u<6;u++){let h=u/6*Math.PI*2,d=Math.cos(o)*Math.cos(h)*r,f=-Math.sin(o)*Math.cos(h)*r;t.push(k(ne(r*.14,8),u%2?"#ffd468":"#e63946",[e+d,n+Math.sin(h)*r,s+f]))}let l=e+Math.sin(o)*r*.25,c=s+Math.cos(o)*r*.25;i.push(k(ne(r*.22,8),"#d62828",[l,n-r*.85,c],[1.4,.8,.7],a))}function kd(i,t,e,n,s,r,o,a=.28){for(let l=0;l<=o;l++){let c=l/o,u=a*Di(.55,1.25);i.push(k(en(.045,u,6),"#d8f3ff",[Fe.lerp(t,s,c),e-u*.5,Fe.lerp(n,r,c)],[1,1,1],[Math.PI,0,0]))}}function Bd(i){let{w:t,h:e,d:n,wallCol:s,roofCol:r,trimCol:o,awningCol:a,signLabel:l,hasChimney:c=!0}=i,u=new Bt,h=[],d=[],f=[],p=[];h.push(k(Dt(t+.36,.5,n+.36),"#5d6584",[0,.25,0])),d.push(k(ne(.45,10),"#eef6ff",[t*.42,.2,n*.54],[1.6,.45,.75])),d.push(k(ne(.4,10),"#eef6ff",[-t*.4,.18,n*.54],[1.4,.42,.7])),h.push(k(Dt(t,e,n),s,[0,.5+e/2,0]));for(let y of[-1,1])h.push(k(de(.11,.11,e+.05,10),o,[y*(t/2),.5+e/2,n/2])),h.push(k(de(.11,.11,e+.05,10),o,[y*(t/2),.5+e/2,-n/2])),h.push(k(Dt(.12,1.35,.08),o,[y*t*.25,.5+e*.76,n/2+.02],[1,1,1],[0,0,y*.68]));h.push(k(Dt(t+.16,.16,n+.16),o,[0,.5+e*.52,0]));let _=t*.62,m=.5+e,g=Math.hypot(t*.56,_),S=Math.atan2(_,t*.5);for(let y of[-1,1]){let E=y*(t*.28),A=m+_*.48;h.push(k(Dt(g,.2,n+.55),r,[E,A,0],[1,1,1],[0,0,-y*S])),d.push(k(Dt(g*.96,.22,n+.62),"#f4f9ff",[E,A+.14,0],[1,1,1],[0,0,-y*S])),d.push(k(ne(.32,10),"#f4f9ff",[y*(t*.52),m-.04,0],[.9,.55,n*1.55]))}h.push(k(en(t*.68,_,4),s,[0,m+_*.46,0],[1.02,1,n/(t*.92)],[0,Math.PI/4,0])),kd(d,-t*.52,m-.1,n*.56,t*.52,n*.56,7,.26),h.push(k(Dt(1.15,.95,1.15),s,[0,m+_*.42,n*.26])),d.push(k(en(.9,.65,4),"#f4f9ff",[0,m+_*.42+.72,n*.26],[1,1,1],[0,Math.PI/4,0])),p.push(k(Dt(.62,.56,.08),"#ffdf8c",[0,m+_*.42,n*.26+.58])),h.push(k(Dt(.95,1.45,.16),"#543222",[-t*.24,1.22,n/2+.04])),h.push(k(de(.47,.47,.16,12),"#543222",[-t*.24,1.95,n/2+.04],[1,1,1],[Math.PI/2,0,0])),f.push(k(ne(.065,8),"#ffd875",[-t*.24+.28,1.24,n/2+.14])),Gh(h,f,-t*.24,1.56,n/2+.16,.26,0),h.push(k(Dt(.16,.06,.2),o,[-t*.24-.62,1.92,n/2+.12])),p.push(k(ne(.09,10),"#ffe394",[-t*.24-.62,1.8,n/2+.2])),h.push(k(Dt(.85,.04,.42),"#9e2a2b",[-t*.24,.52,n/2+.28])),ds(h,f,-t*.24+.48,.5,n/2+.34,.3,.24,.28,"#1f7a4c","#ffd468",.2);let b=Math.min(1.5,t*.36);p.push(k(Dt(b,1.05,.1),"#ffe296",[t*.2,1.4,n/2+.03])),h.push(k(Dt(b+.18,.1,.2),o,[t*.2,1.95,n/2+.06]),k(Dt(b+.2,.22,.3),"#6b4228",[t*.2,.85,n/2+.14]),k(Dt(.08,1.05,.12),o,[t*.2,1.4,n/2+.06])),d.push(k(ne(.18,8),"#f4f9ff",[t*.2,1,n/2+.22],[b*2.2,.55,.7]));for(let y=-1;y<=1;y++)h.push(k(ne(.11,8),"#1f683e",[t*.2+y*.32,1.03,n/2+.22])),f.push(k(ne(.05,6),"#e63946",[t*.2+y*.32,1.1,n/2+.25]));let v=t*.86,C=7;for(let y=0;y<C;y++){let E=y%2===0?a:"#fff6ea",A=-v/2+(y+.5)/C*v;h.push(k(Dt(v/C,.12,.78),E,[A,2.34,n/2+.32],[1,1,1],[.34,0,0])),h.push(k(ne(v/(C*2),8),E,[A,2.18,n/2+.68],[1,.8,.5]))}let R=.5+e*.75;for(let y of[-1,1]){let E=y*(t*.25);p.push(k(Dt(.76,.88,.08),"#ffe59e",[E,R,n/2+.03])),h.push(k(Dt(.07,.88,.12),o,[E,R,n/2+.05]),k(Dt(.76,.07,.12),o,[E,R,n/2+.05]),k(Dt(.22,.9,.1),r,[E-.5,R,n/2+.04]),k(Dt(.22,.9,.1),r,[E+.5,R,n/2+.04])),d.push(k(Dt(.88,.12,.22),"#f4f9ff",[E,R-.46,n/2+.1]))}if(l){let y=tn(512,160,(A,L,M)=>{A.fillStyle="#2b1610",A.fillRect(0,0,L,M),A.strokeStyle="#ffd574",A.lineWidth=8,A.strokeRect(10,10,L-20,M-20),A.fillStyle="#fff4d2",A.textAlign="center",A.textBaseline="middle",A.font='700 48px "Outfit", system-ui, sans-serif',A.fillText(l,L/2,M/2)}),E=new Zt(Dt(1.9,.58,.1),new he({map:y}));E.position.set(0,2.75,n/2+.12),u.add(E)}let x=null;if(c){let y=t*.28,E=-n*.18,A=m+_*.65;h.push(k(Dt(.68,1.5,.68),"#736578",[y,A,E])),h.push(k(Dt(.82,.18,.82),"#584d5e",[y,A+.78,E])),d.push(k(ne(.4,10),"#f4f9ff",[y,A+.9,E],[1.1,.35,1.1])),x=se(y,A+1,E)}return on(u,[[vn,h],[Ji,d],[pn,f],[Wn,p]]),mt||Ge(u,"#ffd480",4.2,0,2,n/2+1.1,.22),{group:u,chimneyTop:x}}function w1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(k(Dt(3.4,.7,3.4),"#5b6484",[0,.35,0])),t.push(k(Dt(2.7,5.2,2.7),"#e3cfb4",[0,3.3,0]));for(let[h,d]of[[-1.35,-1.35],[1.35,-1.35],[-1.35,1.35],[1.35,1.35]])t.push(k(Dt(.28,5.3,.28),"#5a3928",[h,3.3,d]));t.push(k(Dt(3,.28,3),"#5a3928",[0,6,0])),e.push(k(Dt(3.08,.16,3.08),"#f4f9ff",[0,6.18,0]));for(let[h,d]of[[-1.05,-1.05],[1.05,-1.05],[-1.05,1.05],[1.05,1.05]])t.push(k(de(.16,.18,2.1,12),"#5a3928",[h,7.25,d])),t.push(k(en(.24,.65,4),"#736578",[h*1.28,6.55,d*1.28],[1,1,1],[0,Math.PI/4,0])),n.push(k(ne(.08,10),"#ffd468",[h*1.28,6.92,d*1.28]));t.push(k(en(2.15,3.6,4),"#9e2a2b",[0,10,0],[1,1,1],[0,Math.PI/4,0])),e.push(k(en(2.22,1.4,4),"#f4f9ff",[0,10.95,0],[1,1,1],[0,Math.PI/4,0])),n.push(k(de(.06,.09,.9,8),"#ffd56b",[0,12.1,0])),s.push(k(ne(.32,10),"#ffe394",[0,7.6,0]));let r=new Zt(k(en(.45,.72,14),"#ffd369",[0,-.35,0]),pn);r.position.set(0,7.95,0),i.add(r);let o=new Zt(k(new ti(.42,0),"#ffe48f",[0,0,0],[1,1.25,.45]),Wn);o.position.set(0,12.65,0),i.add(o);let a=tn(256,256,(h,d,f)=>{h.fillStyle="#fff7df",h.beginPath(),h.arc(d/2,f/2,118,0,Math.PI*2),h.fill(),h.strokeStyle="#5a3928",h.lineWidth=10,h.stroke(),h.fillStyle="#2b1b12";for(let p=0;p<12;p++){let _=p/12*Math.PI*2;h.beginPath(),h.arc(d/2+Math.cos(_)*92,f/2+Math.sin(_)*92,p%3===0?7:4,0,Math.PI*2),h.fill()}}),l=new he({map:a});for(let[h,d,f,p]of[[0,4.7,1.38,0],[1.38,4.7,0,Math.PI/2],[-1.38,4.7,0,-Math.PI/2]]){let _=new Zt(new pi(.86,24),l);_.position.set(h,d,f),_.rotation.y=p,i.add(_),n.push(k(ni(.88,.08,20),"#ffd369",[h,d,f],[1,1,1],[0,p,0]))}let c=new Zt(Dt(.05,.62,.04),new he({color:"#2b1b12"}));c.geometry.translate(0,.25,0),c.position.set(0,4.7,1.4);let u=new Zt(Dt(.07,.42,.04),new he({color:"#5a3928"}));return u.geometry.translate(0,.16,0),u.position.set(0,4.7,1.395),u.rotation.z=.85,i.add(c,u),s.push(k(Dt(.82,1.3,.08),"#ffe08c",[0,2,1.36])),Gh(t,n,0,3.25,1.42,.34,0),on(i,[[vn,t],[Ji,e],[pn,n],[Wn,s]]),mt||Ge(i,"#ffd478",5.5,0,7.6,0,.38),{group:i,bell:r,star:o,handMin:c}}function zd(i){let t=new Bt,e=[],n=[],s=[],r=[];e.push(k(Dt(3,.95,1.75),"#6b4228",[0,.48,0]),k(Dt(3.16,.14,1.96),"#8c5838",[0,.98,.06]));for(let f of[-1.36,1.36]){e.push(k(de(.09,.1,2.55,12),"#d62828",[f,1.35,.72]));for(let p=0;p<4;p++)e.push(k(de(.098,.098,.14,12),"#fff8f0",[f,.6+p*.52,.72]));e.push(k(de(.09,.1,2.45,12),"#5a3520",[f,1.3,-.72]))}s.push(k(ne(.11,10),"#ffd468",[-1.52,3.05,0])),s.push(k(ne(.11,10),"#ffd468",[1.52,3.05,0])),e.push(k(Dt(2.9,1.6,.12),"#51301d",[0,1.8,-.75]));let o=i==="cocoa"?"#c92a2a":"#1f7a4c";for(let f=0;f<8;f++){let p=f%2===0?o:"#fff5e4",_=-1.5+(f+.5)*(3/8);e.push(k(Dt(3/8,.14,1.3),p,[_,2.75,.45],[1,1,1],[.35,0,0])),e.push(k(Dt(3/8,.14,1.2),p,[_,2.72,-.45],[1,1,1],[-.35,0,0]))}n.push(k(ne(.45,10),"#f4f9ff",[0,3.05,0],[3.6,.45,1.2])),kd(n,-1.45,2.45,.95,1.45,.95,6,.22),e.push(k(de(.09,.09,2.9,10),"#1c633b",[0,2.38,.82],[1,1,1],[0,0,Math.PI/2]));for(let f=0;f<7;f++){let p=-1.2+f*.4;r.push(k(ne(.065,8),f%2?"#ffd875":"#ff9fb8",[p,2.3,.88]))}let a=i==="cocoa"?"HOT COCOA":"TOYS & GIFTS",l=tn(512,128,(f,p,_)=>{f.fillStyle="#2b1610",f.fillRect(0,0,p,_),f.strokeStyle="#ffd574",f.lineWidth=7,f.strokeRect(8,8,p-16,_-16),f.fillStyle="#fff5dc",f.textAlign="center",f.textBaseline="middle",f.font='700 44px "Outfit", system-ui, sans-serif',f.fillText(a,p/2,_/2)}),c=new Zt(Dt(1.9,.46,.08),new he({map:l}));if(c.position.set(0,2.95,.56),t.add(c),i==="cocoa"){for(let[f,p,_]of[[-.85,.3,"#d62828"],[-.52,.42,"#1f7a4c"],[-.2,.26,"#d62828"]])e.push(k(de(.085,.075,.16,10),_,[f,1.13,p])),n.push(k(ne(.075,8),"#fffaf2",[f,1.22,p],[1,.75,1]));e.push(k(Dt(.54,.36,.44),"#a65e2e",[.45,1.23,.3])),n.push(k(en(.42,.34,4),"#fff8ee",[.45,1.54,.3],[1,1,1],[0,Math.PI/4,0])),r.push(k(Dt(.14,.18,.04),"#ffe08c",[.45,1.18,.53]));for(let f of[.95,1.18])s.push(k(de(.08,.08,.26,10),"#ff6b6b",[f,1.18,.35])),s.push(k(ne(.075,8),"#ffd468",[f,1.32,.35]))}else e.push(k(de(.08,.09,.28,10),"#d62828",[-.75,1.2,.32]),k(ne(.08,10),"#f6be9a",[-.75,1.38,.32]),k(de(.09,.08,.16,10),"#1d1b2e",[-.75,1.5,.32])),e.push(k(de(.14,.16,.1,12),"#6b4228",[.05,1.1,.35])),r.push(k(ne(.16,12),"#d8f5ff",[.05,1.26,.35])),e.push(k(Dt(.42,.18,.18),"#1f7a4c",[.85,1.14,.32])),e.push(k(de(.07,.07,.22,10),"#d62828",[.92,1.26,.32],[1,1,1],[0,0,Math.PI/2])),s.push(k(de(.04,.06,.14,8),"#ffd468",[1,1.35,.32]));ds(e,s,-1.78,0,.3,.56,.44,.52,"#d62828","#ffd468",.2),ds(e,s,-1.75,.44,.28,.38,.32,.38,"#1f7a4c","#ffe6a0",-.3),ds(e,s,1.76,0,.35,.5,.4,.48,"#2b6cb0","#ffd468",-.25);let u=new Bt;u.position.set(1.18,2.34,.72);let h=[],d=[];return h.push(k(de(.018,.018,.32,6),"#3a2a1e",[0,-.16,0])),d.push(k(ne(.11,10),"#ffe394",[0,-.36,0])),h.push(k(en(.15,.12,8),"#3a2a1e",[0,-.26,0])),on(u,[[vn,h],[Wn,d]],!1),t.add(u),on(t,[[vn,e],[Ji,n],[pn,s],[Wn,r]]),mt||Ge(t,"#ffd078",4.6,0,1.9,.5,.26),{group:t,lanternPivot:u}}function A1(i=1){let t=new Bt;t.scale.setScalar(i);let e=[],n=[],s=[],r=[];e.push(k(de(.95,1.05,.28,18),"#dce4f4",[0,.14,0])),e.push(k(de(.28,.38,.9,10),"#5a3520",[0,.55,0]));let o=[[1.65,1.4,1.35],[1.38,1.25,2.05],[1.1,1.15,2.75],[.82,1,3.38],[.54,.85,3.92]],a=["#ff595e","#ffd166","#7fe2ff","#ff9ce6"];o.forEach(([h,d,f],p)=>{e.push(k(en(h,d,14),p%2?"#195c3c":"#1e6b46",[0,f,0])),n.push(k(en(h*.92,d*.35,14),"#f0f7ff",[0,f+d*.25,0]));let _=9-p;for(let m=0;m<_;m++){let g=m/_*Math.PI*2+p*.5,S=Math.cos(g)*h*.78,b=Math.sin(g)*h*.78,v=f-d*.24;s.push(k(ne(.095,8),a[(m+p)%a.length],[S,v,b])),m%2===0&&r.push(k(ne(.055,6),"#ffe69c",[S*1.06,v+.12,b*1.06]))}});let l=[];for(let h=0;h<=48;h++){let d=h/48,f=Fe.lerp(1.58,.22,d),p=d*Math.PI*8;l.push(se(Math.cos(p)*f,.88+d*3.35,Math.sin(p)*f))}s.push(k(new mi(new Xn(l),54,.032,6,!1),"#ffd468"));let c=new Zt(k(new ti(.32,0),"#ffe99e",[0,0,0],[1,1.3,.45]),Wn);c.position.set(0,4.52,0),t.add(c);let u=[[-1.25,0,.65,.48,.38,.46,"#d62828","#ffd468",.3],[1.18,0,.72,.44,.34,.44,"#2b6cb0","#fff2c6",-.4],[.2,0,1.25,.52,.36,.42,"#1f7a4c","#ffd468",.15],[-.52,0,1.24,.38,.3,.38,"#9c36b5","#ffe08c",-.25],[1.12,0,-.68,.46,.42,.46,"#e85d04","#fff4d6",.5]];for(let h of u)ds(e,s,...h);return on(t,[[vn,e],[Ji,n],[pn,s],[Wn,r]]),mt||Ge(t,"#ffe08a",4.6,0,4.5,0,.45),{group:t,star:c}}function R1(){let i=new Bt,t=[],e=[],n=[];t.push(k(Dt(4.8,.5,3.6),"#4f597a",[0,.25,0]));for(let h of[-1.25,1.25])for(let d of[-1,1])e.push(k(de(.14,.18,7.6,10),"#f2cb79",[d*1.45,3.6,h],[1,1,1],[0,0,-d*.38]));on(i,[[vn,t],[pn,e]]);let s=new Bt;s.position.set(0,6.9,0);let r=[],o=[],a=5;for(let h of[-.65,.65])r.push(k(ni(a,.11,48),"#f2cb79",[0,0,h])),r.push(k(ni(a*.65,.06,36),"#d62828",[0,0,h]));r.push(k(de(.36,.36,1.8,16),"#f2cb79",[0,0,0],[1,1,1],[Math.PI/2,0,0]));let l=[],c=["#d62828","#1f7a4c","#2b6cb0","#9c36b5"],u=mt?6:10;for(let h=0;h<u;h++){let d=h/u*Math.PI*2,f=Math.cos(d)*a,p=Math.sin(d)*a;for(let b of[-.65,.65])r.push(k(de(.04,.04,a,6),"#f2cb79",[f*.5,p*.5,b],[1,1,1],[0,0,d-Math.PI/2])),o.push(k(ne(.11,8),h%2?"#ffe394":"#7fe2ff",[f,p,b*1.12]));let _=new Bt;_.position.set(f,p,0);let m=[],g=[],S=[];g.push(k(de(.03,.03,.4,6),"#f2cb79",[0,-.2,0])),m.push(k(Dt(.86,.62,.86),c[h%c.length],[0,-.68,0])),g.push(k(en(.68,.38,4),"#f2cb79",[0,-.24,0],[1,1,1],[0,Math.PI/4,0])),S.push(k(Dt(.7,.24,.88),"#ffe394",[0,-.64,0])),on(_,[[vn,m],[pn,g],[Wn,S]],!1),s.add(_),l.push(_)}return on(s,[[pn,r],[Wn,o]],!1),i.add(s),{group:i,wheel:s,gondolas:l}}function C1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(k(de(2.45,2.6,.34,32),"#5a3520",[0,.17,0])),n.push(k(ni(2.48,.06,32),"#f2cb79",[0,.34,0],[1,1,1],[Math.PI/2,0,0])),on(i,[[vn,t],[pn,n]]);let r=new Bt,o=[],a=[],l=[],c=[];l.push(k(de(.32,.38,2.9,16),"#f2cb79",[0,1.78,0]));for(let d=0;d<12;d++){let f=d/12*Math.PI*2;o.push(k(en(.75,1.35,6),d%2?"#c92a2a":"#fff5e4",[Math.cos(f)*1.35,3.45,Math.sin(f)*1.35],[1,1,1],[0,-f,0]))}o.push(k(en(2.55,1.35,24),"#c92a2a",[0,3.65,0])),a.push(k(en(2.58,.45,24),"#f4f9ff",[0,4.1,0])),l.push(k(ni(2.55,.08,32),"#f2cb79",[0,3,0],[1,1,1],[Math.PI/2,0,0])),c.push(k(new ti(.32,0),"#ffe99e",[0,4.55,0],[1,1.3,.5]));for(let d=0;d<12;d++){let f=d/12*Math.PI*2;c.push(k(ne(.08,8),d%2?"#ffe394":"#8ae6ff",[Math.cos(f)*2.58,2.98,Math.sin(f)*2.58]))}let u=[],h=mt?4:6;for(let d=0;d<h;d++){let f=d/h*Math.PI*2,p=Math.cos(f)*1.75,_=Math.sin(f)*1.75;l.push(k(de(.035,.035,2.65,8),"#f2cb79",[p,1.65,_]));let m=new Bt;m.position.set(p,1.25,_),m.rotation.y=-f+Math.PI/2;let g=[],S=[];S.push(k(ne(.24,12),d%2?"#fff6e8":"#f2cb79",[0,0,0],[.75,.75,1.45])),S.push(k(ne(.14,10),d%2?"#fff6e8":"#f2cb79",[0,.24,.26],[.75,.85,1.15])),g.push(k(Dt(.28,.12,.22),"#d62828",[0,.16,0])),on(m,[[vn,g],[pn,S]],!1),r.add(m),u.push({mesh:m,phase:d*1.05})}return on(r,[[vn,o],[Ji,a],[pn,l],[Wn,c]],!1),i.add(r),{group:i,rotor:r,steeds:u}}function P1(){let i=new Bt,t=[],e=[],n=[],s=[];t.push(k(de(1.05,1.35,3.6,16),"#f5e3c6",[0,1.8,0]),k(en(1.38,1.6,16),"#b81d24",[0,4.4,0])),e.push(k(en(1.42,.65,16),"#f4f9ff",[0,4.88,0])),n.push(k(ni(1.08,.06,20),"#f2cb79",[0,3.6,0],[1,1,1],[Math.PI/2,0,0])),s.push(k(ne(.26,12),"#ffe394",[0,2.2,1.12])),on(i,[[vn,t],[Ji,e],[pn,n],[Wn,s]]);let r=new Bt;r.position.set(0,3.35,1.18);let o=[],a=[];a.push(k(ne(.18,12),"#f2cb79",[0,0,.08]));for(let l=0;l<4;l++){let c=l/4*Math.PI*2,u=new Bt;u.rotation.z=c,o.push(k(Dt(.12,2,.06),"#5a3520",[Math.cos(c)*1,Math.sin(c)*1,0],[1,1,1],[0,0,c+Math.PI/2]),k(Dt(.46,1.45,.04),l%2?"#d62828":"#fff5e4",[Math.cos(c)*1.25-Math.sin(c)*.22,Math.sin(c)*1.25+Math.cos(c)*.22,.03],[1,1,1],[.22,0,c+Math.PI/2]))}return on(r,[[vn,o],[pn,a]],!1),i.add(r),{group:i,blades:r}}function I1(i="#d62828"){let t=new Bt,e=[],n=[],s=[],r=[];n.push(k(ne(.62,16),"#f4f9ff",[0,.52,0],[1.05,.92,1.05]),k(ne(.45,16),"#f4f9ff",[0,1.24,0],[1.02,.95,1.02]),k(ne(.32,16),"#f4f9ff",[0,1.84,0])),e.push(k(en(.055,.26,10),"#f77f00",[0,1.84,.38],[1,1,1],[Math.PI/2,0,0]));for(let o of[-.1,.1])e.push(k(ne(.036,8),"#1c1926",[o,1.92,.29]));for(let o=-2;o<=2;o++)e.push(k(ne(.022,6),"#1c1926",[o*.055,1.73+Math.abs(o)*.015,.3]));for(let o of[1.05,1.24,1.42])e.push(k(ne(.042,8),"#1c1926",[0,o,.44]));return e.push(k(ni(.3,.075,16),i,[0,1.56,0],[1,1,1],[Math.PI/2,0,0]),k(Dt(.13,.42,.06),i,[.18,1.35,.33],[1,1,1],[-.18,0,-.22]),k(Dt(.11,.34,.06),"#ffd468",[.07,1.38,.34],[1,1,1],[-.15,0,.12])),e.push(k(de(.36,.36,.05,16),"#221e2e",[0,2.12,0],[1,1,1],[-.08,0,.06]),k(de(.22,.24,.38,14),"#221e2e",[-.02,2.32,-.02],[1,1,1],[-.08,0,.06]),k(de(.245,.245,.08,14),"#d62828",[-.01,2.18,0],[1,1,1],[-.08,0,.06])),s.push(k(ne(.045,8),"#e63946",[.22,2.18,.14])),e.push(k(de(.028,.04,.65,8),"#6b4228",[-.52,1.36,.05],[1,1,1],[0,0,.95]),k(de(.028,.04,.65,8),"#6b4228",[.52,1.36,.05],[1,1,1],[0,0,-.95])),r.push(k(ne(.09,10),"#ffe28a",[.78,1.24,.14])),e.push(k(en(.12,.1,8),"#3a2a1e",[.78,1.33,.14])),on(t,[[vn,e],[Ji,n],[pn,s],[Wn,r]]),Ge(t,"#ffd478",1.8,.78,1.24,.14,.32),t}function Hd(i){let t=new Bt,e=[],n=[],s=[];return e.push(k(de(.16,.22,.25,10),"#5d6584",[0,.12,0]),k(de(.09,.11,2.1,10),"#6b4228",[0,1.15,0])),n.push(k(ne(.15,10),"#f4f9ff",[0,2.22,0],[1.1,.65,1.1])),i.forEach((r,o)=>{let a=tn(384,96,(c,u,h)=>{c.fillStyle=o%2===0?"#7c4728":"#5c331b",c.fillRect(0,0,u,h),c.strokeStyle="#ffd574",c.lineWidth=5,c.strokeRect(6,6,u-12,h-12),c.fillStyle="#fff6de",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Outfit", system-ui, sans-serif',c.fillText(r,u/2,h/2)}),l=new Zt(Dt(1.35,.34,.08),new he({map:a}));l.position.set(o%2?-.15:.15,1.86-o*.44,.08),l.rotation.z=o%2?.06:-.06,t.add(l),n.push(k(Dt(1.28,.07,.11),"#f4f9ff",[l.position.x,l.position.y+.19,.08],[1,1,1],[0,0,l.rotation.z]))}),e.push(k(ne(.09,10),"#d62828",[.06,2.34,.02],[1.2,.9,.9])),s.push(k(en(.03,.07,6),"#ffd166",[.16,2.35,.02],[1,1,1],[0,0,-Math.PI/2])),on(t,[[vn,e],[Ji,n],[pn,s]]),t}function L1(){let i=new Bt,t=[],e=[],n=[];t.push(k(Dt(1.85,.09,.56),"#7a4a2a",[0,.48,0]),k(Dt(1.85,.44,.08),"#7a4a2a",[0,.84,-.24],[1,1,1],[-.14,0,0]));for(let s of[-.84,.84])t.push(k(Dt(.09,.48,.56),"#2c324a",[s,.24,0]),k(Dt(.09,.62,.09),"#2c324a",[s,.72,-.24]),k(ni(.14,.035,10),"#2c324a",[s,.62,.12],[.7,1,1],[0,Math.PI/2,0]));return e.push(k(ne(.28,10),"#f4f9ff",[.35,.56,.04],[2.1,.28,.7])),ds(t,n,-.45,.53,.04,.34,.26,.32,"#d62828","#ffd468",.25),on(i,[[vn,t],[Ji,e],[pn,n]]),i}function Gd(i){let t=new Bt;i.add(t);let e=[],n={clockTower:null,lanterns:[],snowmen:[],treeStars:[],ferris:null,carousel:null,windmill:null},s=[{x:-15.8,z:-18.5,ry:.45,w:4.2,h:4,d:3.6,wallCol:"#f5dec4",roofCol:"#b81d24",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"BAKERY"},{x:-21.2,z:-14.2,ry:.72,w:3.8,h:3.5,d:3.4,wallCol:"#99c2eb",roofCol:"#1d4e89",trimCol:"#3f2518",awningCol:"#198754",signLabel:"SWEETS"},{x:-24.5,z:-8.6,ry:1.05,w:4,h:3.8,d:3.5,wallCol:"#f0b7aa",roofCol:"#9e1b32",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"GIFTS"},{x:15.8,z:-18.5,ry:-.45,w:4.2,h:3.9,d:3.6,wallCol:"#f5e3c6",roofCol:"#157a48",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"TOYS"},{x:21.4,z:-14.2,ry:-.72,w:3.9,h:3.6,d:3.4,wallCol:"#e89892",roofCol:"#a81c2c",trimCol:"#3f2518",awningCol:"#198754",signLabel:"CAFE"},{x:24.5,z:-8.6,ry:-1.05,w:4,h:3.8,d:3.5,wallCol:"#a8c5eb",roofCol:"#264b8a",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"CAROLS"}];for(let ot of s){let X=Bd(ot);if(X.group.position.set(ot.x,0,ot.z),X.group.rotation.y=ot.ry,t.add(X.group),X.chimneyTop){let j=X.chimneyTop.clone().applyAxisAngle(se(0,1,0),ot.ry).add(se(ot.x,0,ot.z));e.push(j)}}let r=w1();r.group.position.set(-19.5,0,-21.2),r.group.rotation.y=.52,t.add(r.group),n.clockTower=r;let o=Bd({w:5.2,h:4.8,d:4.2,wallCol:"#eed3b3",roofCol:"#a81d25",trimCol:"#4f2d1c",awningCol:"#1f7a4c",signLabel:"SANTA WORKSHOP"});o.group.position.set(20.2,0,-21),o.group.rotation.y=-.55;let a=[],l=[];for(let ot of[-1.45,1.45])a.push(k(de(.18,.2,2.2,10),"#d62828",[ot,1.1,2.22]),k(de(.195,.195,.36,10),"#fff7ee",[ot,.6,2.22]),k(de(.195,.195,.36,10),"#fff7ee",[ot,1.4,2.22]));on(o.group,[[vn,a]]);let c=new Bt;c.position.set(0,5.2,2.15),l.push(k(ni(.7,.12,16),"#f2cb79",[0,0,0]));for(let ot=0;ot<8;ot++){let X=ot/8*Math.PI*2;l.push(k(Dt(.18,.28,.12),"#f2cb79",[Math.cos(X)*.78,Math.sin(X)*.78,0],[1,1,1],[0,0,X]))}l.push(k(ne(.24,10),"#ffe28a",[0,0,.05])),on(c,[[pn,l]],!1),o.group.add(c),mt||Ge(o.group,"#ffd27a",5.5,0,2.6,2.4,.45),n.workshopGear=c,t.add(o.group),o.chimneyTop&&e.push(o.chimneyTop.clone().applyAxisAngle(se(0,1,0),-.55).add(se(20.2,0,-21)));let u=zd("cocoa");u.group.position.set(-15.2,0,13.8),u.group.rotation.y=.65,t.add(u.group),n.lanterns.push(u.lanternPivot);let h=zd("toys");h.group.position.set(15.2,0,13.8),h.group.rotation.y=-.65,t.add(h.group),n.lanterns.push(h.lanternPivot);for(let[ot,X,j]of[[-11.6,15.8,1.08],[11.6,15.8,1.08],[-19.4,5.2,.95],[19.4,5.2,.95]]){let tt=A1(j);tt.group.position.set(ot,0,X),t.add(tt.group),n.treeStars.push(tt.star)}let d=R1();d.group.position.set(26.2,0,-16.5),d.group.rotation.y=-.45,t.add(d.group),n.ferris=d;let f=C1();f.group.position.set(-21.6,0,9.5),t.add(f.group),n.carousel=f;let p=P1();p.group.position.set(21.6,0,9.5),p.group.rotation.y=-.52,t.add(p.group),n.windmill=p;for(let[ot,X,j,tt]of[[-9.6,12.2,.45,"#d62828"],[9.6,12.2,-.45,"#1f7a4c"]]){let ft=I1(tt);ft.position.set(ot,0,X),ft.rotation.y=j,t.add(ft),n.snowmen.push({mesh:ft,baseY:0,phase:ot})}let _=Hd(["Merry Christmas \u2661","BCOPZ Town \u2192"]);_.position.set(-14.2,0,9.8),_.rotation.y=.42,t.add(_);let m=Hd(["Spread Love \u2665","\u2190 Sky Garden"]);m.position.set(14.2,0,9.8),m.rotation.y=-.42,t.add(m);let g=[[-19.8,1.2,1.35],[19.8,1.2,-1.35],[-17.2,9.8,.82],[17.2,9.8,-.82],[-8.4,-15.6,.25],[8.4,-15.6,-.25]];for(let[ot,X,j]of g){let tt=L1();tt.position.set(ot,0,X),tt.rotation.y=j,t.add(tt)}let S=new Xn([se(0,0,0),se(0,.72,0),se(.06,.92,0),se(.2,.94,0),se(.28,.8,0)]),b=new Zt(new mi(S,16,.048,8,!1),new ge({color:"#e63946",roughness:.3})),v=new Zt(new $e(.052,.052,.14,8),new ge({color:"#fff8f0",roughness:.35})),C=[];for(let ot=0;ot<6;ot++){let X=ot/5;C.push([-14.6+X*5.2,11.4+X*3.8,.4]),C.push([14.6-X*5.2,11.4+X*3.8,Math.PI-.4])}for(let ot of[-1,1])C.push([ot*9.8,-5.2,ot>0?Math.PI:0]),C.push([ot*10.6,-2.4,ot>0?Math.PI:0]);let R=new Je(b.geometry,b.material,C.length),x=new Je(v.geometry,v.material,C.length*2),y=new Le;C.forEach(([ot,X,j],tt)=>{y.position.set(ot,0,X),y.rotation.set(0,j,0),y.scale.setScalar(1),y.updateMatrix(),R.setMatrixAt(tt,y.matrix),y.position.set(ot,.24,X),y.updateMatrix(),x.setMatrixAt(tt*2,y.matrix),y.position.set(ot,.54,X),y.updateMatrix(),x.setMatrixAt(tt*2+1,y.matrix)}),t.add(R,x);let E=[],A=[];for(let[ot,X,j,tt]of[[-12.8,8.2,2.5,1],[12.8,8.2,2.5,-1],[-15.8,-1.5,1.8,1],[15.8,-1.5,1.8,-1]])ds(E,A,ot+tt*(j+.38),0,X+.85,.44,.34,.42,"#d62828","#ffd468",.3*tt),ds(E,A,ot+tt*(j+.12),0,X+1.35,.34,.28,.34,"#1f7a4c","#ffe6a0",-.25*tt),Gh(E,A,ot,.36,X+j+.12,.24,0);on(t,[[vn,E],[pn,A]]);let L=ne(1,12),M=new ge({color:"#eef6ff",roughness:.52,envMapIntensity:1.2}),D=mt?10:24,P=new Je(L,M,D);for(let ot=0;ot<D;ot++){let X=ot/D*Math.PI*2,j=28.6+Di(-.6,.8);y.position.set(Math.cos(X)*j,.08,2+Math.sin(X)*j),y.rotation.set(0,X,0),y.scale.set(Di(1.8,3.2),Di(.22,.42),Di(1,1.8)),y.updateMatrix(),P.setMatrixAt(ot,y.matrix)}P.receiveShadow=!0,t.add(P);let U=[[se(-15.2,3.1,13.8),se(-19.4,4.1,5.2)],[se(-19.4,4.1,5.2),se(-24.5,4.4,-8.6)],[se(-24.5,4.4,-8.6),se(-21.2,4.4,-14.2)],[se(-21.2,4.4,-14.2),se(-15.8,4.6,-18.5)],[se(15.2,3.1,13.8),se(19.4,4.1,5.2)],[se(19.4,4.1,5.2),se(24.5,4.4,-8.6)],[se(24.5,4.4,-8.6),se(21.4,4.4,-14.2)],[se(21.4,4.4,-14.2),se(15.8,4.6,-18.5)]],B=new ss({color:"#f2cb79",transparent:!0,opacity:.6}),z=[];for(let[ot,X]of U){let j=[];for(let tt=0;tt<=14;tt++){let ft=tt/14,ut=ot.clone().lerp(X,ft);ut.y-=Math.sin(ft*Math.PI)*1.15,j.push(ut),tt>0&&tt<14&&tt%2===0&&z.push(ut)}t.add(new dr(new Ne().setFromPoints(j),B))}let J=["#ffe294","#ff8fab","#8ae6ff","#fff5d6"],G=new Je(ne(.085,8),new he({color:"#ffffff"}),z.length),$=new At;z.forEach((ot,X)=>{y.position.copy(ot),y.rotation.set(0,0,0),y.scale.setScalar(1),y.updateMatrix(),G.setMatrixAt(X,y.matrix),G.setColorAt(X,$.set(J[X%J.length]).multiplyScalar(1.6))}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),t.add(G);let st=new Xn([se(-32,16.5,-28),se(-16,17.8,-36),se(0,18.6,-30),se(16,17.8,-36),se(32,16.5,-28),se(24,15.2,-18),se(0,14.8,-22),se(-24,15.2,-18)],!0),Tt=new he({color:"#f6d482",transparent:!0,opacity:.7}),Ut=new Zt(new mi(st,120,.06,6,!0),Tt);t.add(Ut);let K=(ot,X)=>{let j=new Bt,tt=[],ft=[],ut=[];if(ot)tt.push(k(Dt(1.1,.72,2.2),X,[0,.45,0]),k(de(.42,.42,1.35,12),"#9e1c26",[0,.68,.45],[1,1,1],[Math.PI/2,0,0]),k(Dt(1.14,.85,.9),X,[0,.92,-.55]),k(de(.14,.1,.55,10),"#2c324a",[0,1.25,.82])),ft.push(k(ni(.44,.04,14),"#ffd468",[0,.68,.95]),k(en(.48,.5,4),"#ffd468",[0,.35,1.32],[1,.7,1],[Math.PI/2,Math.PI/4,0])),ut.push(k(ne(.18,10),"#fff2b2",[0,.72,1.18])),ut.push(k(Dt(.86,.36,.06),"#ffe08c",[0,1,-.55])),mt||Ge(j,"#ffe28a",3.6,0,.75,1.35,.65);else{tt.push(k(Dt(1.04,.85,1.85),X,[0,.55,0]),k(Dt(1.14,.14,1.98),"#f4f9ff",[0,1.02,0])),ft.push(k(Dt(1.08,.1,1.9),"#ffd468",[0,.22,0]));for(let Qt of[-.52,0,.52])ut.push(k(Dt(1.08,.34,.3),"#ffe394",[0,.62,Qt]))}for(let Qt of[-.65,.65])for(let Ht of[-.54,.54])ft.push(k(de(.18,.18,.08,10),"#ffd468",[Ht,.18,Qt],[1,1,1],[0,0,Math.PI/2]));return on(j,[[vn,tt],[pn,ft],[Wn,ut]],!1),j},pt=[K(!0,"#c81d25"),K(!1,"#1f6842"),K(!1,"#c81d25"),K(!1,"#2b5b84")];pt.forEach(ot=>t.add(ot));let It=mt?8:24,zt=new Je(new $e(.28,.2,.52,10),new he({color:"#ffd884"}),It),Et=Array.from({length:It},(ot,X)=>({x:Di(-46,46),baseY:Di(8,28),z:Di(-68,-26),speed:Di(.28,.55),phase:X*.8+Di(0,3)}));t.add(zt);let Vt=[{pos:se(-15.2,0,13.8),r:2.3},{pos:se(15.2,0,13.8),r:2.3},{pos:se(-11.6,0,15.8),r:1.7},{pos:se(11.6,0,15.8),r:1.7},{pos:se(-9.6,0,12.2),r:1.1},{pos:se(9.6,0,12.2),r:1.1},{pos:se(-14.2,0,9.8),r:.9},{pos:se(14.2,0,9.8),r:.9}],Ue=new N,Wt=new N,oe=[r.bell,r.star,r.handMin,c,d.wheel,f.rotor,p.blades,...n.lanterns,...n.treeStars,...n.snowmen.map(ot=>ot.mesh),...pt];return{group:t,keepDynamic:oe,obstacles:Vt,update(ot){n.clockTower&&(n.clockTower.star.rotation.y=ot*.9,n.clockTower.bell.rotation.z=Math.sin(ot*2.1)*.16,n.clockTower.handMin.rotation.z=-ot*.25),n.treeStars.forEach((j,tt)=>{j.rotation.y=ot*.8+tt}),n.ferris&&(n.ferris.wheel.rotation.z=ot*.22,n.ferris.gondolas.forEach(j=>{j.rotation.z=-n.ferris.wheel.rotation.z})),n.carousel&&(n.carousel.rotor.rotation.y=ot*.65,n.carousel.steeds.forEach(j=>{j.mesh.position.y=1.25+Math.sin(ot*3.4+j.phase)*.28})),n.windmill&&(n.windmill.blades.rotation.z=-ot*.95),n.workshopGear&&(n.workshopGear.rotation.z=ot*.65),(!mt||(Math.floor(ot*15)&3)===0)&&(z.forEach((j,tt)=>{let ft=1.1+.75*Math.sin(ot*4.5-tt*.7);G.setColorAt(tt,$.set(J[tt%J.length]).multiplyScalar(ft))}),G.instanceColor&&(G.instanceColor.needsUpdate=!0)),n.lanterns.forEach((j,tt)=>{j.rotation.z=Math.sin(ot*1.9+tt*1.4)*.08}),n.snowmen.forEach(j=>{let tt=Math.abs(Math.sin(ot*3.2+j.phase))*.06;j.mesh.position.y=j.baseY+tt,j.mesh.rotation.z=Math.sin(ot*2.2+j.phase)*.065});let X=ot*.024%1;pt.forEach((j,tt)=>{let ft=(X-tt*.019+1)%1,ut=(ft+.005)%1;st.getPointAt(ft,Ue),st.getPointAt(ut,Wt),j.position.copy(Ue),j.lookAt(Wt)}),(!mt||(Math.floor(ot*15)&1)===0)&&(Et.forEach((j,tt)=>{let ft=7+(j.baseY+ot*j.speed)%24;y.position.set(j.x+Math.sin(ot*.5+j.phase)*1.1,ft,j.z),y.rotation.set(Math.sin(ot*.8+j.phase)*.06,ot*.3+j.phase,Math.cos(ot*.7+j.phase)*.06),y.scale.setScalar(.85+.15*Math.sin(ot*2+j.phase)),y.updateMatrix(),zt.setMatrixAt(tt,y.matrix)}),zt.instanceMatrix.needsUpdate=!0)}}}var qe=(i,t,e)=>new N(i,t,e);function at(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new ce().compose(new N(...e),new an().setFromEuler(new Vn(...s)),new N(...n)));let o=new At(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Re(l,3)),r}var rc=i=>mt?Math.max(6,Math.round(i*.6)):i,Ve=(i,t,e)=>new ln(i,t,e),jt=(i,t=18)=>{let e=rc(t);return new Qe(i,e,Math.max(5,Math.round(e*.8)))},Cn=(i,t,e,n=16)=>new $e(i,t,e,rc(n)),Vh=(i,t,e=16)=>new ri(i,t,rc(e)),Jn=(i,t,e=22)=>new xe(i,t,mt?6:10,rc(e)),Sn=new ge({vertexColors:!0,roughness:.5,metalness:.08,bumpMap:mt?null:vi,bumpScale:.012,envMapIntensity:1.2}),ps=new ge({vertexColors:!0,roughness:.16,metalness:mt?.36:.86,envMapIntensity:1.9}),Us=new he({vertexColors:!0});function Ni(i,t){for(let[e,n]of t){if(!n.length)continue;let s=new Zt(Mi(n),e);s.castShadow=e!==Us,s.receiveShadow=e!==Us,i.add(s)}}function D1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[];n.push(at(jt(.28,14),"#1f2437",[0,.34,0],[1,1.25,.95]),at(jt(.22,12),"#f8fbff",[0,.32,.12],[.92,1.15,.75]),at(jt(.21,12),"#1f2437",[0,.68,0]),at(Vh(.06,.14,8),"#ff8c00",[0,.66,.23],[1,1,1],[Math.PI/2,0,0]),at(jt(.032,8),"#ffffff",[-.075,.72,.17]),at(jt(.032,8),"#ffffff",[.075,.72,.17]),at(jt(.018,6),"#111",[-.075,.72,.198]),at(jt(.018,6),"#111",[.075,.72,.198]),at(Jn(.18,.048,14),i,[0,.54,0],[1,1,1],[Math.PI/2,0,0]),at(Ve(.08,.2,.04),i,[.1,.44,.18],[1,1,1],[0,0,-.25]),at(Ve(.12,.04,.16),"#ff8c00",[-.11,.03,.08]),at(Ve(.12,.04,.16),"#ff8c00",[.11,.03,.08]),at(jt(.032,8),"#ff8fa3",[-.13,.65,.15]),at(jt(.032,8),"#ff8fa3",[.13,.65,.15]),at(Jn(.21,.02,16),i,[0,.72,0],[1,1,1],[0,Math.PI/2,0]),at(jt(.065,10),"#fff6ee",[-.21,.7,0]),at(jt(.065,10),"#fff6ee",[.21,.7,0])),s.push(at(jt(.04,6),"#ffe38e",[0,.54,.22])),Ni(e,[[Sn,n],[Us,s]]);let r=new Zt(at(jt(.08,10),"#1f2437",[-.06,-.1,0],[.55,1.8,.9]),Sn);r.position.set(-.24,.46,0);let o=new Zt(at(jt(.08,10),"#1f2437",[.06,-.1,0],[.55,1.8,.9]),Sn);return o.position.set(.24,.46,0),e.add(r,o),{root:t,body:e,wingL:r,wingR:o}}function N1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[],r=[];n.push(at(jt(.32,14),"#8c5230",[0,.52,0],[.85,.85,1.35]),at(jt(.14,10),"#f3e5d0",[0,.52,-.44]),at(Cn(.11,.14,.34,10),"#8c5230",[0,.74,.28],[1,1,1],[.35,0,0]),at(jt(.19,12),"#9c5e38",[0,.94,.38],[.95,.95,1.18]),at(jt(.05,8),"#221814",[-.08,.98,.51]),at(jt(.05,8),"#221814",[.08,.98,.51]),at(Jn(.14,.038,12),"#d62828",[0,.72,.26],[1,1,1],[Math.PI/2-.3,0,0]),at(jt(.18,12),"#f8efe4",[0,.62,.22],[1,1.1,.85]),at(Jn(.28,.028,16),"#d62828",[0,.54,-.02],[1,.9,1.1])),s.push(at(Cn(.02,.028,.36,8),"#e6ba64",[-.11,1.18,.34],[1,1,1],[0,0,.35]),at(Cn(.02,.028,.36,8),"#e6ba64",[.11,1.18,.34],[1,1,1],[0,0,-.35]),at(Cn(.015,.02,.18,6),"#e6ba64",[-.2,1.24,.36],[1,1,1],[.3,0,.85]),at(Cn(.015,.02,.18,6),"#e6ba64",[.2,1.24,.36],[1,1,1],[.3,0,-.85]),at(jt(.045,8),"#ffd468",[0,.65,.4]),at(jt(.036,8),"#ffd468",[-.09,.68,.36]),at(jt(.036,8),"#ffd468",[.09,.68,.36])),r.push(at(jt(.055,8),i,[0,.93,.6])),Ni(e,[[Sn,n],[ps,s],[Us,r]]);let o=[];for(let[a,l]of[[-.14,.24],[.14,.24],[-.14,-.24],[.14,-.24]]){let c=new Zt(at(Cn(.045,.038,.38,8),"#6e3d21",[0,-.18,0]),Sn);c.position.set(a,.38,l),e.add(c),o.push(c)}return{root:t,body:e,legs:o}}function U1(i){let t=new Bt,e=new Bt;t.add(e);let n=[],s=[];n.push(at(Ve(.54,.48,.54),i,[0,.38,0]),at(jt(.045,8),"#ffffff",[-.1,.44,.28]),at(jt(.045,8),"#ffffff",[.1,.44,.28]),at(jt(.024,6),"#111",[-.1,.44,.315]),at(jt(.024,6),"#111",[.1,.44,.315])),s.push(at(Ve(.58,.48,.1),"#ffd468",[0,.38,0]),at(Ve(.1,.48,.58),"#ffd468",[0,.38,0])),Ni(e,[[Sn,n],[ps,s]]);let r=new Bt;r.position.set(0,.62,-.26);let o=[],a=[];o.push(at(Ve(.58,.11,.58),i,[0,0,.26])),a.push(at(Jn(.12,.035,12),"#ffd468",[-.08,.1,.26],[1,1,1],[.4,0,.35]),at(Jn(.12,.035,12),"#ffd468",[.08,.1,.26],[1,1,1],[.4,0,-.35])),Ni(r,[[Sn,o],[ps,a]]),e.add(r);let l=new Zt(at(jt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),Sn);l.position.set(-.13,0,0);let c=new Zt(at(jt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),Sn);return c.position.set(.13,0,0),t.add(l,c),{root:t,body:e,lid:r,footL:l,footR:c}}function F1(i){let t=new Bt,e=[];e.push(at(jt(.24,16),"#f8fbff",[0,.22,0],[.92,.88,1.15]),at(jt(.18,14),"#f8fbff",[0,.44,.14]),at(jt(.1,10),"#ffffff",[0,.22,-.24]),at(jt(.025,8),"#ff8fa3",[0,.44,.31]),at(jt(.022,6),"#1f1c2e",[-.065,.48,.26]),at(jt(.022,6),"#1f1c2e",[.065,.48,.26])),Ni(t,[[Sn,e]]);let n=new Zt(at(jt(.055,10),i,[0,.14,0],[.7,2.2,.5]),Sn);n.position.set(-.07,.58,.12);let s=new Zt(at(jt(.055,10),i,[0,.14,0],[.7,2.2,.5]),Sn);return s.position.set(.07,.58,.12),t.add(n,s),{root:t,earL:n,earR:s}}function O1(){let i=new Bt,t=[],e=[];t.push(at(Cn(.06,.08,2.2,12),"#d62828",[0,1.1,0]));for(let a=0;a<5;a++)t.push(at(Cn(.065,.065,.16,12),"#fff8f0",[0,.3+a*.42,0]));Ni(i,[[Sn,t]]);let n=new Bt;n.position.set(0,2.15,.1);let s=[],r=[],o=["#ff595e","#ffd166","#56f5c8","#4cc9f0","#ff9ce6","#ffffff"];for(let a=0;a<6;a++){let l=a/6*Math.PI*2;s.push(at(Vh(.24,.72,6),o[a],[Math.cos(l)*.42,Math.sin(l)*.42,0],[.55,1,.25],[0,0,l-Math.PI/2]))}return r.push(at(jt(.14,12),"#ffe394",[0,0,.06])),Ni(n,[[ps,s],[Us,r]],!1),i.add(n),{root:i,rotor:n}}function B1(i){let t=new Bt,e=[],n=[];e.push(at(Ve(.38,.44,.28),i,[0,.62,0]),at(Ve(.32,.3,.28),"#f6be9a",[0,.99,0]),at(Ve(.24,.08,.08),"#ffffff",[0,.88,.15]),at(jt(.03,6),"#111",[-.07,1.03,.15]),at(jt(.03,6),"#111",[.07,1.03,.15]),at(Cn(.19,.21,.34,12),"#1f2437",[0,1.31,0]),at(Ve(.14,.36,.12),i,[-.27,.66,0]),at(Ve(.14,.36,.12),i,[.27,.66,0]),at(Ve(.07,.48,.3),"#f8fbff",[0,.66,0],[1,1,1],[0,0,.48]),at(Cn(.12,.12,.16,14),"#d62828",[0,.5,.24]),at(Cn(.13,.13,.03,14),"#fff8ee",[0,.58,.24])),n.push(at(Ve(.4,.08,.3),"#ffd468",[0,.5,0]),at(jt(.06,10),"#ffd468",[-.27,.86,0]),at(jt(.06,10),"#ffd468",[.27,.86,0]),at(jt(.06,10),"#ffd468",[0,1.54,0]),at(Ve(.28,.04,.04),"#ffd468",[0,.72,.16]),at(Jn(.125,.015,14),"#ffd468",[0,.56,.24],[1,1,1],[Math.PI/2,0,0])),Ni(t,[[Sn,e],[ps,n]]);let s=new Zt(at(Ve(.12,.38,.14),"#1f2437",[0,-.19,0]),Sn);s.position.set(-.1,.4,0);let r=new Zt(at(Ve(.12,.38,.14),"#1f2437",[0,-.19,0]),Sn);r.position.set(.1,.4,0);let o=new Zt(Mi([at(Cn(.025,.025,.2,8),"#ffd468",[0,0,-.1],[1,1,1],[Math.PI/2,0,0]),at(Jn(.08,.02,10),"#ffd468",[0,.07,-.2]),at(Jn(.08,.02,10),"#ffd468",[0,-.07,-.2])]),ps);return o.position.set(0,.66,-.15),t.add(s,r,o),{root:t,legL:s,legR:r,key:o}}function z1(){let i=[],t=(e,n)=>{let s=new Bt,r=[],o=[],a=[];if(e)r.push(at(Ve(.76,.46,1.38),n,[0,.32,0]),at(Cn(.28,.28,.82,12),"#9e1c26",[0,.5,.28],[1,1,1],[Math.PI/2,0,0]),at(Ve(.78,.55,.58),n,[0,.64,-.36]),at(Cn(.1,.07,.36,10),"#25293d",[0,.88,.52])),o.push(at(Jn(.29,.03,14),"#ffd468",[0,.5,.65]),at(Cn(.09,.09,.14,12),"#ffd468",[0,.82,.22]),at(Ve(.04,.04,.85),"#ffd468",[-.42,.13,0]),at(Ve(.04,.04,.85),"#ffd468",[.42,.13,0]),at(Vh(.32,.34,4),"#ffd468",[0,.24,.85],[1,.7,1],[Math.PI/2,Math.PI/4,0])),a.push(at(jt(.12,10),"#fff2b2",[0,.52,.78])),a.push(at(Ve(.62,.24,.04),"#ffe08c",[0,.7,-.36])),mt||Ge(s,"#ffe28a",2.4,0,.55,.95,.55);else{r.push(at(Ve(.72,.54,1.15),n,[0,.38,0]),at(Ve(.78,.09,1.22),"#f4f9ff",[0,.68,0])),o.push(at(Ve(.74,.07,1.18),"#ffd468",[0,.16,0]));for(let l of[-.32,.32])a.push(at(Ve(.75,.22,.22),"#ffe394",[0,.42,l]))}for(let l of[-.4,.4])for(let c of[-.38,.38])o.push(at(Cn(.12,.12,.06,10),"#ffd468",[c,.12,l],[1,1,1],[0,0,Math.PI/2]));return Ni(s,[[Sn,r],[ps,o],[Us,a]]),s};return i.push(t(!0,"#d62828"),t(!1,"#1f7a4c")),mt||i.push(t(!1,"#2b6cb0")),i}function H1(i){let t=new Bt,e=[],n=[],s=[];n.push(at(jt(.42,24),i,[0,.42,0]),at(Jn(.425,.035,24),"#ffd468",[0,.42,0],[1,1,1],[Math.PI/2,0,0]),at(Jn(.422,.02,24),"#fff4d6",[0,.56,0],[.94,.94,1],[Math.PI/2,0,0]),at(Jn(.422,.02,24),"#fff4d6",[0,.28,0],[.94,.94,1],[Math.PI/2,0,0]),at(Cn(.09,.11,.12,16),"#ffd468",[0,.86,0]),at(Jn(.06,.02,16),"#ffd468",[0,.96,0]));for(let r=0;r<6;r++){let o=r/6*Math.PI*2;s.push(at(jt(.055,10),"#fff2b2",[Math.cos(o)*.43,.42,Math.sin(o)*.43]))}return Ni(t,[[Sn,e],[ps,n],[Us,s]]),t}function Vd(i){let t=new Bt;i.add(t);let e=[],n=new Map,s=(E,A,L,M)=>{let D=new Zt(new Qe(L,8,6),new he({visible:!1}));return D.userData={id:E,label:A,land:!0},i.add(D),e.push(D),n.set(E,M),D},r=new Xn([qe(0,0,2.2),qe(6.8,0,3.6),qe(8.6,0,6.2),qe(4.2,0,7.8),qe(0,0,5.2),qe(-4.2,0,7.8),qe(-8.6,0,6.2),qe(-6.8,0,3.6)],!0),o=new Je(jt(.055,6),new he({color:"#ffd884",transparent:!0,opacity:.45}),48),a=new Le;for(let E=0;E<48;E++)r.getPointAt(E/48,a.position),a.position.y=.03,a.updateMatrix(),o.setMatrixAt(E,a.matrix);t.add(o);let l=z1();l.forEach(E=>t.add(E));let c={t:0,boost:0,proxy:null};c.proxy=s("land-train","\u{1F682} Toot Santa's Plaza Train!",1.15,{color:"#ffd166",trigger(E){c.boost=3.5,E.burst(l[0].position.clone().add(qe(0,.9,0)),"#ffd166",32,3.5,.24,1),E.burst(l[0].position.clone().add(qe(0,1.1,0)),"#ffffff",18,2.2,.28,1.1,.4)}});let u=[{cx:-6.2,cz:7.4,rx:3.2,rz:2,speed:.42,phase:.2,scarf:"#ff595e"},{cx:6.4,cz:7.2,rx:3,rz:2.2,speed:-.38,phase:1.7,scarf:"#4cc9f0"},{cx:-8.2,cz:2,rx:2.4,rz:2.8,speed:.36,phase:3.1,scarf:"#ffd166"},{cx:8.2,cz:2.2,rx:2.4,rz:2.6,speed:-.4,phase:4.5,scarf:"#80ed99"}],h=(mt?u.slice(0,2):u).map((E,A)=>{let L=D1(E.scarf);t.add(L.root);let M={...E,...L,flip:0,slide:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-penguin-${A}`,"\u{1F427} Tickle Belly-Sliding Penguin!",.72,{color:"#8ce6ff",trigger(D){M.flip=1.1,M.slide=2,D.burst(M.pos.clone().add(qe(0,.6,0)),"#9beeff",26,3.2,.22,.9)}}),M}),d=[{cx:-10.8,cz:10.6,rx:2.1,rz:1.5,speed:.55,phase:.5,nose:"#ff4d6d"},{cx:10.8,cz:10.6,rx:2.1,rz:1.5,speed:-.52,phase:2.4,nose:"#ffe082"}],f=(mt?d.slice(0,1):d).map((E,A)=>{let L=N1(E.nose);t.add(L.root);let M={...E,...L,leap:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-reindeer-${A}`,"\u{1F98C} Pet Prancing Reindeer!",.85,{color:"#ffd166",trigger(D){M.leap=1.4,D.burst(M.pos.clone().add(qe(0,.9,0)),"#ffd478",28,3.4,.24,.95)}}),M}),p=[{cx:-3.8,cz:9.2,rx:2.4,rz:1.4,speed:.68,phase:1.1,col:"#e63946"},{cx:3.8,cz:9.4,rx:2.4,rz:1.4,speed:-.64,phase:3.8,col:"#2a9d8f"}],_=(mt?p.slice(0,1):p).map((E,A)=>{let L=U1(E.col);t.add(L.root);let M={...E,...L,panic:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-gift-${A}`,"\u{1F381} Catch the Runaway Gift!",.72,{color:"#ffd478",trigger(D){M.panic=1.8,D.burst(M.pos.clone().add(qe(0,.6,0)),"#ffd166",30,3.8,.22,.9),D.burst(M.pos.clone().add(qe(0,.6,0)),"#ff758f",16,3,.2,.8)}}),M}),m=[{cx:-14,cz:3.6,rx:1.4,rz:2.4,speed:.45,phase:0,col:"#c92a2a"},{cx:14,cz:3.6,rx:1.4,rz:2.4,speed:-.45,phase:2,col:"#1f6842"}],g=(mt?m.slice(0,1):m).map((E,A)=>{let L=B1(E.col);t.add(L.root);let M={...E,...L,turbo:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-nutcracker-${A}`,"\u{1F482} Wind Up Toy Nutcracker!",.82,{color:"#ff9ce6",trigger(D){M.turbo=2.4,D.burst(M.pos.clone().add(qe(0,1.1,0)),"#ffd478",24,3,.22,.85)}}),M}),S=[{cx:-17.2,cz:7.4,rx:1.3,rz:1.5,speed:.48,phase:.8,col:"#d62828"},{cx:17.2,cz:7.4,rx:1.3,rz:1.5,speed:-.48,phase:2.6,col:"#3a86ff"}],b=(mt?S.slice(0,1):S).map((E,A)=>{let L=H1(E.col);t.add(L);let M={...E,mesh:L,boing:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-bauble-${A}`,"\u{1F52E} Bounce Giant Bauble!",.72,{color:"#8ce6ff",trigger(D){M.boing=1.6,D.burst(M.pos.clone().add(qe(0,.7,0)),"#7fe2ff",24,3.2,.24,.9)}}),M}),v=[{cx:-7.8,cz:13.8,rx:1.6,rz:1.1,speed:.72,phase:.4,ear:"#f8fbff"},{cx:7.8,cz:13.8,rx:1.6,rz:1.1,speed:-.68,phase:2.2,ear:"#ffe0eb"}],C=(mt?v.slice(0,1):v).map((E,A)=>{let L=F1(E.ear);t.add(L.root);let M={...E,...L,hopBoost:0,pos:qe(E.cx,0,E.cz)};return M.proxy=s(`land-bunny-${A}`,"\u{1F430} Boop Hopping Snow-Bunny!",.65,{color:"#ffffff",trigger(D){M.hopBoost=1.6,D.burst(M.pos.clone().add(qe(0,.5,0)),"#ffd4f0",20,3,.2,.85)}}),M}),R=[{x:-13.6,z:16.5,ry:.35},{x:13.6,z:16.5,ry:-.35}].map((E,A)=>{let L=O1();L.root.position.set(E.x,0,E.z),L.root.rotation.y=E.ry,t.add(L.root);let M={...E,...L,spinBoost:0};return M.proxy=s(`land-pinwheel-${A}`,"\u{1F3A1} Spin Holiday Pinwheel!",.9,{color:"#ffd478",trigger(D){M.spinBoost=2.8,D.burst(qe(E.x,2.2,E.z),"#ffd478",24,3.2,.22,.9)}}),M.proxy.position.set(E.x,2.1,E.z),M}),x=new N,y=new N;return{group:t,proxies:e,obstacles:[{pos:c.proxy.position,r:1.3}],interact(E,A){let L=n.get(E);L&&L.trigger(A)},update(E,A){c.boost>0&&(c.boost=Math.max(0,c.boost-A));let L=c.boost>0?.14:.048;c.t=(c.t+A*L)%1,l.forEach((M,D)=>{let P=(c.t-D*.032+1)%1,U=(P+.006)%1;r.getPointAt(P,x),r.getPointAt(U,y),M.position.copy(x),M.position.y=Math.abs(Math.sin(E*(c.boost>0?18:9)+D))*.04,M.lookAt(y.x,M.position.y,y.z)}),c.proxy.position.copy(l[0].position),c.proxy.position.y+=.5,h.forEach((M,D)=>{M.flip>0&&(M.flip=Math.max(0,M.flip-A)),M.slide>0?M.slide=Math.max(0,M.slide-A):Math.random()<A*.12&&(M.slide=2.2);let P=M.slide>0?1.8:1;M.phase+=A*M.speed*P;let U=M.cx+Math.cos(M.phase)*M.rx,B=M.cz+Math.sin(M.phase)*M.rz,z=M.cx+Math.cos(M.phase+M.speed*.04)*M.rx,J=M.cz+Math.sin(M.phase+M.speed*.04)*M.rz;M.pos.set(U,0,B);let G=M.flip>0?Math.sin((1-M.flip/1.1)*Math.PI)*1.35:0;M.root.position.set(U,G,B),M.root.rotation.y=Math.atan2(z-U,J-B),M.root.rotation.x=M.flip>0?(1-M.flip/1.1)*Math.PI*2:0,M.slide>0&&M.flip<=0?(M.body.rotation.x=Math.PI*.42,M.body.position.y=.24,M.wingL.rotation.z=-.7+Math.sin(E*14+D)*.35,M.wingR.rotation.z=.7-Math.sin(E*14+D)*.35):(M.body.rotation.x=0,M.body.rotation.z=Math.sin(E*9+D)*.18,M.body.position.y=Math.abs(Math.sin(E*9+D))*.05,M.wingL.rotation.z=Math.sin(E*12+D)*.35,M.wingR.rotation.z=-Math.sin(E*12+D)*.35),M.proxy.position.set(U,.5+G,B)}),f.forEach((M,D)=>{M.leap>0&&(M.leap=Math.max(0,M.leap-A));let P=M.leap>0?1.8:1;M.phase+=A*M.speed*P;let U=M.cx+Math.cos(M.phase)*M.rx,B=M.cz+Math.sin(M.phase)*M.rz,z=M.cx+Math.cos(M.phase+M.speed*.04)*M.rx,J=M.cz+Math.sin(M.phase+M.speed*.04)*M.rz;M.pos.set(U,0,B);let G=Math.abs(Math.sin(E*7+D))*.16+(M.leap>0?Math.sin((1-M.leap/1.4)*Math.PI)*1.4:0);M.root.position.set(U,G,B),M.root.rotation.y=Math.atan2(z-U,J-B),M.body.rotation.x=Math.sin(E*7+D)*.12;let $=Math.sin(E*10+D)*.65;M.legs[0].rotation.x=$,M.legs[1].rotation.x=-$,M.legs[2].rotation.x=-$,M.legs[3].rotation.x=$,M.proxy.position.set(U,.7+G,B)}),_.forEach((M,D)=>{M.panic>0&&(M.panic=Math.max(0,M.panic-A));let P=M.panic>0?2.4:1;M.phase+=A*M.speed*P;let U=M.cx+Math.cos(M.phase)*M.rx,B=M.cz+Math.sin(M.phase)*M.rz,z=M.cx+Math.cos(M.phase+M.speed*.04)*M.rx,J=M.cz+Math.sin(M.phase+M.speed*.04)*M.rz;M.pos.set(U,0,B);let G=Math.abs(Math.sin(E*(M.panic>0?15:8)+D))*(M.panic>0?.55:.14);M.root.position.set(U,G,B),M.root.rotation.y=Math.atan2(z-U,J-B),M.body.rotation.z=Math.sin(E*11+D)*.14,M.lid.rotation.x=-Math.max(0,Math.sin(E*(M.panic>0?16:6)+D))*(M.panic>0?.55:.25);let $=Math.sin(E*(M.panic>0?18:11)+D)*.8;M.footL.rotation.x=$,M.footR.rotation.x=-$,M.proxy.position.set(U,.45+G,B)}),g.forEach((M,D)=>{M.turbo>0&&(M.turbo=Math.max(0,M.turbo-A));let P=M.turbo>0?2.5:1;M.phase+=A*M.speed*P;let U=M.cx+Math.cos(M.phase)*M.rx,B=M.cz+Math.sin(M.phase)*M.rz,z=M.cx+Math.cos(M.phase+M.speed*.04)*M.rx,J=M.cz+Math.sin(M.phase+M.speed*.04)*M.rz;M.pos.set(U,0,B);let G=Math.sin(E*(M.turbo>0?14:6)+D);M.root.position.set(U,Math.abs(G)*.08,B),M.root.rotation.y=Math.atan2(z-U,J-B),M.legL.rotation.x=G*.6,M.legR.rotation.x=-G*.6,M.key.rotation.z+=A*(M.turbo>0?14:4),M.proxy.position.set(U,.8,B)}),b.forEach((M,D)=>{M.boing>0&&(M.boing=Math.max(0,M.boing-A)),M.phase+=A*M.speed;let P=M.cx+Math.cos(M.phase)*M.rx,U=M.cz+Math.sin(M.phase)*M.rz;M.pos.set(P,0,U);let B=Math.abs(Math.sin(E*4.5+D))*.35+(M.boing>0?Math.sin((1-M.boing/1.6)*Math.PI)*1.7:0);M.mesh.position.set(P,B,U),M.mesh.rotation.y=E*1.4+D,M.mesh.rotation.x=Math.sin(E*2+D)*.25,M.proxy.position.set(P,.45+B,U)}),C.forEach((M,D)=>{M.hopBoost>0&&(M.hopBoost=Math.max(0,M.hopBoost-A)),M.phase+=A*M.speed*(M.hopBoost>0?1.8:1);let P=M.cx+Math.cos(M.phase)*M.rx,U=M.cz+Math.sin(M.phase)*M.rz,B=M.cx+Math.cos(M.phase+M.speed*.04)*M.rx,z=M.cz+Math.sin(M.phase+M.speed*.04)*M.rz;M.pos.set(P,0,U);let J=Math.abs(Math.sin(E*6.5+D))*.28+(M.hopBoost>0?Math.sin((1-M.hopBoost/1.6)*Math.PI)*1.4:0);M.root.position.set(P,J,U),M.root.rotation.y=Math.atan2(B-P,z-U),M.earL.rotation.x=Math.sin(E*12+D)*.22,M.earR.rotation.x=-Math.sin(E*12+D)*.22,M.proxy.position.set(P,.4+J,U)}),R.forEach((M,D)=>{M.spinBoost>0&&(M.spinBoost=Math.max(0,M.spinBoost-A)),M.rotor.rotation.z+=A*(M.spinBoost>0?14:2.8)*(D%2?-1:1)})}}}var k1={classic:{top:"#020614",mid:"#112259",low:"#453d8c",horizon:"#e89862",fog:"#1f2a54",hemi:"#d8e6ff",groundHemi:"#191e42",sun:"#ffe8c6",a:"#38d9ff",b:"#ffd166",bloom:.3,aurora:.38},candlelight:{top:"#0a0314",mid:"#2e103b",low:"#8c323b",horizon:"#f29d44",fog:"#3b1c2e",hemi:"#ffe0be",groundHemi:"#241022",sun:"#ffd89e",a:"#ffaa33",b:"#ff5c8a",bloom:.32,aurora:.3},frost:{top:"#020817",mid:"#07254d",low:"#0e4f7d",horizon:"#2ba4d8",fog:"#103052",hemi:"#cceeff",groundHemi:"#132240",sun:"#fff4e0",a:"#00f5b8",b:"#38d9ff",bloom:.3,aurora:1},crimson:{top:"#10020d",mid:"#3b0a24",low:"#8c2444",horizon:"#eb6f75",fog:"#3b1224",hemi:"#ffd2de",groundHemi:"#260c1a",sun:"#ffe0d4",a:"#ff4d79",b:"#ffd166",bloom:.32,aurora:.35}},Pt=(i,t)=>i+Math.random()*(t-i),re=(i,t,e)=>new N(i,t,e),Wd=new Map,G1=i=>Wd.get(i)||Wd.set(i,new At(i)).get(i),Wh=class{constructor(t,e,n){this.max=e,this.next=0,this.items=Array.from({length:e},()=>({life:0}));let s=new Ne;s.setAttribute("position",new Re(new Float32Array(e*3),3)),s.setAttribute("color",new Re(new Float32Array(e*4),4)),s.setAttribute("size",new Re(new Float32Array(e),1)),this.material=new yn({transparent:!0,depthWrite:!1,blending:n,uniforms:{map:{value:Ls},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 color; uniform float scale; varying vec4 c; void main(){ c=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor=c*texture2D(map,gl_PointCoord); }"}),this.points=new rs(s,this.material),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,n,s,r,o=0,a=0){let l=this.items[this.next=(this.next+1)%this.max];l.x=t.x,l.y=t.y,l.z=t.z,l.vx=e.x,l.vy=e.y,l.vz=e.z,l.c=G1(n),l.size=s,l.life=r,l.max=r,l.gravity=o,l.grow=a}burst(t,e,n,s,r,o,a=2){for(let l=0;l<n;l++){let c=re(Pt(-1,1),Pt(-1,1),Pt(-1,1)).normalize().multiplyScalar(Pt(.3,1)*s);this.emit(t,c,e,r*Pt(.5,1.3),o*Pt(.6,1.2),a)}}update(t){let{position:e,color:n,size:s}=this.points.geometry.attributes,r=!1;for(let o=0;o<this.max;o++){let a=this.items[o];if(a.life<=0){s.getX(o)!==0&&(s.setX(o,0),r=!0);continue}r=!0,a.life-=t,a.vy-=a.gravity*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,e.setXYZ(o,a.x,a.y,a.z);let l=a.life/a.max;n.setXYZW(o,a.c.r,a.c.g,a.c.b,l>.625?1:l<0?0:l*1.6),s.setX(o,a.size+a.grow*(a.max-a.life))}r&&(e.needsUpdate=n.needsUpdate=s.needsUpdate=!0)}},Xh=class{constructor(t,e={}){this.canvas=t,this.onSelectSanta=e.onSelectSanta||(()=>{}),this.onHoverSanta=e.onHoverSanta||(()=>{}),this.onPropInteract=e.onPropInteract||(()=>{}),this.santas=[],this.keys={},this.touchMove={x:0,z:0},this.revealedIds=new Set,this.participantMap=new Map,this.hideRevealed=!0,this.showNameTags=!0,this.highlightedSantaId=null,this.themeId="frost",this.hovered=null,this.timers={tree:0,church:0,snowman:0,sleigh:0},this.time=0,this.tags=[],this.layer=document.createElement("div"),this.layer.className="tag-layer",t.parentElement.insertBefore(this.layer,t.nextSibling),this.bounds={hw:13,z0:-2.5,z1:11},this.mobile=Rn,this.lowEnd=mt;try{this.renderer=new $l({canvas:t,stencil:!1,antialias:!this.lowEnd,precision:"highp",powerPreference:"high-performance"})}catch{this.renderer=null,this.layer.innerHTML='<p class="no-webgl">3D graphics are not available in this browser. You can still use \u201CRandom Pick\u201D and the roster.</p>';return}this.quality=this.lowEnd?0:this.mobile?1:2,this.renderer.toneMapping=Co,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!this.lowEnd,this.renderer.shadowMap.type=ws,this.renderer.shadowMap.autoUpdate=!1,this._shadowFrame=2,this._tmpA=new N,this._tmpB=new N,this._tmpC=new N,this._tmpFwd=new N,this._tmpRight=new N,this._tmpV2=new lt,this._tmpColor=new At,this._tmpPlane=new kn(new N(0,1,0),0),this._upAxis=new N(0,1,0),this._emitPos=new N,this._emitVel=new N,this._walkParity=0,this._bgFlip=0,this._tagAcc=0,this._lastPropCheck=0,this._lastSantaCheck=0,this._lastCursor="",this._hoveredProp=null,this._pointerDirty=!1,this._buildScene(),this._buildCamera(),this._bindEvents(),this.setTheme("frost"),this._applyQuality(!1)}_buildScene(){let t=this.scene=new cr;t.fog=null,this.uni={time:{value:0},top:{value:new At},mid:{value:new At},low:{value:new At},horizon:{value:new At},a:{value:new At},b:{value:new At},strength:{value:.25},scale:{value:1}};let e=this.uni;this.sky=new Zt(new Qe(190,this.lowEnd?24:36,this.lowEnd?16:24),new yn({side:Mn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 top,mid,low,horizon; uniform float time; varying vec3 p;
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
        }`})),t.add(this.sky);let n=this.lowEnd?1:3,s=this.lowEnd?28:96;this._ribbons=[];for(let f=0;f<n;f++){let p=new Zt(new cn(250,38,s,1),new yn({transparent:!0,depthWrite:!1,fog:!1,side:Tn,blending:hn,uniforms:{time:e.time,a:e.a,b:e.b,strength:e.strength,seed:{value:f*2.1}},vertexShader:"uniform float time,seed; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(p.x*.04+time*.28+seed)*8.; p.z+=cos(p.x*.065+time*.22+seed)*11.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float time,seed,strength; uniform vec3 a,b; varying vec2 v; void main(){ float ray=.5+.5*sin(v.x*105.+sin(v.x*25.+time*.45+seed)*4.5); float f=smoothstep(0.,.18,v.y)*pow(max(0.,1.-v.y),1.45)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x); gl_FragColor=vec4(mix(a,b,v.y+.35*sin(v.x*5.+seed)),f*ray*strength*.62); }"}));p.position.set((f-(n-1)*.5)*20,22+f*5.2,-124-f*6),t.add(p),this._ribbons.push(p)}let r=(f,p,_)=>{let m=new Float32Array(f*3),g=new Float32Array(f);for(let v=0;v<f;v++)p().toArray(m,v*3),g[v]=Math.random();let S=new Ne;S.setAttribute("position",new Re(m,3)),S.setAttribute("seed",new Re(g,1));let b=new rs(S,_);return b.frustumCulled=!1,t.add(b),b};r(this.lowEnd?320:this.mobile?800:1500,()=>{let f=Pt(0,6.283),p=Math.pow(Math.random(),1.15)*.9+.08,_=Math.sqrt(1-p*p);return re(Math.cos(f)*_,p,Math.sin(f)*_).multiplyScalar(170)},new yn({transparent:!0,depthWrite:!1,fog:!1,blending:hn,uniforms:e,vertexShader:"attribute float seed; uniform float time,scale; varying float a; void main(){ a=.42+.58*sin(time*(1.+seed*3.)+seed*40.); gl_PointSize=(1.1+seed*seed*2.8)*scale; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.95,.97,1.,a*smoothstep(.5,.1,d)); }"}));let o=this.lowEnd?[[48,.055,.6]]:this.mobile?[[130,.045,.55],[70,.075,.85]]:[[240,.045,.55],[130,.075,.85]];this.snow=o.map(([f,p,_])=>r(f,()=>re(Pt(-28,28),Pt(0,20),Pt(-20,14)),new yn({transparent:!0,depthWrite:!1,blending:hn,uniforms:{time:e.time,scale:e.scale,size:{value:p},speed:{value:_}},vertexShader:"attribute float seed; uniform float time,scale,size,speed; varying float a; varying vec3 col; void main(){ vec3 p=position; p.y=mod(p.y-time*speed*(.6+seed*.5),20.); p.x+=sin(time*.7+seed*30.)*.55; p.z+=cos(time*.5+seed*17.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); a=.45+.45*seed; col=mix(vec3(0.85,0.96,1.0), vec3(1.0,0.9,0.65), step(0.65, seed)); gl_PointSize=min(12.,size*scale*650./max(1.,-m.z)); gl_Position=projectionMatrix*m; }",fragmentShader:"varying float a; varying vec3 col; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,a*smoothstep(.5,.12,d)); }"}))),this.sleigh=Pd(),this.sleigh.group.scale.setScalar(.95),t.add(this.sleigh.group),this.hemi=new bo("#cceeff","#132240",this.lowEnd?1.06:.88),this.sun=new yr("#fff2dc",this.lowEnd?1.82:1.72),this.sun.position.set(16,22,18),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:24,bottom:-20,near:1,far:80}),this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4;let a=new yr("#48cfff",.96);a.position.set(-10,14,-24),t.add(this.hemi,this.sun,a);let l=this.floor=bd();if(t.add(this.floor.group,Ed()),this.moon=Ld(),this.lakes=Dd(),t.add(this.moon,this.lakes),this.details=Fd(t),this.city=Gd(t),this.land=Vd(t),this.citadel=Td(),this.pavilion=wd(),this.skyGarden=Ad(),this.islands=Rd(),this.nameBoard=Id(window.BCOPZ_CONFIG?.batchName||"BCOPZ"),this.lamps=[0,1,2,3].map(()=>Cd()),t.add(this.citadel.group,this.pavilion.group,this.skyGarden.group,this.islands.group,this.nameBoard.group,...this.lamps),Ii(this.pavilion.group),Ii(this.floor.group),Ii(this.skyGarden.group),this.islands.islands.forEach(f=>Ii(f)),Ii(this.city.group,this.city.keepDynamic||[]),Ii(this.citadel.group,[this.citadel.crystalGroup,this.citadel.fountainJet,this.citadel.ripple1,this.citadel.ripple2]),Ii(this.lakes),Ii(this.nameBoard.group,this.nameBoard.bulbs||[]),this.lamps.forEach(f=>Ii(f)),this.lampLights=[],!this.mobile&&!this.lowEnd){let f=new Ts("#ffd688",18,22,1.5);f.position.set(0,4.2,10.5),t.add(f)}this.actors=Nd(t);let c=new cn(1,1).rotateX(-Math.PI/2),u=(f,p,_,m=Ls)=>{let g=new Je(c,new he({map:m,color:f,opacity:p,transparent:!0,depthWrite:!1}),_);return g.frustumCulled=!1,g.count=0,t.add(g),g};this.contact=u("#121630",.48,Wo),this.prints=u("#4c5c88",.14,260),this.printList=[];let h=tn(512,512,f=>{let p=f.createRadialGradient(256,256,20,256,256,240);p.addColorStop(0,"rgba(255,240,180,0.65)"),p.addColorStop(.55,"rgba(255,205,95,0.22)"),p.addColorStop(1,"rgba(255,200,80,0)"),f.fillStyle=p,f.fillRect(0,0,512,512),f.strokeStyle="#ffffff",f.shadowColor="#ffe28a",f.shadowBlur=this.mobile?0:18,f.lineWidth=10,f.beginPath(),f.arc(256,256,150,0,Math.PI*2),f.stroke(),f.lineWidth=5,f.beginPath(),f.arc(256,256,195,0,Math.PI*2),f.stroke(),f.lineWidth=4,f.setLineDash([22,16]),f.beginPath(),f.arc(256,256,224,0,Math.PI*2),f.stroke()});this.rings=u("#ffffff",1,Wo,h),this.rings.material.blending=hn,this.rings.setColorAt(0,new At),this.fx=new Wh(t,this.lowEnd?180:this.mobile?450:700,hn),this.rockets=[],this.ray=new Ao,this.proxies=[];let d=(f,p,_)=>{let m=new Zt(_,new he({visible:!1}));return m.userData={id:f,label:p},t.add(m),this.proxies.push(m),m};this.hit={citadel:d("citadel","\u{1F384} Tap the Grand Christmas Tree!",new $e(4.5,5.5,14,12)),workshop:d("workshop","\u{1F385} Visit Santa's Workshop!",new ln(6.5,6,5.5)),lakeL:d("lake","\u2744\uFE0F Frozen Crystal Lake!",new $e(12,12,1.8,16)),lakeR:d("lake","\u2744\uFE0F Frozen Crystal Lake!",new $e(12,12,1.8,16)),pavilion:d("pavilion","\u{1F3DB} Explore Santa Town Pavilion!",new ln(9,5,9)),garden:d("garden","\u{1F338} Visit Sky Garden Island!",new Qe(6,10,8)),islands:d("islands","\u2728 Wish Upon Magic Islands!",new ln(20,8,10)),board:d("board","\u{1F384} BCOPZ Merry Christmas!",new ln(6.5,2,1.1))},this.proxies.push(...this.land.proxies)}_layout(t){let e=t<.95,n=e?6.6:Math.min(15.5,8.2+(t-.95)*8),s=e?12.6:9.4;this.bounds={hw:n,z0:-4.2,z1:s},this.citadel.group.position.set(0,0,-10.8),this.citadel.group.scale.setScalar(e?.85:1),this.pavilion.group.position.set(e?-7.2:-n-2.6,0,e?-4:-1.5),this.pavilion.group.rotation.y=.35,this.pavilion.group.scale.setScalar(e?.72:1),this.skyGarden.group.position.set(e?6.8:n+3.4,e?4.2:4.8,e?-7.5:-4.2),this.skyGarden.group.scale.setScalar(e?.72:1),this.nameBoard.group.position.set(0,0,e?14:10.7),this.nameBoard.group.scale.setScalar(e?.72:1);let r=[[-n*.62,-3.5],[n*.62,-3.5],[-n-.5,6.2],[n+.5,6.2]];this.lamps.forEach((o,a)=>o.position.set(r[a][0],0,r[a][1])),this.lampLights.forEach((o,a)=>o.position.set(r[a+2][0],3,r[a+2][1])),this.hit.citadel.position.set(0,6.5,-10.8),this.hit.workshop.position.set(20.2,2.6,-21),this.hit.lakeL.position.set(-34.5,.5,-1.5),this.hit.lakeR.position.set(34.5,.5,1.5),this.hit.pavilion.position.copy(this.pavilion.group.position).add(re(2,2.2,2)),this.hit.garden.position.copy(this.skyGarden.group.position).add(re(0,2.5,0)),this.hit.islands.position.set(-14,14,-40),this.hit.board.position.set(0,.95,e?14:10.7),this.hit.board.scale.setScalar(e?.72:1),this.home=e?{pos:re(0,14,38),target:re(0,5,0),fov:2*Fe.radToDeg(Math.atan(8.6/(39*t)))}:{pos:re(0,9.2,28.4),target:re(0,4.3,-1.5),fov:Math.max(40,2*Fe.radToDeg(Math.atan(15/(25*t))))},this.camera.fov=Math.min(68,this.home.fov),this.camera.updateProjectionMatrix(),this.tall=e}_buildCamera(){this.camera=new Nn(42,1.6,.5,420);let t=this.controls=new ec(this.camera,this.canvas);if(t.enableDamping=!0,t.dampingFactor=.065,t.rotateSpeed=.52,t.zoomToCursor=!1,t.minDistance=4.5,t.maxDistance=58,t.minPolarAngle=.35,t.maxPolarAngle=1.48,t.screenSpacePanning=!0,t.addEventListener("start",()=>this.flight=null),this.lowEnd)this._envTex=null,this.scene.environment=null;else{let e=new cr;e.add(new Zt(new Qe(20,16,10),new he({color:"#2c3c72",side:Mn})));for(let[s,r,o,a,l,c]of[["#ffd68a",7,8,6,8,2.8],["#7fe0ff",5.5,-10,10,2,3.2],["#ffe4b8",5,-4,2,-12,2.2],["#ff9eb8",3.5,14,4,-8,2]]){let u=new Zt(new Qe(c),new he({color:new At(s).multiplyScalar(r)}));u.position.set(o,a,l),e.add(u)}let n=new Ar(this.renderer);this._envTex=n.fromScene(e,.04).texture,this.scene.environment=this._envTex,this.scene.environmentIntensity=.78,n.dispose()}}_syncPixelRatio(){let t=window.devicePixelRatio||1,e=this.canvas.clientWidth||window.innerWidth||1280,n=this.canvas.clientHeight||window.innerHeight||720,s=e*n>26e5,r=this.quality<0?.88:this.lowEnd?this.quality===0?1:1.15:this.mobile?this.quality===2?1.75:this.quality===1?1.5:1.15:this.quality===2?s?1.5:1.75:this.quality===1?1.4:1.15;this.pixelRatio=Math.min(t,r),this.renderer.setPixelRatio(this.pixelRatio)}_applyQuality(t=!0){let e=this.quality;this._syncPixelRatio(),this.renderer.shadowMap.enabled=e>0,this.sun.castShadow=e>0;let n=this.mobile?1024:e===2?1536:1024;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.renderer.shadowMap.needsUpdate=!0,this.scene.environment=e<=0?null:this._envTex,this.snow.forEach((s,r)=>{s.visible=e>=0&&(r===0||e>0)}),this._ribbons&&this._ribbons.forEach(s=>{s.visible=e>=0}),this._resize(t)}_resize(t=!1){let e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;if(!e||!n)return;let s=this.tall;this._syncPixelRatio(),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this._layout(e/n),this.width=e,this.height=n,this.uni.scale.value=this.pixelRatio*n/900,this.fx.material.uniforms.scale.value=this.pixelRatio*n/(2*Math.tan(Fe.degToRad(this.camera.fov/2))),(!t||s!==this.tall)&&this.resetCamera(!0)}flyToLandmark(t){if(this.camera){if(t==="plaza")return this.resetCamera();if(t==="tree"||t==="citadel")this.flight={target:re(0,4.6,-11.4),pos:re(0,8.2,5.5)};else if(t==="workshop")this.flight={target:re(20.2,2.5,-21),pos:re(13.5,5.8,-11.5)};else if(t==="lake")this.flight={target:re(-31.5,1,-1.5),pos:re(-17.5,6.5,8.5)};else if(t==="town"||t==="village")this.flight={target:re(-17.5,2.6,-15.5),pos:re(-8.5,6.8,-2.5)};else if(t==="island")this.flight={target:re(-4,11.5,-24),pos:re(-2,11.5,16)};else if(t==="garden"){let e=this.skyGarden.group.position.clone().add(re(-1.5,2.2,0));this.flight={target:e,pos:e.clone().add(re(-8.5,3.2,14.5))}}}}setMoveInput(t,e){this.touchMove.x=Fe.clamp(t||0,-1,1),this.touchMove.z=Fe.clamp(e||0,-1,1)}updateParticipant(t){t&&this.participantMap.set(t.id,t)}setParticipants(t,e){this.participantMap=new Map(t.map(h=>[h.id,h]));let n=e&&e.length===t.length?e:t.map(h=>h.id),s=Math.min(Wo,n.length),{hw:r,z0:o,z1:a}=this.bounds,l=Math.max(1,Math.ceil(Math.sqrt(s*r*2/(a-o)))),c=Math.max(1,Math.ceil(s/l)),u=Math.max(.76,Math.min(1.16,1.16-(s-65)*.0028));this.santas=n.slice(0,s).map((h,d)=>{let f=this.santas[d]||{santaIndex:d+1,x:-r+(d%l+Pt(.25,.75))/l*r*2,z:o+(Math.floor(d/l)+Pt(.25,.75))/c*(a-o),heading:Pt(0,6.283),yaw:Pt(-1,1),speed:Pt(.85,1.35),walkPhase:Pt(0,6.283),pauseTimer:Math.random()<.16?Pt(.8,2.2):0,waveTimer:0,jumpTimer:0,vanishTimer:0,y:0,climbing:!1,vanishing:!1,visible:1,moving:!1};return f.participantId=h,f.size=u*(.96+d%5*.022),f}),this.hovered&&!this.santas.includes(this.hovered)&&(this.hovered=null)}setTheme(t){let e=k1[t];if(!(!e||!this.scene)){this.themeId=t;for(let n of["top","mid","low","horizon","a","b"])this.uni[n].value.set(e[n]);this.uni.strength.value=e.aurora,this.scene.fog&&this.scene.fog.color.set(e.fog),this.hemi.color.set(e.hemi),this.hemi.groundColor.set(e.groundHemi),this.sun.color.set(e.sun),this.floor?.apronMat&&this.floor.apronMat.color.set(e.hemi).lerp(new At(e.low),.38),this.bloomBase=e.bloom}}setRevealedIds(t){this.revealedIds=new Set(t);for(let e of this.santas)this.revealedIds.has(e.participantId)||(e.vanishing=!1,e.vanishTimer=0)}setOptions({hideRevealed:t,showNameTags:e}){typeof t=="boolean"&&(this.hideRevealed=t),typeof e=="boolean"&&(this.showNameTags=e)}_chest(t,e=.9){return re(t.x,(t.y||0)+e*t.size,t.z)}_surfaceAt(t,e){let n=0,s=this.tall?.85:1,r=Math.hypot(t,e+10.8)/s,o=Math.hypot(t,e+9.2)/s;if(r<9.4&&o>3.2){let u=Fe.clamp((9.4-r)/2.2,0,1);n=Math.max(n,(.16+u*.8)*s)}let a=this.pavilion.group.position,l=this.tall?.72:1,c=Math.hypot(t-a.x,e-a.z)/l;c<6.8&&c>4.6&&(n=Math.max(n,(c<6?.42:.21)*l));for(let[u,h,d]of[[-12.8,8.2,2.5],[12.8,8.2,2.5],[-15.8,-1.5,1.8],[15.8,-1.5,1.8]]){let f=Math.hypot(t-u,e-h);f<d+.15&&(n=Math.max(n,f<d*.72?.72:.6))}for(let[u,h]of[[-11.6,15.8],[11.6,15.8],[-19.4,5.2],[19.4,5.2]])Math.hypot(t-u,e-h)<1.15&&(n=Math.max(n,.28));for(let[u,h]of[[-19.8,1.2],[19.8,1.2],[-17.2,9.8],[17.2,9.8],[-8.4,-15.6],[8.4,-15.6]])Math.hypot(t-u,e-h)<.95&&(n=Math.max(n,.52));return n}_isShown(t){return t.vanishing||!(this.hideRevealed&&this.revealedIds.has(t.participantId))}startSantaVanish(t){if(!t||(t.vanishing=!0,t.vanishTimer=1.1,t.waveTimer=1.1,!this.fx))return;let e=this._chest(t);this.fx.burst(e,"#ffd166",90,5,.34,1.2),this.fx.burst(e,"#88e6ff",40,7,.24,.8,0),this.fx.burst(e,"#ffffff",35,2,.6,1,.5),this.fx.emit(e,re(0,0,0),"#ffd98a",4.5,.5)}restoreSanta(t){t.vanishing=!1,t.vanishTimer=0,this.fx?.burst(this._chest(t),"#ffd166",40,2.5,.28,1)}spawnSparkles(t,e,n=18,s="#ffd166"){this.fx?.burst(re(t,1,e),s,n,3,.25,1)}highlightSanta(t){this.highlightedSantaId=t;let e=this.santas.find(n=>n.santaIndex===t);!e||!this.camera||(e.pauseTimer=4,this.fx.burst(this._chest(e,1.4),"#ffd166",35,2.4,.26,1),this._flyTo(this._chest(e),14))}_flyTo(t,e){let n=this.camera.position.clone().sub(this.controls.target).normalize();this.flight={target:t.clone(),pos:t.clone().addScaledVector(n,e)}}resetCamera(t){this.camera&&(this.flight={target:this.home.target.clone(),pos:this.home.pos.clone()},t===!0&&(this.camera.position.copy(this.home.pos),this.controls.target.copy(this.home.target),this.flight=null,this.controls.update()))}adjustZoom(t){if(!this.camera)return;let e=this.camera.position.clone().sub(this.controls.target),n=Fe.clamp(e.length()*(1-t),4.5,58);this.flight={target:this.controls.target.clone(),pos:this.controls.target.clone().add(e.setLength(n))}}spawnShootingStar(t){this.shooting={pos:t?t.clone():re(Pt(-50,30),Pt(22,34),-80),vel:re(Pt(30,45),Pt(-12,-6),0),life:1.1}}_screen(t){let e=this._tmpA.copy(t).project(this.camera);return{x:(e.x+1)/2*this.width,y:(1-e.y)/2*this.height,visible:e.z<1}}_pickSanta(t,e){let n=null,s=1/0;for(let r of this.santas){if(r.vanishing||!this._isShown(r))continue;this._tmpB.set(r.x,r.y||0,r.z);let o=this._screen(this._tmpB);this._tmpB.set(r.x,(r.y||0)+1.7*r.size,r.z);let a=this._screen(this._tmpB),l=Math.max(16,o.y-a.y),c=Math.max(20,l*.65);if(Math.abs(t-o.x)>c||e<a.y-4||e>o.y+6)continue;let u=this.camera.position.distanceToSquared(this._tmpB);u<s&&(n=r,s=u)}return n}_rayFrom(t,e){return this._tmpV2.set(t/this.width*2-1,1-e/this.height*2),this.ray.setFromCamera(this._tmpV2,this.camera),this.ray}_pickProp(t,e){return this._rayFrom(t,e).intersectObjects(this.proxies,!1)[0]?.object||null}_interact(t){let e=t.userData.id;if(e==="citadel")this.timers.tree=3.2,this.fx.burst(re(0,12.2,-12.4),"#ffd478",95,7,.42,1.6),this.fx.burst(re(0,10.6,-12.4),"#8ae6ff",75,6,.36,1.5);else if(e==="workshop")this.fx.burst(re(20.2,3.6,-19.5),"#ffd478",80,5.2,.34,1.4),this.fx.burst(re(20.2,4.4,-19.5),"#ff5c7c",50,4.2,.28,1.2);else if(e==="lake"){let n=this.controls.target.x>0?34.5:-34.5;this.fx.burst(re(n,.8,0),"#9ceeff",85,5.5,.32,1.4)}else if(e==="pavilion")this.timers.church=2.6,this.fx.burst(this.pavilion.group.position.clone().add(re(2.5,3.6,3.5)),"#ffd478",55,4,.32,1.3,.5);else if(e==="garden")this.timers.snowman=2.4,this.fx.burst(this.skyGarden.group.position.clone().add(re(0,4.2,0)),"#ff9ce6",65,3.6,.34,1.4);else if(e==="islands"){this.timers.sleigh=3,this.spawnShootingStar();let n=["#ffd166","#7fe0ff","#ff9ce6","#ffffff"];for(let s=0;s<6;s++)this.rockets.push({delay:s*.2,at:re(Pt(-10,10),Pt(7,13),Pt(-4,6)),color:n[s%4]})}else if(e==="board"){let n=this.nameBoard.group.position;this.fx.burst(re(n.x,1.35,n.z),"#ffd478",75,4.2,.32,1.3),this.fx.burst(re(n.x,1.1,n.z),"#ff5c7c",45,3.6,.26,1.1)}else t.userData.land&&this.land.interact(e,this.fx);this.onPropInteract(e)}_bindEvents(){let t,e=()=>{clearTimeout(t),t=setTimeout(()=>this._resize(!0),120)};window.addEventListener("resize",e),typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e),this._resizeObserver.observe(this.canvas));let n=window.devicePixelRatio||1,s=()=>{let h=matchMedia(`(resolution: ${n}dppx)`),d=()=>{h.removeEventListener("change",d),n=window.devicePixelRatio||1,this._resize(!0),s()};h.addEventListener("change",d)};s();let r=this.canvas,o=h=>{let d=r.getBoundingClientRect();return[h.clientX-d.left,h.clientY-d.top]},a=null,l=0,c=0;r.addEventListener("pointerdown",h=>{l++,a=l===1&&h.button===0?{x:h.clientX,y:h.clientY,moved:!1}:null}),r.addEventListener("pointermove",h=>{if(a&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>7&&(a.moved=!0),h.pointerType==="touch")return;let[d,f]=o(h);if(this.pointer={x:d,y:f},this._pointerDirty=!0,h.buttons===0&&this.time-c>.065){c=this.time;let p=this._rayFrom(d,f).ray;this.fx.emit(p.at(12,this._tmpA),this._tmpC.set(Pt(-.2,.2),Pt(0,.5),0),"#ffeaa7",.09,.5)}});let u=()=>{l=Math.max(0,l-1)};r.addEventListener("pointercancel",()=>{u(),a=null}),window.addEventListener("pointerup",u),r.addEventListener("pointerup",h=>{if(!a||a.moved)return;a=null;let[d,f]=o(h),p=this._pickSanta(d,f);if(p){p.waveTimer=2,p.jumpTimer=.65,this.onSelectSanta(p);return}let _=this._pickProp(d,f);if(_)return this._interact(_);let m=this._rayFrom(d,f).ray,g=m.intersectPlane(this._tmpPlane.setComponents(0,1,0,0),this._tmpA);g&&g.length()<32?this.fx.burst(g.setY(.2),"#8ce6ff",16,1.8,.18,.7):(this.spawnShootingStar(m.at(110,this._tmpB)),this.onPropInteract("sky"))}),r.addEventListener("pointerleave",()=>{this.pointer=null}),r.addEventListener("webglcontextlost",h=>h.preventDefault()),r.addEventListener("webglcontextrestored",()=>location.reload()),window.addEventListener("keydown",h=>{let d=document.activeElement?.tagName;d==="INPUT"||d==="TEXTAREA"||document.querySelector(".modal-backdrop:not(.hidden)")||(this.keys[h.code]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h.code)&&(this.flight=null,h.code.startsWith("Arrow")&&h.preventDefault()))}),window.addEventListener("keyup",h=>{this.keys[h.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.touchMove={x:0,z:0}})}start(){if(!this.renderer)return;let t=this.lowEnd?0:2,e=performance.now(),n=0,s=e,r=0,o=0,a=(l=performance.now())=>{n=0,s=l,r=0,o=0};document.addEventListener("visibilitychange",()=>a()),window.addEventListener("focus",()=>a()),this.renderer.setAnimationLoop(l=>{let c=Math.min(.05,(l-e)/1e3);if((l-e>300||document.hidden)&&(n=0,s=l),e=l,this.update(c),this.sun.castShadow&&(this._shadowFrame=(this._shadowFrame+1)%3)===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera),document.hidden||document.hasFocus&&!document.hasFocus()){n=0,s=l;return}if(n++,l-s>1100){let u=n*1e3/(l-s);n=0,s=l;let h=!this.mobile&&this.quality===2?44:this.quality===0?28:34,d=!this.mobile&&this.quality===1?56:50;if(u<h){o=0;let f=u<24?1:2;++r>=f&&this.quality>-1&&(this.quality--,r=0,this._applyQuality(!0))}else u>=d?(r=0,++o>=3&&this.quality<t&&(this.quality++,o=0,this._applyQuality(!0))):(r=0,o=0)}})}_walk(t){let{hw:e,z0:n,z1:s}=this.bounds,r=this.tall?.85:1,o=this.pavilion.group.position,a=this.tall?.72:1;this._obs||(this._obs=[...this.lamps.map(h=>h.position),re(0,0,-9.2),re(0,0,-12.4),o,re(-15.2,0,13.8),re(15.2,0,13.8),re(-9.6,0,12.2),re(9.6,0,12.2),...this.land.obstacles.map(h=>h.pos)],this._obsR=[.85,.85,.85,.85,3.3,4.1,4.7,2.2,2.2,.95,.95,...this.land.obstacles.map(h=>h.r)]),this._obsR[4]=3.3*r,this._obsR[5]=4.1*r,this._obsR[6]=4.7*a;let l=this._obs,c=this._obsR,u=this.lowEnd||this.quality<=0;this._walkParity=this._walkParity+1&1;for(let h of this.santas){if(h.waveTimer=Math.max(0,h.waveTimer-t),h.jumpTimer=Math.max(0,h.jumpTimer-t),h.visible=this._isShown(h)?1:0,h.moving=!1,h.climbing=!1,h.vanishing){h.vanishTimer-=t,h.vanishTimer<=0&&(h.vanishTimer=0,h.vanishing=!1,h.visible=this._isShown(h)?1:0);continue}if(!h.visible)continue;let d=Math.atan2(this.camera.position.x-h.x,this.camera.position.z-h.z),f=Math.hypot(this.controls.target.x-h.x,this.controls.target.z-h.z),p=h.yaw;if(h===this.hovered||f<3.6)h.waveTimer=Math.max(h.waveTimer,.38),h===this.hovered&&h.jumpTimer<=0&&(h.jumpTimer=.55),p=f<3.6?Math.atan2(this.controls.target.x-h.x,this.controls.target.z-h.z):d;else if(h.pauseTimer>0)h.pauseTimer-=t,p=d;else if(Math.random()<t*.14)h.pauseTimer=Pt(.9,2.4),Math.random()<.6&&(h.waveTimer=h.pauseTimer);else{Math.random()<t*.85&&(h.heading+=Pt(-.85,.85));let S=Math.sin(h.heading),b=Math.cos(h.heading);if(!u||(h.santaIndex+this._walkParity&1)===0)for(let x=0;x<this.santas.length;x++){let y=this.santas[x];if(y===h||!y.visible)continue;let E=1.3*h.size,A=h.x-y.x,L=h.z-y.z,M=A*A+L*L;if(M<E*E&&M>1e-4){let D=Math.sqrt(M),P=(E-D)/E*2.6;S+=A/D*P,b+=L/D*P}}for(let x=0;x<l.length;x++){let y=l[x],E=c[x]+.4,A=h.x-y.x,L=h.z-y.z,M=A*A+L*L;if(M<E*E&&M>1e-4){let D=Math.sqrt(M),P=(E-D)/E*4;S+=A/D*P,b+=L/D*P}}h.x<-e+1&&(S+=1.5),h.x>e-1&&(S-=1.5),h.z<n+1&&(b+=1.5),h.z>s-1&&(b-=1.5);let v=Math.hypot(S,b)||1;h.heading=Math.atan2(S,b),h.x=Fe.clamp(h.x+S/v*h.speed*t,-e,e),h.z=Fe.clamp(h.z+b/v*h.speed*t,n,s),h.moving=!0,p=h.heading;let C=h.walkPhase;h.walkPhase+=t*(4.2+h.speed*3);let R=Math.floor(h.walkPhase/Math.PI);if(R!==Math.floor(C/Math.PI)){let x=R%2?.14:-.14;this.printList.push({x:h.x+Math.cos(h.yaw)*x,y:(h.y||0)+.04,z:h.z-Math.sin(h.yaw)*x,yaw:h.yaw,life:1.8}),this.printList.length>(this.lowEnd?36:this.mobile?90:160)&&this.printList.shift()}}let _=this._surfaceAt(h.x,h.z),m=h.y||0,g=_-m;h.y=m+g*Math.min(1,t*8),g>.04&&h.moving?h.climbing=!0:g<-.16&&h.jumpTimer<=0&&(h.jumpTimer=.35),h.yaw+=Math.atan2(Math.sin(p-h.yaw),Math.cos(p-h.yaw))*Math.min(1,t*8)}}_updateMovement(t){let e=this.keys,n=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0)+this.touchMove.x,s=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)+this.touchMove.z;if(!n&&!s)return;let r=Math.hypot(n,s)||1;n/=r,s/=r;let o=this._tmpFwd;this.camera.getWorldDirection(o),o.y=0,o.lengthSq()<1e-4&&o.set(0,0,-1),o.normalize();let a=this._tmpRight.crossVectors(o,this._upAxis).normalize(),l=e.ShiftLeft||e.ShiftRight?1.55:1,c=t*10.5*l,u=(o.x*s+a.x*n)*c,h=(o.z*s+a.z*n)*c,d=this.controls.target,f=Fe.clamp(d.x+u,-36,36),p=Fe.clamp(d.z+h,-24,24),_=f-d.x,m=p-d.z;d.x=f,d.z=p;let S=(Math.max(.9,this._surfaceAt(f,p)+1.15)-d.y)*Math.min(1,t*5);d.y+=S,this.camera.position.x+=_,this.camera.position.z+=m,this.camera.position.y=Math.max(1.8,this.camera.position.y+S),Math.random()<t*10&&this.fx.emit(this._emitPos.set(f+Pt(-.4,.4),.15,p+Pt(-.4,.4)),this._emitVel.set(0,Pt(.3,.8),0),"#9ceeff",.14,.7)}update(t){this.time+=t;let e=this.time,n=this.timers;this.uni.time.value=e;for(let m in n)n[m]=Math.max(0,n[m]-t);if(this.flight){let m=1-Math.exp(-t*5);this.camera.position.lerp(this.flight.pos,m),this.controls.target.lerp(this.flight.target,m),this.camera.position.distanceTo(this.flight.pos)<.05&&(this.flight=null)}this._updateMovement(t);let s=this.controls.target;if(s.set(Fe.clamp(s.x,-36,36),Fe.clamp(s.y,.5,16),Fe.clamp(s.z,-24,24)),this.controls.update(),!this.pointer)this.hovered&&(this.hovered=null,this.onHoverSanta(null));else if(this._pointerDirty||e-this._lastSantaCheck>.075){this._pointerDirty=!1,this._lastSantaCheck=e;let m=this._pickSanta(this.pointer.x,this.pointer.y);m!==this.hovered&&(this.hovered=m,this.onHoverSanta(m))}let r=this.hovered?"pointer":"grab";this._lastCursor!==r&&(this._lastCursor=r,this.canvas.style.cursor=r),this._walk(t);let o=this.dummy||=new Le,a=(m,g,S,b,v,C,R,x=0)=>{o.position.set(S,b,v),o.rotation.set(0,x,0),o.scale.set(C,1,R),o.updateMatrix(),m.setMatrixAt(g,o.matrix)},l=0,c=0,u=this._tmpColor;for(let m=0;m<this.santas.length;m++){let g=this.santas[m];if(!g.visible&&!g.vanishing)continue;let S=g.y||0,b=g===this.hovered,v=this.highlightedSantaId===g.santaIndex;this.actors.pose(l,g,e);let C=g.visible*g.size*(g.vanishing?g.vanishTimer/1.1:1);if(a(this.contact,l,g.x,S+.045,g.z,C*1.25,C*1.05),l++,g.visible&&!g.vanishing&&(b||v||this.revealedIds.has(g.participantId))){let R=g.size*(b||v?2.5+Math.sin(e*5)*.14:1.5);a(this.rings,c,g.x,S+.075,g.z,R,R,e*1.2),this.rings.setColorAt(c++,u.set(v?"#78ecff":b?"#ffd875":"#4fbf8a").multiplyScalar(b||v?2.2:.85)),(b||v)&&Math.random()<t*16&&this.fx.emit(this._emitPos.set(g.x+Pt(-.7,.7),S+.15,g.z+Pt(-.7,.7)),this._emitVel.set(0,Pt(.7,1.6),0),"#ffd875",.14,.85)}}this.actors.commit(l),this.contact.count=l,this.rings.count=c;let h=0;for(let m=0;m<this.printList.length;m++){let g=this.printList[m];if((g.life-=t)>0){this.printList[h]=g;let S=g.life<1?g.life:1;a(this.prints,h++,g.x,g.y??.04,g.z,.2*S,.32*S,g.yaw)}}this.printList.length=h,this.prints.count=h,this.contact.instanceMatrix.needsUpdate=!0,c>0&&(this.rings.instanceMatrix.needsUpdate=!0),h>0&&(this.prints.instanceMatrix.needsUpdate=!0),this.rings.instanceColor&&c>0&&(this.rings.instanceColor.needsUpdate=!0);let d=n.tree>0?1+Math.abs(Math.sin(e*9))*.8:1;if(this.citadel.crystal.rotation.y=e*.45,this.citadel.innerCrystal.rotation.y=-e*.75,this._bgFlip=this._bgFlip+1&1,this.quality>=0||this._bgFlip===0){let m=this.quality<0?t*2:t;this.details.update(e),this.city.update(e),this.land.update(e,m),this.nameBoard?.update(e),this.islands.islands.forEach(g=>{g.position.y=g.userData.baseY+Math.sin(e*.7+g.userData.phase)*.45}),this.skyGarden.group.position.y=(this.tall?4.2:4.8)+Math.sin(e*.8)*.22,this.skyGarden.wfMap.offset.y=-(e*.55)%1}if(!this.lowEnd&&this.nameBoard&&Math.random()<t*(this.mobile?4:9)){let m=this.nameBoard.group.position;this.fx.emit(this._emitPos.set(m.x+Pt(-2.3,2.3),Pt(.6,1.9),m.z+Pt(-.2,.3)),this._emitVel.set(Pt(-.12,.12),Pt(.35,.85),Pt(-.1,.1)),Math.random()<.7?"#ffe394":"#9ceaff",Pt(.14,.24),Pt(.9,1.6))}if(this.citadel.crystalGroup.position.y=12.3+Math.sin(e*1.4)*.18,this.citadel.ring1.rotation.y+=t*.75*d,this.citadel.ring1.rotation.x+=t*.3,this.citadel.ring2.rotation.y-=t*.55*d,this.citadel.ring2.rotation.z+=t*.25,this.citadel.crystalHalo.scale.setScalar((4.5+Math.sin(e*2)*.35)*d),this.citadel.fountainJet.scale.y=1+Math.sin(e*6)*.08*d,this.citadel.ripple1){let m=e*.55%1,g=(e*.55+.5)%1;this.citadel.ripple1.scale.setScalar(.6+m*1.8),this.citadel.ripple1.material.opacity=(1-m)*.5,this.citadel.ripple2.scale.setScalar(.6+g*1.8),this.citadel.ripple2.material.opacity=(1-g)*.5}if(this.citadel.lamp.intensity=50*d,Math.random()<t*(this.lowEnd?10:28)&&this.fx.emit(this._emitPos.set(Pt(-.6,.6),4.2,-9.2+Pt(-.6,.6)),this._emitVel.set(Pt(-1.1,1.1),Pt(1.4,2.8),Pt(-1.1,1.1)),"#9cf0ff",Pt(.14,.28),Pt(.7,1.2),3.4),!this.lowEnd&&Math.random()<t*16){let m=Pt(0,6.283),g=Pt(2.5,4.2);this.fx.emit(this._emitPos.set(Math.cos(m)*g,11.4+Pt(-1.5,1.5),-11.5+Math.sin(m)*g),this._emitVel.set(0,Pt(.2,.7),0),Math.random()<.5?"#ffd578":"#8ce6ff",Pt(.16,.3),Pt(1,1.8))}this.sleighT=((this.sleighT??.28)+t*(n.sleigh>0?.14:.025))%1;let p=-65+this.sleighT*130,_=20+Math.sin(this.sleighT*9)*1.6;if(this.sleigh.group.position.set(p,_,-76),this.sleigh.group.rotation.z=Math.cos(this.sleighT*9)*.09,this.sleigh.legs.forEach((m,g)=>m.rotation.z=Math.sin(e*9+g*1.7)*.7),(!this.lowEnd||this._bgFlip===0)&&this.fx.emit(this._emitPos.set(p-1.6,_+.4+Pt(-.3,.3),-76),this._emitVel.set(Pt(-1.5,-.3),Pt(-.8,.4),0),Math.random()<.6?"#ffd166":"#8ae6ff",Pt(.4,.9),Pt(.8,2)),e>(this.nextStar??=5)&&(this.nextStar=e+Pt(8,16),this.spawnShootingStar()),e>(this.nextFirework??=4)){this.nextFirework=e+Pt(6,10);let m=["#ffd166","#4ef7c0","#5be0ff","#ff85a1"];this.rockets.push({delay:0,at:re(Pt(-24,24),Pt(18,28),Pt(-44,-26)),color:m[Math.floor(Pt(0,m.length))]})}if(this.shooting){let m=this.shooting;this._emitVel.set(0,0,0);for(let g=0;g<4;g++)m.pos.addScaledVector(m.vel,t/4),this.fx.emit(m.pos,this._emitVel,"#fff6d8",.9,.5);(m.life-=t)<=0&&(this.shooting=null)}this.rockets=this.rockets.filter(m=>(m.delay-=t)>0?!0:(this.fx.burst(m.at,m.color,this.lowEnd?32:this.mobile?48:110,6.5,.38,1.7,2.4),this.fx.emit(m.at,this._emitVel.set(0,0,0),m.color,6,.35),!1)),!this.lowEnd&&Math.random()<t*(this.mobile?3.5:7)&&this.fx.emit(this._emitPos.set(Pt(-this.bounds.hw,this.bounds.hw),Pt(.4,3.5),Pt(-3,10)),this._emitVel.set(Pt(-.2,.2),Pt(-.05,.25),Pt(-.2,.2)),Math.random()<.5?"#ffe39a":"#9ceaff",.11,Pt(1.5,3.5)),this.fx.update(t),this._tagAcc+=t,(this.hovered||this.highlightedSantaId||this._tagAcc>=.05)&&(this._tagAcc=0,this._updateTags())}_updateTags(){let t=0,e=(n,s,r)=>{let o=this._screen(s);if(!o.visible)return;let a=this.tags[t]||(this.tags[t]=this.layer.appendChild(document.createElement("div")));t++,a.textContent!==n&&(a.textContent=n);let l=`tag ${r}`;a._cls!==l&&(a._cls=l,a.className=l),a._vis!==!0&&(a._vis=!0,a.style.display="");let c=Math.round(o.x*2)/2,u=Math.round(o.y*2)/2;(a._lx!==c||a._ly!==u)&&(a._lx=c,a._ly=u,a.style.transform=`translate(${c}px, ${u}px) translate(-50%, -100%)`)};for(let n of this.santas){if(!n.visible||n.vanishing)continue;let s=n===this.hovered,r=this.highlightedSantaId===n.santaIndex,o=this.revealedIds.has(n.participantId);if(!s&&!r&&!(o&&this.showNameTags))continue;let a=this.participantMap.get(n.participantId),l=o&&a&&(this.showNameTags||s)?`\u2713 ${a.name}`:`Santa #${String(n.santaIndex).padStart(2,"0")}`;this._tmpB.set(n.x,(n.y||0)+1.95*n.size,n.z),e(l,this._tmpB,o?"done":s||r?"hot":"")}for(let n=t;n<this.tags.length;n++){let s=this.tags[n];s._vis!==!1&&(s._vis=!1,s.style.display="none")}}};window.ChristmasWorld={WorldEngine:Xh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
