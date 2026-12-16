(()=>{var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,Yc=1,Yu=2;var As=1,al=2,Sr=3,fs=0,Sn=1,wn=2,Rs=0,br=1,dn=2,Zc=3,Jc=4,Zu=5;var Cs=100,Ju=101,Ku=102,$u=103,ju=104,Qu=200,tf=201,ef=202,nf=203,Kc=204,$c=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,ff=214,Ta=0,wa=1,Aa=2,nr=3,Ra=4,Ca=5,Pa=6,Ia=7,jc=0,df=1,pf=2,Ai=0,Qc=1,th=2,eh=3,nh=4,ih=5,sh=6,Co=7;var rh=300,Ps=301,Er=302,ll=303,cl=304,ir=1e3,bi=1001,La=1002,vn=1003,mf=1004;var Po=1005;var kn=1006,hl=1007;var qi=1008;var Yn=1009,oh=1010,ah=1011,Tr=1012,ul=1013,_i=1014,li=1015,ii=1016,fl=1017,dl=1018,Is=1020,lh=35902,ch=35899,hh=1021,uh=1022,xi=1023,Vi=1026,Yi=1027,pl=1028,ml=1029,ds=1030,gl=1031;var _l=1033,Io=33776,Lo=33777,Do=33778,No=33779,xl=35840,yl=35841,Ml=35842,vl=35843,Sl=36196,bl=37492,El=37496,Tl=37488,wl=37489,Uo=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,Hl=37820,kl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,ql=36284,Fo=36285,Yl=36286;var Jr=2300,Da=2301,ba=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var gf=3200;var Zl=0,_f=1,Zi="",Hn="srgb",Kr="srgb-linear",$r="linear",Pe="srgb";var Ea=7680;var xf=519,yf=512,Mf=513,vf=514,fh=515,Sf=516,bf=517,dh=518,ph=519,mh=35044;var gh="300 es",oi=2e3,sr=2001;function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=jr("canvas");return i.style.display="block",i}var iu={},rr=null;function Qr(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Tf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Tf(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Tf(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Es(...i){let t=i.join(" ");t in iu||(iu[t]=!0,Jt(...i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Af={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[nr]:Ca,[wa]:wa,[Pa]:Aa,[Ia]:Ia,[Ca]:nr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],su=1234567,Xr=Math.PI/180,or=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function Jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function $d(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function jd(i,t=1){return t-Math.abs(_h(i,t*2)-t)}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function np(i,t){return i+Math.random()*(t-i)}function ip(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(su=i);let t=su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rp(i){return i*Xr}function op(i){return i*or}function ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(i,t){if(t.constructor===Float32Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mh(i,t){if(t.constructor===Float32Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fe={DEG2RAD:Xr,RAD2DEG:or,generateUUID:Ji,clamp:le,euclideanModulo:_h,mapLinear:Jd,inverseLerp:Kd,lerp:qr,damp:$d,pingpong:jd,smoothstep:Qd,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:op,isPowerOfTwo:ap,ceilPowerOfTwo:lp,floorPowerOfTwo:xh,setQuaternionFromProperEuler:cp,normalize:Mh,denormalize:yh},at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let _=1-a;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);_=Math.sin(_*b)/S,a=Math.sin(a*b)/S,l=l*_+f*a,c=c*_+d*a,h=h*_+p*a,u=u*_+y*a}else{l=l*_+f*a,c=c*_+d*a,h=h*_+p*a,u=u*_+y*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new I,ru=new hn,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],_=s[6],b=s[1],S=s[4],v=s[7],A=s[2],x=s[5],g=s[8];return r[0]=o*y+a*b+l*A,r[3]=o*m+a*S+l*x,r[6]=o*_+a*v+l*g,r[1]=c*y+h*b+u*A,r[4]=c*m+h*S+u*x,r[7]=c*_+h*v+u*g,r[2]=f*y+d*b+p*A,r[5]=f*m+d*S+p*x,r[8]=f*_+d*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new ee,ou=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var be=hp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=jr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var fp=0,fc=new I,Gn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=kn,o=qi,a=xi,l=Yn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ji(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=rh;Gn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],m=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,A=(_+1)/2,x=(h+f)/4,g=(u+y)/4,M=(p+m)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=x/n,r=g/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=x/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,y,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,pp)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Qi.crossVectors(n,$n),Qi.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Qi.crossVectors(n,$n)),Qi.normalize(),Yo.crossVectors($n,Qi),s[0]=Qi.x,s[4]=Yo.x,s[8]=$n.x,s[1]=Qi.y,s[5]=Yo.y,s[9]=$n.y,s[2]=Qi.z,s[6]=Yo.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],_=n[14],b=n[3],S=n[7],v=n[11],A=n[15],x=s[0],g=s[4],M=s[8],R=s[12],w=s[1],L=s[5],D=s[9],U=s[13],C=s[2],O=s[6],z=s[10],k=s[14],$=s[3],G=s[7],j=s[11],it=s[15];return r[0]=o*x+a*w+l*C+c*$,r[4]=o*g+a*L+l*O+c*G,r[8]=o*M+a*D+l*z+c*j,r[12]=o*R+a*U+l*k+c*it,r[1]=h*x+u*w+f*C+d*$,r[5]=h*g+u*L+f*O+d*G,r[9]=h*M+u*D+f*z+d*j,r[13]=h*R+u*U+f*k+d*it,r[2]=p*x+y*w+m*C+_*$,r[6]=p*g+y*L+m*O+_*G,r[10]=p*M+y*D+m*z+_*j,r[14]=p*R+y*U+m*k+_*it,r[3]=b*x+S*w+v*C+A*$,r[7]=b*g+S*L+v*O+A*G,r[11]=b*M+S*D+v*z+A*j,r[15]=b*R+S*U+v*k+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],m=t[11],_=t[15],b=l*d-c*f,S=a*d-c*u,v=a*f-l*u,A=o*d-c*h,x=o*f-l*h,g=o*u-a*h;return e*(y*b-m*S+_*v)-n*(p*b-m*A+_*x)+s*(p*S-y*A+_*g)-r*(p*v-y*x+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],m=t[14],_=t[15],b=e*a-n*o,S=e*l-s*o,v=e*c-r*o,A=n*l-s*a,x=n*c-r*a,g=s*c-r*l,M=h*y-u*p,R=h*m-f*p,w=h*_-d*p,L=u*m-f*y,D=u*_-d*y,U=f*_-d*m,C=b*U-S*D+v*L+A*w-x*R+g*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*U-l*D+c*L)*O,t[1]=(s*D-n*U-r*L)*O,t[2]=(y*g-m*x+_*A)*O,t[3]=(f*x-u*g-d*A)*O,t[4]=(l*w-o*U-c*R)*O,t[5]=(e*U-s*w+r*R)*O,t[6]=(m*v-p*g-_*S)*O,t[7]=(h*g-f*v+d*S)*O,t[8]=(o*D-a*w+c*M)*O,t[9]=(n*w-e*D-r*M)*O,t[10]=(p*x-y*v+_*b)*O,t[11]=(u*v-h*x-d*b)*O,t[12]=(a*R-o*L-l*M)*O,t[13]=(e*L-n*R+s*M)*O,t[14]=(y*S-p*A-m*b)*O,t[15]=(h*A-u*S+f*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,y=o*h,m=o*u,_=a*u,b=l*c,S=l*h,v=l*u,A=n.x,x=n.y,g=n.z;return s[0]=(1-(y+_))*A,s[1]=(d+v)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(d-v)*x,s[5]=(1-(f+_))*x,s[6]=(m+b)*x,s[7]=0,s[8]=(p+S)*g,s[9]=(m-b)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===oi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new I,ui=new re,dp=new I(0,0,0),pp=new I(1,1,1),Qi=new I,Yo=new I,$n=new I,lu=new re,cu=new hn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,hu=new I,zs=new hn,Fi=new re,Zo=new I,Nr=new I,gp=new I,_p=new hn,uu=new I(1,0,0),fu=new I(0,1,0),du=new I(0,0,1),pu={type:"added"},xp={type:"removed"},Hs={type:"childadded",child:null},dc={type:"childremoved",child:null},Ie=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Wn,n=new hn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Nr,Zo,this.up):Fi.lookAt(Zo,Nr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Fi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new I(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},yp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),_=this._getHandJoint(c,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=_h(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=Rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return be.workingToColorSpace(Dn.copy(this),t),Math.round(le(Dn.r*255,0,255))*65536+Math.round(le(Dn.g*255,0,255))*256+Math.round(le(Dn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Hn){be.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Jo);let n=qr(ts.h,Jo.h,e),s=qr(ts.s,Jo.s,e),r=qr(ts.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new yt;yt.NAMES=Rf;var hr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new I,Oi=new I,mc=new I,Bi=new I,ks=new I,Gs=new I,mu=new I,gc=new I,_c=new I,xc=new I,yc=new He,Mc=new He,vc=new He,ki=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Oi.subVectors(n,e),mc.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(Oi),l=fi.dot(mc),c=Oi.dot(Oi),h=Oi.dot(mc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yc.setScalar(0),Mc.setScalar(0),vc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Oi.subVectors(t,e),fi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),fi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Gs.subVectors(r,n),gc.subVectors(t,n);let l=ks.dot(gc),c=Gs.dot(gc);if(l<=0&&c<=0)return e.copy(n);_c.subVectors(t,s);let h=ks.dot(_c),u=Gs.dot(_c);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);xc.subVectors(t,r);let d=ks.dot(xc),p=Gs.dot(xc);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Gs,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(mu,a);let _=1/(m+y+f);return o=y*_,a=f*_,e.copy(n).addScaledVector(ks,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),$o.subVectors(this.max,Ur),Vs.subVectors(t.a,Ur),Ws.subVectors(t.b,Ur),Xs.subVectors(t.c,Ur),es.subVectors(Ws,Vs),ns.subVectors(Xs,Ws),ys.subVectors(Vs,Xs);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ys.z,ys.y,es.z,0,-es.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-es.y,es.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return!Sc(e,Vs,Ws,Xs,$o)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Vs,Ws,Xs,$o))?!1:(jo.crossVectors(es,ns),e=[jo.x,jo.y,jo.z],Sc(e,Vs,Ws,Xs,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new I,new I,new I,new I,new I,new I,new I,new I],di=new I,Ko=new Ei,Vs=new I,Ws=new I,Xs=new I,es=new I,ns=new I,ys=new I,Ur=new I,$o=new I,jo=new I,Ms=new I;function Sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new I,Qo=new at,Mp=0,Ae=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mh(t,this.array)}};var eo=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},vp=new Ei,Fr=new I,bc=new I,Ti=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(bc)),this.expandByPoint(Fr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,ri=new re,Ec=new Ie,qs=new I,jn=new Ei,Or=new Ei,yn=new I,De=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Or.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Or.max),jn.expandByPoint(yn)):(jn.expandByPoint(Or.min),jn.expandByPoint(Or.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),yn.add(qs)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let h=new I,u=new I,f=new I,d=new at,p=new at,y=new at,m=new I,_=new I;function b(R,w,L){c[R]=c[w]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),y.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let D=1/(p.x*y.y-y.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(D),_.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(D),a[R].add(m),a[w].add(m),a[L].add(m),l[R].add(_),l[w].add(_),l[L].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,w=S.length;R<w;++R){let L=S[R],D=L.start,U=L.count;for(let C=D,O=D+U;C<O;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new I,A=new I,x=new I,g=new I;function M(R){x.fromBufferAttribute(s,R),g.copy(x);let w=a[R];v.copy(w),v.sub(x.multiplyScalar(x.dot(w))).normalize(),A.crossVectors(g,w);let D=A.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,w=n.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let _=0;_<h;_++)f[p++]=c[d++]}return new Ae(f,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new I,ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mh(t,this.data.array)}},Tc=new I,bp=new I,Ep=new ee,Mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tc.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ep.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tp=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=br,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=$c,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fr=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Br=new I,Zs=new I,Js=new I,Ks=new at,zr=new at,Cf=new re,ta=new I,Hr=new I,ea=new I,_u=new at,wc=new at,xu=new at,so=class extends Ie{constructor(t=new fr){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ur(n,3,0,!1)),Ys.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Js,o,Zs,s,r),na(Hr.set(.5,-.5,0),Js,o,Zs,s,r),na(ea.set(.5,.5,0),Js,o,Zs,s,r),_u.set(0,0),wc.set(1,0),xu.set(1,1);let a=t.ray.intersectTriangle(ta,Hr,ea,!1,Br);if(a===null&&(na(Hr.set(-.5,.5,0),Js,o,Zs,s,r),wc.set(0,1),a=t.ray.intersectTriangle(ta,ea,Hr,!1,Br),a===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:ki.getInterpolation(Br,ta,Hr,ea,_u,wc,xu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function na(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*Ks.x-s*Ks.y,zr.y=s*Ks.x+r*Ks.y):zr.copy(Ks),i.copy(t),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(Cf)}var Hi=new I,Ac=new I,ia=new I,sa=new I,Wi=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ac.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ac).addScaledVector(ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,_=n.x-o.x,b=n.y-o.y,S=n.z-o.z,v=Math.abs(l),A=Math.abs(c),x=Math.abs(h),g,M,R,w,L,D,U,C,O,z,k,$;if(v>=A&&v>=x?(R=l,D=u,O=p,$=_,l>=0?(g=c,M=h,w=f,L=d,U=y,C=m,z=b,k=S):(g=h,M=c,w=d,L=f,U=m,C=y,z=S,k=b)):A>=x?(R=c,D=f,O=y,$=b,c>=0?(g=h,M=l,w=d,L=u,U=m,C=p,z=S,k=_):(g=l,M=h,w=u,L=d,U=p,C=m,z=_,k=S)):(R=h,D=d,O=m,$=S,h>=0?(g=l,M=c,w=u,L=f,U=p,C=y,z=_,k=b):(g=c,M=l,w=f,L=u,U=y,C=p,z=b,k=_)),R===0)return null;let G=g/R,j=M/R,it=1/R,wt=w-G*D,Nt=L-j*D,J=U-G*O,ft=C-j*O,Pt=z-G*$,Gt=k-j*$,Tt=Pt*ft-Gt*J,Xt=wt*Gt-Nt*Pt,Ue=J*Nt-ft*wt;if(s){if(Tt<0||Xt<0||Ue<0)return null}else if((Tt<0||Xt<0||Ue<0)&&(Tt>0||Xt>0||Ue>0))return null;let qt=Tt+Xt+Ue;if(qt===0)return null;let rt=it*(Tt*D+Xt*O+Ue*$);return(qt>0?rt<0:rt>0)?null:this.at(rt/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new re,vs=new Wi,ra=new Ti,Mu=new I,oa=new I,aa=new I,la=new I,Rc=new I,ca=new I,vu=new I,ha=new I,Wt=class extends Ie{constructor(t=new De,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Rc.fromBufferAttribute(u,t),o?ca.addScaledVector(Rc,h):ca.addScaledVector(Rc.sub(e),h))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(ra.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ra,Mu)===null||vs.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],_=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,A=S;v<A;v+=3){let x=a.getX(v),g=a.getX(v+1),M=a.getX(v+2);s=ua(this,_,t,n,c,h,u,x,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,_=y;m<_;m+=3){let b=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=ua(this,o,t,n,c,h,u,b,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],_=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,A=S;v<A;v+=3){let x=v,g=v+1,M=v+2;s=ua(this,_,t,n,c,h,u,x,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,_=y;m<_;m+=3){let b=m,S=m+1,v=m+2;s=ua(this,o,t,n,c,h,u,b,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wp(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fs,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let h=wp(i,t,e,n,oa,aa,la,vu);if(h){let u=new I;ki.getBarycoord(vu,oa,aa,la,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};ki.getNormal(oa,aa,la,f.normal),h.face=f,h.barycoord=u}return h}var ro=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=vn,h=vn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new re,Su=new re,fa=[],bu=new Ei,Ap=new re,kr=new Wt,Gr=new Ti,Je=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),bu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Gr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Su.multiplyMatrices(n,$s),kr.matrixWorld=Su,kr.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,pl,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Ti,Rp=new at(.5,.5),da=new I,ss=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],_=r[11],b=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,_-p,A-b).normalize(),s[1].setComponents(c+o,d+h,_+p,A+b).normalize(),s[2].setComponents(c+a,d+u,_+y,A+S).normalize(),s[3].setComponents(c-a,d-u,_-y,A-S).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,_-m,A-v).normalize();else if(s[4].setComponents(c-l,d-f,_-m,A-v).normalize(),e===oi)s[5].setComponents(c+l,d+f,_+m,A+v).normalize();else if(e===sr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Rp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new re,Oa=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rs=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new I,za=new I,Tu=new re,Vr=new Wi,pa=new Ti,Cc=new I,wu=new I,pr=class extends Ie{constructor(t=new De,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new me(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Tu.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(Tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let _=h.getX(y),b=h.getX(y+1),S=ma(this,t,Vr,l,_,b,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),_=ma(this,t,Vr,l,y,m,p-1);_&&e.push(_)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let _=ma(this,t,Vr,l,y,y+1,y);_&&e.push(_)}if(this.isLineLoop){let y=ma(this,t,Vr,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,za,Cc,wu)>n)return;Cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Au=new I,Ru=new I,oo=class extends pr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Au.fromBufferAttribute(e,s),Ru.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(Ru);t.setAttribute("lineDistance",new me(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ha=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new re,Bc=new Wi,ga=new Ti,_a=new I,os=class extends Ie{constructor(t=new De,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Cu.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(Cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=c.getX(p);_a.fromBufferAttribute(u,m),Pu(_a,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)_a.fromBufferAttribute(u,p),Pu(_a,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pu(i,t,e,n,s,r,o){let a=Bc.distanceSqToPoint(i);if(a<e){let l=new I;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends Gn{constructor(t=[],e=Ps,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Gn{constructor(t,e,n=_i,s,r,o,a=vn,l=vn,c,h=Vi,u=1){if(h!==Vi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends Xi{constructor(t,e=_i,n=Ps,s,r,o=vn,a=vn,l,c=Vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function p(y,m,_,b,S,v,A,x,g,M,R){let w=v/g,L=A/M,D=v/2,U=A/2,C=x/2,O=g+1,z=M+1,k=0,$=0,G=new I;for(let j=0;j<z;j++){let it=j*L-U;for(let wt=0;wt<O;wt++){let Nt=wt*w-D;G[y]=Nt*b,G[m]=it*S,G[_]=C,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[_]=x>0?1:-1,h.push(G.x,G.y,G.z),u.push(wt/g),u.push(1-j/M),k+=1}}for(let j=0;j<M;j++)for(let it=0;it<g;it++){let wt=f+it+O*j,Nt=f+it+O*(j+1),J=f+(it+1)+O*(j+1),ft=f+(it+1)+O*j;l.push(wt,Nt,ft),l.push(Nt,J,ft),$+=6}a.addGroup(d,$,R),d+=$,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qn=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],m=n/2,_=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function b(){let v=new I,A=new I,x=0,g=(e-t)/n;for(let M=0;M<=r;M++){let R=[],w=M/r,L=w*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,C=U*l+a,O=Math.sin(C),z=Math.cos(C);A.x=L*O,A.y=-w*n+m,A.z=L*z,u.push(A.x,A.y,A.z),v.set(O,g,z).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-w),R.push(p++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let w=y[R][M],L=y[R+1][M],D=y[R+1][M+1],U=y[R][M+1];(t>0||R!==0)&&(h.push(w,L,U),x+=3),(e>0||R!==r-1)&&(h.push(L,D,U),x+=3)}c.addGroup(_,x,0),_+=x}function S(v){let A=p,x=new at,g=new I,M=0,R=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=s;D++){let C=D/s*l+a,O=Math.cos(C),z=Math.sin(C);g.x=R*z,g.y=m*w,g.z=R*O,u.push(g.x,g.y,g.z),f.push(0,w,0),x.x=O*.5+.5,x.y=z*.5*w+.5,d.push(x.x,x.y),p++}for(let D=0;D<s;D++){let U=A+D,C=L+D;v===!0?h.push(C,C+1,U):h.push(C+1,C,U),M+=3}c.addGroup(_,M,v===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class i extends $e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new I,v=new I,A=new I;for(let x=0;x<e.length;x+=3)d(e[x+0],S),d(e[x+1],v),d(e[x+2],A),l(S,v,A,b)}function l(b,S,v,A){let x=A+1,g=[];for(let M=0;M<=x;M++){g[M]=[];let R=b.clone().lerp(v,M/x),w=S.clone().lerp(v,M/x),L=x-M;for(let D=0;D<=L;D++)D===0&&M===x?g[M][D]=R:g[M][D]=R.clone().lerp(w,D/L)}for(let M=0;M<x;M++)for(let R=0;R<2*(x-M)-1;R++){let w=Math.floor(R/2);R%2===0?(f(g[M][w+1]),f(g[M+1][w]),f(g[M][w])):(f(g[M][w+1]),f(g[M+1][w+1]),f(g[M+1][w]))}}function c(b){let S=new I;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(b),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let b=new I;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let v=m(b)/2/Math.PI+.5,A=_(b)/Math.PI+.5;o.push(v,1-A)}p(),u()}function u(){for(let b=0;b<o.length;b+=6){let S=o[b+0],v=o[b+2],A=o[b+4],x=Math.max(S,v,A),g=Math.min(S,v,A);x>.9&&g<.1&&(S<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,S){let v=b*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let b=new I,S=new I,v=new I,A=new I,x=new at,g=new at,M=new at;for(let R=0,w=0;R<r.length;R+=9,w+=6){b.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),x.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),A.copy(b).add(S).add(v).divideScalar(3);let L=m(A);y(x,w+0,b,L),y(g,w+2,S,L),y(M,w+4,v,L)}}function y(b,S,v,A){A<0&&b.x===1&&(o[S]=b.x-1),v.x===0&&v.z===0&&(o[S]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Iu=new I,Lu=new I,Pc=new vh,Ic=new vh,Lc=new vh,qn=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Pc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,m),Ic.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,m),Lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ic.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cp(i,t){let e=1-i;return e*e*t}function Pp(i,t){return 2*(1-i)*i*t}function Ip(i,t){return i*i*t}function Yr(i,t,e,n){return Cp(i,t)+Pp(i,e)+Ip(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Dp(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Lp(i,t)+Dp(i,e)+Np(i,n)+Up(i,s)}var uo=class extends ti{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends ti{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends ti{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends ti{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends ti{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends ti{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Du(a,l.x,c.x,h.x,u.x),Du(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Xa=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:qn,CubicBezierCurve:uo,CubicBezierCurve3:Va,EllipseCurve:mr,LineCurve:fo,LineCurve3:Wa,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),qa=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_o=class extends qa{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends _o{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _o().fromJSON(s))}return this}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function Pf(i,t,e,n,s){let r;if(s===jp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nu(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(Mo(r),r=r.next),r}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bp(i,n,s,r):Op(i)){t.push(l.i,i.i,c.i),Mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zp(Ts(i),t),xo(i,t,e,n,s,r,2)):o===2&&Hp(i,t,e,n,s,r):xo(Ts(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Wr(s,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),_=zc(d,p,t,e,n),b=zc(y,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=_&&v&&v.z<=b;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,u,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Wr(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=d&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,u,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Wr(a,h,l,u,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&Lf(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),Mo(e),Mo(e.next),e=i=s),e=e.next}while(e!==i);return Ts(e)}function Hp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let l=Df(o,a);o=Ts(o,o.next),l=Ts(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Gp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function Gp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){let e=Wp(i,t);if(!e)return t;let n=Df(e,i);return Ts(n,n.next),Ts(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xp(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&If(i,t,e,n,s,r,o,a)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kp(i,t)&&(yo(i,t)&&yo(t,i)&&$p(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||_r(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=ya(Ze(i,t,e)),r=ya(Ze(i,t,n)),o=ya(Ze(e,n,i)),a=ya(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&xa(i,e,t)||r===0&&xa(i,n,t)||o===0&&xa(e,i,n)||a===0&&xa(e,t,n))}function xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function Kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function $p(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){let e=Hc(i.i,i.x,i.y),n=Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kc=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},bs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Fu(n,t);let o=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fu(n,e[l]);let a=kc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vo=class i extends De{constructor(t=new gr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qp,S,v=!1,A,x,g,M;if(_){S=_.getSpacedPoints(h),v=!0,f=!1;let V=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,V),x=new I,g=new I,M=new I}f||(m=0,d=0,p=0,y=0);let R=a.extractPoints(c),w=R.shape,L=R.holes;if(!bs.isClockWise(w)){w=w.reverse();for(let V=0,Q=L.length;V<Q;V++){let lt=L[V];bs.isClockWise(lt)&&(L[V]=lt.reverse())}}function U(V){let lt=10000000000000001e-36,Et=V[0];for(let gt=1;gt<=V.length;gt++){let ie=gt%V.length,kt=V[ie],_e=kt.x-Et.x,Me=kt.y-Et.y,we=_e*_e+Me*Me,B=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Et.x),Math.abs(Et.y)),sn=lt*B*B;if(we<=sn){V.splice(ie,1),gt--;continue}Et=kt}}U(w),L.forEach(U);let C=L.length,O=w;for(let V=0;V<C;V++){let Q=L[V];w=w.concat(Q)}function z(V,Q,lt){return Q||$t("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Q,lt)}let k=w.length;function $(V,Q,lt){let Et,gt,ie,kt=V.x-Q.x,_e=V.y-Q.y,Me=lt.x-V.x,we=lt.y-V.y,B=kt*kt+_e*_e,sn=kt*we-_e*Me;if(Math.abs(sn)>Number.EPSILON){let pe=Math.sqrt(B),Be=Math.sqrt(Me*Me+we*we),vt=Q.x-_e/pe,Ke=Q.y+kt/pe,Zt=lt.x-we/Be,te=lt.y+Me/Be,P=((Zt-vt)*we-(te-Ke)*Me)/(kt*we-_e*Me);Et=vt+kt*P-V.x,gt=Ke+_e*P-V.y;let E=Et*Et+gt*gt;if(E<=2)return new at(Et,gt);ie=Math.sqrt(E/2)}else{let pe=!1;kt>Number.EPSILON?Me>Number.EPSILON&&(pe=!0):kt<-Number.EPSILON?Me<-Number.EPSILON&&(pe=!0):Math.sign(_e)===Math.sign(we)&&(pe=!0),pe?(Et=-_e,gt=kt,ie=Math.sqrt(B)):(Et=kt,gt=_e,ie=Math.sqrt(B/2))}return new at(Et/ie,gt/ie)}let G=[];for(let V=0,Q=O.length,lt=Q-1,Et=V+1;V<Q;V++,lt++,Et++)lt===Q&&(lt=0),Et===Q&&(Et=0),G[V]=$(O[V],O[lt],O[Et]);let j=[],it,wt=G.concat();for(let V=0,Q=C;V<Q;V++){let lt=L[V];it=[];for(let Et=0,gt=lt.length,ie=gt-1,kt=Et+1;Et<gt;Et++,ie++,kt++)ie===gt&&(ie=0),kt===gt&&(kt=0),it[Et]=$(lt[Et],lt[ie],lt[kt]);j.push(it),wt=wt.concat(it)}let Nt;if(m===0)Nt=bs.triangulateShape(O,L);else{let V=[],Q=[];for(let lt=0;lt<m;lt++){let Et=lt/m,gt=d*Math.cos(Et*Math.PI/2),ie=p*Math.sin(Et*Math.PI/2)+y;for(let kt=0,_e=O.length;kt<_e;kt++){let Me=z(O[kt],G[kt],ie);Xt(Me.x,Me.y,-gt),Et===0&&V.push(Me)}for(let kt=0,_e=C;kt<_e;kt++){let Me=L[kt];it=j[kt];let we=[];for(let B=0,sn=Me.length;B<sn;B++){let pe=z(Me[B],it[B],ie);Xt(pe.x,pe.y,-gt),Et===0&&we.push(pe)}Et===0&&Q.push(we)}}Nt=bs.triangulateShape(V,Q)}let J=Nt.length,ft=p+y;for(let V=0;V<k;V++){let Q=f?z(w[V],wt[V],ft):w[V];v?(g.copy(A.normals[0]).multiplyScalar(Q.x),x.copy(A.binormals[0]).multiplyScalar(Q.y),M.copy(S[0]).add(g).add(x),Xt(M.x,M.y,M.z)):Xt(Q.x,Q.y,0)}for(let V=1;V<=h;V++)for(let Q=0;Q<k;Q++){let lt=f?z(w[Q],wt[Q],ft):w[Q];v?(g.copy(A.normals[V]).multiplyScalar(lt.x),x.copy(A.binormals[V]).multiplyScalar(lt.y),M.copy(S[V]).add(g).add(x),Xt(M.x,M.y,M.z)):Xt(lt.x,lt.y,u/h*V)}for(let V=m-1;V>=0;V--){let Q=V/m,lt=d*Math.cos(Q*Math.PI/2),Et=p*Math.sin(Q*Math.PI/2)+y;for(let gt=0,ie=O.length;gt<ie;gt++){let kt=z(O[gt],G[gt],Et);Xt(kt.x,kt.y,u+lt)}for(let gt=0,ie=L.length;gt<ie;gt++){let kt=L[gt];it=j[gt];for(let _e=0,Me=kt.length;_e<Me;_e++){let we=z(kt[_e],it[_e],Et);v?Xt(we.x,we.y+S[h-1].y,S[h-1].x+lt):Xt(we.x,we.y,u+lt)}}}Pt(),Gt();function Pt(){let V=s.length/3;if(f){let Q=0,lt=k*Q;for(let Et=0;Et<J;Et++){let gt=Nt[Et];Ue(gt[2]+lt,gt[1]+lt,gt[0]+lt)}Q=h+m*2,lt=k*Q;for(let Et=0;Et<J;Et++){let gt=Nt[Et];Ue(gt[0]+lt,gt[1]+lt,gt[2]+lt)}}else{for(let Q=0;Q<J;Q++){let lt=Nt[Q];Ue(lt[2],lt[1],lt[0])}for(let Q=0;Q<J;Q++){let lt=Nt[Q];Ue(lt[0]+k*h,lt[1]+k*h,lt[2]+k*h)}}n.addGroup(V,s.length/3-V,0)}function Gt(){let V=s.length/3,Q=0;Tt(O,Q),Q+=O.length;for(let lt=0,Et=L.length;lt<Et;lt++){let gt=L[lt];Tt(gt,Q),Q+=gt.length}n.addGroup(V,s.length/3-V,1)}function Tt(V,Q){let lt=V.length;for(;--lt>=0;){let Et=lt,gt=lt-1;gt<0&&(gt=V.length-1);for(let ie=0,kt=h+m*2;ie<kt;ie++){let _e=k*ie,Me=k*(ie+1),we=Q+Et+_e,B=Q+gt+_e,sn=Q+gt+Me,pe=Q+Et+Me;qt(we,B,sn,pe)}}}function Xt(V,Q,lt){l.push(V),l.push(Q),l.push(lt)}function Ue(V,Q,lt){rt(V),rt(Q),rt(lt);let Et=s.length/3,gt=b.generateTopUV(n,s,Et-3,Et-2,Et-1);dt(gt[0]),dt(gt[1]),dt(gt[2])}function qt(V,Q,lt,Et){rt(V),rt(Q),rt(Et),rt(Q),rt(lt),rt(Et);let gt=s.length/3,ie=b.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);dt(ie[0]),dt(ie[1]),dt(ie[3]),dt(ie[1]),dt(ie[2]),dt(ie[3])}function rt(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function dt(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new i(n,t.options)}},Qp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-p),new at(y,1-_)]:[new at(a,1-l),new at(h,1-u),new at(d,1-p),new at(m,1-_)]}};function t0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ei=class i extends ka{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],y=[],m=[];for(let _=0;_<h;_++){let b=_*f-o;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-b,0),y.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<a;b++){let S=b+c*_,v=b+c*(_+1),A=b+1+c*(_+1),x=b+1+c*_;d.push(S,v,x),d.push(v,A,x)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class i extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new I,p=new at;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let _=r+m/n*o;d.x=u*Math.cos(_),d.y=u*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let _=0;_<n;_++){let b=_+m,S=b,v=b+n+1,A=b+n+2,x=b+1;a.push(S,v,x),a.push(v,A,x)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qe=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],y=[],m=[];for(let _=0;_<=n;_++){let b=[],S=_/n,v=o+S*a,A=t*Math.cos(v),x=Math.sqrt(t*t-A*A),g=0;_===0&&o===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let R=M/e,w=s+R*r;u.x=-x*Math.cos(w),u.y=A,u.z=x*Math.sin(w),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(R+g,1-S),b.push(c++)}h.push(b)}for(let _=0;_<n;_++)for(let b=0;b<e;b++){let S=h[_][b+1],v=h[_][b],A=h[_+1][b],x=h[_+1][b+1];(_!==0||o>0)&&d.push(S,v,x),(_!==n-1||l<Math.PI)&&d.push(v,A,x)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var de=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let _=0;_<=s;_++){let b=_/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(_/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let _=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(_,b,v),l.push(b,S,v)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var gi=class i extends De{constructor(t=new mo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new at,h=new I,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function y(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),b(),_()}function m(S){h=t.getPointAt(S/e,h);let v=o.normals[S],A=o.binormals[S];for(let x=0;x<=s;x++){let g=x/s*Math.PI*2,M=Math.sin(g),R=-Math.cos(g);l.x=R*v.x+M*A.x,l.y=R*v.y+M*A.y,l.z=R*v.z+M*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let A=(s+1)*(S-1)+(v-1),x=(s+1)*S+(v-1),g=(s+1)*S+v,M=(s+1)*(S-1)+v;p.push(A,x,M),p.push(x,g,M)}}function b(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Kl={clone:Ls,merge:Un},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tn=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Za=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,a=2*e-n;break;case Oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:o=t,l=2*n-e;break;case Oc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,_=-f*m+2*f*y-f*p,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let A=0;A!==a;++A)r[A]=_*o[h+A]+b*o[c+A]+S*o[l+A]+v*o[u+A];return r}},$a=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ja=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],_=d*f+p*2,b=u[_],S=u[_+1],v=t*f+p*2,A=h[v],x=h[v+1],g=r0(n,e,b,A,s);r[p]=Nf(g,y,S,x,m)}return r}};function Nf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function s0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function r0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Nf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=s0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Da;var ls=class extends ni{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Jr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends ni{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Jr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bo=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new re,Hu=new I,ku=new I,Eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new I,Sa=new hn,Si=new I,To=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,Sa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Sa,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(va,Sa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Sa,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new I,Gu=new at,Vu=new at,Nn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Vu),e.subVectors(Vu,Gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends Eo{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},wi=class extends yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wo=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Eo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,tr=1,Mr=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Qs,tr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(Qs,tr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(Qs,tr,t,e);a.layers=this.layers,this.add(a);let l=new Nn(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",o0=new RegExp("["+bh+"]","g"),Eh="[^"+bh+"]",a0="[^"+bh.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Eh),c0=/(WCOD+)?/.source.replace("WCOD",a0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),f0=new RegExp("^"+l0+c0+h0+u0+"$"),d0=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Wc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);var Wu=new re,Ao=class{constructor(t,e,n=0,s=1/0){this.ray=new Wi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,n,e);return n.sort(Xu),n}};function Xu(i,t){return i.distance-t.distance}function Xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xc(r[o],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ro=class extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Th(i,t,e,n){let s=p0(n);switch(e){case hh:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case xi:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Uo:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fo:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(i){switch(i){case Yn:case oh:return{byteLength:1,components:1};case Tr:case ah:case ii:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case _i:case ul:case li:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function id(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function y0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,bg=`varying vec3 vWorldDirection;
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
}`,Tg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:M0,alphahash_pars_fragment:v0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:w0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:k0,color_vertex:G0,common:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:$0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:_m,lights_fragment_begin:xm,lights_fragment_maps:ym,lights_fragment_end:Mm,lightprobes_pars_fragment:vm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:wm,map_pars_fragment:Am,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:km,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:$m,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:fg,transmission_fragment:dg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:_g,worldpos_vertex:xg,background_vert:yg,background_frag:Mg,backgroundCube_vert:vg,backgroundCube_frag:Sg,cube_vert:bg,cube_frag:Eg,depth_vert:Tg,depth_frag:wg,distance_vert:Ag,distance_frag:Rg,equirect_vert:Cg,equirect_frag:Pg,linedashed_vert:Ig,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ng,meshlambert_vert:Ug,meshlambert_frag:Fg,meshmatcap_vert:Og,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:Hg,meshphong_vert:kg,meshphong_frag:Gg,meshphysical_vert:Vg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:Yg,points_frag:Zg,shadow_vert:Jg,shadow_frag:Kg,sprite_vert:$g,sprite_frag:jg},Rt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ci={basic:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Un([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Un([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Un([Rt.points,Rt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Un([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Un([Rt.common,Rt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Un([Rt.sprite,Rt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Un([Rt.common,Rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Un([Rt.lights,Rt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:Un([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var $l={r:0,b:0,g:0},Qg=new re,sd=new ee;sd.set(-1,0,0,0,1,0,0,0,1);function t_(i,t,e,n,s,r){let o=new yt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let v=b.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(b){let S=!1,v=d(b);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,S){let v=d(S);v&&v.isCubeTexture?(c===void 0&&(c=new Wt(new un(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ls(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,x,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sd),c.material.toneMapped=be.getTransfer(v.colorSpace)!==Pe,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Wt(new fn(2,2),new an({name:"BackgroundMaterial",uniforms:Ls(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=be.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,S){b.getRGB($l,Sh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:p,addToRenderList:y,dispose:_}}function e_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,D,U,C,O){let z=!1,k=u(L,C,U,D);r!==k&&(r=k,c(r.object)),z=d(L,C,U,O),z&&p(L,C,U,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(L,D,U,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,U,C){let O=C.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let k=L.isInstancedMesh===!0?L.id:0,$=z[k];$===void 0&&($={},z[k]=$);let G=$[U.id];G===void 0&&(G={},$[U.id]=G);let j=G[O];return j===void 0&&(j=f(l()),G[O]=j),j}function f(L){let D=[],U=[],C=[];for(let O=0;O<e;O++)D[O]=0,U[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:C,object:L,attributes:{},index:null}}function d(L,D,U,C){let O=r.attributes,z=D.attributes,k=0,$=U.getAttributes();for(let G in $)if($[G].location>=0){let it=O[G],wt=z[G];if(wt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(wt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(wt=L.instanceColor)),it===void 0||it.attribute!==wt||wt&&it.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(L,D,U,C){let O={},z=D.attributes,k=0,$=U.getAttributes();for(let G in $)if($[G].location>=0){let it=z[G];it===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let wt={};wt.attribute=it,it&&it.data&&(wt.data=it.data),O[G]=wt,k++}r.attributes=O,r.attributesNum=k,r.index=C}function y(){let L=r.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function m(L){_(L,0)}function _(L,D){let U=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;U[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),O[L]!==D&&(i.vertexAttribDivisor(L,D),O[L]=D)}function b(){let L=r.newAttributes,D=r.enabledAttributes;for(let U=0,C=D.length;U<C;U++)D[U]!==L[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function S(L,D,U,C,O,z,k){k===!0?i.vertexAttribIPointer(L,D,U,O,z):i.vertexAttribPointer(L,D,U,C,O,z)}function v(L,D,U,C){y();let O=C.attributes,z=U.getAttributes(),k=D.defaultAttributeValues;for(let $ in z){let G=z[$];if(G.location>=0){let j=O[$];if(j===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let it=j.normalized,wt=j.itemSize,Nt=t.get(j);if(Nt===void 0)continue;let J=Nt.buffer,ft=Nt.type,Pt=Nt.bytesPerElement,Gt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===ul;if(j.isInterleavedBufferAttribute){let Tt=j.data,Xt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ue=j.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let qt=0;qt<G.locationSize;qt++)_(G.location+qt,Tt.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let qt=0;qt<G.locationSize;qt++)m(G.location+qt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let qt=0;qt<G.locationSize;qt++)S(G.location+qt,wt/G.locationSize,ft,it,Xt*Pt,(Ue+wt/G.locationSize*qt)*Pt,Gt)}else{if(j.isInstancedBufferAttribute){for(let Tt=0;Tt<G.locationSize;Tt++)_(G.location+Tt,j.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<G.locationSize;Tt++)m(G.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Tt=0;Tt<G.locationSize;Tt++)S(G.location+Tt,wt/G.locationSize,ft,it,wt*Pt,wt/G.locationSize*Tt*Pt,Gt)}}else if(k!==void 0){let it=k[$];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}b()}function A(){R();for(let L in n){let D=n[L];for(let U in D){let C=D[U];for(let O in C){let z=C[O];for(let k in z)h(z[k].object),delete z[k];delete C[O]}}delete n[L]}}function x(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let U in D){let C=D[U];for(let O in C){let z=C[O];for(let k in z)h(z[k].object),delete z[k];delete C[O]}}delete n[L.id]}function g(L){for(let D in n){let U=n[D];for(let C in U){let O=U[C];if(O[L.id]===void 0)continue;let z=O[L.id];for(let k in z)h(z[k].object),delete z[k];delete O[L.id]}}}function M(L){for(let D in n){let U=n[D],C=L.isInstancedMesh===!0?L.id:0,O=U[C];if(O!==void 0){for(let z in O){let k=O[z];for(let $ in k)h(k[$].object),delete k[$];delete O[z]}delete U[C],Object.keys(U).length===0&&delete n[D]}}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function n_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==xi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Yn&&g!==li&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:x}}function s_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,_=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,S=b*4,v=_.clippingState||null;l.value=v,v=h(p,f,S,d);for(let A=0;A!==S;++A)v[A]=e[A];_.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let _=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=d;S!==y;++S,v+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var zo=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Rs});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=kn),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ff=256,r_=3,o_=20,rd=256,od=16,a_=3,l_=new I,c_=new yt,Ar=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Wt(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=l_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(c_));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ff,xh(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Er?this._setSize(t.image.length===0?Ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),n=Math.log2(t)-r_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-a_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Of(i,t,e){return new zo(i,{minFilter:qi,generateMipmaps:t,type:ii,colorSpace:Kr,depthBuffer:e})}function Ho(i,t,e){return new an({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Sn,blending:Rs,depthTest:!1,depthWrite:!1})}function h_(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function u_(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function f_(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function Bf(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ll||d===cl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new zo(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ll||d===cl,y=d===Ps||d===Er;if(p||y){let m=e.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ll?f.mapping=Ps:d===cl&&(f.mapping=Er),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?no:eo,v=new S(Math.ceil(b/3)*6,1),A=v.array;if(y!==null){let g=y.array;_=y.version;for(let M=0,R=0;M<b;M+=3){let w=g[M+0],L=g[M+1],D=g[M+2];A[R++]=w,A[R++]=L,A[R++]=L,A[R++]=D,A[R++]=D,A[R++]=w}}else{_=m.version;for(let g=0,M=0;g<b;g+=3){let R=g+0,w=g+1,L=g+2;A[M++]=R,A[M++]=w,A[M++]=w,A[M++]=L,A[M++]=L,A[M++]=R}}v.version=_;let x=r.get(p);x&&t.remove(x),r.set(p,v)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function g_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function __(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let x=new Float32Array(v*A*4*u),g=new to(x,v,A,u);g.type=li,g.needsUpdate=!0;let M=S*4;for(let w=0;w<u;w++){let L=m[w],D=_[w],U=b[w],C=v*A*4*w;for(let O=0;O<L.count;O++){let z=O*M;d===!0&&(s.fromBufferAttribute(L,O),x[C+z+0]=s.x,x[C+z+1]=s.y,x[C+z+2]=s.z,x[C+z+3]=0),p===!0&&(s.fromBufferAttribute(D,O),x[C+z+4]=s.x,x[C+z+5]=s.y,x[C+z+6]=s.z,x[C+z+7]=0),y===!0&&(s.fromBufferAttribute(U,O),x[C+z+8]=s.x,x[C+z+9]=s.y,x[C+z+10]=s.z,x[C+z+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new at(v,A)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function y_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[Qc]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let o=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new De;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,u),d=new wo(-1,1,1,-1,0,1),p=null,y=null,m=!1,_,b=null,S=[],v=!1;this.setSize=function(A,x){o.setSize(A,x),a!==null&&a.setSize(A,x),l!==null&&l.setSize(A,x);for(let g=0;g<S.length;g++){let M=S[g];M.setSize&&M.setSize(A,x)}},this.setEffects=function(A){S=A,v=S.length>0&&S[0].isRenderPass===!0;let x=o.width,g=o.height;S.length>0&&a===null&&(a=new Vn(x,g,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(x,g,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Xi(x,g),r===!0&&(c.format=Yi,c.type=Is)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<S.length;R++){let w=S[R];w.setSize&&w.setSize(x,g),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(A,x){if(m||A.toneMapping===Ai&&S.length===0)return!1;if(b=x,x!==null){let g=x.width,M=x.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return v===!1&&A.setRenderTarget(o),_=A.toneMapping,A.toneMapping=Ai,!0},this.hasRenderPass=function(){return v},this.end=function(A,x){A.toneMapping=_,m=!0;let g=o,M=a;for(let R=0;R<S.length;R++){let w=S[R];w.enabled!==!1&&(w.render(A,M,g,x),w.needsSwap!==!1&&(g=M,M=M===a?l:a))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,u.defines={},be.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let R=M_[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(b),A.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ad=new Gn,ld=new Xi(1,1),cd=new co(1),hd=new to,ud=new Fa,fd=new ao,Hf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),mn(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),mn(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),mn(e,n)}}function C_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(ld):r=ad,e.setTexture2D(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(cd):r=fd,e.setTextureCube(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function k_(i){switch(i){case 5126:return S_;case 35664:return b_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function G_(i,t){i.uniform1fv(this.addr,t)}function V_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function X_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function q_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J_(i,t){i.uniform1iv(this.addr,t)}function K_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function j_(i,t){i.uniform4iv(this.addr,t)}function Q_(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ec(ld):o=ad;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ud,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ec(cd):o=fd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ox(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hd,r[o])}function ax(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return $_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xf(e,c===void 0?new Rh(a,i,t):new Ch(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ph(a),Xf(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yf=new ee;function fx(i){be._getMatrix(Yf,be.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(t),a)}else return r}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[Qc]:"Linear",[th]:"Reinhard",[eh]:"Cineon",[nh]:"ACESFilmic",[sh]:"AgX",[Co]:"Neutral",[ih]:"Custom"};function mx(i,t){let e=px[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new I;function gx(){be.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bo(i){return i!==""}function Jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(Mx,vx)}function vx(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Sx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[As]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Tx(i){return Ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[Er]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[jc]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Px(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Tx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ax(e),u=Cx(e),f=_x(e),d=xx(r),p=s.createProgram(),y,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(y=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ai?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Ih(o),o=Jf(o,e),o=Kf(o,e),a=Ih(a),a=Jf(a,e),a=Kf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+y+o,S=_+m+a,v=qf(s,s.VERTEX_SHADER,b),A=qf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(A)||"",C=L.trim(),O=D.trim(),z=U.trim(),k=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,A);else{let G=Zf(s,v,"vertex"),j=Zf(s,A,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+G+`
`+j)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(O===""||z==="")&&($=!1);$&&(w.diagnostics={runnable:k,programLog:C,vertexShader:{log:O,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(v),s.deleteShader(A),g=new wr(s,p),M=yx(s,p)}let g;this.getUniforms=function(){return g===void 0&&x(this),g};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,cx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var Ix=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Lx(i){return i===ds||i===Uo||i===Fo}function Dx(i,t,e,n,s,r){let o=new lr,a=new Lh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,M,R,w,L,D){let U=w.fog,C=L.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||O,z),$=f[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Jt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=j!==void 0?j.length:0,wt=0;C.morphAttributes.position!==void 0&&(wt=1),C.morphAttributes.normal!==void 0&&(wt=2),C.morphAttributes.color!==void 0&&(wt=3);let Nt,J,ft,Pt;if($){let At=Ci[$];Nt=At.vertexShader,J=At.fragmentShader}else{Nt=g.vertexShader,J=g.fragmentShader;let At=a.getVertexShaderStage(g),Le=a.getFragmentShaderStage(g);a.update(g,At,Le),ft=At.id,Pt=Le.id}let Gt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Xt=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,qt=!!g.map,rt=!!g.matcap,dt=!!k,V=dt&&k.isPMREMTexture===!0,Q=!!g.aoMap,lt=!!g.lightMap,Et=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,ie=!!g.displacementMap,kt=!!g.emissiveMap,_e=!!g.metalnessMap,Me=!!g.roughnessMap,we=g.anisotropy>0,B=g.clearcoat>0,sn=g.diffuseRoughness>0,pe=g.dispersion>0,Be=g.retroreflectivity>0,vt=g.iridescence>0,Ke=g.sheen>0,Zt=g.transmission>0,te=we&&!!g.anisotropyMap,P=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,q=B&&!!g.clearcoatRoughnessMap,ct=sn&&!!g.diffuseRoughnessMap,st=vt&&!!g.iridescenceMap,pt=vt&&!!g.iridescenceThicknessMap,St=Ke&&!!g.sheenColorMap,tt=Ke&&!!g.sheenRoughnessMap,et=!!g.specularMap,_t=!!g.specularColorMap,N=!!g.specularIntensityMap,nt=Zt&&!!g.transmissionMap,K=Zt&&!!g.thicknessMap,xt=!!g.gradientMap,ut=!!g.alphaMap,mt=g.alphaTest>0,Vt=!!g.alphaHash,ce=!!g.extensions,ht=Ai;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Yt=V?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ae={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Nt,fragmentShader:J,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:Pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&L.instanceColor!==null,instancingMorph:Xt&&L.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:rt,envMap:dt,envMapMode:dt&&k.mapping,envMapPMREM:V,envMapMaxLod:V?Yt.length-1:null,envMapSize:V?Yt[0].width:null,aoMap:Q,lightMap:lt,bumpMap:Et,normalMap:gt,displacementMap:ie,emissiveMap:kt,normalMapObjectSpace:gt&&g.normalMapType===_f,normalMapTangentSpace:gt&&g.normalMapType===Zl,packedNormalMap:gt&&g.normalMapType===Zl&&Lx(g.normalMap.format),metalnessMap:_e,roughnessMap:Me,anisotropy:we,anisotropyMap:te,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:sn,diffuseRoughnessMap:ct,dispersion:pe,retroreflection:Be,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:Ke,sheenColorMap:St,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:N,transmission:Zt,transmissionMap:nt,thicknessMap:K,gradientMap:xt,opaque:g.transparent===!1&&g.blending===br&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:mt,alphaHash:Vt,combine:g.combine,mapUv:qt&&d(g.map.channel),aoMapUv:Q&&d(g.aoMap.channel),lightMapUv:lt&&d(g.lightMap.channel),bumpMapUv:Et&&d(g.bumpMap.channel),normalMapUv:gt&&d(g.normalMap.channel),displacementMapUv:ie&&d(g.displacementMap.channel),emissiveMapUv:kt&&d(g.emissiveMap.channel),metalnessMapUv:_e&&d(g.metalnessMap.channel),roughnessMapUv:Me&&d(g.roughnessMap.channel),anisotropyMapUv:te&&d(g.anisotropyMap.channel),clearcoatMapUv:P&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(g.sheenRoughnessMap.channel),specularMapUv:et&&d(g.specularMap.channel),specularColorMapUv:_t&&d(g.specularColorMap.channel),specularIntensityMapUv:N&&d(g.specularIntensityMap.channel),transmissionMapUv:nt&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:ut&&d(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||we),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(qt||ut),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&be.getTransfer(g.map.colorSpace)===Pe,decodeVideoTextureEmissive:kt&&g.emissiveMap.isVideoTexture===!0&&be.getTransfer(g.emissiveMap.colorSpace)===Pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===wn,flipSided:g.side===Sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(M,g),_(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function _(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let M=f[g.type],R;if(M){let w=Ci[M];R=Kl.clone(w.uniforms)}else R=g.uniforms;return R}function S(g,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Px(i,M,g,s),c.push(R),h.set(M,R)),R}function v(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:x}}function Nx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,_){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:_},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=o(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=m,b.group=_),t++,b}function l(f,d,p,y,m,_,b){b.reversedDepth===!0&&(m=-m);let S=a(f,d,p,y,m,_);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,d,p,y,m,_){let b=a(f,d,p,y,m,_);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||Ux),n.length>1&&n.sort(d||Qf),s.length>1&&s.sort(d||Qf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new yt};break;case"SpotLight":e={position:new I,direction:new I,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function Hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Ox,e=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new re,o=new re;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,y=0,m=0,_=0,b=0,S=0,v=0,A=0,x=0,g=0,M=0,R=0,w=0;c.sort(Hx);for(let D=0,U=c.length;D<U;D++){let C=c[D],O=C.color,z=C.intensity,k=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ds?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],z);w++}else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,it=e.get(C);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=$;let wt=j.getViewportCount();for(let Nt=0;Nt<wt;Nt++)n.sunShadowMatrix[y+Nt]=j.getMatrix(Nt),n.sunShadowCascade[y+Nt]=j._cascadeData[Nt];y+=wt,p++}n.sun[d]=G,d++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,it=e.get(C);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(z),G.distance=k,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[b]=G;let j=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,j.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[b]=j.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.spotShadow[b]=it,n.spotShadowMap[b]=$,g++}b++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(O).multiplyScalar(z),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=G,S++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let j=C.shadow,it=e.get(C);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,n.pointShadow[_]=it,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=C.shadow.matrix,x++}n.point[_]=G,_++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(z),G.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[v]=G,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==_||L.spotLength!==b||L.rectAreaLength!==S||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==A||L.numPointShadows!==x||L.numSpotShadows!==g||L.numSpotMaps!==M||L.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=S,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,L.sunLength=d,L.directionalLength=m,L.pointLength=_,L.spotLength=b,L.rectAreaLength=S,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=A,L.numPointShadows=x,L.numSpotShadows=g,L.numSpotMaps=M,L.numLightProbes=w,n.version=zx++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,m=0,_=h.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let v=c[b];if(v.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(_),u++}else if(v.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),f++}else if(v.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(_),o.identity(),r.copy(v.matrixWorld),r.premultiply(_),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(_),d++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function ed(i){let t=new kx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ed(i),t.set(s,[a])):r>=o.length?(a=new ed(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],qx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],nd=new re,Oo=new I,Ah=new I;function Yx(i,t,e){let n=new ss,s=new at,r=new at,o=new He,a=new Za,l=new Ja,c={},h=e.maxTextureSize,u={[fs]:Sn,[Sn]:fs,[wn]:wn},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let _=this.type;this.render=function(x,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===al&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=_!==this.type;U&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=x.length;C<O;C++){let z=x[C],k=z.shadow;if(k===void 0){Jt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Sr){if(z.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Vn(s.x,s.y,{format:ds,type:ii,minFilter:kn,magFilter:kn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Xi(s.x,s.y,li),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn}else z.isPointLight?(k.map=new zo(s.x),k.map.depthTexture=new co(s.x,_i)):(k.map=new Vn(s.x,s.y),k.map.depthTexture=new Xi(s.x,s.y,_i)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Vi,this.type===As?(k.map.depthTexture.compareFunction=G?dh:fh,k.map.depthTexture.minFilter=kn,k.map.depthTexture.magFilter=kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let wt=0;wt<j;wt++){let Nt=k.getCamera(wt);if(z.isPointLight){let J=k.camera,ft=k.matrix,Pt=z.distance||J.far;Pt!==J.far&&(J.far=Pt,J.updateProjectionMatrix()),Oo.setFromMatrixPosition(z.matrixWorld),J.position.copy(Oo),Ah.copy(J.position),Ah.add(Xx[wt]),J.up.copy(qx[wt]),J.lookAt(Ah),J.updateMatrixWorld(),ft.makeTranslation(-Oo.x,-Oo.y,-Oo.z),nd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(nd,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(wt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=k.getFrustum(wt),v(g,M,Nt,z,it,this.type)}k.isPointLightShadow!==!0&&this.type===Sr&&b(k,M),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,L)};function b(x,g){let M=t.update(y);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new Vn(s.x,s.y,{format:ds,type:ii}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),f.uniforms.shadow_pass.value=x.map.depthTexture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,y,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(g,null,M,d,y,null)}function S(x,g,M,R){let w=null,L=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(L!==void 0)w=L;else if(w=M.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=w.uuid,U=g.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let O=C[U];O===void 0&&(O=w.clone(),C[U]=O,g.addEventListener("dispose",A)),w=O}if(w.visible=g.visible,w.wireframe=g.wireframe,R===Sr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:u[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=M}return w}function v(x,g,M,R,w,L){if(x.visible===!1)return;if(x.layers.test(w)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&L===Sr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let C=t.update(x),O=x.material;if(Array.isArray(O)){let z=C.groups;for(let k=0,$=z.length;k<$;k++){let G=z[k],j=O[G.materialIndex];if(j&&j.visible){let it=S(x,j,R,L);x.onBeforeShadow(i,x,g,M,C,it,G),i.renderBufferDirect(M,null,C,it,x,G),x.onAfterShadow(i,x,g,M,C,it,G)}}}else if(O.visible){let z=S(x,O,R,L);x.onBeforeShadow(i,x,g,M,C,z,null),i.renderBufferDirect(M,null,C,z,x,null),x.onAfterShadow(i,x,g,M,C,z,null)}}let U=x.children;for(let C=0,O=U.length;C<O;C++)v(U[C],g,M,R,w,L)}function A(x){x.target.removeEventListener("dispose",A);for(let M in c){let R=c[M],w=x.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function Zx(i,t){function e(){let N=!1,nt=new He,K=null,xt=new He(0,0,0,0);return{setMask:function(ut){K!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){N=ut},setClear:function(ut,mt,Vt,ce,ht){ht===!0&&(ut*=ce,mt*=ce,Vt*=ce),nt.set(ut,mt,Vt,ce),xt.equals(nt)===!1&&(i.clearColor(ut,mt,Vt,ce),xt.copy(nt))},reset:function(){N=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,K=null,xt=null,ut=null;return{setReversed:function(mt){if(nt!==mt){let Vt=t.get("EXT_clip_control");mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=mt;let ce=ut;ut=null,this.setClear(ce)}},getReversed:function(){return nt},setTest:function(mt){mt?Tt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!N&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(nt&&(mt=Af[mt]),xt!==mt){switch(mt){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=mt}},setLocked:function(mt){N=mt},setClear:function(mt){ut!==mt&&(ut=mt,nt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){N=!1,K=null,xt=null,ut=null,nt=!1}}}function s(){let N=!1,nt=null,K=null,xt=null,ut=null,mt=null,Vt=null,ce=null,ht=null;return{setTest:function(Yt){N||(Yt?Tt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!N&&(i.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,ae,At){(K!==Yt||xt!==ae||ut!==At)&&(i.stencilFunc(Yt,ae,At),K=Yt,xt=ae,ut=At)},setOp:function(Yt,ae,At){(mt!==Yt||Vt!==ae||ce!==At)&&(i.stencilOp(Yt,ae,At),mt=Yt,Vt=ae,ce=At)},setLocked:function(Yt){N=Yt},setClear:function(Yt){ht!==Yt&&(i.clearStencil(Yt),ht=Yt)},reset:function(){N=!1,nt=null,K=null,xt=null,ut=null,mt=null,Vt=null,ce=null,ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,_=null,b=null,S=null,v=null,A=null,x=null,g=null,M=new yt(0,0,0),R=0,w=!1,L=null,D=null,U=null,C=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=$>=2);let j=null,it={},wt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),J=new He().fromArray(wt),ft=new He().fromArray(Nt);function Pt(N,nt,K,xt){let ut=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<K;Vt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(nt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return mt}let Gt={};Gt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(nr),Et(!1),gt(Yc),Tt(i.CULL_FACE),Q(Rs);function Tt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Xt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ue(N,nt){return f[N]!==nt?(i.bindFramebuffer(N,nt),f[N]=nt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function qt(N,nt){let K=p,xt=!1;if(N){K=d.get(nt),K===void 0&&(K=[],d.set(nt,K));let ut=N.textures;if(K.length!==ut.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Vt=ut.length;mt<Vt;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=ut.length,xt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,xt=!0);xt&&i.drawBuffers(K)}function rt(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let dt={[Cs]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};dt[$u]=i.MIN,dt[ju]=i.MAX;let V={[Qu]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(N,nt,K,xt,ut,mt,Vt,ce,ht,Yt){if(N===Rs){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),N!==Zu){if(N!==_||Yt!==w){if((b!==Cs||A!==Cs)&&(i.blendEquation(i.FUNC_ADD),b=Cs,A=Cs),Yt)switch(N){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}S=null,v=null,x=null,g=null,M.set(0,0,0),R=0,_=N,w=Yt}return}ut=ut||nt,mt=mt||K,Vt=Vt||xt,(nt!==b||ut!==A)&&(i.blendEquationSeparate(dt[nt],dt[ut]),b=nt,A=ut),(K!==S||xt!==v||mt!==x||Vt!==g)&&(i.blendFuncSeparate(V[K],V[xt],V[mt],V[Vt]),S=K,v=xt,x=mt,g=Vt),(ce.equals(M)===!1||ht!==R)&&(i.blendColor(ce.r,ce.g,ce.b,ht),M.copy(ce),R=ht),_=N,w=!1}function lt(N,nt){N.side===wn?Xt(i.CULL_FACE):Tt(i.CULL_FACE);let K=N.side===Sn;nt&&(K=!K),Et(K),N.blending===br&&N.transparent===!1?Q(Rs):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function gt(N){N!==qu?(Tt(i.CULL_FACE),N!==D&&(N===Yc?i.cullFace(i.BACK):N===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=N}function ie(N){N!==U&&(k&&i.lineWidth(N),U=N)}function kt(N,nt,K){N?(Tt(i.POLYGON_OFFSET_FILL),(C!==nt||O!==K)&&(C=nt,O=K,o.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):Xt(i.POLYGON_OFFSET_FILL)}function _e(N){N?Tt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Me(N){N===void 0&&(N=i.TEXTURE0+z-1),j!==N&&(i.activeTexture(N),j=N)}function we(N,nt,K){K===void 0&&(j===null?K=i.TEXTURE0+z-1:K=j);let xt=it[K];xt===void 0&&(xt={type:void 0,texture:void 0},it[K]=xt),(xt.type!==N||xt.texture!==nt)&&(j!==K&&(i.activeTexture(K),j=K),i.bindTexture(N,nt||Gt[N]),xt.type=N,xt.texture=nt)}function B(){let N=it[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function sn(){try{i.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Be(){try{i.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function vt(){try{i.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function te(){try{i.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function ct(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function st(N,nt){u[N]!==nt&&(i.pixelStorei(N,nt),u[N]=nt)}function pt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function St(N){ft.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function tt(N,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let xt=K.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(nt,N.name),i.uniformBlockBinding(nt,xt,xt),K.set(N,xt))}function et(N,nt,K){let ut=c.get(nt).get(N);l[ut]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,K),l[ut]=K)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,it={},f={},l={},d=new WeakMap,p=[],y=null,m=!1,_=null,b=null,S=null,v=null,A=null,x=null,g=null,M=new yt(0,0,0),R=0,w=!1,L=null,D=null,U=null,C=null,O=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Xt,bindFramebuffer:Ue,drawBuffers:qt,useProgram:rt,setBlending:Q,setMaterial:lt,setFlipSided:Et,setCullFace:gt,setLineWidth:ie,setPolygonOffset:kt,setScissorTest:_e,activeTexture:Me,bindTexture:we,unbindTexture:B,compressedTexImage2D:sn,compressedTexImage3D:pe,texImage2D:E,texImage3D:q,pixelStorei:st,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:te,texStorage3D:P,texSubImage2D:Be,texSubImage3D:vt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Zt,scissor:pt,viewport:St,reset:_t}}function Jx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return m?new OffscreenCanvas(P,E):jr("canvas")}function b(P,E,q){let ct=1,st=te(P);if((st.width>q||st.height>q)&&(ct=q/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(ct*st.width),St=Math.floor(ct*st.height);f===void 0&&(f=_(pt,St));let tt=E?_(pt,St):f;return tt.width=pt,tt.height=St,tt.getContext("2d").drawImage(P,0,0,pt,St),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+St+")."),tt}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function S(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,E,q,ct,st,pt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&St&&(tt=St.R16_EXT),q===i.SHORT&&St&&(tt=St.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),E===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&St&&(tt=St.RG16_EXT),q===i.SHORT&&St&&(tt=St.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&St&&(tt=St.RGB16_EXT),q===i.SHORT&&St&&(tt=St.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=pt?$r:be.getTransfer(st);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=et===Pe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&St&&(tt=St.RGBA16_EXT),q===i.SHORT&&St&&(tt=St.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(P,E){let q;return P?E===null||E===_i||E===Is?q=i.DEPTH24_STENCIL8:E===li?q=i.DEPTH32F_STENCIL8:E===Tr&&(q=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_i||E===Is?q=i.DEPTH_COMPONENT24:E===li?q=i.DEPTH_COMPONENT32F:E===Tr&&(q=i.DEPTH_COMPONENT16),q}function M(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==kn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),y.register(P,E,E)}function w(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function L(P){U(P.target)}function D(P){C(P.target)}function U(P){P.removeEventListener("dispose",L),w(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",D),w(P),$(P)}function O(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):U(E))}p.clear(),u.clear()}function z(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,ct=d.get(q);if(ct){let st=ct[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(P),Object.keys(ct).length===0&&d.delete(q)}n.remove(P)}function k(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let q=P.source,ct=d.get(q);delete ct[E.__cacheKey],o.memory.textures--}function $(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&U(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let pt=0;pt<E.__webglFramebuffer[st].length;pt++)i.deleteFramebuffer(E.__webglFramebuffer[st][pt]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ct=P.textures;for(let st=0,pt=ct.length;st<pt;st++){let St=n.get(ct[st]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[st])}n.remove(P)}let G=0;function j(){G=0}function it(){return G}function wt(P){G=P}function Nt(){let P=G;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function J(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ft(P,E){let q=n.get(P);if(P.isVideoTexture&&Ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ct=P.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Pt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){lt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Gt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){lt(q,P,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function Tt(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Et(q,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let Xt={[ir]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Ue={[vn]:i.NEAREST,[mf]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},qt={[yf]:i.NEVER,[ph]:i.ALWAYS,[Mf]:i.LESS,[fh]:i.LEQUAL,[vf]:i.EQUAL,[dh]:i.GEQUAL,[Sf]:i.GREATER,[bf]:i.NOTEQUAL};function rt(P,E){if(E.type===li&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===kn||E.magFilter===hl||E.magFilter===Po||E.magFilter===qi||E.minFilter===kn||E.minFilter===hl||E.minFilter===Po||E.minFilter===qi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Xt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ue[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ue[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==Po&&E.minFilter!==qi||E.type===li&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function dt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),R(E));let ct=E.source,st=d.get(ct);st===void 0&&(st={},d.set(ct,st));let pt=J(E);if(pt!==P.__cacheKey){st[pt]===void 0&&(st[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[pt].usedTimes++;let St=st[P.__cacheKey];St!==void 0&&(st[P.__cacheKey].usedTimes--,St.usedTimes===0&&k(E)),P.__cacheKey=pt,P.__webglTexture=st[pt].texture}return q}function V(P,E,q){return Math.floor(Math.floor(P/q)/E)}function Q(P,E,q,ct){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ct,E.data);else{pt.sort((N,nt)=>N.start-nt.start);let St=0;for(let N=1;N<pt.length;N++){let nt=pt[St],K=pt[N],xt=nt.start+nt.count,ut=V(K.start,E.width,4),mt=V(nt.start,E.width,4);K.start<=xt+1&&ut===mt&&V(K.start+K.count-1,E.width,4)===ut?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++St,pt[St]=K)}pt.length=St+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,nt=pt.length;N<nt;N++){let K=pt[N],xt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),mt=xt%E.width,Vt=Math.floor(xt/E.width),ce=ut,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,mt,Vt,ce,ht,q,ct,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function lt(P,E,q){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let st=dt(P,E),pt=E.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+q);let St=n.get(pt);if(pt.version!==St.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ht=be.getPrimaries(be.workingColorSpace),Yt=E.colorSpace===Zi?null:be.getPrimaries(E.colorSpace),ae=E.colorSpace===Zi||ht===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=b(E.image,!1,s.maxTextureSize);et=Zt(E,et);let _t=r.convert(E.format,E.colorSpace),N=r.convert(E.type),nt=x(E.internalFormat,_t,N,E.normalized,E.colorSpace,E.isVideoTexture);rt(ct,E);let K,xt=E.mipmaps,ut=E.isVideoTexture!==!0,mt=St.__version===void 0||st===!0,Vt=pt.dataReady,ce=M(E,et);if(E.isDepthTexture)nt=g(E.format===Yi,E.type),mt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,_t,N,null));else if(E.isDataTexture)if(xt.length>0){ut&&mt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,xt[0].width,xt[0].height);for(let ht=0,Yt=xt.length;ht<Yt;ht++)K=xt[ht],ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,_t,N,K.data):e.texImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,_t,N,K.data);E.generateMipmaps=!1}else ut?(mt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,et.width,et.height),Vt&&Q(E,et,_t,N)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,_t,N,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,xt[0].width,xt[0].height,et.depth);for(let ht=0,Yt=xt.length;ht<Yt;ht++)if(K=xt[ht],E.format!==xi)if(_t!==null)if(ut){if(Vt)if(E.layerUpdates.size>0){let ae=Th(K.width,K.height,E.format,E.type);for(let At of E.layerUpdates){let Le=K.data.subarray(At*ae/K.data.BYTES_PER_ELEMENT,(At+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,At,K.width,K.height,1,_t,Le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,et.depth,_t,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,nt,K.width,K.height,et.depth,0,K.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,et.depth,_t,N,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,nt,K.width,K.height,et.depth,0,_t,N,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&mt&&e.texStorage2D(i.TEXTURE_2D,ce,nt,xt[0].width,xt[0].height);for(let ht=0,Yt=xt.length;ht<Yt;ht++)K=xt[ht],E.format!==xi?_t!==null?ut?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,K.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K.width,K.height,_t,N,K.data):e.texImage2D(i.TEXTURE_2D,ht,nt,K.width,K.height,0,_t,N,K.data)}else if(E.isDataArrayTexture)if(ut){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,et.width,et.height,et.depth),Vt)if(E.layerUpdates.size>0){let ht=Th(et.width,et.height,E.format,E.type);for(let Yt of E.layerUpdates){let ae=et.data.subarray(Yt*ht/et.data.BYTES_PER_ELEMENT,(Yt+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,et.width,et.height,1,_t,N,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,N,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,_t,N,et.data);else if(E.isData3DTexture)ut?(mt&&e.texStorage3D(i.TEXTURE_3D,ce,nt,et.width,et.height,et.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,N,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,_t,N,et.data);else if(E.isFramebufferTexture){if(mt)if(ut)e.texStorage2D(i.TEXTURE_2D,ce,nt,et.width,et.height);else{let ht=et.width,Yt=et.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,nt,ht,Yt,0,_t,N,null),ht>>=1,Yt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),et.parentNode!==ht){ht.appendChild(et),u.add(E),ht.onpaint=Yt=>{let ae=Yt.changedElements;for(let At of u)ae.includes(At.image)&&(At.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let ae=i.RGBA,At=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,At,Le,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ut&&mt){let ht=te(xt[0]);e.texStorage2D(i.TEXTURE_2D,ce,nt,ht.width,ht.height)}for(let ht=0,Yt=xt.length;ht<Yt;ht++)K=xt[ht],ut?Vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,_t,N,K):e.texImage2D(i.TEXTURE_2D,ht,nt,_t,N,K);E.generateMipmaps=!1}else if(ut){if(mt){let ht=te(et);e.texStorage2D(i.TEXTURE_2D,ce,nt,ht.width,ht.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,N,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,_t,N,et);S(E)&&E.mipmapsAutoUpdate===!0&&v(ct),St.__version=pt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Et(P,E,q){if(E.image.length!==6)return;let ct=dt(P,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let pt=n.get(st);if(st.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let St=be.getPrimaries(be.workingColorSpace),tt=E.colorSpace===Zi?null:be.getPrimaries(E.colorSpace),et=E.colorSpace===Zi||St===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let At=0;At<6;At++)!_t&&!N?nt[At]=b(E.image[At],!0,s.maxCubemapSize):nt[At]=N?E.image[At].image:E.image[At],nt[At]=Zt(E,nt[At]);let K=nt[0],xt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type),mt=x(E.internalFormat,xt,ut,E.normalized,E.colorSpace),Vt=E.isVideoTexture!==!0,ce=pt.__version===void 0||ct===!0,ht=st.dataReady,Yt=M(E,K);rt(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(mt=g(E.format===Yi,E.type),ce)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,K.width,K.height,0,xt,ut,null)}else if(_t){Vt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,K.width,K.height);for(let At=0;At<6;At++){ae=nt[At].mipmaps;for(let Le=0;Le<ae.length;Le++){let _n=ae[Le];E.format!==xi?xt!==null?Vt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,_n.width,_n.height,xt,_n.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,mt,_n.width,_n.height,0,_n.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,_n.width,_n.height,xt,ut,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,mt,_n.width,_n.height,0,xt,ut,_n.data)}}}else{if(ae=E.mipmaps,Vt&&ce){ae.length>0&&Yt++;let At=te(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,At.width,At.height)}for(let At=0;At<6;At++)if(N){Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,nt[At].width,nt[At].height,xt,ut,nt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,nt[At].width,nt[At].height,0,xt,ut,nt[At].data);for(let Le=0;Le<ae.length;Le++){let $i=ae[Le].image[At].image;Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,$i.width,$i.height,xt,ut,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,mt,$i.width,$i.height,0,xt,ut,$i.data)}}else{Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt,ut,nt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,mt,xt,ut,nt[At]);for(let Le=0;Le<ae.length;Le++){let _n=ae[Le];Vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,xt,ut,_n.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,mt,xt,ut,_n.image[At])}}}S(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),pt.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function gt(P,E,q,ct,st,pt){let St=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=x(q.internalFormat,St,tt,q.normalized,q.colorSpace),_t=n.get(E),N=n.get(q);if(N.__renderTarget=E,!_t.__hasExternalTextures){let nt=Math.max(1,E.width>>pt),K=Math.max(1,E.height>>pt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,et,nt,K,E.depth,0,St,tt,null):e.texImage2D(st,pt,et,nt,K,0,St,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,st,N.__webglTexture,0,Be(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,st,N.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ct=E.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,pt=g(E.stencilBuffer,st),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(E),pt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(E),pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,pt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let ct=E.textures;for(let st=0;st<ct.length;st++){let pt=ct[st],St=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),et=x(pt.internalFormat,St,tt,pt.normalized,pt.colorSpace);vt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(E),et,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(P,E,q){let ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let pt=ct?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||pt.width!==E.width||pt.height!==E.height)&&(pt.width=E.width,pt.height=E.height,E.depthTexture.needsUpdate=!0),ct?Tt(E.depthTexture,0):ft(E.depthTexture,0);let St=st.__webglTexture,tt=Be(E),et=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,_t=E.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vi)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,St,0);else if(E.depthTexture.format===Yi)vt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ct}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)kt(E.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],P,0):kt(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),ie(E.__webglDepthbuffer[ct],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ie(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(P,E,q){let ct=n.get(P);E!==void 0&&gt(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_e(P)}function we(P){let E=P.texture,q=n.get(P),ct=n.get(E);P.addEventListener("dispose",D),R(P);let st=P.textures,pt=P.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,o.memory.textures++),pt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(St)for(let tt=0,et=st.length;tt<et;tt++){let _t=n.get(st[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),N=r.convert(et.type),nt=x(et.internalFormat,_t,N,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),K=Be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),rt(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)gt(q.__webglFramebuffer[tt][et],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else gt(q.__webglFramebuffer[tt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let tt=0,et=st.length;tt<et;tt++){let _t=st[tt],N=n.get(_t),nt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,N.__webglTexture),rt(nt,_t),gt(q.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+tt,nt,0),S(_t)&&v(nt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),rt(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)gt(q.__webglFramebuffer[et],P,E,i.COLOR_ATTACHMENT0,tt,et);else gt(q.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,tt,0);S(E)?v(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&_e(P)}function B(P){let E=P.textures;for(let q=0,ct=E.length;q<ct;q++){let st=E[q];if(S(st)&&st.mipmapsAutoUpdate===!0){let pt=A(P),St=n.get(st).__webglTexture;e.bindTexture(pt,St),v(pt),e.unbindTexture()}}}let sn=[];function pe(P){if(P.samples>0){if(vt(P)===!1){let E=P.textures,q=P.width,ct=P.height,st=i.COLOR_BUFFER_BIT,pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),tt=E.length>1;if(tt)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let N=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,st,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&sn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let N=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Be(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ke(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Zt(P,E){let q=P.colorSpace,ct=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Kr&&q!==Zi&&(be.getTransfer(q)===Pe?(ct!==xi||st!==Yn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),E}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=j,this.getTextureUnits=it,this.setTextureUnits=wt,this.setTexture2D=ft,this.setTexture2DArray=Pt,this.setTexture3D=Gt,this.setTextureCube=Tt,this.rebindTextures=Me,this.setupRenderTarget=we,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=vt,this.dispose=O}function Kx(i,t){function e(n,s=Zi){let r,o=be.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===xi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Io||n===Lo||n===Do||n===No)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===Ml||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===El||n===Tl||n===wl||n===Uo||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Fo||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:$x,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Nh,_={},b=e.getContextAttributes(),S=null,v=null,A=[],x=[],g=new at,M=null,R=null,w=new Nn;w.viewport=new He;let L=new Nn;L.viewport=new He;let D=[w,L],U=new ol,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=A[J];return ft===void 0&&(ft=new cr,A[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=A[J];return ft===void 0&&(ft=new cr,A[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=A[J];return ft===void 0&&(ft=new cr,A[J]=ft),ft.getHandSpace()};function z(J){let ft=x.indexOf(J.inputSource);if(ft===-1)return;let Pt=A[ft];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,c||o),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let J=0;J<A.length;J++){let ft=x[J];ft!==null&&(x[J]=null,A[J].disconnect(ft))}C=null,O=null,m.reset();for(let J in _)delete _[J];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Gt=null,Tt=null;b.depth&&(Tt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=b.stencil?Yi:Vi,Gt=b.stencil?Is:_i);let Xt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:xi,type:Yn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let ft=0;ft<J.removed.length;ft++){let Pt=J.removed[ft],Gt=x.indexOf(Pt);Gt>=0&&(x[Gt]=null,A[Gt].disconnect(Pt))}for(let ft=0;ft<J.added.length;ft++){let Pt=J.added[ft],Gt=x.indexOf(Pt);if(Gt===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=x.length){x.push(Pt),Gt=Xt;break}else if(x[Xt]===null){x[Xt]=Pt,Gt=Xt;break}if(Gt===-1)break}let Tt=A[Gt];Tt&&Tt.connect(Pt)}}function G(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,Pt=J.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),U.near=L.near=w.near=ft,U.far=L.far=w.far=Pt,(C!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,O=U.far),U.layers.mask=J.layers.mask|6,w.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Gt=J.parent,Tt=U.cameras;G(U,Gt);for(let Xt=0;Xt<Tt.length;Xt++)G(Tt[Xt],Gt);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),j(J,U,Gt)};function j(J,ft,Pt){Pt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=or*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return _[J]};let it=null;function wt(J,ft){if(h=ft.getViewerPose(c||o),p=ft,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Gt=!1;Pt.length!==U.cameras.length&&(U.cameras.length=0,Gt=!0);for(let qt=0;qt<Pt.length;qt++){let rt=Pt[qt],dt=null;if(d!==null)dt=d.getViewport(rt);else{let Q=u.getViewSubImage(f,rt);dt=Q.viewport,qt===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let V=D[qt];V===void 0&&(V=new Nn,V.layers.enable(qt),V.viewport=new He,D[qt]=V),V.matrix.fromArray(rt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(rt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(dt.x,dt.y,dt.width,dt.height),qt===0&&(U.matrix.copy(V.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Gt===!0&&U.cameras.push(V)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let qt=u.getDepthInformation(Pt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Pt.length;qt++){let rt=Pt[qt].camera;if(rt){let dt=_[rt];dt||(dt=new ho,_[rt]=dt);let V=u.getCameraImage(rt);dt.sourceTexture=V}}}}for(let Pt=0;Pt<A.length;Pt++){let Gt=x[Pt],Tt=A[Pt];Gt!==null&&Tt!==void 0&&Tt.update(Gt,ft,c||o)}it&&it(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Nt=new id;Nt.setAnimationLoop(wt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},Qx=new re,dd=new ee;dd.set(-1,0,0,0,1,0,0,0,1);function t1(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Sh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,b,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&d(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),y(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,b,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Sn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Sn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let b=t.get(_),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dd),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,b,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*b,m.scale.value=S*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,b){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Sn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function y(m,_){let b=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e1(i,t,e,n){let s={},r={};function o(b,S){let v=S.program;n.uniformBlockBinding(b,v,s[b.id])}function a(b,S){let v=s[b.id];v===void 0&&(p(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(b,A);let x=t.render.frame;r[b.id]!==x&&(c(b),r[b.id]=x)}function l(b){let S=i.createBuffer(),v=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,g=v.length;x<g;x++){let M=v[x];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)h(M[R],x,R,A);else h(M,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,v,A){if(f(b,S,v,A)===!0){let x=b.__offset,g=b.value;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let w=g[R],L=y(w,!0);u(w,b.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,b.__data)}}function u(b,S,v){typeof b=="number"||typeof b=="boolean"?S[v]=b:b.isMatrix3?(S[v]=b.elements[0],S[v+1]=b.elements[1],S[v+2]=b.elements[2],S[v+3]=0,S[v+4]=b.elements[3],S[v+5]=b.elements[4],S[v+6]=b.elements[5],S[v+7]=0,S[v+8]=b.elements[6],S[v+9]=b.elements[7],S[v+10]=b.elements[8],S[v+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-v),v):b.toArray(S,v)}function f(b,S,v,A){let x=b.value,g=S+"_"+v;if(Array.isArray(x)){A[g]===void 0&&(A[g]=[]);let M=A[g],R=!1;for(let w=0;w<x.length;w++)d(x[w],M,w)===!0&&(R=!0);return R}return d(x,A,g)}function d(b,S,v){if(S[v]===void 0)return typeof b=="number"||typeof b=="boolean"?S[v]=b:ArrayBuffer.isView(b)?S[v]=b.slice():S[v]=b.clone(),!0;{let A=S[v];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function p(b){let S=b.uniforms,v=0,A=16;for(let g=0,M=S.length;g<M;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,L=R.length;w<L;w++){let D=R[w],U=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(S[g])||Array.isArray(D.value),O=v;for(let k=0,$=U.length;k<$;k++){let G=U[k],j=y(G,C),it=v%A,wt=it%j.boundary,Nt=it+wt;v+=wt,Nt!==0&&A-Nt<j.storage&&(v+=A-Nt),k===0&&(O=v),v+=j.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((v-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let x=v%A;return x>0&&(v+=A-x),b.__size=v,b.__cache={},this}function y(b,S){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let S=b.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:_}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function i1(){return Ri===null&&(Ri=new ro(n1,16,16,ds,ii),Ri.name="DFG_LUT",Ri.minFilter=kn,Ri.magFilter=kn,Ri.wrapS=bi,Ri.wrapT=bi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Ql=class{constructor(t={}){let{canvas:e=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([_l,gl,ml]),_=new Set([Yn,_i,Tr,Is,fl,dl]),b=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,x=null,g=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,D=null,U=null,C=null,O=null;this._outputColorSpace=Hn;let z=0,k=0,$=null,G=-1,j=null,it=new He,wt=new He,Nt=null,J=new yt(0),ft=0,Pt=e.width,Gt=e.height,Tt=1,Xt=null,Ue=null,qt=new He(0,0,Pt,Gt),rt=new He(0,0,Pt,Gt),dt=!1,V=new ss,Q=new Oa,lt=!1,Et=!1,gt=new re,ie=new I,kt=new He,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function we(){return $===null?Tt:1}let B=n;function sn(T,F){return e.getContext(T,F)}let pe,Be,vt,Ke,Zt,te,P,E,q,ct,st,pt,St,tt,et,_t,N,nt,K,xt,ut,mt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let F="webgl2";if(B=sn(F,T),B===null)throw sn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),$t("WebGLRenderer: "+T.message),T}function ce(){pe=new p_(B),pe.init(),ut=new Kx(B,pe),Be=new i_(B,pe,t,ut),vt=new Zx(B,pe),Be.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),U=B.createFramebuffer(),C=B.createFramebuffer(),O=B.createFramebuffer(),Ke=new __(B),Zt=new Nx,te=new Jx(B,pe,vt,Zt,Be,ut,Ke),P=new d_(w),E=new y0(B),mt=new e_(B,E),q=new m_(B,E,Ke,mt),ct=new y_(B,q,E,mt,Ke),nt=new x_(B,Be,te),et=new s_(Zt),st=new Dx(w,P,pe,Be,mt,et),pt=new t1(w,Zt),St=new Fx,tt=new Gx(pe),N=new t_(w,P,vt,ct,p,l),_t=new Yx(w,ct,Be),Vt=new e1(B,Ke,Be,vt),K=new n_(B,pe,Ke),xt=new g_(B,pe,Ke),Ke.programs=st.programs,w.capabilities=Be,w.extensions=pe,w.properties=Zt,w.renderLists=St,w.shadowMap=_t,w.state=vt,w.info=Ke}y!==Yn&&(R=new v_(y,e.width,e.height,a,s,r));let ht=new Uh(w,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(T){T!==void 0&&(Tt=T,this.setSize(Pt,Gt,!1))},this.getSize=function(T){return T.set(Pt,Gt)},this.setSize=function(T,F,Z=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=T,Gt=F,e.width=Math.floor(T*Tt),e.height=Math.floor(F*Tt),Z===!0&&(e.style.width=T+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Pt*Tt,Gt*Tt).floor()},this.setDrawingBufferSize=function(T,F,Z){Pt=T,Gt=F,Tt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(y===Yn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(qt)},this.setViewport=function(T,F,Z,W){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,F,Z,W),vt.viewport(it.copy(qt).multiplyScalar(we()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,F,Z,W){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,F,Z,W),vt.scissor(wt.copy(rt).multiplyScalar(we()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){vt.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){Ue=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Z=!0){let W=0;if(T){let Y=!1;if($!==null){let bt=$.texture.format;Y=m.has(bt)}if(Y){let bt=$.texture.type,Ft=_.has(bt),Mt=N.getClearColor(),It=N.getClearAlpha(),Ht=Mt.r,se=Mt.g,ve=Mt.b;Ft?(b[0]=Ht,b[1]=se,b[2]=ve,b[3]=It,B.clearBufferuiv(B.COLOR,0,b)):(S[0]=Ht,S[1]=se,S[2]=ve,S[3]=It,B.clearBufferiv(B.COLOR,0,S))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),N.dispose(),St.dispose(),tt.dispose(),te.dispose(),Zt.dispose(),P.dispose(),ct.dispose(),q.dispose(),mt.dispose(),Vt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Yh),ht.removeEventListener("sessionend",Zh),gs.stop()};function Yt(T){T.preventDefault(),Qr("WebGLRenderer: Context Lost."),L=!0}function ae(){Qr("WebGLRenderer: Context Restored."),L=!1;let T=Ke.autoReset,F=_t.enabled,Z=_t.autoUpdate,W=_t.needsUpdate,Y=_t.type;ce(),Ke.autoReset=T,_t.enabled=F,_t.autoUpdate=Z,_t.needsUpdate=W,_t.type=Y}function At(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Le(T){let F=T.target;F.removeEventListener("dispose",Le),_n(F)}function _n(T){$i(T),Zt.remove(T)}function $i(T){let F=Zt.get(T).programs;F!==void 0&&(F.forEach(function(Z){st.releaseProgram(Z)}),T.isShaderMaterial&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Z,W,Y,bt){F===null&&(F=_e);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=Wd(T,F,Z,W,Y);vt.setMaterial(W,Ft);let It=Z.index,Ht=1;if(W.wireframe===!0){if(It=q.getWireframeAttribute(Z),It===void 0)return;Ht=2}let se=Z.drawRange,ve=Z.attributes.position,Ot=se.start*Ht,Se=(se.start+se.count)*Ht;bt!==null&&(Ot=Math.max(Ot,bt.start*Ht),Se=Math.min(Se,(bt.start+bt.count)*Ht)),It!==null?(Ot=Math.max(Ot,0),Se=Math.min(Se,It.count)):ve!=null&&(Ot=Math.max(Ot,0),Se=Math.min(Se,ve.count));let rn=Se-Ot;if(rn<0||rn===1/0)return;mt.setup(Y,W,Mt,Z,It);let ke,ze=K;if(It!==null&&(ke=E.get(It),ze=xt,ze.setIndex(ke)),Y.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*we()),ze.setMode(B.LINES)):ze.setMode(B.TRIANGLES);else if(Y.isLine){let Pn=W.linewidth;Pn===void 0&&(Pn=1),vt.setLineWidth(Pn*we()),Y.isLineSegments?ze.setMode(B.LINES):Y.isLineLoop?ze.setMode(B.LINE_LOOP):ze.setMode(B.LINE_STRIP)}else Y.isPoints?ze.setMode(B.POINTS):Y.isSprite&&ze.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Pn=Y._multiDrawStarts,Bt=Y._multiDrawCounts,Bn=Y._multiDrawCount,Re=It?E.get(It).bytesPerElement:1,_s=Zt.get(W).currentProgram.getUniforms();for(let In=0;In<Bn;In++)_s.setValue(B,"_gl_DrawID",In),ze.render(Pn[In]/Re,Bt[In])}else if(Y.isInstancedMesh)ze.renderInstances(Ot,rn,Y.count);else if(Z.isInstancedBufferGeometry){let Pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Bt=Math.min(Z.instanceCount,Pn);ze.renderInstances(Ot,rn,Bt)}else ze.render(Ot,rn)};function qh(T,F,Z,W){D!==null&&T.isNodeMaterial&&D.setObject(W,T),lt===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,Dr(T,F,W),T.side=fs,T.needsUpdate=!0,Dr(T,F,W),T.side=wn):Dr(T,F,W)}this.compile=function(T,F,Z=null){Z===null&&(Z=T),D!==null&&D.renderStart(T,F,Z),x=tt.get(Z),x.init(F),M.push(x),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Et=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Et),lt===!0&&et.setGlobalState(this.clippingPlanes,F),D!==null&&_t.render(x.state.shadowsArray,Z,F);let W=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let Mt=bt[Ft];qh(Mt,Z,F,Y),W.add(Mt)}else qh(bt,Z,F,Y),W.add(bt)}),x=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(T,F,Z=null){let W=this.compile(T,F,Z);return new Promise(Y=>{function bt(){if(W.forEach(function(Ft){let It=Zt.get(Ft).currentProgram;(It===void 0||It.isReady())&&W.delete(Ft)}),W.size===0){Y(T);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ac=null;function Gd(T){ac&&ac(T)}function Yh(){gs.stop()}function Zh(){gs.start()}let gs=new id;gs.setAnimationLoop(Gd),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(T){ac=T,ht.setAnimationLoop(T),T===null?gs.stop():gs.start()},ht.addEventListener("sessionstart",Yh),ht.addEventListener("sessionend",Zh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,F);let Z=ht.enabled===!0&&ht.isPresenting===!0,W=R!==null&&($===null||Z)&&R.begin(w,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,F,$),x=tt.get(T,M.length),x.init(F),x.state.textureUnits=te.getTextureUnits(),M.push(x),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Q.setFromArrayCamera(F):V.setFromProjectionMatrix(gt,oi,F.reversedDepth),Et=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Et),A=St.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ft=w.xr.getDepthSensingMesh();Ft!==null&&lc(Ft,F,-1/0,w.sortObjects)}lc(T,F,0,w.sortObjects),A.finish(),D!==null&&D.updateLights(x.state.lightsArray),w.sortObjects===!0&&A.sort(Xt,Ue),Me=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Me&&N.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&et.beginShadows();let Y=x.state.shadowsArray;if(_t.render(Y,T,F),lt===!0&&et.endShadows(),(W&&R.hasRenderPass())===!1){let Ft=A.opaque,Mt=A.transmissive;if(x.setupLights(),F.isArrayCamera){let It=F.cameras;if(Mt.length>0)for(let Ht=0,se=It.length;Ht<se;Ht++){let ve=It[Ht];Kh(Ft,Mt,T,ve)}Me&&N.render(T);for(let Ht=0,se=It.length;Ht<se;Ht++){let ve=It[Ht];Jh(A,T,ve,ve.viewport)}}else Mt.length>0&&Kh(Ft,Mt,T,F),Me&&N.render(T),Jh(A,T,F)}$!==null&&k===0&&(te.updateMultisampleRenderTarget($),te.updateRenderTargetMipmap($)),W&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,F),mt.resetDefaultState(),G=-1,j=null,M.pop(),M.length>0?(x=M[M.length-1],te.setTextureUnits(x.state.textureUnits),lt===!0&&et.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,D!==null&&D.renderEnd()};function lc(T,F,Z,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){let Ft=F.isArrayCamera?Q:V;if(!T.frustumCulled||T.intersectsFrustum(Ft)){W&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Mt=ct.update(T),It=T.material;It.visible&&A.push(T,Mt,It,Z,kt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=F.isArrayCamera?Q:V;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let Mt=ct.update(T),It=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(It)){let Ht=Mt.groups;for(let se=0,ve=Ht.length;se<ve;se++){let Ot=Ht[se],Se=It[Ot.materialIndex];Se&&Se.visible&&A.push(T,Mt,Se,Z,kt.z,Ot,F)}}else It.visible&&A.push(T,Mt,It,Z,kt.z,null,F)}}}let bt=T.children;for(let Ft=0,Mt=bt.length;Ft<Mt;Ft++)lc(bt[Ft],F,Z,W)}function Jh(T,F,Z,W){let{opaque:Y,transmissive:bt,transparent:Ft}=T;x.setupLightsView(Z),lt===!0&&et.setGlobalState(w.clippingPlanes,Z),W&&vt.viewport(it.copy(W)),Y.length>0&&Xo(Y,F,Z),bt.length>0&&Xo(bt,F,Z),Ft.length>0&&Xo(Ft,F,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Kh(T,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[W.id]===void 0){let Ot=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[W.id]=new Vn(1,1,{generateMipmaps:!0,type:Ot?ii:Yn,minFilter:qi,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let bt=x.state.transmissionRenderTarget[W.id],Ft=W.viewport||it;bt.setSize(Ft.z*w.transmissionResolutionScale,Ft.w*w.transmissionResolutionScale);let Mt=w.getRenderTarget(),It=w.getActiveCubeFace(),Ht=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(J),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Me&&N.render(Z);let se=w.toneMapping;w.toneMapping=Ai;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),lt===!0&&et.setGlobalState(w.clippingPlanes,W),Xo(T,Z,W),te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Se=0,rn=F.length;Se<rn;Se++){let ke=F[Se],{object:ze,geometry:Pn,material:Bt,group:Bn}=ke;if(Bt.side===wn&&ze.layers.test(W.layers)){let Re=Bt.side;Bt.side=Sn,Bt.needsUpdate=!0,$h(ze,Z,W,Pn,Bt,Bn),Bt.side=Re,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt))}w.setRenderTarget(Mt,It,Ht),w.setClearColor(J,ft),ve!==void 0&&(W.viewport=ve),w.toneMapping=se}function Xo(T,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,bt=T.length;Y<bt;Y++){let Ft=T[Y],{object:Mt,geometry:It,group:Ht}=Ft,se=Ft.material;se.allowOverride===!0&&W!==null&&(se=W),Mt.layers.test(Z.layers)&&$h(Mt,F,Z,It,se,Ht)}}function $h(T,F,Z,W,Y,bt){D!==null&&Y.isNodeMaterial&&D.setObject(T,Y),T.onBeforeRender(w,F,Z,W,Y,bt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(w,F,Z,W,T,bt),Y.transparent===!0&&Y.side===wn&&Y.forceSinglePass===!1?(Y.side=Sn,Y.needsUpdate=!0,w.renderBufferDirect(Z,F,W,Y,T,bt),Y.side=fs,Y.needsUpdate=!0,w.renderBufferDirect(Z,F,W,Y,T,bt),Y.side=wn):w.renderBufferDirect(Z,F,W,Y,T,bt),T.onAfterRender(w,F,Z,W,Y,bt)}function jh(T){let F=0;for(let Z of T)Z.texture!==null&&F++;return F}function Dr(T,F,Z){F.isScene!==!0&&(F=_e);let W=Zt.get(T),Y=x.state.lights,bt=x.state.shadowsArray,Ft=Y.state.version,Mt=st.getParameters(T,Y.state,bt,F,Z,x.state.lightProbeGridArray),It=st.getProgramCacheKey(Mt),Ht=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=P.get(T.envMap||W.environment,se),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Le),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let ve=Ht.get(It);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Ft)return tu(T,Mt),ve}else Mt.uniforms=st.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Z,Mt),T.onBeforeCompile(Mt,w),ve=st.acquireProgram(Mt,It),Ht.set(It,ve),W.uniforms=Mt.uniforms;let Ot=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=et.uniform),tu(T,Mt),W.needsLights=qd(T),W.lightsStateVersion=Ft,W.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.lightProbe.value=Y.state.probe,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=jh(x.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function Vd(T,F,Z,W,Y){let bt=Zt.get(T),Ft=bt.currentProgram.id+","+W+","+Y,Mt=bt.programVariants.get(Ft);return Mt===void 0?(Mt=Dr(T,F,Z),bt.programVariants.set(Ft,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=Y),Mt}function Qh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function tu(T,F){let Z=Zt.get(T);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Wd(T,F,Z,W,Y){F.isScene!==!0&&(F=_e),te.resetTextureUnits();let bt=F.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Mt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:be.workingColorSpace,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=P.get(W.envMap||Ft,It),se=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ve=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!Z.morphAttributes.position,Se=!!Z.morphAttributes.normal,rn=!!Z.morphAttributes.color,ke=Ai;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ke=w.toneMapping);let ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pn=ze!==void 0?ze.length:0,Bt=Zt.get(W),Bn=x.state.lights;if(lt===!0&&(Et===!0||T!==j)){let Ye=T===j&&W.id===G;et.setState(W,T,Ye)}let Re=!1,_s=!1;W.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Bn.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==Ht||W.fog===!0&&Bt.fog!==bt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==se||Bt.vertexTangents!==ve||Bt.morphTargets!==Ot||Bt.morphNormals!==Se||Bt.morphColors!==rn||Bt.morphTargetsCount!==Pn||Bt.numLightProbeGrids!==jh(x.state.lightProbeGridArray)?Re=!0:(Bt.outputColorSpace!==Mt||Bt.toneMapping!==ke)&&(_s=!0):(Re=!0,Bt.__version=W.version);let In=Bt.currentProgram;(Re===!0||_s===!0)&&(In=_s===!0?Vd(W,F,Y,Mt,ke):Dr(W,F,Y),D&&W.isNodeMaterial&&D.onUpdateProgram(W,In,Bt));let qo=!1,ji=!1,xs=!1,Te=In.getUniforms(),Tn=Bt.uniforms;if(vt.useProgram(In.program)&&(qo=!0,ji=!0,xs=!0),W.id!==G&&(G=W.id,ji=!0),qo||j!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",T.projectionMatrix),Te.setValue(B,"viewMatrix",T.matrixWorldInverse);let xn=Te.map.cameraPosition;xn!==void 0&&xn.setValue(B,ie.setFromMatrixPosition(T.matrixWorld)),Be.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Te.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,ji=!0,xs=!0)}if(Bt.needsLights&&(Bn.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",Bn.state.sunShadowMap,te),Bn.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",Bn.state.directionalShadowMap,te),Bn.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",Bn.state.spotShadowMap,te),Bn.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",Bn.state.pointShadowMap,te)),Y.isSkinnedMesh){Te.setOptional(B,Y,"bindMatrix"),Te.setOptional(B,Y,"bindMatrixInverse");let Ye=Y.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Te.setValue(B,"boneTexture",Ye.boneTexture,te))}Y.isBatchedMesh&&(Te.setOptional(B,Y,"batchingTexture"),Te.setValue(B,"batchingTexture",Y._matricesTexture,te),Te.setOptional(B,Y,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",Y._indirectTexture,te),Te.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",Y._colorsTexture,te));let hi=Z.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&nt.update(Y,Z,In),(ji||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,Te.setValue(B,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=i1()),ji){if(Te.setValue(B,"toneMappingExposure",w.toneMappingExposure),Bt.needsLights&&Xd(Tn,xs),bt&&W.fog===!0&&pt.refreshFogUniforms(Tn,bt),pt.refreshMaterialUniforms(Tn,W,Tt,Gt,x.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ye=v,xn=0;for(let Ui of x.state.lightProbeGridArray)Ui.texture!==null&&(Ye.textures[xn]=Ui.texture,Ye.min[xn]=Ui.boundingBox.min,Ye.max[xn]=Ui.boundingBox.max,Ye.resolution[xn]=Ui.resolution,xn++);for(let Ui in Ye)Ye[Ui].length=xn;Tn.probesSH.value=Ye.textures,Tn.probesMin.value=Ye.min,Tn.probesMax.value=Ye.max,Tn.probesResolution.value=Ye.resolution}wr.upload(B,Qh(Bt),Tn,te)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wr.upload(B,Qh(Bt),Tn,te),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Te.setValue(B,"center",Y.center),Te.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Te.setValue(B,"normalMatrix",Y.normalMatrix),Te.setValue(B,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ye=W.uniformsGroups;for(let xn=0,Ui=Ye.length;xn<Ui;xn++){let nu=Ye[xn];Vt.update(nu,In),Vt.bind(nu,In)}}return In}function Xd(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function qd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,F,Z){let W=Zt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Zt.get(T.texture).__webglTexture=F,Zt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Z=Zt.get(T);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Z=0){$=T,z=F,k=Z;let W=null,Y=!1,bt=!1;if(T){let Mt=Zt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(T.viewport),wt.copy(T.scissor),Nt=T.scissorTest,vt.viewport(it),vt.scissor(wt),vt.setScissorTest(Nt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(Mt.__hasExternalTextures)te.rebindTextures(T,Zt.get(T.texture).__webglTexture,Zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(Mt.__boundDepthTexture!==se){if(se!==null&&Zt.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Ht=Zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?W=Ht[F][Z]:W=Ht[F],Y=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?W=Zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[Z]:W=Ht,it.copy(T.viewport),wt.copy(T.scissor),Nt=T.scissorTest}else it.copy(qt).multiplyScalar(Tt).floor(),wt.copy(rt).multiplyScalar(Tt).floor(),Nt=dt;if(Z!==0&&(W=U),vt.bindFramebuffer(B.FRAMEBUFFER,W)&&vt.drawBuffers(T,W),vt.viewport(it),vt.scissor(wt),vt.setScissorTest(Nt),Y){let Mt=Zt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,Z)}else if(bt){let Mt=F;for(let It=0;It<T.textures.length;It++){let Ht=Zt.get(T.textures[It]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+It,Ht.__webglTexture,Z,Mt)}}else if(T!==null&&Z!==0){let Mt=Zt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,Z)}G=-1};function eu(T){let F=Zt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Be.textureFormatReadable(T.format),F.__typeReadable=Be.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Z,W,Y,bt,Ft,Mt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It){vt.bindFramebuffer(B.FRAMEBUFFER,It);try{let Ht=T.textures[Mt],se=Ht.format,ve=Ht.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ot=eu(Ht);if(Ot.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&Z>=0&&Z<=T.height-Y&&B.readPixels(F,Z,W,Y,ut.convert(se),ut.convert(ve),bt)}finally{let Ht=$!==null?Zt.get($).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,F,Z,W,Y,bt,Ft,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft],Array.isArray(It)&&(It=It[0])),It)if(F>=0&&F<=T.width-W&&Z>=0&&Z<=T.height-Y){vt.bindFramebuffer(B.FRAMEBUFFER,It);let Ht=T.textures[Mt],se=Ht.format,ve=Ht.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let Ot=eu(Ht);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(F,Z,W,Y,ut.convert(se),ut.convert(ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=$!==null?Zt.get($).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,rn);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wf(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Se),B.deleteSync(ke),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Z=0){let W=Math.pow(2,-Z),Y=Math.floor(T.image.width*W),bt=Math.floor(T.image.height*W),Ft=F!==null?F.x:0,Mt=F!==null?F.y:0;te.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ft,Mt,Y,bt),vt.unbindTexture()},this.copyTextureToTexture=function(T,F,Z=null,W=null,Y=0,bt=0){let Ft,Mt,It,Ht,se,ve,Ot,Se,rn,ke=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(Z!==null)Ft=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,It=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,se=Z.min.y,ve=Z.isBox3?Z.min.z:0;else{let Te=Math.pow(2,-Y);Ft=Math.floor(ke.width*Te),Mt=Math.floor(ke.height*Te),T.isDataArrayTexture?It=ke.depth:T.isData3DTexture?It=Math.floor(ke.depth*Te):It=1,Ht=0,se=0,ve=0}W!==null?(Ot=W.x,Se=W.y,rn=W.z):(Ot=0,Se=0,rn=0);let ze=ut.convert(F.format),Pn=ut.convert(F.type),Bt;F.isData3DTexture?(te.setTexture3D(F,0),Bt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(te.setTexture2DArray(F,0),Bt=B.TEXTURE_2D_ARRAY):(te.setTexture2D(F,0),Bt=B.TEXTURE_2D),vt.activeTexture(B.TEXTURE0),vt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Bn=vt.getParameter(B.UNPACK_ROW_LENGTH),Re=vt.getParameter(B.UNPACK_IMAGE_HEIGHT),_s=vt.getParameter(B.UNPACK_SKIP_PIXELS),In=vt.getParameter(B.UNPACK_SKIP_ROWS),qo=vt.getParameter(B.UNPACK_SKIP_IMAGES);vt.pixelStorei(B.UNPACK_ROW_LENGTH,ke.width),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ke.height),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),vt.pixelStorei(B.UNPACK_SKIP_ROWS,se),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,ve);let ji=T.isDataArrayTexture||T.isData3DTexture,xs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Te=Zt.get(T),Tn=Zt.get(F),hi=Zt.get(Te.__renderTarget),Ye=Zt.get(Tn.__renderTarget);vt.bindFramebuffer(B.READ_FRAMEBUFFER,hi.__webglFramebuffer),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let xn=0;xn<It;xn++)ji&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(T).__webglTexture,Y,ve+xn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(F).__webglTexture,bt,rn+xn)),B.blitFramebuffer(Ht,se,Ht+Ft,se+Mt,Ot,Se,Ot+Ft,Se+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Zt.has(T)){let Te=Zt.get(T),Tn=Zt.get(F);vt.bindFramebuffer(B.READ_FRAMEBUFFER,C),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let hi=0;hi<It;hi++)ji?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,Y,ve+hi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,Y),xs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tn.__webglTexture,bt,rn+hi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tn.__webglTexture,bt),Y!==0?B.blitFramebuffer(Ht,se,Ht+Ft,se+Mt,Ot,Se,Ot+Ft,Se+Mt,B.COLOR_BUFFER_BIT,B.NEAREST):xs?B.copyTexSubImage3D(Bt,bt,Ot,Se,rn+hi,Ht,se,Ft,Mt):B.copyTexSubImage2D(Bt,bt,Ot,Se,Ht,se,Ft,Mt);vt.bindFramebuffer(B.READ_FRAMEBUFFER,null),vt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Bt,bt,Ot,Se,rn,Ft,Mt,It,ze,Pn,ke.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,bt,Ot,Se,rn,Ft,Mt,It,ze,ke.data):B.texSubImage3D(Bt,bt,Ot,Se,rn,Ft,Mt,It,ze,Pn,ke):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,Ot,Se,Ft,Mt,ze,Pn,ke.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,Ot,Se,ke.width,ke.height,ze,ke.data):B.texSubImage2D(B.TEXTURE_2D,bt,Ot,Se,Ft,Mt,ze,Pn,ke);vt.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),vt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re),vt.pixelStorei(B.UNPACK_SKIP_PIXELS,_s),vt.pixelStorei(B.UNPACK_SKIP_ROWS,In),vt.pixelStorei(B.UNPACK_SKIP_IMAGES,qo),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Bt),vt.unbindTexture()},this.initRenderTarget=function(T){Zt.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){z=0,k=0,$=null,vt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var pd={type:"change"},Oh={type:"start"},gd={type:"end"},nc=new Wi,md=new Mn,s1=Math.cos(70*Fe.DEG2RAD),gn=new I,Zn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6,ic=class extends Ro{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new hn,this._lastTargetPosition=new I,this._quat=new hn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new I,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new I,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o1.bind(this),this._onPointerDown=r1.bind(this),this._onPointerUp=a1.bind(this),this._onContextMenu=p1.bind(this),this._onMouseWheel=h1.bind(this),this._onKeyDown=u1.bind(this),this._onTouchStart=f1.bind(this),this._onTouchMove=d1.bind(this),this._onMouseDown=l1.bind(this),this._onMouseMove=c1.bind(this),this._interceptControlDown=m1.bind(this),this._interceptControlUp=g1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pd),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zn:n>Math.PI&&(n-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=gn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<s1?this.object.lookAt(this.target):(md.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(md,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(pd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Zn/60*this.autoRotateSpeed*t:Zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let r=gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function r1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function o1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function a1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function l1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Oh)}function c1(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function h1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(Oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gd))}function u1(i){this.enabled!==!1&&this._handleKeyDown(i)}function f1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Oh)}function d1(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function p1(i){this.enabled!==!1&&i.preventDefault()}function m1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ko=class i extends Wt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new yt(e.color):new yt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Mn,u=new I,f=new I,d=new I,p=new re,y=new I(0,0,-1),m=new He,_=new I,b=new I,S=new He,v=new re,A=new Vn(r,o,{samples:c,type:ii}),x=new an({name:l.name!==void 0?l.name:"unspecified",uniforms:Kl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});x.uniforms.tDiffuse.value=A.texture,x.uniforms.color.value=s,x.uniforms.textureMatrix.value=v,this.material=x,this.onBeforeRender=function(g,M,R){let w=this.getReflectionCamera(R);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(R.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),_.subVectors(f,d),_.dot(u)>0===!0&&this.forceUpdate===!1)return;_.reflect(u).negate(),_.add(f),p.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(d),b.subVectors(f,y),b.reflect(u).negate(),b.add(f),w.position.copy(_),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(u),w.lookAt(b),w.far=R.far,w.updateMatrixWorld(),w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(w.projectionMatrix),v.multiply(w.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(w.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=w.projectionMatrix;w.isOrthographicCamera?(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-R.far,S.w=1):(S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14]),m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,w.isOrthographicCamera?(D.elements[10]=m.z-a,D.elements[14]=m.w-1):(D.elements[10]=m.z+1-a,D.elements[14]=m.w),n.visible=!1;let U=g.getRenderTarget(),C=g.xr.enabled,O=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(A),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(M,w),g.xr.enabled=C,g.shadowMap.autoUpdate=O,g.setRenderTarget(U);let z=R.viewport;z!==void 0&&g.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let M=this._reflectionCameras.get(g);return M===void 0&&(M=g.clone(),this._reflectionCameras.set(g,M)),M}}};ko.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_d(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=_d(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function _d(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ae(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ne=typeof navigator<"u"&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,Mi=typeof navigator<"u"&&(typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4||typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4)||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ii=7,Kt=(i=0,t=1)=>i+(Ii=Ii*16807%2147483647)/2147483647*(t-i);function en(i,t,e,n=!0){let s=document.createElement("canvas"),r=Mi?512:Ne?1024:0,o=r&&Math.max(i,t)>r?r/Math.max(i,t):1;s.width=Math.round(i*o),s.height=Math.round(t*o);let a=s.getContext("2d");o!==1&&a.scale(o,o),e(a,i,t);let l=new lo(s);return n&&(l.colorSpace=Hn),l.anisotropy=Mi?2:Ne?4:8,l}var Ds=en(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,.5)"),t.addColorStop(.65,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),vi=en(256,256,(i,t,e)=>{i.fillStyle="#808080",i.fillRect(0,0,t,e);for(let n=0;n<3200;n++){let s=Math.floor(110+Math.random()*44);i.fillStyle=`rgb(${s},${s},${s})`,i.fillRect(Math.random()*t,Math.random()*e,2,2)}},!1);vi.wrapS=vi.wrapT=ir;vi.repeat.set(6,6);var Ee=(i,t={})=>new ge({color:i,roughness:.55,...t}),An=(i,t=2)=>new he({color:new yt(i).multiplyScalar(t)}),Ov=new ge({vertexColors:!0,roughness:.65}),Fn=Ne?new ge({color:"#f5f7fd",roughness:.2,metalness:.1,envMapIntensity:1.4}):new tn({color:"#f5f7fd",roughness:.2,metalness:.1,clearcoat:.65,clearcoatRoughness:.14,bumpMap:vi,bumpScale:.015,envMapIntensity:1.5}),Rn=Ne?new ge({color:"#e3eaf8",roughness:.28,metalness:.1,envMapIntensity:1.25}):new tn({color:"#e3eaf8",roughness:.28,metalness:.1,clearcoat:.45,clearcoatRoughness:.2,bumpMap:vi,bumpScale:.018,envMapIntensity:1.3}),Ge=Ne?new ge({color:"#f4cd78",roughness:.18,metalness:.9,emissive:"#6b4712",emissiveIntensity:.34,envMapIntensity:2.1}):new tn({color:"#f4cd78",roughness:.16,metalness:.92,clearcoat:1,clearcoatRoughness:.06,emissive:"#6b4712",emissiveIntensity:.34,envMapIntensity:2.3}),xd=new Map,je=(i,t)=>xd.get(i)||xd.set(i,t()).get(i);function X(i,t,e,n=0,s=0,r=0,o=!0){let a=new Wt(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}var Oe=(i,t,e)=>new un(i,t,e),xe=(i,t=18)=>new Qe(i,t,Math.round(t*.75)),jt=(i,t,e,n=16)=>new $e(i,t,e,n),On=(i,t,e=20)=>new ai(i,t,e),Pi=(i,t,e)=>new I(i,t,e);function Ve(i,t,e,n,s,r,o=.75){let a=new so(new fr({map:Ds,color:t,opacity:o*.24,blending:dn,depthWrite:!1,fog:!1}));return a.scale.setScalar(e*.42),a.position.set(n,s,r),i.add(a),a}function Go(i,t,e,n,s,r,o=.48){let a=new Wt(new fn(e,n),new he({map:Ds,color:t,opacity:o*.28,transparent:!0,blending:dn,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.set(s,.035+Kt(0,.008),r),i.add(a),a}function Pr(i,t=[]){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),n=new Map,s=[];i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||t.includes(r)||Array.isArray(r.material))return;for(let l=r;l&&l!==i;l=l.parent)if(t.includes(l))return;let o=`${r.material.uuid}${r.castShadow}`;n.has(o)||n.set(o,{material:r.material,shadow:r.castShadow,list:[]});let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();n.get(o).list.push(a.applyMatrix4(e.clone().multiply(r.matrixWorld))),s.push(r)}),s.forEach(r=>r.removeFromParent());for(let r of n.values()){let o=yi(r.list,!1);o&&X(i,o,r.material,0,0,0,r.shadow)}return i}function yd(){return en(256,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(225,252,255,0.98)"),n.addColorStop(.25,"rgba(130,228,255,0.85)"),n.addColorStop(.7,"rgba(95,205,255,0.55)"),n.addColorStop(1,"rgba(210,248,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<65;s++)i.fillStyle=`rgba(255,255,255,${Kt(.16,.55)})`,i.fillRect(Kt(0,t),Kt(0,e*.8),Kt(1.5,5),Kt(40,140))})}function rc(i,t,e,n,s,r,o,a){let l=Math.abs(r-s),c=X(i,new de(t,.08,8,Math.max(16,o*2),l),Rn,0,e+.62,n,!1);c.rotation.x=Math.PI/2,c.rotation.z=-s;let h=X(i,new de(t,.032,6,Math.max(16,o*2),l),Ge,0,e+.69,n,!1);h.rotation.x=Math.PI/2,h.rotation.z=-s;for(let u=0;u<=o;u++){let f=s+u/o*(r-s),d=Math.cos(f)*t,p=n+Math.sin(f)*t;u%4===0?(X(i,Oe(.3,.72,.3),Rn,d,e+.36,p,!1),X(i,Oe(.36,.1,.36),Ge,d,e+.74,p,!1),X(i,xe(.12,10),a,d,e+.9,p,!1)):(X(i,jt(.055,.08,.58,8),Rn,d,e+.29,p,!1),X(i,xe(.085,8),Rn,d,e+.28,p,!1).scale.y=.7)}}function sc(i,t,e,n,s){let r=new zt;r.position.set(t,0,e);let o=Ee("#261b2e",{roughness:.95}),a=Ee("#195b3c",{roughness:.7}),l=Ee("#2b7d53",{roughness:.68}),c=Ee("#f579b6",{emissive:"#7c1f50",emissiveIntensity:.28}),h=Ee("#fff3e2",{emissive:"#ffe4b5",emissiveIntensity:.18});X(r,jt(n+.24,n+.3,.18,28),Rn,0,.09,0),X(r,jt(n,n+.14,.42,28),Fn,0,.36,0),X(r,new de(n+.02,.09,10,36),Rn,0,.58,0,!1).rotation.x=Math.PI/2,X(r,new de(n+.04,.04,8,36),s,0,.62,0,!1).rotation.x=Math.PI/2,X(r,jt(n*.9,n*.9,.12,24),o,0,.53,0,!1),Ii=Math.round(Math.abs(t*13+e*7))+19;for(let u=0;u<22;u++){let f=u/22*Math.PI*2+Kt(-.15,.15),d=Kt(.15,n*.78),p=Math.cos(f)*d,y=Math.sin(f)*d,m=.62+(1-d/n)*.28;X(r,xe(Kt(.22,.36),10),u%2?a:l,p,m,y,!1).scale.set(1.2,.75,1.2),u%2===0&&X(r,xe(.11,8),u%4===0?h:c,p+Kt(-.08,.08),m+.2,y+Kt(-.08,.08),!1)}for(let u=0;u<6;u++){let f=u/6*Math.PI*2;X(r,xe(.06,8),s,Math.cos(f)*n*.8,.85,Math.sin(f)*n*.8,!1)}return i.add(r),r}function Bh(i,t,e,n,s,r,o,a){let l=new zt;l.position.set(t,e,n),l.scale.setScalar(s);let c=Ee(r,{roughness:.82}),h=o.map(d=>Ee(d.color,{roughness:.64,emissive:d.emissive||"#000000",emissiveIntensity:d.ei||0})),u=An(a,2.4);X(l,jt(.18,.32,1.8,10),c,0,.9,0);let f=[[-.55,1.75,.3,.6],[.6,1.85,-.25,-.65],[.15,1.95,.55,-.45],[-.25,2.05,-.5,.5]];for(let[d,p,y,m]of f)X(l,jt(.08,.14,1.1,8),c,d*.65,p,y*.65).rotation.set(y*.7,0,m);Ii=Math.round(Math.abs(t*17+n*11))+5;for(let d=0;d<24;d++){let p=d/24*Math.PI*2+Kt(-.2,.2),y=d<12?1.05:d<20?.65:.2,m=2.15+(1-y)*1.15+Kt(-.15,.25),_=.42+(1-y)*.22+Kt(-.08,.12);X(l,xe(_,12),h[d%h.length],Math.cos(p)*y,m,Math.sin(p)*y,!1),d%2===0&&X(l,xe(.055,8),u,Math.cos(p)*(y+.15),m-.1,Math.sin(p)*(y+.15),!1)}return Ve(l,a,3.6,0,2.5,0,.42),i.add(l),l}function Md(i,t,e,n,s){Ii=Math.round(t*31+e*17);let r=[];r.push(Ct(On(t,e,11),"#36365a",[0,-e*.5,0],[1,1,1],[Math.PI,0,0]));for(let o=0;o<14;o++){let a=o/14*Math.PI*2+Kt(-.2,.2),l=Kt(t*.35,t*.78),c=Kt(t*.24,t*.45),h=Kt(e*.4,e*.85);r.push(Ct(On(c,h,7),o%2?"#42416b":"#2c2d4e",[Math.cos(a)*l,-h*.42,Math.sin(a)*l],[1,1,1],[Math.PI+Kt(-.14,.14),Kt(0,3),Kt(-.14,.14)]))}X(i,yi(r),n,0,0,0,!1);for(let o=0;o<5;o++){let a=o/5*Math.PI*2+.4,l=X(i,new ei(t*.14,0),s,Math.cos(a)*t*.55,-e*.42,Math.sin(a)*t*.55,!1);l.scale.set(.6,2.2,.6),l.rotation.set(Kt(-.4,.4),0,Kt(-.4,.4))}}function vd(){let i=new zt,t=h=>(u,f,d)=>{Ii=99,u.fillStyle=h?"#3b3b3b":"#b8c6de",u.fillRect(0,0,f,d);let p=f/2,y=d/2,m=14;for(let _=0;_<m;_++){let b=_/m*(f*.49),S=(_+1)/m*(f*.49),v=Math.max(12,Math.round(10+_*6));for(let A=0;A<v;A++){let x=A/v*Math.PI*2+_%2*(Math.PI/v),g=(A+1)/v*Math.PI*2+_%2*(Math.PI/v),M=Kt(0,1);u.fillStyle=h?`hsl(0,0%,${22+M*18}%)`:`hsl(224,${20+M*14}%,${84+M*12}%)`,u.strokeStyle=h?"#707070":"rgba(58,80,136,0.52)",u.lineWidth=3,u.beginPath(),u.arc(p,y,S-2,x+.003,g-.003),u.arc(p,y,Math.max(4,b+2),g-.003,x+.003,!0),u.closePath(),u.fill(),u.stroke()}}for(let _=0;_<160;_++){u.strokeStyle=h?"rgba(100,100,100,0.2)":`rgba(115,136,176,${Kt(.08,.24)})`,u.lineWidth=Kt(1,3.5),u.beginPath();let b=Kt(0,f),S=Kt(0,d);u.moveTo(b,S),u.bezierCurveTo(b+Kt(-160,160),S+Kt(-110,110),b+Kt(-160,160),S+Kt(-110,110),b+Kt(-220,220),S+Kt(-190,190)),u.stroke()}for(let _ of[220,410,610,810,960])u.strokeStyle=h?"#141414":"rgba(255, 218, 125, 0.95)",u.lineWidth=h?10:12,u.beginPath(),u.arc(p,y,_,0,Math.PI*2),u.stroke();for(let _=0;_<12;_++){let b=_/12*Math.PI*2;u.strokeStyle=h?"#181818":"rgba(255, 218, 125, 0.55)",u.lineWidth=6,u.beginPath(),u.moveTo(p+Math.cos(b)*220,y+Math.sin(b)*220),u.lineTo(p+Math.cos(b)*960,y+Math.sin(b)*960),u.stroke()}},e=en(2048,2048,t(!1)),n=en(1024,1024,t(!0),!1),s=Ne?new ge({map:e,roughnessMap:n,roughness:.22,metalness:.14,transparent:!0,opacity:.88,envMapIntensity:1.4}):new tn({map:e,roughnessMap:n,bumpMap:n,bumpScale:.35,roughness:.18,metalness:.12,clearcoat:.92,clearcoatRoughness:.08,transparent:!0,opacity:.82,envMapIntensity:1.4}),r=X(i,new Qn(30.5,112),s,0,0,2,!1);r.rotation.x=-Math.PI/2,r.renderOrder=1;let o=en(512,512,(h,u,f)=>{let d=h.createRadialGradient(u/2,f/2,u*.14,u/2,f/2,u*.49);d.addColorStop(0,"rgba(218, 234, 255, 0.96)"),d.addColorStop(.26,"rgba(116, 152, 206, 0.78)"),d.addColorStop(.62,"rgba(38, 66, 122, 0.42)"),d.addColorStop(1,"rgba(12, 22, 52, 0)"),h.fillStyle=d,h.fillRect(0,0,u,f)}),a=new ge({map:o,color:new yt("#b4d8f8"),roughness:.88,metalness:.04,transparent:!0,depthWrite:!1}),l=X(i,new Qn(155,64),a,0,-.22,-10,!1);l.rotation.x=-Math.PI/2;let c=An("#ffd578",2.1);X(i,new de(30.2,.32,12,84),Rn,0,.14,2,!1).rotation.x=Math.PI/2,X(i,new de(30.2,.12,10,84),c,0,.32,2,!1).rotation.x=Math.PI/2;for(let h of[6.4,11.6,17.2,22.8])X(i,new de(h,.06,8,72),c,0,.032,2,!1).rotation.x=Math.PI/2;return rc(i,29.8,.24,2,-Math.PI*.34,Math.PI*.14,18,c),rc(i,29.8,.24,2,Math.PI*.86,Math.PI*1.34,18,c),sc(i,-12.8,8.2,2.5,c),sc(i,12.8,8.2,2.5,c),sc(i,-15.8,-1.5,1.8,c),sc(i,15.8,-1.5,1.8,c),{group:i,map:e,apronMat:a}}function Sd(){let i=new zt;Ii=73;let t=new fn(240,68,120,32);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=new Float32Array(e.count*3),s=new yt("#222a4d"),r=new yt("#364575"),o=new yt("#eef5ff"),a=new yt;for(let d=0;d<e.count;d++){let p=e.getX(d),y=e.getZ(d),m=p*.042,_=y*.065,b=1-Math.abs(Math.sin(m*1.4+Math.cos(_*1.2)*.9)),S=1-Math.abs(Math.cos(m*2.9-Math.sin(_*2.1)*.7)),v=Math.sin(p*.18+y*.14)*.5+.5,A=Math.sin((y+34)/68*Math.PI),x=.55+.45*Math.min(1,Math.abs(p)/36),g=Math.max(0,(b*22+S*10+v*3.5)*A*x);e.setY(d,g-2);let M=p*p*.0022;e.setZ(d,y-86+M);let R=Fe.smoothstep(g,11,20);a.copy(s).lerp(r,v*.65).lerp(o,R),a.toArray(n,d*3)}t.setAttribute("color",new Ae(n,3)),t.computeVertexNormals();let l=new Wt(t,new ge({vertexColors:!0,roughness:.78,metalness:.05,bumpMap:Mi?null:vi,bumpScale:.25}));i.add(l);let c=yi([Ct(On(1.6,4.8,10),"#104c32",[0,2.4,0]),Ct(On(1.2,3.4,10),"#e8f3ff",[0,3.7,0])]),h=72,u=new Je(c,new ge({vertexColors:!0,roughness:.72}),h),f=new Ie;for(let d=0;d<h;d++){let p=-Math.PI*.92+d/(h-1)*Math.PI*.84,y=Kt(48,66);f.position.set(Math.cos(p)*y*1.3,-1.5+Kt(0,1.8),Math.sin(p)*y*.75-24),f.scale.setScalar(Kt(.8,1.55)),f.rotation.set(0,Kt(0,6.28),0),f.updateMatrix(),u.setMatrixAt(d,f.matrix)}return i.add(u),i}function bd(){let i=new zt,t=An("#74e6ff",2.8),e=An("#ffd574",2.3);for(let U=0;U<6;U++){let C=9.4-U*.42,O=.08+U*.16;X(i,jt(C,C+.18,.16,44),Fn,0,O,0,!0);let z=X(i,new de(C,.025,6,48),e,0,O+.085,0,!1);z.rotation.x=Math.PI/2}rc(i,6.9,.96,0,Math.PI*.15,Math.PI*.85,14,e),rc(i,6.9,.96,0,-Math.PI*.85,-Math.PI*.15,14,e);let n=1.6,s=.98;X(i,jt(2.9,3.2,.45,36),Fn,0,s+.22,n,!0),X(i,new de(2.95,.12,10,40),Rn,0,s+.46,n,!1).rotation.x=Math.PI/2,X(i,new de(2.98,.04,8,40),e,0,s+.54,n,!1).rotation.x=Math.PI/2,X(i,jt(2.75,2.75,.12,32),t,0,s+.4,n,!1),X(i,jt(.55,.85,1.35,20),Fn,0,s+1.05,n,!0),X(i,jt(1.6,.8,.35,28),Fn,0,s+1.75,n,!0),X(i,jt(1.45,1.45,.08,24),t,0,s+1.9,n,!1);for(let U=0;U<8;U++){let C=U/8*Math.PI*2;X(i,xe(.11,10),Ge,Math.cos(C)*.55,s+1.93,n+Math.sin(C)*.55,!1);let O=new qn([Pi(Math.cos(C)*.55,s+1.95,n+Math.sin(C)*.55),Pi(Math.cos(C)*1.45,s+2.75,n+Math.sin(C)*1.45),Pi(Math.cos(C)*2.25,s+.45,n+Math.sin(C)*2.25)]);X(i,new gi(O,18,.045,8,!1),t,0,0,0,!1)}let r=X(i,On(.52,4.6,24),An("#9ef0ff",2.4),0,s+3.85,n,!1);r.rotation.x=Math.PI;let o=new he({color:"#b6f4ff",transparent:!0,opacity:.45,blending:dn,depthWrite:!1}),a=X(i,new xr(.9,1.05,48),o.clone(),0,s+.47,n,!1);a.rotation.x=-Math.PI/2;let l=X(i,new xr(1.7,1.85,48),o.clone(),0,s+.47,n,!1);l.rotation.x=-Math.PI/2,Ve(i,"#74e6ff",6.5,0,s+2.4,n,.72);let c=[[-4.6,-1.2,9.6,.9],[4.6,-1.2,9.6,.9],[-2.7,-2.9,13,1],[2.7,-2.9,13,1],[-6.4,-.2,6.8,.72],[6.4,-.2,6.8,.72],[-1.4,-4.2,10.8,.75],[1.4,-4.2,10.8,.75]];for(let[U,C,O,z]of c){X(i,Oe(z*1.65,1.2,z*1.65),Rn,U,1.5,C),X(i,jt(z*.62,z*.85,O*.62,12),Fn,U,O*.31+1.8,C),X(i,jt(z*.78,z*.78,.2,16),Ge,U,O*.62+1.8,C),X(i,jt(z*.85,z*.85,.14,16),Ge,U,O*.34+1.8,C),X(i,jt(z*.92,z*.92,.16,16),Ge,U,2.15,C);for(let k=0;k<4;k++){let $=k/4*Math.PI*2;X(i,Oe(.12,O*.48,.12),t,U+Math.cos($)*z*.7,O*.31+1.8,C+Math.sin($)*z*.7,!1)}X(i,On(z*.68,O*.38,12),Ge,U,O*.62+O*.19+1.9,C),X(i,jt(.05,.08,1.1,8),Ge,U,O+1.95,C,!1),X(i,xe(.2,10),e,U,O+2.55,C,!1)}for(let U of[-1,1]){let C=X(i,new de(4.9,.22,10,32,Math.PI*.62),Fn,U*1.35,5.8,-1.9);C.rotation.z=Math.PI*.19,C.rotation.y=U*.38;let O=X(i,new de(4.72,.06,8,32,Math.PI*.62),e,U*1.35,5.8,-1.85,!1);O.rotation.z=Math.PI*.19,O.rotation.y=U*.38}let h=-1.6,u=je("grandPine",()=>Ee("#135c36",{roughness:.72})),f=je("grandPineDeep",()=>Ee("#0d4628",{roughness:.75})),d=je("grandTrunk",()=>Ee("#5d3820",{roughness:.85})),p=je("grandSnow",()=>Ee("#eff6ff",{roughness:.44})),y=je("grandRedOrn",()=>Ee("#e02b3c",{roughness:.22,metalness:.28,envMapIntensity:1.6})),m=je("grandCyanOrn",()=>Ee("#64ddff",{roughness:.18,metalness:.35,envMapIntensity:1.8}));X(i,jt(.48,.72,2.2,12),d,0,2,h),[[3.55,2.8,3.2],[3.05,2.55,4.6],[2.52,2.35,6],[2,2.1,7.3],[1.5,1.85,8.5],[1.05,1.55,9.6],[.62,1.25,10.6]].forEach(([U,C,O],z)=>{X(i,On(U,C,18),z%2?u:f,0,O,h),X(i,On(U*.94,C*.38,18),p,0,O+C*.34,h,!1);let k=Math.max(8,Math.round(U*6));for(let $=0;$<k;$++){let G=$/k*Math.PI*2+z*.45,j=U*.94,it=O-C*.44+Math.sin($*1.4)*.1,wt=Math.cos(G)*j,Nt=h+Math.sin(G)*j;$%3===0?X(i,xe(.14,8),$%6===0?y:m,wt,it-.08,Nt,!1):X(i,xe(.085,8),$%2?e:t,wt,it,Nt,!1)}});let b=["#d62828","#1f7a4c","#2b5b84","#b5179e","#e09f3e"];for(let U=0;U<10;U++){let C=U/10*Math.PI*2+.25,O=2.6+U%2*.65,z=Math.cos(C)*O,k=h+Math.sin(C)*O,$=.56+U%3*.12,G=.46+U%2*.14;X(i,Oe($,G,$),Ee(b[U%b.length],{roughness:.42}),z,1+G/2,k).rotation.y=C,X(i,Oe($*1.04,G*.18,$*1.04),Ge,z,1+G*.88,k,!1).rotation.y=C}let S=new zt;S.position.set(0,12.3,h),i.add(S);let v=X(S,new ei(.95,0),An("#ffeaa2",2.4),0,0,0,!1);v.scale.set(1,1.35,.55);let A=Ne?new ge({color:"#ffd97d",emissive:"#c88218",emissiveIntensity:.7,roughness:.14,metalness:.55,envMapIntensity:1.9,transparent:!0,opacity:.88,flatShading:!0}):new tn({color:"#ffd97d",emissive:"#c88218",emissiveIntensity:.7,roughness:.08,metalness:.5,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2,transparent:!0,opacity:.86,flatShading:!0}),x=X(S,new ei(1.45,0),A,0,0,0,!1);x.scale.set(1.05,1.35,.65);for(let U=0;U<6;U++){let C=U/6*Math.PI*2;X(S,new ei(.24,0),An(U%2?"#ffe89e":"#9cecff",2),Math.cos(C)*2.15,Math.sin(C*2)*.65,Math.sin(C)*2.15,!1).scale.set(.7,1.5,.7)}let g=Ve(S,"#ffe28e",11.5,0,0,0,.85),M=(U,C,O,z,k)=>{let $=new zt;$.rotation.set(O,z,k),X($,new de(U,C,14,64),Ge,0,0,0,!1),X($,new de(U,C*.34,8,64),e,0,0,0,!1);for(let G=0;G<8;G++){let j=G/8*Math.PI*2;X($,xe(C*1.45,10),G%2?e:t,Math.cos(j)*U,Math.sin(j)*U,0,!1)}return S.add($),$},R=M(2.95,.13,.65,.2,.35),w=M(3.65,.11,-.55,.4,-.45);X(S,new de(1.9,.045,10,48),Ge,0,0,0,!1).rotation.x=Math.PI/2;let L=X(i,jt(.14,.38,36,12),new he({color:"#ffe2a6",transparent:!0,opacity:.14,blending:dn,depthWrite:!1}),0,23,h,!1),D=new wi("#ffd68a",46,28,1.5);return D.position.set(0,7.2,2.2),i.add(D),Go(i,"#ffd47e",18,14,0,2.4,.36),{group:i,crystal:x,innerCrystal:v,crystalGroup:S,crystalHalo:g,ring1:R,ring2:w,fountainJet:r,ripple1:a,ripple2:l,beam:L,lamp:D}}function Ed(){let i=new zt,t=new tn({color:"#ffd188",roughness:.08,metalness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:"#ffb347",emissiveIntensity:.65,envMapIntensity:1.8,transparent:!0,opacity:.72}),e=An("#ffd574",2.2),n=An("#ffe39a",2.6);X(i,jt(6.4,6.8,.22,36),Rn,0,.11,0,!0),X(i,jt(5.7,6,.22,36),Fn,0,.32,0,!0),X(i,new de(6.42,.045,8,48),e,0,.22,0,!1).rotation.x=Math.PI/2,X(i,new de(5.72,.045,8,48),e,0,.43,0,!1).rotation.x=Math.PI/2,X(i,jt(4.3,4.3,.08,28),Ee("#422316"),0,.45,0,!1);for(let a=0;a<4;a++){let l=-.15+a/3*Math.PI*.85;X(i,xe(.24,10),n,Math.sin(l)*3.1,3.25,Math.cos(l)*3.1,!1),X(i,jt(.03,.03,.65,6),Ge,Math.sin(l)*3.1,3.6,Math.cos(l)*3.1,!1)}X(i,new $e(4.75,4.75,3.7,36,1,!1,-.35,Math.PI*1.15),t,0,2.25,0,!1);for(let a=0;a<=8;a++){let l=-.35+a/8*Math.PI*1.15;X(i,Oe(.14,3.8,.22),Ge,Math.sin(l)*4.82,2.25,Math.cos(l)*4.82)}for(let a of[1.2,2.6,3.85]){let l=X(i,new de(4.82,.055,8,36,Math.PI*1.15),Ge,0,a,0,!1);l.rotation.x=Math.PI/2,l.rotation.z=-Math.PI*.5+.35}X(i,jt(6.15,5.75,.36,40),Fn,0,4.25,0,!0),X(i,jt(5.1,5.4,.28,36),Rn,0,4.56,0,!0),X(i,new de(6.16,.11,10,48),e,0,4.22,0,!1).rotation.x=Math.PI/2,X(i,new de(5.12,.06,8,44),e,0,4.68,0,!1).rotation.x=Math.PI/2;for(let a=0;a<20;a++){let l=a/20*Math.PI*2;X(i,xe(.06,8),n,Math.cos(l)*5.9,4.02,Math.sin(l)*5.9,!1)}let s=en(1024,384,(a,l,c)=>{a.fillStyle="rgba(28, 16, 10, 0.94)",a.fillRect(0,0,l,c),a.strokeStyle="rgba(255, 218, 130, 0.85)",a.lineWidth=8,a.strokeRect(12,12,l-24,c-24),a.fillStyle="#ffe8aa",a.textAlign="center",a.shadowColor="rgba(255, 200, 90, 0.75)",a.shadowBlur=Ne?0:18,a.font='700 46px "Playfair Display", Georgia, serif',a.fillText("\u2605",l/2,78),a.font='700 112px "Playfair Display", Georgia, serif',a.fillText("BCOPZ",l/2,202),a.font='600 44px "Outfit", system-ui, sans-serif',a.fillStyle="#fff5dc",a.fillText("FRIEND SELECTION",l/2,290)});X(i,Oe(4.5,1.65,.14),new he({map:s}),2.55,2.75,4.25,!1).rotation.y=.55;let r=Ee("#5c3520",{roughness:.65});for(let[a,l]of[[5.6,2.8],[4.2,5.1],[6.2,.4]]){X(i,jt(.45,.45,.06,20),Fn,a,.82,l,!1),X(i,new de(.45,.02,8,24),Ge,a,.82,l,!1).rotation.x=Math.PI/2,X(i,jt(.06,.22,.8,12),Ge,a,.4,l,!1),X(i,xe(.09,10),n,a,.94,l,!1),X(i,jt(.045,.035,.07,10),Fn,a-.18,.88,l+.14,!1),X(i,jt(.045,.035,.07,10),Fn,a+.18,.88,l-.14,!1);for(let c of[-1,1]){let h=a+c*.68;X(i,jt(.2,.2,.05,14),r,h,.46,l,!1),X(i,jt(.03,.04,.46,8),Ge,h,.23,l,!1),X(i,Oe(.05,.4,.34),r,h+c*.18,.68,l,!1)}}Bh(i,5.7,.2,5.2,.88,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578"),Bh(i,-.6,.2,6.2,.78,"#4c3222",[{color:"#1d5e3f",emissive:"#523a12",ei:.2},{color:"#27704c"}],"#ffd578");let o=new wi("#ffc66d",32,18,1.6);return o.position.set(2.8,2.4,5.4),i.add(o),Go(i,"#ffc468",10,9,2.6,4.8,.48),{group:i,glow:o}}function Td(){let i=new zt,t=yd(),e=Ee("#38395d",{roughness:.88,flatShading:!0}),n=Ee("#1e6245",{roughness:.75}),s=An("#7ce6ff",2.2),r=An("#ffd574",2.2);Md(i,5.5,6.8,e,s),X(i,jt(5.7,5.4,.5,28),Fn,0,.18,0,!0),X(i,jt(5.2,5.2,.22,28),n,0,.48,0,!1),X(i,new de(5.72,.09,10,42),r,0,.45,0,!1).rotation.x=Math.PI/2;for(let f=0;f<6;f++){let d=-Math.PI*.75+f/5*Math.PI*1.1;X(i,jt(.12,.15,1.5,14),Rn,Math.cos(d)*4.8,1.25,Math.sin(d)*4.8,!1),X(i,xe(.14,12),r,Math.cos(d)*4.8,2.08,Math.sin(d)*4.8,!1)}for(let[f,d]of[[2.8,2.6],[-3.2,-2.1]])X(i,Oe(.36,.65,.36),Rn,f,.82,d,!1),X(i,xe(.14,10),r,f,1.25,d,!1),X(i,On(.3,.25,4),Ge,f,1.46,d,!1).rotation.y=Math.PI/4;Bh(i,-.3,.5,-.4,1.75,"#563222",[{color:"#ff5db1",emissive:"#941c64",ei:.42},{color:"#ff8ad0",emissive:"#ad2a78",ei:.38},{color:"#e64998",emissive:"#821856",ei:.35}],"#ffd578"),Ve(i,"#ffd478",8,-.2,4.4,.2,.68);let o=new he({map:t,transparent:!0,opacity:.92,side:wn,blending:dn,depthWrite:!1}),a=X(i,new fn(2.3,10.2,4,8),o,-1.6,-4.7,4.4,!1);a.rotation.y=-.35;let l=X(i,new fn(1.5,9.6,4,8),o,-1.45,-4.5,4.55,!1);l.rotation.y=-.35,Ve(i,"#a6f0ff",4.2,-1.6,.15,4.5,.65);let c=new qn([Pi(-3.4,.35,3.8),Pi(-6.8,-.8,5.4),Pi(-9.4,-2.5,3.6),Pi(-11.2,-4.3,.6)]),h=X(i,new gi(c,32,.72,10,!1),Fn,0,0,0,!1);h.scale.y=.24;let u=22;for(let f=0;f<=u;f++){let d=f/u,p=c.getPoint(d),y=c.getTangent(d),m=Pi(-y.z,0,y.x).normalize(),_=X(i,Oe(1.38,.14,.44),Rn,p.x,p.y+.08,p.z,!1);if(_.rotation.y=Math.atan2(y.x,y.z),f%2===0)for(let b of[-1,1]){let S=p.x+m.x*b*.66,v=p.z+m.z*b*.66;X(i,jt(.035,.045,.55,6),Ge,S,p.y+.36,v,!1),f%4===0&&X(i,xe(.065,8),r,S,p.y+.68,v,!1)}}for(let f of[-1,1]){let d=[];for(let p=0;p<=16;p++){let y=p/16,m=c.getPoint(y),_=c.getTangent(y),b=Pi(-_.z,0,_.x).normalize();d.push(Pi(m.x+b.x*f*.66,m.y+.62,m.z+b.z*f*.66))}X(i,new gi(new qn(d),24,.05,6,!1),r,0,0,0,!1)}return{group:i,wfMap:t}}function wd(){let i=new zt,t=yd(),e=Ee("#383a60",{roughness:.88,flatShading:!0}),n=Ee("#1e5b44",{roughness:.78}),s=An("#ffd574",2.1),r=An("#7ce6ff",2.2),o=[],a=[[-22,11.5,-36,1.35,!0],[-13,18.8,-52,.95,!1],[14,19.6,-48,1.18,!0],[25,13.8,-38,.88,!1]];for(let[l,c,h,u,f]of a){let d=new zt;d.position.set(l,c,h),d.scale.setScalar(u),d.userData.baseY=c,d.userData.phase=l*.3,Md(d,3.7,5.4,e,r),X(d,jt(3.8,3.5,.45,22),Fn,0,.15,0,!1),X(d,jt(3.4,3.4,.18,22),n,0,.42,0,!1),X(d,new de(3.82,.06,8,28),s,0,.38,0,!1).rotation.x=Math.PI/2;for(let[p,y,m,_]of[[0,0,3.6,.85],[-1.45,.5,2.4,.55],[1.35,-.4,2.7,.6]])X(d,jt(_*.8,_,m,10),Fn,p,m*.5+.4,y,!1),X(d,On(_*.95,m*.55,10),Ge,p,m+m*.27+.4,y,!1),X(d,xe(.18,8),s,p,m+m*.56+.45,y,!1),X(d,Oe(.14,m*.5,.14),r,p,m*.5+.4,y+_*.85,!1);f&&(X(d,new fn(1.45,9),new he({map:t,transparent:!0,opacity:.88,side:wn,blending:dn,depthWrite:!1}),.2,-4.2,3.4,!1),Ve(d,"#9ceeff",3.2,.2,.1,3.4,.55)),i.add(d),o.push(d)}return{group:i,islands:o}}function Ad(){let i=new zt,t=je("futGold",()=>Ee("#c9963f",{metalness:.88,roughness:.25})),e=je("bollardGlass",()=>An("#ffe394",2.6));X(i,jt(.24,.32,.24,16),Rn,0,.12,0),X(i,jt(.16,.22,.26,16),t,0,.36,0),X(i,jt(.08,.11,2.05,14),t,0,1.5,0),X(i,jt(.19,.19,.12,16),t,0,2.5,0),X(i,jt(.16,.16,.72,16),e,0,2.9,0,!1);for(let r=0;r<4;r++){let o=r/4*Math.PI*2;X(i,Oe(.04,.74,.04),t,Math.cos(o)*.18,2.9,Math.sin(o)*.18,!1)}X(i,On(.27,.26,16),t,0,3.38,0),X(i,xe(.08,8),e,0,3.55,0,!1);let n=je("lampPine",()=>Ee("#1d633d",{roughness:.72})),s=je("lampBow",()=>Ee("#d62828",{roughness:.45}));return X(i,new de(.19,.065,8,18),n,0,2.38,0,!1).rotation.x=Math.PI/2,X(i,xe(.085,8),s,0,2.38,.24,!1).scale.set(1.5,.85,.7),X(i,xe(.045,8),Ge,-.14,2.26,.16,!1),X(i,xe(.045,8),Ge,.14,2.26,.16,!1),Ve(i,"#ffcb6e",3,0,2.9,0,.65),Go(i,"#ffc060",7.8,7.8,0,0,.48),i}function Rd(){let i=new zt,t=new he({color:"#ffe29a",fog:!1}),e=(r,o,a,l=0,c=1,h=1)=>{let u=new Wt(r,t);return u.position.set(o,a,0),u.rotation.z=l,u.scale.set(c,h,.3),i.add(u),u},n=new gr;n.moveTo(-1.5,.9),n.quadraticCurveTo(-1.3,0,-.4,0),n.lineTo(.7,0),n.quadraticCurveTo(1.4,.2,1.2,.8),n.quadraticCurveTo(.6,.4,-.5,.55),n.lineTo(-1.5,.9),e(new vo(n,{depth:.3,bevelEnabled:!1}),0,0),e(new de(1.5,.06,6,24,Math.PI*.55),0,1.2,Math.PI*1.22),e(xe(.42),-.3,.85),e(xe(.24),-.15,1.38),e(On(.2,.5,8),-.35,1.65,.7),e(xe(.45),-1.05,1.05);let s=[];for(let r=0;r<3;r++){let o=2.7+r*1.8;e(xe(.4),o,.7,0,1.5,.8),e(jt(.12,.18,.7,8),o+.55,1.05,-.6),e(xe(.2),o+.8,1.4,0,1.4,1);for(let a of[-1,1])e(jt(.025,.035,.55,5),o+.75+a*.1,1.8,-a*.45);for(let a of[-.35,.3])s.push(e(jt(.05,.05,.75,6),o+a,.25,a*2));e(Oe(1.3,.03,.05),o-.95,.75)}return Ve(i,"#ffd474",1.2,7.4,1.35,.3,1),{group:i,legs:s}}function Cd(i="BCOPZ"){let t=new zt,e=je("boardWood",()=>Ee("#784828",{roughness:.68,metalness:.05,envMapIntensity:.9})),n=je("boardSnow",()=>Ee("#eef5ff",{roughness:.42,metalness:.02,envMapIntensity:1})),s=je("boardCrimson",()=>Ee("#941624",{roughness:.46,metalness:.14,envMapIntensity:1.15})),r=je("boardCrimsonBack",()=>Ee("#640c16",{roughness:.52,metalness:.1})),o=je("boardHollyLeaf",()=>Ee("#1d7042",{roughness:.4,metalness:.08,envMapIntensity:1.1})),a=je("boardHollyDark",()=>Ee("#124d2c",{roughness:.48,metalness:.05})),l=je("boardBerry",()=>Ee("#e03140",{roughness:.2,metalness:.15,envMapIntensity:1.5})),c=je("boardWire",()=>Ee("#c9a258",{roughness:.35,metalness:.7}));if(Go(t,"#080c1c",14.5,2.2,0,0,.44),Go(t,"#ffd484",7.8,2.8,0,.25,.28),!Ne){let g=new wi("#ffd688",5.2,9,1.75);g.position.set(0,1.35,.95),t.add(g)}X(t,Oe(4.96,.16,.68),Rn,0,.08,0),X(t,Oe(4.56,.12,.48),Ge,0,.19,0);for(let[g,M,R,w,L]of[[-2.05,.33,1.1,.14,.32],[.1,.35,1.35,.12,.28],[2.05,.33,1.05,.14,.32],[-1.4,-.32,1.2,.13,.28],[1.4,-.32,1.2,.13,.28]])X(t,xe(.5,10),n,g,w*.35,M,!1).scale.set(R,w*1.4,L);X(t,Oe(3.96,.42,.16),s,0,.44,0),X(t,Oe(4.02,.045,.18),Ge,0,.65,0),X(t,Oe(4.02,.045,.18),Ge,0,.23,0);for(let g of[-1,1]){let M=X(t,Oe(.7,.36,.1),r,g*2.18,.4,-.09);M.rotation.y=g*.34,M.rotation.z=g*-.06}let h=en(768,128,(g,M,R)=>{let w=g.createLinearGradient(0,0,0,R);w.addColorStop(0,"#b01b2b"),w.addColorStop(.5,"#921422"),w.addColorStop(1,"#690c16"),g.fillStyle=w,g.fillRect(0,0,M,R),g.strokeStyle="rgba(255, 218, 134, 0.88)",g.lineWidth=4,g.strokeRect(5,5,M-10,R-10),g.fillStyle="#fff5dc",g.textAlign="center",g.textBaseline="middle",g.shadowColor="rgba(0,0,0,0.45)",g.shadowBlur=Ne?0:6,g.font='700 46px "Outfit", system-ui, sans-serif',g.fillText("\u2744  MERRY CHRISTMAS  \u2744",M/2,R/2+2)}),u=new ge({map:h,roughness:.44,metalness:.16,emissive:new yt("#2e060b"),emissiveIntensity:.35,envMapIntensity:1.15});X(t,new fn(3.86,.35),u,0,.44,.084,!1);let f=X(t,new fn(3.86,.35),u,0,.44,-.084,!1);f.rotation.y=Math.PI;let d=g=>en(1024,300,(M,R,w)=>{if(M.clearRect(0,0,R,w),M.textAlign="center",M.textBaseline="middle",M.font='800 220px "Playfair Display", Georgia, serif',g){let L=M.createLinearGradient(0,42,0,w-42);L.addColorStop(0,"#fffdf6"),L.addColorStop(.32,"#ffebb0"),L.addColorStop(.7,"#e2ae52"),L.addColorStop(1,"#a66d20"),M.lineJoin="round",M.lineWidth=6,M.strokeStyle="#8a5718",M.strokeText(i,R/2,w/2+8),M.fillStyle=L,M.fillText(i,R/2,w/2+8),M.lineWidth=2,M.strokeStyle="rgba(255, 250, 224, 0.85)",M.strokeText(i,R/2,w/2+8)}else M.lineJoin="round",M.lineWidth=8,M.strokeStyle="#5c360c",M.strokeText(i,R/2,w/2+8),M.fillStyle="#8c571c",M.fillText(i,R/2,w/2+8)}),p=new ge({map:d(!0),alphaTest:.35,side:wn,roughness:.22,metalness:.82,emissive:new yt("#6e4710"),emissiveIntensity:.24,envMapIntensity:2.15}),y=new ge({map:d(!1),alphaTest:.35,side:wn,roughness:.36,metalness:.68,emissive:new yt("#3a2206"),emissiveIntensity:.18,envMapIntensity:1.4}),m=new fn(4.4,1.3),_=10;for(let g=0;g<_;g++){let M=g===_-1||g===0;X(t,m,M?p:y,0,1.24,-.11+g*.024,!1)}let b=Ve(t,"#ffd472",3.6,0,1.22,.14,.24),S=An("#fff0b5",2.2),v=[-2.42,2.42].map((g,M)=>{let R=X(t,new ei(.16,0),S,g,1.3,.08,!1);return R.scale.set(.85,1.35,.45),R.userData.phase=M*1.6,Ve(t,"#ffe28e",1.15,g,1.3,.08,.48),R});for(let g of[-1,1]){let M=g*2.24;for(let[R,w,L,D,U,C,O]of[[0,.05,0,.15,g*.4,g*-.5,!1],[g*.14,.22,-.04,.1,g*.2,g*-1.05,!0],[g*.18,-.1,.03,-.1,g*.3,g*.35,!1],[g*-.1,.14,.05,.2,g*-.2,g*.65,!0]]){let z=X(t,xe(.18,10),O?a:o,M+R,.44+w,.14+L);z.scale.set(1.75,.72,.28),z.rotation.set(D,U,C)}for(let[R,w,L]of[[0,.04,.09],[g*-.11,.14,.07],[g*-.07,-.06,.1]])X(t,xe(.082,10),l,M+R,.44+w,.14+L)}let A=An("#ffe096",2),x=[];for(let g of[-1,1]){let M=g*2.65,R=g*6.95,w=4,L=C=>-Math.pow(Math.abs(C)-2.4,2)*.042,D=Array.from({length:w},(C,O)=>{let z=Fe.lerp(M,R,O/(w-1));return[z,L(z)]});for(let C=0;C<D.length;C++){let[O,z]=D[C];X(t,Oe(.24,.14,.22),Rn,O,.07,z),X(t,Oe(.18,.94,.16),e,O,.52,z);let k=X(t,On(.14,.16,4),e,O,1.06,z);if(k.rotation.y=Math.PI/4,X(t,xe(.11,8),n,O,1.09,z,!1).scale.set(1.25,.45,1.2),(C===0||C===D.length-1)&&(X(t,Oe(.22,.05,.2),Ge,O,.99,z,!1),X(t,xe(.085,8),A,O,1.21,z,!1),Ve(t,"#ffd470",.75,O,1.21,z,.36)),X(t,xe(.16,8),n,O,.03,z+.06,!1).scale.set(1.3,.32,1.15),C<D.length-1){let[$,G]=D[C+1],j=(O+$)/2,it=(z+G)/2,wt=Math.hypot($-O,G-z),Nt=-Math.atan2(G-z,$-O),J=X(t,Oe(wt,.1,.08),e,j,.74,it);J.rotation.y=Nt;let ft=X(t,Oe(wt,.1,.08),e,j,.38,it);ft.rotation.y=Nt;let Pt=X(t,Oe(wt*.94,.035,.085),n,j,.8,it,!1);Pt.rotation.y=Nt}}let U=7;for(let C=0;C<U;C++){let O=C/(U-1),z=Fe.lerp(M,R,O),k=L(z)+.09,$=Math.sin(O*Math.PI*3)*.08,G=.88-Math.abs($),j=new he({color:"#ffe596"}),it=X(t,xe(.055,8),j,z,G,k,!1);if(x.push({mesh:it,phase:C*.9+(g>0?1.5:0)}),Ve(t,"#ffd470",.48,z,G,k+.01,.38),C<U-1){let wt=(C+1)/(U-1),Nt=Fe.lerp(M,R,wt),J=L(Nt)+.08,ft=Math.hypot(Nt-z,J-k),Pt=X(t,Oe(ft,.016,.016),c,(z+Nt)/2,G,(k+J)/2,!1);Pt.rotation.y=-Math.atan2(J-k,Nt-z),Pt.rotation.z=Math.cos(O*Math.PI*3)*.1*g}}}return{group:t,bulbs:[...x.map(g=>g.mesh),...v],update(g){for(let R of x){let w=.74+.26*Math.sin(g*3.1+R.phase);R.mesh.material.color.setRGB(1*w,.88*w,.56*w)}let M=.5+.5*Math.sin(g*2.4);p.emissiveIntensity=.2+M*.28,b.scale.setScalar(1.45+M*.35),b.material.opacity=.22+M*.14;for(let R of v)R.rotation.y=g*1.6+R.userData.phase,R.position.y=1.3+Math.sin(g*2.6+R.userData.phase)*.09}}}function Pd(){let i=new zt,t=en(256,256,(n,s,r)=>{let o=n.createRadialGradient(s*.42,r*.38,12,s/2,r/2,s*.5);o.addColorStop(0,"#fffef6"),o.addColorStop(.65,"#f0f5ff"),o.addColorStop(1,"#c7daf7"),n.fillStyle=o,n.fillRect(0,0,s,r),Ii=51;for(let a=0;a<24;a++)n.fillStyle=`rgba(145, 172, 214, ${Kt(.08,.2)})`,n.beginPath(),n.arc(Kt(26,s-26),Kt(26,r-26),Kt(6,22),0,Math.PI*2),n.fill()}),e=X(i,new Qe(5.6,28,22),new he({map:t,fog:!1}),0,0,0,!1);return e.renderOrder=-1,Ve(i,"#d8ecff",34,0,0,0,.62),i.position.set(-42,37,-124),i}function Id(){let i=new zt,t=en(512,512,(c,h,u)=>{let f=c.createRadialGradient(h/2,u/2,20,h/2,u/2,h*.48);f.addColorStop(0,"#8ed8f8"),f.addColorStop(.55,"#59aee6"),f.addColorStop(.88,"#84c4ec"),f.addColorStop(1,"#dbeeff"),c.fillStyle=f,c.fillRect(0,0,h,u),c.strokeStyle="rgba(240, 250, 255, 0.45)",c.lineWidth=2,Ii=83;for(let d=0;d<22;d++){c.beginPath();let p=Kt(40,h-40),y=Kt(40,u-40);c.moveTo(p,y),c.lineTo(p+Kt(-90,90),y+Kt(-90,90)),c.stroke()}}),e=new ge({map:t,roughness:.08,metalness:.45,envMapIntensity:2.2}),n=je("lakeSnow",()=>Ee("#eaf3ff",{roughness:.55})),s=je("lakePine",()=>Ee("#135232",{roughness:.72})),r=je("lakeTrunk",()=>Ee("#56341e",{roughness:.86})),o=je("lakeDock",()=>Ee("#784828",{roughness:.72})),a=An("#ffe394",2.4),l=[{x:-34.5,z:-1.5,rx:12.5,rz:16.5,dockDir:1},{x:34.5,z:1.5,rx:12.5,rz:16.5,dockDir:-1}];for(let c of l){let h=new zt;h.position.set(c.x,-.14,c.z);let u=X(h,new Qn(1,48),e,0,.04,0,!1);u.rotation.x=-Math.PI/2,u.scale.set(c.rx,c.rz,1),Ii=Math.round(Math.abs(c.x)*19);for(let p=0;p<20;p++){let y=p/20*Math.PI*2,m=Math.cos(y)*(c.rx+Kt(-.2,.9)),_=Math.sin(y)*(c.rz+Kt(-.2,.9));if(X(h,xe(Kt(.9,1.7),10),n,m,.05,_,!1).scale.set(1.4,.35,1.2),Math.cos(y)*c.dockDir<.35&&p%2===0){let b=Math.cos(y)*(c.rx+Kt(1.8,3.6)),S=Math.sin(y)*(c.rz+Kt(1.8,3.6)),v=Kt(2.8,4.4);X(h,jt(.16,.24,1.2,8),r,b,.55,S,!1),X(h,On(v*.36,v*.72,10),s,b,1.2+v*.25,S,!1),X(h,On(v*.28,v*.52,10),s,b,1.6+v*.48,S,!1),X(h,On(v*.24,v*.28,10),n,b,1.78+v*.56,S,!1)}}let f=c.dockDir*(c.rx-1.8);X(h,Oe(4.2,.14,1.7),o,f,.18,0,!1);for(let p of[-.68,.68])X(h,jt(.1,.12,.65,8),o,f-c.dockDir*1.8,.32,p,!1);let d=f-c.dockDir*1.7;X(h,jt(.06,.08,1.15,8),o,d,.75,.72,!1),X(h,xe(.12,8),a,d,1.38,.72,!1),Ve(h,"#ffd678",1.8,d,1.38,.72,.52),i.add(h)}return i}var Wo=200;function Ct(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.applyMatrix4(new re().compose(new I(...e),new hn().setFromEuler(new Wn(...s)),new I(...n)));let o=new yt(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Ae(l,3)),r}var ye=(i,t=24)=>new Qe(i,t,Math.round(t*.8)),Ns=(i,t,e,n=20)=>new $e(i,t,e,n),Li=(i,t,e=30)=>new de(i,t,14,e),Jn=(i,t,e)=>new un(i,t,e),Vo=[Math.PI/2,0,0],Ir="#d41727",x1="#a30f1c",ci="#fdfbf7",Us="#f7f4ee",zh="#1b1411",Hh="#f7c29e";function y1(){let i=[Ct(ye(.37,22),Ir,[0,.72,0],[1,1.06,.94]),Ct(Ns(.32,.4,.24),Ir,[0,.56,0]),Ct(Li(.38,.056),ci,[0,.45,0],[1,.93,1],Vo),Ct(Li(.36,.044),zh,[0,.65,0],[1,.93,1.28],Vo),Ct(Ns(.048,.048,.36),ci,[0,.85,.328],[1,1,.5],[-.3,0,0]),Ct(Li(.195,.056),ci,[0,1.04,0],[1,1,1],Vo)];for(let o=0;o<14;o++){let a=o/14*Math.PI*2;i.push(Ct(ye(.072,10),Us,[Math.cos(a)*.38,.45,Math.sin(a)*.35],[1,.82,1]))}for(let o=0;o<10;o++){let a=o/10*Math.PI*2;i.push(Ct(ye(.056,10),Us,[Math.cos(a)*.19,1.03,Math.sin(a)*.19],[1,.8,1]))}let t=[Ct(Jn(.15,.025,.03),"#ffd56b",[0,.705,.375]),Ct(Jn(.15,.025,.03),"#ffd56b",[0,.595,.375]),Ct(Jn(.028,.13,.03),"#ffd56b",[-.062,.65,.375]),Ct(Jn(.028,.13,.03),"#ffd56b",[.062,.65,.375]),Ct(Jn(.045,.022,.032),"#ffe89e",[-.02,.65,.38]),Ct(ye(.045,10),"#ffd56b",[0,.94,.345]),Ct(ye(.045,10),"#ffd56b",[0,.82,.365]),Ct(ye(.045,10),"#ffd56b",[0,.53,.378]),Ct(Jn(.11,.025,.025),"#ffd56b",[-.2,.56,.33],[1,1,1],[0,-.42,0]),Ct(Jn(.11,.025,.025),"#ffd56b",[.2,.56,.33],[1,1,1],[0,.42,0])],e=[Ct(ye(.255,22),Hh,[0,1.24,0]),Ct(ye(.175,18),ci,[0,1.07,.145],[1.18,1.06,.72]),Ct(ye(.11,14),Us,[-.145,1.12,.145]),Ct(ye(.11,14),Us,[.145,1.12,.145]),Ct(ye(.095,14),ci,[0,.93,.195]),Ct(ye(.075,12),Us,[-.085,.98,.18]),Ct(ye(.075,12),Us,[.085,.98,.18]),Ct(ye(.07,14),ci,[-.068,1.165,.252],[1.4,.62,.72],[0,0,.28]),Ct(ye(.07,14),ci,[.068,1.165,.252],[1.4,.62,.72],[0,0,-.28]),Ct(ye(.052,14),"#eb7e70",[0,1.215,.272]),Ct(ye(.015,8),"#ffd4cc",[.014,1.23,.315]),Ct(ye(.048,12),"#f48f88",[-.148,1.215,.195],[1,.78,.5]),Ct(ye(.048,12),"#f48f88",[.148,1.215,.195],[1,.78,.5]),Ct(ye(.042,10),Hh,[-.25,1.24,.01],[.7,1.1,.8]),Ct(ye(.042,10),Hh,[.25,1.24,.01],[.7,1.1,.8]),Ct(ye(.155,18),ci,[0,1.19,-.14],[1.55,1,.9]),Ct(Li(.22,.056),ci,[0,1.37,-.01],[1,1,1],[Math.PI/2-.12,0,0]),Ct(new ai(.225,.27,24),Ir,[0,1.5,-.03],[1,1,1],[-.12,0,-.08]),Ct(new ai(.115,.27,20),Ir,[.09,1.62,-.06],[1,1,1],[0,0,-1.2]),Ct(ye(.078,16),ci,[.225,1.6,-.06]),Ct(ye(.032,10),"#1f6b45",[-.17,1.4,.16],[1.6,.6,.9],[.2,0,.4]),Ct(ye(.032,10),"#277d52",[-.13,1.43,.17],[1.6,.6,.9],[.2,0,-.3]),Ct(ye(.02,8),"#e63946",[-.15,1.41,.195]),Ct(ye(.018,8),"#e63946",[-.125,1.39,.2]),Ct(Li(.052,.009,16),"#f2cb79",[-.085,1.27,.26]),Ct(Li(.052,.009,16),"#f2cb79",[.085,1.27,.26]),Ct(Jn(.07,.012,.012),"#f2cb79",[0,1.275,.265])];for(let o=0;o<12;o++){let a=o/12*Math.PI*2;e.push(Ct(ye(.052,10),Us,[Math.cos(a)*.22,1.37+Math.sin(a)*.02,Math.sin(a)*.22-.01]))}for(let o of[-.085,.085])e.push(Ct(ye(.038,12),"#1d1410",[o,1.275,.232]),Ct(ye(.013,8),"#ffffff",[o+.012,1.292,.267]),Ct(ye(.008,6),"#ffffff",[o-.01,1.268,.264]),Ct(ye(.044,12),ci,[o,1.334,.226],[1.35,.45,.62]));let n=[Ct(ye(.115,14),Ir),Ct(Ns(.088,.098,.3,14),Ir,[0,-.15,0]),Ct(Li(.088,.04,20),ci,[0,-.3,0],[1,1,1],Vo),Ct(ye(.085,14),"#1f6b45",[0,-.38,.01],[.95,1.15,1.05]),Ct(ye(.038,10),"#277d52",[.06,-.36,.05],[1,1.3,.9],[0,0,-.5])],s=[Ct(Ns(.112,.092,.24,14),x1,[0,-.11,0]),Ct(Li(.102,.026,18),"#4f3726",[0,-.22,0],[1,1,1],Vo),Ct(Ns(.1,.108,.16,16),zh,[0,-.29,0]),Ct(ye(.112,16),zh,[0,-.36,.055],[1,.62,1.52]),Ct(Jn(.06,.04,.02),"#f2cb79",[0,-.31,.112]),Ct(Jn(.15,.026,.24),"#2b221e",[0,-.405,.05])],r=[Ct(ye(.32,18),"#955f32",[0,0,0],[1,1.14,.94]),Ct(Ns(.08,.13,.16,14),"#955f32",[.06,.34,0],[1,1,1],[0,0,-.35]),Ct(Li(.095,.024,20),"#e8ba58",[.05,.32,0],[1,1,1],[Math.PI/2,-.35,0]),Ct(Jn(.15,.15,.15),"#1f7a4c",[.09,.44,0],[1,1,1],[.4,.5,.2]),Ct(Jn(.16,.035,.16),"#ffd56b",[.09,.44,0],[1,1,1],[.4,.5,.2]),Ct(Jn(.12,.12,.12),"#d62828",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),Ct(Jn(.13,.03,.13),"#ffd56b",[-.07,.43,.06],[1,1,1],[-.3,.2,.4]),Ct(Ns(.022,.022,.2,10),"#ffffff",[-.01,.48,-.06],[1,1,1],[.2,0,.3]),Ct(Li(.045,.018,14),"#e63946",[.02,.58,-.04],[1,1,1],[.2,0,.3])];return{torso:i,buckle:t,head:e,arm:n,leg:s,sack:r}}function Ld(i){let t=Ne?new ge({vertexColors:!0,roughness:.56,metalness:.04}):new tn({vertexColors:!0,roughness:.56,sheen:.85,sheenRoughness:.42,sheenColor:new yt("#ffe0d6")}),e=Ne?new ge({vertexColors:!0,roughness:.18,metalness:.9,envMapIntensity:1.7}):new tn({vertexColors:!0,roughness:.14,metalness:.94,clearcoat:1,clearcoatRoughness:.06}),n=y1(),s={};for(let[u,f]of Object.entries(n)){let d=u==="arm"||u==="leg"?2:1,p=new Je(yi(f),u==="buckle"?e:t,Wo*d);p.castShadow=u!=="buckle",p.receiveShadow=!1,p.frustumCulled=!1,i.add(p),s[u]=p}let r=(u,f=0,d=0,p=0)=>{let y=new Ie;return y.position.set(f,d,p),u.add(y),y},o=new Ie,a=r(o),l={root:o,body:a,head:r(a),armL:r(a,-.34,.95,0),armR:r(a,.34,.95,0),legL:r(a,-.14,.42,0),legR:r(a,.14,.42,0),sack:r(a,-.1,.82,-.4)};function c(u,f,d){let p=f.moving?Math.sin(f.walkPhase):0,y=f.moving?Math.cos(f.walkPhase):0,m=f.vanishing?1-f.vanishTimer/1.1:0,_=f.size*f.visible;f.vanishing&&(_*=m<.3?1+m:Math.max(0,1.3*(1-(m-.3)/.7)));let b=f.jumpTimer>0?Math.abs(Math.sin(f.jumpTimer*Math.PI*3))*.38:0,S=f.y||0;if(a.rotation.set(0,0,0),a.scale.set(1,1,1),l.head.rotation.set(0,0,0),l.sack.rotation.set(0,0,0),o.position.set(f.x,S+b+m*1.6,f.z),o.rotation.y=f.yaw+m*9,o.scale.setScalar(_),f.climbing){let v=Math.sin(f.walkPhase*1.25);a.position.y=Math.abs(v)*.08,a.rotation.set(.22,0,v*.08),l.head.rotation.set(-.18,v*.1,0),l.legL.rotation.x=Math.max(-.2,v*.95),l.legR.rotation.x=Math.max(-.2,-v*.95),l.armL.rotation.set(-1.35+v*.55,0,-.35),l.armR.rotation.set(-1.35-v*.55,0,.35),l.sack.position.y=.84,l.sack.rotation.set(-.15,0,v*.14)}else{let v=f.moving?.65:0;a.position.y=f.moving?Math.abs(y)*.075:Math.sin(d*2.2+u)*.014,a.rotation.set(f.moving?.06:0,0,p*.06),l.head.rotation.set(f.moving?-.02:Math.sin(d*1.5+u)*.04,f.moving?0:Math.sin(d*.9+u*2)*.16,-p*.04),l.legL.rotation.x=p*v,l.legR.rotation.x=-p*v,l.armL.rotation.set(-p*.58,0,-.24),f.waveTimer>0?l.armR.rotation.set(0,0,2.42+Math.sin(d*11)*.34):l.armR.rotation.set(p*.58,0,.24),l.sack.position.y=.82+(f.moving?Math.abs(p)*.07:0),l.sack.rotation.z=p*.12}o.updateMatrixWorld(!0),s.torso.setMatrixAt(u,a.matrixWorld),s.buckle.setMatrixAt(u,a.matrixWorld),s.head.setMatrixAt(u,l.head.matrixWorld),s.arm.setMatrixAt(u*2,l.armL.matrixWorld),s.arm.setMatrixAt(u*2+1,l.armR.matrixWorld),s.leg.setMatrixAt(u*2,l.legL.matrixWorld),s.leg.setMatrixAt(u*2+1,l.legR.matrixWorld),s.sack.setMatrixAt(u,l.sack.matrixWorld)}function h(u){for(let[f,d]of Object.entries(s))d.count=u*(f==="arm"||f==="leg"?2:1),d.instanceMatrix.needsUpdate=!0}return{pose:c,commit:h}}var Dd=311,Lr=(i=0,t=1)=>i+(Dd=Dd*16807%2147483647)/2147483647*(t-i),oc=2;function M1(){return en(2048,2048,(i,t,e)=>{let n=t/2,s=e/2,r=t/61;i.clearRect(0,0,t,e),i.lineCap="round";let o=[{R:8.6,A:1.5,n:3,ph:.4,a0:.15,a1:2.9,wd:1.5},{R:8.6,A:1.5,n:3,ph:.4,a0:3.5,a1:6,wd:1.5},{R:15.2,A:2.2,n:4,ph:1.7,a0:.5,a1:3.4,wd:1.9},{R:15.2,A:2.2,n:4,ph:1.7,a0:3.9,a1:6.1,wd:1.9},{R:21.6,A:2.6,n:5,ph:2.6,a0:0,a1:2.4,wd:2.2},{R:21.6,A:2.6,n:5,ph:2.6,a0:2.9,a1:5.4,wd:2.2}],a=(l,c)=>{i.beginPath();for(let h=0;h<=160;h++){let u=l.a0+h/160*(l.a1-l.a0),f=(l.R+Math.sin(u*l.n+l.ph)*l.A+c)*r,d=n+Math.cos(u)*f,p=s+Math.sin(u)*f;h?i.lineTo(d,p):i.moveTo(d,p)}};for(let l of o){i.shadowColor="rgba(0,0,0,.55)",i.shadowBlur=Ne?0:14,i.strokeStyle="rgba(18,22,48,.78)",i.lineWidth=l.wd*2*r,a(l,0),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(190,205,240,.18)",i.lineWidth=1.4;for(let c=-.6;c<=.6;c+=.3)a(l,c*l.wd),i.stroke();i.shadowColor="#ffd27a",i.shadowBlur=Ne?0:10,i.strokeStyle="rgba(255,221,140,.95)",i.lineWidth=5,a(l,l.wd),i.stroke(),a(l,-l.wd),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,240,200,.5)",i.lineWidth=1.6,a(l,l.wd*.82),i.stroke(),a(l,-l.wd*.82),i.stroke(),i.fillStyle="rgba(255,226,150,.9)";for(let c=0;c<=38;c++){let h=l.a0+c/38*(l.a1-l.a0),u=(l.R+Math.sin(h*l.n+l.ph)*l.A)*r;i.beginPath(),i.arc(n+Math.cos(h)*u,s+Math.sin(h)*u,3.2,0,6.283),i.fill()}}})}function v1(){return en(1024,1024,(i,t,e)=>{let n=t/2,s=e/2;i.clearRect(0,0,t,e),i.shadowColor="#ffd47a",i.shadowBlur=Ne?0:8,i.strokeStyle="rgba(255,226,150,.95)";for(let[o,a]of[[470,4],[430,2],[330,3],[210,2]])i.lineWidth=a,i.beginPath(),i.arc(n,s,o,0,6.283),i.stroke();for(let o=0;o<120;o++){let a=o/120*6.283,l=o%10===0,c=o%5===0,h=l?392:c?410:420;i.lineWidth=l?4:2,i.beginPath(),i.moveTo(n+Math.cos(a)*h,s+Math.sin(a)*h),i.lineTo(n+Math.cos(a)*430,s+Math.sin(a)*430),i.stroke()}i.fillStyle="rgba(255,240,190,.95)";let r=(o,a,l,c)=>{i.beginPath();for(let h=0;h<8;h++){let u=h/8*6.283-1.5708,f=h%2?c:l;i.lineTo(o+Math.cos(u)*f,a+Math.sin(u)*f)}i.closePath(),i.fill()};for(let o=0;o<12;o++){let a=o/12*6.283;r(n+Math.cos(a)*270,s+Math.sin(a)*270,o%3?14:24,4)}i.lineWidth=1.6,i.strokeStyle="rgba(255,226,150,.6)";for(let o=0;o<6;o++){let a=o/6*3.1416;i.beginPath(),i.moveTo(n+Math.cos(a)*330,s+Math.sin(a)*330),i.lineTo(n-Math.cos(a)*330,s-Math.sin(a)*330),i.stroke()}i.beginPath();for(let o=0;o<6;o++){let a=o/6*6.283;i.lineTo(n+Math.cos(a)*210,s+Math.sin(a)*210)}i.closePath(),i.stroke(),r(n,s,60,12)},!0)}function kh(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i*3);for(let u=0;u<i;u++){let f=t(u);r.set([f.x,f.y,f.z],u*3),o[u]=Lr();let d=new yt(typeof e=="function"?e(u):e);a.set([d.r,d.g,d.b],u*3)}let l=new De;l.setAttribute("position",new Ae(r,3)),l.setAttribute("seed",new Ae(o,1)),l.setAttribute("col",new Ae(a,3));let c=new an({transparent:!0,depthWrite:!1,blending:dn,uniforms:{...s,map:{value:Ds},size:{value:n},px:{value:520}},vertexShader:`attribute float seed; attribute vec3 col; uniform float time,size,px; varying float a; varying vec3 c;
      void main(){ c=col; a=.35+.65*pow(.5+.5*sin(time*(1.2+seed*2.6)+seed*50.),2.);
      vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*(.6+.7*a)*px/-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:"uniform sampler2D map; varying float a; varying vec3 c; void main(){ gl_FragColor=vec4(c*a*1.6,1.)*texture2D(map,gl_PointCoord).a; }"}),h=new os(l,c);return h.frustumCulled=!1,h}function Nd(i){let t=new zt;i.add(t);let e={value:0},n={time:e},s=new he({color:new yt("#ffd574").multiplyScalar(2.2)}),r=new ge({color:"#e6ecf8",roughness:.28,metalness:.15}),o=M1(),a=new Wt(new Qn(30.5,72),new ge({map:o,emissiveMap:o,emissive:"#ffffff",emissiveIntensity:.22,transparent:!0,depthWrite:!1,roughness:.16,metalness:.25,envMapIntensity:1.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.rotation.x=-Math.PI/2,a.position.set(0,.022,oc),a.receiveShadow=!0,t.add(a);let l=new Wt(new fn(15,15),new he({map:v1(),transparent:!0,opacity:.4,depthWrite:!1,blending:dn,polygonOffset:!0,polygonOffsetFactor:-3}));l.rotation.x=-Math.PI/2,l.position.set(0,.04,oc+1.5),t.add(l);let c=30,h=29.2,u=new Je(new $e(.1,.16,1.5,10),r,c),f=new Je(new $e(.17,.17,.07,12),new ge({color:"#ffd478",metalness:.9,roughness:.2}),c),d=new Je(new Qe(.2,14,10),s,c),p=new Je(new de(.18,.055,8,16),new ge({color:"#1d633d",roughness:.72}),c),y=new Je(new Qe(.05,8,6),new ge({color:"#d62828",roughness:.4}),c),m=new re,_=new re().makeRotationX(Math.PI/2),b=[];for(let M=0;M<c;M++){let R=M/c*Math.PI*2,w=Math.cos(R)*h,L=oc+Math.sin(R)*h;b.push(new I(w,1.5,L)),u.setMatrixAt(M,m.makeTranslation(w,.75,L)),f.setMatrixAt(M,m.makeTranslation(w,1.28,L)),d.setMatrixAt(M,m.makeTranslation(w,1.68,L)),p.setMatrixAt(M,m.makeTranslation(w,1.44,L).multiply(_)),y.setMatrixAt(M,m.makeTranslation(w-Math.cos(R)*.22,1.44,L-Math.sin(R)*.22))}t.add(u,f,d,p,y),u.castShadow=!0;let S=new rs({color:"#ffe2a0",transparent:!0,opacity:.55}),v=[],A=[];for(let M=0;M<c;M++){let R=b[M],w=b[(M+1)%c],L=null;for(let D=0;D<=14;D++){let U=D/14,C=R.clone().lerp(w,U);C.y=1.6-Math.sin(U*Math.PI)*.55,L&&A.push(L,C),L=C,D%2===1&&v.push(C)}}t.add(new oo(new De().setFromPoints(A),S));let x=["#ffd88a","#fff4d8","#ffa8c4","#9fe8ff"];t.add(kh(v.length,M=>v[M],M=>x[M%4],.5,n));for(let M=0;M<c;M+=3)Ve(t,"#ffcf7a",2.4,b[M].x,1.68,b[M].z,.35);t.add(kh(Mi?80:Ne?220:650,()=>{let M=Lr(0,6.283),R=Math.sqrt(Lr())*28;return new I(Math.cos(M)*R,.07,oc+Math.sin(M)*R)},M=>M%3?"#ffe9b0":"#bfe6ff",.22,n));let g=kh(Mi?24:Ne?48:120,()=>new I(Lr(-9,9),Lr(1,15),-10.8+Lr(-5,5)),"#ffe08a",.34,n);return t.add(g),{group:t,update(M){e.value=M,l.rotation.z=M*.05,g.position.y=Math.sin(M*.6)*.35}}}var Ud=409,Di=(i=0,t=1)=>i+(Ud=Ud*16807%2147483647)/2147483647*(t-i),oe=(i,t,e)=>new I(i,t,e);function H(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new re().compose(new I(...e),new hn().setFromEuler(new Wn(...s)),new I(...n)));let o=new yt(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Ae(l,3)),r}var Dt=(i,t,e)=>new un(i,t,e),ne=(i,t=18)=>new Qe(i,t,Math.round(t*.8)),fe=(i,t,e,n=16)=>new $e(i,t,e,n),nn=(i,t,e=16)=>new ai(i,t,e),si=(i,t,e=24)=>new de(i,t,10,e),bn=Ne?new ge({vertexColors:!0,roughness:.64,metalness:.04}):new tn({vertexColors:!0,roughness:.64,metalness:.04,sheen:.48,sheenRoughness:.6,sheenColor:new yt("#fff6eb"),bumpMap:vi,bumpScale:.014}),Ki=Ne?new ge({vertexColors:!0,roughness:.46,metalness:.02}):new tn({vertexColors:!0,roughness:.46,metalness:.02,sheen:.9,sheenRoughness:.35,sheenColor:new yt("#e8f4ff"),bumpMap:vi,bumpScale:.02}),ln=Ne?new ge({vertexColors:!0,roughness:.18,metalness:.82,envMapIntensity:1.7}):new tn({vertexColors:!0,roughness:.16,metalness:.82,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.8}),Xn=new he({vertexColors:!0});function cn(i,t,e=!0){for(let[n,s]of t){if(!s.length)continue;let r=new Wt(yi(s),n);r.castShadow=e&&n!==Xn,r.receiveShadow=n!==Xn,i.add(r)}}function ps(i,t,e,n,s,r,o,a,l,c,h=0){let u=[0,h,0];i.push(H(Dt(r,o,a),l,[e,n+o/2,s],[1,1,1],u)),i.push(H(Dt(r*1.04,o*.18,a*1.04),l,[e,n+o*.92,s],[1,1,1],u)),t.push(H(Dt(r*1.06,o*1.04,a*.16),c,[e,n+o/2,s],[1,1,1],u),H(Dt(r*.16,o*1.04,a*1.06),c,[e,n+o/2,s],[1,1,1],u),H(si(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e-r*.09,n+o+.04,s],[1,1,1],[.4,h,.35]),H(si(Math.min(r,a)*.16,Math.min(r,a)*.045,10),c,[e+r*.09,n+o+.04,s],[1,1,1],[.4,h,-.35]))}function Gh(i,t,e,n,s,r=.32,o=0){let a=[0,o,0];i.push(H(si(r,r*.28,14),"#1f683e",[e,n,s],[1,1,1],a));for(let h=0;h<6;h++){let u=h/6*Math.PI*2,f=Math.cos(o)*Math.cos(u)*r,d=-Math.sin(o)*Math.cos(u)*r;t.push(H(ne(r*.14,8),h%2?"#ffd468":"#e63946",[e+f,n+Math.sin(u)*r,s+d]))}let l=e+Math.sin(o)*r*.25,c=s+Math.cos(o)*r*.25;i.push(H(ne(r*.22,8),"#d62828",[l,n-r*.85,c],[1.4,.8,.7],a))}function zd(i,t,e,n,s,r,o,a=.28){for(let l=0;l<=o;l++){let c=l/o,h=a*Di(.55,1.25);i.push(H(nn(.045,h,6),"#d8f3ff",[Fe.lerp(t,s,c),e-h*.5,Fe.lerp(n,r,c)],[1,1,1],[Math.PI,0,0]))}}function Fd(i){let{w:t,h:e,d:n,wallCol:s,roofCol:r,trimCol:o,awningCol:a,signLabel:l,hasChimney:c=!0}=i,h=new zt,u=[],f=[],d=[],p=[];u.push(H(Dt(t+.36,.5,n+.36),"#5d6584",[0,.25,0])),f.push(H(ne(.45,10),"#eef6ff",[t*.42,.2,n*.54],[1.6,.45,.75])),f.push(H(ne(.4,10),"#eef6ff",[-t*.4,.18,n*.54],[1.4,.42,.7])),u.push(H(Dt(t,e,n),s,[0,.5+e/2,0]));for(let M of[-1,1])u.push(H(fe(.11,.11,e+.05,10),o,[M*(t/2),.5+e/2,n/2])),u.push(H(fe(.11,.11,e+.05,10),o,[M*(t/2),.5+e/2,-n/2])),u.push(H(Dt(.12,1.35,.08),o,[M*t*.25,.5+e*.76,n/2+.02],[1,1,1],[0,0,M*.68]));u.push(H(Dt(t+.16,.16,n+.16),o,[0,.5+e*.52,0]));let y=t*.62,m=.5+e,_=Math.hypot(t*.56,y),b=Math.atan2(y,t*.5);for(let M of[-1,1]){let R=M*(t*.28),w=m+y*.48;u.push(H(Dt(_,.2,n+.55),r,[R,w,0],[1,1,1],[0,0,-M*b])),f.push(H(Dt(_*.96,.22,n+.62),"#f4f9ff",[R,w+.14,0],[1,1,1],[0,0,-M*b])),f.push(H(ne(.32,10),"#f4f9ff",[M*(t*.52),m-.04,0],[.9,.55,n*1.55]))}u.push(H(nn(t*.68,y,4),s,[0,m+y*.46,0],[1.02,1,n/(t*.92)],[0,Math.PI/4,0])),zd(f,-t*.52,m-.1,n*.56,t*.52,n*.56,7,.26),u.push(H(Dt(1.15,.95,1.15),s,[0,m+y*.42,n*.26])),f.push(H(nn(.9,.65,4),"#f4f9ff",[0,m+y*.42+.72,n*.26],[1,1,1],[0,Math.PI/4,0])),p.push(H(Dt(.62,.56,.08),"#ffdf8c",[0,m+y*.42,n*.26+.58])),u.push(H(Dt(.95,1.45,.16),"#543222",[-t*.24,1.22,n/2+.04])),u.push(H(fe(.47,.47,.16,12),"#543222",[-t*.24,1.95,n/2+.04],[1,1,1],[Math.PI/2,0,0])),d.push(H(ne(.065,8),"#ffd875",[-t*.24+.28,1.24,n/2+.14])),Gh(u,d,-t*.24,1.56,n/2+.16,.26,0),u.push(H(Dt(.16,.06,.2),o,[-t*.24-.62,1.92,n/2+.12])),p.push(H(ne(.09,10),"#ffe394",[-t*.24-.62,1.8,n/2+.2])),u.push(H(Dt(.85,.04,.42),"#9e2a2b",[-t*.24,.52,n/2+.28])),ps(u,d,-t*.24+.48,.5,n/2+.34,.3,.24,.28,"#1f7a4c","#ffd468",.2);let S=Math.min(1.5,t*.36);p.push(H(Dt(S,1.05,.1),"#ffe296",[t*.2,1.4,n/2+.03])),u.push(H(Dt(S+.18,.1,.2),o,[t*.2,1.95,n/2+.06]),H(Dt(S+.2,.22,.3),"#6b4228",[t*.2,.85,n/2+.14]),H(Dt(.08,1.05,.12),o,[t*.2,1.4,n/2+.06])),f.push(H(ne(.18,8),"#f4f9ff",[t*.2,1,n/2+.22],[S*2.2,.55,.7]));for(let M=-1;M<=1;M++)u.push(H(ne(.11,8),"#1f683e",[t*.2+M*.32,1.03,n/2+.22])),d.push(H(ne(.05,6),"#e63946",[t*.2+M*.32,1.1,n/2+.25]));let v=t*.86,A=7;for(let M=0;M<A;M++){let R=M%2===0?a:"#fff6ea",w=-v/2+(M+.5)/A*v;u.push(H(Dt(v/A,.12,.78),R,[w,2.34,n/2+.32],[1,1,1],[.34,0,0])),u.push(H(ne(v/(A*2),8),R,[w,2.18,n/2+.68],[1,.8,.5]))}let x=.5+e*.75;for(let M of[-1,1]){let R=M*(t*.25);p.push(H(Dt(.76,.88,.08),"#ffe59e",[R,x,n/2+.03])),u.push(H(Dt(.07,.88,.12),o,[R,x,n/2+.05]),H(Dt(.76,.07,.12),o,[R,x,n/2+.05]),H(Dt(.22,.9,.1),r,[R-.5,x,n/2+.04]),H(Dt(.22,.9,.1),r,[R+.5,x,n/2+.04])),f.push(H(Dt(.88,.12,.22),"#f4f9ff",[R,x-.46,n/2+.1]))}if(l){let M=en(512,160,(w,L,D)=>{w.fillStyle="#2b1610",w.fillRect(0,0,L,D),w.strokeStyle="#ffd574",w.lineWidth=8,w.strokeRect(10,10,L-20,D-20),w.fillStyle="#fff4d2",w.textAlign="center",w.textBaseline="middle",w.font='700 48px "Outfit", system-ui, sans-serif',w.fillText(l,L/2,D/2)}),R=new Wt(Dt(1.9,.58,.1),new he({map:M}));R.position.set(0,2.75,n/2+.12),h.add(R)}let g=null;if(c){let M=t*.28,R=-n*.18,w=m+y*.65;u.push(H(Dt(.68,1.5,.68),"#736578",[M,w,R])),u.push(H(Dt(.82,.18,.82),"#584d5e",[M,w+.78,R])),f.push(H(ne(.4,10),"#f4f9ff",[M,w+.9,R],[1.1,.35,1.1])),g=oe(M,w+1,R)}return cn(h,[[bn,u],[Ki,f],[ln,d],[Xn,p]]),Ve(h,"#ffd480",4.2,0,2,n/2+1.1,.22),{group:h,chimneyTop:g}}function S1(){let i=new zt,t=[],e=[],n=[],s=[];t.push(H(Dt(3.4,.7,3.4),"#5b6484",[0,.35,0])),t.push(H(Dt(2.7,5.2,2.7),"#e3cfb4",[0,3.3,0]));for(let[u,f]of[[-1.35,-1.35],[1.35,-1.35],[-1.35,1.35],[1.35,1.35]])t.push(H(Dt(.28,5.3,.28),"#5a3928",[u,3.3,f]));t.push(H(Dt(3,.28,3),"#5a3928",[0,6,0])),e.push(H(Dt(3.08,.16,3.08),"#f4f9ff",[0,6.18,0]));for(let[u,f]of[[-1.05,-1.05],[1.05,-1.05],[-1.05,1.05],[1.05,1.05]])t.push(H(fe(.16,.18,2.1,12),"#5a3928",[u,7.25,f])),t.push(H(nn(.24,.65,4),"#736578",[u*1.28,6.55,f*1.28],[1,1,1],[0,Math.PI/4,0])),n.push(H(ne(.08,10),"#ffd468",[u*1.28,6.92,f*1.28]));t.push(H(nn(2.15,3.6,4),"#9e2a2b",[0,10,0],[1,1,1],[0,Math.PI/4,0])),e.push(H(nn(2.22,1.4,4),"#f4f9ff",[0,10.95,0],[1,1,1],[0,Math.PI/4,0])),n.push(H(fe(.06,.09,.9,8),"#ffd56b",[0,12.1,0])),s.push(H(ne(.32,10),"#ffe394",[0,7.6,0]));let r=new Wt(H(nn(.45,.72,14),"#ffd369",[0,-.35,0]),ln);r.position.set(0,7.95,0),i.add(r);let o=new Wt(H(new ei(.42,0),"#ffe48f",[0,0,0],[1,1.25,.45]),Xn);o.position.set(0,12.65,0),i.add(o);let a=en(256,256,(u,f,d)=>{u.fillStyle="#fff7df",u.beginPath(),u.arc(f/2,d/2,118,0,Math.PI*2),u.fill(),u.strokeStyle="#5a3928",u.lineWidth=10,u.stroke(),u.fillStyle="#2b1b12";for(let p=0;p<12;p++){let y=p/12*Math.PI*2;u.beginPath(),u.arc(f/2+Math.cos(y)*92,d/2+Math.sin(y)*92,p%3===0?7:4,0,Math.PI*2),u.fill()}}),l=new he({map:a});for(let[u,f,d,p]of[[0,4.7,1.38,0],[1.38,4.7,0,Math.PI/2],[-1.38,4.7,0,-Math.PI/2]]){let y=new Wt(new Qn(.86,24),l);y.position.set(u,f,d),y.rotation.y=p,i.add(y),n.push(H(si(.88,.08,20),"#ffd369",[u,f,d],[1,1,1],[0,p,0]))}let c=new Wt(Dt(.05,.62,.04),new he({color:"#2b1b12"}));c.geometry.translate(0,.25,0),c.position.set(0,4.7,1.4);let h=new Wt(Dt(.07,.42,.04),new he({color:"#5a3928"}));return h.geometry.translate(0,.16,0),h.position.set(0,4.7,1.395),h.rotation.z=.85,i.add(c,h),s.push(H(Dt(.82,1.3,.08),"#ffe08c",[0,2,1.36])),Gh(t,n,0,3.25,1.42,.34,0),cn(i,[[bn,t],[Ki,e],[ln,n],[Xn,s]]),Ve(i,"#ffd478",5.5,0,7.6,0,.38),{group:i,bell:r,star:o,handMin:c}}function Od(i){let t=new zt,e=[],n=[],s=[],r=[];e.push(H(Dt(3,.95,1.75),"#6b4228",[0,.48,0]),H(Dt(3.16,.14,1.96),"#8c5838",[0,.98,.06]));for(let d of[-1.36,1.36]){e.push(H(fe(.09,.1,2.55,12),"#d62828",[d,1.35,.72]));for(let p=0;p<4;p++)e.push(H(fe(.098,.098,.14,12),"#fff8f0",[d,.6+p*.52,.72]));e.push(H(fe(.09,.1,2.45,12),"#5a3520",[d,1.3,-.72]))}s.push(H(ne(.11,10),"#ffd468",[-1.52,3.05,0])),s.push(H(ne(.11,10),"#ffd468",[1.52,3.05,0])),e.push(H(Dt(2.9,1.6,.12),"#51301d",[0,1.8,-.75]));let o=i==="cocoa"?"#c92a2a":"#1f7a4c";for(let d=0;d<8;d++){let p=d%2===0?o:"#fff5e4",y=-1.5+(d+.5)*(3/8);e.push(H(Dt(3/8,.14,1.3),p,[y,2.75,.45],[1,1,1],[.35,0,0])),e.push(H(Dt(3/8,.14,1.2),p,[y,2.72,-.45],[1,1,1],[-.35,0,0]))}n.push(H(ne(.45,10),"#f4f9ff",[0,3.05,0],[3.6,.45,1.2])),zd(n,-1.45,2.45,.95,1.45,.95,6,.22),e.push(H(fe(.09,.09,2.9,10),"#1c633b",[0,2.38,.82],[1,1,1],[0,0,Math.PI/2]));for(let d=0;d<7;d++){let p=-1.2+d*.4;r.push(H(ne(.065,8),d%2?"#ffd875":"#ff9fb8",[p,2.3,.88]))}let a=i==="cocoa"?"HOT COCOA":"TOYS & GIFTS",l=en(512,128,(d,p,y)=>{d.fillStyle="#2b1610",d.fillRect(0,0,p,y),d.strokeStyle="#ffd574",d.lineWidth=7,d.strokeRect(8,8,p-16,y-16),d.fillStyle="#fff5dc",d.textAlign="center",d.textBaseline="middle",d.font='700 44px "Outfit", system-ui, sans-serif',d.fillText(a,p/2,y/2)}),c=new Wt(Dt(1.9,.46,.08),new he({map:l}));if(c.position.set(0,2.95,.56),t.add(c),i==="cocoa"){for(let[d,p,y]of[[-.85,.3,"#d62828"],[-.52,.42,"#1f7a4c"],[-.2,.26,"#d62828"]])e.push(H(fe(.085,.075,.16,10),y,[d,1.13,p])),n.push(H(ne(.075,8),"#fffaf2",[d,1.22,p],[1,.75,1]));e.push(H(Dt(.54,.36,.44),"#a65e2e",[.45,1.23,.3])),n.push(H(nn(.42,.34,4),"#fff8ee",[.45,1.54,.3],[1,1,1],[0,Math.PI/4,0])),r.push(H(Dt(.14,.18,.04),"#ffe08c",[.45,1.18,.53]));for(let d of[.95,1.18])s.push(H(fe(.08,.08,.26,10),"#ff6b6b",[d,1.18,.35])),s.push(H(ne(.075,8),"#ffd468",[d,1.32,.35]))}else e.push(H(fe(.08,.09,.28,10),"#d62828",[-.75,1.2,.32]),H(ne(.08,10),"#f6be9a",[-.75,1.38,.32]),H(fe(.09,.08,.16,10),"#1d1b2e",[-.75,1.5,.32])),e.push(H(fe(.14,.16,.1,12),"#6b4228",[.05,1.1,.35])),r.push(H(ne(.16,12),"#d8f5ff",[.05,1.26,.35])),e.push(H(Dt(.42,.18,.18),"#1f7a4c",[.85,1.14,.32])),e.push(H(fe(.07,.07,.22,10),"#d62828",[.92,1.26,.32],[1,1,1],[0,0,Math.PI/2])),s.push(H(fe(.04,.06,.14,8),"#ffd468",[1,1.35,.32]));ps(e,s,-1.78,0,.3,.56,.44,.52,"#d62828","#ffd468",.2),ps(e,s,-1.75,.44,.28,.38,.32,.38,"#1f7a4c","#ffe6a0",-.3),ps(e,s,1.76,0,.35,.5,.4,.48,"#2b6cb0","#ffd468",-.25);let h=new zt;h.position.set(1.18,2.34,.72);let u=[],f=[];return u.push(H(fe(.018,.018,.32,6),"#3a2a1e",[0,-.16,0])),f.push(H(ne(.11,10),"#ffe394",[0,-.36,0])),u.push(H(nn(.15,.12,8),"#3a2a1e",[0,-.26,0])),cn(h,[[bn,u],[Xn,f]],!1),t.add(h),cn(t,[[bn,e],[Ki,n],[ln,s],[Xn,r]]),Ve(t,"#ffd078",4.6,0,1.9,.5,.26),{group:t,lanternPivot:h}}function b1(i=1){let t=new zt;t.scale.setScalar(i);let e=[],n=[],s=[],r=[];e.push(H(fe(.95,1.05,.28,18),"#dce4f4",[0,.14,0])),e.push(H(fe(.28,.38,.9,10),"#5a3520",[0,.55,0]));let o=[[1.65,1.4,1.35],[1.38,1.25,2.05],[1.1,1.15,2.75],[.82,1,3.38],[.54,.85,3.92]],a=["#ff595e","#ffd166","#7fe2ff","#ff9ce6"];o.forEach(([u,f,d],p)=>{e.push(H(nn(u,f,14),p%2?"#195c3c":"#1e6b46",[0,d,0])),n.push(H(nn(u*.92,f*.35,14),"#f0f7ff",[0,d+f*.25,0]));let y=9-p;for(let m=0;m<y;m++){let _=m/y*Math.PI*2+p*.5,b=Math.cos(_)*u*.78,S=Math.sin(_)*u*.78,v=d-f*.24;s.push(H(ne(.095,8),a[(m+p)%a.length],[b,v,S])),m%2===0&&r.push(H(ne(.055,6),"#ffe69c",[b*1.06,v+.12,S*1.06]))}});let l=[];for(let u=0;u<=48;u++){let f=u/48,d=Fe.lerp(1.58,.22,f),p=f*Math.PI*8;l.push(oe(Math.cos(p)*d,.88+f*3.35,Math.sin(p)*d))}s.push(H(new gi(new qn(l),54,.032,6,!1),"#ffd468"));let c=new Wt(H(new ei(.32,0),"#ffe99e",[0,0,0],[1,1.3,.45]),Xn);c.position.set(0,4.52,0),t.add(c);let h=[[-1.25,0,.65,.48,.38,.46,"#d62828","#ffd468",.3],[1.18,0,.72,.44,.34,.44,"#2b6cb0","#fff2c6",-.4],[.2,0,1.25,.52,.36,.42,"#1f7a4c","#ffd468",.15],[-.52,0,1.24,.38,.3,.38,"#9c36b5","#ffe08c",-.25],[1.12,0,-.68,.46,.42,.46,"#e85d04","#fff4d6",.5]];for(let u of h)ps(e,s,...u);return cn(t,[[bn,e],[Ki,n],[ln,s],[Xn,r]]),Ve(t,"#ffe08a",4.6,0,4.5,0,.45),{group:t,star:c}}function E1(){let i=new zt,t=[],e=[],n=[];t.push(H(Dt(4.8,.5,3.6),"#4f597a",[0,.25,0]));for(let h of[-1.25,1.25])for(let u of[-1,1])e.push(H(fe(.14,.18,7.6,10),"#f2cb79",[u*1.45,3.6,h],[1,1,1],[0,0,-u*.38]));cn(i,[[bn,t],[ln,e]]);let s=new zt;s.position.set(0,6.9,0);let r=[],o=[],a=5;for(let h of[-.65,.65])r.push(H(si(a,.11,48),"#f2cb79",[0,0,h])),r.push(H(si(a*.65,.06,36),"#d62828",[0,0,h]));r.push(H(fe(.36,.36,1.8,16),"#f2cb79",[0,0,0],[1,1,1],[Math.PI/2,0,0]));let l=[],c=["#d62828","#1f7a4c","#2b6cb0","#9c36b5"];for(let h=0;h<10;h++){let u=h/10*Math.PI*2,f=Math.cos(u)*a,d=Math.sin(u)*a;for(let b of[-.65,.65])r.push(H(fe(.04,.04,a,6),"#f2cb79",[f*.5,d*.5,b],[1,1,1],[0,0,u-Math.PI/2])),o.push(H(ne(.11,8),h%2?"#ffe394":"#7fe2ff",[f,d,b*1.12]));let p=new zt;p.position.set(f,d,0);let y=[],m=[],_=[];m.push(H(fe(.03,.03,.4,6),"#f2cb79",[0,-.2,0])),y.push(H(Dt(.86,.62,.86),c[h%c.length],[0,-.68,0])),m.push(H(nn(.68,.38,4),"#f2cb79",[0,-.24,0],[1,1,1],[0,Math.PI/4,0])),_.push(H(Dt(.7,.24,.88),"#ffe394",[0,-.64,0])),cn(p,[[bn,y],[ln,m],[Xn,_]],!1),s.add(p),l.push(p)}return cn(s,[[ln,r],[Xn,o]],!1),i.add(s),{group:i,wheel:s,gondolas:l}}function T1(){let i=new zt,t=[],e=[],n=[],s=[];t.push(H(fe(2.45,2.6,.34,32),"#5a3520",[0,.17,0])),n.push(H(si(2.48,.06,32),"#f2cb79",[0,.34,0],[1,1,1],[Math.PI/2,0,0])),cn(i,[[bn,t],[ln,n]]);let r=new zt,o=[],a=[],l=[],c=[];l.push(H(fe(.32,.38,2.9,16),"#f2cb79",[0,1.78,0]));for(let u=0;u<12;u++){let f=u/12*Math.PI*2;o.push(H(nn(.75,1.35,6),u%2?"#c92a2a":"#fff5e4",[Math.cos(f)*1.35,3.45,Math.sin(f)*1.35],[1,1,1],[0,-f,0]))}o.push(H(nn(2.55,1.35,24),"#c92a2a",[0,3.65,0])),a.push(H(nn(2.58,.45,24),"#f4f9ff",[0,4.1,0])),l.push(H(si(2.55,.08,32),"#f2cb79",[0,3,0],[1,1,1],[Math.PI/2,0,0])),c.push(H(new ei(.32,0),"#ffe99e",[0,4.55,0],[1,1.3,.5]));for(let u=0;u<12;u++){let f=u/12*Math.PI*2;c.push(H(ne(.08,8),u%2?"#ffe394":"#8ae6ff",[Math.cos(f)*2.58,2.98,Math.sin(f)*2.58]))}cn(r,[[bn,o],[Ki,a],[ln,l],[Xn,c]],!1);let h=[];for(let u=0;u<6;u++){let f=u/6*Math.PI*2,d=Math.cos(f)*1.75,p=Math.sin(f)*1.75,y=new Wt(H(fe(.035,.035,2.65,8),"#f2cb79",[d,1.65,p]),ln);r.add(y);let m=new zt;m.position.set(d,1.25,p),m.rotation.y=-f+Math.PI/2;let _=[],b=[];b.push(H(ne(.24,12),u%2?"#fff6e8":"#f2cb79",[0,0,0],[.75,.75,1.45])),b.push(H(ne(.14,10),u%2?"#fff6e8":"#f2cb79",[0,.24,.26],[.75,.85,1.15])),_.push(H(Dt(.28,.12,.22),"#d62828",[0,.16,0])),cn(m,[[bn,_],[ln,b]],!1),r.add(m),h.push({mesh:m,phase:u*1.05})}return i.add(r),{group:i,rotor:r,steeds:h}}function w1(){let i=new zt,t=[],e=[],n=[],s=[];t.push(H(fe(1.05,1.35,3.6,16),"#f5e3c6",[0,1.8,0]),H(nn(1.38,1.6,16),"#b81d24",[0,4.4,0])),e.push(H(nn(1.42,.65,16),"#f4f9ff",[0,4.88,0])),n.push(H(si(1.08,.06,20),"#f2cb79",[0,3.6,0],[1,1,1],[Math.PI/2,0,0])),s.push(H(ne(.26,12),"#ffe394",[0,2.2,1.12])),cn(i,[[bn,t],[Ki,e],[ln,n],[Xn,s]]);let r=new zt;r.position.set(0,3.35,1.18);let o=[],a=[];a.push(H(ne(.18,12),"#f2cb79",[0,0,.08]));for(let l=0;l<4;l++){let c=l/4*Math.PI*2,h=new zt;h.rotation.z=c,o.push(H(Dt(.12,2,.06),"#5a3520",[Math.cos(c)*1,Math.sin(c)*1,0],[1,1,1],[0,0,c+Math.PI/2]),H(Dt(.46,1.45,.04),l%2?"#d62828":"#fff5e4",[Math.cos(c)*1.25-Math.sin(c)*.22,Math.sin(c)*1.25+Math.cos(c)*.22,.03],[1,1,1],[.22,0,c+Math.PI/2]))}return cn(r,[[bn,o],[ln,a]],!1),i.add(r),{group:i,blades:r}}function A1(i="#d62828"){let t=new zt,e=[],n=[],s=[],r=[];n.push(H(ne(.62,16),"#f4f9ff",[0,.52,0],[1.05,.92,1.05]),H(ne(.45,16),"#f4f9ff",[0,1.24,0],[1.02,.95,1.02]),H(ne(.32,16),"#f4f9ff",[0,1.84,0])),e.push(H(nn(.055,.26,10),"#f77f00",[0,1.84,.38],[1,1,1],[Math.PI/2,0,0]));for(let o of[-.1,.1])e.push(H(ne(.036,8),"#1c1926",[o,1.92,.29]));for(let o=-2;o<=2;o++)e.push(H(ne(.022,6),"#1c1926",[o*.055,1.73+Math.abs(o)*.015,.3]));for(let o of[1.05,1.24,1.42])e.push(H(ne(.042,8),"#1c1926",[0,o,.44]));return e.push(H(si(.3,.075,16),i,[0,1.56,0],[1,1,1],[Math.PI/2,0,0]),H(Dt(.13,.42,.06),i,[.18,1.35,.33],[1,1,1],[-.18,0,-.22]),H(Dt(.11,.34,.06),"#ffd468",[.07,1.38,.34],[1,1,1],[-.15,0,.12])),e.push(H(fe(.36,.36,.05,16),"#221e2e",[0,2.12,0],[1,1,1],[-.08,0,.06]),H(fe(.22,.24,.38,14),"#221e2e",[-.02,2.32,-.02],[1,1,1],[-.08,0,.06]),H(fe(.245,.245,.08,14),"#d62828",[-.01,2.18,0],[1,1,1],[-.08,0,.06])),s.push(H(ne(.045,8),"#e63946",[.22,2.18,.14])),e.push(H(fe(.028,.04,.65,8),"#6b4228",[-.52,1.36,.05],[1,1,1],[0,0,.95]),H(fe(.028,.04,.65,8),"#6b4228",[.52,1.36,.05],[1,1,1],[0,0,-.95])),r.push(H(ne(.09,10),"#ffe28a",[.78,1.24,.14])),e.push(H(nn(.12,.1,8),"#3a2a1e",[.78,1.33,.14])),cn(t,[[bn,e],[Ki,n],[ln,s],[Xn,r]]),Ve(t,"#ffd478",1.8,.78,1.24,.14,.32),t}function Bd(i){let t=new zt,e=[],n=[],s=[];return e.push(H(fe(.16,.22,.25,10),"#5d6584",[0,.12,0]),H(fe(.09,.11,2.1,10),"#6b4228",[0,1.15,0])),n.push(H(ne(.15,10),"#f4f9ff",[0,2.22,0],[1.1,.65,1.1])),i.forEach((r,o)=>{let a=en(384,96,(c,h,u)=>{c.fillStyle=o%2===0?"#7c4728":"#5c331b",c.fillRect(0,0,h,u),c.strokeStyle="#ffd574",c.lineWidth=5,c.strokeRect(6,6,h-12,u-12),c.fillStyle="#fff6de",c.textAlign="center",c.textBaseline="middle",c.font='700 32px "Outfit", system-ui, sans-serif',c.fillText(r,h/2,u/2)}),l=new Wt(Dt(1.35,.34,.08),new he({map:a}));l.position.set(o%2?-.15:.15,1.86-o*.44,.08),l.rotation.z=o%2?.06:-.06,t.add(l),n.push(H(Dt(1.28,.07,.11),"#f4f9ff",[l.position.x,l.position.y+.19,.08],[1,1,1],[0,0,l.rotation.z]))}),e.push(H(ne(.09,10),"#d62828",[.06,2.34,.02],[1.2,.9,.9])),s.push(H(nn(.03,.07,6),"#ffd166",[.16,2.35,.02],[1,1,1],[0,0,-Math.PI/2])),cn(t,[[bn,e],[Ki,n],[ln,s]]),t}function R1(){let i=new zt,t=[],e=[],n=[];t.push(H(Dt(1.85,.09,.56),"#7a4a2a",[0,.48,0]),H(Dt(1.85,.44,.08),"#7a4a2a",[0,.84,-.24],[1,1,1],[-.14,0,0]));for(let s of[-.84,.84])t.push(H(Dt(.09,.48,.56),"#2c324a",[s,.24,0]),H(Dt(.09,.62,.09),"#2c324a",[s,.72,-.24]),H(si(.14,.035,10),"#2c324a",[s,.62,.12],[.7,1,1],[0,Math.PI/2,0]));return e.push(H(ne(.28,10),"#f4f9ff",[.35,.56,.04],[2.1,.28,.7])),ps(t,n,-.45,.53,.04,.34,.26,.32,"#d62828","#ffd468",.25),cn(i,[[bn,t],[Ki,e],[ln,n]]),i}function Hd(i){let t=new zt;i.add(t);let e=[],n={clockTower:null,lanterns:[],snowmen:[],treeStars:[],ferris:null,carousel:null,windmill:null},s=[{x:-15.8,z:-18.5,ry:.45,w:4.2,h:4,d:3.6,wallCol:"#f5dec4",roofCol:"#b81d24",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"BAKERY"},{x:-21.2,z:-14.2,ry:.72,w:3.8,h:3.5,d:3.4,wallCol:"#99c2eb",roofCol:"#1d4e89",trimCol:"#3f2518",awningCol:"#198754",signLabel:"SWEETS"},{x:-24.5,z:-8.6,ry:1.05,w:4,h:3.8,d:3.5,wallCol:"#f0b7aa",roofCol:"#9e1b32",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"GIFTS"},{x:15.8,z:-18.5,ry:-.45,w:4.2,h:3.9,d:3.6,wallCol:"#f5e3c6",roofCol:"#157a48",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"TOYS"},{x:21.4,z:-14.2,ry:-.72,w:3.9,h:3.6,d:3.4,wallCol:"#e89892",roofCol:"#a81c2c",trimCol:"#3f2518",awningCol:"#198754",signLabel:"CAFE"},{x:24.5,z:-8.6,ry:-1.05,w:4,h:3.8,d:3.5,wallCol:"#a8c5eb",roofCol:"#264b8a",trimCol:"#4a2a18",awningCol:"#d62828",signLabel:"CAROLS"}];for(let rt of s){let dt=Fd(rt);if(dt.group.position.set(rt.x,0,rt.z),dt.group.rotation.y=rt.ry,t.add(dt.group),dt.chimneyTop){let V=dt.chimneyTop.clone().applyAxisAngle(oe(0,1,0),rt.ry).add(oe(rt.x,0,rt.z));e.push(V)}}let r=S1();r.group.position.set(-19.5,0,-21.2),r.group.rotation.y=.52,t.add(r.group),n.clockTower=r;let o=Fd({w:5.2,h:4.8,d:4.2,wallCol:"#eed3b3",roofCol:"#a81d25",trimCol:"#4f2d1c",awningCol:"#1f7a4c",signLabel:"SANTA WORKSHOP"});o.group.position.set(20.2,0,-21),o.group.rotation.y=-.55;let a=[],l=[];for(let rt of[-1.45,1.45])a.push(H(fe(.18,.2,2.2,10),"#d62828",[rt,1.1,2.22]),H(fe(.195,.195,.36,10),"#fff7ee",[rt,.6,2.22]),H(fe(.195,.195,.36,10),"#fff7ee",[rt,1.4,2.22]));cn(o.group,[[bn,a]]);let c=new zt;c.position.set(0,5.2,2.15),l.push(H(si(.7,.12,16),"#f2cb79",[0,0,0]));for(let rt=0;rt<8;rt++){let dt=rt/8*Math.PI*2;l.push(H(Dt(.18,.28,.12),"#f2cb79",[Math.cos(dt)*.78,Math.sin(dt)*.78,0],[1,1,1],[0,0,dt]))}l.push(H(ne(.24,10),"#ffe28a",[0,0,.05])),cn(c,[[ln,l]],!1),o.group.add(c),Ve(o.group,"#ffd27a",5.5,0,2.6,2.4,.45),n.workshopGear=c,t.add(o.group),o.chimneyTop&&e.push(o.chimneyTop.clone().applyAxisAngle(oe(0,1,0),-.55).add(oe(20.2,0,-21)));let h=Od("cocoa");h.group.position.set(-15.2,0,13.8),h.group.rotation.y=.65,t.add(h.group),n.lanterns.push(h.lanternPivot);let u=Od("toys");u.group.position.set(15.2,0,13.8),u.group.rotation.y=-.65,t.add(u.group),n.lanterns.push(u.lanternPivot);for(let[rt,dt,V]of[[-11.6,15.8,1.08],[11.6,15.8,1.08],[-19.4,5.2,.95],[19.4,5.2,.95]]){let Q=b1(V);Q.group.position.set(rt,0,dt),t.add(Q.group),n.treeStars.push(Q.star)}let f=E1();f.group.position.set(26.2,0,-16.5),f.group.rotation.y=-.45,t.add(f.group),n.ferris=f;let d=T1();d.group.position.set(-21.6,0,9.5),t.add(d.group),n.carousel=d;let p=w1();p.group.position.set(21.6,0,9.5),p.group.rotation.y=-.52,t.add(p.group),n.windmill=p;for(let[rt,dt,V,Q]of[[-9.6,12.2,.45,"#d62828"],[9.6,12.2,-.45,"#1f7a4c"]]){let lt=A1(Q);lt.position.set(rt,0,dt),lt.rotation.y=V,t.add(lt),n.snowmen.push({mesh:lt,baseY:0,phase:rt})}let y=Bd(["Merry Christmas \u2661","BCOPZ Town \u2192"]);y.position.set(-14.2,0,9.8),y.rotation.y=.42,t.add(y);let m=Bd(["Spread Love \u2665","\u2190 Sky Garden"]);m.position.set(14.2,0,9.8),m.rotation.y=-.42,t.add(m);let _=[[-19.8,1.2,1.35],[19.8,1.2,-1.35],[-17.2,9.8,.82],[17.2,9.8,-.82],[-8.4,-15.6,.25],[8.4,-15.6,-.25]];for(let[rt,dt,V]of _){let Q=R1();Q.position.set(rt,0,dt),Q.rotation.y=V,t.add(Q)}let b=new qn([oe(0,0,0),oe(0,.72,0),oe(.06,.92,0),oe(.2,.94,0),oe(.28,.8,0)]),S=new Wt(new gi(b,16,.048,8,!1),new ge({color:"#e63946",roughness:.3})),v=new Wt(new $e(.052,.052,.14,8),new ge({color:"#fff8f0",roughness:.35})),A=[];for(let rt=0;rt<6;rt++){let dt=rt/5;A.push([-14.6+dt*5.2,11.4+dt*3.8,.4]),A.push([14.6-dt*5.2,11.4+dt*3.8,Math.PI-.4])}for(let rt of[-1,1])A.push([rt*9.8,-5.2,rt>0?Math.PI:0]),A.push([rt*10.6,-2.4,rt>0?Math.PI:0]);let x=new Je(S.geometry,S.material,A.length),g=new Je(v.geometry,v.material,A.length*2),M=new Ie;A.forEach(([rt,dt,V],Q)=>{M.position.set(rt,0,dt),M.rotation.set(0,V,0),M.scale.setScalar(1),M.updateMatrix(),x.setMatrixAt(Q,M.matrix),M.position.set(rt,.24,dt),M.updateMatrix(),g.setMatrixAt(Q*2,M.matrix),M.position.set(rt,.54,dt),M.updateMatrix(),g.setMatrixAt(Q*2+1,M.matrix)}),t.add(x,g);let R=[],w=[];for(let[rt,dt,V,Q]of[[-12.8,8.2,2.5,1],[12.8,8.2,2.5,-1],[-15.8,-1.5,1.8,1],[15.8,-1.5,1.8,-1]])ps(R,w,rt+Q*(V+.38),0,dt+.85,.44,.34,.42,"#d62828","#ffd468",.3*Q),ps(R,w,rt+Q*(V+.12),0,dt+1.35,.34,.28,.34,"#1f7a4c","#ffe6a0",-.25*Q),Gh(R,w,rt,.36,dt+V+.12,.24,0);cn(t,[[bn,R],[ln,w]]);let L=ne(1,12),D=Ne?new ge({color:"#eef6ff",roughness:.55}):new tn({color:"#eef6ff",roughness:.55,sheen:.75,sheenColor:new yt("#dceeff")}),U=Mi?10:24,C=new Je(L,D,U);for(let rt=0;rt<U;rt++){let dt=rt/U*Math.PI*2,V=28.6+Di(-.6,.8);M.position.set(Math.cos(dt)*V,.08,2+Math.sin(dt)*V),M.rotation.set(0,dt,0),M.scale.set(Di(1.8,3.2),Di(.22,.42),Di(1,1.8)),M.updateMatrix(),C.setMatrixAt(rt,M.matrix)}C.receiveShadow=!0,t.add(C);let O=[[oe(-15.2,3.1,13.8),oe(-19.4,4.1,5.2)],[oe(-19.4,4.1,5.2),oe(-24.5,4.4,-8.6)],[oe(-24.5,4.4,-8.6),oe(-21.2,4.4,-14.2)],[oe(-21.2,4.4,-14.2),oe(-15.8,4.6,-18.5)],[oe(15.2,3.1,13.8),oe(19.4,4.1,5.2)],[oe(19.4,4.1,5.2),oe(24.5,4.4,-8.6)],[oe(24.5,4.4,-8.6),oe(21.4,4.4,-14.2)],[oe(21.4,4.4,-14.2),oe(15.8,4.6,-18.5)]],z=new rs({color:"#f2cb79",transparent:!0,opacity:.6}),k=[];for(let[rt,dt]of O){let V=[];for(let Q=0;Q<=14;Q++){let lt=Q/14,Et=rt.clone().lerp(dt,lt);Et.y-=Math.sin(lt*Math.PI)*1.15,V.push(Et),Q>0&&Q<14&&Q%2===0&&k.push(Et)}t.add(new pr(new De().setFromPoints(V),z))}let $=["#ffe294","#ff8fab","#8ae6ff","#fff5d6"],G=new Je(ne(.085,8),new he({color:"#ffffff"}),k.length),j=new yt;k.forEach((rt,dt)=>{M.position.copy(rt),M.rotation.set(0,0,0),M.scale.setScalar(1),M.updateMatrix(),G.setMatrixAt(dt,M.matrix),G.setColorAt(dt,j.set($[dt%$.length]).multiplyScalar(1.6))}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),t.add(G);let it=new qn([oe(-32,16.5,-28),oe(-16,17.8,-36),oe(0,18.6,-30),oe(16,17.8,-36),oe(32,16.5,-28),oe(24,15.2,-18),oe(0,14.8,-22),oe(-24,15.2,-18)],!0),wt=new he({color:"#f6d482",transparent:!0,opacity:.7}),Nt=new Wt(new gi(it,120,.06,6,!0),wt);t.add(Nt);let J=(rt,dt)=>{let V=new zt,Q=[],lt=[],Et=[];if(rt)Q.push(H(Dt(1.1,.72,2.2),dt,[0,.45,0]),H(fe(.42,.42,1.35,12),"#9e1c26",[0,.68,.45],[1,1,1],[Math.PI/2,0,0]),H(Dt(1.14,.85,.9),dt,[0,.92,-.55]),H(fe(.14,.1,.55,10),"#2c324a",[0,1.25,.82])),lt.push(H(si(.44,.04,14),"#ffd468",[0,.68,.95]),H(nn(.48,.5,4),"#ffd468",[0,.35,1.32],[1,.7,1],[Math.PI/2,Math.PI/4,0])),Et.push(H(ne(.18,10),"#fff2b2",[0,.72,1.18])),Et.push(H(Dt(.86,.36,.06),"#ffe08c",[0,1,-.55])),Ve(V,"#ffe28a",3.6,0,.75,1.35,.65);else{Q.push(H(Dt(1.04,.85,1.85),dt,[0,.55,0]),H(Dt(1.14,.14,1.98),"#f4f9ff",[0,1.02,0])),lt.push(H(Dt(1.08,.1,1.9),"#ffd468",[0,.22,0]));for(let gt of[-.52,0,.52])Et.push(H(Dt(1.08,.34,.3),"#ffe394",[0,.62,gt]))}for(let gt of[-.65,.65])for(let ie of[-.54,.54])lt.push(H(fe(.18,.18,.08,10),"#ffd468",[ie,.18,gt],[1,1,1],[0,0,Math.PI/2]));return cn(V,[[bn,Q],[ln,lt],[Xn,Et]],!1),V},ft=[J(!0,"#c81d25"),J(!1,"#1f6842"),J(!1,"#c81d25"),J(!1,"#2b5b84")];ft.forEach(rt=>t.add(rt));let Pt=Mi?10:24,Gt=new Je(new $e(.28,.2,.52,10),new he({color:"#ffd884"}),Pt),Tt=Array.from({length:Pt},(rt,dt)=>({x:Di(-46,46),baseY:Di(8,28),z:Di(-68,-26),speed:Di(.28,.55),phase:dt*.8+Di(0,3)}));t.add(Gt);let Xt=[{pos:oe(-15.2,0,13.8),r:2.3},{pos:oe(15.2,0,13.8),r:2.3},{pos:oe(-11.6,0,15.8),r:1.7},{pos:oe(11.6,0,15.8),r:1.7},{pos:oe(-9.6,0,12.2),r:1.1},{pos:oe(9.6,0,12.2),r:1.1},{pos:oe(-14.2,0,9.8),r:.9},{pos:oe(14.2,0,9.8),r:.9}],Ue=new I,qt=new I;return{group:t,obstacles:Xt,update(rt){n.clockTower&&(n.clockTower.star.rotation.y=rt*.9,n.clockTower.bell.rotation.z=Math.sin(rt*2.1)*.16,n.clockTower.handMin.rotation.z=-rt*.25),n.treeStars.forEach((V,Q)=>{V.rotation.y=rt*.8+Q}),n.ferris&&(n.ferris.wheel.rotation.z=rt*.22,n.ferris.gondolas.forEach(V=>{V.rotation.z=-n.ferris.wheel.rotation.z})),n.carousel&&(n.carousel.rotor.rotation.y=rt*.65,n.carousel.steeds.forEach(V=>{V.mesh.position.y=1.25+Math.sin(rt*3.4+V.phase)*.28})),n.windmill&&(n.windmill.blades.rotation.z=-rt*.95),n.workshopGear&&(n.workshopGear.rotation.z=rt*.65),k.forEach((V,Q)=>{let lt=1.1+.75*Math.sin(rt*4.5-Q*.7);G.setColorAt(Q,j.set($[Q%$.length]).multiplyScalar(lt))}),G.instanceColor&&(G.instanceColor.needsUpdate=!0),n.lanterns.forEach((V,Q)=>{V.rotation.z=Math.sin(rt*1.9+Q*1.4)*.08}),n.snowmen.forEach(V=>{let Q=Math.abs(Math.sin(rt*3.2+V.phase))*.06;V.mesh.position.y=V.baseY+Q,V.mesh.rotation.z=Math.sin(rt*2.2+V.phase)*.065});let dt=rt*.024%1;ft.forEach((V,Q)=>{let lt=(dt-Q*.019+1)%1,Et=(lt+.005)%1;it.getPointAt(lt,Ue),it.getPointAt(Et,qt),V.position.copy(Ue),V.lookAt(qt)}),Tt.forEach((V,Q)=>{let lt=7+(V.baseY+rt*V.speed)%24;M.position.set(V.x+Math.sin(rt*.5+V.phase)*1.1,lt,V.z),M.rotation.set(Math.sin(rt*.8+V.phase)*.06,rt*.3+V.phase,Math.cos(rt*.7+V.phase)*.06),M.scale.setScalar(.85+.15*Math.sin(rt*2+V.phase)),M.updateMatrix(),Gt.setMatrixAt(Q,M.matrix)}),Gt.instanceMatrix.needsUpdate=!0}}}var qe=(i,t,e)=>new I(i,t,e);function ot(i,t,e=[0,0,0],n=[1,1,1],s=[0,0,0]){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.applyMatrix4(new re().compose(new I(...e),new hn().setFromEuler(new Wn(...s)),new I(...n)));let o=new yt(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return r.setAttribute("color",new Ae(l,3)),r}var We=(i,t,e)=>new un(i,t,e),Qt=(i,t=18)=>new Qe(i,t,Math.round(t*.8)),Cn=(i,t,e,n=16)=>new $e(i,t,e,n),Vh=(i,t,e=16)=>new ai(i,t,e),Kn=(i,t,e=22)=>new de(i,t,10,e),En=Ne?new ge({vertexColors:!0,roughness:.52,metalness:.06}):new tn({vertexColors:!0,roughness:.52,metalness:.06,sheen:.6,sheenColor:new yt("#ffffff"),bumpMap:vi,bumpScale:.012}),ms=Ne?new ge({vertexColors:!0,roughness:.16,metalness:.85,envMapIntensity:1.75}):new tn({vertexColors:!0,roughness:.14,metalness:.85,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.85}),Fs=new he({vertexColors:!0});function Ni(i,t){for(let[e,n]of t){if(!n.length)continue;let s=new Wt(yi(n),e);s.castShadow=e!==Fs,s.receiveShadow=e!==Fs,i.add(s)}}function C1(i){let t=new zt,e=new zt;t.add(e);let n=[],s=[];n.push(ot(Qt(.28,14),"#1f2437",[0,.34,0],[1,1.25,.95]),ot(Qt(.22,12),"#f8fbff",[0,.32,.12],[.92,1.15,.75]),ot(Qt(.21,12),"#1f2437",[0,.68,0]),ot(Vh(.06,.14,8),"#ff8c00",[0,.66,.23],[1,1,1],[Math.PI/2,0,0]),ot(Qt(.032,8),"#ffffff",[-.075,.72,.17]),ot(Qt(.032,8),"#ffffff",[.075,.72,.17]),ot(Qt(.018,6),"#111",[-.075,.72,.198]),ot(Qt(.018,6),"#111",[.075,.72,.198]),ot(Kn(.18,.048,14),i,[0,.54,0],[1,1,1],[Math.PI/2,0,0]),ot(We(.08,.2,.04),i,[.1,.44,.18],[1,1,1],[0,0,-.25]),ot(We(.12,.04,.16),"#ff8c00",[-.11,.03,.08]),ot(We(.12,.04,.16),"#ff8c00",[.11,.03,.08]),ot(Qt(.032,8),"#ff8fa3",[-.13,.65,.15]),ot(Qt(.032,8),"#ff8fa3",[.13,.65,.15]),ot(Kn(.21,.02,16),i,[0,.72,0],[1,1,1],[0,Math.PI/2,0]),ot(Qt(.065,10),"#fff6ee",[-.21,.7,0]),ot(Qt(.065,10),"#fff6ee",[.21,.7,0])),s.push(ot(Qt(.04,6),"#ffe38e",[0,.54,.22])),Ni(e,[[En,n],[Fs,s]]);let r=new Wt(ot(Qt(.08,10),"#1f2437",[-.06,-.1,0],[.55,1.8,.9]),En);r.position.set(-.24,.46,0);let o=new Wt(ot(Qt(.08,10),"#1f2437",[.06,-.1,0],[.55,1.8,.9]),En);return o.position.set(.24,.46,0),e.add(r,o),{root:t,body:e,wingL:r,wingR:o}}function P1(i){let t=new zt,e=new zt;t.add(e);let n=[],s=[],r=[];n.push(ot(Qt(.32,14),"#8c5230",[0,.52,0],[.85,.85,1.35]),ot(Qt(.14,10),"#f3e5d0",[0,.52,-.44]),ot(Cn(.11,.14,.34,10),"#8c5230",[0,.74,.28],[1,1,1],[.35,0,0]),ot(Qt(.19,12),"#9c5e38",[0,.94,.38],[.95,.95,1.18]),ot(Qt(.05,8),"#221814",[-.08,.98,.51]),ot(Qt(.05,8),"#221814",[.08,.98,.51]),ot(Kn(.14,.038,12),"#d62828",[0,.72,.26],[1,1,1],[Math.PI/2-.3,0,0]),ot(Qt(.18,12),"#f8efe4",[0,.62,.22],[1,1.1,.85]),ot(Kn(.28,.028,16),"#d62828",[0,.54,-.02],[1,.9,1.1])),s.push(ot(Cn(.02,.028,.36,8),"#e6ba64",[-.11,1.18,.34],[1,1,1],[0,0,.35]),ot(Cn(.02,.028,.36,8),"#e6ba64",[.11,1.18,.34],[1,1,1],[0,0,-.35]),ot(Cn(.015,.02,.18,6),"#e6ba64",[-.2,1.24,.36],[1,1,1],[.3,0,.85]),ot(Cn(.015,.02,.18,6),"#e6ba64",[.2,1.24,.36],[1,1,1],[.3,0,-.85]),ot(Qt(.045,8),"#ffd468",[0,.65,.4]),ot(Qt(.036,8),"#ffd468",[-.09,.68,.36]),ot(Qt(.036,8),"#ffd468",[.09,.68,.36])),r.push(ot(Qt(.055,8),i,[0,.93,.6])),Ni(e,[[En,n],[ms,s],[Fs,r]]);let o=[];for(let[a,l]of[[-.14,.24],[.14,.24],[-.14,-.24],[.14,-.24]]){let c=new Wt(ot(Cn(.045,.038,.38,8),"#6e3d21",[0,-.18,0]),En);c.position.set(a,.38,l),e.add(c),o.push(c)}return{root:t,body:e,legs:o}}function I1(i){let t=new zt,e=new zt;t.add(e);let n=[],s=[];n.push(ot(We(.54,.48,.54),i,[0,.38,0]),ot(Qt(.045,8),"#ffffff",[-.1,.44,.28]),ot(Qt(.045,8),"#ffffff",[.1,.44,.28]),ot(Qt(.024,6),"#111",[-.1,.44,.315]),ot(Qt(.024,6),"#111",[.1,.44,.315])),s.push(ot(We(.58,.48,.1),"#ffd468",[0,.38,0]),ot(We(.1,.48,.58),"#ffd468",[0,.38,0])),Ni(e,[[En,n],[ms,s]]);let r=new zt;r.position.set(0,.62,-.26);let o=[],a=[];o.push(ot(We(.58,.11,.58),i,[0,0,.26])),a.push(ot(Kn(.12,.035,12),"#ffd468",[-.08,.1,.26],[1,1,1],[.4,0,.35]),ot(Kn(.12,.035,12),"#ffd468",[.08,.1,.26],[1,1,1],[.4,0,-.35])),Ni(r,[[En,o],[ms,a]]),e.add(r);let l=new Wt(ot(Qt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),En);l.position.set(-.13,0,0);let c=new Wt(ot(Qt(.075,8),"#1f1916",[0,.06,.03],[1,.7,1.4]),En);return c.position.set(.13,0,0),t.add(l,c),{root:t,body:e,lid:r,footL:l,footR:c}}function L1(i){let t=new zt,e=[];e.push(ot(Qt(.24,16),"#f8fbff",[0,.22,0],[.92,.88,1.15]),ot(Qt(.18,14),"#f8fbff",[0,.44,.14]),ot(Qt(.1,10),"#ffffff",[0,.22,-.24]),ot(Qt(.025,8),"#ff8fa3",[0,.44,.31]),ot(Qt(.022,6),"#1f1c2e",[-.065,.48,.26]),ot(Qt(.022,6),"#1f1c2e",[.065,.48,.26])),Ni(t,[[En,e]]);let n=new Wt(ot(Qt(.055,10),i,[0,.14,0],[.7,2.2,.5]),En);n.position.set(-.07,.58,.12);let s=new Wt(ot(Qt(.055,10),i,[0,.14,0],[.7,2.2,.5]),En);return s.position.set(.07,.58,.12),t.add(n,s),{root:t,earL:n,earR:s}}function D1(){let i=new zt,t=[],e=[];t.push(ot(Cn(.06,.08,2.2,12),"#d62828",[0,1.1,0]));for(let a=0;a<5;a++)t.push(ot(Cn(.065,.065,.16,12),"#fff8f0",[0,.3+a*.42,0]));Ni(i,[[En,t]]);let n=new zt;n.position.set(0,2.15,.1);let s=[],r=[],o=["#ff595e","#ffd166","#56f5c8","#4cc9f0","#ff9ce6","#ffffff"];for(let a=0;a<6;a++){let l=a/6*Math.PI*2;s.push(ot(Vh(.24,.72,6),o[a],[Math.cos(l)*.42,Math.sin(l)*.42,0],[.55,1,.25],[0,0,l-Math.PI/2]))}return r.push(ot(Qt(.14,12),"#ffe394",[0,0,.06])),Ni(n,[[ms,s],[Fs,r]],!1),i.add(n),{root:i,rotor:n}}function N1(i){let t=new zt,e=[],n=[];e.push(ot(We(.38,.44,.28),i,[0,.62,0]),ot(We(.32,.3,.28),"#f6be9a",[0,.99,0]),ot(We(.24,.08,.08),"#ffffff",[0,.88,.15]),ot(Qt(.03,6),"#111",[-.07,1.03,.15]),ot(Qt(.03,6),"#111",[.07,1.03,.15]),ot(Cn(.19,.21,.34,12),"#1f2437",[0,1.31,0]),ot(We(.14,.36,.12),i,[-.27,.66,0]),ot(We(.14,.36,.12),i,[.27,.66,0]),ot(We(.07,.48,.3),"#f8fbff",[0,.66,0],[1,1,1],[0,0,.48]),ot(Cn(.12,.12,.16,14),"#d62828",[0,.5,.24]),ot(Cn(.13,.13,.03,14),"#fff8ee",[0,.58,.24])),n.push(ot(We(.4,.08,.3),"#ffd468",[0,.5,0]),ot(Qt(.06,10),"#ffd468",[-.27,.86,0]),ot(Qt(.06,10),"#ffd468",[.27,.86,0]),ot(Qt(.06,10),"#ffd468",[0,1.54,0]),ot(We(.28,.04,.04),"#ffd468",[0,.72,.16]),ot(Kn(.125,.015,14),"#ffd468",[0,.56,.24],[1,1,1],[Math.PI/2,0,0])),Ni(t,[[En,e],[ms,n]]);let s=new Wt(ot(We(.12,.38,.14),"#1f2437",[0,-.19,0]),En);s.position.set(-.1,.4,0);let r=new Wt(ot(We(.12,.38,.14),"#1f2437",[0,-.19,0]),En);r.position.set(.1,.4,0);let o=new Wt(yi([ot(Cn(.025,.025,.2,8),"#ffd468",[0,0,-.1],[1,1,1],[Math.PI/2,0,0]),ot(Kn(.08,.02,10),"#ffd468",[0,.07,-.2]),ot(Kn(.08,.02,10),"#ffd468",[0,-.07,-.2])]),ms);return o.position.set(0,.66,-.15),t.add(s,r,o),{root:t,legL:s,legR:r,key:o}}function U1(){let i=[],t=(e,n)=>{let s=new zt,r=[],o=[],a=[];if(e)r.push(ot(We(.76,.46,1.38),n,[0,.32,0]),ot(Cn(.28,.28,.82,12),"#9e1c26",[0,.5,.28],[1,1,1],[Math.PI/2,0,0]),ot(We(.78,.55,.58),n,[0,.64,-.36]),ot(Cn(.1,.07,.36,10),"#25293d",[0,.88,.52])),o.push(ot(Kn(.29,.03,14),"#ffd468",[0,.5,.65]),ot(Cn(.09,.09,.14,12),"#ffd468",[0,.82,.22]),ot(We(.04,.04,.85),"#ffd468",[-.42,.13,0]),ot(We(.04,.04,.85),"#ffd468",[.42,.13,0]),ot(Vh(.32,.34,4),"#ffd468",[0,.24,.85],[1,.7,1],[Math.PI/2,Math.PI/4,0])),a.push(ot(Qt(.12,10),"#fff2b2",[0,.52,.78])),a.push(ot(We(.62,.24,.04),"#ffe08c",[0,.7,-.36])),Ve(s,"#ffe28a",2.4,0,.55,.95,.55);else{r.push(ot(We(.72,.54,1.15),n,[0,.38,0]),ot(We(.78,.09,1.22),"#f4f9ff",[0,.68,0])),o.push(ot(We(.74,.07,1.18),"#ffd468",[0,.16,0]));for(let l of[-.32,.32])a.push(ot(We(.75,.22,.22),"#ffe394",[0,.42,l]))}for(let l of[-.4,.4])for(let c of[-.38,.38])o.push(ot(Cn(.12,.12,.06,10),"#ffd468",[c,.12,l],[1,1,1],[0,0,Math.PI/2]));return Ni(s,[[En,r],[ms,o],[Fs,a]]),s};return i.push(t(!0,"#d62828"),t(!1,"#1f7a4c"),t(!1,"#2b6cb0")),i}function F1(i){let t=new zt,e=[],n=[],s=[];n.push(ot(Qt(.42,24),i,[0,.42,0]),ot(Kn(.425,.035,24),"#ffd468",[0,.42,0],[1,1,1],[Math.PI/2,0,0]),ot(Kn(.422,.02,24),"#fff4d6",[0,.56,0],[.94,.94,1],[Math.PI/2,0,0]),ot(Kn(.422,.02,24),"#fff4d6",[0,.28,0],[.94,.94,1],[Math.PI/2,0,0]),ot(Cn(.09,.11,.12,16),"#ffd468",[0,.86,0]),ot(Kn(.06,.02,16),"#ffd468",[0,.96,0]));for(let r=0;r<6;r++){let o=r/6*Math.PI*2;s.push(ot(Qt(.055,10),"#fff2b2",[Math.cos(o)*.43,.42,Math.sin(o)*.43]))}return Ni(t,[[En,e],[ms,n],[Fs,s]]),t}function kd(i){let t=new zt;i.add(t);let e=[],n=new Map,s=(S,v,A,x)=>{let g=new Wt(new Qe(A,8,6),new he({visible:!1}));return g.userData={id:S,label:v,land:!0},i.add(g),e.push(g),n.set(S,x),g},r=new qn([qe(0,0,2.2),qe(6.8,0,3.6),qe(8.6,0,6.2),qe(4.2,0,7.8),qe(0,0,5.2),qe(-4.2,0,7.8),qe(-8.6,0,6.2),qe(-6.8,0,3.6)],!0),o=new Je(Qt(.055,6),new he({color:"#ffd884",transparent:!0,opacity:.45}),48),a=new Ie;for(let S=0;S<48;S++)r.getPointAt(S/48,a.position),a.position.y=.03,a.updateMatrix(),o.setMatrixAt(S,a.matrix);t.add(o);let l=U1();l.forEach(S=>t.add(S));let c={t:0,boost:0,proxy:null};c.proxy=s("land-train","\u{1F682} Toot Santa's Plaza Train!",1.15,{color:"#ffd166",trigger(S){c.boost=3.5,S.burst(l[0].position.clone().add(qe(0,.9,0)),"#ffd166",32,3.5,.24,1),S.burst(l[0].position.clone().add(qe(0,1.1,0)),"#ffffff",18,2.2,.28,1.1,.4)}});let h=[{cx:-6.2,cz:7.4,rx:3.2,rz:2,speed:.42,phase:.2,scarf:"#ff595e"},{cx:6.4,cz:7.2,rx:3,rz:2.2,speed:-.38,phase:1.7,scarf:"#4cc9f0"},{cx:-8.2,cz:2,rx:2.4,rz:2.8,speed:.36,phase:3.1,scarf:"#ffd166"},{cx:8.2,cz:2.2,rx:2.4,rz:2.6,speed:-.4,phase:4.5,scarf:"#80ed99"}].map((S,v)=>{let A=C1(S.scarf);t.add(A.root);let x={...S,...A,flip:0,slide:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-penguin-${v}`,"\u{1F427} Tickle Belly-Sliding Penguin!",.72,{color:"#8ce6ff",trigger(g){x.flip=1.1,x.slide=2,g.burst(x.pos.clone().add(qe(0,.6,0)),"#9beeff",26,3.2,.22,.9)}}),x}),u=[{cx:-10.8,cz:10.6,rx:2.1,rz:1.5,speed:.55,phase:.5,nose:"#ff4d6d"},{cx:10.8,cz:10.6,rx:2.1,rz:1.5,speed:-.52,phase:2.4,nose:"#ffe082"}].map((S,v)=>{let A=P1(S.nose);t.add(A.root);let x={...S,...A,leap:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-reindeer-${v}`,"\u{1F98C} Pet Prancing Reindeer!",.85,{color:"#ffd166",trigger(g){x.leap=1.4,g.burst(x.pos.clone().add(qe(0,.9,0)),"#ffd478",28,3.4,.24,.95)}}),x}),f=[{cx:-3.8,cz:9.2,rx:2.4,rz:1.4,speed:.68,phase:1.1,col:"#e63946"},{cx:3.8,cz:9.4,rx:2.4,rz:1.4,speed:-.64,phase:3.8,col:"#2a9d8f"}].map((S,v)=>{let A=I1(S.col);t.add(A.root);let x={...S,...A,panic:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-gift-${v}`,"\u{1F381} Catch the Runaway Gift!",.72,{color:"#ffd478",trigger(g){x.panic=1.8,g.burst(x.pos.clone().add(qe(0,.6,0)),"#ffd166",30,3.8,.22,.9),g.burst(x.pos.clone().add(qe(0,.6,0)),"#ff758f",16,3,.2,.8)}}),x}),d=[{cx:-14,cz:3.6,rx:1.4,rz:2.4,speed:.45,phase:0,col:"#c92a2a"},{cx:14,cz:3.6,rx:1.4,rz:2.4,speed:-.45,phase:2,col:"#1f6842"}].map((S,v)=>{let A=N1(S.col);t.add(A.root);let x={...S,...A,turbo:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-nutcracker-${v}`,"\u{1F482} Wind Up Toy Nutcracker!",.82,{color:"#ff9ce6",trigger(g){x.turbo=2.4,g.burst(x.pos.clone().add(qe(0,1.1,0)),"#ffd478",24,3,.22,.85)}}),x}),p=[{cx:-17.2,cz:7.4,rx:1.3,rz:1.5,speed:.48,phase:.8,col:"#d62828"},{cx:17.2,cz:7.4,rx:1.3,rz:1.5,speed:-.48,phase:2.6,col:"#3a86ff"}].map((S,v)=>{let A=F1(S.col);t.add(A);let x={...S,mesh:A,boing:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-bauble-${v}`,"\u{1F52E} Bounce Giant Bauble!",.72,{color:"#8ce6ff",trigger(g){x.boing=1.6,g.burst(x.pos.clone().add(qe(0,.7,0)),"#7fe2ff",24,3.2,.24,.9)}}),x}),y=[{cx:-7.8,cz:13.8,rx:1.6,rz:1.1,speed:.72,phase:.4,ear:"#f8fbff"},{cx:7.8,cz:13.8,rx:1.6,rz:1.1,speed:-.68,phase:2.2,ear:"#ffe0eb"}].map((S,v)=>{let A=L1(S.ear);t.add(A.root);let x={...S,...A,hopBoost:0,pos:qe(S.cx,0,S.cz)};return x.proxy=s(`land-bunny-${v}`,"\u{1F430} Boop Hopping Snow-Bunny!",.65,{color:"#ffffff",trigger(g){x.hopBoost=1.6,g.burst(x.pos.clone().add(qe(0,.5,0)),"#ffd4f0",20,3,.2,.85)}}),x}),m=[{x:-13.6,z:16.5,ry:.35},{x:13.6,z:16.5,ry:-.35}].map((S,v)=>{let A=D1();A.root.position.set(S.x,0,S.z),A.root.rotation.y=S.ry,t.add(A.root);let x={...S,...A,spinBoost:0};return x.proxy=s(`land-pinwheel-${v}`,"\u{1F3A1} Spin Holiday Pinwheel!",.9,{color:"#ffd478",trigger(g){x.spinBoost=2.8,g.burst(qe(S.x,2.2,S.z),"#ffd478",24,3.2,.22,.9)}}),x.proxy.position.set(S.x,2.1,S.z),x}),_=new I,b=new I;return{group:t,proxies:e,obstacles:[{pos:c.proxy.position,r:1.3}],interact(S,v){let A=n.get(S);A&&A.trigger(v)},update(S,v){c.boost>0&&(c.boost=Math.max(0,c.boost-v));let A=c.boost>0?.14:.048;c.t=(c.t+v*A)%1,l.forEach((x,g)=>{let M=(c.t-g*.032+1)%1,R=(M+.006)%1;r.getPointAt(M,_),r.getPointAt(R,b),x.position.copy(_),x.position.y=Math.abs(Math.sin(S*(c.boost>0?18:9)+g))*.04,x.lookAt(b.x,x.position.y,b.z)}),c.proxy.position.copy(l[0].position).add(qe(0,.5,0)),h.forEach((x,g)=>{x.flip>0&&(x.flip=Math.max(0,x.flip-v)),x.slide>0?x.slide=Math.max(0,x.slide-v):Math.random()<v*.12&&(x.slide=2.2);let M=x.slide>0?1.8:1;x.phase+=v*x.speed*M;let R=x.cx+Math.cos(x.phase)*x.rx,w=x.cz+Math.sin(x.phase)*x.rz,L=x.cx+Math.cos(x.phase+x.speed*.04)*x.rx,D=x.cz+Math.sin(x.phase+x.speed*.04)*x.rz;x.pos.set(R,0,w);let U=x.flip>0?Math.sin((1-x.flip/1.1)*Math.PI)*1.35:0;x.root.position.set(R,U,w),x.root.rotation.y=Math.atan2(L-R,D-w),x.root.rotation.x=x.flip>0?(1-x.flip/1.1)*Math.PI*2:0,x.slide>0&&x.flip<=0?(x.body.rotation.x=Math.PI*.42,x.body.position.y=.24,x.wingL.rotation.z=-.7+Math.sin(S*14+g)*.35,x.wingR.rotation.z=.7-Math.sin(S*14+g)*.35):(x.body.rotation.x=0,x.body.rotation.z=Math.sin(S*9+g)*.18,x.body.position.y=Math.abs(Math.sin(S*9+g))*.05,x.wingL.rotation.z=Math.sin(S*12+g)*.35,x.wingR.rotation.z=-Math.sin(S*12+g)*.35),x.proxy.position.set(R,.5+U,w)}),u.forEach((x,g)=>{x.leap>0&&(x.leap=Math.max(0,x.leap-v));let M=x.leap>0?1.8:1;x.phase+=v*x.speed*M;let R=x.cx+Math.cos(x.phase)*x.rx,w=x.cz+Math.sin(x.phase)*x.rz,L=x.cx+Math.cos(x.phase+x.speed*.04)*x.rx,D=x.cz+Math.sin(x.phase+x.speed*.04)*x.rz;x.pos.set(R,0,w);let U=Math.abs(Math.sin(S*7+g))*.16+(x.leap>0?Math.sin((1-x.leap/1.4)*Math.PI)*1.4:0);x.root.position.set(R,U,w),x.root.rotation.y=Math.atan2(L-R,D-w),x.body.rotation.x=Math.sin(S*7+g)*.12;let C=Math.sin(S*10+g)*.65;x.legs[0].rotation.x=C,x.legs[1].rotation.x=-C,x.legs[2].rotation.x=-C,x.legs[3].rotation.x=C,x.proxy.position.set(R,.7+U,w)}),f.forEach((x,g)=>{x.panic>0&&(x.panic=Math.max(0,x.panic-v));let M=x.panic>0?2.4:1;x.phase+=v*x.speed*M;let R=x.cx+Math.cos(x.phase)*x.rx,w=x.cz+Math.sin(x.phase)*x.rz,L=x.cx+Math.cos(x.phase+x.speed*.04)*x.rx,D=x.cz+Math.sin(x.phase+x.speed*.04)*x.rz;x.pos.set(R,0,w);let U=Math.abs(Math.sin(S*(x.panic>0?15:8)+g))*(x.panic>0?.55:.14);x.root.position.set(R,U,w),x.root.rotation.y=Math.atan2(L-R,D-w),x.body.rotation.z=Math.sin(S*11+g)*.14,x.lid.rotation.x=-Math.max(0,Math.sin(S*(x.panic>0?16:6)+g))*(x.panic>0?.55:.25);let C=Math.sin(S*(x.panic>0?18:11)+g)*.8;x.footL.rotation.x=C,x.footR.rotation.x=-C,x.proxy.position.set(R,.45+U,w)}),d.forEach((x,g)=>{x.turbo>0&&(x.turbo=Math.max(0,x.turbo-v));let M=x.turbo>0?2.5:1;x.phase+=v*x.speed*M;let R=x.cx+Math.cos(x.phase)*x.rx,w=x.cz+Math.sin(x.phase)*x.rz,L=x.cx+Math.cos(x.phase+x.speed*.04)*x.rx,D=x.cz+Math.sin(x.phase+x.speed*.04)*x.rz;x.pos.set(R,0,w);let U=Math.sin(S*(x.turbo>0?14:6)+g);x.root.position.set(R,Math.abs(U)*.08,w),x.root.rotation.y=Math.atan2(L-R,D-w),x.legL.rotation.x=U*.6,x.legR.rotation.x=-U*.6,x.key.rotation.z+=v*(x.turbo>0?14:4),x.proxy.position.set(R,.8,w)}),p.forEach((x,g)=>{x.boing>0&&(x.boing=Math.max(0,x.boing-v)),x.phase+=v*x.speed;let M=x.cx+Math.cos(x.phase)*x.rx,R=x.cz+Math.sin(x.phase)*x.rz;x.pos.set(M,0,R);let w=Math.abs(Math.sin(S*4.5+g))*.35+(x.boing>0?Math.sin((1-x.boing/1.6)*Math.PI)*1.7:0);x.mesh.position.set(M,w,R),x.mesh.rotation.y=S*1.4+g,x.mesh.rotation.x=Math.sin(S*2+g)*.25,x.proxy.position.set(M,.45+w,R)}),y.forEach((x,g)=>{x.hopBoost>0&&(x.hopBoost=Math.max(0,x.hopBoost-v)),x.phase+=v*x.speed*(x.hopBoost>0?1.8:1);let M=x.cx+Math.cos(x.phase)*x.rx,R=x.cz+Math.sin(x.phase)*x.rz,w=x.cx+Math.cos(x.phase+x.speed*.04)*x.rx,L=x.cz+Math.sin(x.phase+x.speed*.04)*x.rz;x.pos.set(M,0,R);let D=Math.abs(Math.sin(S*6.5+g))*.28+(x.hopBoost>0?Math.sin((1-x.hopBoost/1.6)*Math.PI)*1.4:0);x.root.position.set(M,D,R),x.root.rotation.y=Math.atan2(w-M,L-R),x.earL.rotation.x=Math.sin(S*12+g)*.22,x.earR.rotation.x=-Math.sin(S*12+g)*.22,x.proxy.position.set(M,.4+D,R)}),m.forEach((x,g)=>{x.spinBoost>0&&(x.spinBoost=Math.max(0,x.spinBoost-v)),x.rotor.rotation.z+=v*(x.spinBoost>0?14:2.8)*(g%2?-1:1)})}}}var O1={classic:{top:"#020614",mid:"#112259",low:"#453d8c",horizon:"#e89862",fog:"#1f2a54",hemi:"#d8e6ff",groundHemi:"#191e42",sun:"#ffe8c6",a:"#38d9ff",b:"#ffd166",bloom:.3,aurora:.38},candlelight:{top:"#0a0314",mid:"#2e103b",low:"#8c323b",horizon:"#f29d44",fog:"#3b1c2e",hemi:"#ffe0be",groundHemi:"#241022",sun:"#ffd89e",a:"#ffaa33",b:"#ff5c8a",bloom:.32,aurora:.3},frost:{top:"#020817",mid:"#07254d",low:"#0e4f7d",horizon:"#2ba4d8",fog:"#103052",hemi:"#cceeff",groundHemi:"#132240",sun:"#fff4e0",a:"#00f5b8",b:"#38d9ff",bloom:.3,aurora:1},crimson:{top:"#10020d",mid:"#3b0a24",low:"#8c2444",horizon:"#eb6f75",fog:"#3b1224",hemi:"#ffd2de",groundHemi:"#260c1a",sun:"#ffe0d4",a:"#ff4d79",b:"#ffd166",bloom:.32,aurora:.35}},Lt=(i,t)=>i+Math.random()*(t-i),Ut=(i,t,e)=>new I(i,t,e),Wh=class{constructor(t,e,n){this.max=e,this.next=0,this.items=Array.from({length:e},()=>({life:0}));let s=new De;s.setAttribute("position",new Ae(new Float32Array(e*3),3)),s.setAttribute("color",new Ae(new Float32Array(e*4),4)),s.setAttribute("size",new Ae(new Float32Array(e),1)),this.material=new an({transparent:!0,depthWrite:!1,blending:n,uniforms:{map:{value:Ds},scale:{value:600}},vertexShader:"attribute float size; attribute vec4 color; uniform float scale; varying vec4 c; void main(){ c=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor=c*texture2D(map,gl_PointCoord); }"}),this.points=new os(s,this.material),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,n,s,r,o=0,a=0){Object.assign(this.items[this.next=(this.next+1)%this.max],{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,c:new yt(n),size:s,life:r,max:r,gravity:o,grow:a})}burst(t,e,n,s,r,o,a=2){for(let l=0;l<n;l++){let c=Ut(Lt(-1,1),Lt(-1,1),Lt(-1,1)).normalize().multiplyScalar(Lt(.3,1)*s);this.emit(t,c,e,r*Lt(.5,1.3),o*Lt(.6,1.2),a)}}update(t){let{position:e,color:n,size:s}=this.points.geometry.attributes,r=!1;for(let o=0;o<this.max;o++){let a=this.items[o];if(a.life<=0){s.getX(o)!==0&&(s.setX(o,0),r=!0);continue}r=!0,a.life-=t,a.vy-=a.gravity*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,e.setXYZ(o,a.x,a.y,a.z);let l=a.life/a.max;n.setXYZW(o,a.c.r,a.c.g,a.c.b,l>.625?1:l<0?0:l*1.6),s.setX(o,a.size+a.grow*(a.max-a.life))}r&&(e.needsUpdate=n.needsUpdate=s.needsUpdate=!0)}},Xh=class{constructor(t,e={}){this.canvas=t,this.onSelectSanta=e.onSelectSanta||(()=>{}),this.onHoverSanta=e.onHoverSanta||(()=>{}),this.onPropInteract=e.onPropInteract||(()=>{}),this.onProximityChange=e.onProximityChange||(()=>{}),this.santas=[],this.keys={},this.touchMove={x:0,z:0},this.nearestTarget=null,this._lastProxKey="",this.revealedIds=new Set,this.participantMap=new Map,this.hideRevealed=!0,this.showNameTags=!0,this.highlightedSantaId=null,this.themeId="frost",this.hovered=null,this.timers={tree:0,church:0,snowman:0,sleigh:0},this.time=0,this.tags=[],this.layer=document.createElement("div"),this.layer.className="tag-layer",t.parentElement.insertBefore(this.layer,t.nextSibling),this.bounds={hw:13,z0:-2.5,z1:11},this.mobile=Ne,this.lowEnd=Mi;try{this.renderer=new Ql({canvas:t,antialias:!this.lowEnd,precision:this.lowEnd?"mediump":"highp",powerPreference:"high-performance"})}catch{this.renderer=null,this.layer.innerHTML='<p class="no-webgl">3D graphics are not available in this browser. You can still use \u201CRandom Pick\u201D and the roster.</p>';return}this.quality=this.lowEnd?0:this.mobile?1:2,this.renderer.toneMapping=Co,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!(this.lowEnd&&this.mobile),this.renderer.shadowMap.type=this.mobile||this.lowEnd?As:al,this.renderer.shadowMap.autoUpdate=!(this.mobile||this.lowEnd),this._shadowFrame=2,this._tmpA=new I,this._tmpB=new I,this._tmpFwd=new I,this._tmpRight=new I,this._tmpV2=new at,this._upAxis=new I(0,1,0),this._lastPropCheck=0,this._hoveredProp=null,this._pointerDirty=!1,this._buildScene(),this._buildCamera(),this._bindEvents(),this.setTheme("frost"),this._applyQuality(!1)}_buildScene(){let t=this.scene=new hr;t.fog=null,this.uni={time:{value:0},top:{value:new yt},mid:{value:new yt},low:{value:new yt},horizon:{value:new yt},a:{value:new yt},b:{value:new yt},strength:{value:.25},scale:{value:1}};let e=this.uni;this.sky=new Wt(new Qe(190,36,24),new an({side:Sn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 top,mid,low,horizon; uniform float time; varying vec3 p;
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
        }`})),t.add(this.sky);let n=this.lowEnd?2:4,s=this.lowEnd?48:120;for(let p=0;p<n;p++){let y=new Wt(new fn(250,38,s,1),new an({transparent:!0,depthWrite:!1,fog:!1,side:wn,blending:dn,uniforms:{time:e.time,a:e.a,b:e.b,strength:e.strength,seed:{value:p*2.1}},vertexShader:"uniform float time,seed; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(p.x*.04+time*.28+seed)*8.; p.z+=cos(p.x*.065+time*.22+seed)*11.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float time,seed,strength; uniform vec3 a,b; varying vec2 v; void main(){ float ray=.5+.5*sin(v.x*105.+sin(v.x*25.+time*.45+seed)*4.5); float f=smoothstep(0.,.18,v.y)*pow(max(0.,1.-v.y),1.45)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x); gl_FragColor=vec4(mix(a,b,v.y+.35*sin(v.x*5.+seed)),f*ray*strength*.62); }"}));y.position.set((p-1.5)*20,22+p*5.2,-124-p*6),t.add(y)}let r=(p,y,m)=>{let _=new Float32Array(p*3),b=new Float32Array(p);for(let A=0;A<p;A++)y().toArray(_,A*3),b[A]=Math.random();let S=new De;S.setAttribute("position",new Ae(_,3)),S.setAttribute("seed",new Ae(b,1));let v=new os(S,m);return v.frustumCulled=!1,t.add(v),v};r(this.lowEnd?450:this.mobile?900:1600,()=>{let p=Lt(0,6.283),y=Math.pow(Math.random(),1.15)*.9+.08,m=Math.sqrt(1-y*y);return Ut(Math.cos(p)*m,y,Math.sin(p)*m).multiplyScalar(170)},new an({transparent:!0,depthWrite:!1,fog:!1,blending:dn,uniforms:e,vertexShader:"attribute float seed; uniform float time,scale; varying float a; void main(){ a=.42+.58*sin(time*(1.+seed*3.)+seed*40.); gl_PointSize=(1.1+seed*seed*2.8)*scale; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(.95,.97,1.,a*smoothstep(.5,.1,d)); }"}));let o=this.lowEnd?[[90,.055,.6]]:this.mobile?[[140,.045,.55],[75,.075,.85]]:[[260,.045,.55],[140,.075,.85]];this.snow=o.map(([p,y,m])=>r(p,()=>Ut(Lt(-28,28),Lt(0,20),Lt(-20,14)),new an({transparent:!0,depthWrite:!1,blending:dn,uniforms:{time:e.time,scale:e.scale,size:{value:y},speed:{value:m}},vertexShader:"attribute float seed; uniform float time,scale,size,speed; varying float a; varying vec3 col; void main(){ vec3 p=position; p.y=mod(p.y-time*speed*(.6+seed*.5),20.); p.x+=sin(time*.7+seed*30.)*.55; p.z+=cos(time*.5+seed*17.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); a=.45+.45*seed; col=mix(vec3(0.85,0.96,1.0), vec3(1.0,0.9,0.65), step(0.65, seed)); gl_PointSize=min(12.,size*scale*650./max(1.,-m.z)); gl_Position=projectionMatrix*m; }",fragmentShader:"varying float a; varying vec3 col; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,a*smoothstep(.5,.12,d)); }"}))),this.sleigh=Rd(),this.sleigh.group.scale.setScalar(.95),t.add(this.sleigh.group),this.hemi=new bo("#cceeff","#132240",.78),this.sun=new ws("#fff2dc",1.62),this.sun.position.set(16,22,18),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:24,bottom:-20,near:1,far:80}),this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4;let a=new ws("#48cfff",.85);a.position.set(-10,14,-24);let l=new ws("#fff0de",.44);l.position.set(-4,9,26),t.add(this.hemi,this.sun,a,l);let c=this.floor=vd();if(this.mobile||(this.reflector=new ko(new Qn(30.4,72),{clipBias:.003,textureWidth:512,textureHeight:512,color:4149888,multisample:0}),this.reflector.rotation.x=-Math.PI/2,this.reflector.position.set(0,-.02,2),t.add(this.reflector)),t.add(this.floor.group,Sd()),this.moon=Pd(),this.lakes=Id(),t.add(this.moon,this.lakes),this.details=Nd(t),this.city=Hd(t),this.land=kd(t),this.citadel=bd(),this.pavilion=Ed(),this.skyGarden=Td(),this.islands=wd(),this.nameBoard=Cd(window.BCOPZ_CONFIG?.batchName||"BCOPZ"),this.lamps=[0,1,2,3].map(()=>Ad()),t.add(this.citadel.group,this.pavilion.group,this.skyGarden.group,this.islands.group,this.nameBoard.group,...this.lamps),Pr(this.pavilion.group),Pr(this.citadel.group,[this.citadel.crystalGroup,this.citadel.fountainJet,this.citadel.ripple1,this.citadel.ripple2]),Pr(this.lakes),Pr(this.nameBoard.group,this.nameBoard.bulbs||[]),this.lamps.forEach(p=>Pr(p)),this.lampLights=this.mobile?[]:[0,1].map(()=>{let p=new wi("#ffc468",22,16,1.6);return t.add(p),p}),!this.mobile)for(let p of[-13.5,13.5]){let y=new wi("#ffca76",20,18,1.5);y.position.set(p,3.8,12.5),t.add(y)}this.actors=Ld(t);let h=new fn(1,1).rotateX(-Math.PI/2),u=(p,y,m,_=Ds)=>{let b=new Je(h,new he({map:_,color:p,opacity:y,transparent:!0,depthWrite:!1}),m);return b.frustumCulled=!1,b.count=0,t.add(b),b};this.contact=u("#121630",.48,Wo),this.prints=u("#4c5c88",.14,260),this.printList=[];let f=en(512,512,p=>{let y=p.createRadialGradient(256,256,20,256,256,240);y.addColorStop(0,"rgba(255,240,180,0.65)"),y.addColorStop(.55,"rgba(255,205,95,0.22)"),y.addColorStop(1,"rgba(255,200,80,0)"),p.fillStyle=y,p.fillRect(0,0,512,512),p.strokeStyle="#ffffff",p.shadowColor="#ffe28a",p.shadowBlur=this.mobile?0:18,p.lineWidth=10,p.beginPath(),p.arc(256,256,150,0,Math.PI*2),p.stroke(),p.lineWidth=5,p.beginPath(),p.arc(256,256,195,0,Math.PI*2),p.stroke(),p.lineWidth=4,p.setLineDash([22,16]),p.beginPath(),p.arc(256,256,224,0,Math.PI*2),p.stroke()});this.rings=u("#ffffff",1,Wo,f),this.rings.material.blending=dn,this.rings.setColorAt(0,new yt),this.proxRing=new Wt(new de(.92,.05,10,36).rotateX(Math.PI/2),new he({color:"#7ef0ff",transparent:!0,opacity:.88})),this.proxRing.visible=!1,t.add(this.proxRing),this.fx=new Wh(t,this.lowEnd?360:this.mobile?800:1800,dn),this.rockets=[],this.ray=new Ao,this.proxies=[];let d=(p,y,m)=>{let _=new Wt(m,new he({visible:!1}));return _.userData={id:p,label:y},t.add(_),this.proxies.push(_),_};this.hit={citadel:d("citadel","\u{1F384} Tap the Grand Christmas Tree!",new $e(4.5,5.5,14,12)),workshop:d("workshop","\u{1F385} Visit Santa's Workshop!",new un(6.5,6,5.5)),lakeL:d("lake","\u2744\uFE0F Frozen Crystal Lake!",new $e(12,12,1.8,16)),lakeR:d("lake","\u2744\uFE0F Frozen Crystal Lake!",new $e(12,12,1.8,16)),pavilion:d("pavilion","\u{1F3DB} Explore Santa Town Pavilion!",new un(9,5,9)),garden:d("garden","\u{1F338} Visit Sky Garden Island!",new Qe(6,10,8)),islands:d("islands","\u2728 Wish Upon Magic Islands!",new un(20,8,10)),board:d("board","\u{1F384} BCOPZ Merry Christmas!",new un(6.5,2,1.1))},this.proxies.push(...this.land.proxies)}_layout(t){let e=t<.95,n=e?6.6:Math.min(15.5,8.2+(t-.95)*8),s=e?12.6:9.4;this.bounds={hw:n,z0:-4.2,z1:s},this.citadel.group.position.set(0,0,-10.8),this.citadel.group.scale.setScalar(e?.85:1),this.pavilion.group.position.set(e?-7.2:-n-2.6,0,e?-4:-1.5),this.pavilion.group.rotation.y=.35,this.pavilion.group.scale.setScalar(e?.72:1),this.skyGarden.group.position.set(e?6.8:n+3.4,e?4.2:4.8,e?-7.5:-4.2),this.skyGarden.group.scale.setScalar(e?.72:1),this.nameBoard.group.position.set(0,0,e?14:10.7),this.nameBoard.group.scale.setScalar(e?.72:1);let r=[[-n*.62,-3.5],[n*.62,-3.5],[-n-.5,6.2],[n+.5,6.2]];this.lamps.forEach((o,a)=>o.position.set(r[a][0],0,r[a][1])),this.lampLights.forEach((o,a)=>o.position.set(r[a+2][0],3,r[a+2][1])),this.hit.citadel.position.set(0,6.5,-10.8),this.hit.workshop.position.set(20.2,2.6,-21),this.hit.lakeL.position.set(-34.5,.5,-1.5),this.hit.lakeR.position.set(34.5,.5,1.5),this.hit.pavilion.position.copy(this.pavilion.group.position).add(Ut(2,2.2,2)),this.hit.garden.position.copy(this.skyGarden.group.position).add(Ut(0,2.5,0)),this.hit.islands.position.set(-14,14,-40),this.hit.board.position.set(0,.95,e?14:10.7),this.hit.board.scale.setScalar(e?.72:1),this.home=e?{pos:Ut(0,14,38),target:Ut(0,5,0),fov:2*Fe.radToDeg(Math.atan(8.6/(39*t)))}:{pos:Ut(0,9.2,28.4),target:Ut(0,4.3,-1.5),fov:Math.max(40,2*Fe.radToDeg(Math.atan(15/(25*t))))},this.camera.fov=Math.min(68,this.home.fov),this.camera.updateProjectionMatrix(),this.tall=e}_buildCamera(){this.camera=new Nn(42,1.6,.5,420);let t=this.controls=new ic(this.camera,this.canvas);t.enableDamping=!0,t.dampingFactor=.065,t.rotateSpeed=.52,t.zoomToCursor=!1,t.minDistance=4.5,t.maxDistance=58,t.minPolarAngle=.35,t.maxPolarAngle=1.48,t.screenSpacePanning=!0,t.addEventListener("start",()=>this.flight=null);let e=new hr;e.add(new Wt(new Qe(20,16,10),new he({color:"#2c3c72",side:Sn})));for(let[s,r,o,a,l,c]of[["#ffd68a",7,8,6,8,2.8],["#7fe0ff",5.5,-10,10,2,3.2],["#ffe4b8",5,-4,2,-12,2.2],["#ff9eb8",3.5,14,4,-8,2]]){let h=new Wt(new Qe(c),new he({color:new yt(s).multiplyScalar(r)}));h.position.set(o,a,l),e.add(h)}let n=new Ar(this.renderer);this.scene.environment=n.fromScene(e,.04).texture,this.scene.environmentIntensity=.68,n.dispose()}_syncPixelRatio(){let t=window.devicePixelRatio||1,e=this.canvas.clientWidth||window.innerWidth||1280,n=this.canvas.clientHeight||window.innerHeight||720,s=e*n>2e6,r=this.mobile?this.quality===1?1.3:1:this.quality===2?s?1.5:2:t>=1.5?1.5:t;this.pixelRatio=Math.min(t,r),this.renderer.setPixelRatio(this.pixelRatio)}_applyQuality(t=!0){let e=this.quality;this._syncPixelRatio(),this.renderer.shadowMap.enabled=e>0,this.sun.castShadow=e>0;let n=this.mobile?768:e===2?2048:1024;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.snow[0].visible=this.lowEnd||e>0,this.reflector&&(this.reflector.visible=!this.mobile&&e===2),this._resize(t)}_resize(t=!1){let e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;if(!e||!n)return;let s=this.tall;this._syncPixelRatio(),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this._layout(e/n),this.width=e,this.height=n,this.uni.scale.value=this.pixelRatio*n/900,this.fx.material.uniforms.scale.value=this.pixelRatio*n/(2*Math.tan(Fe.degToRad(this.camera.fov/2))),(!t||s!==this.tall)&&this.resetCamera(!0)}flyToLandmark(t){if(this.camera){if(t==="plaza")return this.resetCamera();if(t==="tree"||t==="citadel")this.flight={target:Ut(0,4.6,-11.4),pos:Ut(0,8.2,5.5)};else if(t==="workshop")this.flight={target:Ut(20.2,2.5,-21),pos:Ut(13.5,5.8,-11.5)};else if(t==="lake")this.flight={target:Ut(-31.5,1,-1.5),pos:Ut(-17.5,6.5,8.5)};else if(t==="town"||t==="village")this.flight={target:Ut(-17.5,2.6,-15.5),pos:Ut(-8.5,6.8,-2.5)};else if(t==="island")this.flight={target:Ut(-4,11.5,-24),pos:Ut(-2,11.5,16)};else if(t==="garden"){let e=this.skyGarden.group.position.clone().add(Ut(-1.5,2.2,0));this.flight={target:e,pos:e.clone().add(Ut(-8.5,3.2,14.5))}}}}setMoveInput(t,e){this.touchMove.x=Fe.clamp(t||0,-1,1),this.touchMove.z=Fe.clamp(e||0,-1,1)}interactNearest(){let t=this.nearestTarget;return t?t.kind==="santa"?(t.santa.waveTimer=2,t.santa.jumpTimer=.65,this.onSelectSanta(t.santa),!0):t.kind==="prop"?(this._interact(t.prop),!0):!1:!1}updateParticipant(t){t&&this.participantMap.set(t.id,t)}setParticipants(t,e){this.participantMap=new Map(t.map(u=>[u.id,u]));let n=e&&e.length===t.length?e:t.map(u=>u.id),s=Math.min(Wo,n.length),{hw:r,z0:o,z1:a}=this.bounds,l=Math.max(1,Math.ceil(Math.sqrt(s*r*2/(a-o)))),c=Math.max(1,Math.ceil(s/l)),h=Math.max(.76,Math.min(1.16,1.16-(s-65)*.0028));this.santas=n.slice(0,s).map((u,f)=>{let d=this.santas[f]||{santaIndex:f+1,x:-r+(f%l+Lt(.25,.75))/l*r*2,z:o+(Math.floor(f/l)+Lt(.25,.75))/c*(a-o),heading:Lt(0,6.283),yaw:Lt(-1,1),speed:Lt(.85,1.35),walkPhase:Lt(0,6.283),pauseTimer:Math.random()<.16?Lt(.8,2.2):0,waveTimer:0,jumpTimer:0,vanishTimer:0,y:0,climbing:!1,vanishing:!1,visible:1,moving:!1};return d.participantId=u,d.size=h*(.96+f%5*.022),d}),this.hovered&&!this.santas.includes(this.hovered)&&(this.hovered=null)}setTheme(t){let e=O1[t];if(!(!e||!this.scene)){this.themeId=t;for(let n of["top","mid","low","horizon","a","b"])this.uni[n].value.set(e[n]);this.uni.strength.value=e.aurora,this.scene.fog&&this.scene.fog.color.set(e.fog),this.hemi.color.set(e.hemi),this.hemi.groundColor.set(e.groundHemi),this.sun.color.set(e.sun),this.floor?.apronMat&&this.floor.apronMat.color.set(e.hemi).lerp(new yt(e.low),.38),this.bloomBase=e.bloom}}setRevealedIds(t){this.revealedIds=new Set(t);for(let e of this.santas)this.revealedIds.has(e.participantId)||(e.vanishing=!1,e.vanishTimer=0)}setOptions({hideRevealed:t,showNameTags:e}){typeof t=="boolean"&&(this.hideRevealed=t),typeof e=="boolean"&&(this.showNameTags=e)}_chest(t,e=.9){return Ut(t.x,(t.y||0)+e*t.size,t.z)}_surfaceAt(t,e){let n=0,s=this.tall?.85:1,r=Math.hypot(t,e+10.8)/s,o=Math.hypot(t,e+9.2)/s;if(r<9.4&&o>3.2){let h=Fe.clamp((9.4-r)/2.2,0,1);n=Math.max(n,(.16+h*.8)*s)}let a=this.pavilion.group.position,l=this.tall?.72:1,c=Math.hypot(t-a.x,e-a.z)/l;c<6.8&&c>4.6&&(n=Math.max(n,(c<6?.42:.21)*l));for(let[h,u,f]of[[-12.8,8.2,2.5],[12.8,8.2,2.5],[-15.8,-1.5,1.8],[15.8,-1.5,1.8]]){let d=Math.hypot(t-h,e-u);d<f+.15&&(n=Math.max(n,d<f*.72?.72:.6))}for(let[h,u]of[[-11.6,15.8],[11.6,15.8],[-19.4,5.2],[19.4,5.2]])Math.hypot(t-h,e-u)<1.15&&(n=Math.max(n,.28));for(let[h,u]of[[-19.8,1.2],[19.8,1.2],[-17.2,9.8],[17.2,9.8],[-8.4,-15.6],[8.4,-15.6]])Math.hypot(t-h,e-u)<.95&&(n=Math.max(n,.52));return n}_isShown(t){return t.vanishing||!(this.hideRevealed&&this.revealedIds.has(t.participantId))}startSantaVanish(t){if(!t||(t.vanishing=!0,t.vanishTimer=1.1,t.waveTimer=1.1,!this.fx))return;let e=this._chest(t);this.fx.burst(e,"#ffd166",90,5,.34,1.2),this.fx.burst(e,"#88e6ff",40,7,.24,.8,0),this.fx.burst(e,"#ffffff",35,2,.6,1,.5),this.fx.emit(e,Ut(0,0,0),"#ffd98a",4.5,.5)}restoreSanta(t){t.vanishing=!1,t.vanishTimer=0,this.fx?.burst(this._chest(t),"#ffd166",40,2.5,.28,1)}spawnSparkles(t,e,n=18,s="#ffd166"){this.fx?.burst(Ut(t,1,e),s,n,3,.25,1)}highlightSanta(t){this.highlightedSantaId=t;let e=this.santas.find(n=>n.santaIndex===t);!e||!this.camera||(e.pauseTimer=4,this.fx.burst(this._chest(e,1.4),"#ffd166",35,2.4,.26,1),this._flyTo(this._chest(e),14))}_flyTo(t,e){let n=this.camera.position.clone().sub(this.controls.target).normalize();this.flight={target:t.clone(),pos:t.clone().addScaledVector(n,e)}}resetCamera(t){this.camera&&(this.flight={target:this.home.target.clone(),pos:this.home.pos.clone()},t===!0&&(this.camera.position.copy(this.home.pos),this.controls.target.copy(this.home.target),this.flight=null,this.controls.update()))}adjustZoom(t){if(!this.camera)return;let e=this.camera.position.clone().sub(this.controls.target),n=Fe.clamp(e.length()*(1-t),4.5,58);this.flight={target:this.controls.target.clone(),pos:this.controls.target.clone().add(e.setLength(n))}}spawnShootingStar(t){this.shooting={pos:t?t.clone():Ut(Lt(-50,30),Lt(22,34),-80),vel:Ut(Lt(30,45),Lt(-12,-6),0),life:1.1}}_screen(t){let e=this._tmpA.copy(t).project(this.camera);return{x:(e.x+1)/2*this.width,y:(1-e.y)/2*this.height,visible:e.z<1}}_pickSanta(t,e){let n=null,s=1/0;for(let r of this.santas){if(r.vanishing||!this._isShown(r))continue;this._tmpB.set(r.x,r.y||0,r.z);let o=this._screen(this._tmpB);this._tmpB.set(r.x,(r.y||0)+1.7*r.size,r.z);let a=this._screen(this._tmpB),l=Math.max(16,o.y-a.y),c=Math.max(20,l*.65);if(Math.abs(t-o.x)>c||e<a.y-4||e>o.y+6)continue;let h=this.camera.position.distanceToSquared(this._tmpB);h<s&&(n=r,s=h)}return n}_rayFrom(t,e){return this._tmpV2.set(t/this.width*2-1,1-e/this.height*2),this.ray.setFromCamera(this._tmpV2,this.camera),this.ray}_pickProp(t,e){return this._rayFrom(t,e).intersectObjects(this.proxies,!1)[0]?.object||null}_interact(t){let e=t.userData.id;if(e==="citadel")this.timers.tree=3.2,this.fx.burst(Ut(0,12.2,-12.4),"#ffd478",95,7,.42,1.6),this.fx.burst(Ut(0,10.6,-12.4),"#8ae6ff",75,6,.36,1.5);else if(e==="workshop")this.fx.burst(Ut(20.2,3.6,-19.5),"#ffd478",80,5.2,.34,1.4),this.fx.burst(Ut(20.2,4.4,-19.5),"#ff5c7c",50,4.2,.28,1.2);else if(e==="lake"){let n=this.controls.target.x>0?34.5:-34.5;this.fx.burst(Ut(n,.8,0),"#9ceeff",85,5.5,.32,1.4)}else if(e==="pavilion")this.timers.church=2.6,this.fx.burst(this.pavilion.group.position.clone().add(Ut(2.5,3.6,3.5)),"#ffd478",55,4,.32,1.3,.5);else if(e==="garden")this.timers.snowman=2.4,this.fx.burst(this.skyGarden.group.position.clone().add(Ut(0,4.2,0)),"#ff9ce6",65,3.6,.34,1.4);else if(e==="islands"){this.timers.sleigh=3,this.spawnShootingStar();let n=["#ffd166","#7fe0ff","#ff9ce6","#ffffff"];for(let s=0;s<6;s++)this.rockets.push({delay:s*.2,at:Ut(Lt(-10,10),Lt(7,13),Lt(-4,6)),color:n[s%4]})}else if(e==="board"){let n=this.nameBoard.group.position;this.fx.burst(Ut(n.x,1.35,n.z),"#ffd478",75,4.2,.32,1.3),this.fx.burst(Ut(n.x,1.1,n.z),"#ff5c7c",45,3.6,.26,1.1)}else t.userData.land&&this.land.interact(e,this.fx);this.onPropInteract(e)}_bindEvents(){let t,e=()=>{clearTimeout(t),t=setTimeout(()=>this._resize(!0),120)};window.addEventListener("resize",e),typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e),this._resizeObserver.observe(this.canvas));let n=window.devicePixelRatio||1,s=()=>{let u=matchMedia(`(resolution: ${n}dppx)`),f=()=>{u.removeEventListener("change",f),n=window.devicePixelRatio||1,this._resize(!0),s()};u.addEventListener("change",f)};s();let r=this.canvas,o=u=>{let f=r.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]},a=null,l=0,c=0;r.addEventListener("pointerdown",u=>{l++,a=l===1&&u.button===0?{x:u.clientX,y:u.clientY,moved:!1}:null}),r.addEventListener("pointermove",u=>{if(a&&Math.hypot(u.clientX-a.x,u.clientY-a.y)>7&&(a.moved=!0),u.pointerType==="touch")return;let[f,d]=o(u);if(this.pointer={x:f,y:d},this._pointerDirty=!0,u.buttons===0&&this.time-c>.05){c=this.time;let p=this._rayFrom(f,d).ray;this.fx.emit(p.at(12,this._tmpA),Ut(Lt(-.2,.2),Lt(0,.5),0),"#ffeaa7",.09,.5)}});let h=()=>{l=Math.max(0,l-1)};r.addEventListener("pointercancel",()=>{h(),a=null}),window.addEventListener("pointerup",h),r.addEventListener("pointerup",u=>{if(!a||a.moved)return;a=null;let[f,d]=o(u),p=this._pickSanta(f,d);if(p){p.waveTimer=2,p.jumpTimer=.65,this.onSelectSanta(p);return}let y=this._pickProp(f,d);if(y)return this._interact(y);let m=this._rayFrom(f,d).ray,_=m.intersectPlane(new Mn(Ut(0,1,0),0),new I);_&&_.length()<32?this.fx.burst(_.setY(.2),"#8ce6ff",16,1.8,.18,.7):(this.spawnShootingStar(m.at(110,new I)),this.onPropInteract("sky"))}),r.addEventListener("pointerleave",()=>{this.pointer=null,this._hoveredProp=null}),r.addEventListener("dblclick",u=>{let[f,d]=o(u);if(this._pickSanta(f,d))return;if(this.camera.position.distanceTo(this.controls.target)<this.home.pos.distanceTo(this.home.target)*.8)return this.resetCamera();let p=this._rayFrom(f,d).intersectObjects(this.proxies,!1)[0]?.point||this.ray.ray.intersectPlane(new Mn(Ut(0,1,0),-1),new I);p&&p.length()<30&&this._flyTo(p,14)}),r.addEventListener("webglcontextlost",u=>u.preventDefault()),r.addEventListener("webglcontextrestored",()=>location.reload()),window.addEventListener("keydown",u=>{let f=document.activeElement?.tagName;f==="INPUT"||f==="TEXTAREA"||document.querySelector(".modal-backdrop:not(.hidden)")||(this.keys[u.code]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(u.code)&&(this.flight=null,u.code.startsWith("Arrow")&&u.preventDefault()),(u.code==="KeyE"||u.code==="Space")&&!u.repeat&&this.interactNearest()&&u.preventDefault())}),window.addEventListener("keyup",u=>{this.keys[u.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.touchMove={x:0,z:0}})}start(){if(!this.renderer)return;let t=this.lowEnd||this.mobile?1:2,e=performance.now(),n=0,s=e,r=0,o=0,a=(l=performance.now())=>{n=0,s=l,r=0,o=0};document.addEventListener("visibilitychange",()=>a()),window.addEventListener("focus",()=>a()),this.renderer.setAnimationLoop(l=>{let c=Math.min(.05,(l-e)/1e3);if((l-e>300||document.hidden)&&(n=0,s=l),e=l,this.update(c),(this.mobile||this.lowEnd)&&this.sun.castShadow&&(this._shadowFrame=(this._shadowFrame+1)%3)===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera),document.hidden||document.hasFocus&&!document.hasFocus()){n=0,s=l;return}if(n++,l-s>3e3){let h=n*1e3/(l-s);n=0,s=l;let u=!this.mobile&&this.quality===2?38:24,f=!this.mobile&&this.quality===1?56:48;h<u?(o=0,++r>=2&&this.quality>0&&(this.quality--,r=0,this._applyQuality(!0))):h>=f?(r=0,++o>=2&&this.quality<t&&(this.quality++,o=0,this._applyQuality(!0))):(r=0,o=0)}})}_walk(t){let{hw:e,z0:n,z1:s}=this.bounds,r=this.tall?.85:1,o=this.pavilion.group.position,a=this.tall?.72:1,l=[...this.lamps.map(h=>h.position),Ut(0,0,-9.2),Ut(0,0,-12.4),Ut(o.x,0,o.z),Ut(-15.2,0,13.8),Ut(15.2,0,13.8),Ut(-9.6,0,12.2),Ut(9.6,0,12.2),...this.land.obstacles.map(h=>h.pos)],c=[.85,.85,.85,.85,3.3*r,4.1*r,4.7*a,2.2,2.2,.95,.95,...this.land.obstacles.map(h=>h.r)];for(let h of this.santas){if(h.waveTimer=Math.max(0,h.waveTimer-t),h.jumpTimer=Math.max(0,h.jumpTimer-t),h.visible=this._isShown(h)?1:0,h.moving=!1,h.climbing=!1,h.vanishing){h.vanishTimer-=t,h.vanishTimer<=0&&(h.vanishTimer=0,h.vanishing=!1,h.visible=this._isShown(h)?1:0);continue}if(!h.visible)continue;let u=Math.atan2(this.camera.position.x-h.x,this.camera.position.z-h.z),f=Math.hypot(this.controls.target.x-h.x,this.controls.target.z-h.z),d=h.yaw;if(h===this.hovered||f<3.6)h.waveTimer=Math.max(h.waveTimer,.38),h===this.hovered&&h.jumpTimer<=0&&(h.jumpTimer=.55),d=f<3.6?Math.atan2(this.controls.target.x-h.x,this.controls.target.z-h.z):u;else if(h.pauseTimer>0)h.pauseTimer-=t,d=u;else if(Math.random()<t*.14)h.pauseTimer=Lt(.9,2.4),Math.random()<.6&&(h.waveTimer=h.pauseTimer);else{Math.random()<t*.85&&(h.heading+=Lt(-.85,.85));let _=Math.sin(h.heading),b=Math.cos(h.heading);for(let x=0;x<this.santas.length;x++){let g=this.santas[x];if(g===h||!g.visible)continue;let M=1.3*h.size,R=h.x-g.x,w=h.z-g.z,L=R*R+w*w;if(L<M*M&&L>1e-4){let D=Math.sqrt(L),U=(M-D)/M*2.6;_+=R/D*U,b+=w/D*U}}for(let x=0;x<l.length;x++){let g=l[x],M=c[x]+.4,R=h.x-g.x,w=h.z-g.z,L=R*R+w*w;if(L<M*M&&L>1e-4){let D=Math.sqrt(L),U=(M-D)/M*4;_+=R/D*U,b+=w/D*U}}h.x<-e+1&&(_+=1.5),h.x>e-1&&(_-=1.5),h.z<n+1&&(b+=1.5),h.z>s-1&&(b-=1.5);let S=Math.hypot(_,b)||1;h.heading=Math.atan2(_,b),h.x=Fe.clamp(h.x+_/S*h.speed*t,-e,e),h.z=Fe.clamp(h.z+b/S*h.speed*t,n,s),h.moving=!0,d=h.heading;let v=h.walkPhase;h.walkPhase+=t*(4.2+h.speed*3);let A=Math.floor(h.walkPhase/Math.PI);if(A!==Math.floor(v/Math.PI)){let x=A%2?.14:-.14;this.printList.push({x:h.x+Math.cos(h.yaw)*x,y:(h.y||0)+.04,z:h.z-Math.sin(h.yaw)*x,yaw:h.yaw,life:1.8}),this.printList.length>(this.mobile?90:260)&&this.printList.shift()}}let p=this._surfaceAt(h.x,h.z),y=h.y||0,m=p-y;h.y=y+m*Math.min(1,t*8),m>.04&&h.moving?h.climbing=!0:m<-.16&&h.jumpTimer<=0&&(h.jumpTimer=.35),h.yaw+=Math.atan2(Math.sin(d-h.yaw),Math.cos(d-h.yaw))*Math.min(1,t*8)}}_updateMovement(t){let e=this.keys,n=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0)+this.touchMove.x,s=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)+this.touchMove.z;if(!n&&!s)return;let r=Math.hypot(n,s)||1;n/=r,s/=r;let o=this._tmpFwd;this.camera.getWorldDirection(o),o.y=0,o.lengthSq()<1e-4&&o.set(0,0,-1),o.normalize();let a=this._tmpRight.crossVectors(o,this._upAxis).normalize(),l=e.ShiftLeft||e.ShiftRight?1.55:1,c=t*10.5*l,h=(o.x*s+a.x*n)*c,u=(o.z*s+a.z*n)*c,f=this.controls.target,d=Fe.clamp(f.x+h,-36,36),p=Fe.clamp(f.z+u,-24,24),y=d-f.x,m=p-f.z;f.x=d,f.z=p;let b=(Math.max(.9,this._surfaceAt(d,p)+1.15)-f.y)*Math.min(1,t*5);f.y+=b,this.camera.position.x+=y,this.camera.position.z+=m,this.camera.position.y=Math.max(1.8,this.camera.position.y+b),Math.random()<t*10&&this.fx.emit(Ut(d+Lt(-.4,.4),.15,p+Lt(-.4,.4)),Ut(0,Lt(.3,.8),0),"#9ceeff",.14,.7)}_updateProximity(t){let e=this.controls.target.x,n=this.controls.target.z,s=null,r=1/0;for(let a of this.proxies){let l=a.userData.id==="lake"?12:7.5,c=Math.hypot(a.position.x-e,a.position.z-n);c<l&&c<r&&(r=c,s={kind:"prop",prop:a,x:a.position.x,y:.18,z:a.position.z,r:2.2,label:a.userData.label,hint:"Tap to Interact"})}if(this.nearestTarget=s,s){this.proxRing.visible=!0,this.proxRing.position.set(s.x,s.y,s.z);let a=s.r*(1+Math.sin(t*5)*.08);this.proxRing.scale.setScalar(a),this.proxRing.material.color.set("#7ef0ff")}else this.proxRing.visible=!1;let o=s?`${s.kind}:${s.label}`:"";o!==this._lastProxKey&&(this._lastProxKey=o,this.onProximityChange(s?{label:s.label,hint:s.hint}:null))}update(t){this.time+=t;let e=this.time,n=this.timers;this.uni.time.value=e;for(let y in n)n[y]=Math.max(0,n[y]-t);if(this.flight){let y=1-Math.exp(-t*5);this.camera.position.lerp(this.flight.pos,y),this.controls.target.lerp(this.flight.target,y),this.camera.position.distanceTo(this.flight.pos)<.05&&(this.flight=null)}this._updateMovement(t);let s=this.controls.target;s.set(Fe.clamp(s.x,-36,36),Fe.clamp(s.y,.5,16),Fe.clamp(s.z,-24,24)),this.controls.update();let r=this.pointer?this._pickSanta(this.pointer.x,this.pointer.y):null;r!==this.hovered&&(this.hovered=r,this.onHoverSanta(r)),!this.pointer||r?this._hoveredProp=null:(this._pointerDirty||e-this._lastPropCheck>.09)&&(this._pointerDirty=!1,this._lastPropCheck=e,this._hoveredProp=this._pickProp(this.pointer.x,this.pointer.y));let o=this._hoveredProp;this.canvas.style.cursor=r||o?"pointer":"grab",this._walk(t),this._updateProximity(e);let a=this.dummy||=new Ie,l=(y,m,_,b,S,v,A,x=0)=>{a.position.set(_,b,S),a.rotation.set(0,x,0),a.scale.set(v,1,A),a.updateMatrix(),y.setMatrixAt(m,a.matrix)},c=0,h=new yt;this.santas.forEach((y,m)=>{let _=y.y||0,b=y===this.hovered,S=this.highlightedSantaId===y.santaIndex,v=this.nearestTarget?.santa===y;this.actors.pose(m,y,e);let A=y.visible*y.size*(y.vanishing?y.vanishTimer/1.1:1);if(l(this.contact,m,y.x,_+.045,y.z,A*1.25,A*1.05),y.visible&&!y.vanishing&&(b||S||v||this.revealedIds.has(y.participantId))){let x=y.size*(b||S||v?2.5+Math.sin(e*5)*.14:1.5);l(this.rings,c,y.x,_+.075,y.z,x,x,e*1.2),this.rings.setColorAt(c++,h.set(S||v?"#78ecff":b?"#ffd875":"#4fbf8a").multiplyScalar(b||S||v?2.2:.85)),(b||S||v)&&Math.random()<t*16&&this.fx.emit(Ut(y.x+Lt(-.7,.7),_+.15,y.z+Lt(-.7,.7)),Ut(0,Lt(.7,1.6),0),"#ffd875",.14,.85)}}),this.actors.commit(this.santas.length),this.contact.count=this.santas.length,this.rings.count=c;let u=0;for(let y=0;y<this.printList.length;y++){let m=this.printList[y];if((m.life-=t)>0){this.printList[u]=m;let _=m.life<1?m.life:1;l(this.prints,u++,m.x,m.y??.04,m.z,.2*_,.32*_,m.yaw)}}this.printList.length=u,this.prints.count=u;for(let y of[this.contact,this.rings,this.prints])y.instanceMatrix.needsUpdate=!0;this.rings.instanceColor&&(this.rings.instanceColor.needsUpdate=!0);let f=n.tree>0?1+Math.abs(Math.sin(e*9))*.8:1;if(this.citadel.crystal.rotation.y=e*.45,this.citadel.innerCrystal.rotation.y=-e*.75,this.details.update(e),this.city.update(e),this.land.update(e,t),this.nameBoard?.update(e),this.nameBoard&&Math.random()<t*(this.mobile?4:9)){let y=this.nameBoard.group.position;this.fx.emit(Ut(y.x+Lt(-2.3,2.3),Lt(.6,1.9),y.z+Lt(-.2,.3)),Ut(Lt(-.12,.12),Lt(.35,.85),Lt(-.1,.1)),Math.random()<.7?"#ffe394":"#9ceaff",Lt(.14,.24),Lt(.9,1.6))}if(this.citadel.crystalGroup.position.y=12.3+Math.sin(e*1.4)*.18,this.citadel.ring1.rotation.y+=t*.75*f,this.citadel.ring1.rotation.x+=t*.3,this.citadel.ring2.rotation.y-=t*.55*f,this.citadel.ring2.rotation.z+=t*.25,this.citadel.crystalHalo.scale.setScalar((4.5+Math.sin(e*2)*.35)*f),this.citadel.fountainJet.scale.y=1+Math.sin(e*6)*.08*f,this.citadel.ripple1){let y=e*.55%1,m=(e*.55+.5)%1;this.citadel.ripple1.scale.setScalar(.6+y*1.8),this.citadel.ripple1.material.opacity=(1-y)*.5,this.citadel.ripple2.scale.setScalar(.6+m*1.8),this.citadel.ripple2.material.opacity=(1-m)*.5}if(this.citadel.lamp.intensity=50*f,Math.random()<t*28&&this.fx.emit(Ut(Lt(-.6,.6),4.2,-9.2+Lt(-.6,.6)),Ut(Lt(-1.1,1.1),Lt(1.4,2.8),Lt(-1.1,1.1)),"#9cf0ff",Lt(.14,.28),Lt(.7,1.2),3.4),Math.random()<t*16){let y=Lt(0,6.283),m=Lt(2.5,4.2);this.fx.emit(Ut(Math.cos(y)*m,11.4+Lt(-1.5,1.5),-11.5+Math.sin(y)*m),Ut(0,Lt(.2,.7),0),Math.random()<.5?"#ffd578":"#8ce6ff",Lt(.16,.3),Lt(1,1.8))}this.islands.islands.forEach(y=>{y.position.y=y.userData.baseY+Math.sin(e*.7+y.userData.phase)*.45}),this.skyGarden.group.position.y=(this.tall?4.2:4.8)+Math.sin(e*.8)*.22,this.skyGarden.wfMap.offset.y=-(e*.55)%1,this.sleighT=((this.sleighT??.28)+t*(n.sleigh>0?.14:.025))%1;let d=-65+this.sleighT*130,p=20+Math.sin(this.sleighT*9)*1.6;if(this.sleigh.group.position.set(d,p,-76),this.sleigh.group.rotation.z=Math.cos(this.sleighT*9)*.09,this.sleigh.legs.forEach((y,m)=>y.rotation.z=Math.sin(e*9+m*1.7)*.7),this.fx.emit(Ut(d-1.6,p+.4+Lt(-.3,.3),-76),Ut(Lt(-1.5,-.3),Lt(-.8,.4),0),Math.random()<.6?"#ffd166":"#8ae6ff",Lt(.4,.9),Lt(.8,2)),e>(this.nextStar??=5)&&(this.nextStar=e+Lt(8,16),this.spawnShootingStar()),e>(this.nextFirework??=4)){this.nextFirework=e+Lt(6,10);let y=["#ffd166","#4ef7c0","#5be0ff","#ff85a1"];this.rockets.push({delay:0,at:Ut(Lt(-24,24),Lt(18,28),Lt(-44,-26)),color:y[Math.floor(Lt(0,y.length))]})}if(this.shooting){let y=this.shooting;for(let m=0;m<4;m++)y.pos.addScaledVector(y.vel,t/4),this.fx.emit(y.pos,Ut(0,0,0),"#fff6d8",.9,.5);(y.life-=t)<=0&&(this.shooting=null)}this.rockets=this.rockets.filter(y=>(y.delay-=t)>0?!0:(this.fx.burst(y.at,y.color,this.mobile?48:110,6.5,.38,1.7,2.4),this.fx.emit(y.at,Ut(0,0,0),y.color,6,.35),!1)),Math.random()<t*(this.mobile?3.5:7)&&this.fx.emit(Ut(Lt(-this.bounds.hw,this.bounds.hw),Lt(.4,3.5),Lt(-3,10)),Ut(Lt(-.2,.2),Lt(-.05,.25),Lt(-.2,.2)),Math.random()<.5?"#ffe39a":"#9ceaff",.11,Lt(1.5,3.5)),this.fx.update(t),this._updateTags(o)}_updateTags(t){let e=0,n=(s,r,o)=>{let a=this._screen(r);if(!a.visible)return;let l=this.tags[e]||(this.tags[e]=this.layer.appendChild(document.createElement("div")));e++,l.textContent!==s&&(l.textContent=s),l.className=`tag ${o}`,l.style.display="",l.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%)`};for(let s of this.santas){if(!s.visible||s.vanishing)continue;let r=s===this.hovered,o=this.highlightedSantaId===s.santaIndex,a=this.revealedIds.has(s.participantId);if(!r&&!o&&!(a&&this.showNameTags))continue;let l=this.participantMap.get(s.participantId),c=a&&l&&(this.showNameTags||r)?`\u2713 ${l.name}`:`Santa #${String(s.santaIndex).padStart(2,"0")}`;n(c,Ut(s.x,(s.y||0)+1.95*s.size,s.z),a?"done":r||o?"hot":"")}t&&n(t.userData.label,Ut(t.position.x,t.position.y+2,t.position.z),"prop");for(let s=e;s<this.tags.length;s++)this.tags[s].style.display="none"}};window.ChristmasWorld={WorldEngine:Xh};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
