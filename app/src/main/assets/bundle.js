(()=>{var vd=0,ch=1,yd=2;var po=1,el=2,or=3,Vi=0,Ue=1,Dn=2,ms=0,Wi=1,En=2,hh=3,uh=4,_d=5;var gs=100,Md=101,Sd=102,bd=103,wd=104,Ed=200,Td=201,Ad=202,Rd=203,dh=204,fh=205,Cd=206,Id=207,Pd=208,Ld=209,Dd=210,Nd=211,Fd=212,Ud=213,Od=214,Ea=0,Ta=1,Aa=2,Zs=3,Ra=4,Ca=5,Ia=6,Pa=7,ph=0,Bd=1,zd=2,ni=0,mh=1,gh=2,xh=3,vh=4,yh=5,_h=6,Mh=7;var Sh=300,xs=301,ar=302,nl=303,il=304,Ui=1e3,jn=1001,La=1002,$e=1003,kd=1004;var mo=1005;var un=1006,sl=1007;var _i=1008;var gn=1009,bh=1010,wh=1011,lr=1012,rl=1013,Xn=1014,Nn=1015,qn=1016,ol=1017,al=1018,vs=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Yn=1023,gi=1026,Mi=1027,ll=1028,cl=1029,Xi=1030,hl=1031;var ul=1033,go=33776,xo=33777,vo=33778,yo=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,yl=37488,_l=37489,_o=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Fl=37821,Ul=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Mo=36285,Hl=36286;var zr=2300,Da=2301,ba=2302,Qc=2303,th=2400,eh=2401,nh=2402;var Hd=3200;var Gl=0,Gd=1,Si="",ze="srgb",kr="srgb-linear",Hr="linear",ce="srgb";var wa=7680;var Vd=519,Wd=512,Xd=513,qd=514,Ch=515,Yd=516,$d=517,Ih=518,Ph=519,Lh=35044;var Dh="300 es",Ln=2e3,Ks=2001;function um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=Gr("canvas");return i.style.display="block",i}var Bu={},Js=null;function Vr(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function Kd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=Kd(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=Kd(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Br(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,Lt(...i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[Ea]:Ea,[Aa]:Ia,[Ra]:Ra,[Zs]:Ca,[Ta]:Ta,[Ia]:Aa,[Pa]:Pa,[Ca]:Zs},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Na=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function fm(i,t){return(i%t+t)%t}function Ic(i,t,e){return(1-e)*i+e*t}function Qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==p||h!==m){let f=l*u+c*p+h*m+d*x;f<0&&(u=-u,p=-p,m=-m,x=-x,f=-f);let g=1-a;if(f<.9995){let v=Math.acos(f),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-a*p,t[e+2]=c*m+h*p+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new F,zu=new Ie,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],f=s[3],g=s[6],v=s[1],S=s[4],M=s[7],A=s[2],T=s[5],y=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*f+a*S+l*T,r[6]=o*g+a*M+l*y,r[1]=c*x+h*v+d*A,r[4]=c*f+h*S+d*T,r[7]=c*g+h*M+d*y,r[2]=u*x+p*v+m*A,r[5]=u*f+p*S+m*T,r[8]=u*g+p*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Ut,ku=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ee=pm();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Gr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var gm=0,Nc=new F,dn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=un,o=_i,a=Yn,l=gn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ys(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Sh;dn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,A=(g+1)/2,T=(h+u)/4,y=(d+x)/4,w=(m+f)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=y/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,x,f)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,vm)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Pi.crossVectors(n,yn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Pi.crossVectors(n,yn)),Pi.normalize(),Zo.crossVectors(yn,Pi),s[0]=Pi.x,s[4]=Zo.x,s[8]=yn.x,s[1]=Pi.y,s[5]=Zo.y,s[9]=yn.y,s[2]=Pi.z,s[6]=Zo.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],f=n[10],g=n[14],v=n[3],S=n[7],M=n[11],A=n[15],T=s[0],y=s[4],w=s[8],P=s[12],C=s[1],D=s[5],L=s[9],B=s[13],I=s[2],z=s[6],W=s[10],G=s[14],nt=s[3],Y=s[7],et=s[11],it=s[15];return r[0]=o*T+a*C+l*I+c*nt,r[4]=o*y+a*D+l*z+c*Y,r[8]=o*w+a*L+l*W+c*et,r[12]=o*P+a*B+l*G+c*it,r[1]=h*T+d*C+u*I+p*nt,r[5]=h*y+d*D+u*z+p*Y,r[9]=h*w+d*L+u*W+p*et,r[13]=h*P+d*B+u*G+p*it,r[2]=m*T+x*C+f*I+g*nt,r[6]=m*y+x*D+f*z+g*Y,r[10]=m*w+x*L+f*W+g*et,r[14]=m*P+x*B+f*G+g*it,r[3]=v*T+S*C+M*I+A*nt,r[7]=v*y+S*D+M*z+A*Y,r[11]=v*w+S*L+M*W+A*et,r[15]=v*P+S*B+M*G+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],x=t[7],f=t[11],g=t[15],v=l*p-c*u,S=a*p-c*d,M=a*u-l*d,A=o*p-c*h,T=o*u-l*h,y=o*d-a*h;return e*(x*v-f*S+g*M)-n*(m*v-f*A+g*T)+s*(m*S-x*A+g*y)-r*(m*M-x*T+f*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],x=t[13],f=t[14],g=t[15],v=e*a-n*o,S=e*l-s*o,M=e*c-r*o,A=n*l-s*a,T=n*c-r*a,y=s*c-r*l,w=h*x-d*m,P=h*f-u*m,C=h*g-p*m,D=d*f-u*x,L=d*g-p*x,B=u*g-p*f,I=v*B-S*L+M*D+A*C-T*P+y*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*B-l*L+c*D)*z,t[1]=(s*L-n*B-r*D)*z,t[2]=(x*y-f*T+g*A)*z,t[3]=(u*T-d*y-p*A)*z,t[4]=(l*C-o*B-c*P)*z,t[5]=(e*B-s*C+r*P)*z,t[6]=(f*M-m*y-g*S)*z,t[7]=(h*y-u*M+p*S)*z,t[8]=(o*L-a*C+c*w)*z,t[9]=(n*C-e*L-r*w)*z,t[10]=(m*T-x*M+g*v)*z,t[11]=(d*M-h*T-p*v)*z,t[12]=(a*P-o*D-l*w)*z,t[13]=(e*D-n*P+s*w)*z,t[14]=(x*S-m*A-f*v)*z,t[15]=(h*A-d*S+u*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,m=r*d,x=o*h,f=o*d,g=a*d,v=l*c,S=l*h,M=l*d,A=n.x,T=n.y,y=n.z;return s[0]=(1-(x+g))*A,s[1]=(p+M)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(u+g))*T,s[6]=(f+v)*T,s[7]=0,s[8]=(m+S)*y,s[9]=(f-v)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let c=1/o,h=1/a,d=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ln)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ks)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ln)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ks)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new F,zn=new Kt,xm=new F(0,0,0),vm=new F(1,1,1),Pi=new F,Zo=new F,yn=new F,Gu=new Kt,Vu=new Ie,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Wu=new F,Ls=new Ie,ci=new Kt,Ko=new F,Rr=new F,_m=new F,Mm=new Ie,Xu=new F(1,0,0),qu=new F(0,1,0),Yu=new F(0,0,1),$u={type:"added"},Sm={type:"removed"},Ds={type:"childadded",child:null},Fc={type:"childremoved",child:null},Re=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new mn,n=new Ie,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ut}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Xu,t)}rotateY(t){return this.rotateOnAxis(qu,t)}rotateZ(t){return this.rotateOnAxis(Yu,t)}translateOnAxis(t,e){return Wu.copy(t).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xu,t)}translateY(t){return this.translateOnAxis(qu,t)}translateZ(t){return this.translateOnAxis(Yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Rr,Ko,this.up):ci.lookAt(Ko,Rr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(ci),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=fm(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uc(o,r,t+1/3),this.g=Uc(o,r,t),this.b=Uc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.workingToColorSpace(on.copy(this),t),Math.round(ne(on.r*255,0,255))*65536+Math.round(ne(on.g*255,0,255))*256+Math.round(ne(on.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ze){ee.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Jo);let n=Ic(Li.h,Jo.h,e),s=Ic(Li.s,Jo.s,e),r=Ic(Li.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Mt;Mt.NAMES=nf;var Xr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ls=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new F,hi=new F,Oc=new F,ui=new F,Ns=new F,Fs=new F,Zu=new F,Bc=new F,zc=new F,kc=new F,Hc=new be,Gc=new be,Vc=new be,pi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),hi.subVectors(n,e),Oc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(hi),l=kn.dot(Oc),c=hi.dot(hi),h=hi.dot(Oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),hi.subVectors(t,e),kn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),kn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),Bc.subVectors(t,n);let l=Ns.dot(Bc),c=Fs.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=Ns.dot(zc),d=Fs.dot(zc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);kc.subVectors(t,r);let p=Ns.dot(kc),m=Fs.dot(kc);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Fs,a);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Zu.subVectors(r,s),a=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Zu,a);let g=1/(f+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Qo.subVectors(this.max,Cr),Us.subVectors(t.a,Cr),Os.subVectors(t.b,Cr),Bs.subVectors(t.c,Cr),Di.subVectors(Os,Us),Ni.subVectors(Bs,Os),ss.subVectors(Us,Bs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ss.z,ss.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ss.z,0,-ss.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ss.y,ss.x,0];return!Wc(e,Us,Os,Bs,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Wc(e,Us,Os,Bs,Qo))?!1:(ta.crossVectors(Di,Ni),e=[ta.x,ta.y,ta.z],Wc(e,Us,Os,Bs,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,jo=new ti,Us=new F,Os=new F,Bs=new F,Di=new F,Ni=new F,ss=new F,Cr=new F,Qo=new F,ta=new F,rs=new F;function Wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ne=new F,ea=new Ft,wm=0,re=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var qr=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Em=new ti,Ir=new F,Xc=new F,ei=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Xc)),this.expandByPoint(Ir.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tm=0,Pn=new Kt,qc=new Re,zs=new F,_n=new ti,Pr=new ti,qe=new F,de=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(_n.min,Pr.min),_n.expandByPoint(qe),qe.addVectors(_n.max,Pr.max),_n.expandByPoint(qe)):(_n.expandByPoint(Pr.min),_n.expandByPoint(Pr.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),qe.add(zs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;let h=new F,d=new F,u=new F,p=new Ft,m=new Ft,x=new Ft,f=new F,g=new F;function v(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(L),a[P].add(f),a[C].add(f),a[D].add(f),l[P].add(g),l[C].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let D=S[P],L=D.start,B=D.count;for(let I=L,z=L+B;I<z;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new F,A=new F,T=new F,y=new F;function w(P){T.fromBufferAttribute(s,P),y.copy(T);let C=a[P];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(y,C);let L=A.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,C=n.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new re(u,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new F,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.data.array)}},Yc=new F,Am=new F,Rm=new Ut,Gn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cm=0,Vn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Wi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Lr=new F,Hs=new F,Gs=new F,Vs=new Ft,Dr=new Ft,sf=new Kt,na=new F,Nr=new F,ia=new F,Ju=new Ft,$c=new Ft,ju=new Ft,cs=class extends Re{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new er(n,3,0,!1)),ks.setAttribute("uv",new er(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;sa(na.set(-.5,-.5,0),Gs,o,Hs,s,r),sa(Nr.set(.5,-.5,0),Gs,o,Hs,s,r),sa(ia.set(.5,.5,0),Gs,o,Hs,s,r),Ju.set(0,0),$c.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(na,Nr,ia,!1,Lr);if(a===null&&(sa(Nr.set(-.5,.5,0),Gs,o,Hs,s,r),$c.set(0,1),a=t.ray.intersectTriangle(na,ia,Nr,!1,Lr),a===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:pi.getInterpolation(Lr,na,Nr,ia,Ju,$c,ju,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function sa(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*Vs.x-s*Vs.y,Dr.y=s*Vs.x+r*Vs.y):Dr.copy(Vs),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(sf)}var fi=new F,Zc=new F,ra=new F,oa=new F,hs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),h=Math.abs(1-o*o),d,u,p,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zc).addScaledVector(ra,u),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,x=e.y-o.y,f=e.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),y,w,P,C,D,L,B,I,z,W,G,nt;if(M>=A&&M>=T?(P=l,L=d,z=m,nt=g,l>=0?(y=c,w=h,C=u,D=p,B=x,I=f,W=v,G=S):(y=h,w=c,C=p,D=u,B=f,I=x,W=S,G=v)):A>=T?(P=c,L=u,z=x,nt=v,c>=0?(y=h,w=l,C=p,D=d,B=f,I=m,W=S,G=g):(y=l,w=h,C=d,D=p,B=m,I=f,W=g,G=S)):(P=h,L=p,z=f,nt=S,h>=0?(y=l,w=c,C=d,D=u,B=m,I=x,W=g,G=v):(y=c,w=l,C=u,D=d,B=x,I=m,W=v,G=g)),P===0)return null;let Y=y/P,et=w/P,it=1/P,St=C-Y*L,Bt=D-et*L,j=B-Y*z,vt=I-et*z,wt=W-Y*nt,It=G-et*nt,yt=wt*vt-It*j,Ht=St*It-Bt*wt,Le=j*Bt-vt*St;if(s){if(yt<0||Ht<0||Le<0)return null}else if((yt<0||Ht<0||Le<0)&&(yt>0||Ht>0||Le>0))return null;let Dt=yt+Ht+Le;if(Dt===0)return null;let he=it*(yt*L+Ht*z+Le*nt);return(Dt>0?he<0:he>0)?null:this.at(he/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new Kt,os=new hs,aa=new ei,td=new F,la=new F,ca=new F,ha=new F,Kc=new F,ua=new F,ed=new F,da=new F,qt=class extends Re{constructor(t=new de,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Kc.fromBufferAttribute(d,t),o?ua.addScaledVector(Kc,h):ua.addScaledVector(Kc.sub(e),h))}e.add(ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(aa.containsPoint(os.origin)===!1&&(os.intersectSphere(aa,td)===null||os.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),os.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let f=u[m],g=o[f.materialIndex],v=Math.max(f.start,p.start),S=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){let T=a.getX(M),y=a.getX(M+1),w=a.getX(M+2);s=fa(this,g,t,n,c,h,d,T,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=a.getX(f),S=a.getX(f+1),M=a.getX(f+2);s=fa(this,o,t,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let f=u[m],g=o[f.materialIndex],v=Math.max(f.start,p.start),S=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,A=S;M<A;M+=3){let T=M,y=M+1,w=M+2;s=fa(this,g,t,n,c,h,d,T,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let v=f,S=f+1,M=f+2;s=fa(this,o,t,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Im(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=Im(i,t,e,n,la,ca,ha,ed);if(h){let d=new F;pi.getBarycoord(ed,la,ca,ha,d),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,d,new Ft)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,d,new Ft)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};pi.getNormal(la,ca,ha,u.normal),h.face=u,h.barycoord=d}return h}var Zr=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,h=$e,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new Kt,nd=new Kt,pa=[],id=new ti,Pm=new Kt,Fr=new qt,Ur=new ei,Kr=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),id.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Ur.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),nd.multiplyMatrices(n,Ws),Fr.matrixWorld=nd,Fr.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,ll,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new ei,Lm=new Ft(.5,.5),ma=new F,Bi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,g-m,A-v).normalize(),s[1].setComponents(c+o,p+h,g+m,A+v).normalize(),s[2].setComponents(c+a,p+d,g+x,A+S).normalize(),s[3].setComponents(c-a,p-d,g-x,A-S).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,p-u,g-f,A-M).normalize();else if(s[4].setComponents(c-l,p-u,g-f,A-M).normalize(),e===Ln)s[5].setComponents(c+l,p+u,g+f,A+M).normalize();else if(e===Ks)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=Lm.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new Kt,Ba=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ir=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new F,ka=new F,rd=new Kt,Or=new hs,ga=new ei,Jc=new F,od=new F,Jr=class extends Re{constructor(t=new de,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=za.distanceTo(ka);t.setAttribute("lineDistance",new le(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;rd.copy(s).invert(),Or.copy(t.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,f=m-1;x<f;x+=c){let g=h.getX(x),v=h.getX(x+1),S=xa(this,t,Or,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(m-1),f=h.getX(p),g=xa(this,t,Or,l,x,f,m-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,f=m-1;x<f;x+=c){let g=xa(this,t,Or,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=xa(this,t,Or,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(za.fromBufferAttribute(a,s),ka.fromBufferAttribute(a,r),e.distanceSqToSegment(za,ka,Jc,od)>n)return;Jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:od.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sr=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ad=new Kt,ih=new hs,va=new ei,ya=new F,us=class extends Re{constructor(t=new de,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;ad.copy(s).invert(),ih.copy(t.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,x=p;m<x;m++){let f=c.getX(m);ya.fromBufferAttribute(d,f),ld(ya,f,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,x=p;m<x;m++)ya.fromBufferAttribute(d,m),ld(ya,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ld(i,t,e,n,s,r,o){let a=ih.distanceSqToPoint(i);if(a<e){let l=new F;ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jr=class extends dn{constructor(t=[],e=xs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xi=class extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends dn{constructor(t,e,n=Xn,s,r,o,a=$e,l=$e,c,h=gi,d=1){if(h!==gi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends vi{constructor(t,e=Xn,n=xs,s,r,o=$e,a=$e,l,c=gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function m(x,f,g,v,S,M,A,T,y,w,P){let C=M/y,D=A/w,L=M/2,B=A/2,I=T/2,z=y+1,W=w+1,G=0,nt=0,Y=new F;for(let et=0;et<W;et++){let it=et*D-B;for(let St=0;St<z;St++){let Bt=St*C-L;Y[x]=Bt*v,Y[f]=it*S,Y[g]=I,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[f]=0,Y[g]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(St/y),d.push(1-et/w),G+=1}}for(let et=0;et<w;et++)for(let it=0;it<y;it++){let St=u+it+z*et,Bt=u+it+z*(et+1),j=u+(it+1)+z*(et+1),vt=u+(it+1)+z*et;l.push(St,Bt,vt),l.push(Bt,j,vt),nt+=6}a.addGroup(p,nt,P),p+=nt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wn=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],f=n/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2));function v(){let M=new F,A=new F,T=0,y=(e-t)/n;for(let w=0;w<=r;w++){let P=[],C=w/r,D=C*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,I=B*l+a,z=Math.sin(I),W=Math.cos(I);A.x=D*z,A.y=-C*n+f,A.z=D*W,d.push(A.x,A.y,A.z),M.set(z,y,W).normalize(),u.push(M.x,M.y,M.z),p.push(B,1-C),P.push(m++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let C=x[P][w],D=x[P+1][w],L=x[P+1][w+1],B=x[P][w+1];(t>0||P!==0)&&(h.push(C,D,B),T+=3),(e>0||P!==r-1)&&(h.push(D,L,B),T+=3)}c.addGroup(g,T,0),g+=T}function S(M){let A=m,T=new Ft,y=new F,w=0,P=M===!0?t:e,C=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,f*C,0),u.push(0,C,0),p.push(.5,.5),m++;let D=m;for(let L=0;L<=s;L++){let I=L/s*l+a,z=Math.cos(I),W=Math.sin(I);y.x=P*W,y.y=f*C,y.z=P*z,d.push(y.x,y.y,y.z),u.push(0,C,0),T.x=z*.5+.5,T.y=W*.5*C+.5,p.push(T.x,T.y),m++}for(let L=0;L<s;L++){let B=A+L,I=D+L;M===!0?h.push(I,I+1,B):h.push(I+1,I,B),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yi=class i extends Wn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new F,M=new F,A=new F;for(let T=0;T<e.length;T+=3)p(e[T+0],S),p(e[T+1],M),p(e[T+2],A),l(S,M,A,v)}function l(v,S,M,A){let T=A+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let P=v.clone().lerp(M,w/T),C=S.clone().lerp(M,w/T),D=T-w;for(let L=0;L<=D;L++)L===0&&w===T?y[w][L]=P:y[w][L]=P.clone().lerp(C,L/D)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){let C=Math.floor(P/2);P%2===0?(u(y[w][C+1]),u(y[w+1][C]),u(y[w][C])):(u(y[w][C+1]),u(y[w+1][C+1]),u(y[w+1][C]))}}function c(v){let S=new F;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=f(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(M,1-A)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let S=o[v+0],M=o[v+2],A=o[v+4],T=Math.max(S,M,A),y=Math.min(S,M,A);T>.9&&y<.1&&(S<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let v=new F,S=new F,M=new F,A=new F,T=new Ft,y=new Ft,w=new Ft;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),T.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),A.copy(v).add(S).add(M).divideScalar(3);let D=f(A);x(T,C+0,v,D),x(y,C+2,S,D),x(w,C+4,M,D)}}function x(v,S,M,A){A<0&&v.x===1&&(o[S]=v.x-1),M.x===0&&M.z===0&&(o[S]=A/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},no=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var io=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zi=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],m=[],x=[],f=[];for(let g=0;g<h;g++){let v=g*u-o;for(let S=0;S<c;S++){let M=S*d-r;m.push(M,-v,0),x.push(0,0,1),f.push(S/a),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let S=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),T=v+1+c*g;p.push(S,M,T),p.push(M,A,T)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ds=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new F,m=new Ft;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){let g=r+f/n*o;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let f=x*(n+1);for(let g=0;g<n;g++){let v=g+f,S=v,M=v+n+1,A=v+n+2,T=v+1;a.push(S,M,T),a.push(M,A,T)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qe=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,u=new F,p=[],m=[],x=[],f=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=o+S*a,A=t*Math.cos(M),T=Math.sqrt(t*t-A*A),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let P=w/e,C=s+P*r;d.x=-T*Math.cos(C),d.y=A,d.z=T*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(P+y,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],A=h[g+1][v],T=h[g+1][v+1];(g!==0||o>0)&&p.push(S,M,T),(g!==n-1||l<Math.PI)&&p.push(M,A,T)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var so=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,p=new F,m=new F;for(let x=0;x<=n;x++){let f=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(v),p.y=(t+e*Math.cos(f))*Math.sin(v),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,S=(s+1)*(x-1)+f,M=(s+1)*x+f;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cd(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var rf={clone:_s,merge:an},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ga=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,l=2*n-e;break;case nh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,f=x*m,g=-u*f+2*u*x-u*m,v=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*m+1,S=(-1-p)*f+(1.5+p)*x+.5*m,M=p*f-p*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[c+A]+S*o[l+A]+M*o[d+A];return r}},Xa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},qa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let f=0;f!==a;++f)r[f]=o[c+f]*x+o[l+f]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let x=o[c+m],f=o[l+m],g=p*u+m*2,v=d[g],S=d[g+1],M=t*u+m*2,A=h[M],T=h[M+1],y=Om(n,e,v,A,s);r[m]=of(y,x,S,T,f)}return r}};function of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Om(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=of(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Nt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&dm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Da;var Hi=class extends wn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=zr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var Za=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="number";var Ka=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends wn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=zr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new ja,Qa=class{constructor(t){this.manager=t!==void 0?t:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oo=class extends fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jc=new Kt,dd=new F,fd=new F,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ma=new F,Sa=new Ie,Jn=new F,lo=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ma,Sa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new F,pd=new Ft,md=new Ft,Ye=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sh=class extends ao{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},co=class extends fs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ho=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends ao{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},uo=class extends fs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var qs=-90,Ys=1,rr=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Ye(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new Ye(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new Ye(qs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new Ye(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new Ye(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Bm=new RegExp("["+Fh+"]","g"),Uh="[^"+Fh+"]",zm="[^"+Fh.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Hm=/(WCOD+)?/.source.replace("WCOD",zm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Wm=new RegExp("^"+km+Hm+Gm+Vm+"$"),Xm=["material","materials","bones","map"],oh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=oh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var gd=new Kt,fo=class{constructor(t,e,n=0,s=1/0){this.ray=new hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return ah(t,this,n,e),n.sort(xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ah(t[s],this,n,e);return n.sort(xd),n}};function xd(i,t){return i.distance-t.distance}function ah(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ah(r[o],t,e,!0)}}var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oh(i,t,e,n){let s=qm(n);switch(e){case Ah:return i*t;case ll:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case xl:case yl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case _o:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mo:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case gn:case bh:return{byteLength:1,components:1};case lr:case wh:case qn:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case Xn:case rl:case Nn:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){let m=d[u],x=d[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:F0,fog_pars_vertex:U0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:$0,lights_physical_fragment:Z0,lights_physical_pars_fragment:K0,lights_fragment_begin:J0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Eg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Fg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Kg,worldpos_vertex:Jg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:wx,meshtoon_frag:Ex,points_vert:Tx,points_frag:Ax,shadow_vert:Rx,shadow_frag:Cx,sprite_vert:Ix,sprite_frag:Px},xt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},si={basic:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:an([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:an([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:an([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:an([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:an([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:an([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:an([xt.common,xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:an([xt.lights,xt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};si.physical={uniforms:an([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Wl={r:0,b:0,g:0},Lx=new Kt,If=new Ut;If.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t,e,n,s,r){let o=new Mt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(v){let S=!1,M=p(v);M===null?f(o,a):M&&M.isColor&&(f(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new qt(new bn(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:_s(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=ee.getTransfer(M.colorSpace)!==ce,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qt(new zi(2,2),new Pe({name:"BackgroundMaterial",uniforms:_s(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,S){v.getRGB(Wl,Nh(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,f(o,a)},render:m,addToRenderList:x,dispose:g}}function Nx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,L,B,I,z){let W=!1,G=d(D,I,B,L);r!==G&&(r=G,c(r.object)),W=p(D,I,B,z),W&&m(D,I,B,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(D,L,B,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,L,B,I){let z=I.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let G=D.isInstancedMesh===!0?D.id:0,nt=W[G];nt===void 0&&(nt={},W[G]=nt);let Y=nt[B.id];Y===void 0&&(Y={},nt[B.id]=Y);let et=Y[z];return et===void 0&&(et=u(l()),Y[z]=et),et}function u(D){let L=[],B=[],I=[];for(let z=0;z<e;z++)L[z]=0,B[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,L,B,I){let z=r.attributes,W=L.attributes,G=0,nt=B.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let it=z[Y],St=W[Y];if(St===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),it===void 0||it.attribute!==St||St&&it.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function m(D,L,B,I){let z={},W=L.attributes,G=0,nt=B.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let it=W[Y];it===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let St={};St.attribute=it,it&&it.data&&(St.data=it.data),z[Y]=St,G++}r.attributes=z,r.attributesNum=G,r.index=I}function x(){let D=r.newAttributes;for(let L=0,B=D.length;L<B;L++)D[L]=0}function f(D){g(D,0)}function g(D,L){let B=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;B[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),z[D]!==L&&(i.vertexAttribDivisor(D,L),z[D]=L)}function v(){let D=r.newAttributes,L=r.enabledAttributes;for(let B=0,I=L.length;B<I;B++)L[B]!==D[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function S(D,L,B,I,z,W,G){G===!0?i.vertexAttribIPointer(D,L,B,z,W):i.vertexAttribPointer(D,L,B,I,z,W)}function M(D,L,B,I){x();let z=I.attributes,W=B.getAttributes(),G=L.defaultAttributeValues;for(let nt in W){let Y=W[nt];if(Y.location>=0){let et=z[nt];if(et===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let it=et.normalized,St=et.itemSize,Bt=t.get(et);if(Bt===void 0)continue;let j=Bt.buffer,vt=Bt.type,wt=Bt.bytesPerElement,It=vt===i.INT||vt===i.UNSIGNED_INT||et.gpuType===rl;if(et.isInterleavedBufferAttribute){let yt=et.data,Ht=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Le=et.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Dt=0;Dt<Y.locationSize;Dt++)g(Y.location+Dt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Dt=0;Dt<Y.locationSize;Dt++)f(Y.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Dt=0;Dt<Y.locationSize;Dt++)S(Y.location+Dt,St/Y.locationSize,vt,it,Ht*wt,(Le+St/Y.locationSize*Dt)*wt,It)}else{if(et.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,et.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<Y.locationSize;yt++)f(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let yt=0;yt<Y.locationSize;yt++)S(Y.location+yt,St/Y.locationSize,vt,it,St*wt,St/Y.locationSize*yt*wt,It)}}else if(G!==void 0){let it=G[nt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(Y.location,it);break;case 3:i.vertexAttrib3fv(Y.location,it);break;case 4:i.vertexAttrib4fv(Y.location,it);break;default:i.vertexAttrib1fv(Y.location,it)}}}}v()}function A(){P();for(let D in n){let L=n[D];for(let B in L){let I=L[B];for(let z in I){let W=I[z];for(let G in W)h(W[G].object),delete W[G];delete I[z]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let B in L){let I=L[B];for(let z in I){let W=I[z];for(let G in W)h(W[G].object),delete W[G];delete I[z]}}delete n[D.id]}function y(D){for(let L in n){let B=n[L];for(let I in B){let z=B[I];if(z[D.id]===void 0)continue;let W=z[D.id];for(let G in W)h(W[G].object),delete W[G];delete z[D.id]}}}function w(D){for(let L in n){let B=n[L],I=D.isInstancedMesh===!0?D.id:0,z=B[I];if(z!==void 0){for(let W in z){let G=z[W];for(let nt in G)h(G[nt].object),delete G[nt];delete z[W]}delete B[I],Object.keys(B).length===0&&delete n[L]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function Fx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Yn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gn&&y!==Nn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:T}}function Ox(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(m,u,S,p);for(let A=0;A!==S;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=p+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,M=p;S!==x;++S,M+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var wo=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:ms});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=un),new rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},lf=256,Bx=3,zx=20,Pf=256,Lf=16,kx=3,Hx=new F,Gx=new Mt,ql=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new qt(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Hx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Gx));let f=new rr(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lf,Qd(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===ar?this._setSize(t.image.length===0?lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cf(t,!1,!1),n=Math.log2(t)-Bx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xs||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=Wx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-kx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Pf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function cf(i,t,e){return new wo(i,{minFilter:_i,generateMipmaps:t,type:qn,colorSpace:kr,depthBuffer:e})}function Eo(i,t,e){return new Pe({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ue,blending:ms,depthTest:!1,depthWrite:!1})}function Vx(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function Wx(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function Xx(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zx}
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
	`)}function hf(){return Eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(){return Eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===nl||p===il)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new wo(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===nl||p===il,x=p===xs||p===ar;if(m||x){let f=e.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ql(i)),f=m?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ql(i)),f=m?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,p){return p===nl?u.mapping=xs:p===il&&(u.mapping=ar),u}function l(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Yx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Br("WebGLRenderer: "+n+" extension not supported."),s}}}function $x(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function d(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let v=x!==null?x.array.length:f.array.length/3-1,S=f.count>=65535?Yr:qr,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,P=0;w<v;w+=3){let C=y[w+0],D=y[w+1],L=y[w+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=L,A[P++]=L,A[P++]=C}}else{g=f.version;for(let y=0,w=0;y<v;y+=3){let P=y+0,C=y+1,D=y+2;A[w++]=P,A[w++]=C,A[w++]=C,A[w++]=D,A[w++]=D,A[w++]=P}}M.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,M)}function u(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Zx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*d),y=new Wr(T,M,A,d);y.type=Nn,y.needsUpdate=!0;let w=S*4;for(let C=0;C<d;C++){let D=f[C],L=g[C],B=v[C],I=M*A*4*C;for(let z=0;z<D.count;z++){let W=z*w;p===!0&&(s.fromBufferAttribute(D,z),T[I+W+0]=s.x,T[I+W+1]=s.y,T[I+W+2]=s.z,T[I+W+3]=0),m===!0&&(s.fromBufferAttribute(L,z),T[I+W+4]=s.x,T[I+W+5]=s.y,T[I+W+6]=s.z,T[I+W+7]=0),x===!0&&(s.fromBufferAttribute(B,z),T[I+W+8]=s.x,T[I+W+9]=s.y,T[I+W+10]=s.z,T[I+W+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Ft(M,A)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function jx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Qx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function tv(i,t,e,n,s,r){let o=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new de;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new qt(h,d),p=new ho(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,v=null,S=[],M=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let y=0;y<S.length;y++){let w=S[y];w.setSize&&w.setSize(A,T)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let T=o.width,y=o.height;S.length>0&&a===null&&(a=new Mn(T,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(T,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new vi(T,y),r===!0&&(c.format=Mi,c.type=vs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<S.length;P++){let C=S[P];C.setSize&&C.setSize(T,y),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(f||A.toneMapping===ni&&S.length===0)return!1;if(v=T,T!==null){let y=T.width,w=T.height;(o.width!==y||o.height!==w)&&this.setSize(y,w)}return M===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=g,f=!0;let y=o,w=a;for(let P=0;P<S.length;P++){let C=S[P];C.enabled!==!1&&(C.render(A,w,y,T),C.needsSwap!==!1&&(y=w,w=w===a?l:a))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,d.defines={},ee.getTransfer(m)===ce&&(d.defines.SRGB_TRANSFER="");let P=Qx[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(v),A.render(u,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Df=new dn,Nf=new vi(1,1),Ff=new Qr(1),Uf=new Wr,Of=new Oa,Bf=new jr,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),He(e,n)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),He(e,n)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),He(e,n)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(Nf):r=Df,e.setTexture2D(t||r,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Of,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(Ff):r=Bf,e.setTextureCube(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uf,s)}function _v(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function Mv(i,t){i.uniform1fv(this.addr,t)}function Sv(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function bv(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function wv(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ev(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tv(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Av(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rv(i,t){i.uniform1iv(this.addr,t)}function Cv(i,t){i.uniform2iv(this.addr,t)}function Iv(i,t){i.uniform3iv(this.addr,t)}function Pv(i,t){i.uniform4iv(this.addr,t)}function Lv(i,t){i.uniform1uiv(this.addr,t)}function Dv(i,t){i.uniform2uiv(this.addr,t)}function Nv(i,t){i.uniform3uiv(this.addr,t)}function Fv(i,t){i.uniform4uiv(this.addr,t)}function Uv(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zl(Nf):o=Df;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ov(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Of,r[o])}function Bv(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zl(Ff):o=Bf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function zv(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uf,r[o])}function kv(i){switch(i){case 5126:return Mv;case 35664:return Sv;case 35665:return bv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Nv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_v(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function xf(i,t){i.seq.push(t),i.map[t.id]=t}function Hv(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xf(e,c===void 0?new kh(a,i,t):new Hh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Gh(a),xf(e,d)),e=d}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Hv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gv=37297,Vv=0;function Wv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yf=new Ut;function Xv(i){ee._getMatrix(yf,ee.workingColorSpace,i);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wv(i.getShaderSource(t),a)}else return r}function qv(i,t){let e=Xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yv={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[vh]:"ACESFilmic",[_h]:"AgX",[Mh]:"Neutral",[yh]:"Custom"};function $v(i,t){let e=Yv[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new F;function Zv(){ee.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bo(i){return i!==""}function Mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(Qv,ty)}function ty(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(ey,ny)}function ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var iy={[po]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function sy(i){return iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ry={[ar]:"ENVMAP_MODE_REFRACTION"};function oy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ry[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ay={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function ly(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ay[i.combine]||"ENVMAP_BLENDING_NONE"}function cy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oy(e),d=ly(e),u=Kv(e),p=Jv(r),m=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bo).join(`
`),f.length>0&&(f+=`
`)):(x=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),f=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ni?$v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,qv("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=Vh(o),o=Mf(o,e),o=Sf(o,e),a=Vh(a),a=Mf(a,e),a=Sf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+x+o,S=g+f+a,M=vf(s,s.VERTEX_SHADER,v),A=vf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(A)||"",I=D.trim(),z=L.trim(),W=B.trim(),G=!0,nt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let Y=_f(s,M,"vertex"),et=_f(s,A,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Y+`
`+et)}else I!==""?Lt("WebGLProgram: Program Info Log:",I):(z===""||W==="")&&(nt=!1);nt&&(C.diagnostics={runnable:G,programLog:I,vertexShader:{log:z,prefix:x},fragmentShader:{log:W,prefix:f}})}s.deleteShader(M),s.deleteShader(A),y=new cr(s,m),w=jv(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Gv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var hy=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(i){return i===Xi||i===_o||i===Mo}function dy(i,t,e,n,s,r){let o=new Qs,a=new Wh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,P,C,D,L){let B=C.fog,I=D.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||z,W),nt=u[y.type],Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&Lt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=et!==void 0?et.length:0,St=0;I.morphAttributes.position!==void 0&&(St=1),I.morphAttributes.normal!==void 0&&(St=2),I.morphAttributes.color!==void 0&&(St=3);let Bt,j,vt,wt;if(nt){let gt=si[nt];Bt=gt.vertexShader,j=gt.fragmentShader}else{Bt=y.vertexShader,j=y.fragmentShader;let gt=a.getVertexShaderStage(y),ue=a.getFragmentShaderStage(y);a.update(y,gt,ue),vt=gt.id,wt=ue.id}let It=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,Le=D.isBatchedMesh===!0,Dt=!!y.map,he=!!y.matcap,xe=!!G,jt=xe&&G.isPMREMTexture===!0,Je=!!y.aoMap,Oe=!!y.lightMap,pn=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,Kn=!!y.displacementMap,Ve=!!y.emissiveMap,An=!!y.metalnessMap,Rn=!!y.roughnessMap,Cn=y.anisotropy>0,O=y.clearcoat>0,In=y.diffuseRoughness>0,Me=y.dispersion>0,Se=y.retroreflectivity>0,mt=y.iridescence>0,Be=y.sheen>0,Pt=y.transmission>0,Ot=Cn&&!!y.anisotropyMap,R=O&&!!y.clearcoatMap,b=O&&!!y.clearcoatNormalMap,H=O&&!!y.clearcoatRoughnessMap,st=In&&!!y.diffuseRoughnessMap,tt=mt&&!!y.iridescenceMap,lt=mt&&!!y.iridescenceThicknessMap,ft=Be&&!!y.sheenColorMap,K=Be&&!!y.sheenRoughnessMap,J=!!y.specularMap,ht=!!y.specularColorMap,N=!!y.specularIntensityMap,Q=Pt&&!!y.transmissionMap,$=Pt&&!!y.thicknessMap,ut=!!y.gradientMap,at=!!y.alphaMap,ct=y.alphaTest>0,Rt=!!y.alphaHash,Xt=!!y.extensions,rt=ni;y.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ct=jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Gt={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:j,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Le,batchingColor:Le&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:he,envMap:xe,envMapMode:xe&&G.mapping,envMapPMREM:jt,envMapMaxLod:jt?Ct.length-1:null,envMapSize:jt?Ct[0].width:null,aoMap:Je,lightMap:Oe,bumpMap:pn,normalMap:Te,displacementMap:Kn,emissiveMap:Ve,normalMapObjectSpace:Te&&y.normalMapType===Gd,normalMapTangentSpace:Te&&y.normalMapType===Gl,packedNormalMap:Te&&y.normalMapType===Gl&&uy(y.normalMap.format),metalnessMap:An,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:Ot,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:In,diffuseRoughnessMap:st,dispersion:Me,retroreflection:Se,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Be,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:J,specularColorMap:ht,specularIntensityMap:N,transmission:Pt,transmissionMap:Q,thicknessMap:$,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Wi&&y.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:Rt,combine:y.combine,mapUv:Dt&&p(y.map.channel),aoMapUv:Je&&p(y.aoMap.channel),lightMapUv:Oe&&p(y.lightMap.channel),bumpMapUv:pn&&p(y.bumpMap.channel),normalMapUv:Te&&p(y.normalMap.channel),displacementMapUv:Kn&&p(y.displacementMap.channel),emissiveMapUv:Ve&&p(y.emissiveMap.channel),metalnessMapUv:An&&p(y.metalnessMap.channel),roughnessMapUv:Rn&&p(y.roughnessMap.channel),anisotropyMapUv:Ot&&p(y.anisotropyMap.channel),clearcoatMapUv:R&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(y.sheenRoughnessMap.channel),specularMapUv:J&&p(y.specularMap.channel),specularColorMapUv:ht&&p(y.specularColorMap.channel),specularIntensityMapUv:N&&p(y.specularIntensityMap.channel),transmissionMapUv:Q&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:at&&p(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||Cn),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Dt||at),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:Ve&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===Ue,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)w.push(P),w.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(f(w,y),g(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function f(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=u[y.type],P;if(w){let C=si[w];P=rf.clone(C.uniforms)}else P=y.uniforms;return P}function S(y,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new cy(i,w,y,s),c.push(P),h.set(w,P)),P}function M(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){a.remove(y)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function fy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,x,f,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=m,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=f,v.group=g),t++,v}function l(u,p,m,x,f,g,v){v.reversedDepth===!0&&(f=-f);let S=a(u,p,m,x,f,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,p,m,x,f,g){let v=a(u,p,m,x,f,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||py),n.length>1&&n.sort(p||Ef),s.length>1&&s.sort(p||Ef)}function d(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function my(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Mt};break;case"SpotLight":e={position:new F,direction:new F,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function xy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vy=0;function yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _y(i){let t=new gy,e=xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Kt,o=new Kt;function a(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,m=0,x=0,f=0,g=0,v=0,S=0,M=0,A=0,T=0,y=0,w=0,P=0,C=0;c.sort(yy);for(let L=0,B=c.length;L<B;L++){let I=c[L],z=I.color,W=I.intensity,G=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],W);C++}else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[m]=it,n.sunShadowMap[m]=nt;let St=et.getViewportCount();for(let Bt=0;Bt<St;Bt++)n.sunShadowMatrix[x+Bt]=et.getMatrix(Bt),n.sunShadowCascade[x+Bt]=et._cascadeData[Bt];x+=St,m++}n.sun[p]=Y,p++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=nt,n.directionalShadowMatrix[f]=I.shadow.matrix,A++}n.directional[f]=Y,f++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(z).multiplyScalar(W),Y.distance=G,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let et=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,et.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=et.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=nt,y++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(z).multiplyScalar(W),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Y,S++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let et=I.shadow,it=e.get(I);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,it.shadowCameraNear=et.camera.near,it.shadowCameraFar=et.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=nt,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(W),Y.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[M]=Y,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==A||D.numPointShadows!==T||D.numSpotShadows!==y||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=p,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=A,D.numPointShadows=T,D.numSpotShadows=y,D.numSpotMaps=w,D.numLightProbes=C,n.version=vy++)}function l(c,h){let d=0,u=0,p=0,m=0,x=0,f=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let A=n.hemi[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}}}return{setup:a,setupView:l,state:n}}function Af(i){let t=new _y(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function My(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Af(i),t.set(s,[a])):r>=o.length?(a=new Af(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,wy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ey=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rf=new Kt,So=new F,zh=new F;function Ty(i,t,e){let n=new Bi,s=new Ft,r=new Ft,o=new be,a=new Ga,l=new Va,c={},h=e.maxTextureSize,d={[Vi]:Ue,[Ue]:Vi,[Dn]:Dn},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Sy,fragmentShader:by}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(T,y,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===el&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ms),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=T.length;I<z;I++){let W=T[I],G=W.shadow;if(G===void 0){Lt("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();s.multiply(nt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===or){if(W.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Mn(s.x,s.y,{format:Xi,type:qn,minFilter:un,magFilter:un,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new vi(s.x,s.y,Nn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=gi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$e,G.map.depthTexture.magFilter=$e}else W.isPointLight?(G.map=new wo(s.x),G.map.depthTexture=new Qr(s.x,Xn)):(G.map=new Mn(s.x,s.y),G.map.depthTexture=new vi(s.x,s.y,Xn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=gi,this.type===po?(G.map.depthTexture.compareFunction=Y?Ih:Ch,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=$e,G.map.depthTexture.magFilter=$e);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,w);let it=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let St=0;St<et;St++){let Bt=G.getCamera(St);if(W.isPointLight){let j=G.camera,vt=G.matrix,wt=W.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),So.setFromMatrixPosition(W.matrixWorld),j.position.copy(So),zh.copy(j.position),zh.add(wy[St]),j.up.copy(Ey[St]),j.lookAt(zh),j.updateMatrixWorld(),vt.makeTranslation(-So.x,-So.y,-So.z),Rf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rf,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,St),i.clear();else{St===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(St);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o)}n=G.getFrustum(St),M(y,w,Bt,W,it,this.type)}G.isPointLightShadow!==!0&&this.type===or&&v(G,w),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(P,C,D)};function v(T,y){let w=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mn(s.x,s.y,{format:Xi,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,w,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,w,p,x,null)}function S(T,y,w,P){let C=null,D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=C.uuid,B=y.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let z=I[B];z===void 0&&(z=C.clone(),I[B]=z,y.addEventListener("dispose",A)),C=z}if(C.visible=y.visible,C.wireframe=y.wireframe,P===or?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=w}return C}function M(T,y,w,P,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===or)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let I=t.update(T),z=T.material;if(Array.isArray(z)){let W=I.groups;for(let G=0,nt=W.length;G<nt;G++){let Y=W[G],et=z[Y.materialIndex];if(et&&et.visible){let it=S(T,et,P,D);T.onBeforeShadow(i,T,y,w,I,it,Y),i.renderBufferDirect(w,null,I,it,T,Y),T.onAfterShadow(i,T,y,w,I,it,Y)}}}else if(z.visible){let W=S(T,z,P,D);T.onBeforeShadow(i,T,y,w,I,W,null),i.renderBufferDirect(w,null,I,W,T,null),T.onAfterShadow(i,T,y,w,I,W,null)}}let B=T.children;for(let I=0,z=B.length;I<z;I++)M(B[I],y,w,P,C,D)}function A(T){T.target.removeEventListener("dispose",A);for(let w in c){let P=c[w],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ay(i,t){function e(){let N=!1,Q=new be,$=null,ut=new be(0,0,0,0);return{setMask:function(at){$!==at&&!N&&(i.colorMask(at,at,at,at),$=at)},setLocked:function(at){N=at},setClear:function(at,ct,Rt,Xt,rt){rt===!0&&(at*=Xt,ct*=Xt,Rt*=Xt),Q.set(at,ct,Rt,Xt),ut.equals(Q)===!1&&(i.clearColor(at,ct,Rt,Xt),ut.copy(Q))},reset:function(){N=!1,$=null,ut.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,$=null,ut=null,at=null;return{setReversed:function(ct){if(Q!==ct){let Rt=t.get("EXT_clip_control");ct?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),Q=ct;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return Q},setTest:function(ct){ct?yt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(ct){$!==ct&&!N&&(i.depthMask(ct),$=ct)},setFunc:function(ct){if(Q&&(ct=jd[ct]),ut!==ct){switch(ct){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=ct}},setLocked:function(ct){N=ct},setClear:function(ct){at!==ct&&(at=ct,Q&&(ct=1-ct),i.clearDepth(ct))},reset:function(){N=!1,$=null,ut=null,at=null,Q=!1}}}function s(){let N=!1,Q=null,$=null,ut=null,at=null,ct=null,Rt=null,Xt=null,rt=null;return{setTest:function(Ct){N||(Ct?yt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ct){Q!==Ct&&!N&&(i.stencilMask(Ct),Q=Ct)},setFunc:function(Ct,Gt,gt){($!==Ct||ut!==Gt||at!==gt)&&(i.stencilFunc(Ct,Gt,gt),$=Ct,ut=Gt,at=gt)},setOp:function(Ct,Gt,gt){(ct!==Ct||Rt!==Gt||Xt!==gt)&&(i.stencilOp(Ct,Gt,gt),ct=Ct,Rt=Gt,Xt=gt)},setLocked:function(Ct){N=Ct},setClear:function(Ct){rt!==Ct&&(i.clearStencil(Ct),rt=Ct)},reset:function(){N=!1,Q=null,$=null,ut=null,at=null,ct=null,Rt=null,Xt=null,rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,S=null,M=null,A=null,T=null,y=null,w=new Mt(0,0,0),P=0,C=!1,D=null,L=null,B=null,I=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=nt>=2);let et=null,it={},St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),j=new be().fromArray(St),vt=new be().fromArray(Bt);function wt(N,Q,$,ut){let at=new Uint8Array(4),ct=i.createTexture();i.bindTexture(N,ct),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<$;Rt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(Q+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ct}let It={};It[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Zs),pn(!1),Te(ch),yt(i.CULL_FACE),Je(ms);function yt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ht(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Le(N,Q){return u[N]!==Q?(i.bindFramebuffer(N,Q),u[N]=Q,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Dt(N,Q){let $=m,ut=!1;if(N){$=p.get(Q),$===void 0&&($=[],p.set(Q,$));let at=N.textures;if($.length!==at.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Rt=at.length;ct<Rt;ct++)$[ct]=i.COLOR_ATTACHMENT0+ct;$.length=at.length,ut=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ut=!0);ut&&i.drawBuffers($)}function he(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let xe={[gs]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};xe[bd]=i.MIN,xe[wd]=i.MAX;let jt={[Ed]:i.ZERO,[Td]:i.ONE,[Ad]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Pd]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function Je(N,Q,$,ut,at,ct,Rt,Xt,rt,Ct){if(N===ms){f===!0&&(Ht(i.BLEND),f=!1);return}if(f===!1&&(yt(i.BLEND),f=!0),N!==_d){if(N!==g||Ct!==C){if((v!==gs||A!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,A=gs),Ct)switch(N){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",N);break}else switch(N){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",N);break}S=null,M=null,T=null,y=null,w.set(0,0,0),P=0,g=N,C=Ct}return}at=at||Q,ct=ct||$,Rt=Rt||ut,(Q!==v||at!==A)&&(i.blendEquationSeparate(xe[Q],xe[at]),v=Q,A=at),($!==S||ut!==M||ct!==T||Rt!==y)&&(i.blendFuncSeparate(jt[$],jt[ut],jt[ct],jt[Rt]),S=$,M=ut,T=ct,y=Rt),(Xt.equals(w)===!1||rt!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,rt),w.copy(Xt),P=rt),g=N,C=!1}function Oe(N,Q){N.side===Dn?Ht(i.CULL_FACE):yt(i.CULL_FACE);let $=N.side===Ue;Q&&($=!$),pn($),N.blending===Wi&&N.transparent===!1?Je(ms):Je(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pn(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function Te(N){N!==vd?(yt(i.CULL_FACE),N!==L&&(N===ch?i.cullFace(i.BACK):N===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),L=N}function Kn(N){N!==B&&(G&&i.lineWidth(N),B=N)}function Ve(N,Q,$){N?(yt(i.POLYGON_OFFSET_FILL),(I!==Q||z!==$)&&(I=Q,z=$,o.getReversed()&&(Q=-Q,$=-$),i.polygonOffset(Q,$))):Ht(i.POLYGON_OFFSET_FILL)}function An(N){N?yt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Rn(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function Cn(N,Q,$){$===void 0&&(et===null?$=i.TEXTURE0+W-1:$=et);let ut=it[$];ut===void 0&&(ut={type:void 0,texture:void 0},it[$]=ut),(ut.type!==N||ut.texture!==Q)&&(et!==$&&(i.activeTexture($),et=$),i.bindTexture(N,Q||It[N]),ut.type=N,ut.texture=Q)}function O(){let N=it[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function In(){try{i.compressedTexImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Se(){try{i.texSubImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function mt(){try{i.texSubImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Ot(){try{i.texStorage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function H(){try{i.texImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function st(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function tt(N,Q){d[N]!==Q&&(i.pixelStorei(N,Q),d[N]=Q)}function lt(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function ft(N){vt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function K(N,Q){let $=c.get(Q);$===void 0&&($=new WeakMap,c.set(Q,$));let ut=$.get(N);ut===void 0&&(ut=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,ut,ut),$.set(N,ut))}function J(N,Q,$){let at=c.get(Q).get(N);l[at]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,$),l[at]=$)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,it={},u={},l={},p=new WeakMap,m=[],x=null,f=!1,g=null,v=null,S=null,M=null,A=null,T=null,y=null,w=new Mt(0,0,0),P=0,C=!1,D=null,L=null,B=null,I=null,z=null,j.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Ht,bindFramebuffer:Le,drawBuffers:Dt,useProgram:he,setBlending:Je,setMaterial:Oe,setFlipSided:pn,setCullFace:Te,setLineWidth:Kn,setPolygonOffset:Ve,setScissorTest:An,activeTexture:Rn,bindTexture:Cn,unbindTexture:O,compressedTexImage2D:In,compressedTexImage3D:Me,texImage2D:b,texImage3D:H,pixelStorei:tt,getParameter:st,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Ot,texStorage3D:R,texSubImage2D:Se,texSubImage3D:mt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Pt,scissor:lt,viewport:ft,reset:ht}}function Ry(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Gr("canvas")}function v(R,b,H){let st=1,tt=Ot(R);if((tt.width>H||tt.height>H)&&(st=H/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(st*tt.width),ft=Math.floor(st*tt.height);u===void 0&&(u=g(lt,ft));let K=b?g(lt,ft):u;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(R,0,0,lt,ft),Lt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ft+")."),K}else return"data"in R&&Lt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function S(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,H,st,tt,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;st&&(ft=t.get("EXT_texture_norm16"),ft||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),H===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),H===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),H===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let J=lt?Hr:ee.getTransfer(tt);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=J===ce?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),H===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,b){let H;return R?b===null||b===Xn||b===vs?H=i.DEPTH24_STENCIL8:b===Nn?H=i.DEPTH32F_STENCIL8:b===lr&&(H=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===vs?H=i.DEPTH_COMPONENT24:b===Nn?H=i.DEPTH_COMPONENT32F:b===lr&&(H=i.DEPTH_COMPONENT16),H}function w(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),x.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function D(R){B(R.target)}function L(R){I(R.target)}function B(R){R.removeEventListener("dispose",D),C(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",L),C(R),nt(R)}function z(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):B(b))}m.clear(),d.clear()}function W(R){let b=n.get(R);if(b.__webglInit===void 0)return;let H=R.source,st=p.get(H);if(st){let tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(R),Object.keys(st).length===0&&p.delete(H)}n.remove(R)}function G(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let H=R.source,st=p.get(H);delete st[b.__cacheKey],o.memory.textures--}function nt(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&B(H),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let lt=0;lt<b.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=R.textures;for(let tt=0,lt=st.length;tt<lt;tt++){let ft=n.get(st[tt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(st[tt])}n.remove(R)}let Y=0;function et(){Y=0}function it(){return Y}function St(R){Y=R}function Bt(){let R=Y;return R>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function j(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function vt(R,b){let H=n.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let st=R.image;if(st===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function wt(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Oe(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function It(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Oe(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function yt(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){pn(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Ht={[Ui]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Le={[$e]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Dt={[Wd]:i.NEVER,[Ph]:i.ALWAYS,[Xd]:i.LESS,[Ch]:i.LEQUAL,[qd]:i.EQUAL,[Ih]:i.GEQUAL,[Yd]:i.GREATER,[$d]:i.NOTEQUAL};function he(R,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===sl||b.magFilter===mo||b.magFilter===_i||b.minFilter===un||b.minFilter===sl||b.minFilter===mo||b.minFilter===_i)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ht[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ht[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ht[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Le[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==mo&&b.minFilter!==_i||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xe(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),P(b));let st=b.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let lt=j(b);if(lt!==R.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[lt].usedTimes++;let ft=tt[R.__cacheKey];ft!==void 0&&(tt[R.__cacheKey].usedTimes--,ft.usedTimes===0&&G(b)),R.__cacheKey=lt,R.__webglTexture=tt[lt].texture}return H}function jt(R,b,H){return Math.floor(Math.floor(R/H)/b)}function Je(R,b,H,st){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,st,b.data);else{lt.sort((N,Q)=>N.start-Q.start);let ft=0;for(let N=1;N<lt.length;N++){let Q=lt[ft],$=lt[N],ut=Q.start+Q.count,at=jt($.start,b.width,4),ct=jt(Q.start,b.width,4);$.start<=ut+1&&at===ct&&jt($.start+$.count-1,b.width,4)===at?Q.count=Math.max(Q.count,$.start+$.count-Q.start):(++ft,lt[ft]=$)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,Q=lt.length;N<Q;N++){let $=lt[N],ut=Math.floor($.start/4),at=Math.ceil($.count/4),ct=ut%b.width,Rt=Math.floor(ut/b.width),Xt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,ct,Rt,Xt,rt,H,st,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Oe(R,b,H){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let tt=xe(R,b),lt=b.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+H);let ft=n.get(lt);if(lt.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=ee.getPrimaries(ee.workingColorSpace),Ct=b.colorSpace===Si?null:ee.getPrimaries(b.colorSpace),Gt=b.colorSpace===Si||rt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=v(b.image,!1,s.maxTextureSize);J=Pt(b,J);let ht=r.convert(b.format,b.colorSpace),N=r.convert(b.type),Q=T(b.internalFormat,ht,N,b.normalized,b.colorSpace,b.isVideoTexture);he(st,b);let $,ut=b.mipmaps,at=b.isVideoTexture!==!0,ct=ft.__version===void 0||tt===!0,Rt=lt.dataReady,Xt=w(b,J);if(b.isDepthTexture)Q=y(b.format===Mi,b.type),ct&&(at?e.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,ht,N,null));else if(b.isDataTexture)if(ut.length>0){at&&ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Q,ut[0].width,ut[0].height);for(let rt=0,Ct=ut.length;rt<Ct;rt++)$=ut[rt],at?Rt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ht,N,$.data):e.texImage2D(i.TEXTURE_2D,rt,Q,$.width,$.height,0,ht,N,$.data);b.generateMipmaps=!1}else at?(ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Q,J.width,J.height),Rt&&Je(b,J,ht,N)):e.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,ht,N,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Q,ut[0].width,ut[0].height,J.depth);for(let rt=0,Ct=ut.length;rt<Ct;rt++)if($=ut[rt],b.format!==Yn)if(ht!==null)if(at){if(Rt)if(b.layerUpdates.size>0){let Gt=Oh($.width,$.height,b.format,b.type);for(let gt of b.layerUpdates){let ue=$.data.subarray(gt*Gt/$.data.BYTES_PER_ELEMENT,(gt+1)*Gt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,gt,$.width,$.height,1,ht,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,J.depth,ht,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Q,$.width,$.height,J.depth,0,$.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,J.depth,ht,N,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Q,$.width,$.height,J.depth,0,ht,N,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Q,ut[0].width,ut[0].height);for(let rt=0,Ct=ut.length;rt<Ct;rt++)$=ut[rt],b.format!==Yn?ht!==null?at?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ht,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Q,$.width,$.height,0,$.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Rt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ht,N,$.data):e.texImage2D(i.TEXTURE_2D,rt,Q,$.width,$.height,0,ht,N,$.data)}else if(b.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Q,J.width,J.height,J.depth),Rt)if(b.layerUpdates.size>0){let rt=Oh(J.width,J.height,b.format,b.type);for(let Ct of b.layerUpdates){let Gt=J.data.subarray(Ct*rt/J.data.BYTES_PER_ELEMENT,(Ct+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,J.width,J.height,1,ht,N,Gt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,N,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ht,N,J.data);else if(b.isData3DTexture)at?(ct&&e.texStorage3D(i.TEXTURE_3D,Xt,Q,J.width,J.height,J.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,N,J.data)):e.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ht,N,J.data);else if(b.isFramebufferTexture){if(ct)if(at)e.texStorage2D(i.TEXTURE_2D,Xt,Q,J.width,J.height);else{let rt=J.width,Ct=J.height;for(let Gt=0;Gt<Xt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,Q,rt,Ct,0,ht,N,null),rt>>=1,Ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),J.parentNode!==rt){rt.appendChild(J),d.add(b),rt.onpaint=Ct=>{let Gt=Ct.changedElements;for(let gt of d)Gt.includes(gt.image)&&(gt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Gt=i.RGBA,gt=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,gt,ue,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(at&&ct){let rt=Ot(ut[0]);e.texStorage2D(i.TEXTURE_2D,Xt,Q,rt.width,rt.height)}for(let rt=0,Ct=ut.length;rt<Ct;rt++)$=ut[rt],at?Rt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ht,N,$):e.texImage2D(i.TEXTURE_2D,rt,Q,ht,N,$);b.generateMipmaps=!1}else if(at){if(ct){let rt=Ot(J);e.texStorage2D(i.TEXTURE_2D,Xt,Q,rt.width,rt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,N,J)}else e.texImage2D(i.TEXTURE_2D,0,Q,ht,N,J);S(b)&&b.mipmapsAutoUpdate===!0&&M(st),ft.__version=lt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function pn(R,b,H){if(b.image.length!==6)return;let st=xe(R,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let lt=n.get(tt);if(tt.version!==lt.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let ft=ee.getPrimaries(ee.workingColorSpace),K=b.colorSpace===Si?null:ee.getPrimaries(b.colorSpace),J=b.colorSpace===Si||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let gt=0;gt<6;gt++)!ht&&!N?Q[gt]=v(b.image[gt],!0,s.maxCubemapSize):Q[gt]=N?b.image[gt].image:b.image[gt],Q[gt]=Pt(b,Q[gt]);let $=Q[0],ut=r.convert(b.format,b.colorSpace),at=r.convert(b.type),ct=T(b.internalFormat,ut,at,b.normalized,b.colorSpace),Rt=b.isVideoTexture!==!0,Xt=lt.__version===void 0||st===!0,rt=tt.dataReady,Ct=w(b,$);he(i.TEXTURE_CUBE_MAP,b);let Gt;if(b.isDepthTexture){if(ct=y(b.format===Mi,b.type),Xt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,$.width,$.height,0,ut,at,null)}else if(ht){Rt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ct,$.width,$.height);for(let gt=0;gt<6;gt++){Gt=Q[gt].mipmaps;for(let ue=0;ue<Gt.length;ue++){let We=Gt[ue];b.format!==Yn?ut!==null?Rt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue,0,0,We.width,We.height,ut,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue,ct,We.width,We.height,0,We.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue,0,0,We.width,We.height,ut,at,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue,ct,We.width,We.height,0,ut,at,We.data)}}}else{if(Gt=b.mipmaps,Rt&&Xt){Gt.length>0&&Ct++;let gt=Ot(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ct,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(N){Rt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Q[gt].width,Q[gt].height,ut,at,Q[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,Q[gt].width,Q[gt].height,0,ut,at,Q[gt].data);for(let ue=0;ue<Gt.length;ue++){let Ci=Gt[ue].image[gt].image;Rt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue+1,0,0,Ci.width,Ci.height,ut,at,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue+1,ct,Ci.width,Ci.height,0,ut,at,Ci.data)}}else{Rt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,at,Q[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,ut,at,Q[gt]);for(let ue=0;ue<Gt.length;ue++){let We=Gt[ue];Rt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue+1,0,0,ut,at,We.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ue+1,ct,ut,at,We.image[gt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Te(R,b,H,st,tt,lt){let ft=r.convert(H.format,H.colorSpace),K=r.convert(H.type),J=T(H.internalFormat,ft,K,H.normalized,H.colorSpace),ht=n.get(b),N=n.get(H);if(N.__renderTarget=b,!ht.__hasExternalTextures){let Q=Math.max(1,b.width>>lt),$=Math.max(1,b.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,J,Q,$,b.depth,0,ft,K,null):e.texImage2D(tt,lt,J,Q,$,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,N.__webglTexture,0,Se(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,N.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kn(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,lt=y(b.stencilBuffer,tt),ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(b),lt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(b),lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,R)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let lt=st[tt],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),J=T(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(b),J,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(R,b,H){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let lt=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||lt.width!==b.width||lt.height!==b.height)&&(lt.width=b.width,lt.height=b.height,b.depthTexture.needsUpdate=!0),st?yt(b.depthTexture,0):vt(b.depthTexture,0);let ft=tt.__webglTexture,K=Se(b),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=b.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,ft,0);else if(b.depthTexture.format===Mi)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(R){let b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)Ve(b.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],R,0):Ve(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Kn(b.__webglDepthbuffer[st],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Kn(b.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(R,b,H){let st=n.get(R);b!==void 0&&Te(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&An(R)}function Cn(R){let b=R.texture,H=n.get(R),st=n.get(b);R.addEventListener("dispose",L),P(R);let tt=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),lt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[K][J]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,J=tt.length;K<J;K++){let ht=n.get(tt[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&mt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let J=tt[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ht=r.convert(J.format,J.colorSpace),N=r.convert(J.type),Q=T(J.internalFormat,ht,N,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),$=Se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Kn(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),he(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Te(H.__webglFramebuffer[K][J],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Te(H.__webglFramebuffer[K],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,J=tt.length;K<J;K++){let ht=tt[K],N=n.get(ht),Q=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,N.__webglTexture),he(Q,ht),Te(H.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+K,Q,0),S(ht)&&M(Q)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),he(K,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Te(H.__webglFramebuffer[J],R,b,i.COLOR_ATTACHMENT0,K,J);else Te(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,K,0);S(b)?M(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&An(R)}function O(R){let b=R.textures;for(let H=0,st=b.length;H<st;H++){let tt=b[H];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let lt=A(R),ft=n.get(tt).__webglTexture;e.bindTexture(lt,ft),M(lt),e.unbindTexture()}}}let In=[];function Me(R){if(R.samples>0){if(mt(R)===!1){let b=R.textures,H=R.width,st=R.height,tt=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(R),K=b.length>1;if(K)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,tt,i.NEAREST),l===!0&&(In.length=0,In.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&In.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,In))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=n.get(b[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Se(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Pt(R,b){let H=R.colorSpace,st=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==kr&&H!==Si&&(ee.getTransfer(H)===ce?(st!==Yn||tt!==gn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",H)),b}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=et,this.getTextureUnits=it,this.setTextureUnits=St,this.setTexture2D=vt,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=yt,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=mt,this.dispose=z}function Cy(i,t){function e(n,s=Si){let r,o=ee.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Yn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===go||n===xo||n===vo||n===yo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===yl||n===_l||n===_o||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Mo||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new qh,g={},v=e.getContextAttributes(),S=null,M=null,A=[],T=[],y=new Ft,w=null,P=null,C=new Ye;C.viewport=new be;let D=new Ye;D.viewport=new be;let L=[C,D],B=new tl,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let vt=A[j];return vt===void 0&&(vt=new tr,A[j]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(j){let vt=A[j];return vt===void 0&&(vt=new tr,A[j]=vt),vt.getGripSpace()},this.getHand=function(j){let vt=A[j];return vt===void 0&&(vt=new tr,A[j]=vt),vt.getHandSpace()};function W(j){let vt=T.indexOf(j.inputSource);if(vt===-1)return;let wt=A[vt];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let j=0;j<A.length;j++){let vt=T[j];vt!==null&&(T[j]=null,A[j].disconnect(vt))}I=null,z=null,f.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),p=null,u=null,d=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Mi:gi,It=v.stencil?vs:Xn);let Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:Yn,type:gn,depthTexture:new vi(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function nt(j){for(let vt=0;vt<j.removed.length;vt++){let wt=j.removed[vt],It=T.indexOf(wt);It>=0&&(T[It]=null,A[It].disconnect(wt))}for(let vt=0;vt<j.added.length;vt++){let wt=j.added[vt],It=T.indexOf(wt);if(It===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=T.length){T.push(wt),It=Ht;break}else if(T[Ht]===null){T[Ht]=wt,It=Ht;break}if(It===-1)break}let yt=A[It];yt&&yt.connect(wt)}}function Y(j,vt){vt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(vt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let vt=j.near,wt=j.far;f.texture!==null&&(f.depthNear>0&&(vt=f.depthNear),f.depthFar>0&&(wt=f.depthFar)),B.near=D.near=C.near=vt,B.far=D.far=C.far=wt,(I!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,z=B.far),B.layers.mask=j.layers.mask|6,C.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let It=j.parent,yt=B.cameras;Y(B,It);for(let Ht=0;Ht<yt.length;Ht++)Y(yt[Ht],It);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),et(j,B,It)};function et(j,vt,wt){wt===null?j.matrix.copy(vt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(vt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(vt.projectionMatrix),j.projectionMatrixInverse.copy(vt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Na*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(j){return g[j]};let it=null;function St(j,vt){if(h=vt.getViewerPose(c||o),m=vt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let It=!1;wt.length!==B.cameras.length&&(B.cameras.length=0,It=!0);for(let Dt=0;Dt<wt.length;Dt++){let he=wt[Dt],xe=null;if(p!==null)xe=p.getViewport(he);else{let Je=d.getViewSubImage(u,he);xe=Je.viewport,Dt===0&&(t.setRenderTargetTextures(M,Je.colorTexture,Je.depthStencilTexture),t.setRenderTarget(M))}let jt=L[Dt];jt===void 0&&(jt=new Ye,jt.layers.enable(Dt),jt.viewport=new be,L[Dt]=jt),jt.matrix.fromArray(he.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(he.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(xe.x,xe.y,xe.width,xe.height),Dt===0&&(B.matrix.copy(jt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),It===!0&&B.cameras.push(jt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Dt=d.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&f.init(Dt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let he=wt[Dt].camera;if(he){let xe=g[he];xe||(xe=new to,g[he]=xe);let jt=d.getCameraImage(he);xe.sourceTexture=jt}}}}for(let wt=0;wt<A.length;wt++){let It=T[wt],yt=A[wt];It!==null&&yt!==void 0&&yt.update(It,vt,c||o)}it&&it(j,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Bt=new Cf;Bt.setAnimationLoop(St),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},Ly=new Kt,zf=new Ut;zf.set(-1,0,0,0,1,0,0,0,1);function Dy(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Nh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,M)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?l(f,g,v,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ue&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ue&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(zf),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=S*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ue&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let v=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ny(i,t,e,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));let A=S.program;n.updateUBOMapping(v,A);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,y=M.length;T<y;T++){let w=M[T];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],T,P,A);else h(w,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,A){if(u(v,S,M,A)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let P=0;P<y.length;P++){let C=y[P],D=x(C,!0);d(C,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function u(v,S,M,A){let T=v.value,y=S+"_"+M;if(Array.isArray(T)){A[y]===void 0&&(A[y]=[]);let w=A[y],P=!1;for(let C=0;C<T.length;C++)p(T[C],w,C)===!0&&(P=!0);return P}return p(T,A,y)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let S=v.uniforms,M=0,A=16;for(let y=0,w=S.length;y<w;y++){let P=Array.isArray(S[y])?S[y]:[S[y]];for(let C=0,D=P.length;C<D;C++){let L=P[C],B=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(S[y])||Array.isArray(L.value),z=M;for(let G=0,nt=B.length;G<nt;G++){let Y=B[G],et=x(Y,I),it=M%A,St=it%et.boundary,Bt=it+St;M+=St,Bt!==0&&A-Bt<et.storage&&(M+=A-Bt),G===0&&(z=M),M+=et.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((M-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){let S=v.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Uy(){return ii===null&&(ii=new Zr(Fy,16,16,Xi,qn),ii.name="DFG_LUT",ii.minFilter=un,ii.magFilter=un,ii.wrapS=jn,ii.wrapT=jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Yl=class{constructor(t={}){let{canvas:e=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,f=new Set([ul,hl,cl]),g=new Set([gn,Xn,lr,vs,ol,al]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,y=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,L=null,B=null,I=null,z=null;this._outputColorSpace=ze;let W=0,G=0,nt=null,Y=-1,et=null,it=new be,St=new be,Bt=null,j=new Mt(0),vt=0,wt=e.width,It=e.height,yt=1,Ht=null,Le=null,Dt=new be(0,0,wt,It),he=new be(0,0,wt,It),xe=!1,jt=new Bi,Je=new Ba,Oe=!1,pn=!1,Te=new Kt,Kn=new F,Ve=new be,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Cn(){return nt===null?yt:1}let O=n;function In(E,U){return e.getContext(E,U)}let Me,Se,mt,Be,Pt,Ot,R,b,H,st,tt,lt,ft,K,J,ht,N,Q,$,ut,at,ct,Rt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let U="webgl2";if(O=In(U,E),O===null)throw In(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+E.message),E}function Xt(){Me=new Yx(O),Me.init(),at=new Cy(O,Me),Se=new Ux(O,Me,t,at),mt=new Ay(O,Me),Se.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),B=O.createFramebuffer(),I=O.createFramebuffer(),z=O.createFramebuffer(),Be=new Kx(O),Pt=new fy,Ot=new Ry(O,Me,mt,Pt,Se,at,Be),R=new qx(C),b=new jm(O),ct=new Nx(O,b),H=new $x(O,b,Be,ct),st=new jx(O,H,b,ct,Be),Q=new Jx(O,Se,Ot),J=new Ox(Pt),tt=new dy(C,R,Me,Se,ct,J),lt=new Dy(C,Pt),ft=new my,K=new My(Me),N=new Dx(C,R,mt,st,m,l),ht=new Ty(C,st,Se),Rt=new Ny(O,Be,Se,mt),$=new Fx(O,Me,Be),ut=new Zx(O,Me,Be),Be.programs=tt.programs,C.capabilities=Se,C.extensions=Me,C.properties=Pt,C.renderLists=ft,C.shadowMap=ht,C.state=mt,C.info=Be}x!==gn&&(P=new tv(x,e.width,e.height,a,s,r));let rt=new Yh(C,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E!==void 0&&(yt=E,this.setSize(wt,It,!1))},this.getSize=function(E){return E.set(wt,It)},this.setSize=function(E,U,q=!0){if(rt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,It=U,e.width=Math.floor(E*yt),e.height=Math.floor(U*yt),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(wt*yt,It*yt).floor()},this.setDrawingBufferSize=function(E,U,q){wt=E,It=U,yt=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===gn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(Dt)},this.setViewport=function(E,U,q,k){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,U,q,k),mt.viewport(it.copy(Dt).multiplyScalar(Cn()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,U,q,k){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,U,q,k),mt.scissor(St.copy(he).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){mt.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){Le=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let k=0;if(E){let V=!1;if(nt!==null){let pt=nt.texture.format;V=f.has(pt)}if(V){let pt=nt.texture.type,bt=g.has(pt),dt=N.getClearColor(),_t=N.getClearAlpha(),At=dt.r,zt=dt.g,Qt=dt.b;bt?(v[0]=At,v[1]=zt,v[2]=Qt,v[3]=_t,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=At,S[1]=zt,S[2]=Qt,S[3]=_t,O.clearBufferiv(O.COLOR,0,S))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N.dispose(),ft.dispose(),K.dispose(),Ot.dispose(),Pt.dispose(),R.dispose(),st.dispose(),H.dispose(),ct.dispose(),Rt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ru),rt.removeEventListener("sessionend",Cu),es.stop()};function Ct(E){E.preventDefault(),Vr("WebGLRenderer: Context Lost."),D=!0}function Gt(){Vr("WebGLRenderer: Context Restored."),D=!1;let E=Be.autoReset,U=ht.enabled,q=ht.autoUpdate,k=ht.needsUpdate,V=ht.type;Xt(),Be.autoReset=E,ht.enabled=U,ht.autoUpdate=q,ht.needsUpdate=k,ht.type=V}function gt(E){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ue(E){let U=E.target;U.removeEventListener("dispose",ue),We(U)}function We(E){Ci(E),Pt.remove(E)}function Ci(E){let U=Pt.get(E).programs;U!==void 0&&(U.forEach(function(q){tt.releaseProgram(q)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,k,V,pt){U===null&&(U=An);let bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=lm(E,U,q,k,V);mt.setMaterial(k,bt);let _t=q.index,At=1;if(k.wireframe===!0){if(_t=H.getWireframeAttribute(q),_t===void 0)return;At=2}let zt=q.drawRange,Qt=q.attributes.position,Et=zt.start*At,te=(zt.start+zt.count)*At;pt!==null&&(Et=Math.max(Et,pt.start*At),te=Math.min(te,(pt.start+pt.count)*At)),_t!==null?(Et=Math.max(Et,0),te=Math.min(te,_t.count)):Qt!=null&&(Et=Math.max(Et,0),te=Math.min(te,Qt.count));let De=te-Et;if(De<0||De===1/0)return;ct.setup(V,k,dt,q,_t);let ye,ve=$;if(_t!==null&&(ye=b.get(_t),ve=ut,ve.setIndex(ye)),V.isMesh)k.wireframe===!0?(mt.setLineWidth(k.wireframeLinewidth*Cn()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(V.isLine){let nn=k.linewidth;nn===void 0&&(nn=1),mt.setLineWidth(nn*Cn()),V.isLineSegments?ve.setMode(O.LINES):V.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else V.isPoints?ve.setMode(O.POINTS):V.isSprite&&ve.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let nn=V._multiDrawStarts,Tt=V._multiDrawCounts,cn=V._multiDrawCount,ae=_t?b.get(_t).bytesPerElement:1,ns=Pt.get(k).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)ns.setValue(O,"_gl_DrawID",sn),ve.render(nn[sn]/ae,Tt[sn])}else if(V.isInstancedMesh)ve.renderInstances(Et,De,V.count);else if(q.isInstancedBufferGeometry){let nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,nn);ve.renderInstances(Et,De,Tt)}else ve.render(Et,De)};function Au(E,U,q,k){L!==null&&E.isNodeMaterial&&L.setObject(k,E),Oe===!0&&J.setState(E,q,!1),E.transparent===!0&&E.side===Dn&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,Ar(E,U,k),E.side=Vi,E.needsUpdate=!0,Ar(E,U,k),E.side=Dn):Ar(E,U,k)}this.compile=function(E,U,q=null){q===null&&(q=E),L!==null&&L.renderStart(E,U,q),T=K.get(q),T.init(U),w.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),pn=this.localClippingEnabled,Oe=J.init(this.clippingPlanes,pn),Oe===!0&&J.setGlobalState(this.clippingPlanes,U),L!==null&&ht.render(T.state.shadowsArray,q,U);let k=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){let dt=pt[bt];Au(dt,q,U,V),k.add(dt)}else Au(pt,q,U,V),k.add(pt)}),T=w.pop(),L!==null&&L.renderEnd(),k},this.compileAsync=function(E,U,q=null){let k=this.compile(E,U,q);return new Promise(V=>{function pt(){if(k.forEach(function(bt){let _t=Pt.get(bt).currentProgram;(_t===void 0||_t.isReady())&&k.delete(bt)}),k.size===0){V(E);return}setTimeout(pt,10)}Me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ac=null;function om(E){Ac&&Ac(E)}function Ru(){es.stop()}function Cu(){es.start()}let es=new Cf;es.setAnimationLoop(om),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(E){Ac=E,rt.setAnimationLoop(E),E===null?es.stop():es.start()},rt.addEventListener("sessionstart",Ru),rt.addEventListener("sessionend",Cu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(E,U);let q=rt.enabled===!0&&rt.isPresenting===!0,k=P!==null&&(nt===null||q)&&P.begin(C,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,nt),T=K.get(E,w.length),T.init(U),T.state.textureUnits=Ot.getTextureUnits(),w.push(T),Te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Je.setFromArrayCamera(U):jt.setFromProjectionMatrix(Te,Ln,U.reversedDepth),pn=this.localClippingEnabled,Oe=J.init(this.clippingPlanes,pn),A=ft.get(E,y.length),A.init(),y.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&Rc(bt,U,-1/0,C.sortObjects)}Rc(E,U,0,C.sortObjects),A.finish(),L!==null&&L.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Ht,Le),Rn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Rn&&N.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&J.beginShadows();let V=T.state.shadowsArray;if(ht.render(V,E,U),Oe===!0&&J.endShadows(),(k&&P.hasRenderPass())===!1){let bt=A.opaque,dt=A.transmissive;if(T.setupLights(),U.isArrayCamera){let _t=U.cameras;if(dt.length>0)for(let At=0,zt=_t.length;At<zt;At++){let Qt=_t[At];Pu(bt,dt,E,Qt)}Rn&&N.render(E);for(let At=0,zt=_t.length;At<zt;At++){let Qt=_t[At];Iu(A,E,Qt,Qt.viewport)}}else dt.length>0&&Pu(bt,dt,E,U),Rn&&N.render(E),Iu(A,E,U)}nt!==null&&G===0&&(Ot.updateMultisampleRenderTarget(nt),Ot.updateRenderTargetMipmap(nt)),k&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),ct.resetDefaultState(),Y=-1,et=null,w.pop(),w.length>0?(T=w[w.length-1],Ot.setTextureUnits(T.state.textureUnits),Oe===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,L!==null&&L.renderEnd()};function Rc(E,U,q,k){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let bt=U.isArrayCamera?Je:jt;if(!E.frustumCulled||E.intersectsFrustum(bt)){k&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);let dt=st.update(E),_t=E.material;_t.visible&&A.push(E,dt,_t,q,Ve.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let bt=U.isArrayCamera?Je:jt;if(!E.frustumCulled||E.intersectsFrustum(bt)){let dt=st.update(E),_t=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ve.copy(dt.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(_t)){let At=dt.groups;for(let zt=0,Qt=At.length;zt<Qt;zt++){let Et=At[zt],te=_t[Et.materialIndex];te&&te.visible&&A.push(E,dt,te,q,Ve.z,Et,U)}}else _t.visible&&A.push(E,dt,_t,q,Ve.z,null,U)}}}let pt=E.children;for(let bt=0,dt=pt.length;bt<dt;bt++)Rc(pt[bt],U,q,k)}function Iu(E,U,q,k){let{opaque:V,transmissive:pt,transparent:bt}=E;T.setupLightsView(q),Oe===!0&&J.setGlobalState(C.clippingPlanes,q),k&&mt.viewport(it.copy(k)),V.length>0&&Yo(V,U,q),pt.length>0&&Yo(pt,U,q),bt.length>0&&Yo(bt,U,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Pu(E,U,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Et=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Mn(1,1,{generateMipmaps:!0,type:Et?qn:gn,minFilter:_i,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let pt=T.state.transmissionRenderTarget[k.id],bt=k.viewport||it;pt.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),_t=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(j),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Rn&&N.render(q);let zt=C.toneMapping;C.toneMapping=ni;let Qt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Oe===!0&&J.setGlobalState(C.clippingPlanes,k),Yo(E,q,k),Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let te=0,De=U.length;te<De;te++){let ye=U[te],{object:ve,geometry:nn,material:Tt,group:cn}=ye;if(Tt.side===Dn&&ve.layers.test(k.layers)){let ae=Tt.side;Tt.side=Ue,Tt.needsUpdate=!0,Lu(ve,q,k,nn,Tt,cn),Tt.side=ae,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt))}C.setRenderTarget(dt,_t,At),C.setClearColor(j,vt),Qt!==void 0&&(k.viewport=Qt),C.toneMapping=zt}function Yo(E,U,q){let k=U.isScene===!0?U.overrideMaterial:null;for(let V=0,pt=E.length;V<pt;V++){let bt=E[V],{object:dt,geometry:_t,group:At}=bt,zt=bt.material;zt.allowOverride===!0&&k!==null&&(zt=k),dt.layers.test(q.layers)&&Lu(dt,U,q,_t,zt,At)}}function Lu(E,U,q,k,V,pt){L!==null&&V.isNodeMaterial&&L.setObject(E,V),E.onBeforeRender(C,U,q,k,V,pt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(C,U,q,k,E,pt),V.transparent===!0&&V.side===Dn&&V.forceSinglePass===!1?(V.side=Ue,V.needsUpdate=!0,C.renderBufferDirect(q,U,k,V,E,pt),V.side=Vi,V.needsUpdate=!0,C.renderBufferDirect(q,U,k,V,E,pt),V.side=Dn):C.renderBufferDirect(q,U,k,V,E,pt),E.onAfterRender(C,U,q,k,V,pt)}function Du(E){let U=0;for(let q of E)q.texture!==null&&U++;return U}function Ar(E,U,q){U.isScene!==!0&&(U=An);let k=Pt.get(E),V=T.state.lights,pt=T.state.shadowsArray,bt=V.state.version,dt=tt.getParameters(E,V.state,pt,U,q,T.state.lightProbeGridArray),_t=tt.getProgramCacheKey(dt),At=k.programs;k.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;k.envMap=R.get(E.envMap||k.environment,zt),k.envMapRotation=k.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,At===void 0&&(E.addEventListener("dispose",ue),At=new Map,k.programs=At,k.programVariants=new Map);let Qt=At.get(_t);if(Qt!==void 0){if(k.currentProgram===Qt&&k.lightsStateVersion===bt)return Fu(E,dt),Qt}else dt.uniforms=tt.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,q,dt),E.onBeforeCompile(dt,C),Qt=tt.acquireProgram(dt,_t),At.set(_t,Qt),k.uniforms=dt.uniforms;let Et=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=J.uniform),Fu(E,dt),k.needsLights=hm(E),k.lightsStateVersion=bt,k.needsLights&&(Et.ambientLightColor.value=V.state.ambient,Et.lightProbe.value=V.state.probe,Et.sunLights.value=V.state.sun,Et.sunLightShadows.value=V.state.sunShadow,Et.directionalLights.value=V.state.directional,Et.directionalLightShadows.value=V.state.directionalShadow,Et.spotLights.value=V.state.spot,Et.spotLightShadows.value=V.state.spotShadow,Et.rectAreaLights.value=V.state.rectArea,Et.ltc_1.value=V.state.rectAreaLTC1,Et.ltc_2.value=V.state.rectAreaLTC2,Et.pointLights.value=V.state.point,Et.pointLightShadows.value=V.state.pointShadow,Et.hemisphereLights.value=V.state.hemi,Et.sunShadowMatrix.value=V.state.sunShadowMatrix,Et.sunShadowCascade.value=V.state.sunShadowCascade,Et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Et.spotLightMatrix.value=V.state.spotLightMatrix,Et.spotLightMap.value=V.state.spotLightMap,Et.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Du(T.state.lightProbeGridArray),k.currentProgram=Qt,k.uniformsList=null,Qt}function am(E,U,q,k,V){let pt=Pt.get(E),bt=pt.currentProgram.id+","+k+","+V,dt=pt.programVariants.get(bt);return dt===void 0?(dt=Ar(E,U,q),pt.programVariants.set(bt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=k,pt.toneMapping=V),dt}function Nu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=cr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Fu(E,U){let q=Pt.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function lm(E,U,q,k,V){U.isScene!==!0&&(U=An),Ot.resetTextureUnits();let pt=U.fog,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,dt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ee.workingColorSpace,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,At=R.get(k.envMap||bt,_t),zt=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Et=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,De=!!q.morphAttributes.color,ye=ni;k.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ye=C.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=ve!==void 0?ve.length:0,Tt=Pt.get(k),cn=T.state.lights;if(Oe===!0&&(pn===!0||E!==et)){let Ae=E===et&&k.id===Y;J.setState(k,E,Ae)}let ae=!1,ns=!1;k.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==cn.state.version||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==At||k.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Qt||Tt.morphTargets!==Et||Tt.morphNormals!==te||Tt.morphColors!==De||Tt.morphTargetsCount!==nn||Tt.numLightProbeGrids!==Du(T.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==ye)&&(ns=!0):(ae=!0,Tt.__version=k.version);let sn=Tt.currentProgram;(ae===!0||ns===!0)&&(sn=ns===!0?am(k,U,V,dt,ye):Ar(k,U,V),L&&k.isNodeMaterial&&L.onUpdateProgram(k,sn,Tt));let $o=!1,Ii=!1,is=!1,se=sn.getUniforms(),je=Tt.uniforms;if(mt.useProgram(sn.program)&&($o=!0,Ii=!0,is=!0),k.id!==Y&&(Y=k.id,Ii=!0),$o||et!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),se.setValue(O,"projectionMatrix",E.projectionMatrix),se.setValue(O,"viewMatrix",E.matrixWorldInverse);let Xe=se.map.cameraPosition;Xe!==void 0&&Xe.setValue(O,Kn.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&se.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&se.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),et!==E&&(et=E,Ii=!0,is=!0)}if(Tt.needsLights&&(cn.state.sunShadowMap.length>0&&se.setValue(O,"sunShadowMap",cn.state.sunShadowMap,Ot),cn.state.directionalShadowMap.length>0&&se.setValue(O,"directionalShadowMap",cn.state.directionalShadowMap,Ot),cn.state.spotShadowMap.length>0&&se.setValue(O,"spotShadowMap",cn.state.spotShadowMap,Ot),cn.state.pointShadowMap.length>0&&se.setValue(O,"pointShadowMap",cn.state.pointShadowMap,Ot)),V.isSkinnedMesh){se.setOptional(O,V,"bindMatrix"),se.setOptional(O,V,"bindMatrixInverse");let Ae=V.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),se.setValue(O,"boneTexture",Ae.boneTexture,Ot))}V.isBatchedMesh&&(se.setOptional(O,V,"batchingTexture"),se.setValue(O,"batchingTexture",V._matricesTexture,Ot),se.setOptional(O,V,"batchingIdTexture"),se.setValue(O,"batchingIdTexture",V._indirectTexture,Ot),se.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&se.setValue(O,"batchingColorTexture",V._colorsTexture,Ot));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Q.update(V,q,sn),(Ii||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,se.setValue(O,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(je.envMapIntensity.value=U.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Uy()),Ii){if(se.setValue(O,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&cm(je,is),pt&&k.fog===!0&&lt.refreshFogUniforms(je,pt),lt.refreshMaterialUniforms(je,k,yt,It,T.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Ae=M,Xe=0;for(let li of T.state.lightProbeGridArray)li.texture!==null&&(Ae.textures[Xe]=li.texture,Ae.min[Xe]=li.boundingBox.min,Ae.max[Xe]=li.boundingBox.max,Ae.resolution[Xe]=li.resolution,Xe++);for(let li in Ae)Ae[li].length=Xe;je.probesSH.value=Ae.textures,je.probesMin.value=Ae.min,je.probesMax.value=Ae.max,je.probesResolution.value=Ae.resolution}cr.upload(O,Nu(Tt),je,Ot)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(cr.upload(O,Nu(Tt),je,Ot),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&se.setValue(O,"center",V.center),se.setValue(O,"modelViewMatrix",V.modelViewMatrix),se.setValue(O,"normalMatrix",V.normalMatrix),se.setValue(O,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Ae=k.uniformsGroups;for(let Xe=0,li=Ae.length;Xe<li;Xe++){let Ou=Ae[Xe];Rt.update(Ou,sn),Rt.bind(Ou,sn)}}return sn}function cm(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function hm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,U,q){let k=Pt.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Pt.get(E.texture).__webglTexture=U,Pt.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let q=Pt.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){nt=E,W=U,G=q;let k=null,V=!1,pt=!1;if(E){let dt=Pt.get(E);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(E.viewport),St.copy(E.scissor),Bt=E.scissorTest,mt.viewport(it),mt.scissor(St),mt.setScissorTest(Bt),Y=-1;return}else if(dt.__webglFramebuffer===void 0)Ot.setupRenderTarget(E);else if(dt.__hasExternalTextures)Ot.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&Pt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(E)}}let _t=E.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let At=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(At[U])?k=At[U][q]:k=At[U],V=!0):E.samples>0&&Ot.useMultisampledRTT(E)===!1?k=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(At)?k=At[q]:k=At,it.copy(E.viewport),St.copy(E.scissor),Bt=E.scissorTest}else it.copy(Dt).multiplyScalar(yt).floor(),St.copy(he).multiplyScalar(yt).floor(),Bt=xe;if(q!==0&&(k=B),mt.bindFramebuffer(O.FRAMEBUFFER,k)&&mt.drawBuffers(E,k),mt.viewport(it),mt.scissor(St),mt.setScissorTest(Bt),V){let dt=Pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,q)}else if(pt){let dt=U;for(let _t=0;_t<E.textures.length;_t++){let At=Pt.get(E.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,At.__webglTexture,q,dt)}}else if(E!==null&&q!==0){let dt=Pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,q)}Y=-1};function Uu(E){let U=Pt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Se.textureFormatReadable(E.format),U.__typeReadable=Se.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,k,V,pt,bt,dt=0){if(!(E&&E.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(_t=_t[bt],Array.isArray(_t)&&(_t=_t[0])),_t){mt.bindFramebuffer(O.FRAMEBUFFER,_t);try{let At=E.textures[dt],zt=At.format,Qt=At.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Et=Uu(At);if(Et.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-k&&q>=0&&q<=E.height-V&&O.readPixels(U,q,k,V,at.convert(zt),at.convert(Qt),pt)}finally{let At=nt!==null?Pt.get(nt).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,k,V,pt,bt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(_t=_t[bt],Array.isArray(_t)&&(_t=_t[0])),_t)if(U>=0&&U<=E.width-k&&q>=0&&q<=E.height-V){mt.bindFramebuffer(O.FRAMEBUFFER,_t);let At=E.textures[dt],zt=At.format,Qt=At.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Et=Uu(At);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(U,q,k,V,at.convert(zt),at.convert(Qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let De=nt!==null?Pt.get(nt).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,De);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jd(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(te),O.deleteSync(ye),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){let k=Math.pow(2,-q),V=Math.floor(E.image.width*k),pt=Math.floor(E.image.height*k),bt=U!==null?U.x:0,dt=U!==null?U.y:0;Ot.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,bt,dt,V,pt),mt.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,k=null,V=0,pt=0){let bt,dt,_t,At,zt,Qt,Et,te,De,ye=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(q!==null)bt=q.max.x-q.min.x,dt=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,zt=q.min.y,Qt=q.isBox3?q.min.z:0;else{let se=Math.pow(2,-V);bt=Math.floor(ye.width*se),dt=Math.floor(ye.height*se),E.isDataArrayTexture?_t=ye.depth:E.isData3DTexture?_t=Math.floor(ye.depth*se):_t=1,At=0,zt=0,Qt=0}k!==null?(Et=k.x,te=k.y,De=k.z):(Et=0,te=0,De=0);let ve=at.convert(U.format),nn=at.convert(U.type),Tt;U.isData3DTexture?(Ot.setTexture3D(U,0),Tt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),Tt=O.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),Tt=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=mt.getParameter(O.UNPACK_ROW_LENGTH),ae=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),ns=mt.getParameter(O.UNPACK_SKIP_PIXELS),sn=mt.getParameter(O.UNPACK_SKIP_ROWS),$o=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,At),mt.pixelStorei(O.UNPACK_SKIP_ROWS,zt),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Qt);let Ii=E.isDataArrayTexture||E.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let se=Pt.get(E),je=Pt.get(U),Bn=Pt.get(se.__renderTarget),Ae=Pt.get(je.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Xe=0;Xe<_t;Xe++)Ii&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,V,Qt+Xe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,pt,De+Xe)),O.blitFramebuffer(At,zt,At+bt,zt+dt,Et,te,Et+bt,te+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Pt.has(E)){let se=Pt.get(E),je=Pt.get(U);mt.bindFramebuffer(O.READ_FRAMEBUFFER,I),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Bn=0;Bn<_t;Bn++)Ii?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.__webglTexture,V,Qt+Bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,se.__webglTexture,V),is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.__webglTexture,pt,De+Bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,je.__webglTexture,pt),V!==0?O.blitFramebuffer(At,zt,At+bt,zt+dt,Et,te,Et+bt,te+dt,O.COLOR_BUFFER_BIT,O.NEAREST):is?O.copyTexSubImage3D(Tt,pt,Et,te,De+Bn,At,zt,bt,dt):O.copyTexSubImage2D(Tt,pt,Et,te,At,zt,bt,dt);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Tt,pt,Et,te,De,bt,dt,_t,ve,nn,ye.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,pt,Et,te,De,bt,dt,_t,ve,ye.data):O.texSubImage3D(Tt,pt,Et,te,De,bt,dt,_t,ve,nn,ye):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Et,te,bt,dt,ve,nn,ye.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Et,te,ye.width,ye.height,ve,ye.data):O.texSubImage2D(O.TEXTURE_2D,pt,Et,te,bt,dt,ve,nn,ye);mt.pixelStorei(O.UNPACK_ROW_LENGTH,cn),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,ns),mt.pixelStorei(O.UNPACK_SKIP_ROWS,sn),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,$o),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&Ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ot.setTextureCube(E,0):E.isData3DTexture?Ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ot.setTexture2DArray(E,0):Ot.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){W=0,G=0,nt=null,mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var xn=66743e-24,Kl=1495978707e-1,$h=86400,bi=1989e27,Ss=5972e21,Ms=Math.PI/180,oe=(i,t,e,n,s)=>({iron:i,rock:t,water:e,ice:n,gas:s}),Oy={mercury:[.387099,.205636,7.005,252.2503,77.4578,48.3308,4.09233445],venus:[.723336,.006777,3.3947,181.9791,131.6025,76.6798,1.60213034],earth:[1.000003,.016711,0,100.4644,102.9377,0,.98560028],mars:[1.52371,.093394,1.8497,-4.5534,-23.9436,49.5595,.5240384],jupiter:[5.202887,.048386,1.3044,34.3964,14.7285,100.4739,.08308676],saturn:[9.536676,.053862,2.4859,49.9542,92.5989,113.6624,.03349791],uranus:[19.18916,.047257,.7726,313.2381,170.9543,74.0169,.01176904],neptune:[30.06992,.00859,1.77,-55.12,44.9648,131.7842,.006020076],pluto:[39.48212,.248827,17.14,238.929,224.0689,110.3039,.00397]},By=[["mercury","Mercury","rock",3301e20,2439.7,440,oe(70,30,0,0,0),0,1407.6,0,"mercury"],["venus","Venus","rock",4867e21,6051.8,737,oe(32,68,0,0,0),92,-5832,177,"venus"],["earth","Earth","rock",5972e21,6371,288,oe(32,66,2,0,0),1,23.93,23.4,"earth"],["mars","Mars","rock",6417e20,3389.5,210,oe(22,75,0,3,0),.006,24.6,25.2,"mars"],["jupiter","Jupiter","gas",1898e24,69911,165,oe(2,3,0,5,90),1e3,9.93,3.1,"jupiter"],["saturn","Saturn","gas",5683e23,58232,134,oe(3,7,0,10,80),1e3,10.7,26.7,"saturn"],["uranus","Uranus","gas",8681e22,25362,76,oe(3,7,0,65,25),1e3,-17.2,97.8,"uranus"],["neptune","Neptune","gas",1024e23,24622,72,oe(3,7,0,65,25),1e3,16.1,28.3,"neptune"],["pluto","Pluto","rock",1303e19,1188.3,44,oe(5,60,0,35,0),1e-5,-153.3,119.6,"pluto"]],zy=[["earth","moon","Moon",7342e19,1737.4,384400,5.1,135,250,oe(3,97,0,0,0),0,"moon"],["mars","phobos","Phobos",1066e13,11.3,9376,1,0,233,oe(0,90,0,10,0),0,"rockdark"],["mars","deimos","Deimos",1476e12,6.2,23463,1.8,200,233,oe(0,90,0,10,0),0,"rockdark"],["jupiter","io","Io",893e20,1821.6,421700,0,20,130,oe(20,80,0,0,0),0,"io"],["jupiter","europa","Europa",48e21,1560.8,671034,.5,110,102,oe(10,75,5,10,0),0,"europa"],["jupiter","ganymede","Ganymede",1482e20,2634,1070412,.2,230,110,oe(5,50,0,45,0),0,"ganymede"],["jupiter","callisto","Callisto",1076e20,2410,1882709,.3,320,134,oe(0,55,0,45,0),0,"callisto"],["saturn","mimas","Mimas",375e17,198,185540,1.6,10,64,oe(0,15,0,85,0),0,"mimas"],["saturn","enceladus","Enceladus",108e18,252,238040,0,80,75,oe(0,35,5,60,0),0,"enceladus"],["saturn","tethys","Tethys",617e18,531,294670,1.1,150,86,oe(0,5,0,95,0),0,"icemoon"],["saturn","dione","Dione",1095e18,561,377420,0,210,87,oe(0,45,0,55,0),0,"icemoon"],["saturn","rhea","Rhea",231e19,764,527070,.3,260,76,oe(0,25,0,75,0),0,"icemoon"],["saturn","titan","Titan",1345e20,2575,1221870,.3,300,94,oe(0,55,0,45,0),1.45,"titan"],["saturn","iapetus","Iapetus",181e19,735,3560840,8,45,100,oe(0,20,0,80,0),0,"iapetus"],["uranus","miranda","Miranda",66e18,236,129390,4.2,0,60,oe(0,40,0,60,0),0,"icemoon"],["uranus","ariel","Ariel",135e19,579,190900,0,70,60,oe(0,50,0,50,0),0,"icemoon"],["uranus","umbriel","Umbriel",117e19,585,266e3,0,140,60,oe(0,50,0,50,0),0,"callisto"],["uranus","titania","Titania",34e20,788,436300,0,220,60,oe(0,55,0,45,0),0,"icemoon"],["uranus","oberon","Oberon",308e19,761,583500,0,300,60,oe(0,55,0,45,0),0,"ganymede"],["neptune","proteus","Proteus",44e18,210,117647,0,30,51,oe(0,40,0,60,0),0,"rockdark"],["neptune","triton","Triton",214e20,1353,354759,157,190,38,oe(10,55,0,35,0),2e-5,"triton"],["pluto","charon","Charon",1586e18,606,19591,0,0,53,oe(0,55,0,45,0),0,"charon"]];function qi(i){return Object.assign({fixed:!1,atm:0,T:200,rotH:24,tilt:0,civ:null,spin:Math.random()*6,seed:Math.floor(Math.random()*1e6),lava:0,scorch:0,craters:[],comp:oe(30,70,0,0,0)},i)}function ky(i,t){let e=i;for(let n=0;n<12;n++)e-=(e-t*Math.sin(e)-i)/(1-t*Math.cos(e));return e}function Hy(i,t,e){let[n,s,r,o,a,l,c]=i,h=n*Kl,d=r*Ms,u=l*Ms,p=(a-l)*Ms,m=((o+c*t-a)%360+360)%360*Ms,x=ky(m,s),f=h*Math.sqrt(1-s*s),g=Math.sqrt(e/h**3),v=g/(1-s*Math.cos(x)),S=[h*(Math.cos(x)-s),f*Math.sin(x)],M=[-h*Math.sin(x)*v,f*Math.cos(x)*v],A=([T,y])=>{let w=Math.cos(p),P=Math.sin(p),C=Math.cos(u),D=Math.sin(u),L=Math.cos(d),B=Math.sin(d),I=T*w-y*P,z=T*P+y*w,W=I*C-z*L*D,G=I*D+z*L*C,nt=z*B;return[W,nt,-G]};return{pos:A(S),vel:A(M)}}function Zh(i=new Date){let t=(i.getTime()-Date.UTC(2e3,0,1,12))/864e5,e=qi({key:"sun",name:"Sun",cls:"star",m:bi,r:696340,T:5772,rotH:609,atm:0,comp:oe(0,0,0,0,100),look:"sun",pos:[0,0,0],vel:[0,0,0]}),n=[e],s={};for(let[o,a,l,c,h,d,u,p,m,x,f]of By){let g=Hy(Oy[o],t,xn*(bi+c)),v=qi({key:o,name:a,cls:l,m:c,r:h,T:d,comp:u,atm:p,rotH:m,tilt:x,look:f,...g,parentKey:"sun"});s[o]=v,n.push(v)}let r={};for(let[o,a,l,c,h,d,u,p,m,x,f,g]of zy){let v=s[o],S=a==="moon"?0:v.tilt*Ms,M=u*Ms,A=p*Ms,T=Math.sqrt(xn*(v.m+c)/d),y=(D,L,B)=>{let I=L*Math.cos(M)-B*Math.sin(M),z=L*Math.sin(M)+B*Math.cos(M);return[D*Math.cos(S)-I*Math.sin(S),D*Math.sin(S)+I*Math.cos(S),z]},w=y(d*Math.cos(A),0,-d*Math.sin(A)),P=y(-T*Math.sin(A),0,-T*Math.cos(A)),C=qi({key:a,name:l,cls:"rock",kindMoon:!0,m:c,r:h,T:m,comp:x,atm:f,look:g,rotH:2*Math.PI*d/T/3600,parentKey:o,pos:v.pos.map((D,L)=>D+w[L]),vel:v.vel.map((D,L)=>D+P[L])});(r[o]||=[]).push(C),n.push(C)}for(let o in r){let a=s[o],l=r[o],c=a.m+l.reduce((h,d)=>h+d.m,0);for(let h=0;h<3;h++){let d=l.reduce((p,m)=>p+m.m*(m.pos[h]-a.pos[h]),0)/c,u=l.reduce((p,m)=>p+m.m*(m.vel[h]-a.vel[h]),0)/c;a.pos[h]-=d,a.vel[h]-=u;for(let p of l)p.pos[h]-=d,p.vel[h]-=u}}for(let o=0;o<3;o++)e.vel[o]=-n.slice(1).reduce((a,l)=>a+l.m*l.vel[o],0)/e.m;return n}var X={add:(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],sub:(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],mul:(i,t)=>[i[0]*t,i[1]*t,i[2]*t],dot:(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],len:i=>Math.hypot(i[0],i[1],i[2]),norm:i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},cross:(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],dist:(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2])},Jl=1,dr=class{constructor(t){this.bodies=[],this.ships=[],this.time=Date.now()/1e3,this.events=[];for(let e of t)this.add(e);this.updateParents()}add(t){return t.id=t.id||Jl++,Jl=Math.max(Jl,t.id+1),this.bodies.push(t),t}byId(t){return this.bodies.find(e=>e.id===t)}remove(t){let e=this.bodies.indexOf(t);e>=0&&this.bodies.splice(e,1),this.events.push({type:"removed",body:t}),this.updateParents()}updateParents(){let t=[...this.bodies].sort((e,n)=>n.m-e.m);for(let e=0;e<t.length;e++){let n=t[e],s=null,r=1/0;for(let o=0;o<e;o++){let a=t[o],l=a.parent?X.dist(a.pos,a.parent.pos)*Math.cbrt(a.m/(3*a.parent.m)):1/0;X.dist(n.pos,a.pos)<l&&l<=r&&(s=a,r=l)}n.parent=s||(e?t[0]:null)}}children(t){return this.bodies.filter(e=>e.parent===t)}dtLimit(){let t=3*$h,e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n];if(s.parent){let r=X.dist(s.pos,s.parent.pos);t=Math.min(t,2*Math.PI*Math.sqrt(r*r*r/(xn*(s.parent.m+s.m)))/60)}for(let r=n+1;r<e.length;r++){let o=e[r],a=X.dist(s.pos,o.pos);a<(s.r+o.r)*12&&(t=Math.min(t,Math.max(2,Math.sqrt(a*a*a/(xn*(s.m+o.m)))/25)))}}return Math.max(t,2)}accel(){let t=this.bodies,e=t.length;for(let n of t)n.acc=[0,0,0];for(let n=0;n<e;n++){let s=t[n];for(let r=n+1;r<e;r++){let o=t[r],a=o.pos[0]-s.pos[0],l=o.pos[1]-s.pos[1],c=o.pos[2]-s.pos[2],h=a*a+l*l+c*c,d=xn/(h*Math.sqrt(h)||1),u=d*o.m,p=d*s.m;s.acc[0]+=a*u,s.acc[1]+=l*u,s.acc[2]+=c*u,o.acc[0]-=a*p,o.acc[1]-=l*p,o.acc[2]-=c*p}}}step(t){if(t<=0||!this.bodies.length)return 0;let e=this.dtLimit(),n=Math.ceil(t/e),s=1800;n>s&&(n=s,t=e*s);let r=t/n;this.accel();for(let o=0;o<n;o++){for(let a of this.bodies)if(!(a.fixed||a.held))for(let l=0;l<3;l++)a.vel[l]+=.5*r*a.acc[l],a.pos[l]+=r*a.vel[l];this.accel();for(let a of this.bodies)if(!(a.fixed||a.held))for(let l=0;l<3;l++)a.vel[l]+=.5*r*a.acc[l];this.collide(r)&&this.accel(),this.stepShips(r),this.time+=r}return t}collide(t){let e=this.bodies;for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],o=e[s],a=X.sub(o.pos,r.pos),l=X.sub(o.vel,r.vel),c=(r.r+o.r)*.95,h=X.dot(l,l),d=h?Math.max(-t,Math.min(0,-X.dot(a,l)/h)):0,u=X.add(a,X.mul(l,d));if(X.dot(u,u)<c*c)return this.merge(r,o),!0}return!1}merge(t,e){let[n,s]=t.m>=e.m?[t,e]:[e,t],r=X.sub(s.vel,n.vel),o=X.len(r),a=X.norm(X.sub(s.pos,n.pos)),l=n.m+s.m,c=s.m/n.m,h=Math.min(4e3,.5*c*(o*1e3)**2/1e3/4),d=X.add(n.pos,X.mul(a,n.r));n.fixed||(n.vel=n.vel.map((m,x)=>(m*n.m+s.vel[x]*s.m)/l));let u=n.r;n.r=Math.cbrt(n.r**3+s.r**3*(n.cls==="star"?.1:1)),n.m=l,n.cls!=="star"&&(n.T+=h,n.lava=Math.min(1,n.lava+Math.min(1,c*o*3)),n.craters.push({lat:Math.asin(a[1]),lon:Math.atan2(-a[2],a[0])-(n.spin||0),r:Math.min(1.2,2*s.r/u+.08)}),n.craters.length>12&&n.craters.shift(),n.dirty=!0),this.events.push({type:"impact",body:n,lost:s,point:d,dir:a,speed:o,ratio:c});let p=this.bodies.indexOf(s);if(this.bodies.splice(p,1),this.events.push({type:"removed",body:s,into:n}),c>.005&&o>2&&this.bodies.length<80&&s.kind!=="debris"){let m=Math.sqrt(2*xn*n.m/n.r);for(let x=0;x<5;x++){let f=X.norm([Math.random()-.5,(Math.random()-.5)*.4,Math.random()-.5]),g=X.norm(X.add(a,X.mul(f,1.1))),v=Math.max(20,s.r*(.08+Math.random()*.1));this.add(qi({name:"Debris",kind:"debris",cls:"rock",m:s.m*.004,r:v,T:1200,look:"rockdark",comp:{iron:30,rock:70,water:0,ice:0,gas:0},pos:X.add(n.pos,X.mul(g,n.r*1.15+v)),vel:X.add(n.vel,X.mul(g,m*(.72+Math.random()*.5)))}))}}this.updateParents()}addShip(t){return t.id=Jl++,t.trail=[],this.ships.push(t),t}stepShips(t){for(let e=this.ships.length-1;e>=0;e--){let n=this.ships[e],s=this.byId(n.target);if(!s){let u=this.byId(n.home)||this.bodies[0];if(!u){this.ships.splice(e,1);continue}n.target=u.id,n.mode="transfer",n.tgo=kf(X.dist(n.pos,u.pos)),n.phase="abort";continue}if(n.mode==="orbit"){n.angle+=n.omega*t;let u=[Math.cos(n.angle)*n.orbitR,Math.sin(n.angle)*n.orbitR*n.tiltK,-Math.sin(n.angle)*n.orbitR];n.pos=X.add(s.pos,u),n.vel=X.add(s.vel,X.mul([-Math.sin(n.angle),Math.cos(n.angle)*n.tiltK,-Math.cos(n.angle)],n.orbitR*n.omega)),n.wait>0&&(n.wait-=t,n.wait<=0&&this.events.push({type:"ship",ship:n,what:"done"}));continue}let r=X.norm(X.sub(n.pos,s.pos)),o=X.add(s.pos,X.mul(r,s.r*2.5)),a=X.sub(n.pos,o),l=X.sub(n.vel,s.vel),c=Math.max(n.tgo,t*4),h=[0,0,0];for(let u of this.bodies){let p=X.sub(u.pos,n.pos),m=Math.max(X.len(p),u.r),x=xn*u.m/(m*m*m);h[0]+=p[0]*x,h[1]+=p[1]*x,h[2]+=p[2]*x}let d=[0,0,0];for(let u=0;u<3;u++)d[u]=-6*a[u]/(c*c)-4*l[u]/c+(s.acc?s.acc[u]:0);n.thrust=X.len(X.sub(d,h));for(let u of this.bodies){if(u===s)continue;let p=X.sub(n.pos,u.pos),m=X.len(p);if(m<u.r*3&&n.tgo<n.total*.93)for(let x=0;x<3;x++)d[x]+=p[x]/m*(u.r*3-m)/4e7}for(let u=0;u<3;u++)n.vel[u]+=d[u]*t,n.pos[u]+=n.vel[u]*t;n.tgo-=t,(n.tgo<=t*2||X.dist(n.pos,s.pos)<s.r*3&&n.tgo<n.total*.1)&&(this.park(n,s),this.events.push({type:"ship",ship:n,what:"arrived"}))}}park(t,e){t.mode="orbit",t.target=e.id,t.orbitR=e.r*(2+t.id%5*.25);let n=X.sub(t.pos,e.pos);t.angle=Math.atan2(-n[2],n[0]),t.tiltK=.15+t.id%7*.05,t.omega=Math.min(Math.sqrt(xn*e.m/t.orbitR**3),2e-4)}send(t,e,n){let s=this.byId(e);s&&(t.target=e,t.mode="transfer",t.phase=n,t.wait=0,t.total=t.tgo=kf(X.dist(t.pos,s.pos)))}predict(t,e=60){let n=this.byId(t.target);if(!n||t.mode==="orbit")return[];let s=t.pos.slice(),r=t.vel.slice(),o=t.tgo,a=[s.slice()],l=o/e,c=[];for(let h=0;h<e;h++){let d=X.add(n.pos,X.mul(n.vel,h*l)),u=X.sub(s,X.add(d,X.mul(X.norm(X.sub(s,d)),n.r*2.5))),p=X.sub(r,n.vel);for(let m=0;m<3;m++){let x=-6*u[m]/(o*o)-4*p[m]/o;r[m]+=x*l,s[m]+=r[m]*l}o=Math.max(o-l,l*1.5),a.push(s.slice())}return a}},kf=i=>Math.max(1.5,Math.min(500,3*Math.sqrt(i/384400)))*$h;function To(i,t,e=0){let n=X.sub(t,i.pos),s=X.len(n),r=X.norm(X.cross([0,1,0],n));return!r[0]&&!r[1]&&!r[2]&&(r=[1,0,0]),X.add(i.vel,X.mul(r,Math.sqrt(xn*(i.m+e)/s)))}var Kh=i=>i.m/(4/3*Math.PI*(i.r*1e3)**3),Ao=i=>xn*i.m/(i.r*i.r)*1e3;function Jh(i){if(i.m>.075*bi){i.cls!=="star"&&(i.cls="star",i.look="sun",i.T=Math.max(i.T,3200),i.civ=null,i.dirty=!0);return}let e=i.comp.gas/(i.comp.iron+i.comp.rock+i.comp.water+i.comp.ice+i.comp.gas||1)>.2?"gas":"rock";e!==i.cls&&(i.cls=e,i.look="auto",e==="gas"&&(i.civ=null),i.dirty=!0)}function $i(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Yi(i,t,e,n){let s=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177)^Math.imul(n,1103515245);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function wi(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=Math.floor(e),a=i-s,l=t-r,c=e-o;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let h=(d,u,p)=>d+(u-d)*p;return h(h(h(Yi(s,r,o,n),Yi(s+1,r,o,n),a),h(Yi(s,r+1,o,n),Yi(s+1,r+1,o,n),a),l),h(h(Yi(s,r,o+1,n),Yi(s+1,r,o+1,n),a),h(Yi(s,r+1,o+1,n),Yi(s+1,r+1,o+1,n),a),l),c)}function pe(i,t,e,n,s=5){let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=o*wi(i,t,e,n+l),a+=o,o*=.5,i*=2.03,t*=2.03,e*=2.03;return r/a}var Gy=[[[-168,66],[-162,70],[-140,70],[-125,70],[-95,68],[-82,73],[-78,62],[-92,58],[-82,52],[-78,62],[-64,60],[-56,52],[-66,45],[-70,42],[-76,37],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,20],[-90,21],[-87,21],[-88,16],[-83,14],[-77,8],[-80,7],[-86,11],[-95,16],[-105,20],[-110,23],[-115,30],[-124,40],[-124,48],[-133,56],[-145,61],[-158,58],[-166,54],[-158,59],[-166,62]],[[-77,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-39,-15],[-41,-22],[-48,-26],[-54,-34],[-58,-39],[-65,-42],[-66,-50],[-69,-55],[-75,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-78,1]],[[-17,21],[-16,28],[-6,36],[10,37],[20,32],[32,31],[35,28],[43,12],[51,12],[40,-3],[40,-15],[35,-22],[27,-34],[18,-35],[12,-18],[9,0],[9,4],[-8,4],[-16,12]],[[-10,37],[-9,43],[-1,44],[-5,48],[2,51],[8,54],[8,57],[12,56],[20,55],[28,60],[22,60],[18,60],[12,56],[5,59],[10,64],[18,70],[30,71],[45,67],[60,69],[73,73],[105,78],[140,73],[170,70],[180,66],[170,60],[162,58],[156,51],[155,59],[142,59],[135,54],[140,48],[130,42],[127,35],[122,40],[118,38],[122,31],[115,22],[108,21],[109,12],[105,9],[100,13],[104,1],[98,8],[95,16],[88,22],[80,15],[77,8],[72,20],[66,25],[57,25],[48,30],[56,26],[60,22],[52,16],[43,12],[35,28],[36,36],[27,37],[26,40],[23,36],[19,40],[13,45],[18,40],[16,38],[10,44],[3,43],[-2,37]],[[114,-22],[122,-17],[130,-12],[137,-12],[136,-16],[142,-11],[146,-19],[153,-25],[150,-37],[141,-38],[136,-35],[131,-31],[115,-34]],[[-45,60],[-20,70],[-18,77],[-30,83],[-60,82],[-73,78],[-55,70]],[[-6,50],[1,51],[1,53],[-2,56],[-5,58],[-6,55],[-3,54],[-5,52]],[[-10,52],[-6,52],[-6,55],[-10,54]],[[130,31],[135,34],[141,36],[142,40],[145,44],[141,45],[140,41],[136,37],[131,34]],[[95,5],[106,-6],[115,-8],[108,-7],[100,0]],[[109,1],[117,7],[119,1],[115,-4],[110,-3]],[[131,-1],[150,-8],[144,-8],[138,-5]],[[44,-25],[43,-17],[49,-12],[50,-16],[47,-25]],[[166,-46],[174,-41],[178,-38],[173,-34],[174,-39],[171,-44]],[[-85,22],[-74,20],[-78,22]],[[-24,65],[-14,66],[-14,64],[-22,63]]],Vy=[[15,23,28,9],[47,23,11,9],[58,42,14,6],[100,42,16,6],[133,-24,14,8],[22,-23,7,8],[-112,32,9,7],[-70,-22,4,10],[70,28,7,5]],Ro=null;function Wy(){if(Ro)return Ro;let i=1440,t=720,e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,t),n.fillStyle="#fff";for(let r of Gy)n.beginPath(),r.forEach(([o,a],l)=>n[l?"lineTo":"moveTo"]((o+180)*4,(90-a)*4)),n.fill();n.fillRect(0,640,i,80);let s=n.getImageData(0,0,i,t).data;Ro=new Uint8Array(i*t);for(let r=0;r<i*t;r++)Ro[r]=s[r*4];return Ro}function Xy(i,t){let e=Wy(),n=((i+180)*4%1440+1440)%1440,s=Math.max(0,Math.min(718,(90-t)*4)),r=n|0,o=s|0,a=n-r,l=s-o,c=(r+1)%1440;return((e[o*1440+r]*(1-a)+e[o*1440+c]*a)*(1-l)+(e[(o+1)*1440+r]*(1-a)+e[(o+1)*1440+c]*a)*l)/255}var Jt=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ie=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function jl(i,t){if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0])return Jt(i[e-1][1],i[e][1],(t-i[e-1][0])/(i[e][0]-i[e-1][0]));return i[i.length-1][1]}var Hf={mercury:[[138,128,118],[90,83,78],[180,170,158],1],moon:[[150,148,144],[78,78,80],[198,196,190],.9],rockdark:[[105,92,82],[66,56,50],[140,126,112],1.2],callisto:[[95,86,74],[55,48,42],[190,180,165],1.4],ganymede:[[140,128,112],[88,78,68],[200,195,185],.8],icemoon:[[190,192,196],[140,143,150],[232,236,240],.9],mimas:[[186,186,188],[136,136,140],[224,224,226],1.3],charon:[[128,122,118],[86,74,70],[176,172,170],.9],enceladus:[[232,238,244],[176,200,220],[252,254,255],.3],iapetus:[[200,196,186],[52,40,30],[228,224,214],1],europa:[[206,192,166],[150,108,80],[236,232,224],.1],io:[[214,190,92],[150,92,40],[240,232,170],.2],triton:[[196,176,172],[138,126,132],[232,226,226],.3],pluto:[[178,150,122],[92,60,45],[236,226,208],.5],titan:[[176,130,62],[104,74,38],[206,166,92],.1],venus:[[188,128,66],[128,76,38],[226,176,108],.2],mars:[[178,92,52],[112,56,36],[214,142,94],.5]};function Co(i){return i.look==="earth"?1:Math.min(1,(i.comp.water||0)/4)}function Io(i){let t=i.seed,e=i.look,n=$i(t+7),s=[],r=Hf[e];if(r){let h=Math.floor(r[3]*260);for(let d=0;d<h;d++){let u=n()*2-1,p=n()*Math.PI*2,m=Math.sqrt(1-u*u);s.push([m*Math.cos(p),u,m*Math.sin(p),.015+Math.pow(n(),4)*.28])}}let o=i.craters.map(h=>[Math.cos(h.lat)*Math.cos(h.lon),Math.sin(h.lat),-Math.cos(h.lat)*Math.sin(h.lon),h.r]),a=Co(i),l=i.T<263,c=i.T>373;return(h,d,u,p,m)=>{let x,f=0,g=0,v=0,S=0;if(i.cls==="gas"){let T=(pe(h*3,d*9,u*3,t,4)-.5)*.22,y=d+T,w;if(e==="jupiter")x=jl([[0,[198,160,128]],[.18,[238,226,204]],[.32,[180,128,92]],[.45,[240,230,212]],[.6,[190,148,112]],[.72,[232,214,188]],[1,[168,140,120]]],(Math.sin(y*17)*.5+.5)*.75+wi(y*26,0,0,t)*.25);else if(e==="saturn")x=jl([[0,[206,180,134]],[.5,[234,214,166]],[1,[244,230,194]]],wi(y*16,.5,.5,t)*.7+(Math.sin(y*26)*.5+.5)*.3);else if(e==="uranus")x=Jt([160,212,220],[186,230,232],wi(y*7,0,0,t));else if(e==="neptune")x=Jt([54,92,190],[96,140,222],wi(y*9,0,0,t)*.8+ie(.62,.75,pe(h*4,d*14,u*4,t+9,4))*.6);else{let P=t%360/57.3,C=[150+70*Math.sin(P),140+60*Math.sin(P+2.1),140+70*Math.sin(P+4.2)];x=Jt(Jt(C,[40,30,40],.4),Jt(C,[255,250,235],.5),wi(y*14,0,0,t)*.7+(Math.sin(y*20)*.5+.5)*.3)}if(e==="jupiter"){let P=p-60;P=(P+540)%360-180;let C=Math.hypot(P/17,(m+22)/9);C<1.4&&(x=Jt(Jt([182,82,52],[214,140,104],ie(0,1,C+T*2)),x,ie(.85,1.35,C)))}x=Jt(x,[110,100,100],ie(.8,1,Math.abs(d))*.5)}else if(e==="earth"||e==="auto"){let T,y,w=pe(h*9+3,d*9,u*9,t,5);if(e==="earth"){let D=p+(pe(h*14,d*14,u*14,5,4)-.5)*9,L=m+(pe(h*14+8,d*14,u*14,6,4)-.5)*9,B=Xy(D,L);T=B>.5,y=T?Math.max(0,w-.42)*2.2:-(1-B)*.6-.05}else{let D=pe(h*1.7,d*1.7,u*1.7,t,6)+(w-.5)*.25,L=.34+.28*a;T=D>L||a<.02,y=T?Math.max(0,D-L)*2.4+Math.max(0,w-.5):(D-L)*2}let P=Math.abs(m);S=y;let C=i.T-288+30-P*P/130;if(T){let D=pe(h*4,d*4,u*4,t+3,4),L=ie(.56,.68,D);if(e==="earth"){L=ie(.66,.8,D)*.5;for(let[B,I,z,W]of Vy){let G=Math.hypot((p-B)/z,(m-I)/W)+(w-.5)*1.2;L=Math.max(L,1-ie(.7,1.25,G))}}a<.02?x=jl([[0,[96,82,72]],[.4,[140,116,94]],[1,[196,176,150]]],D*1.6-.3):(x=Jt(Jt([44,96,42],[96,130,56],ie(.35,.65,w)),[204,174,116],L),x=Jt(x,[52,84,62],ie(45,58,P)*(1-L)),x=Jt(x,[138,134,112],ie(62,70,P)),x=Jt(x,[206,180,124],ie(28,45,i.T-288+L*10))),x=Jt(x,[118,100,84],ie(.3,.6,y)),x=Jt(x,[240,244,250],Math.max(ie(.62,.9,y),ie(3,-10,C+(w-.5)*16)*Math.min(1,a*2))),f=y}else{x=Jt([44,108,160],[10,34,82],ie(0,.45,-y)),g=1,v=1,f=0,c&&(x=Jt([168,140,110],[110,86,68],ie(0,.4,-y)),g=v=0);let D=l?1:ie(-6,-14,C+(w-.5)*20);D>0&&!c&&(x=Jt(x,[226,236,246],D),g=1-D,v=D<.5?1:0)}}else{let[T,y,w]=r||Hf.rockdark,P=pe(h*2.2,d*2.2,u*2.2,t,5),C=pe(h*11,d*11,u*11,t+2,4);if(x=jl([[.32,y],[.5,T],[.68,w]],P*.7+C*.3),f=(C-.5)*.5+(P-.5),e==="mars"&&(x=Jt(x,[238,240,246],ie(.91,.945,Math.abs(d)+(C-.5)*.08)*(i.T<260?1:0))),e==="mars"&&(x=Jt(x,y,ie(.02,0,Math.abs(d+.08-(C-.5)*.1))*ie(.3,0,Math.abs((p+290)%360-180)/60-.5)*.8)),e==="europa"||e==="enceladus"){let D=1-Math.abs(pe(h*5,d*5,u*5,t+8,3)-.5)*14,L=1-Math.abs(pe(h*8,d*8,u*8,t+11,3)-.5)*16;x=Jt(x,y,Math.max(0,D,L)*(e==="europa"?.85:.4))}if(e==="io"){let D=wi(h*9,d*9,u*9,t+4);x=Jt(x,[70,30,16],ie(.76,.82,D)),x=Jt(x,[236,116,30],ie(.83,.88,D)),x=Jt(x,[236,236,224],ie(.68,.78,pe(h*4,d*4,u*4,t+5,3)))}if(e==="iapetus"&&(x=Jt(x,y,ie(-.2,.25,h+(P-.5)*1.2))),e==="triton"&&(x=Jt(x,[218,184,180],ie(.1,.5,-d))),e==="pluto"){let D=(p-10)/34,L=(m-8)/30,B=Math.pow(D*D+L*L-.75,3)-D*D*L*L*L;x=Jt(x,[242,234,218],ie(.02,-.04,B+(C-.5)*.12)),x=Jt(x,[96,58,40],ie(.45,.2,Math.abs(m+4)/30+(P-.5)*2)*ie(20,70,Math.abs(p-10)))}e==="charon"&&(x=Jt(x,[118,70,56],ie(.62,.9,d+(C-.5)*.3)));for(let[D,L,B,I]of s){let z=h-D,W=d-L,G=u-B,nt=z*z+W*W+G*G;if(nt>I*I*1.8)continue;let Y=Math.sqrt(nt)/I+(C-.5)*.35;Y<1?(x=Jt(x,y,(1-Y)*.45),f-=(1-Y*Y)*I*2.5):x=Jt(x,w,Math.max(0,1-(Y-1)*3)*.5)}}for(let[T,y,w,P]of o){let C=Math.hypot(h-T,d-y,u-w)/P+(wi(h*20,d*20,u*20,3)-.5)*.4;C<1.5&&(x=Jt(x,[46,30,24],ie(1.5,.8,C)),x=Jt(x,[255,120,20],ie(.6,.1,C)*Math.min(1,i.lava*2)),C<1&&(v=g=0))}let M=Math.max(i.cls==="gas"?0:ie(900,1700,i.T),i.lava),A=0;if(M>0&&i.cls!=="gas"){let T=1-Math.abs(pe(h*6,d*6,u*6,t+21,4)-.5)*(16-M*13);A=Math.max(0,Math.min(1,T))*Math.min(1,M*1.6),x=Jt(x,[48,30,28],M*.8),x=Jt(x,[255,110+80*A,20],A),M>.25&&(v=g=0)}return i.scorch>0&&(x=Jt(x,[54,44,38],i.scorch*ie(.35,.6,pe(h*5,d*5,u*5,t+30,4)))),{col:x,hgt:f,spec:g,wet:v,glow:A,elev:(e==="earth"||e==="auto")&&i.cls!=="gas"?S:f}}}function Gf(i){let t=i.look==="earth"?1536:i.r>2e4?768:i.r>1500?1024:i.r>500?512:256,e=i.look==="sun"?4:t,n=e/2,s=document.createElement("canvas");s.width=e,s.height=n;let r=document.createElement("canvas");if(r.width=e,r.height=n,i.cls==="star")return{color:s,aux:r};let o=s.getContext("2d"),a=r.getContext("2d"),l=o.createImageData(e,n),c=a.createImageData(e,n),h=Io(i),d=new Float32Array(e*n);for(let u=0;u<n;u++){let p=90-(u+.5)/n*180,m=Math.cos(p*Math.PI/180),x=Math.sin(p*Math.PI/180);for(let f=0;f<e;f++){let g=(f+.5)/e*360-180,v=g*Math.PI/180,S=h(m*Math.cos(v),x,-m*Math.sin(v),g,p),M=(u*e+f)*4;l.data[M]=S.col[0],l.data[M+1]=S.col[1],l.data[M+2]=S.col[2],l.data[M+3]=255,d[u*e+f]=S.hgt,c.data[M+1]=S.spec*255,c.data[M+2]=S.glow*255,c.data[M+3]=255}}for(let u=1;u<n-1;u++)for(let p=0;p<e;p++){let m=d[u*e+(p+e-1)%e]-d[u*e+(p+1)%e]+(d[(u-1)*e+p]-d[(u+1)*e+p]),x=1+Math.max(-.35,Math.min(.35,m*(i.look==="earth"?.5:.9))),f=(u*e+p)*4;l.data[f]*=x,l.data[f+1]*=x,l.data[f+2]*=x}return o.putImageData(l,0,0),a.putImageData(c,0,0),{color:s,aux:r}}function jh(i){return i.cls!=="rock"?0:i.look==="venus"?i.atm>10?1:.4:i.look==="titan"?.75:i.atm<.05||i.T>700||i.T<180?0:Math.min(.55,.2+Co(i)*.28+(i.atm-1)*.03)}function Vf(i){let n=document.createElement("canvas");n.width=1024,n.height=512;let s=n.getContext("2d"),r=s.createImageData(1024,512),o=jh(i),a=i.look==="venus"?[226,196,134]:i.look==="titan"?[204,150,76]:[255,255,255];for(let l=0;l<512;l++){let c=(.5-(l+.5)/512)*Math.PI,h=Math.cos(c),d=Math.sin(c);for(let u=0;u<1024;u++){let p=(u+.5)/1024*Math.PI*2-Math.PI,m=h*Math.cos(p),x=-h*Math.sin(p),f=pe(m*3,d*3,x*3,i.seed+40,3)-.5,g=pe(m*3.2+f*2.4,d*7+f,x*3.2-f*2,i.seed+50,6),v=o>=.95?.93:ie(.72-o*.42,.86-o*.34,g),S=(l*1024+u)*4,M=o>=.95?.75+g*.45:1;r.data[S]=a[0]*M,r.data[S+1]=a[1]*M,r.data[S+2]=a[2]*M,r.data[S+3]=v*(i.look==="titan"?215:235)}}return s.putImageData(r,0,0),n}function fr(i){return i.cls==="gas"?{jupiter:[.85,.72,.55],saturn:[.9,.8,.55],uranus:[.55,.85,.9],neptune:[.3,.5,1]}[i.look]||[.6,.7,.9]:i.atm<.001?null:i.look==="mars"?[.85,.55,.4]:i.look==="venus"?[.95,.78,.45]:i.look==="titan"?[.9,.6,.25]:i.look==="pluto"||i.look==="triton"?[.45,.55,.8]:[.3,.55,1]}function Qh(i,t){let e=i.getContext("2d"),n=i.width,s=i.height;e.fillStyle="#000",e.fillRect(0,0,n,s);for(let r of t.civ?.sites||[]){let o=(r.lon+180)/360*n,a=(90-r.lat)/180*s,l=Math.max(1.6,1.2+Math.log10(Math.max(10,r.pop))*1.1)*(r.kind==="colony"?.8:1);for(let c of[-n,0,n]){let h=e.createRadialGradient(o+c,a,0,o+c,a,l*2.2);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.35,"rgba(255,255,255,.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(o+c-l*2.2,a-l*2.2,l*4.4,l*4.4)}}}var fe=1e3,eu=`#include <common>
#include <logdepthbuf_pars_vertex>`,Lo=`#include <common>
#include <logdepthbuf_pars_fragment>`,tu=`${eu}
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
 #include <logdepthbuf_vertex>
}`,qy=`${Lo}
uniform sampler2D map, aux, cityMap; uniform vec3 sunDir, atmo, lightCol; uniform float atmoK, city, time;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
 #include <logdepthbuf_fragment>
 vec3 c=texture2D(map,vUv).rgb; vec4 a=texture2D(aux,vUv);
 vec3 N=normalize(vN), V=normalize(cameraPosition-vP);
 float d=dot(N,sunDir); float day=smoothstep(-.12,.3,d);
 vec3 col=c*(max(d,0.)*1.12+.025)*lightCol;
 float spec=pow(max(dot(reflect(-sunDir,N),V),0.),60.)*a.g*.7*day; col+=spec*vec3(1.,.92,.75);
 float rim=pow(1.-max(dot(N,V),0.),2.5);
 col=mix(col, atmo*(day*1.1+.02), clamp(rim*atmoK,0.,.85));
 col+=vec3(1.,.45,.12)*a.b*(1.2-day*.6);
 if(city>0.){ float l=texture2D(cityMap,vUv).r; col+=vec3(1.,.8,.45)*l*(1.-smoothstep(-.1,.1,d))*1.7*city; }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,Yy=`${Lo}
uniform sampler2D map; uniform vec3 sunDir, lightCol;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){
 #include <logdepthbuf_fragment>
 vec4 c=texture2D(map,vUv); float d=dot(normalize(vN),sunDir);
 gl_FragColor=vec4(c.rgb*(max(d,0.)*1.05+.02)*lightCol, c.a);
 #include <colorspace_fragment>
}`,$y=`${Lo}
uniform vec3 sunDir, atmo, center; uniform float radius, outer, strength;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){
 #include <logdepthbuf_fragment>
 vec3 ro=cameraPosition-center, rd=normalize(vP-cameraPosition);
 float b=dot(ro,rd); vec3 cp=ro-rd*b; float h=length(cp);
 float x=clamp((h-radius)/(outer-radius),0.,1.);
 float dens=pow(1.-x,3.)*smoothstep(radius*.985,radius,h);
 float d=dot(normalize(cp),sunDir);
 float day=smoothstep(-.3,.35,d);
 vec3 col=mix(atmo, mix(atmo,vec3(1.),.7), pow(1.-x,8.));
 col=mix(vec3(1.,.42,.16), col, smoothstep(-.1,.4,d));
 gl_FragColor=vec4(col, dens*day*strength);
}`,Zy=`${Lo}
uniform float time; uniform vec3 base;
varying vec3 vO; varying vec3 vN; varying vec3 vP;
float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float n(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){
 #include <logdepthbuf_fragment>
 vec3 p=normalize(vO); float t=time*.15;
 float v=n(p*14.+t)*.5+n(p*40.-t)*.3+n(p*5.+t*.4)*.4;
 float mu=max(dot(normalize(vN),normalize(cameraPosition-vP)),0.);
 vec3 col=mix(base*vec3(1.,.55,.25), base*1.25+vec3(.25), smoothstep(.3,.95,v));
 col*=.55+.45*sqrt(mu);
 col*=1.-smoothstep(.72,.8,n(p*4.+t*.1))*.3;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`;function Po(i){return i<3700?new Mt(1,.45,.25):i<5200?new Mt(1,.72,.42):i<6500?new Mt(1,.88,.6):i<1e4?new Mt(.92,.94,1):new Mt(.62,.74,1)}function nu(i="rgba(255,255,255,1)",t="rgba(255,220,160,.35)"){let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),s=n.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,i),s.addColorStop(.18,t),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,256,256);let r=new xi(e);return r.colorSpace=ze,r}function Wf(i){let t=new kt,e=$i(11),n=(d,u,p,m)=>{let x=new Float32Array(d*3),f=new Float32Array(d*3);for(let v=0;v<d;v++){let S=e()*2-1;m&&(S=(e()-.5)*(e()+.1)*.5);let M=e()*Math.PI*2,A=Math.sqrt(1-S*S),T=new F(A*Math.cos(M),S,A*Math.sin(M));m&&T.applyAxisAngle(new F(1,0,.3).normalize(),1.05),x.set(T.multiplyScalar(i).toArray(),v*3);let y=e(),w=p*(.35+Math.pow(e(),3)*.65),P=y<.12?[1,.72,.5]:y<.28?[.68,.78,1]:[1,1,1];f.set([P[0]*w,P[1]*w,P[2]*w],v*3)}let g=new de;g.setAttribute("position",new re(x,3)),g.setAttribute("color",new re(f,3)),t.add(new us(g,new sr({size:u,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,depthTest:!1,blending:En})))};n(5e3,1,.55,!1),n(9e3,1,.32,!0),n(900,2,.9,!1),n(70,3.2,1,!1);let s=1024,r=512,o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),l=a.createImageData(s,r);for(let d=0;d<r;d++){let u=(.5-d/r)*Math.PI;for(let p=0;p<s;p++){let m=p/s*Math.PI*2,x=Math.cos(u)*Math.cos(m),f=Math.sin(u),g=Math.cos(u)*Math.sin(m),v=Math.exp(-f*f*28)*Math.max(0,pe(x*4,f*9,g*4,77,5)-.38)*2.2*(1-Math.max(0,pe(x*8,f*22,g*8,78,4)-.5)*3),S=(d*s+p)*4;l.data[S]=120*v,l.data[S+1]=115*v,l.data[S+2]=140*v,l.data[S+3]=255}}a.putImageData(l,0,0);let c=new xi(o);c.colorSpace=ze;let h=new qt(new Qe(i*1.01,48,24),new Sn({map:c,side:Ue,depthWrite:!1,depthTest:!1,blending:En,color:9211020}));return h.rotateOnAxis(new F(1,0,.3).normalize(),1.05),t.add(h),t.traverse(d=>{d.renderOrder=-10,d.frustumCulled=!1}),t}function Ql(i,t=!0){let e=new xi(i);return t&&(e.colorSpace=ze),e.anisotropy=8,e.wrapS=Ui,e}function Ky(i){let t=i.look==="uranus",e=i.r*(t?1.6:1.22)/fe,n=i.r*(t?2.05:2.35)/fe,s=new ds(e,n,128,1),r=new Pe({side:Dn,transparent:!0,depthWrite:!1,uniforms:{inner:{value:e},outer:{value:n},sunLocal:{value:new F(1,0,0)},planetR:{value:i.r/fe},op:{value:t?.3:.95}},vertexShader:`${eu}
varying vec3 vL; void main(){ vL=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:`${Lo}
    uniform float inner,outer,planetR,op; uniform vec3 sunLocal; varying vec3 vL;
    float h(float x){ return fract(sin(x*91.7)*4375.85); }
    float n(float x){ float i=floor(x), f=fract(x); return mix(h(i),h(i+1.),f*f*(3.-2.*f)); }
    void main(){
    #include <logdepthbuf_fragment>
     float t=(length(vL.xy)-inner)/(outer-inner);
     float a=.35+.65*n(t*55.); a*=.6+.4*n(t*200.);
     a*=smoothstep(0.,.08,t)*smoothstep(1.,.95,t);
     if(t>.64&&t<.69) a*=.08; if(t>.9&&t<.915) a*=.1; if(t<.25) a*=.45;
     vec3 col=mix(vec3(.55,.48,.4), vec3(.95,.86,.68), n(t*23.));
     float b=dot(vL,sunLocal); float d=length(vL-sunLocal*b);
     float shadow = (b<0. && d<planetR) ? .15 : 1.;
     gl_FragColor=vec4(col*shadow*(.45+.55*abs(sunLocal.z)+.2), a*op);
    }`}),o=new qt(s,r);return o.rotation.x=-Math.PI/2,o}var tc=class{constructor(t,e){this.body=t,this.scene=e,this.group=new kt,this.tilt=new kt,this.group.add(this.tilt),e.add(this.group),this.build()}build(){let t=this.body;this.dispose(!0);let e=t.r/fe;this.builtR=t.r,this.builtCls=t.cls,this.builtLook=t.look,this.builtTilt=t.tilt,this.tilt.rotation.set(0,0,(t.tilt||0)*Math.PI/180);let n=t.r>1e3?96:48,s=new Qe(e,n,n/2);if(t.cls==="star"){this.mat=new Pe({uniforms:{time:{value:0},base:{value:Po(t.T)}},vertexShader:`${eu}
varying vec3 vO,vN,vP; void main(){ vO=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`,fragmentShader:Zy}),this.mesh=new qt(s,this.mat),this.tilt.add(this.mesh),this.glow=new cs(new Oi({map:nu(),color:Po(t.T),blending:En,depthWrite:!1,transparent:!0})),this.glow.scale.setScalar(e*9),this.group.add(this.glow);return}let r=Gf(t);if(this.map=Ql(r.color),this.aux=Ql(r.aux,!1),this.cityCv=document.createElement("canvas"),this.cityCv.width=1024,this.cityCv.height=512,Qh(this.cityCv,t),this.cityTex=Ql(this.cityCv,!1),this.cityVer=t.civ?.ver,this.mat=new Pe({vertexShader:tu,fragmentShader:qy,uniforms:{map:{value:this.map},aux:{value:this.aux},cityMap:{value:this.cityTex},sunDir:{value:new F(1,0,0)},lightCol:{value:new Mt(1,1,1)},atmo:{value:new Mt},atmoK:{value:0},city:{value:0},time:{value:0}}}),t.r<400){let a=s.attributes.position,l=new F;for(let c=0;c<a.count;c++){l.fromBufferAttribute(a,c);let h=l.clone().normalize();l.multiplyScalar(.82+pe(h.x*1.7,h.y*1.7,h.z*1.7,t.seed,3)*.4),a.setXYZ(c,l.x,l.y*.9,l.z)}s.computeVertexNormals()}this.mesh=new qt(s,this.mat),this.tilt.add(this.mesh);let o=fr(t);if(o){let a=t.cls==="gas"?.7:Math.min(1,Math.max(.25,.5+Math.log10(t.atm)*.25));this.mat.uniforms.atmo.value.setRGB(...o),this.mat.uniforms.atmoK.value=a;let l=e*(t.cls==="gas"?1.035:1.06);this.atmoMat=new Pe({vertexShader:tu,fragmentShader:$y,transparent:!0,depthWrite:!1,side:Ue,blending:En,uniforms:{sunDir:this.mat.uniforms.sunDir,atmo:this.mat.uniforms.atmo,center:{value:new F},radius:{value:e},outer:{value:l},strength:{value:a*1.15}}}),this.atmo=new qt(new Qe(l,96,48),this.atmoMat),this.group.add(this.atmo)}jh(t)>0&&(this.cloudMap=Ql(Vf(t)),this.clouds=new qt(new Qe(e*1.008,96,48),new Pe({vertexShader:tu,fragmentShader:Yy,transparent:!0,depthWrite:!1,uniforms:{map:{value:this.cloudMap},sunDir:this.mat.uniforms.sunDir,lightCol:this.mat.uniforms.lightCol}})),this.tilt.add(this.clouds)),(t.look==="saturn"||t.look==="uranus"||t.rings)&&(this.ring=Ky(t),this.tilt.add(this.ring))}update(t,e,n,s,r){let o=this.body;if(o.cls!==this.builtCls||o.look!==this.builtLook||o.tilt!==this.builtTilt||o.dirty?(o.dirty=!1,this.build()):o.r!==this.builtR&&this.group.scale.setScalar(o.r/this.builtR),this.group.position.set(r[0]/fe,r[1]/fe,r[2]/fe),this.mesh&&(this.mesh.rotation.y=o.spin),this.clouds&&(this.clouds.rotation.y=o.spin*1.02+n*.002),o.cls==="star"){this.mat.uniforms.time.value=n,this.mat.uniforms.base.value.copy(Po(o.T)),this.glow.material.color.copy(Po(o.T));return}let a=t?X.norm(X.sub(t,o.pos)):[1,.2,.4];if(this.mat.uniforms.sunDir.value.set(...a),this.mat.uniforms.lightCol.value.copy(Po(e||5800)).lerp(new Mt(1,1,1),.75),o.civ?.ver!==this.cityVer&&(this.cityVer=o.civ?.ver,Qh(this.cityCv,o),this.cityTex.needsUpdate=!0),this.mat.uniforms.city.value=o.civ?.sites?.length&&(o.civ.colony?o.civ.stage>=0:o.civ.era>=3)?1:0,this.atmoMat){this.atmoMat.uniforms.center.value.copy(this.group.position);let l=o.r/this.builtR;this.atmoMat.uniforms.radius.value=this.builtR/fe*l,this.atmoMat.uniforms.outer.value=this.builtR/fe*l*(o.cls==="gas"?1.035:1.06)}if(this.ring){let l=new Ie;this.ring.getWorldQuaternion(l).invert(),this.ring.material.uniforms.sunLocal.value.set(...a).applyQuaternion(l)}}dispose(t){for(let e of["mesh","glow","atmo","clouds","ring"]){let n=this[e];n&&(n.parent?.remove(n),n.geometry&&e!=="glow"&&n.geometry.dispose(),n.material.map?.dispose(),n.material.dispose(),this[e]=null)}this.map?.dispose(),this.aux?.dispose(),this.cityTex?.dispose(),this.cloudMap?.dispose(),this.atmoMat=null,this.group.scale.setScalar(1),t||this.scene.remove(this.group)}};function Xf(){let i=new kt,t=new Fe({color:14673646,metalness:.5,roughness:.35}),e=new Fe({color:3752526,metalness:.7,roughness:.4}),n=new Fe({color:13781050,roughness:.5}),s=(o,a,l=0,c=0,h=0)=>{let d=new qt(o,a);return d.position.set(l,c,h),i.add(d),d};s(new Wn(.28,.28,1.2,14),t),s(new yi(.28,.55,14),n,0,.87),s(new Wn(.16,.26,.25,14),e,0,-.72);for(let o=0;o<4;o++){let a=s(new bn(.04,.45,.35),n,0,-.45,0),l=o*Math.PI/2;a.position.set(Math.cos(l)*.34,-.45,Math.sin(l)*.34),a.rotation.y=-l+Math.PI/2}s(new bn(1.7,.03,.35),e,0,.05);let r=s(new yi(.18,1,12,1,!0),new Sn({color:8308991,transparent:!0,opacity:.8,blending:En,depthWrite:!1}),0,-1.35);return r.rotation.x=Math.PI,i.userData.flame=r,i}function qf(){let i=new kt,t=new Fe({color:14264639,metalness:.8,roughness:.3}),e=new Fe({color:1916815,metalness:.4,roughness:.3,emissive:529459});i.add(new qt(new bn(.5,.5,.5),t));for(let s of[-1,1]){let r=new qt(new bn(1.1,.03,.45),e);r.position.x=s*.9,i.add(r)}let n=new qt(new Qe(.28,12,6,0,Math.PI*2,0,1.1),t);return n.position.y=.5,n.rotation.x=Math.PI,i.add(n),i.userData.flame=new Re,i}var Jy=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],$n=16,Yf=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},ln=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],pr=class{constructor(t){this.b=t,this.R=t.r*1e3,this.sampler=Io(t),this.seed=t.seed|0;let e=t.r;this.scale=this.R*(e<500?.045:.0013*(1+500/e)),this.hasSea=(t.look==="earth"||t.look==="auto")&&Co(t)>.02&&t.T>273&&t.T<373&&t.atm>.006,this.frozenSea=(t.look==="earth"||t.look==="auto")&&Co(t)>.02&&t.T<=273}sample(t,e,n,s=!0){let r=this.R,o=Math.atan2(-n,t)*57.29578,a=Math.asin(Math.max(-1,Math.min(1,e)))*57.29578,l=this.sampler(t,e,n,o,a),c=l.elev*this.scale;c+=(pe(t*r/900,e*r/900,n*r/900,this.seed+4,3)-.5)*this.scale*.1+(pe(t*r/40,e*r/40,n*r/40,this.seed+5,2)-.5)*2.4;let h=!1;return l.elev<0&&(this.hasSea||this.frozenSea)&&(this.b.look==="earth"||this.b.look==="auto")&&(this.frozenSea?c=Math.max(c,.2+(pe(t*r/200,e*r/200,n*r/200,this.seed+6,2)-.5)):this.hasSea&&(h=!0)),{h:c,col:l.col,ocean:h,s:l,lat:a,lon:o}}height(t){return this.sample(t[0],t[1],t[2]).h}},ec=class{constructor(t,e,n){this.T=e,this.scene=t,this.cache=new Map,this.frame=0,this.queue=new Map,this.group=new kt,t.add(this.group),this.matT=new Fe({vertexColors:!0,roughness:e.b.look==="europa"?.4:.96,metalness:0}),this.matS=new Fe({vertexColors:!0,transparent:!0,roughness:.06,metalness:.1,depthWrite:!1}),this.maxDepth=Math.min(19,Math.round(Math.log2(Math.PI/2*e.R/48))),this.rootMat=new Kt}setFrame(t,e,n,s){this.C=t,this.e=e,this.n=n,this.a=s,this.rot=new Ie().setFromRotationMatrix(new Kt().set(e[0],e[1],e[2],0,s[0],s[1],s[2],0,-n[0],-n[1],-n[2],0,0,0,0,1))}local(t){let e=[t[0]-this.C[0],t[1]-this.C[1],t[2]-this.C[2]];return[ln(this.e,e),ln(this.a,e),-ln(this.n,e)]}node(t,e,n,s){let r=2/(1<<s),o=-1+(e+.5)*r,a=-1+(n+.5)*r,l=this.dirOf(t,o,a);return{face:t,x:e,y:n,d:s,key:t+":"+s+":"+e+":"+n,dir:l,center:[l[0]*this.T.R,l[1]*this.T.R,l[2]*this.T.R],len:Math.PI/2*this.T.R/(1<<s)}}dirOf(t,e,n){let[s,r,o]=Jy[t],a=Math.tan(e*Math.PI/4),l=Math.tan(n*Math.PI/4);return Yf([s[0]+r[0]*a+o[0]*l,s[1]+r[1]*a+o[1]*l,s[2]+r[2]*a+o[2]*l])}build(t){let e=this.T,n=e.R,s=2/(1<<t.d),r=-1+t.x*s,o=-1+t.y*s,a=$n+1,l=a*a+4*a,c=new Float32Array(l*3),h=new Float32Array(l*3),d=new Float32Array(a*a*3),u=new Float32Array(a*a*4),p=new Float32Array(a*a*3),m=t.center,x=new Mt,f=t.len/$n*1.8+2,g=!1,v=0,S=(L,B,I,z,W)=>{let G=n+I-W;c[L*3]=B[0]*G-m[0],c[L*3+1]=B[1]*G-m[1],c[L*3+2]=B[2]*G-m[2],h[L*3]=z[0],h[L*3+1]=z[1],h[L*3+2]=z[2]},M=[[],[],[],[]];for(let L=0;L<a;L++)for(let B=0;B<a;B++){let I=this.dirOf(t.face,r+B/$n*s,o+L/$n*s),z=e.sample(I[0],I[1],I[2]),W=L*a+B,G=(Math.imul(W+t.x*31+t.y*17,2654435761)>>>16&255)/255,nt=(.94+G*.12)/255,Y=[z.col[0]*nt,z.col[1]*nt,z.col[2]*nt];S(W,I,z.h,Y,0),B===0&&M[0].push(W),B===$n&&M[1].push(W),L===0&&M[2].push(W),L===$n&&M[3].push(W);let et=Math.max(0,-z.h),it=n-.35;if(d[W*3]=I[0]*it-m[0],d[W*3+1]=I[1]*it-m[1],d[W*3+2]=I[2]*it-m[2],p.set(I,W*3),z.ocean){g=!0;let St=Math.min(1,et/70);u.set([.1-St*.08,.4-St*.3,.52-St*.22,Math.min(.92,.5+et/30)],W*4)}else u.set([.1,.4,.5,z.h<1.5&&e.hasSea?.5:0],W*4)}let A=a*a,T=[];for(let L of M){let B=A;for(let I of L){let z=Yf([c[I*3]+m[0],c[I*3+1]+m[1],c[I*3+2]+m[2]]);c.set([c[I*3]-z[0]*f,c[I*3+1]-z[1]*f,c[I*3+2]-z[2]*f],A*3),h.set(h.subarray(I*3,I*3+3),A*3),A++}T.push([L,B])}let y=[];for(let L=0;L<$n;L++)for(let B=0;B<$n;B++){let I=L*a+B,z=I+1,W=I+a,G=W+1;y.push(I,z,W,z,G,W)}for(let[L,B]of T)for(let I=0;I<$n;I++){let z=L[I],W=L[I+1],G=B+I,nt=B+I+1;y.push(z,G,W,W,G,nt,z,W,G,W,nt,G)}let w=new de;w.setAttribute("position",new re(c,3)),w.setAttribute("color",new re(h,3)),w.setIndex(y),w.computeVertexNormals();let P=new qt(w,this.matT);P.matrixAutoUpdate=!0,P.receiveShadow=t.len<4e3;let C=null;if(g||e.hasSea&&t.len>3e3){let L=new de,B=y.slice(0,$n*$n*6);L.setAttribute("position",new re(d,3)),L.setAttribute("color",new re(u,4)),L.setAttribute("normal",new re(p,3)),L.setIndex(B),C=new qt(L,this.matS),C.renderOrder=1}let D={mesh:P,seaMesh:C,nd:t,used:0};return P.visible=!1,this.group.add(P),C&&(C.visible=!1,this.group.add(C)),this.cache.set(t.key,D),D}want(t,e){return t.d>=this.maxDepth?!1:Math.hypot(e[0]-t.center[0],e[1]-t.center[1],e[2]-t.center[2])<t.len*2.4+20}update(t,e=5){this.frame++,this.built=0,this.budget=e;for(let n=0;n<6;n++)this.visit(this.node(n,0,0,0),t);for(let[n,s]of this.cache)s.used!==this.frame&&(s.mesh.visible=!1,s.seaMesh&&(s.seaMesh.visible=!1),this.frame-s.used>600&&this.cache.size>500&&(this.group.remove(s.mesh),s.mesh.geometry.dispose(),s.seaMesh&&(this.group.remove(s.seaMesh),s.seaMesh.geometry.dispose()),this.cache.delete(n)))}visit(t,e){if(this.want(t,e)){let r=[],o=t.x*2,a=t.y*2,l=t.d+1,c=!0;for(let[h,d]of[[0,0],[1,0],[0,1],[1,1]]){let u=this.node(t.face,o+h,a+d,l);r.push(u),this.cache.has(u.key)||(this.built<this.budget?(this.build(u),this.built++):c=!1)}if(c){for(let h of r)this.visit(h,e);return}}let n=this.cache.get(t.key)||this.build(t);n.used=this.frame;let s=this.local(t.center);for(let r of[n.mesh,n.seaMesh])r&&(r.visible=!0,r.position.set(s[0],s[1],s[2]),r.quaternion.copy(this.rot))}dispose(){for(let t of this.cache.values())t.mesh.geometry.dispose(),t.seaMesh?.geometry.dispose();this.scene.remove(this.group)}};var mr=[{name:"Antiquity",goal:"Survival, building settlements and mastering natural resources.",result:"Wooden villages, organised mining, farming and the first crafts.",cost:[10,100],cols:[["Resource Extraction","Wood Gathering|Stone Gathering|Manual Ore Mining|Clay Extraction|Fiber Gathering|Sand Extraction|Wooden Tools|Resource Transport|Deposit Prospecting|Organized Mining"],["Construction","Branch Shelters|Wooden Supports|Wooden Walls|Straw Roofs|Wooden Houses|Campfires|Storehouses|Wooden Fences|Communal Houses|Village Planning"],["Survival","Foraging|Finding Water|Hunting|Fishing|Mastering Fire|Food Preparation|Growing Plants|Animal Domestication|Food Storage|Primitive Farming"],["Society","Communication|Family Groups|Division of Duties|Tribes|Resource Exchange|Stockpiling|Elders|Settlements|Knowledge Transfer|Settlement Management"],["Science & Craft","Observing Nature|Recognizing Materials|Woodworking|Making Spears|Clay Working|Primitive Ceramics|Oral Counting|Measuring Time|Stone Working|Stone Age Technologies"]]},{name:"Stone Age",goal:"The move from primitive materials to stone building and metallurgy.",result:"Stone cities, trade, writing, bronze and iron.",cost:[100,500],cols:[["Extraction","Stone Axes|Stone Pickaxes|Stone Hammers|Quarries|Mines|Metal Prospecting|Copper Mining|Tin Mining|Iron Mining|Iron Tools"],["Construction","Stone Blocks|Stone Foundations|Stone Walls|Stone Houses|Stone Storehouses|Stone Roads|Wells|Stone Workshops|Stone Bridges|Multistorey Structures"],["Agriculture","Soil Tillage|Stone Hoes|Irrigation|Grain Crops|Animal Husbandry|Granaries|Crop Rotation|Water Canals|Plows|Food Production"],["Society","Division of Labor|Craftsmen|Trading Settlements|First Markets|Writing|Number Systems|Laws|Schools|City Management|Statehood"],["Engineering","Stone Polishing|Levers|Wheel|Carts|Furnaces|Charcoal|Copper Smelting|Bronze Alloys|Iron Smelting|Medieval Technologies"]]},{name:"Middle Ages",goal:"Large cities, mechanised labour and the road to the industrial revolution.",result:"Fortified cities, castles, mechanical production and developed science.",cost:[500,2500],cols:[["Production","Blacksmithing|Steel Alloys|Improved Pickaxes|Deep Mines|Timber Processing|Glassmaking|Papermaking|Brick Firing|Coal Mining|Mass Metallurgy"],["Architecture","Stone Dormitories|City Walls|Stone Towers|Castles|Multistorey Houses|Paved Streets|Sewerage|Stone Aqueducts|Industrial Workshops|Industrial Districts"],["Mechanics","Gears|Water Wheels|Windmills|Lifting Mechanisms|Mechanical Clocks|Water Pumps|Lathes|Mechanical Presses|Steam Mechanisms|Steam Engines"],["Society","City Markets|Trade Guilds|Banking|Universities|Libraries|Postal Service|Printing|Mass Education|Scientific Communities|Industrial Economy"],["Science","Geometry|Astronomy|Cartography|Optics|Medicine|Chemistry|Physics|Thermodynamics|Electrical Phenomena|Neo-Industrial Era Technologies"]]},{name:"Neo-Industrial Era",goal:"Industrialisation, mass production, electrification and aviation.",result:"Factories, drills, aircraft, concrete buildings and mass resource production.",cost:[2500,1e4],cols:[["Industry","Industrial Drills|Mechanical Sawmills|Paper Mills|Cardboard Production|Textile Factories|Oil Extraction|Oil Refining|Assembly-Line Production|Plastics Production|Mass Production"],["Construction","Cement|Concrete|Reinforced Concrete|Steel Frames|Brick Multistorey Buildings|Industrial Complexes|Urban Lighting|Skyscrapers|Centralized Water Supply|Modern Cities"],["Energy","Steam Power Plants|Electric Generators|Electric Grids|Electric Motors|Coal Power Plants|Hydroelectric Plants|Transformers|Batteries|Gas Turbines|National Power Grids"],["Transport","Railways|Locomotives|Steamships|Internal Combustion Engines|Balloons|Propeller Aircraft|Airfields|Passenger Aviation|Jet Aviation|International Airlines"],["Science","Electrodynamics|Organic Chemistry|Microbiology|Radio Waves|Aerodynamics|Electronic Components|Computing Machines|Semiconductors|Transistors|Information Age Technologies"]]},{name:"Information Age",goal:"Digitalisation, industrial automation and preparing to leave the home planet.",result:"Computers, the Internet, automation and the first rocket.",cost:[1e4,5e4],cols:[["Automation","Automatic Drills|Automatic Sawmills|Industrial Robots|Automatic Conveyors|Robotic Warehouses|Automatic Farms|Autonomous Enterprises|Machine Vision|Artificial Intelligence|Fully Automated Factories"],["Information","Radio Communication|Television|Telephones|Microprocessors|Personal Computers|Internet|Mobile Communication|Satellite Navigation|Quantum Computing|Global Information Networks"],["Infrastructure","Automobiles|Highways|Urban Power Grids|Glass Skyscrapers|High-Speed Trains|Public Transport|Data Centers|Smart Buildings|Autonomous Transport|Smart Cities"],["Energy","Solar Panels|Wind Generators|Nuclear Power|Efficient Batteries|Power Grid Management|Superconductors|Energy-Saving Systems|Hydrogen Energy|Experimental Fusion Reactor|Autonomous Power Systems"],["Space Research","Atmospheric Research|High-Altitude Research|Radio Telescopes|Orbital Mechanics|Space Materials|Onboard Computers|Uncrewed Spacecraft|Orbital Telemetry|Artificial Satellites|First Rocket"]]},{name:"Space Exploration Era",goal:"The civilisation begins to explore its own planetary system, mostly with uncrewed missions.",result:"Satellites, probes, orbital stations and the first crewed landing.",cost:[5e4,25e4],cols:[["Space Transport","Orbital Vehicles|Multistage Rockets|Orbital Maneuvering|Automatic Navigation|Orbital Docking|Reusable Vehicles|Interplanetary Flights|Ion Engines|Heavy Space Cargo Vehicles|Interplanetary Navigation"],["Research","Space Telescopes|Satellite Mapping|Cosmic Radiation Studies|Planetary Atmosphere Analysis|Soil Research|Search for Extraterrestrial Water|Search for Extraterrestrial Resources|Asteroid Research|Outer Planet Research|Habitability Modeling"],["Robotics","Research Probes|Landers|First Rovers|Autonomous Landing|Autonomous Laboratories|Sample Return|Deep Space Probes|Construction Robots|Extraterrestrial Resource Mining|Autonomous Extraterrestrial Stations"],["Planetary Infrastructure","Energy-Efficient Homes|Spaceports|Flight Control Centers|Global Satellite Communications|Closed-Loop Waste Recycling|High-Efficiency Skyscrapers|Robotic Spaceports|Clean Industry|Planetary Monitoring System|High-Efficiency Energy"],["Crewed Spaceflight","Astronaut Training|Space Suits|Pressurized Capsules|Life Support Systems|Crewed Orbit|Orbital Stations|Long Stays in Space|Psychological Preparation|Crewed Lunar Expedition|Space Age Technologies"]]},{name:"Space Age",goal:"Spaceflight becomes routine: permanent off-world settlements and real spaceships.",result:"Lunar bases, interplanetary ships and the first crewed Mars mission.",cost:[25e4,1e6],cols:[["Spacecraft","Serial Spaceships|Full Reusability|Orbital Refueling Stations|Orbital Shipyards|Electric-Jet Ships|Space Tugs|Passenger Ships|Interplanetary Cargo Lines|Thermonuclear Engines|Mass Space Transport"],["Off-world Construction","Lunar Construction Modules|Sealed Settlements|Lunar Roads|Underground Bases|Off-world Greenhouses|Lunar Power Plants|Permanent Lunar Bases|Off-world Science Centers|Autonomous Lunar Settlements|Self-Sufficient Bases"],["Industry","Regolith Processing|Off-world Solar Stations|Off-world Ice Mining|Oxygen Production|Off-world Metallurgy|Orbital Factories|Zero-Gravity Production|Asteroid Resource Mining|Interplanetary Logistics|Space Economy"],["Everyday Technology","Flying Cars|Automatic Flight Control|Aerial Transport Networks|Holographic Interfaces|Medical Robots|Personal Robots|Smart City Infrastructure|High-Efficiency Public Transport|Autonomous City Management|Post-Scarcity Technologies"],["Interplanetary Expeditions","Interplanetary Medicine|Long-Duration Expeditions|Closed Ecosystems|Artificial Gravity by Rotation|Radiation Protection|Autonomous Life Support|Mars Exploration|Crewed Interplanetary Ships|Crewed Mars Expedition|Space Colonization Technologies"]]},{name:"Space Colonization Era",goal:"The civilisation no longer depends on a single planet. Large-scale settlement of the planetary system begins.",result:"Self-sufficient colonies, terraformed worlds and megastructures.",cost:[1e6,1e7],cols:[["Colonization","Colony Ships|Mass Population Transport|Self-Developing Colonies|Moon Colonization|Cold Planet Colonization|Desert Planet Colonization|Floating Atmospheric Settlements|Outer Planet Colonization|Fully Autonomous Worlds|Interstellar Colony Ships"],["Terraforming","Climate Analysis|Atmosphere Production|Temperature Regulation|Atmospheric Pressure Control|Artificial Magnetospheres|Ocean Formation|Soil Restoration|Biosphere Creation|Planetary Climate Stabilization|Full Terraformation"],["Space Industry","Autonomous Space Mines|Off-world Automated Factories|Asteroid Processing|Gas Giant Resource Extraction|Interplanetary Production Chains|Mass Off-world Metallurgy|Thermonuclear Industrial Complexes|Self-Replicating Factories|Stellar Energy|Autonomous Space Economy"],["Megastructures","Orbital Habitats|Large Space Shipyards|Orbital Rings|Space Elevators|Orbital Mirrors|Artificial Space Settlements|O'Neill Cylinders|Artificial Satellite Settlements|Dyson Swarm|Artificial Worlds"],["Civilization Development","Interplanetary Governance|Interplanetary Economy|Interplanetary Legislation|Autonomous States|Universal Education Systems|Interplanetary Culture|Planetary Ecosystem Management|Independence of Colonies|Interstellar Research|Interstellar Civilization"]]}],Ge=[null],Do={},jy={"Industrial Drills":["Steel Alloys","Steam Engines"],"Mass Production":["Mass Metallurgy"],Internet:["Computing Machines"],"Nuclear Power":["Physics"],"First Rocket":["Jet Aviation","Orbital Mechanics"],"Crewed Lunar Expedition":["Reusable Vehicles"],"Iron Smelting":["Furnaces","Iron Mining"],Printing:["Papermaking"],"Sealed Settlements":["Pressurized Capsules"]};mr.forEach((i,t)=>{let[e,n]=i.cost;i.cols.forEach((s,r)=>{typeof s[1]=="string"&&(s[1]=s[1].split("|")),s[1].forEach((o,a)=>{let l=t*50+r*10+a+1,c=Math.round(e*Math.pow(n/e,a/9));Ge[l]={id:l,name:o,era:t+1,col:r,row:a+1,colName:s[0],cost:c,req:[],cap:a===9&&r===4},Do[o]=l})})});for(let i of Ge){if(!i)continue;let t=(i.era-1)*50;if(i.row>1&&i.req.push(t+i.col*10+i.row-1),i.row>=3&&i.req.push(t+(i.col+1)%5*10+i.row-2),i.cap)for(let s=0;s<4;s++)i.req.push(t+s*10+9);for(let s of jy[i.name]||[])Do[s]&&Do[s]!==i.id&&i.req.push(Do[s]);i.req=[...new Set(i.req)].filter(s=>s!==i.id);let e=i.name.toLowerCase(),n=i.cost*.02;i.need={},i.era<=3&&/wood|timber|hut|fence|branch|spear|saw/.test(e)&&(i.need.wood=n),i.era<=4&&/stone|brick|quarr|wall|castle|tower|cement|concrete|road|bridge/.test(e)&&(i.need.stone=n),/iron|steel|metal|copper|tin |bronze|ore|mine|mining|smelt|alloy|drill|pickaxe|furnace|forg|smith/.test(e)&&i.era<=5&&(i.need.ore=n)}var fn=i=>Do[i]||0;function No(i,t,e){return i.techs[t.id]||t.era>i.era?!1:t.req.every(n=>i.techs[n])}function gr(i,t){let e=1,n=i.name.toLowerCase();return t&&(t.T<275&&/fire|campfire|heat|warm|hearth|shelter|insul|solar|nuclear|house/.test(n)&&(e*=.5),(t.comp?.water??1)<.3&&/water|well|irrigat|canal|aqueduct|desal|pump|ice/.test(n)&&(e*=.5)),i.cost*e}var $f=["Oral Counting","Writing","Libraries","Printing","Internet","Data Centers","Global Information Networks"];var Zf=Math.PI/180,iu=31557600,Kf=86400,Fn=[null,...mr.map((i,t)=>({name:i.name,text:i.goal,cap:[5e6,4e7,4e8,2e9,8e9,1e10,13e9,25e9][t]}))],Ei=[null,[{tech:50}],[{tech:100},{tech:60}],[{tech:150}],[{tech:200}],[{tech:250},{m:"satellite",start:250,t:"Satellite in orbit"}],[{tech:300},{m:"moon",start:299,t:"Crewed Moon landing and safe return"}],[{tech:350},{m:"base",start:317,t:"Moon base"},{m:"mars",start:349,t:"Crewed Mars trip and return"}]];for(let i of Ei)if(i)for(let t of i)t.tech&&(t.t=Ge[t.tech].name);var bs=(i,t)=>t.m?!!i.done[t.m]:!!i.techs[t.tech];function ru(i,t){for(let e of Ge)e&&e.era<=t&&(i.techs[e.id]=!0)}function tp(i,t){for(let e of Ge)e&&e.era>=t&&delete i.techs[e.id]}var ic=i=>Object.keys(i.techs).length,Qy=[0,.008,.006,.012,.06,.3,.7,3,10],t_=["Universities","Libraries","Printing","Scientific Communities","Internet","Data Centers"].map(fn),ou=[{t:"Sealed Modules",cost:25},{t:"Closed-Loop Life Support",cost:80,pop:60},{t:"Local Mining and Production",cost:200},{t:"Autonomous Power",cost:400}],e_=["Outpost","Base","Settlement","Colony"],Fo=i=>e_[Math.min(3,i.stage||0)];function Uo(i,t,e=0){let n=new pr(i),s=n.R,r=null;for(let o=0;o<400;o++){let a;if(t){let m=t.lat*Zf,x=t.lon*Zf,f=[Math.cos(m)*Math.cos(x),Math.sin(m),-Math.cos(m)*Math.sin(x)],g=[-f[0]*f[1],1-f[1]*f[1],-f[2]*f[1]],v=Math.hypot(...g)||1;g=g.map(w=>w/v);let S=[g[1]*f[2]-g[2]*f[1],g[2]*f[0]-g[0]*f[2],g[0]*f[1]-g[1]*f[0]],M=e*1e3/s*Math.sqrt(Math.random()),A=Math.random()*6.283,T=Math.cos(A)*M,y=Math.sin(A)*M;a=[f[0]+S[0]*T+g[0]*y,f[1]+S[1]*T+g[1]*y,f[2]+S[2]*T+g[2]*y]}else a=[Math.random()*2-1,Math.random()*2-1,Math.random()*2-1];let l=Math.hypot(...a)||1;a=a.map(m=>m/l);let c=n.sample(...a);if(c.ocean||(n.hasSea||n.frozenSea)&&c.h<8)continue;let h=80/s,d=n.sample(a[0]+h,a[1],a[2]).h,u=n.sample(a[0],a[1],a[2]+h).h,p=(Math.abs(d-c.h)+Math.abs(u-c.h))/160;if((!r||p<r.slope)&&(r={slope:p,lat:c.lat,lon:c.lon}),p<.05)break}return{lat:r.lat,lon:r.lon,pop:0,kind:"native"}}function vr(i,t=1,e){let n={era:t,pop:3e3*10**((t-1)*.9),done:{},techs:{},prog:{},cur:0,progress:0,comfort:i.T,infected:0,zombies:0,wood:40,stone:20,ore:0,log:[],mission:null,sats:0,sites:[],ver:1,lost:0};ru(n,t-1),n.peak=n.pop;for(let s of Ei.slice(1,t))for(let r of s)r.m&&(n.done[r.m]=!0);return n.sites.push(e||Uo(i)),n.sites[0].pop=n.pop,n}function sc(i,t,e,n,s="colony"){if(t.civ||!e?.civ)return null;let r=Uo(t);r.kind="colony";let o=vr(t,e.civ.era,r);return Object.assign(o,{colony:!0,home:e.id,stage:0,supplies:140,techs:{...e.civ.techs},science:0,pop:s==="outpost"?12:40,comfort:0,landed:i.time}),r.pop=o.pop,t.civ=o,n?.(`${e.name}: ${s==="outpost"?"outpost":"colony camp"} founded on ${t.name}`),o}function Zn(i){return i>=1e9?(i/1e9).toFixed(2)+" B":i>=1e6?(i/1e6).toFixed(1)+" M":i>=1e3?(i/1e3).toFixed(1)+" K":Math.round(i).toString()}function au(i){return(Ei[i.era]||[]).find(t=>!bs(i,t))}var su=(i,t)=>{i.log.unshift(t),i.log.length=Math.min(i.log.length,8)};function tn(i,t,e,n){su(i,t),e?.(`${n.name}: ${t}`)}function ep(i,t){return i.children(t).filter(n=>n.kind!=="debris").sort((n,s)=>s.m-n.m)[0]||lu(i,t,0)}function lu(i,t,e=0){let n=i.bodies.filter(r=>r!==t&&r.cls==="rock"&&r.kind!=="debris"&&r.parent&&r.parent.cls==="star"),s=X.dist(t.pos,t.parent?.pos||[0,0,0]);return n.sort((r,o)=>Math.abs(X.dist(r.pos,r.parent.pos)-s)-Math.abs(X.dist(o.pos,o.parent.pos)-s)),n[Math.min(e,n.length-1)]||null}function n_(i,t){let e=new Set(i.ships.filter(s=>s.mission==="colony").map(s=>s.target)),n=i.bodies.filter(s=>s!==t&&s.cls==="rock"&&s.kind!=="debris"&&!s.civ&&!e.has(s.id)&&s.m>1e19&&s.T>60&&s.T<460&&s.parent);return n.sort((s,r)=>X.dist(s.pos,t.pos)-X.dist(r.pos,t.pos)),n[0]||null}function xr(i,t,e,n,s="ship",r){let o=X.norm([Math.random()-.5,.2,Math.random()-.5]),a=i.addShip({name:r,kind:s,home:t.id,mission:n,pos:X.add(t.pos,X.mul(o,t.r*1.6)),vel:t.vel.slice(),thrust:0});return e===t?(i.park(a,t),n==="satellite"&&(a.wait=3*3600)):i.send(a,e.id,"go"),a}function Jf(i,t,e,n,s){if(n==="satellite"){xr(i,t,t,"satellite","sat","Satellite"),e.mission=n,tn(e,"the first rocket launched with a satellite",s,t);return}let r=n==="mars"?lu(i,t):ep(i,t);if(!r){e.done[n]=!0;return}let o={moon:"Crew",base:"Base Builder",mars:"Expedition"};xr(i,t,r,n,"ship",o[n]),e.mission=n,tn(e,`ship "${o[n]}" departed for ${r.name}`,s,t)}function jf(i,t,e,n,s){let r=0,o=0;for(let a in t.techs)i.techs[a]||(i.techs[a]=!0,r++);for(let a in i.techs)t.techs[a]||(t.techs[a]=!0,o++);r&&tn(i,`received ${r} technologies from ${s.name}`,e,n),o&&tn(t,`received ${o} technologies from ${n.name}`,e,s)}function np(i,t,e){let n=t.ship,s=i.byId(n.home),r=s?.civ;if(t.what==="arrived"){let o=i.byId(n.target);if(n.phase==="go"){if(n.mission==="base"||n.mission==="colony"){let a=sc(i,o,s,e,n.mission==="base"?"outpost":"colony");a&&r&&tn(r,`landing on ${o.name}`,e,s),n.mission==="base"&&r&&!a&&(r.mission=null),n.mission="supply",n.wait=8*86400;return}if(n.mission==="supply"){o.civ?.colony&&(o.civ.supplies+=160,o.civ.pop+=3),n.wait=3*86400;return}if(n.mission==="rover"){n.name="Probe",r&&tn(r,`probe reached ${o.name}`,e,s),o.civ&&!o.civ.colony&&r&&jf(r,o.civ,e,s,o);return}o.civ&&!o.civ.colony&&r&&o!==s&&jf(r,o.civ,e,s,o),n.wait=86400*1.5;return}n.phase==="back"&&(r&&(n.mission==="moon"||n.mission==="mars")&&(r.done[n.mission]=!0,r.mission=null,tn(r,n.mission==="moon"?"astronauts returned safely from the Moon":"the crew returned from the long expedition",e,s)),i.ships.splice(i.ships.indexOf(n),1))}else if(t.what==="done"){if(n.mission==="satellite"&&r){r.done.satellite=!0,r.mission=null,r.sats++,tn(r,"the satellite reached orbit",e,s);return}(n.mission==="moon"||n.mission==="mars"||n.mission==="supply")&&s&&i.send(n,s.id,"back")}}function nc(i){return i.cls==="rock"&&i.m>2e23}function i_(i,t){let e=null,n=1e30,s=0;for(let r of Ge){if(!r||!No(i,r,t))continue;if((r.need.wood||0)>i.wood||(r.need.stone||0)>i.stone||(r.need.ore||0)>i.ore){s++;continue}let o=gr(r,t)-(i.prog[r.id]||0);o<n&&(n=o,e=r)}return i.stagnant=!e&&s>0,e}var s_=new Set([50,60,100,150,200,250,300,350,400,fn("Colony Ships"),fn("Atmosphere Production"),fn("Crewed Lunar Expedition"),fn("Permanent Lunar Bases"),fn("Crewed Mars Expedition"),fn("Artificial Satellites")]);function r_(i,t,e,n){let s=1+.25*t_.filter(a=>i.techs[a]).length,r=1-Math.min(.85,i.infected+i.zombies/(i.pop+i.zombies+1)),o=Qy[i.era]*Math.sqrt(i.pop)*s*r*e;i.era>1&&Math.random()<e*.015&&i.cur&&(i.prog[i.cur]=(i.prog[i.cur]||0)+Ge[i.cur].cost*.35,su(i,`breakthrough in "${Ge[i.cur].name}"!`));for(let a=0;o>0&&a<40;a++){let l=i.cur?Ge[i.cur]:null;if((!l||i.techs[l.id]||!No(i,l,t))&&(l=i_(i,t),i.cur=l?l.id:0),!l)break;let c=gr(l,t)-(i.prog[l.id]||0);o>=c?(o-=c,delete i.prog[l.id],i.techs[l.id]=!0,i.cur=0,s_.has(l.id)?tn(i,`researched: ${l.name}`,n,t):su(i,`researched: ${l.name}`)):(i.prog[l.id]=(i.prog[l.id]||0)+o,o=0)}}function ip(i,t,e,n=1){if(t<=0)return;let s=t*n/iu,r=t*n/Kf,o=t/Kf;for(let a of i.bodies){let l=a.civ;if(!l)continue;if(a.cls!=="rock"){a.civ=null;continue}let c=!!l.colony;if(!c){let f=Math.abs(a.T-l.comfort);f>45&&(l.pop*=Math.exp(-Math.min(.4,(f-45)/300)*(l.era>=6?.35:1)*s*8))}if(a.lava>.3&&(l.pop*=Math.exp(-a.lava*.25*s*40)),l.infected>0){let f=.5*l.infected*(1-l.infected),g=.02+l.era*.02;l.infected=Math.max(0,l.infected+(f-g*l.infected)*r),l.pop*=Math.exp(-l.infected*.02*r),l.infected<.004&&(l.infected=0,tn(l,"the epidemic is over",e,a))}if(l.zombies>0){let f=Math.max(1,l.pop),g=l.zombies,v=f+g,S=.3*g*f/v,M=(.04+l.era*.03)*g*f/v;l.pop-=S*r,l.zombies=Math.max(0,g+(S-M-.01*g)*r),l.zombies<v*.002&&(l.zombies=0,tn(l,"the zombie apocalypse has been stopped",e,a))}if(l.pop<(c?2:50)){e?.(c?`${a.name}: ${Fo(l).toLowerCase()} lost`:`${a.name}: intelligent life is gone`),a.civ=null;continue}let h=Fn[l.era];if(c){let f=i.byId(l.home);if(f?.civ){l.era=Math.max(l.era,f.civ.era);for(let M in f.civ.techs)l.techs[M]=!0}l.stage<2?l.supplies=Math.max(-30,l.supplies-o*.5):l.supplies=Math.max(l.supplies,100);let g=l.supplies>0,v=ou[l.stage];v&&g&&(!v.pop||l.pop>=v.pop)&&(l.science+=s*Math.pow(l.pop,.35)*3,l.science>=v.cost&&(l.science=0,l.stage++,l.done[v.t]=!0,tn(l,`researched: ${v.t}`,e,a),l.stage===2&&tn(l,"the colony now sustains itself",e,a)));let S=Math.min(h.cap*.02,[40,400,6e3,2e5,2e6][Math.min(4,l.stage)]*Math.max(.3,(a.r/1737)**2));g?l.pop+=l.pop*(.03+.015*l.stage)*Math.max(0,1-l.pop/S)*s:l.pop*=Math.exp(-.5*s),l.stage<2&&l.supplies<90&&f?.civ&&Math.random()<o*.15&&!i.ships.some(M=>M.target===a.id&&M.mission==="supply"&&M.mode==="transfer")&&xr(i,f,a,"supply","ship","Supply"),l.sites[0].pop=l.pop;continue}l.peak=Math.max(l.peak||0,l.pop),l.pop+=l.pop*(.004+.003*l.era)*Math.max(0,1-l.pop/h.cap)*s;let d=Math.sqrt(l.pop)*(2+l.era)*s;if(l.wood+=d,l.stone+=d*.7,l.ore+=d*(l.era>1?.5:.1),a.scorch=Math.max(0,a.scorch-s*.05),l.pop<l.peak*.35&&ic(l)>12){let f=Math.min(.9,$f.filter(S=>l.techs[fn(S)]).length*.18),g=Object.keys(l.techs).map(Number).sort((S,M)=>M-S),v=Math.floor(g.length*.3*(1-f));for(let S=0;S<v;S++)delete l.techs[g[S]];l.lost+=v,l.peak=l.pop,l.cur=0,v&&tn(l,`technological regression: ${v} technologies forgotten`,e,a)}let u=Math.max(1,Math.min(28,1+Math.floor(Math.log10(l.pop/3e3+1)*2.6)));l.sites.length<u&&(l.sites.push(Uo(a,l.sites[Math.floor(Math.random()*l.sites.length)],60+l.era*150)),l.ver++);let p=0;for(let f=0;f<l.sites.length;f++)p+=1/(f+1);l.sites.forEach((f,g)=>f.pop=l.pop/(g+1)/p);let m=Math.round(Math.log10(l.pop+1)*2);if(m!==l.lightL&&(l.lightL=m,l.ver++),r_(l,a,s,e),l.era<8){let f=au(l);if(!f)l.era++,tn(l,`the era of ${Fn[l.era].name} begins`,e,a);else if(f.m&&l.techs[f.start]){let g=l.infected<.1&&l.zombies<=0&&l.pop>1e6;if(f.m==="base"){let v=ep(i,a);v?.civ?.colony&&v.civ.home===a.id?v.civ.stage>=1&&(l.done.base=!0,l.mission=null,tn(l,`the base on ${v.name} is operating`,e,a)):i.ships.some(S=>S.home===a.id&&S.mission==="base")||(l.hes===void 0&&(l.hes=3+Math.random()*15),l.hes-=s,l.hes<=0&&g&&(l.hes=void 0,Jf(i,a,l,"base",e)))}else(!l.mission||!i.ships.some(v=>v.home===a.id&&v.mission===l.mission))&&(l.hes===void 0&&(l.hes=3+Math.random()*20),l.hes-=s,l.hes<=0&&g&&(l.hes=void 0,Jf(i,a,l,f.m,e)))}}let x=i.ships.filter(f=>f.home===a.id).length;if(l.techs[fn("Research Probes")]&&x<3+l.era-6&&Math.random()<s*1.5){let f=lu(i,a,Math.floor(Math.random()*6));f&&Math.random()<.6?xr(i,a,f,"rover","ship","Probe"):l.sats<6&&(l.sats++,xr(i,a,a,"sat","sat","Satellite").wait=0)}if(l.techs[fn("Colony Ships")]&&x<7&&Math.random()<s*.6){let g=i.bodies.filter(v=>v.civ?.colony&&v.civ.home===a.id).length<6?n_(i,a):null;g&&(xr(i,a,g,"colony","ship","Colonists"),tn(l,`colonists departed for ${g.name}`,e,a))}l.terraform&&l.techs[fn("Atmosphere Production")]&&nc(a)&&Qf(a,t*n)}for(let a of i.bodies)a.civ?.colony&&a.civ.stage>=2&&a.civ.terraform&&a.civ.techs[fn("Atmosphere Production")]&&nc(a)&&Qf(a,t*n)}function Qf(i,t){let e=Math.min(1,t/iu*.004);i.T+=(288-i.T)*e,i.atm+=(1-i.atm)*e,i.comp.water+=(2.5-i.comp.water)*e,i.civ&&(i.civ.comfort=i.T),i.terra=(i.terra||0)+t,i.terra>5*iu&&(i.terra=0,i.look!=="earth"&&i.look!=="auto"&&Math.abs(i.T-288)<30&&i.atm>.5&&(i.look="auto"),i.dirty=!0)}function rc(i){i.civ&&(i.civ.infected=Math.max(i.civ.infected,.12))}function oc(i){i.civ&&(i.civ.zombies=Math.max(i.civ.zombies,i.civ.pop*.04+100))}var o_={up:'<path d="M12 19V5M5 12l7-7 7 7"/>',down:'<path d="M12 5v14M5 12l7 7 7-7"/>',boost:'<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',musicoff:'<path d="M9 18V6l10-2v6"/><circle cx="6.5" cy="18" r="2.5"/><path d="M13 20l8-8M21 20l-8-8"/>',tech:'<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2v4M12 11.2H5.5v5.6M12 11.2h6.5v5.6"/>',planet:'<circle cx="12" cy="12" r="6"/><path d="M3 15c-2 3 4 3 10 0s10-8 7-9c-1-.4-2.5 0-4 .6"/>',play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',pause:'<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/>',faster:'<path d="M3 5l9 7-9 7zM12 5l9 7-9 7z" fill="currentColor"/>',slower:'<path d="M21 5l-9 7 9 7zM12 5l-9 7 9 7z" fill="currentColor"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4" cy="6" r="1.3" fill="currentColor"/><circle cx="4" cy="12" r="1.3" fill="currentColor"/><circle cx="4" cy="18" r="1.3" fill="currentColor"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-20 12 12)"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/><circle cx="20.5" cy="7" r="2" fill="currentColor"/>',anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M7 11h10M4 14c0 4 4 7 8 7s8-3 8-7M4 14l-1.5 2M4 14l2 1.5M20 14l1.5 2M20 14l-2 1.5"/>',crash:'<path d="M13 3l2 5 6-2-3 5 4 3-6 1 1 6-4-4-5 4 1-6-6-1 5-3-3-5 6 2z"/>',land:'<path d="M12 2v11M7 9l5 5 5-5M3 20c4-3 14-3 18 0"/>',takeoff:'<path d="M12 15V3M7 8l5-5 5 5M3 20c4-3 14-3 18 0"/>',people:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M2 20c0-4 2.5-7 6-7s6 3 6 7M15 14c4-1 7 2 7 6"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',water:'<path d="M12 3c4 6 6 9 6 12a6 6 0 01-12 0c0-3 2-6 6-12z"/><path d="M9 15c0 2 1 3 3 3"/>',lava:'<path d="M2 20l6-10 3 4 2-3 9 9z"/><path d="M10 9c-2-3 1-3 0-6M15 8c-1-2 2-3 1-5"/>',bolt:'<path d="M14 2L5 14h6l-2 8 10-13h-6z" fill="currentColor"/>',meteor:'<circle cx="15" cy="15" r="6"/><path d="M11 11L3 3M16 8L11 3M8 16l-5-5"/><circle cx="16.5" cy="16.5" r="1.5"/>',fire:'<path d="M12 22c-4 0-7-3-7-7 0-3 2-5 3-7 1 1 1 2 2 3 0-4 2-7 4-9 0 5 5 8 5 13 0 4-3 7-7 7z"/><path d="M12 22c-2 0-3-1.5-3-3.5S12 14 12 14s3 2.5 3 4.5-1 3.500-3 3.500z"/>',virus:'<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500L19 19M19 5l-3.500 3.500M8.500 15.500L5 19"/><circle cx="10.500" cy="11" r="1" fill="currentColor"/><circle cx="14" cy="13.500" r="1" fill="currentColor"/>',zombie:'<path d="M5 11a7 7 0 1114 0c0 3-1 4-2 5v4H7v-4c-1-1-2-2-2-5z"/><circle cx="9" cy="11" r="2"/><path d="M13.500 9.500l3 3M16.500 9.500l-3 3M9 20v-2M12 20v-2M15 20v-2M11 3l1 4-2 1"/>',dig:'<path d="M14 4l6 6M17 7L8 16M8 16l-2-4-3 3c-1 3 0 6 0 6s3 1 6 0l3-3z"/>',mound:'<path d="M3 20c3-9 7-11 9-11s6 2 9 11z"/><path d="M12 2v5M9.500 4.500h5"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-4 5-4 13 0 18M12 3c4 5 4 13 0 18"/>',tree:'<path d="M12 2l6 8h-3l5 7H4l5-7H6z"/><path d="M12 17v5"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',moonicon:'<path d="M20 15A9 9 0 119 4a7 7 0 0011 11z"/>',sunicon:'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',fly:'<path d="M12 3l2 7 8 4v2l-8-2-1 5 3 2H8l3-2-1-5-8 2v-2l8-4z"/>',save:'<path d="M4 4h13l3 3v13H4zM8 4v5h8V4M8 20v-6h8v6"/>',reset:'<path d="M4 12a8 8 0 108-8H7M10 1L6.500 4 10 7"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9.500a3 3 0 116 0c0 2-3 2-3 4.500"/><circle cx="12" cy="17.500" r="1" fill="currentColor"/>',close:'<path d="M5 5l14 14M19 5L5 19"/>',orbits:'<ellipse cx="12" cy="12" rx="10" ry="6"/><ellipse cx="12" cy="12" rx="5" ry="3"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>',rocket:'<path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2zM8 12l-3 4v4l3-3M16 12l3 4v4l-3-3M10 18l2 4 2-4"/><circle cx="12" cy="9" r="1.800"/>'},Ce=(i,t=20)=>`<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${o_[i]||""}</svg>`;var Zi=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ac=0,we={body:null,era:0,sel:0};function sp(){document.getElementById("techs").classList.add("hidden"),clearInterval(ac),ac=0}function lc(i,t){let e=document.getElementById("techs"),n=()=>i.world.bodies.filter(r=>r.civ);if(we.body=t?.civ?t:n().find(r=>r.key==="earth")||n()[0],!we.body){i.notify("No civilisation exists yet");return}we.era=we.body.civ.era,we.sel=0,e.classList.remove("hidden");let s=()=>{let r=n();if(!r.includes(we.body)){if(!r.length)return sp();we.body=r[0]}let o=we.body,a=o.civ,l=mr[we.era-1],c=Ge.filter(x=>x&&a.techs[x.id]).length,h=`<div class="head"><b>${Ce("people",16)} Technologies</b><span><select id="tsel">${r.map(x=>`<option value="${x.id}" ${x===o?"selected":""}>${Zi(x.name)}${x.civ.colony?" (colony)":""}</option>`).join("")}</select> <button id="tclose">Close</button></span></div>`;h+=`<div class="muted">${Zi(o.name)} \xB7 era ${a.era}: <b style="color:#ffd979">${Fn[a.era].name}</b> \xB7 ${c}/400 technologies \xB7 population ${Zn(a.pop)}${a.stagnant?' \xB7 <span class="warn">stagnation: lacking materials</span>':""}${a.lost?" \xB7 forgotten: "+a.lost:""}</div>`,h+='<div class="tabs">'+mr.map((x,f)=>`<button data-era="${f+1}" class="${we.era===f+1?"on":""} ${a.era===f+1?"cur":""}">${f+1}. ${x.name} <small>${Ge.filter(g=>g&&g.era===f+1&&a.techs[g.id]).length}/50</small></button>`).join("")+"</div>",h+=`<div class="muted"><b>${l.name}</b> \xB7 technologies ${(we.era-1)*50+1}\u2013${we.era*50}. ${l.goal} Result: ${l.result}</div><div class="bodyx"><div class="tgrid">`,l.cols.forEach((x,f)=>{h+=`<div class="tcol"><h5>${Zi(x[0])}</h5>`,x[1].forEach((g,v)=>{let S=Ge[(we.era-1)*50+f*10+v+1],M=a.techs[S.id],A=No(a,S,o),T=a.prog[S.id]?Math.min(99,a.prog[S.id]/gr(S,o)*100):0;h+=`<div class="tc ${M?"done":A?"av":"lock"} ${a.cur===S.id?"cur":""} ${S.cap?"cap":""} ${we.sel===S.id?"sel":""}" data-id="${S.id}"><b>${v+1}</b>${Zi(S.name)}${!M&&T?`<i style="width:${T}%"></i>`:""}</div>`}),h+="</div>"}),h+="</div>";let d=[["Stagnation","a lack of materials, energy or research institutions slows research"],["Regression","after a global catastrophe a civilisation can lose knowledge; libraries, archives and servers preserve it"],["Independent development","each world researches at its own pace"],["Technology exchange","when ships of two civilisations meet they trade discoveries"],["Adaptive research","cold worlds favour heating, dry worlds favour water"],["Breakthroughs","a research project can sometimes finish early"],["Social readiness","a society may postpone risky space expeditions"]];h+='<h4>Requirements for the next era</h4><div class="muted">'+(a.era<8?Ei[a.era].map(x=>`<span class="${bs(a,x)?"warn":""}" style="${bs(a,x)?"color:#7fe09a":""}">${bs(a,x)?"\u2713":"\u2022"} ${Zi(x.t)}</span>`).join(" &nbsp; "):"Final era reached: finish the whole tree.")+"</div>",h+='<h4>Extra mechanics</h4><div class="mech">'+d.map(x=>`<div><b>${x[0]}.</b> ${x[1]}</div>`).join("")+"</div></div>";let u=we.sel?Ge[we.sel]:null;if(h+=`<div id="tdetail">${u?`<b>${u.id}. ${Zi(u.name)}</b> \xB7 ${Zi(u.colName)} \xB7 era ${u.era}<br>Cost: ${Math.round(gr(u,o))} science${a.techs[u.id]?' \xB7 <span style="color:#7fe09a">researched</span>':""}<br>Requires: ${u.req.map(x=>`<span style="color:${a.techs[x]?"#7fe09a":"#ff8d7a"}">${Zi(Ge[x].name)}</span>`).join(", ")||"nothing"}${Object.keys(u.need).length?"<br>Materials in stock: "+Object.entries(u.need).map(([x,f])=>`${x} ${Math.ceil(f)}`).join(", "):""}`:"Click a technology for details. Green = researched, blue = available, dim = locked, gold = being researched."}</div>`,e.dataset.h===h)return;e.dataset.h=h;let p=e.querySelector(".bodyx")?.scrollTop||0;e.innerHTML=h;let m=e.querySelector(".bodyx");m&&(m.scrollTop=p),e.querySelector("#tclose").onclick=sp,e.querySelector("#tsel").onchange=x=>{we.body=i.world.byId(+x.target.value)||we.body,we.era=we.body.civ.era,we.sel=0,s()},e.querySelectorAll(".tabs button").forEach(x=>x.onclick=()=>{we.era=+x.dataset.era,we.sel=0,s()}),e.querySelectorAll(".tc").forEach(x=>x.onclick=()=>{we.sel=+x.dataset.id,s()})};e.dataset.h="",s(),clearInterval(ac),ac=setInterval(s,700)}function op(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=rp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);let m=rp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function rp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var cu=new Map;function hc(i,t={}){let e=i+JSON.stringify(t);return cu.has(e)||cu.set(e,new Fe({color:i,roughness:.85,flatShading:!0,...t})),cu.get(e)}var a_={box:new bn(1,1,1),sph:new Qe(.5,10,8),cyl:new Wn(.5,.5,1,9),cone:new yi(.5,1,8),ico:new io(.5,0),dod:new no(.5,0),dome:new Qe(.5,16,8,0,Math.PI*2,0,Math.PI/2),pyr:new yi(.707,1,4)};function Z(i,t,e,n,s,r,o=0,a=0,l=0,c){let h=new qt(a_[t],hc(e,c));return h.scale.set(n,s,r),h.position.set(o,a,l),h.castShadow=!0,h.receiveShadow=!0,i.add(h),h}var ap=[15845283,14263418,11039050,8014638];function lp(i,t,e=!1,n=!1){let s=new kt,r=n?8101979:ap[Math.floor(t()*ap.length)],o=[null,[9071170,10189650,7296051],[10127978,8219470,9211008],[9187119,3100044,4156213,7031418],[4868690,7035466,3491162],[2845872,12922928,3114330,14065198,5593702],[15265010,4033489,5925760],[14674165,2671305,9069522],[15922424,3788960,16747084]][i],a=e?15659509:o[Math.floor(t()*o.length)],l=e?14015202:i<=1?6178352:[3816008,4930864,2963272][Math.floor(t()*3)],c=(m,x,f,g,v,S)=>{let M=new kt;return M.position.set(m,x,0),s.add(M),Z(M,"box",v,f,g,f,0,-g/2,0),Z(M,"box",S,f*1.05,.12,f*1.3,0,-g-.02,.02),M},h=c(-.13,.82,.18,.74,l,3352607),d=c(.13,.82,.18,.74,l,3352607);Z(s,"box",a,.5,.64,.28,0,1.14,0);let u=c(-.33,1.42,.13,.58,a,r),p=c(.33,1.42,.13,.58,a,r);if(Z(s,"box",r,.12,.1,.12,0,1.5),Z(s,"sph",r,.36,.4,.36,0,1.72),Z(s,"sph",2236962,.045,.045,.03,-.07,1.75,.17),Z(s,"sph",2236962,.045,.045,.03,.07,1.75,.17),e?(Z(s,"sph",12575999,.56,.56,.56,0,1.72,0,{transparent:!0,opacity:.32,roughness:.1}),Z(s,"box",10134448,.36,.46,.18,0,1.18,-.23)):Z(s,"dome",[2365970,5913116,12159548,1118481][Math.floor(t()*4)],.4,.34,.4,0,1.76,-.01),i===3&&t()<.3&&Z(s,"dome",9147036,.44,.36,.44,0,1.78,0,{metalness:.7,roughness:.3}),!n){let m=new kt;m.position.set(0,-.6,.05),p.add(m),i<=2?(Z(m,"cyl",7031338,.05,.6,.05,0,0,.25).rotation.x=Math.PI/2,Z(m,"box",i===1?6181704:9276808,.08,.24,.14,0,.02,.52)):i===3?(Z(m,"cyl",7031338,.05,.6,.05,0,0,.25).rotation.x=Math.PI/2,Z(m,"box",11186877,.06,.28,.16,0,.03,.52,{metalness:.8,roughness:.3})):i>=5&&Z(m,"box",1382172,.09,.16,.03,0,0,.06,{emissive:1718869})}return n&&(u.rotation.x=p.rotation.x=-1.4),s.userData={legL:h,legR:d,armL:u,armR:p},s}function cp(i,t,e,n,s){let r=i.userData,o=e?Math.sin(t*(s?5:9))*.7:0;if(r.legL.rotation.x=o,r.legR.rotation.x=-o,s){r.armL.rotation.x=-1.4+o*.2,r.armR.rotation.x=-1.4-o*.2;return}r.armL.rotation.x=-o*.8,r.armR.rotation.x=n?-1.4+Math.sin(t*10)*.9:o*.8}function hu(i,t){let e=new kt,n=.8+t()*.5,s=r=>r[Math.floor(t()*r.length)];if(i==="oak"){Z(e,"cyl",7228202,.55,3.4*n,.55,0,1.7*n);for(let r=0;r<5;r++)Z(e,"ico",s([4160818,5215296,3500843]),2.6+t(),2.2+t(),2.6+t(),(t()-.5)*2,3.6*n+t()*1.4,(t()-.5)*2)}else if(i==="pine"){Z(e,"cyl",5913634,.45,2*n,.45,0,n);for(let r=0;r<4;r++)Z(e,"cone",s([2906680,3366716]),3.4-r*.65,2,3.4-r*.65,0,2*n+r*1.1)}else if(i==="palm"){let r=0;for(let o=0;o<6;o++)Z(e,"cyl",9071166,.42-o*.03,.9,.42-o*.03,r,.45+o*.82),r+=.08*o*.6;for(let o=0;o<7;o++){let a=o/7*6.28;Z(e,"box",5082933,2.6,.08,.6,r+Math.cos(a)*1.2,5,Math.sin(a)*1.2).rotation.set(0,-a,-.3)}}else if(i==="cactus"){Z(e,"cyl",5212741,.7,3*n,.7,0,1.5*n);for(let r of[-1,1])t()<.3||(Z(e,"cyl",5212741,.4,.9,.4,r*.6,1.6*n).rotation.z=Math.PI/2,Z(e,"cyl",5212741,.42,1.3,.42,r*.95,2.1*n))}else if(i==="alien"){let r=s([10177994,2864035,13651066,14716974]);Z(e,"cyl",4865372,.3,3*n,.3,0,1.5*n),Z(e,t()<.5?"dome":"sph",r,2.6,1.6,2.6,0,3*n,0,{emissive:r,emissiveIntensity:.25});for(let o=0;o<4;o++)Z(e,"sph",16773800,.28,.28,.28,(t()-.5)*2,2.2*n+t(),(t()-.5)*2,{emissive:16773800,emissiveIntensity:.8})}return e}function uu(i,t){let e=new kt,n=.5+Math.pow(t(),3)*3.5;return Z(e,t()<.5?"dod":"ico",i,n*(1+t()*.5),n*(.6+t()*.5),n,0,n*.18).rotation.set(t(),t()*6,t()),e}function hp(i){let t=uu(7236200,i);for(let e=0;e<5;e++)Z(t,"ico",i()<.5?14257210:10466504,.35,.35,.35,(i()-.5)*1.4,.3+i()*.7,(i()-.5)*1.4,{metalness:.8,roughness:.25});return t}function up(i,t){let e=new kt;for(let n=0;n<5;n++){let s=.6+t()*2.6;Z(e,"cone",i,.55,s,.55,(t()-.5)*1.3,s*.4,(t()-.5)*1.3,{metalness:.2,roughness:.1,transparent:!0,opacity:.85,emissive:i,emissiveIntensity:.15}).rotation.set((t()-.5)*.8,0,(t()-.5)*.8)}return e}function cc(i,t,e,n,s,r,o){let a=Math.max(1,Math.floor(e/2.6)),l=Math.max(1,Math.floor(t/2));for(let c=0;c<a;c++)for(let h=0;h<l;h++)for(let d of[1,-1])Z(i,"box",r,.8,1.1,.08,-t/2+(h+.5)*t/l,s+1.4+c*2.6,d*(n/2+.02),o?{emissive:16763243,emissiveIntensity:.45}:void 0)}function uc(i,t){let e=new kt;if(i===1){for(let n=0;n<5;n++)Z(e,"box",n%2?9067568:8015913,4,.5,3.4,0,.25+n*.5);Z(e,"pyr",10124090,4.4,1.8,3.9,0,3.4).rotation.y=Math.PI/4,Z(e,"box",3810324,.9,1.7,.1,0,.85,1.72),Z(e,"cyl",7228202,.35,1.8,.35,3,.2,1).rotation.z=Math.PI/2}else if(i===2){for(let n=0;n<4;n++)for(let s=0;s<6;s++)for(let r of[1,-1])Z(e,"box",t()<.5?9276292:8025967,.82,.66,.5,-2.1+s*.84+n%2*.15,.34+n*.68,r*1.9);for(let n of[1,-1])Z(e,"box",8683898,.5,2.7,3.5,n*2.35,1.35);Z(e,"pyr",6709850,5.2,1.7,4.4,0,3.55).rotation.y=Math.PI/4,Z(e,"box",2891024,1,1.8,.15,0,.9,2.16)}else if(i===3){Z(e,"box",10196104,11,8,6,0,4),cc(e,11,8,6,0,2827808);for(let n of[-1,1])Z(e,"box",9190188,11.6,.35,4.2,0,9.2,n*1.6).rotation.x=n*.62;Z(e,"box",3810324,1.4,2.4,.2,0,1.2,3.1)}else if(i===4){let n=9+Math.floor(t()*3)*2.6,s=t()<.5?10769212:11118238;Z(e,"box",s,9,n,7,0,n/2),cc(e,9,n,7,0,3494251),Z(e,"box",6052438,9.6,.4,7.6,0,n+.2)}else if(i===5){let n=14+t()*24;Z(e,"box",t()<.5?4947624:6262684,7,n,7,0,n/2,0,{metalness:.6,roughness:.15});for(let s=2.6;s<n;s+=2.6)Z(e,"box",14279402,7.2,.25,7.2,0,s,0,{emissive:3358796});Z(e,"cyl",10066329,.15,4,.15,0,n+2)}else{let n=(i>=8?26:14)+t()*16;for(let s=0,r=0;r<n;s++,r+=4){let o=8-s*.5;Z(e,"cyl",15660023,Math.max(3,o),3.3,Math.max(3,o),0,r+1.65,0,{metalness:.3,roughness:.25}),Z(e,"cyl",3659464,Math.max(3.2,o+.3),.5,Math.max(3.2,o+.3),0,r+3.55,0,{emissive:1937286})}Z(e,"dome",11198463,4,4,4,0,n+1,0,{transparent:!0,opacity:.55,roughness:.1})}return e}function dp(){let i=new kt,t=9406845;Z(i,"box",t,12,11,12,0,5.5),cc(i,12,11,12,0,2827808);for(let[e,n]of[[-9,-9],[9,-9],[-9,9],[9,9]])Z(i,"cyl",10064778,5,14,5,e,7,n),Z(i,"cone",9190188,6,5,6,e,16.5,n);for(let e of[-1,1]){Z(i,"box",t,18,6,1.4,0,3,e*9),Z(i,"box",t,1.4,6,18,e*9,3,0);for(let n=-7;n<=7;n+=2)Z(i,"box",t,1,1,1.4,n,6.5,e*9),Z(i,"box",t,1.4,1,1,e*9,6.5,n)}return Z(i,"box",3810324,3,4,.3,0,2,9.8),Z(i,"cyl",5592405,.2,5,.2,0,13.5),Z(i,"box",12922928,2.6,1.4,.1,1.3,15.3),i}function fp(){let i=new kt;Z(i,"box",9077882,8,4.5,1.6,0,2);for(let t=-3;t<=3;t+=2)Z(i,"box",9077882,1,1,1.6,t,4.7);return i}function pp(){let i=new kt;Z(i,"box",10705474,16,6,10,0,3),cc(i,16,6,10,0,2042419);for(let e=-1;e<=1;e++)Z(i,"pyr",7171955,6.6,2.4,13,e*5.2,7.2).rotation.y=Math.PI/4;let t=[];for(let e of[-6,-2])Z(i,"cyl",9390646,1.6,14,1.6,e,7,-6),t.push(new F(e,14.5,-6));return i.userData.chimneys=t,i}function mp(i){let t=new kt,e=i>=7?14214382:14722342;for(let[s,r]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])Z(t,"cyl",e,.3,6.4,.3,s*.6,3,r*.6).rotation.set(-r*.14,0,s*.14);Z(t,"box",4541269,2.4,1,2.4,0,6);let n=new kt;return t.add(n),n.position.y=2.4,Z(n,"cyl",9081244,.45,4,.45,0,1,0,{metalness:.8}),Z(n,"cone",6581109,1.2,1.4,1.2,0,-1.6,0,{metalness:.8}).rotation.x=Math.PI,Z(n,"box",13620443,1.3,.15,.2,0,-.2),t.userData.bit=n,t}function gp(i,t){let e=new kt,n=[14237743,3108825,15263978,2238513,15774499][Math.floor(i()*5)];if(Z(e,"box",n,1.9,.7,4,0,.9,0,{metalness:.5,roughness:.3}),Z(e,t?"dome":"box",10473710,1.7,t?1.3:.7,2,0,t?1.25:1.6,-.2,{roughness:.1}),t)for(let s of[-1,1])for(let r of[-1.3,1.3])Z(e,"cyl",3659464,.8,.2,.8,s*1.2,.65,r,{emissive:2795677});else for(let s of[-1,1])for(let r of[-1.3,1.3])Z(e,"cyl",1447964,.85,.35,.85,s*.95,.5,r).rotation.z=Math.PI/2;return e}function xp(){let i=new kt,t={metalness:.5,roughness:.3};Z(i,"cyl",15265008,2,14,2,0,0,0,t).rotation.x=Math.PI/2,Z(i,"cone",15265008,2,3,2,0,0,8.5,t).rotation.x=Math.PI/2,Z(i,"box",12831958,17,.2,2.6,0,0,0,t),Z(i,"box",12831958,6,.2,1.4,0,0,-6,t),Z(i,"box",3108825,.2,3,2,0,2,-6);for(let e of[-1,1])Z(i,"cyl",5594472,1,2.4,1,e*4,-.8,.4).rotation.x=Math.PI/2;return i}function vp(){let i=new kt;for(let e=0;e<8;e++)Z(i,"box",e%2?14237743:15658734,2-e*.2,3,2-e*.2,0,1.5+e*3);Z(i,"sph",16726832,.8,.8,.8,0,25,0,{emissive:16726832});let t=Z(i,"dome",14673130,3.4,1.6,3.4,1.8,17);return t.rotation.z=1.9,i}function yp(){let i=new kt,t={metalness:.4,roughness:.3};Z(i,"cyl",15856629,2.6,14,2.6,0,9,0,t),Z(i,"cone",13781050,2.6,4,2.6,0,18,0,t);for(let n=0;n<4;n++){let s=n*1.5708;Z(i,"box",13781050,.25,4,2,Math.cos(s)*1.7,3.4,Math.sin(s)*1.7).rotation.y=-s+1.5708}Z(i,"cyl",3817544,1.8,1.4,1.8,0,1.6);for(let n of[13,15])Z(i,"sph",4891615,.7,.7,.3,0,n,1.3,{emissive:1525867});let e=Z(i,"cone",16753978,2,8,2,0,-3,0,{emissive:16742938,emissiveIntensity:1.5,transparent:!0,opacity:.9});return e.rotation.x=Math.PI,e.visible=!1,i.userData.flame=e,i}function _p(){let i=new kt;Z(i,"cyl",7303798,13,1,13,0,.5);for(let t=0;t<8;t++)Z(i,"box",12731951,1.8,2.2,1.8,6,2+t*2.4);return Z(i,"box",12731951,4,.5,.8,4,17),i}function du(i){let t=new kt,e={metalness:.5,roughness:.3},n=[[0,0,12],[15,4,8],[-13,7,9],[4,-15,7]];for(let[s,r,o]of n)if(Z(t,"dome",12575999,o,o,o,s,.4,r,{transparent:!0,opacity:.42,roughness:.05}),Z(t,"cyl",14673130,o+.6,.8,o+.6,s,.4,r,e),Z(t,"box",6976384,o*.3,o*.22,o*.3,s,1,r),Z(t,"sph",6274890,o*.22,o*.22,o*.22,s+o*.18,1.2,r),s||r){let a=Math.hypot(s,r);Z(t,"cyl",14673130,2,a,2,s/2,1,r/2,e).rotation.set(Math.PI/2,0,-Math.atan2(s,r))}for(let s=0;s<4;s++){let r=Z(t,"box",1916815,5,.15,3,-16+s*6,2,17,{emissive:662084});r.rotation.x=-.5,Z(t,"cyl",10066329,.25,2,.25,-16+s*6,1,17)}return t}function fu(){let i=new kt;Z(i,"box",14266954,1.8,.6,2.6,0,1.1,0,{metalness:.6});for(let t of[-1,1])for(let e of[-1.1,0,1.1])Z(i,"cyl",2829875,.8,.35,.8,t*1.15,.45,e).rotation.z=Math.PI/2;return Z(i,"cyl",12303291,.12,1.4,.12,.4,2,.8),Z(i,"box",15263976,.6,.35,.35,.4,2.75,.8),Z(i,"box",1916815,2.2,.08,1.4,0,1.5,-.7),i}function pu(){let i=new kt,t={metalness:.5,roughness:.3};Z(i,"cyl",13226716,9,4,9,0,2,0,t),Z(i,"cone",14542318,7,30,7,0,18,0,t);let e=[];for(let n=0;n<3;n++){let s=new qt(new so(5-n,.4,8,32),hc(3659464,{emissive:2795677}));s.position.y=16+n*7,s.rotation.x=Math.PI/2,i.add(s),e.push(s)}return i.userData.rings=e,i}var Oo=class{constructor(t,e=3e3,n=!1){this.max=e,this.list=[];let s=new de;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),s.setAttribute("position",new re(this.pos,3)),s.setAttribute("color",new re(this.col,4)),s.setAttribute("size",new re(this.size,1));let r=new Pe({transparent:!0,depthWrite:!1,blending:n?En:Wi,vertexShader:"attribute vec4 color; attribute float size; varying vec4 vC; void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(size*600./-mv.z,180.); }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(.5,.15,d)); }"});this.points=new us(s,r),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,n,{v:s=[0,0,0],spread:r=1,color:o=16777215,size:a=1,life:l=1,gravity:c=0,n:h=1,alpha:d=1,area:u=0}={}){let p=new Mt(o);for(let m=0;m<h&&this.list.length<this.max;m++){let x=()=>Math.random()-.5;this.list.push({x:t+x()*u,y:e+x()*u*.3,z:n+x()*u,vx:s[0]+x()*r*2,vy:s[1]+x()*r*2,vz:s[2]+x()*r*2,c:p,s:a*(.6+Math.random()*.8),life:l,t:l*(.7+Math.random()*.6),g:c,a:d})}}update(t){let e=0,n=[];for(let r of this.list)r.t-=t,!(r.t<=0)&&(r.vy-=r.g*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,this.pos.set([r.x,r.y,r.z],e*3),this.col.set([r.c.r,r.c.g,r.c.b,r.a*Math.min(1,r.t/r.life*2)],e*4),this.size[e]=r.s,n.push(r),e++);this.list=n;let s=this.points.geometry;s.setDrawRange(0,e),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=s.attributes.size.needsUpdate=!0}};var Bo=class{constructor(t,e,n,{damp:s=.996,gain:r=1}={}){this.n=t,this.cs=e,this.h=n,this.damp=s,this.gain=r;let o=t*t;this.d=new Float32Array(o),this.fl=new Float32Array(o),this.fr=new Float32Array(o),this.fu=new Float32Array(o),this.fd=new Float32Array(o),this.vx=new Float32Array(o),this.vz=new Float32Array(o),this.active=!1}step(t,e){let{n,cs:s,h:r,d:o,fl:a,fr:l,fu:c,fd:h}=this,d=t*s*e*this.gain,u=s*s,p=!1;for(let m=0;m<n;m++)for(let x=0;x<n;x++){let f=m*n+x;if(o[f]<=1e-5){a[f]=l[f]=c[f]=h[f]=0;continue}p=!0;let g=r[f]+o[f],v=this.damp;a[f]=x>0?Math.max(0,a[f]*v+d*(g-r[f-1]-o[f-1])):0,l[f]=x<n-1?Math.max(0,l[f]*v+d*(g-r[f+1]-o[f+1])):0,c[f]=m>0?Math.max(0,c[f]*v+d*(g-r[f-n]-o[f-n])):0,h[f]=m<n-1?Math.max(0,h[f]*v+d*(g-r[f+n]-o[f+n])):0;let S=(a[f]+l[f]+c[f]+h[f])*t;if(S>o[f]*u){let M=o[f]*u/S;a[f]*=M,l[f]*=M,c[f]*=M,h[f]*=M}}if(this.active=p,!!p)for(let m=0;m<n;m++)for(let x=0;x<n;x++){let f=m*n+x,g=x>0?l[f-1]:0,v=x<n-1?a[f+1]:0,S=m>0?h[f-n]:0,M=m<n-1?c[f+n]:0,A=o[f];o[f]=Math.max(0,o[f]+t*(g+v+S+M-a[f]-l[f]-c[f]-h[f])/u);let T=(A+o[f])/2;T>.05?(this.vx[f]=Math.max(-12,Math.min(12,(g-a[f]+l[f]-v)/2/(s*T))),this.vz[f]=Math.max(-12,Math.min(12,(S-c[f]+h[f]-M)/2/(s*T)))):this.vx[f]=this.vz[f]=0}}};var ot=128,me=4,Vt=ot*me/2,Ki=Vt-6,en=(i,t,e)=>Math.max(t,Math.min(e,i)),zo=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Mp=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],bp=new Fe({vertexColors:!0,roughness:.85,flatShading:!0});function dc(i){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),e=[],n=[];i.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=t.clone().multiply(r.matrixWorld);if(o.transparent||o.emissive&&o.emissive.getHex()&&o.emissiveIntensity>0||o.metalness>.3){n.push([r,a]);return}let l=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();l.applyMatrix4(a),l.deleteAttribute("uv");let c=l.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([o.color.r,o.color.g,o.color.b],d*3);l.setAttribute("color",new re(h,3)),e.push(l)});let s=new kt;if(e.length){let r=new qt(op(e),bp);r.castShadow=r.receiveShadow=!0,s.add(r)}for(let[r,o]of n){let a=r.clone();o.decompose(a.position,a.quaternion,a.scale),s.add(a)}return s.userData=i.userData,s}function Sp(i,t,e,n){if(i.cls==="gas")return{id:"gas",name:"Cloud tops"};let s=t*180/Math.PI,r=(e*180/Math.PI+540)%360-180,o=(n||Io(i))(Math.cos(t)*Math.cos(e),Math.sin(t),-Math.cos(t)*Math.sin(e),r,s);if(i.T>900||i.lava>.5)return{id:"lava",name:"Lava fields",s:o};if(i.look==="earth"||i.look==="auto"){let[c,h,d]=o.col,u=i.T-288+30-s*s/130;return i.T>345?{id:"desert",name:"Scorched desert",s:o}:i.comp.water<.1?{id:"barren",name:"Rocky plain",s:o}:u<-4||c>205&&h>205&&d>205?{id:"snow",name:"Snowy tundra",s:o}:o.wet?{id:"ocean",name:"Ocean islands",s:o}:c>150&&h>130&&d<140?{id:"desert",name:"Desert",s:o}:Math.abs(s)>47?{id:"taiga",name:"Coniferous forest",s:o}:Math.abs(s)<23?{id:"tropic",name:"Tropics",s:o}:{id:"forest",name:"Forest and meadows",s:o}}let l={mars:["mars","Red desert"],venus:["venus","Scorching plateau"],titan:["titan","Methane shores"],io:["io","Sulfur volcanoes"],europa:["ice","Ice shell"],enceladus:["ice","Enceladus geysers"],icemoon:["ice","Ice plain"],pluto:["pluto","Nitrogen ice"],triton:["pluto","Nitrogen ice"]}[i.look]||["barren","Cratered plain"];return{id:l[0],name:l[1],s:o}}var mu={forest:[9405784,5214010,7828842,6136640,["oak","oak","pine"],190,9276034,0],tropic:[14271371,4168252,7305813,5025850,["palm","palm","oak"],160,9276034,0],taiga:[8221784,4877884,9078912,5668668,["pine"],230,8355964,0],ocean:[14995352,5809726,8091752,6730821,["palm"],80,9276034,0],snow:[11450820,15660024,16777215,0,["pine"],70,9147036,10475775],desert:[13214306,14662778,11569752,11902805,["cactus"],55,11568986,0],barren:[6710367,9210502,11842221,0,[],0,7828591,0],mars:[8272932,11558970,13208158,0,[],0,9062960,0],venus:[7226918,10841140,12948565,0,[],0,7622702,0],titan:[4995104,9069872,11504202,0,[],0,10133668,0],io:[9067040,13808709,15655834,0,[],0,10123820,16765498],ice:[9417932,14412533,16777215,0,[],0,12440548,9429247],pluto:[8215112,14272948,16117730,0,[],0,10851460,15259903],lava:[2365462,3811878,5587514,0,[],0,3023906,0]},ko={earthlike:[3108822,12048629],mars:[9071192,14263420],venus:[10119720,14726502],titan:[7227928,12618296],gas:[3428474,14205856],pluto:[329487,1713216]},fc=class{constructor(t,e,n,s,r=!1){if(this.game=t,this.body=e,this.gas=e.cls==="gas",this.g=this.gas?Math.min(Ao(e),30):Ao(e),this.scene=new ls,this.camera=new Ye(72,innerWidth/innerHeight,.2,4e7),this.camera.rotation.order="YXZ",this.objects=[],this.people=[],this.zombies=[],this.floaters=[],this.machines=[],this.structures=[],this.effects=[],this.keys={},this.yaw=0,this.pitch=-.12,this.fly=!1,this.tool="look",this.time=0,this.acc=0,this.flash=0,this.hurtT=0,this.winActive=!1,this.rbT=9,this.fx=new Oo(this.scene,3500),this.glowFx=new Oo(this.scene,1500,!0),e.mods||=[],e.cut||=[],this.mods=e.mods,this.cut=new Set(e.cut),this.oxy=e.look==="earth"||e.look==="auto"&&e.comp.water>1&&e.atm>.3,this.wstate=e.look==="titan"?"liquid":e.T<273?"ice":e.atm<.006||e.T>373?"vapor":"liquid",this.liquidKind=e.look==="titan"?"methane":"water",this.lights(),this.pos=new F(0,2,0),this.vel=new F,this.gas){this.biome={id:"gas",name:"Cloud tops"},this.village={x:0,z:-20,r:60},this.sky(),this.gasStation(),this.settlement(),this.pos.set(0,1.7,40);return}if(this.T=new pr(e),this.ST=new ec(this.scene,this.T),this.setFrame([Math.cos(n)*Math.cos(s),Math.sin(n),-Math.cos(n)*Math.sin(s)],null),this.sky(),r){this.biome={id:"barren",name:"High altitude"},this.roll=0;return}this.buildWindow(),this.placeStart()}basisQ(){let t=this.F;return new Ie().setFromRotationMatrix(new Kt().makeBasis(new F(...t.e),new F(...t.a),new F(-t.n[0],-t.n[1],-t.n[2])))}place(t,e,n,s){this.setFrame(t,null),this.clearWindow(),this.pos.set(0,Math.max(e,2),0);let r=new mn().setFromQuaternion(this.basisQ().invert().multiply(n),"YXZ");this.yaw=r.y,this.pitch=r.x,this.roll=r.z;let o=this.F;this.vel.set(ln(o.e,s),ln(o.a,s),-ln(o.n,s)),this.fly=!0,this.rbT=9,this.hurtT=0,this.pos.y<400&&(this.buildWindow(),this.pos.y=Math.max(this.pos.y,this.groundY(0,0)+1.7))}exitState(){let t=this.F,e=this.pos,n=this.vel;return{P:this.toPlanet(e.x,e.y,e.z),q:this.basisQ().multiply(this.camera.quaternion.clone()),v:[t.e[0]*n.x+t.a[0]*n.y-t.n[0]*n.z,t.e[1]*n.x+t.a[1]*n.y-t.n[1]*n.z,t.e[2]*n.x+t.a[2]*n.y-t.n[2]*n.z]}}lights(){this.sun=new ps(16777215,2.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let t=this.sun.shadow.camera;t.left=t.bottom=-90,t.right=t.top=90,t.near=1,t.far=600,this.sun.shadow.bias=-8e-4,this.scene.add(this.sun,this.sun.target),this.hemi=new oo(12572927,4864810,1),this.scene.add(this.hemi),this.flashLight=new co(13623551,0,300,1),this.scene.add(this.flashLight)}skyColors(){let t=this.body;if(t.cls==="gas"){let s=fr(t);return{top:new Mt(s[0]*.25,s[1]*.3,s[2]*.5),hor:new Mt(...s),thick:1}}if(!(t.atm>5e-6&&fr(t)))return{top:new Mt(0),hor:new Mt(0),thick:0};let n=t.look==="mars"?ko.mars:t.look==="venus"?ko.venus:t.look==="titan"?ko.titan:t.look==="pluto"||t.look==="triton"?ko.pluto:ko.earthlike;return{top:new Mt(n[0]),hor:new Mt(n[1]),thick:t.look==="pluto"||t.look==="triton"?.25:Math.min(1,.5+t.atm)}}sky(){let t=this.skyColors();this.skyC=t,this.skyMat=new Pe({side:Ue,depthWrite:!1,uniforms:{top:{value:t.top.clone()},hor:{value:t.hor.clone()},sunDir:{value:new F(0,1,0)},night:{value:0},thick:{value:t.thick},flash:{value:0},sunR:{value:.0047},atm:{value:1}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 top,hor,sunDir; uniform float night,thick,flash,sunR,atm; varying vec3 d;
      float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 n=normalize(d); float y=max(n.y,0.);
        vec3 col=mix(hor,top,pow(y,.55))*atm; float s=max(dot(n,sunDir),0.);
        col+=hor*pow(s,8.)*.35*thick;
        float dusk=(1.-smoothstep(0.,.35,abs(sunDir.y)))*pow(1.-y,3.)*pow(s*.5+.5,3.);
        col=mix(col,vec3(1.,.45,.2),dusk*thick*.8);
        col*=1.-night*.94;
        float vis=max(night, 1.-smoothstep(0.,.35,thick));
        vec3 cell=floor(n*260.); float st=step(.9975,h(cell)); col+=vec3(st*(.4+.6*h(cell+1.)))*vis;
        col+=vec3(1.,.95,.85)*(smoothstep(cos(sunR*1.25),cos(sunR),s)*3.+pow(s,900.)*.6);
        col+=flash*vec3(.5,.55,.7);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),this.dome=new qt(new Qe(5e3,32,16),this.skyMat),this.dome.renderOrder=-10,this.scene.add(this.dome);let e=t.thick>0?Math.min(8e-4,3e-5+5e-5*Math.min(12,this.body.atm))*(this.body.cls==="gas"?8:1):0;this.fogBase=e,this.scene.fog=e?new Xr(t.hor.clone(),e):null,this.skyObjs=new Map}setFrame(t,e){let n,s;if(e){let o=ln(e,t);n=zo([e[0]-t[0]*o,e[1]-t[1]*o,e[2]-t[2]*o]),s=Mp(t,n)}else s=[-t[0]*t[1],1-t[1]*t[1],-t[2]*t[1]],Math.hypot(...s)<1e-6&&(s=[0,0,1]),s=zo(s),n=Mp(s,t);let r=this.T.R;this.F={a:t,e:n,n:s,C:[t[0]*r,t[1]*r,t[2]*r]},this.ST.setFrame(this.F.C,n,s,t)}toPlanet(t,e,n){let s=this.F;return[s.C[0]+s.e[0]*t+s.a[0]*e-s.n[0]*n,s.C[1]+s.e[1]*t+s.a[1]*e-s.n[1]*n,s.C[2]+s.e[2]*t+s.a[2]*e-s.n[2]*n]}dirAt(t,e){let n=this.F;return zo([n.C[0]+n.e[0]*t-n.n[0]*e,n.C[1]+n.e[1]*t-n.n[1]*e,n.C[2]+n.e[2]*t-n.n[2]*e])}localOf(t){let e=this.F,n=this.T.R,s=[t[0]*n-e.C[0],t[1]*n-e.C[1],t[2]*n-e.C[2]];return[ln(e.e,s),-ln(e.n,s)]}coords(){let t=this.F.a;return[Math.asin(t[1]),Math.atan2(-t[2],t[0])]}placeStart(){let t=this.spawn();this.pos.set(t[0],this.groundY(t[0],t[1])+1.7,t[1])}goto(t,e){this.setFrame([Math.cos(t)*Math.cos(e),Math.sin(t),-Math.cos(t)*Math.sin(e)],null),this.vel.set(0,0,0),this.buildWindow(),this.placeStart()}rebase(t){let e=this.pos,n=this.vel,s=this.F,r=this.T.R,o=this.toPlanet(e.x,e.y,e.z),a=Math.hypot(...o),l=o.map(d=>d/a),c=[s.e[0]*n.x+s.a[0]*n.y-s.n[0]*n.z,s.e[1]*n.x+s.a[1]*n.y-s.n[1]*n.z,s.e[2]*n.x+s.a[2]*n.y-s.n[2]*n.z];this.setFrame(l,s.e);let h=this.F;e.set(0,a-r,0),n.set(ln(h.e,c),ln(h.a,c),-ln(h.n,c)),this.rbT=0,t?(this.buildWindow(),e.y=Math.max(e.y,this.groundY(0,0)+1.7)):this.winActive&&this.clearWindow()}clearWindow(){this.winActive=!1;for(let t of[this.ground3,this.waterMesh,this.lavaMesh,this.grass])t&&(this.scene.remove(t),t.geometry?.dispose());this.ground3=this.waterMesh=this.lavaMesh=this.grass=null;for(let t of this.objects)this.scene.remove(t.mesh);for(let t of[this.people,this.zombies,this.machines,this.structures,this.floaters,this.effects])for(let e of t)this.scene.remove(e.mesh);this.objects=[],this.people=[],this.zombies=[],this.machines=[],this.structures=[],this.floaters=[],this.effects=[],this.h=this.water=this.lava=null,this.campfire=null,this.village=null,this.fx.list=[],this.glowFx.list=[]}buildWindow(){this.clearWindow(),this.winActive=!0;let t=this.T,e=this.F,n=t.R,s=this.body,r=this.h=new Float32Array(ot*ot),o=this.sy=new Float32Array(ot*ot),a=this.wcol=new Float32Array(ot*ot*3),l=new Uint8Array(ot*ot);this.burn=new Float32Array(ot*ot),this.rocky=new Float32Array(ot*ot),this.frost=new Float32Array(ot*ot),this.lheat=new Float32Array(ot*ot);let c=1e9,h=-1e9;for(let x=0;x<ot;x++)for(let f=0;f<ot;f++){let g=x*ot+f,v=this.dirAt(f*me-Vt+me/2,x*me-Vt+me/2),S=t.sample(v[0],v[1],v[2]),M=n+S.h,A=(v[0]*M-e.C[0])*e.a[0]+(v[1]*M-e.C[1])*e.a[1]+(v[2]*M-e.C[2])*e.a[2];r[g]=A+.2,c=Math.min(c,r[g]),h=Math.max(h,r[g]),o[g]=(v[0]*n-e.C[0])*e.a[0]+(v[1]*n-e.C[1])*e.a[1]+(v[2]*n-e.C[2])*e.a[2]+.2,a[g*3]=S.col[0]/255,a[g*3+1]=S.col[1]/255,a[g*3+2]=S.col[2]/255,l[g]=S.ocean?1:0}this.applyMods(!0);let d=new zi((ot-1)*me,(ot-1)*me,ot-1,ot-1);if(d.rotateX(-Math.PI/2),d.setAttribute("color",new re(new Float32Array(ot*ot*3),3)),this.ground3=new qt(d,new Fe({vertexColors:!0,roughness:s.look==="europa"?.45:.95})),this.ground3.receiveShadow=!0,this.scene.add(this.ground3),this.refreshTerrain(),this.water=new Bo(ot,me,r,{damp:.996}),this.lava=new Bo(ot,me,r,{damp:.5,gain:1.2}),t.hasSea)for(let x=0;x<ot*ot;x++)l[x]&&(this.water.d[x]=Math.max(0,o[x]-r[x]));if(this.molten=s.T>1e3,this.molten||s.look==="io"){let x=c+(h-c)*(this.molten?.35:.2);for(let f=0;f<ot*ot;f++)r[f]<x&&(this.lava.d[f]=x-r[f],this.lheat[f]=1)}this.waterMesh=this.liquidMesh(this.liquidKind==="methane"?{roughness:.08,metalness:.3}:{roughness:.06,metalness:.15}),this.lavaMesh=this.liquidMesh({}),this.lavaMesh.material=new Sn({vertexColors:!0,transparent:!0});let[u,p]=this.coords();this.biome=Sp(s,u,p,t.sampler),this.village=null;let m=s.civ;if(m?.sites){let x=null,f=1e12;for(let g of m.sites){let v=[Math.cos(g.lat*Math.PI/180)*Math.cos(g.lon*Math.PI/180),Math.sin(g.lat*Math.PI/180),-Math.cos(g.lat*Math.PI/180)*Math.sin(g.lon*Math.PI/180)],[S,M]=this.localOf(v),A=Math.hypot(S,M);A<f&&(f=A,x={x:S,z:M,r:80})}x&&Math.abs(x.x)<Vt-80&&Math.abs(x.z)<Vt-80&&(this.village=x)}this.populate(),this.settlement(),this.extras()}applyMods(t){if(!this.mods.length)return;let e=this.T.R;for(let n of this.mods){let[s,r]=this.localOf(n.d);Math.abs(s)>Vt+n.r||Math.abs(r)>Vt+n.r||(n.k==="burn"?this.burnGround({x:s,z:r},n.r,n.a,!0):this.deform({x:s,z:r},n.a,n.r,!0))}}logMod(t,e,n,s){let r=this.dirAt(e.x,e.z),o=this.T.R,a=this.mods;for(let l=a.length-1;l>=Math.max(0,a.length-3);l--){let c=a[l];if(c.k===t&&Math.hypot(c.d[0]-r[0],c.d[1]-r[1],c.d[2]-r[2])*o<2){c.a=en(c.a+s,-40,40);return}}a.push({d:r,k:t,r:n,a:s}),a.length>400&&a.shift()}liquidMesh(t){let e=this.ground3.geometry.clone();e.setAttribute("color",new re(new Float32Array(ot*ot*4),4));let n=new qt(e,new Fe({vertexColors:!0,transparent:!0,...t}));return n.frustumCulled=!1,this.scene.add(n),n}refreshTerrain(){let t=this.ground3.geometry.attributes.position,e=this.ground3.geometry.attributes.color,n=new Mt,s=new Mt(1840916),r=new Mt(3879472),o=new Mt(15134968),a=this.wcol;for(let l=0;l<ot*ot;l++){t.setY(l,this.h[l]);let c=.93+l*7919%101/101*.14;n.setRGB(a[l*3]*c,a[l*3+1]*c,a[l*3+2]*c),this.rocky[l]&&n.lerp(r,this.rocky[l]),this.frost[l]&&n.lerp(o,Math.min(1,this.frost[l])),this.burn[l]&&n.lerp(s,Math.min(.85,this.burn[l])),e.setXYZ(l,n.r,n.g,n.b)}t.needsUpdate=e.needsUpdate=!0,this.ground3.geometry.computeVertexNormals(),this.terrainDirty=!1}refreshLiquid(t,e,n){let s=t.geometry.attributes.position,r=t.geometry.attributes.color,o=e.d,a=this.h,l=this.time,c=!1;for(let h=0;h<ot*ot;h++){let d=o[h],u=h%ot,p=h/ot|0;if(d>.03){c=!0;let m=n==="lava"?Math.sin(l*.8+u*.9+p*1.3)*.04:(Math.sin(l*2.1+u*.8+p*.35)+Math.sin(l*1.5-p*.9+u*.2))*Math.min(.07,d*.05);if(s.setY(h,a[h]+d+m),n==="lava"){let x=en(this.lheat[h]||0,.15,1),f=.5+.5*Math.sin(u*1.7+l)*Math.sin(p*1.3-l*.7);r.setXYZW(h,.25+x*.75+f*.08,.02+x*x*.5+f*.05,.01+x*x*x*.08,1)}else{let x=Math.min(1,d/7),f=Math.min(1,Math.max(0,Math.hypot(e.vx[h],e.vz[h])-3.5)/6);n==="methane"?r.setXYZW(h,.16-x*.1,.09-x*.06,.02,.7+x*.25):r.setXYZW(h,.09-x*.08+f*.7,.38-x*.28+f*.55,.5-x*.2+f*.45,Math.min(.9,.45+x*.5+f*.4))}}else{let m=-1e9;u>0&&o[h-1]>.03&&(m=Math.max(m,a[h-1]+o[h-1])),u<ot-1&&o[h+1]>.03&&(m=Math.max(m,a[h+1]+o[h+1])),p>0&&o[h-ot]>.03&&(m=Math.max(m,a[h-ot]+o[h-ot])),p<ot-1&&o[h+ot]>.03&&(m=Math.max(m,a[h+ot]+o[h+ot])),s.setY(h,m>-1e8?Math.min(m,a[h]-.05):a[h]-1),r.setXYZW(h,n==="lava"?.6:.2,n==="lava"?.1:.45,n==="lava"?0:.55,m>-1e8?.5:0)}}t.visible=c,c&&(s.needsUpdate=r.needsUpdate=!0,t.geometry.computeVertexNormals())}idx(t,e){return en(Math.floor((e+Vt)/me),0,ot-1)*ot+en(Math.floor((t+Vt)/me),0,ot-1)}ground(t,e){return this.groundY(t,e)}groundY(t,e){if(this.gas)return Math.hypot(t,e)<58?0:-1e9;if(this.h&&Math.abs(t)<Vt-3&&Math.abs(e)<Vt-3){let o=en((t+Vt)/me-.5,0,ot-1.001),a=en((e+Vt)/me-.5,0,ot-1.001),l=o|0,c=a|0,h=o-l,d=a-c,u=this.h,p=c*ot+l;return(u[p]*(1-h)+u[p+1]*h)*(1-d)+(u[p+ot]*(1-h)+u[p+ot+1]*h)*d}let n=this.dirAt(t,e),s=this.F,r=this.T.R+this.T.sample(n[0],n[1],n[2]).h;return(n[0]*r-s.C[0])*s.a[0]+(n[1]*r-s.C[1])*s.a[1]+(n[2]*r-s.C[2])*s.a[2]}depth(t,e){if(this.water&&Math.abs(t)<Vt-3&&Math.abs(e)<Vt-3)return this.water.d[this.idx(t,e)];if(this.T?.hasSea){let n=this.dirAt(t,e),s=this.T.sample(n[0],n[1],n[2]);return s.ocean?Math.max(0,-s.h):0}return 0}lavaAt(t,e){return this.lava&&Math.abs(t)<Vt&&Math.abs(e)<Vt?this.lava.d[this.idx(t,e)]:0}add(t,e,n,s,r,o={}){let a=dc(t);a.position.set(e,this.ground(e,n)-.1,n),a.rotation.y=o.ry??Math.random()*6.28,this.scene.add(a);let l={mesh:a,x:e,z:n,kind:s,r,burning:0,hp:1,...o};return this.objects.push(l),l}removeObj(t){t.key&&!this.cut.has(t.key)&&(this.cut.add(t.key),this.body.cut.push(t.key),this.body.cut.length>4e3&&this.body.cut.shift()),this.scene.remove(t.mesh);let e=this.objects.indexOf(t);e>=0&&this.objects.splice(e,1)}hasTown(){return!!(this.village&&this.body.civ)}stateKey(){let t=this.body.civ;return(t?t.era:0)+":"+(t?.colony?t.stage:"n")+":"+(this.village?1:0)}populate(){let t=this.T,e=this.F,n=t.R,s=n/32,r=this.body,o=new Set,a=[];for(let l=-Vt+7;l<Vt;l+=14)for(let c=-Vt+7;c<Vt;c+=14){let h=this.dirAt(c,l),d=Math.floor(h[0]*s),u=Math.floor(h[1]*s),p=Math.floor(h[2]*s),m=d+","+u+","+p;if(o.has(m))continue;o.add(m);let x=$i(Math.imul(d,73856093)^Math.imul(u,19349663)^Math.imul(p,83492791)^(r.seed|0)|0),f=zo([(d+.5)/s,(u+.5)/s,(p+.5)/s]),g=Sp(r,Math.asin(f[1]),Math.atan2(-f[2],f[0]),t.sampler),v=mu[g.id]||mu.barren,S=pe(f[0]*n/300,f[1]*n/300,f[2]*n/300,5,3),M=Math.abs(c)<120&&Math.abs(l)<120,A=(T,y,w)=>{let P=Math.floor(T+x());for(let C=0;C<P;C++){let D=zo([(d+x())/s,(u+x())/s,(p+x())/s]),L=x()*1e9|0,[B,I]=this.localOf(D),z=m+w+C;Math.abs(B)>Vt-6||Math.abs(I)>Vt-6||this.cut.has(z)||this.depth(B,I)>.15||this.lavaAt(B,I)>.1||y(B,I,z,$i(L))}};if(v[4].length&&A(v[5]/230*2*(S<.45?.3:1.3),(T,y,w,P)=>this.add(hu(v[4][Math.floor(P()*v[4].length)],P),T,y,"tree",1,{key:w}),"t"),A(g.id==="barren"||g.id==="mars"?.8:.3,(T,y,w,P)=>this.add(uu(v[6],P),T,y,"rock",1.3,{key:w}),"r"),A(.06,(T,y,w,P)=>this.add(hp(P),T,y,"ore",1.6,{key:w}),"o"),v[7]&&A(.2,(T,y,w,P)=>this.add(up(v[7],P),T,y,"rock",1.2,{key:w}),"c"),v[3]){M&&(g.id==="forest"||g.id==="tropic")&&A(1.2,(y,w,P,C)=>{let D=new kt;Z(D,"cyl",4160818,.04,.4,.04,0,.2),Z(D,"ico",[16767291,16739226,16777215,11570431][Math.floor(C()*4)],.2,.12,.2,0,.45),this.add(D,y,w,"flower",.2,{key:P})},"f");let T=g.id==="desert"?M?8:1:M?60:5;for(let y=0;y<T;y++){let w=c+(x()-.5)*14,P=l+(x()-.5)*14;Math.abs(w)<Vt-4&&Math.abs(P)<Vt-4&&this.depth(w,P)<.05&&a.push([w,P,x(),x()])}this.grassColor=v[3]}}if(a.length){let l=new de,c=[];for(let p=0;p<5;p++){let m=p*1.26,x=Math.cos(m)*.18,f=Math.sin(m)*.18,g=[x*2.1,.45+p%3*.14,f*2.1];c.push(x-.05,0,f,x+.05,0,f,...g,x+.05,0,f,x-.05,0,f,...g)}l.setAttribute("position",new le(c,3)),l.computeVertexNormals();let h=l.attributes.normal;for(let p=0;p<h.count;p++)h.setXYZ(p,0,1,0);let d=Math.min(9e3,a.length);this.grass=new Kr(l,new Fe({color:this.grassColor,roughness:1}),d),this.grassPos=[];let u=new Re;for(let p=0;p<d;p++){let[m,x,f,g]=a[p];u.position.set(m,this.groundY(m,x)-.03,x),u.rotation.y=f*6,u.scale.setScalar(.7+g*.8),u.updateMatrix(),this.grass.setMatrixAt(p,u.matrix),this.grassPos.push([m,x])}this.grass.receiveShadow=!0,this.grass.frustumCulled=!1,this.scene.add(this.grass)}}clearGrass(t,e,n){if(!this.grass)return;let s=new Kt().makeScale(0,0,0),r=!1;for(let o=0;o<this.grassPos.length;o++){let a=this.grassPos[o];a&&(a[0]-t)**2+(a[1]-e)**2<n*n&&(this.grass.setMatrixAt(o,s),this.grassPos[o]=null,r=!0)}r&&(this.grass.instanceMatrix.needsUpdate=!0)}gasStation(){let t=new kt;Z(t,"cyl",9213604,116,3,116,0,-1.5,0),Z(t,"cyl",2830909,80,8,80,0,-7,0),Z(t,"cone",5989490,60,30,60,0,-26,0).rotation.x=Math.PI;for(let n=0;n<48;n++){let s=n/48*6.283;Z(t,"box",14263850,.3,1.4,.3,Math.cos(s)*56,.7,Math.sin(s)*56),Z(t,"box",14263850,7.5,.15,.15,Math.cos(s)*55.8,1.4,Math.sin(s)*55.8).rotation.y=-s+Math.PI/2}for(let[n,s]of[[-28,-22],[22,-34],[34,18]])Z(t,"dome",12575999,17,17,17,n,0,s,{transparent:!0,opacity:.5});this.scene.add(dc(t));let e=fr(this.body);this.clouds=[];for(let n=0;n<4;n++){let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d"),o=r.createImageData(256,256);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let d=h/256*6.283,u=c/256*6.283,p=pe(Math.cos(d)*2+5,Math.sin(d)*2+Math.cos(u)*2,Math.sin(u)*3.5,n*13+3,5),m=(c*256+h)*4,x=.65+p*.7-n*.08;o.data[m]=e[0]*255*x,o.data[m+1]=e[1]*255*x,o.data[m+2]=e[2]*255*x,o.data[m+3]=en((p-.4)*900+n*60,0,255)}r.putImageData(o,0,0);let a=new xi(s);a.wrapS=a.wrapT=Ui,a.repeat.set(5,5),a.colorSpace=ze;let l=new qt(new zi(9e3,9e3),new Sn({map:a,transparent:!0,depthWrite:!1,fog:!1}));l.rotation.x=-Math.PI/2,l.position.y=-70-n*55,l.renderOrder=4-n,this.scene.add(l),this.clouds.push(l)}}settlement(){for(let h of this.structures)this.scene.remove(h.mesh);for(let h of this.machines)this.scene.remove(h.mesh);this.objects=this.objects.filter(h=>!h.built||(this.scene.remove(h.mesh),!1)),this.structures=[],this.machines=[];for(let h of this.people)this.scene.remove(h.mesh);this.people=[];let t=this.body,e=t.civ,n=$i(t.seed+5);this.builtKey=this.stateKey();let s=this.village;if(!s||!e)return;this.clearAround(s.x,s.z,85);let r=(h,d,u,p,m,x=0)=>{let f=s.x+d,g=s.z+u;if(t.cls==="gas"&&(f=d*.7,g=u*.7-20),this.depth(f,g)>.5)return null;let S=this.add(h,f,g,p,m,{ry:x,built:!0});return this.clearGrass(f,g,m+2),S},o=e.era;if(e.colony){r(du(n),0,-8,"house",16);let h=e.stage>=2?Math.min(12,Math.floor(e.pop/400)+2):0;for(let u=0;u<h;u++){let p=u/Math.max(1,h)*6.283;r(uc(Math.min(8,Math.max(6,o)),n),Math.cos(p)*42,Math.sin(p)*42-8,"house",6,-p)}for(let u=0;u<1+e.stage;u++)this.machine(fu(),s.x-20+u*14,s.z+28,"rover");e.stage>=3&&this.machine(pu(),s.x-65,s.z-60,"terraformer");let d=Math.round(en(3+Math.log10(e.pop+1)*4,3,30));for(let u=0;u<d;u++)this.person(s.x+(n()-.5)*40,s.z+12+n()*24,t.atm<.5,o);return}let a=[];for(let h=1;h<=3;h++)for(let d=0;d<h*6;d++){let u=d/(h*6)*6.283+h*.4,p=o<=2?15:o===3?21:19;a.push([Math.cos(u)*h*p,Math.sin(u)*h*p,Math.atan2(-Math.cos(u),-Math.sin(u))])}let l=[0,8,12,9,12,12,13,12,13][o];for(let h=0;h<l;h++){let[d,u,p]=a[h];r(uc(o,n),d,u,"house",o<=2?3.5:6,p)}if(o===1||o===2){let h=new kt;for(let u=0;u<8;u++)Z(h,"ico",6709336,.5,.4,.5,Math.cos(u*.785),.15,Math.sin(u*.785));let d=r(h,0,0,"fire",1.5);d&&(this.campfire=d)}if(o===3){r(dp(),0,-62,"house",14);for(let h=0;h<40;h++){let d=h/40*6.283;Math.abs(d-Math.PI/2)<.25||r(fp(),Math.cos(d)*52,Math.sin(d)*52,"house",3,-d+Math.PI/2)}}if(o>=4){r(pp(),-55,-28,"house",9,.5);for(let h=0;h<3;h++)this.machine(mp(o),s.x+52+h*3,s.z-30+h*22,"drill");for(let h=0;h<(o>=6?2:3);h++)this.machine(xp(),0,0,"plane",{a:h*2.1,rad:130+h*55,alt:75+h*18})}if(o>=5){r(vp(),46,-46,"house",2);for(let h=0;h<7;h++)this.machine(gp(n,o>=7),0,0,o>=7?"flycar":"car",{a:h*.9,rad:o>=7?25+h*8:66,alt:10+h*2.4});if(o<7){let h=new qt(new ds(62,70,64),new Fe({color:3356220,roughness:1}));h.rotation.x=-Math.PI/2,h.position.set(s.x,this.ground(s.x,s.z)+.4,s.z),this.scene.add(h),this.structures.push({mesh:h})}}if(o>=6){r(_p(),70,52,"house",8);let h=yp();this.machine(h,s.x+70,s.z+52,"rocket",{alt:0,t:6})}if(o>=7){for(let h=0;h<3;h++)this.machine(fu(),s.x-30+h*25,s.z+75,"rover");r(du(n),-80,50,"house",16)}o>=8&&this.machine(pu(),s.x-65,s.z-60,"terraformer");let c=Math.round(en(4+Math.log10(e.pop)*3,4,34));for(let h=0;h<c;h++)this.person(s.x+(n()-.5)*50,s.z+(n()-.5)*50+(t.cls==="gas"?25:0),t.atm<.1,o)}machine(t,e,n,s,r={}){this.body.cls==="gas"&&s!=="plane"&&s!=="flycar"&&(e*=.6,n*=.6);let o=["terraformer","drill"].includes(s)?t:dc(t);s==="rocket"&&(o.userData.flame=o.children.find(a=>a.material!==bp&&a.material.emissive?.getHex()===16742938)),o.position.set(e,this.ground(e,n),n),this.scene.add(o),this.machines.push({mesh:o,type:s,x:e,z:n,t:0,...r})}person(t,e,n,s,r=!1){let o=lp(en(s,1,8),Math.random,n&&!r,r);o.position.set(t,this.ground(t,e),e),this.scene.add(o);let a={mesh:o,x:t,z:e,suit:n,era:s,zombie:r,task:null,wait:Math.random()*2,sick:!1,dead:0,phase:Math.random()*9};return this.objects.length&&(this.pushOut(a),o.position.set(a.x,this.ground(a.x,a.z),a.z)),(r?this.zombies:this.people).push(a),a}extras(){if(!this.gas)for(let t=0;t<5;t++){let e=(this.rnd,0+8+(Math.random()-.5)*40),n=-10+(Math.random()-.5)*40;this.floater(e,this.groundY(e,n)+6,n)}}floater(t,e,n,s=0,r=0,o=0){let a=new kt,l=Math.floor(Math.random()*3),c=.7;if(l===0)Z(a,"sph",15221050,1.4,1.4,1.4),Z(a,"cyl",16053492,1.43,.3,1.43);else if(l===1)Z(a,"cyl",10185530,1.1,1.4,1.1),Z(a,"cyl",4869975,1.16,.14,1.16,0,.45),Z(a,"cyl",4869975,1.16,.14,1.16,0,-.45);else{c=.8,Z(a,"sph",16765471,1.6,1.2,1.9),Z(a,"sph",16765471,.95,.95,.95,0,.85,.6),Z(a,"cone",16742938,.4,.5,.3,0,.8,1.2).rotation.x=Math.PI/2;for(let d of[-1,1])Z(a,"sph",1381658,.14,.14,.14,d*.25,1.05,1)}let h=dc(a);h.position.set(t,e,n),this.scene.add(h),this.floaters.push({mesh:h,r:c,vel:new F(s,r,o),type:l}),this.floaters.length>60&&this.scene.remove(this.floaters.shift().mesh)}spawn(){let t=this.village?this.village.x:0,e=this.village?this.village.z+95:14;for(let n=0;n<200;n+=8)for(let s=0;s<6.2;s+=.5){let r=t+Math.sin(s)*n,o=e+Math.cos(s)*n;if(Math.abs(r)<Vt-10&&Math.abs(o)<Vt-10&&this.depth(r,o)<.2&&this.lavaAt(r,o)<.1)return this.clearAround(r,o,6),[r,o]}return[0,14]}clearAround(t,e,n){for(let s of[...this.objects])!s.built&&Math.hypot(s.x-t,s.z-e)<n&&this.removeObj(s)}aim(){let t=new F(0,0,-1).applyEuler(this.camera.rotation),e=this.pos.clone();for(let n=0;n<400;n+=1){e.copy(this.pos).addScaledVector(t,n);let s=this.ground(e.x,e.z);if(e.y<=Math.max(s,s+this.depth(e.x,e.z)))return e}return this.pos.clone().addScaledVector(t,40)}use(t,e=.1){let n=this.aim(),s=this.body.civ,r=this.body.cls==="gas";if(t==="water"&&!r){if(!this.water)return;this.wstate==="liquid"?(this.pour(this.water,n,22*e),this.fx.emit(n.x,n.y+7,n.z,{color:this.liquidKind==="methane"?12618296:7323647,size:.8,life:.5,gravity:25,spread:2,n:8,area:5})):this.wstate==="ice"?(this.frostAt(n,5*e*10),this.fx.emit(n.x,n.y+3,n.z,{color:15398655,size:.4,life:.8,gravity:4,spread:1.5,n:6,area:4}),Math.random()<e*2&&this.game.notify("Water freezes instantly: it is "+Math.round(this.body.T-273)+" \xB0C")):(this.fx.emit(n.x,n.y+1,n.z,{v:[0,6,0],color:15921906,size:3,life:1.8,spread:2,n:4,area:3,alpha:.5}),Math.random()<e*2&&this.game.notify(this.body.atm<.006?"In a vacuum water evaporates instantly":"Too hot: the water evaporates"))}else if(t==="lava"&&!r){if(!this.lava)return;this.pour(this.lava,n,7*e),this.glowFx.emit(n.x,n.y+6,n.z,{color:16742936,size:1.2,life:.5,gravity:20,spread:2,n:6,area:4}),this.scar(.0015*e*10,.001*e*10)}else if(t==="dig"&&!r)this.deform(n,-9*e,9);else if(t==="raise"&&!r)this.deform(n,9*e,9);else if(t==="lightning")this.body.atm<.05?this.game.notify("There is no lightning without an atmosphere"):this.lightning(n);else if(t==="meteor")this.meteor(n);else if(t==="fire")this.ignite(n,6);else if(t==="ball"){let o=new F(0,0,-1).applyEuler(this.camera.rotation);this.floater(this.pos.x+o.x*2,this.pos.y+o.y*2,this.pos.z+o.z*2,o.x*22,o.y*22+4,o.z*22)}else if(t==="plant"&&!r){let o=mu[this.biome.id][4];this.depth(n.x,n.z)<.3&&(this.add(hu(o[0]?o[Math.floor(Math.random()*o.length)]:"alien",Math.random),n.x,n.z,"tree",1),this.fx.emit(n.x,n.y+1,n.z,{color:9363551,size:.5,n:25,spread:3,life:.8}))}else if(t==="epidemic")if(s){rc(this.body),this.game.notify("An epidemic has broken out!"),this.fx.emit(n.x,n.y+3,n.z,{color:8831804,size:3,n:90,spread:5,life:3,alpha:.5});let o=0;for(let a of this.people)!a.suit&&o++%3===0&&this.infect(a)}else this.game.notify("Nobody here to get sick");else if(t==="zombie")if(s){oc(this.body),this.game.notify("The zombie apocalypse has begun!");for(let o=0;o<6;o++)this.person(n.x+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,!1,s.era,!0);this.fx.emit(n.x,n.y+1,n.z,{color:5208626,size:2,n:60,spread:4,life:1.5})}else this.game.notify("There is nobody to turn here")}scar(t,e=0){let n=this.body;n.scorch=Math.min(1,n.scorch+t),n.lava=Math.min(1,n.lava+e),this.scarred=!0}pour(t,e,n){let s=Math.floor((e.x+Vt)/me),r=Math.floor((e.z+Vt)/me);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=s+a,c=r+o;l>=0&&c>=0&&l<ot&&c<ot&&(t.d[c*ot+l]+=n/(1+Math.abs(a)+Math.abs(o)),t===this.lava&&(this.lheat[c*ot+l]=1))}}deform(t,e,n,s){if(!this.h)return;s||this.logMod(e<0?"dig":"raise",t,n,e);let r=Math.ceil(n/me),o=Math.floor((t.x+Vt)/me),a=Math.floor((t.z+Vt)/me);for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let h=o+c,d=a+l,u=Math.hypot(c,l)/r;h<0||d<0||h>=ot||d>=ot||u>1||(this.h[d*ot+h]=en(this.h[d*ot+h]+e*(1-u*u),-40,60))}this.terrainDirty=!0;for(let l of this.objects)Math.hypot(l.x-t.x,l.z-t.z)<n+2&&(l.mesh.position.y=this.ground(l.x,l.z)-.1)}burnGround(t,e,n=.8,s){if(this.h){s||this.logMod("burn",t,e,n);for(let r=0;r<ot;r++)for(let o=0;o<ot;o++){let a=Math.hypot(o*me-Vt+2-t.x,r*me-Vt+2-t.z);a<e&&(this.burn[r*ot+o]=Math.min(1,this.burn[r*ot+o]+n*(1-a/e)))}this.terrainDirty=!0,this.clearGrass(t.x,t.z,e*.7)}}frostAt(t,e){if(this.h){for(let n=0;n<ot;n++)for(let s=0;s<ot;s++){let r=Math.hypot(s*me-Vt+2-t.x,n*me-Vt+2-t.z);r<7&&(this.frost[n*ot+s]=Math.min(1,this.frost[n*ot+s]+e*.04*(1-r/7)))}this.terrainDirty=!0}}ignite(t,e){if(!this.oxy)return this.glowFx.emit(t.x,this.ground(t.x,t.z)+1,t.z,{color:16747040,size:1,n:6,spread:1.5,life:.4}),!1;let n=!1;for(let s of this.objects)(s.kind==="tree"||s.kind==="house"||s.kind==="flower")&&!s.burning&&Math.hypot(s.x-t.x,s.z-t.z)<e+s.r&&(s.burning=.001,n=!0);return this.burnGround(t,e,.5),this.glowFx.emit(t.x,this.ground(t.x,t.z)+1,t.z,{v:[0,3,0],color:16747040,size:1.6,n:30,spread:2,life:.9,area:e}),n}blast(t,e){for(let n of[...this.people,...this.zombies])Math.hypot(n.x-t.x,n.z-t.z)<e&&this.kill(n);for(let n of this.floaters){let s=n.mesh.position.clone().sub(t),r=s.length();r<e*3&&(n.vel.addScaledVector(s.normalize(),(e*3-r)*1.4).y+=8)}}lightning(t){let e=[],n=t.x+(Math.random()-.5)*30,s=t.z+(Math.random()-.5)*30;for(let a=0;a<=14;a++){let l=a/14,c=t.y+(1-l)*150,h=a===14?0:6;e.push(new F(n+(t.x-n)*l+(Math.random()-.5)*h,c,s+(t.z-s)*l+(Math.random()-.5)*h))}let r=new kt,o=new Sn({color:14674431,fog:!1});for(let a=0;a<14;a++){let l=e[a],c=e[a+1],h=l.distanceTo(c),d=new qt(new Wn(.18,.3,h,5),o);d.position.copy(l).add(c).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new F(0,1,0),c.clone().sub(l).normalize()),r.add(d)}this.scene.add(r),this.effects.push({mesh:r,t:.22}),this.flash=1,this.flashLight.position.copy(t).y+=8,this.glowFx.emit(t.x,t.y+.5,t.z,{color:12375295,size:.7,n:60,spread:9,gravity:14,life:.7}),this.ignite(t,3),this.blast(t,4.5)}meteor(t){let e=new kt;Z(e,"dod",4863018,4,4,4),Z(e,"ico",16742936,3,3,3,0,0,0,{emissive:16734720,emissiveIntensity:1.4,transparent:!0,opacity:.7}).position.set(-.5,.5,0),e.position.set(t.x-90,t.y+200,t.z-60),this.scene.add(e),this.effects.push({mesh:e,t:1.6,total:1.6,from:e.position.clone(),to:t.clone(),meteor:!0})}explode(t){if(this.flash=1,this.flashLight.position.copy(t).y+=10,this.glowFx.emit(t.x,t.y+1,t.z,{v:[0,10,0],color:16752688,size:5,n:160,spread:18,gravity:12,life:1.4}),this.fx.emit(t.x,t.y+2,t.z,{v:[0,7,0],color:5523518,size:9,n:90,spread:7,life:4,alpha:.7}),this.h){if(this.depth(t.x,t.z)>.5){this.fx.emit(t.x,t.y+1,t.z,{v:[0,18,0],color:12576511,size:2,n:220,spread:11,gravity:18,life:2.4});let e=this.water.d;for(let n=0;n<ot;n++)for(let s=0;s<ot;s++){let r=Math.hypot(s*me-Vt+2-t.x,n*me-Vt+2-t.z),o=n*ot+s;e[o]>.2&&(r<12?e[o]*=.2:r<24&&(e[o]+=7*(1-Math.abs(r-18)/6)))}}this.deform(t,-7,14),this.burnGround(t,30,.9)}for(let e of[...this.objects]){let n=Math.hypot(e.x-t.x,e.z-t.z);n<15?this.removeObj(e):n<34&&e.kind!=="rock"&&(e.burning=e.burning||.001)}this.blast(t,24),this.scar(.012,.004),this.body.civ&&(this.body.civ.pop*=.985),this.pos.distanceTo(t)<40&&(this.vel.addScaledVector(this.pos.clone().sub(t).normalize(),25).y+=10)}kill(t){t.dead||(t.dead=.001,!t.zombie&&this.body.civ&&(this.body.civ.pop*=1-.008))}infect(t){t.sick||t.suit||(t.sick=6+Math.random()*18,t.mesh.traverse(e=>{e.isMesh&&e.scale.x>.3&&e.scale.y>.35&&(e.material=hc(9416266))}))}update(t){if(t=Math.min(t,.05),this.time+=t,this.rbT+=t,(this.winActive||this.gas)&&this.stateKey()!==this.builtKey&&this.settlement(),this.player(t),this.ST&&this.ST.update(this.toPlanet(this.pos.x,this.pos.y,this.pos.z),6),this.water){this.acc+=t;let e=0;for(;this.acc>1/30&&e++<2;)this.acc-=1/30,this.water.step(1/18,Math.max(2,this.g)),this.lava.step(1/18,Math.max(2,this.g)),this.react();this.acc=Math.min(this.acc,.1),this.frame=(this.frame||0)+1,this.frame%2===0?this.refreshLiquid(this.waterMesh,this.water,this.liquidKind):this.refreshLiquid(this.lavaMesh,this.lava,"lava"),this.terrainDirty&&this.frame%3===0&&this.refreshTerrain()}this.updateSky(t),(this.winActive||this.gas)&&(this.updateObjects(t),this.updatePeople(t),this.updateMachines(t),this.updateFloaters(t)),this.updateEffects(t),this.ambient(t),this.fx.update(t),this.glowFx.update(t)}react(){let t=this.water,e=this.lava;if(!e.active)return;let n=this.body.T,s=Math.max(0,1-n/400),r=this.molten?0:.0016*Math.max(.5,.5+2.2*(1-n/1400))*(1+3*s),o=n>373||this.body.atm<.006,a=this.lheat;for(let l=0;l<ot*ot;l++){let c=e.d[l];if(c<.02){a[l]=0;continue}let h=t.d[l],d=l%ot;if(h>.05){let u=Math.min(c,h);e.d[l]-=u,t.d[l]-=Math.min(h,u*1.3),this.h[l]+=u*.7,this.rocky[l]=1,this.terrainDirty=!0,a[l]=0,Math.random()<.25&&this.fx.emit(d*me-Vt+2,this.h[l]+1,(l/ot|0)*me-Vt+2,{v:[0,4,0],color:15265522,size:4,n:2,spread:1.5,life:2,alpha:.5});continue}if(a[l]<=0){let u=0;d>0&&(u=Math.max(u,a[l-1])),d<ot-1&&(u=Math.max(u,a[l+1])),l>=ot&&(u=Math.max(u,a[l-ot])),l<ot*ot-ot&&(u=Math.max(u,a[l+ot])),a[l]=u>0?u*.97:.6}this.burn[l]=Math.min(1,this.burn[l]+.004),a[l]-=r/(1+c*.5),a[l]<.28&&!this.molten&&(this.h[l]+=c*.8,e.d[l]=0,a[l]=0,this.rocky[l]=1,this.terrainDirty=!0,Math.random()<.3&&this.fx.emit(d*me-Vt+2,this.h[l]+.6,(l/ot|0)*me-Vt+2,{v:[0,2,0],color:10132126,size:2,n:1,spread:1,life:1.6,alpha:.4}))}if(o)for(let l=0;l<ot*ot;l++)t.d[l]>0&&!(this.T.hasSea&&this.wstate==="liquid")&&(t.d[l]=Math.max(0,t.d[l]-.004))}updateSky(t){let e=this.game.world,n=this.body,s=this.game.star(n),r=this.F,o=new Ie().setFromAxisAngle(new F(0,0,1),(n.tilt||0)*Math.PI/180).invert(),a=new Ie().setFromAxisAngle(new F(0,1,0),n.spin).invert(),l=v=>{let S=new F(v[0],v[1],v[2]).applyQuaternion(o).applyQuaternion(a),M=[S.x,S.y,S.z];return r?new F(ln(r.e,M),ln(r.a,M),-ln(r.n,M)):new F(S.x,S.y,-S.z)},c=new F(1,.3,.4).normalize(),h=149597870;if(s){let v=[s.pos[0]-n.pos[0],s.pos[1]-n.pos[1],s.pos[2]-n.pos[2]];h=Math.hypot(...v),c=l(v.map(S=>S/h)).normalize(),this.starR=s.r}this.sunLocal=c,this.skyMat.uniforms.sunDir.value.copy(c),this.skyMat.uniforms.sunR.value=Math.max(8e-5,(this.starR||696340)/h);let d=en((.12-c.y)/.3,0,1),u=this.skyC.thick;this.skyMat.uniforms.night.value=d;let p=this.gas?0:Math.max(0,this.pos.y-this.groundY(this.pos.x,this.pos.z)),m=Math.exp(-p/9e3);this.skyMat.uniforms.atm.value=m,this.skyMat.uniforms.thick.value=u*Math.max(.02,m),this.scene.fog&&(this.scene.fog.density=this.fogBase*m),this.flash=Math.max(0,this.flash-t*4),this.skyMat.uniforms.flash.value=this.flash*.7,this.flashLight.intensity=this.flash*400;let x=en(Math.pow(149597870/h,.6),.15,2.5);this.sun.position.copy(this.pos).addScaledVector(c,250),this.sun.target.position.copy(this.pos),this.sun.intensity=(1-d)*(u>.2?2.2:2.8)*(n.look==="titan"||n.look==="venus"?.55:1)*x,this.sun.color.setRGB(1,.93+Math.min(.05,c.y),.8+en(c.y,0,.18)),this.hemi.color.copy(u?this.skyC.hor:new Mt(6713480)),this.hemi.intensity=(.3+(1-d)*(u?.9:.35))*Math.min(1,x),this.scene.fog&&this.scene.fog.color.copy(this.skyC.hor).multiplyScalar(1-d*.94),this.dome.position.copy(this.camera.position);let f=[];for(let v of e.bodies){if(v===n||v.kind==="debris"||v.cls==="star")continue;let S=[v.pos[0]-n.pos[0],v.pos[1]-n.pos[1],v.pos[2]-n.pos[2]],M=Math.hypot(...S),A=Math.asin(Math.min(.9,v.r/M));A>.0016&&f.push([A,v,S,M])}f.sort((v,S)=>S[0]-v[0]);let g=new Set;for(let[v,S,M,A]of f.slice(0,5)){let T=this.skyObjs.get(S.id);if(!T){let w=this.game.views?.get(S.id)?.map;T=new qt(new Qe(1,40,24),new Pe({depthWrite:!1,depthTest:!1,uniforms:{map:{value:w||null},has:{value:w?1:0},sunDir:{value:new F}},vertexShader:"varying vec2 vUv; varying vec3 vN; void main(){ vUv=uv; vN=normalize(normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float has; uniform vec3 sunDir; varying vec2 vUv; varying vec3 vN; void main(){ vec3 c=mix(vec3(.6),texture2D(map,vUv).rgb,has); gl_FragColor=vec4(c*(max(dot(normalize(vN),sunDir),0.)*1.1+.015),1.); #include <colorspace_fragment>
}`})),T.renderOrder=-5,T.frustumCulled=!1,this.scene.add(T),this.skyObjs.set(S.id,T)}let y=l(M.map(w=>w/A));T.position.copy(this.camera.position).addScaledVector(y,3800),T.scale.setScalar(Math.sin(v)*3800),T.visible=!0,T.material.uniforms.sunDir.value.copy(c),g.add(S.id)}for(let[v,S]of this.skyObjs)g.has(v)||(S.visible=!1);this.clouds&&this.clouds.forEach((v,S)=>{v.material.map.offset.x=this.time*(.002+S*.0015)*(S%2?1:-1),v.material.color.setScalar(1-d*.85)})}updateObjects(t){for(let e=this.objects.length-1;e>=0;e--){let n=this.objects[e];if(n.falling){n.falling+=t,n.mesh.rotation.z=Math.min(1.5,n.falling*n.falling*1.6),n.falling>2&&this.removeObj(n);continue}if(n.grow!==void 0&&n.grow<1&&(n.grow=Math.min(1,n.grow+t/7),n.mesh.scale.y=.05+n.grow*.95),this.h&&this.oxy&&n.kind!=="rock"&&n.kind!=="ore"&&!n.burning&&this.lavaAt(n.x,n.z)>.15&&(n.burning=.001),this.h&&this.lavaAt(n.x,n.z)>2.5){this.removeObj(n);continue}if(n.burning){if(this.depth(n.x,n.z)>.6){n.burning=0;continue}n.burning+=t;let s=n.mesh.position.y+(n.kind==="house"?4:n.kind==="flower"?.3:3);if(Math.random()<t*14&&(this.glowFx.emit(n.x,s,n.z,{v:[0,3.5,0],color:Math.random()<.5?16738832:16760880,size:2,n:2,spread:.8,life:.7,area:n.r*1.6}),this.fx.emit(n.x,s+2,n.z,{v:[.8,3,0],color:3354672,size:3,spread:.5,life:2.5,alpha:.45})),Math.random()<t*.22&&this.biome.id!=="snow"){let r=this.objects.find(o=>o!==n&&!o.burning&&(o.kind==="tree"||o.kind==="house")&&Math.hypot(o.x-n.x,o.z-n.z)<9);r&&(r.burning=.001)}n.burning>(n.kind==="house"?12:7)&&(this.burnGround({x:n.x,z:n.z},n.r+3,.6),this.scar(6e-4),this.removeObj(n))}}this.campfire&&this.objects.includes(this.campfire)&&Math.random()<t*20&&this.glowFx.emit(this.campfire.x,this.campfire.mesh.position.y+.4,this.campfire.z,{v:[0,2,0],color:16747040,size:.7,spread:.3,life:.6})}walk(t,e,n,s,r){let o=e-t.x,a=n-t.z,l=Math.hypot(o,a);if(l<.3)return!0;let c=t.x+o/l*s*r,h=t.z+a/l*s*r;return this.depth(c,h)>1.2||this.lavaAt(c,h)>.1||Math.abs(c)>Ki||Math.abs(h)>Ki||this.body.cls==="gas"&&Math.hypot(c,h)>52?(t.task=null,t.wait=.3,!1):(t.x=c,t.z=h,this.pushOut(t),t.mesh.rotation.y=Math.atan2(o,a),!1)}pushOut(t){for(let e=0;e<2;e++)for(let n of this.objects){if(n.falling||n.kind==="flower"||n.kind==="campfire")continue;let s=(n.built?n.r*.88:n.kind==="tree"?.45:n.r*.6)+.35,r=t.x-n.x,o=t.z-n.z;if(Math.abs(r)>s||Math.abs(o)>s)continue;let a=Math.hypot(r,o);if(a<s){let l=a>.01?s/a:0;t.x=n.x+(a>.01?r*l:s),t.z=n.z+(a>.01?o*l:0)}}}updatePeople(t){let e=this.body.civ;if(e&&e.zombies>1&&this.zombies.length<Math.min(14,3+Math.log10(e.zombies)*3)&&Math.random()<t&&this.person((this.village||this.pos).x+(Math.random()-.5)*120,(this.village||this.pos).z+(Math.random()-.5)*120,!1,e.era,!0),(!e||e.zombies<=0)&&this.zombies.length){this.zFree=(this.zFree||0)+t;for(let n=this.zombies.length-1;n>=0;n--){let s=this.zombies[n];if(s.dead)continue;Math.hypot(s.x-this.pos.x,s.z-this.pos.z)>55?(this.scene.remove(s.mesh),this.zombies.splice(n,1)):this.zFree>45&&this.kill(s)}}else this.zFree=0;if(e&&e.infected>.03&&Math.random()<t*e.infected*3){let n=this.people[Math.floor(Math.random()*this.people.length)];n&&this.infect(n)}e&&this.people.length<4&&Math.random()<t*.2&&this.person((this.village||this.pos).x,(this.village||this.pos).z,this.body.atm<.1,e.era);for(let n of[this.people,this.zombies])for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.dead){r.dead+=t,r.mesh.rotation.x=-Math.min(1.57,r.dead*5),r.dead>4&&(this.scene.remove(r.mesh),n.splice(s,1));continue}if(this.lavaAt(r.x,r.z)>.15||this.depth(r.x,r.z)>2.2){this.kill(r);continue}let o=!1,a=!1;if(r.zombie){let l=null,c=80;for(let h of this.people){if(h.dead)continue;let d=Math.hypot(h.x-r.x,h.z-r.z);d<c&&(c=d,l=h)}if(l&&c<1.2){this.kill(l);let h=this.person(l.x+.6,l.z+.6,!1,l.era,!0);h.wait=2}else r.wait>0?r.wait-=t:l&&(this.walk(r,l.x,l.z,2.1,t),o=!0)}else{if(r.sick){if(r.sick-=t,Math.random()<t*1.5&&this.fx.emit(r.x,r.mesh.position.y+1.7,r.z,{color:8831804,size:.5,spread:.5,life:1,n:3,alpha:.7}),Math.random()<t*.25){for(let d of this.people)if(d!==r&&Math.hypot(d.x-r.x,d.z-r.z)<4){this.infect(d);break}}if(r.sick<=0){if(Math.random()<.5-(e?.era||1)*.05){this.kill(r);continue}r.sick=0}}let l=null,c=13;for(let d of this.zombies){if(d.dead)continue;let u=Math.hypot(d.x-r.x,d.z-r.z);u<c&&(c=u,l=d)}let h=!l&&this.objects.find(d=>d.burning&&Math.hypot(d.x-r.x,d.z-r.z)<7);if(l)if(e&&e.era>=2&&s%3===0)if(c<(e.era>=4?11:1.8)){if(a=!0,r.mesh.rotation.y=Math.atan2(l.x-r.x,l.z-r.z),Math.random()<t*(.25+e.era*.12)){if(e.era>=4){let d=r.mesh.position.y+1.3,u=l.mesh.position.y+1.1;for(let p=0;p<=10;p++){let m=p/10;this.glowFx.emit(r.x+(l.x-r.x)*m,d+(u-d)*m,r.z+(l.z-r.z)*m,{color:16771488,size:.35,n:1,spread:0,life:.12})}this.glowFx.emit(r.x,d,r.z,{color:16760928,size:.8,n:4,spread:.6,life:.12})}this.kill(l)}}else this.walk(r,l.x,l.z,2.6,t),o=!0;else this.walk(r,r.x*2-l.x,r.z*2-l.z,3.6,t),o=!0;else if(h)this.walk(r,r.x*2-h.x,r.z*2-h.z,3.6,t),o=!0;else if(r.wait>0)r.wait-=t;else if(!r.task)r.task=this.newTask(r);else{let d=r.task,u=d.obj?d.obj.r+.7:.5;Math.hypot(d.x-r.x,d.z-r.z)>u?(this.walk(r,d.x,d.z,r.sick?.9:1.8,t),o=!0,(d.age=(d.age||0)+t)>40&&(r.task=null)):d.type==="wander"?(r.task=null,r.wait=1+Math.random()*3):(a=!0,d.work=(d.work||0)+t*(.6+(e?.era||1)*.25),d.obj&&(r.mesh.rotation.y=Math.atan2(d.obj.x-r.x,d.obj.z-r.z)),Math.random()<t*4&&this.fx.emit(d.x,this.ground(d.x,d.z)+1,d.z,{color:d.type==="chop"?12159570:10131086,size:.35,n:3,spread:2,gravity:8,life:.6}),d.work>6&&(d.obj&&this.objects.includes(d.obj)&&(d.type==="chop"?(d.obj.falling=.001,e&&(e.wood+=5)):d.type==="mine"&&(this.removeObj(d.obj),e&&(e.stone+=4,d.obj.kind==="ore"&&(e.ore+=6)))),d.type==="build"&&e&&this.structures.length<14&&this.build(d.x,d.z,e.era),r.task=null,r.wait=1))}}r.mesh.position.set(r.x,Math.max(this.ground(r.x,r.z),this.depth(r.x,r.z)>1?this.ground(r.x,r.z)+this.depth(r.x,r.z)-1.3:-1e9),r.z),cp(r.mesh,this.time+r.phase,o,a,r.zombie)}}newTask(t){let e=this.body.civ,n=Math.random(),s=this.village||t;if(e&&this.h&&n<.65){let o=n<.33?"tree":n<.55?Math.random()<.5?"ore":"rock":"build";if(o==="build"){if(this.village&&this.structures.length<14&&e.wood>8){let a=Math.random()*6.28,l=62+Math.random()*25;return e.wood-=8,{type:"build",x:s.x+Math.cos(a)*l,z:s.z+Math.sin(a)*l}}}else if(e.era<5){let a=null,l=150;for(let c of this.objects){if(c.kind!==o||c.falling||c.burning)continue;let h=Math.hypot(c.x-t.x,c.z-t.z)*(.7+Math.random()*.6);h<l&&(l=h,a=c)}if(a)return{type:o==="tree"?"chop":"mine",obj:a,x:a.x,z:a.z}}}let r=this.body.cls==="gas"?{x:0,z:0}:this.hasTown()?s:t;return{type:"wander",x:r.x+(Math.random()-.5)*80,z:r.z+(Math.random()-.5)*80}}build(t,e,n){if(this.depth(t,e)>.2||this.objects.some(r=>r.built&&Math.hypot(r.x-t,r.z-e)<10))return;for(let r of[...this.objects])!r.built&&Math.hypot(r.x-t,r.z-e)<7&&this.removeObj(r);let s=this.add(uc(n,Math.random),t,e,"house",n<=2?3.5:6,{built:!0,grow:0});this.clearGrass(t,e,6),this.structures.push({mesh:s.mesh})}updateMachines(t){let e=this.village||this.pos;for(let n of this.machines){n.t+=t;let s=n.mesh.userData;if(n.type==="drill"){if(s.bit&&(s.bit.rotation.y+=t*9,s.bit.position.y=2.4+Math.sin(n.t*2)*.6),Math.random()<t*8&&this.fx.emit(n.x,this.ground(n.x,n.z)+.5,n.z,{color:9075302,size:1,spread:2,gravity:9,life:.8,v:[0,3,0]}),(this.body.civ?.era||0)>=5&&n.t%9<t){let r=this.objects.find(o=>!o.built&&!o.falling&&(o.kind==="tree"||o.kind==="ore")&&Math.hypot(o.x-n.x,o.z-n.z)<90);r&&(r.kind==="tree"?r.falling=.001:this.removeObj(r),this.glowFx.emit(r.x,this.ground(r.x,r.z)+2,r.z,{color:4251903,size:1.2,n:25,spread:3,life:.7}),this.body.civ&&(this.body.civ.wood+=4))}}else if(n.type==="car"||n.type==="flycar"){n.a+=t*(n.type==="car"?.28:.4)*(n.rad>0?1:-1);let r=e.x+Math.cos(n.a)*n.rad,o=e.z+Math.sin(n.a)*n.rad;n.mesh.position.set(r,this.ground(r,o)+(n.type==="flycar"?n.alt:.15),o),n.mesh.rotation.y=-n.a}else if(n.type==="plane")n.a+=t*38/n.rad,n.mesh.position.set(Math.cos(n.a)*n.rad,n.alt,Math.sin(n.a)*n.rad),n.mesh.rotation.set(0,-n.a,.22,"YXZ"),Math.random()<t*14&&this.fx.emit(n.mesh.position.x,n.alt,n.mesh.position.z,{color:16777215,size:2.4,life:4,spread:.1,alpha:.35});else if(n.type==="rocket"){n.t+=0;let r=n.t%40,o=this.ground(n.x,n.z)+.8,a=r>14&&r<30;n.mesh.visible=r<30,n.mesh.position.y=o+(a?(r-14)**2.3*1.1:0),s.flame&&(s.flame.visible=a),a&&(this.glowFx.emit(n.x,n.mesh.position.y-1,n.z,{v:[0,-14,0],color:16752688,size:4,n:4,spread:3,life:.7}),this.fx.emit(n.x,n.mesh.position.y-3,n.z,{v:[0,-5,0],color:14211288,size:5,n:2,spread:4,life:4,alpha:.5}))}else if(n.type==="rover"){let r=n.x+Math.sin(n.t*.15)*16,o=n.z+Math.cos(n.t*.11)*12;n.mesh.rotation.y=Math.atan2(r-n.mesh.position.x,o-n.mesh.position.z),n.mesh.position.set(r,this.ground(r,o),o)}else n.type==="terraformer"&&(s.rings?.forEach((r,o)=>{r.position.y=16+o*7+Math.sin(n.t*2+o)*1.5,r.rotation.z+=t*(o+1)}),Math.random()<t*10&&this.fx.emit(n.x,n.mesh.position.y+36,n.z,{v:[0,7,0],color:13627391,size:6,spread:2,life:5,alpha:.4}))}}updateFloaters(t){for(let e of this.floaters){let n=e.mesh.position,s=e.vel;s.y-=this.g*t;let r=this.ground(n.x,n.z),o=this.depth(n.x,n.z),a=r+o;if(o>.05&&n.y-e.r<a){let l=en((a-n.y+e.r)/(2*e.r),0,1);s.y+=this.g*2.1*l*t;let c=this.idx(n.x,n.z),h=1-Math.exp(-2.5*l*t);s.x+=(this.water.vx[c]*1.3-s.x)*h,s.z+=(this.water.vz[c]*1.3-s.z)*h,s.y*=1-h,Math.abs(s.y)>4&&this.fx.emit(n.x,a,n.z,{v:[0,4,0],color:12576511,size:.7,n:8,spread:2,gravity:14,life:.7})}if(n.addScaledVector(s,t),n.y-e.r<r){n.y=r+e.r,s.y<0&&(s.y*=-.4);let l=this.ground(n.x+1,n.z)-this.ground(n.x-1,n.z),c=this.ground(n.x,n.z+1)-this.ground(n.x,n.z-1);s.x-=l*this.g*.4*t,s.z-=c*this.g*.4*t,s.x*=1-t*.8,s.z*=1-t*.8}Math.abs(n.x)>Ki&&(n.x=en(n.x,-Ki,Ki),s.x*=-.5),Math.abs(n.z)>Ki&&(n.z=en(n.z,-Ki,Ki),s.z*=-.5),e.type!==2?(e.mesh.rotation.x+=s.z*t/e.r,e.mesh.rotation.z-=s.x*t/e.r):Math.hypot(s.x,s.z)>.4&&(e.mesh.rotation.y=Math.atan2(s.x,s.z))}}updateEffects(t){for(let e=this.effects.length-1;e>=0;e--){let n=this.effects[e];if(n.t-=t,n.meteor){n.mesh.position.lerpVectors(n.from,n.to,1-Math.max(0,n.t)/n.total),n.mesh.rotation.x+=t*5;let s=n.mesh.position;this.glowFx.emit(s.x,s.y,s.z,{color:16747040,size:5,n:5,spread:2,life:.6}),this.fx.emit(s.x,s.y,s.z,{color:5918792,size:5,n:2,spread:1,life:2,alpha:.5})}n.t<=0&&(this.scene.remove(n.mesh),this.effects.splice(e,1),n.meteor&&this.explode(n.to))}}ambient(t){let e=this.biome.id,n=this.pos;if(e==="snow"&&this.body.atm>.1&&this.fx.emit(n.x,n.y+14,n.z,{v:[1,-3,.5],color:16777215,size:.16,life:6,n:3,area:60,spread:.5}),(e==="mars"||e==="desert")&&Math.random()<t*30&&this.fx.emit(n.x-30,this.ground(n.x,n.z)+2,n.z,{v:[9,.2,1],color:e==="mars"?12875340:14729352,size:.35,life:5,area:60,spread:1,alpha:.6}),this.body.look==="enceladus"&&Math.random()<t*40&&this.fx.emit(-60,this.ground(-60,-90),-90,{v:[0,24,0],color:15399167,size:3,life:3,spread:3,alpha:.6}),(e==="io"||e==="lava")&&Math.random()<t*30&&this.glowFx.emit(n.x,this.ground(n.x,n.z),n.z,{v:[0,4,0],color:16742944,size:.3,life:3,area:70,spread:1}),this.body.civ)for(let s of this.objects){let r=s.mesh.userData.chimneys;if(r&&Math.random()<t*5)for(let o of r){let a=o.clone().applyMatrix4(s.mesh.matrixWorld);this.fx.emit(a.x,a.y,a.z,{v:[1,3,0],color:10132126,size:3,life:4,spread:.4,alpha:.5})}}}player(t){let e=this.keys,n=this.camera;this.roll=(this.roll||0)*Math.exp(-t*1.6),n.rotation.set(this.pitch,this.yaw,this.roll);let s=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0),r=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),o=this.pos,a=this.vel,l=this.groundY(o.x,o.z),c=o.y-l,h=(e.ShiftLeft||e.ShiftRight?2.4:1)*(this.fly?28:7);this.fly&&c>30&&(h*=1+(c-30)/12),this.fly&&(h*=this.game.camMult||1),h=Math.min(h,4e5);let d=Math.sin(this.yaw),u=Math.cos(this.yaw),p=(-d*s+u*r)*h,m=(-u*s-d*r)*h,x=1-Math.exp(-t*9);a.x+=(p-a.x)*x,a.z+=(m-a.z)*x;let f=this.depth(o.x,o.z),g=f>1.2&&o.y-1.2<l+f;if(this.fly)a.y+=(((e.Space?1:0)-(e.KeyC?1:0))*h-a.y)*x;else if(g){if(a.y+=((e.Space?4:e.KeyC?-4:(l+f+.35-o.y)*2)-a.y)*Math.min(1,t*3),this.water&&this.winActive){let S=this.idx(o.x,o.z);o.x+=this.water.vx[S]*t,o.z+=this.water.vz[S]*t}}else a.y-=this.g*t,e.Space&&c-1.7<=.08&&(a.y=5.2);o.addScaledVector(a,t);let v=this.groundY(o.x,o.z);if(v>-1e8&&o.y<v+1.7&&(o.y=v+1.7,a.y<0&&(a.y=0)),this.gas&&o.y<-60&&(o.set(0,3,40),a.set(0,0,0),this.game.notify("You fell into the clouds, the station brought you back")),o.y=Math.min(o.y,3e6),!this.gas){let S=Math.hypot(a.x,a.z),M=o.y-v,A=Math.hypot(o.x,o.z),T=M<350&&S<45;this.winActive?(A>170||M>400)&&this.rebase(T&&this.rbT>1.2):T&&this.rbT>1.2?this.rebase(!0):A>Math.max(1500,M*.6)&&this.rebase(!1)}this.hurtT-=t,this.winActive&&this.lavaAt(o.x,o.z)>.15&&o.y-1.7<this.groundY(o.x,o.z)+this.lavaAt(o.x,o.z)&&this.hurtT<=0&&!this.fly&&(this.hurtT=2,a.y=14,this.game.hurtFlash(),this.game.notify("Hot! You are in lava")),n.position.copy(o),this.underwater=f>.3&&o.y<l+f}info(){let t=this.body.civ,e=this.body,n="";if(!this.gas){let[s,r]=this.coords(),o=Math.max(0,this.pos.y-this.groundY(this.pos.x,this.pos.z));n=` \xB7 ${(s*57.3).toFixed(1)}\xB0 ${(r*57.3).toFixed(1)}\xB0 \xB7 altitude ${o>3e3?(o/1e3).toFixed(1)+" km":Math.round(o)+" m"}`}return`${e.name} \xB7 ${this.biome.name}${n} \xB7 g = ${this.g.toFixed(2)} m/s\xB2 \xB7 ${Math.round(e.T-273)} \xB0C`+(t?` \xB7 ${t.colony?Fo(t):Fn[t.era].name}`:"")}siteList(){return this.body.civ?.sites||[]}gotoSite(t){let e=this.siteList()[t];e&&!this.gas&&this.goto(e.lat*Math.PI/180,e.lon*Math.PI/180)}gotoRandom(){this.gas||this.goto(Math.asin(Math.random()*1.6-.8),Math.random()*6.28-3.14)}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.type!=="BoxGeometry"&&t.geometry.dispose?.(),t.material?.map&&t.material.map.dispose()}),this.ST?.dispose();for(let t of this.skyObjs?.values()||[])t.material.dispose();this.scarred&&(this.body.dirty=!0)}};var yr=i=>`music/${i}.mp3`,Tp={menu:[yr("main_title")],ancient:[yr("first_settlement")],modern:[yr("global_arpeggio")],space:[yr("planetary_ascent"),yr("planetary_vista"),yr("infinite_experiment")]},Ze=null,_r="",Ji="",wp=0,Un=!0,Ap=.55,Mr=!0,pc={space:Math.floor(Math.random()*3)},gu={};try{Un=localStorage.getItem("universe-music")!=="0"}catch{}var Ep=new Set;function c_(i,t){let e=new Audio(i);return e.preload="auto",e.volume=0,e.loop=Tp[t].length===1,e.addEventListener("ended",()=>{Ze&&Ze.a===e&&!e.loop&&h_()}),e}function mc(i,t,e,n){let s=i.volume,r=performance.now(),o={a:i};Ep.add(o);let a=()=>{let l=Math.min(1,(performance.now()-r)/(e*1e3));i.volume=Math.max(0,Math.min(1,s+(t-s)*l)),l<1?requestAnimationFrame(a):(Ep.delete(o),n?.())};a()}function gc(i,t){let e=Tp[i];(t||pc[i]===void 0)&&(pc[i]=((pc[i]??-1)+1)%e.length);let n=e[pc[i]%e.length],s=Ze;_r=i;let r=c_(n,i);if(Ze={a:r,src:n,mood:i},gu[n])try{r.currentTime=gu[n]}catch{}r.play().then(()=>{Ze&&Ze.a===r&&Un?mc(r,Ap,2.2):Un||r.pause()}).catch(()=>{Mr=!1}),s&&(gu[s.src]=s.a.currentTime,mc(s.a,0,2.2,()=>{s.a.pause(),s.a.src=""}))}function h_(){_r&&gc(_r,!0)}function Rp(i){i!==Ji&&(Ji=i,wp=performance.now()),!(!Mr||!Un)&&Ji!==_r&&performance.now()-wp>(_r==="menu"||!_r?0:3500)&&gc(Ji)}function Cp(){Un=!Un;try{localStorage.setItem("universe-music",Un?"1":"0")}catch{}return Un?Ze?(Ze.a.play().catch(()=>{}),mc(Ze.a,Ap,1)):Ji&&gc(Ji):Ze&&mc(Ze.a,0,.6,()=>Ze?.a.pause()),Un}var Ip=()=>Un;function u_(){Mr||(Mr=!0,Un&&Ji&&(Ze?Ze.a.play().catch(()=>{Mr=!1}):gc(Ji)))}for(let i of["pointerdown","keydown"])addEventListener(i,u_,{capture:!0});addEventListener("blur",()=>{Ze&&Ze.a.pause()});addEventListener("focus",()=>{Ze&&Un&&Mr&&Ze.a.play().catch(()=>{})});var Ho=()=>matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;function Pp(i,t){if(!Ho())return;document.body.classList.add("touch");let e=document.getElementById("joy"),n=e.querySelector("i"),s=document.getElementById("tbtns"),r=(d,u)=>{let p=i.keys,m=.3;p.KeyW=u<-m,p.KeyS=u>m,p.KeyA=d<-m,p.KeyD=d>m},o=null,a=d=>{let u=e.getBoundingClientRect(),p=u.left+u.width/2,m=u.top+u.height/2,x=(d.clientX-p)/(u.width/2),f=(d.clientY-m)/(u.height/2),g=Math.hypot(x,f);g>1&&(x/=g,f/=g),n.style.transform=`translate(${x*40}px,${f*40}px)`,r(x,f)};e.addEventListener("pointerdown",d=>{d.stopPropagation(),o=d.pointerId,e.setPointerCapture(o),a(d)}),e.addEventListener("pointermove",d=>{d.pointerId===o&&a(d)});let l=d=>{d.pointerId===o&&(o=null,n.style.transform="",r(0,0))};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l);let c=(d,u,p)=>{let m=document.createElement("button");m.innerHTML=Ce(u,26),m.title=p,m.addEventListener("pointerdown",f=>{f.stopPropagation(),m.setPointerCapture(f.pointerId),i.keys[d]=!0,m.classList.add("on")});let x=()=>{i.keys[d]=!1,m.classList.remove("on")};return m.addEventListener("pointerup",x),m.addEventListener("pointercancel",x),m},h=(d,u,p)=>{let m=document.createElement("button");return m.innerHTML=Ce(d,26),m.title=u,m.addEventListener("pointerdown",x=>{x.stopPropagation(),p(m)}),m};s.append(c("Space","up","Up"),c("KeyC","down","Down"),h("boost","Boost x4",d=>{let u=!i.keys.ShiftLeft;i.keys.ShiftLeft=u,d.classList.toggle("on",u)}),h("fly","Toggle flight on the surface",()=>{i.surface&&(i.surface.fly=!i.surface.fly)}),h("plus","Faster",()=>t.setCamMult(i.camMult*1.5)),h("slower","Slower",()=>t.setCamMult(i.camMult/1.5)))}var $t=i=>document.querySelector(i),Wt=(i,t,e="")=>{let n=document.createElement(i);return t&&(n.className=t),n.innerHTML=e,n},Lp=3600,ws=86400,Wo=[[0,"Paused"],[1,"Real time"],[600,"10 min/s"],[Lp,"1 hour/s"],[6*Lp,"6 hours/s"],[ws,"1 day/s"],[5*ws,"5 days/s"],[20*ws,"20 days/s"],[100*ws,"100 days/s"],[365*ws,"1 year/s"]],wu=[[0,"frozen"],[1,"\xD71"],[4,"\xD74"],[12,"\xD712"],[50,"\xD750"]],Ai=new Yl({antialias:!Ho(),logarithmicDepthBuffer:!0,powerPreference:"high-performance"});Ai.setPixelRatio(Ho()?Math.min(devicePixelRatio,1.25):Math.min(devicePixelRatio,1.5));Ai.setSize(innerWidth,innerHeight);Ai.shadowMap.enabled=!0;Ai.shadowMap.type=el;$t("#app").appendChild(Ai.domElement);var Tn=new ls,Ke=new Ye(50,innerWidth/innerHeight,1e-4,1e8),Hp=Wf(1e3);Tn.add(Hp);var d_=new uo(16777215,.5);Tn.add(d_);var Gp=new ps(16777215,2);Tn.add(Gp);var ji=new qt(new Qe(1,24,16),new Sn({color:7327999,wireframe:!0,transparent:!0,opacity:.5}));ji.visible=!1;Tn.add(ji);var f_=nu("rgba(255,255,255,1)","rgba(255,150,60,.6)"),_={world:null,surface:null,focus:null,selected:null,speed:4,civSpeed:1,lastSpeed:4,dist:20,yaw:.6,pitch:.28,roll:0,look:new Ft(0,0),cp:[0,0,0],cv:[0,0,0],follow:null,fp:null,tw:null,camMult:1,auto:!1,keys:{},near:null,nearAlt:1e9,enterCool:0,cache:null,orbits:!0,mode:"view",create:null,time:0,civAcc:0,frame:0,menu:!0,actual:0},Qi=new Map,br=new Map,wr=new Map,Er=new Map,xc=[];function ge(i){let t=Wt("div","toast",i);for($t("#toasts").prepend(t),setTimeout(()=>t.classList.add("out"),4200),setTimeout(()=>t.remove(),4800);$t("#toasts").children.length>4;)$t("#toasts").lastChild.remove()}var wc={notify:ge,get camMult(){return _.camMult},get world(){return _.world},get views(){return Qi},star:i=>yc(i),hurtFlash(){let i=$t("#hurt");i.classList.add("on"),setTimeout(()=>i.classList.remove("on"),500)}},Vp=i=>i.cls==="rock"&&!i.kindMoon&&i.kind!=="debris"&&i.T>200&&i.T<345&&i.atm>.003;function vc(){let i=new dr(Zh());for(let e of i.bodies)e.key==="earth"?e.civ=vr(e,1,Uo(e,{lat:33,lon:44},250)):Vp(e)&&Math.random()<.2&&(e.civ=vr(e,1));Wp(i);let t=i.bodies.filter(e=>e.civ&&e.key!=="earth").map(e=>e.name);t.length&&ge("Intelligent life was also detected on: "+t.join(", "))}function Wp(i){_.surface&&(_.surface.dispose(),_.surface=null,document.body.classList.remove("landed")),Tc();for(let e of Qi.values())e.dispose();Qi.clear();for(let e of br.values())Yp(e);br.clear();for(let e of wr.values())e.remove();wr.clear();for(let e of Er.values())Tn.remove(e),e.geometry.dispose();Er.clear(),_.world=i;let t=i.bodies.find(e=>e.key==="earth")||i.bodies[0];Cs(t,!0),_.selected=t,_.menu=!1,$t("#menu").classList.add("hidden"),document.body.classList.remove("inmenu"),ts(),vn()}function Xp(){return JSON.stringify({v:1,time:_.world.time,speed:_.speed,civSpeed:_.civSpeed,bodies:_.world.bodies.map(({acc:i,parent:t,dirty:e,held:n,...s})=>s),ships:_.world.ships.map(({trail:i,...t})=>t)})}function p_(i){let t=JSON.parse(i);if(!t.bodies?.length)throw new Error("empty save");let e=new dr(t.bodies);e.time=t.time;for(let n of t.ships){let s=e.addShip(n);s.id=n.id}_.speed=t.speed??4,_.civSpeed=t.civSpeed??1,Wp(e),As()}async function m_(){try{let i=await fetch("save");if(i.ok){let t=await i.text();if(t.length>10)return t}}catch{}try{return localStorage.getItem("universe-save")}catch{return null}}async function qp(i){if(!_.world||_.menu)return;let t=Xp(),e=!1;try{e=(await fetch("save",{method:"POST",body:t})).ok}catch{}if(!e)try{localStorage.setItem("universe-save",t),e=!0}catch{}let n=$t("#autosave");n.textContent=e?i?"Autosave":"Game saved":"Could not save",n.classList.add("on"),setTimeout(()=>n.classList.remove("on"),2200)}setInterval(()=>qp(!0),6e4);setInterval(()=>fetch("ping").catch(()=>{}),3e3);var Eu=i=>new Ie().setFromAxisAngle(new F(0,0,1),(i.tilt||0)*Math.PI/180).multiply(new Ie().setFromAxisAngle(new F(0,1,0),i.spin)),_u=(i,t)=>{let e=X.norm(X.sub(t,i));return[Math.atan2(-e[0],-e[2]),Math.asin(Math.max(-1,Math.min(1,e[1])))]},g_=i=>Math.atan2(Math.sin(i),Math.cos(i));function Cs(i,t){_.focus=i,_.look.set(0,0);let e=(i.cls==="star"?6:4.2)*i.r,n,s=X.sub(_.cp,i.pos);if(t||X.len(s)<i.r*.5){let a=yc(i),l=a&&a!==i?X.norm(X.sub(a.pos,i.pos)):[1,.3,.4],c=Math.atan2(l[0],l[2])-.65;n=[Math.sin(c)*Math.cos(.28),Math.sin(.28),Math.cos(c)*Math.cos(.28)]}else n=X.norm(s);let r=X.mul(n,e);if(_.follow=i,_.auto=!1,_.fp=i.pos.slice(),_.dist=e/fe,t){_.cp=X.add(i.pos,r),[_.yaw,_.pitch]=_u(_.cp,i.pos),_.roll=0,_.cv=[0,0,0],_.tw=null;return}let o=X.len(s);_.tw={t:0,dur:Math.min(3.2,1.1+.45*Math.log10(Math.max(1,o/e))),p0:_.cp.slice(),y0:_.yaw,pi0:_.pitch,b:i,target:r}}function x_(){_.follow&&(_.follow=null,_.auto=!1,_.tw=null,ge("Camera released"))}var yc=i=>{let t=null,e=1/0;for(let n of _.world.bodies)if(n.cls==="star"&&n!==i){let s=X.dist(n.pos,i.pos)/n.m**.5;s<e&&(e=s,t=n)}return t};function Yp(i){Tn.remove(i.model,i.trail,i.path),i.trail.geometry.dispose(),i.path.geometry.dispose(),i.label.remove()}function xu(i,t,e){let n=new de;n.setAttribute("position",new re(new Float32Array(i*3),3));let s=new Jr(n,new ir({color:t,transparent:!0,opacity:e,depthWrite:!1}));return s.frustumCulled=!1,Tn.add(s),s}function vu(i,t,e){let n=i.geometry.attributes.position,s=Math.min(t.length,n.count);for(let r=0;r<s;r++)n.setXYZ(r,(t[r][0]-e[0])/fe,(t[r][1]-e[1])/fe,(t[r][2]-e[2])/fe);n.needsUpdate=!0,i.geometry.setDrawRange(0,s)}function v_(i,t,e=180){let n=X.sub(i.pos,t.pos),s=X.sub(i.vel,t.vel),r=xn*(t.m+i.m),o=X.len(n),a=X.cross(n,s),l=X.sub(X.mul(X.cross(s,a),1/r),X.mul(n,1/o)),c=X.len(l),h=1/(2/o-X.dot(s,s)/r);if(!(h>0)||c>=.98)return null;let d=c>1e-6?X.norm(l):X.norm(n),u=X.norm(X.cross(a,d)),p=h*Math.sqrt(1-c*c),m=Math.atan2(X.dot(n,u)/p,X.dot(n,d)/h+c),x=[];for(let f=0;f<=e;f++){let g=m+f/e*Math.PI*2,v=h*(Math.cos(g)-c),S=p*Math.sin(g);x.push([t.pos[0]+d[0]*v+u[0]*S,t.pos[1]+d[1]*v+u[1]*S,t.pos[2]+d[2]*v+u[2]*S])}return x}var Dp={earth:5217791,moon:10134706,mars:14708810,jupiter:14198904,saturn:14862730,venus:14725216,pluto:13215888,uranus:8378080,neptune:5932799,mercury:11051674};function yu(i){let t=new F(i.x,i.y,i.z).project(Ke);return t.z>1||t.z<-1?null:[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}var Es=i=>new F((i[0]-_.cp[0])/fe,(i[1]-_.cp[1])/fe,(i[2]-_.cp[2])/fe),_c=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]);function y_(){return Math.max(_.nearAlt*.9,.02)*_.camMult}function __(i){let t=_.world,e=_.keys;if(_.menu){let u=_.focus,p=u.r*2.1;_.cp=X.add(u.pos,[Math.sin(_.yaw)*Math.cos(_.pitch)*p,Math.sin(_.pitch)*p,Math.cos(_.yaw)*Math.cos(_.pitch)*p]),[_.yaw,_.pitch]=_u(_.cp,u.pos),_.yaw+=_.look.x*.5,_.pitch+=_.look.y*.5;return}if(_.follow&&!_.follow.held&&_.fp)for(let u=0;u<3;u++)_.cp[u]+=_.follow.pos[u]-_.fp[u];_.fp=_.follow?_.follow.pos.slice():null;let n=_.tw;if(n){n.t+=i;let u=Math.min(1,n.t/n.dur),p=u*u*(3-2*u),m=n.b,x=X.add(m.pos,n.target);_.cp=[0,1,2].map(v=>n.p0[v]+(x[v]-n.p0[v])*p);let[f,g]=_u(_.cp,m.pos);_.yaw=n.y0+g_(f-n.y0)*p,_.pitch=n.pi0+(g-n.pi0)*p,_.roll*=1-p*.2,_.cv=[0,0,0],u>=1&&(_.tw=null,_.fp=m.pos.slice()),(e.KeyW||e.KeyS||e.KeyA||e.KeyD||e.KeyE||e.KeyQ||e.Space||e.KeyC)&&(_.tw=null);return}_.roll*=Math.exp(-i*1.5);let s=[-Math.sin(_.yaw)*Math.cos(_.pitch),Math.sin(_.pitch),-Math.cos(_.yaw)*Math.cos(_.pitch)],r=[Math.cos(_.yaw),0,-Math.sin(_.yaw)],o=y_()*(e.ShiftLeft||e.ShiftRight?4:1),a=(e.KeyW?1:0)-(e.KeyS?1:0),l=(e.KeyD?1:0)-(e.KeyA?1:0),c=(e.KeyE||e.Space?1:0)-(e.KeyQ||e.KeyC?1:0),h=[0,1,2].map(u=>(s[u]*a+r[u]*l+(u===1?c:0))*o),d=1-Math.exp(-i*6);for(let u=0;u<3;u++)_.cv[u]+=(h[u]-_.cv[u])*d,_.cp[u]+=_.cv[u]*i}function M_(){let i=null,t=1/0;for(let e of _.world.bodies){if(e.kind==="debris")continue;let n=_c(_.cp,e.pos)-e.r;n<t&&(t=n,i=e)}return _.near=i,_.nearAlt=Math.max(t,.001),i}var S_=i=>Math.min(i.r*.45,2200),b_=i=>Math.min(i.r*.65,2800),$p=i=>i.cls!=="gas"&&i.cls!=="star"&&i.kind!=="debris"&&i.r>3;function w_(){for(let i of _.world.bodies){if($p(i)&&!_.menu)continue;let t=_c(_.cp,i.pos),e=i.r*(i.cls==="gas"||i.cls==="star"?1.002:1.001);if(t<e){let n=X.norm(X.sub(_.cp,i.pos));_.cp=X.add(i.pos,X.mul(n,e)),_.cv=[0,0,0]}}}function E_(i){let t=_.world;__(i);let e=M_();!_.follow&&e&&(_.focus=e);let n=_.focus;_.menu||(!_.follow&&e&&_.nearAlt<e.r*5?(_.follow=e,_.auto=!0,_.fp=e.pos.slice()):_.follow&&_.auto&&_c(_.cp,_.follow.pos)>_.follow.r*14&&(_.follow=null,_.auto=!1)),w_(),_.dist=Math.max(_c(_.cp,n.pos),.001)/fe,Ke.position.set(0,0,0),Ke.rotation.order="YXZ",Ke.rotation.set(_.pitch,_.yaw,_.roll),Ke.near=Math.max(1e-5,_.nearAlt/fe*.02),Ke.updateProjectionMatrix(),Ke.updateMatrixWorld(),Hp.position.copy(Ke.position),_.enterCool-=i,!_.menu&&_.enterCool<=0&&!_.tw&&e&&$p(e)&&_.nearAlt<S_(e)*.9&&sm(e);for(let o of t.bodies)Qi.has(o.id)||Qi.set(o.id,new tc(o,Tn));let s=yc(n);Gp.position.set(...s?X.norm(X.sub(s.pos,n.pos)):[1,1,1]);let r=[];for(let o of t.bodies){let a=Qi.get(o.id),l=yc(o);a.update(l?.pos,l?.T,_.time,i,X.sub(o.pos,_.cp));let c=wr.get(o.id);c||(c=Wt("div","label"),c.onclick=()=>Ri(o,!0),$t("#labels").appendChild(c),wr.set(o.id,c));let h=Es(o.pos),d=yu(h),u=o.r/fe/Ke.position.distanceTo(h)*innerHeight/(2*Math.tan(Ke.fov*Math.PI/360)),p=!!d&&u<26&&d[0]>-50&&d[0]<innerWidth+50&&d[1]>-50&&d[1]<innerHeight+50&&!_.menu;if(p&&o.kind==="debris"&&(p=u<2&&_.dist<3e3),p&&o.parent&&o.parent.cls!=="star"){let f=yu(Es(o.parent.pos));f&&Math.hypot(f[0]-d[0],f[1]-d[1])<30&&(p=!1)}if(c.style.display=p?"":"none",p){let f=r.some(v=>Math.hypot(v[0]-d[0],v[1]-d[1])<28);r.push(d),c.style.transform=`translate(${d[0]}px,${d[1]}px)`;let g=`<i class="${u>4?"big":""}" style="background:#${(Dp[o.key]||(o.cls==="star"?16769162:11187396)).toString(16)}"></i>`+(o.kind==="debris"||f&&u<3?"":`<span>${ri(o.name)}${o.civ?Ce("people",12):""}</span>`);c._h!==g&&(c.innerHTML=g,c._h=g)}let m=Er.get(o.id),x=_.orbits&&o.parent&&!o.fixed&&o.kind!=="debris"&&!_.menu?v_(o,o.parent):null;x?(m||(m=xu(181,Dp[o.key]||8227488,.45),Er.set(o.id,m)),vu(m,x,_.cp),m.visible=u<40,m.material.opacity=o===_.selected?.9:.38):m&&(m.visible=!1)}for(let o of t.ships){let a=br.get(o.id);a||(a={model:o.kind==="sat"?qf():Xf(),trail:xu(90,6738175,.7),path:xu(64,16761677,.65),label:Wt("div","label ship")},Tn.add(a.model),$t("#labels").appendChild(a.label),br.set(o.id,a));let l=t.byId(o.target);if(!l)continue;let c=Es(o.pos);a.model.position.copy(c);let h=Ke.position.distanceTo(c);a.model.scale.setScalar(Math.min(h*.012,l.r/fe*.09));let d=X.sub(o.vel,l.vel);X.len(d)>0&&a.model.quaternion.setFromUnitVectors(new F(0,1,0),new F(...X.norm(d))),a.model.userData.flame.visible=o.mode!=="orbit";let u=o.mode==="orbit"?l:t.byId(o.home)||l;a.anchor!==u.id&&(a.anchor=u.id,o.trail=[]);let p;o.mode==="orbit"?(o.trail=[],p=Array.from({length:73},(f,g)=>{let v=g/72*Math.PI*2;return X.add(l.pos,[Math.cos(v)*o.orbitR,Math.sin(v)*o.orbitR*o.tiltK,-Math.sin(v)*o.orbitR])}),a.trail.material.opacity=.22):(_.speed>0&&_.frame%3===0&&(o.trail.push(X.sub(o.pos,u.pos)),o.trail.length>90&&o.trail.shift()),p=o.trail.map(f=>X.add(f,u.pos)),a.trail.material.opacity=.7),vu(a.trail,p,_.cp),a.trail.visible=_.orbits,vu(a.path,o.mode==="orbit"?[]:t.predict(o),_.cp);let m=yu(c);a.label.style.display=m&&h<4e3&&!_.menu?"":"none",m&&(a.label.style.transform=`translate(${m[0]}px,${m[1]}px)`);let x=`<i></i>${o.mode!=="orbit"||h<_.dist*1.5&&_.dist<200?`<span>${o.name}</span>`:""}`;a.label._h!==x&&(a.label.innerHTML=x,a.label._h=x)}for(let[o,a]of br)t.ships.some(l=>l.id===o)||(Yp(a),br.delete(o));for(let o=xc.length-1;o>=0;o--){let a=xc[o];a.t+=i;let l=t.byId(a.body);if(!l||a.t>2.5){Tn.remove(a.sprite),a.sprite.material.dispose(),xc.splice(o,1);continue}a.sprite.position.copy(Es(X.add(l.pos,X.mul(a.dir,l.r)))),a.sprite.scale.setScalar(a.size*(1+a.t*2)),a.sprite.material.opacity=1-a.t/2.5}}var ri=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Zp(i,t,e){let n=new cs(new Oi({map:f_,blending:En,depthWrite:!1,transparent:!0}));Tn.add(n),xc.push({sprite:n,body:i.id,dir:t,size:e/fe,t:0})}function Kp(){let i=_.world;for(let t of i.events.splice(0))if(t.type==="impact")Zp(t.body,t.dir,Math.max(t.lost.r*6,t.body.r*.3)),t.lost.kind!=="debris"&&ge(`Collision: ${t.lost.name} hits ${t.body.name}`),t.body.civ&&(t.body.civ.pop*=Math.max(0,1-Math.min(1,t.ratio*300))),_.surface?.body===t.body&&_.surface.meteor(_.surface.aim());else if(t.type==="removed"){let e=t.body;Qi.get(e.id)?.dispose(),Qi.delete(e.id),wr.get(e.id)?.remove(),wr.delete(e.id);let n=Er.get(e.id);n&&(Tn.remove(n),n.geometry.dispose(),Er.delete(e.id)),_.surface?.body===e&&(Tu(),ge("The planet you were on has been destroyed")),_.cache?.body===e&&Tc(),_.follow===e&&(_.follow=null);let s=t.into||i.bodies[0];_.focus===e&&s&&Cs(s),_.selected===e&&Ri(s||null),_.listDirty=!0}else t.type==="ship"&&np(i,t,ge)}var Np=performance.now();function Jp(i){requestAnimationFrame(Jp);let t=Math.min(.05,(i-Np)/1e3);if(Np=i,_.time+=t,_.frame++,!_.world)return;let e=_.world,n=Wo[_.speed][0];if(!_.menu&&n>0){_.frame%20===0&&e.updateParents();let s=e.step(n*t);_.actual=s/(n*t||1),_.simDone=(_.simDone||0)+s}for(let s of e.bodies)(!_.menu||s.key==="earth")&&(s.spin=(s.spin+t*Math.max(-.25,Math.min(.25,2*Math.PI*(_.menu?20:n)/((s.rotH||1e9)*3600))))%(Math.PI*2));if(_.menu||(_.civAcc+=t,_.civAcc>.25&&(ip(e,_.simDone||0,ge,wu[_.civSpeed][0]),_.civAcc=0,_.simDone=0)),Kp(),_.frame%15===0){let s=_.surface?.body.civ;Rp(_.menu?"menu":_.surface&&s?s.era>=4?"modern":"ancient":"space")}_.cache&&_.time-_.cache.t>45&&Tc(),_.surface?(_.surface.update(t),_.holding&&["water","lava","dig","raise"].includes(_.surface.tool)&&_.surface.use(_.surface.tool,t),Ai.render(_.surface.scene,_.surface.camera),$t("#underwater").classList.toggle("on",!!_.surface.underwater),_.frame%20===0&&rm(),_.surface&&!_.surface.gas&&_.surface.pos.y>b_(_.surface.body)*1e3&&Tu()):(_.menu&&(_.yaw+=t*.012),E_(t),Ai.render(Tn,Ke),_.frame%30===0&&(C_(),As(),(_.listDirty||_.frame%120===0)&&ts()))}function Zt(i,t,e,n=""){let s=Wt("button","",Ce(i)+(n?`<span>${n}</span>`:""));return s.title=t,s.onclick=()=>{e(),s.blur()},s}var Mc,Mu,Su,Vo;function jp(){let i=Zt(Ip()?"music":"musicoff","Music on/off",()=>{let t=Cp();i.innerHTML=Ce(t?"music":"musicoff")});return i}function T_(){let i=$t("#top");i.innerHTML="",Su=Zt("pause","Pause (P)",Qp),Mc=Wt("div","readout"),i.append(Zt("slower","Slower (,)",()=>ai(_.speed-1)),Su,Zt("faster","Faster (.)",()=>ai(_.speed+1)),Mc),Mu=Zt("people","Civilisation development speed",()=>{_.civSpeed=(_.civSpeed+1)%wu.length,As()}," "),Vo=Wt("div","camspd");let t=Wt("input");t.type="range",t.min=-3,t.max=3,t.step=.05,t.id="camrange",t.value=0,t.title="Camera speed: mouse wheel, [ and ] or this slider. Shift = x4",t.oninput=()=>{_.camMult=10**+t.value,As()},t.onchange=()=>t.blur(),Vo.append(Wt("span","camlbl",""),t),i.append(Wt("div","sep"),Mu,Wt("div","sep"),Vo,Wt("div","sep"),Zt("plus","Create a body (N)",()=>Rs(),"Create"),Zt("move","Drag bodies with the mouse (M)",()=>Tr(_.mode==="move"?"view":"move"),"Move"),Zt("orbits","Show orbits (O)",()=>_.orbits=!_.orbits),Zt("list","Body list (Tab)",()=>$t("#list").classList.toggle("hidden")),Zt("tech","Technologies (Y)",()=>lc(wc,_.selected),"Tech"),jp(),Zt("save","Save",()=>qp(!1)),Zt("reset","New Solar System",()=>A_("Start over? The current world will be replaced.",vc)),Zt("help","Controls (H)",()=>$t("#help").classList.toggle("hidden"))),i.querySelectorAll("button")[5].id="moveBtn",As()}function As(){if(Mc){if(Mc.innerHTML=Wo[_.speed][1]+(_.speed&&_.actual<.9?" <small>(slowed by physics)</small>":""),Su.innerHTML=Ce(_.speed?"pause":"play"),!_.menu&&!_.surface&&_.mode==="view"&&!_.create&&($t("#hint").textContent=_.follow?`Following ${_.follow.name} (F to release, WASD to fly)`:""),Vo){let i=_.cv?Math.hypot(..._.cv):0;Vo.querySelector(".camlbl").innerHTML=`${Ce("fly",16)} \xD7${_.camMult<1?_.camMult.toFixed(2):_.camMult.toFixed(_.camMult<10?1:0)}`}Mu.innerHTML=Ce("people")+`<span>Development ${wu[_.civSpeed][1]}</span>`}}function ai(i){_.speed=Math.max(0,Math.min(Wo.length-1,i)),_.speed&&(_.lastSpeed=_.speed),_.actual=1,As()}function Qp(){ai(_.speed?0:_.lastSpeed||4)}function A_(i,t){let e=$t("#modal");e.innerHTML="";let n=Wt("div","panel",`<p>${i}</p>`),s=Wt("button","wide","Yes"),r=Wt("button","wide","Cancel");s.onclick=()=>{e.classList.add("hidden"),t()},r.onclick=()=>e.classList.add("hidden"),n.append(s,r),e.append(n),e.classList.remove("hidden")}function ts(){_.listDirty=!1;let i=$t("#list"),t=_.world,e=i.scrollTop;i.innerHTML="<h3>Bodies</h3>";let n=new Set,s=(o,a)=>{if(!n.has(o.id)){if(n.add(o.id),o.kind!=="debris"){let l=Wt("div","item"+(o===_.selected?" on":""),`${Ce(o.cls==="star"?"sunicon":a>1?"moonicon":"planet",15)}<span>${ri(o.name)}</span>${o.civ?Ce("people",14):""}`);l.style.paddingLeft=8+a*14+"px",l.onclick=()=>Ri(o,!0),i.appendChild(l)}t.children(o).sort((l,c)=>X.dist(l.pos,o.pos)-X.dist(c.pos,o.pos)).forEach(l=>s(l,a+1))}};t.bodies.filter(o=>!o.parent).forEach(o=>s(o,0)),t.bodies.forEach(o=>s(o,1));let r=t.bodies.filter(o=>o.kind==="debris").length;r&&i.appendChild(Wt("div","muted",`Debris: ${r}`)),i.scrollTop=e}function Ri(i,t){_.selected=i,i&&t&&Cs(i),vn(),ts()}var On=Math.log10;function Ti(i,t,e,n,s,r,o){let a=Wt("div","row",`<label>${t}<b></b></label>`),l=Wt("input");l.type="range",l.min=e,l.max=n,l.step=(n-e)/1e3;let c=a.querySelector("b"),h=()=>{document.activeElement!==l&&(l.value=s()),c.textContent=o()};return l.oninput=()=>{r(+l.value),c.textContent=o()},l.onchange=()=>l.blur(),a.appendChild(l),i.appendChild(a),_.syncs.push(h),h(),l}var Fp=0;function Sr(i){clearTimeout(Fp),Fp=setTimeout(()=>i.dirty=!0,300)}var Up={iron:7800,rock:3300,water:1e3,ice:920,gas:500},Op=i=>{let t=0,e=0;for(let n in Up)t+=i[n],e+=i[n]/Up[n];return e?t/e:3e3},tm=i=>i>=.05*bi?(i/bi).toFixed(2)+" Solar masses":i>=.001*Ss?(i/Ss).toPrecision(3)+" Earth masses":i.toExponential(2)+" kg";function vn(){let i=$t("#editor"),t=_.selected;if(_.syncs=[],i.innerHTML="",!t||!_.world.bodies.includes(t)){i.classList.add("hidden");return}i.classList.remove("hidden");let e=Wt("div","head"),n=Wt("input");n.value=t.name,n.onchange=()=>{t.name=n.value.slice(0,30)||t.name,ts()},e.append(n,Zt("close","Close",()=>{_.selected=null,vn()})),i.append(e);let s=Wt("div","stats");i.append(s),_.syncs.push(()=>{let o=t.parent,a=[["Radius",Math.round(t.r).toLocaleString("en")+" km"],["Gravity",Ao(t).toFixed(2)+" m/s\xB2"],["Speed",(o?X.len(X.sub(t.vel,o.vel)):X.len(t.vel)).toFixed(2)+" km/s"]];if(o){let l=X.dist(t.pos,o.pos);a.push(["To "+o.name,l>Kl/10?(l/Kl).toFixed(3)+" AU":Math.round(l).toLocaleString("en")+" km"])}s.innerHTML=a.map(([l,c])=>`<span>${ri(l)}</span><b>${c}</b>`).join("")});let r=Wt("div","grid");if(r.append(Zt("eye","Fly camera to it (F)",()=>Cs(t),"Camera"),Zt("orbit","Set circular orbit",()=>{let o=t.parent;o&&(t.fixed=!1,Ec(t,t.pos,To(o,t.pos,t.m)),ge(`${t.name}: circular orbit`))},"To orbit"),Zt("anchor","Fixed body",()=>{t.fixed=!t.fixed,t.fixed?t.vel=[0,0,0]:t.parent&&(t.vel=To(t.parent,t.pos,t.m)),vn()},t.fixed?"Release":"Pin"),Zt("faster","Speed up 20%",()=>Bp(t,1.2),"Speed up"),Zt("slower","Slow down 20%",()=>Bp(t,.8),"Brake"),Zt("trash","Delete body (Del)",()=>em(t),"Delete")),i.append(r),i.append(Wt("h4","","Physical properties")),Ti(i,"Mass",15,31,()=>On(t.m),o=>{let a=10**o/t.m,l=t.cls;t.m*=a,t.cls!=="star"&&(t.r*=Math.cbrt(a)**(t.cls==="gas"?.3:1)),Jh(t),l!==t.cls&&(t.cls==="star"&&(t.r=696340*(t.m/bi)**.8),_.world.updateParents(),setTimeout(vn,0))},()=>tm(t.m)),Ti(i,"Density",On(100),On(2e4),()=>On(Kh(t)),o=>{t.r=Math.cbrt(t.m/10**o/(4/3*Math.PI))/1e3,Sr(t)},()=>Math.round(Kh(t)).toLocaleString("en")+" kg/m\xB3"),Ti(i,"Temperature",On(3),On(4e4),()=>On(t.T),o=>{t.T=10**o,Sr(t)},()=>`${Math.round(t.T)} K (${Math.round(t.T-273)} \xB0C)`),t.cls!=="star"){Ti(i,"Atmosphere",-6,3,()=>t.atm>0?On(t.atm):-6,a=>{t.atm=a<=-5.9?0:10**a,Sr(t)},()=>t.atm?(t.atm<.01?t.atm.toExponential(1):t.atm.toPrecision(3))+" bar":"none"),Ti(i,"Day length",On(2),On(6e3),()=>On(Math.abs(t.rotH)||24),a=>t.rotH=Math.sign(t.rotH||1)*10**a,()=>Math.abs(t.rotH).toFixed(1)+" h"),Ti(i,"Axial tilt",0,180,()=>t.tilt,a=>{t.tilt=a,Sr(t)},()=>Math.round(t.tilt)+"\xB0"),i.append(Wt("h4","","Composition"));for(let[a,l]of[["iron","Iron"],["rock","Rock types"],["water","Water"],["ice","Ice"],["gas","Gas"]])Ti(i,l,0,100,()=>t.comp[a],c=>{let h=Op(t.comp);t.comp[a]=c;let d=Op(t.comp);t.r*=Math.cbrt(h/d),a==="water"&&t.cls==="rock"&&t.atm>.05&&(c>.8||t.look==="earth")&&(t.look="auto");let u=t.cls;Jh(t),u!==t.cls&&setTimeout(vn,0),Sr(t)},()=>{let c=Object.values(t.comp).reduce((h,d)=>h+d,0)||1;return Math.round(t.comp[a]/c*100)+"%"});let o=Wt("div","grid");o.append(Zt("orbits","Rings",()=>{t.rings=!t.rings,t.dirty=!0},"Rings"),Zt("meteor","Throw an asteroid",()=>I_(t),"Asteroid"),Zt("lava","Flood with lava",()=>{t.lava=Math.min(1,t.lava+.3),t.civ&&(t.civ.pop*=.7),t.dirty=!0,ge(`${t.name}: lava flows flood the surface`)},"Lava"),Zt("bolt","Thunderstorm",()=>{for(let a=0;a<8;a++)setTimeout(()=>{_.world.bodies.includes(t)&&Zp(t,X.norm([Math.random()-.5,Math.random()-.5,Math.random()-.5]),t.r*.18)},a*220);t.scorch=Math.min(1,t.scorch+.08),t.civ&&(t.civ.pop*=.97),Sr(t),ge(`${t.name}: planetary thunderstorm`)},"Lightning"),Zt("virus","Epidemic",()=>{t.civ?(rc(t),ge(`${t.name}: epidemic!`),vn()):ge("Nobody here to get sick")},"Epidemic"),Zt("zombie","Zombie apocalypse",()=>{t.civ?(oc(t),ge(`${t.name}: zombie apocalypse!`),vn()):ge("There is nobody to turn here")},"Zombies"),Zt("water","Repair damage",()=>{t.lava=t.scorch=0,t.craters=[],t.dirty=!0,t.civ&&(t.civ.infected=t.civ.zombies=0)},"Heal")),i.append(o)}t.cls==="rock"&&R_(i,t),_.syncs.forEach(o=>o())}function R_(i,t){if(i.append(Wt("h4","","Intelligent life")),!t.civ){i.append(Wt("div","muted","Nobody lives here."));let r=Wt("div","grid");r.append(Zt("people","Settle people",()=>{t.civ=vr(t,1),vn(),ts()},"Settle people")),i.append(r);return}let e=Wt("div","civ");i.append(e);let n="";_.syncs.push(()=>{let r=t.civ;if(!r)return;let o=r.cur?Ge[r.cur]:null,a=o?`<div class="req"><span>Researching: <em>${ri(o.name)}</em></span><div class="bar"><i style="width:${Math.min(99,(r.prog[o.id]||0)/o.cost*100).toFixed(0)}%"></i></div></div>`:'<div class="muted">No active research</div>';if(r.colony){let c=_.world.byId(r.home),h=ou.map((u,p)=>`<div class="req ${p<r.stage?"done":""}"><span>${u.t}${p===r.stage?" <em>in progress</em>":""}</span><div class="bar"><i style="width:${p<r.stage?100:p===r.stage?Math.min(99,r.science/u.cost*100):0}%"></i></div></div>`).join(""),d=`<div class="era">${Fo(r)} \xB7 founded by: ${ri(c?.name||"\u2014")}</div><div class="stats"><span>Population</span><b>${Zn(r.pop)}</b><span>Technology era</span><b>${Fn[r.era].name}</b><span>Technologies</span><b>${ic(r)}/400</b><span>Supplies</span><b>${r.stage>=2?"self-sufficient":Math.max(0,Math.round(r.supplies))+" days"}</b></div>`+(r.stage<2&&r.supplies<40?`<div class="warn">${Ce("fire",14)} Supplies running out - waiting for a supply ship</div>`:"")+'<div class="muted">Colony research:</div>'+h+(r.log.length?'<div class="log">'+r.log.map(u=>`<div>${ri(u)}</div>`).join("")+"</div>":"");d!==n&&(e.innerHTML=d,n=d);return}let l=`<div class="era">Era ${r.era} of 8: ${Fn[r.era].name}</div><div class="muted">${Fn[r.era].text}</div>
      <div class="stats"><span>Population</span><b>${Zn(r.pop)}</b><span>Technologies</span><b>${ic(r)}/400</b><span>Wood</span><b>${Zn(r.wood)}</b><span>Stone</span><b>${Zn(r.stone)}</b><span>Ore</span><b>${Zn(r.ore)}</b></div>`+a;if(r.stagnant&&(l+=`<div class="warn">${Ce("fire",14)} Stagnation: not enough materials</div>`),r.infected&&(l+=`<div class="warn">${Ce("virus",14)} Infected ${(r.infected*100).toFixed(1)}%</div>`),r.zombies&&(l+=`<div class="warn">${Ce("zombie",14)} Zombies: ${Zn(r.zombies)}</div>`),Math.abs(t.T-r.comfort)>45&&(l+=`<div class="warn">${Ce("fire",14)} Deadly climate</div>`),r.era<8){l+='<div class="muted">Needed for the next era:</div>';let c=au(r);for(let h of Ei[r.era]){let d=bs(r,h),u=h===c,p=d?100:h.tech?Math.min(99,(r.prog[h.tech]||0)/Ge[h.tech].cost*100):0;l+=`<div class="req ${d?"done":""}"><span>${h.t}${!d&&h.m&&r.techs[h.start]?" <em>"+(r.mission===h.m?"mission underway":"preparing")+"</em>":""}</span><div class="bar"><i style="width:${p.toFixed(0)}%"></i></div></div>`}}r.log.length&&(l+='<div class="log">'+r.log.map(c=>`<div>${ri(c)}</div>`).join("")+"</div>"),l!==n&&(e.innerHTML=l,n=l)});let s=Wt("div","grid");if(s.append(Zt("tech","Open the technology tree",()=>lc(wc,t),"Technologies")),s.append(Zt("faster","Skip to the next era",()=>{let r=t.civ;if(r&&r.era<8){for(let o of Ei[r.era])o.m&&(r.done[o.m]=!0);if(ru(r,r.era),_.world.ships=_.world.ships.filter(o=>!(o.home===t.id&&o.mission===r.mission)),r.mission=null,r.cur=0,r.era++,r.pop=Math.max(r.pop,Fn[r.era].cap*.1),r.era===8){let o=_.world.children(t).find(a=>!a.civ);if(o){let a=sc(_.world,o,t,ge,"outpost");a&&(a.stage=1,a.pop=80)}}ge(`${t.name}: ${Fn[r.era].name}`),vn()}},"Era forward"),Zt("slower","Back one era",()=>{let r=t.civ;if(r&&r.era>1){r.era--;for(let o of Ei[r.era])o.m&&delete r.done[o.m];tp(r,r.era),r.prog={},r.cur=0,r.mission=null,vn()}},"Back")),t.civ.techs[fn("Atmosphere Production")])for(let r of[t,..._.world.bodies.filter(o=>o!==t&&o.civ?.colony)].filter(nc).slice(0,6))s.append(Zt("tree","Terraform",()=>{r.civ&&(r.civ.terraform=!r.civ.terraform,ge(`${r.name}: terraforming ${r.civ.terraform?"started":"stopped"}`),vn())},(r.civ?.terraform?"Stop: ":"Terraform: ")+ri(r.name)));i.append(s)}function C_(){_.selected&&_.world.bodies.includes(_.selected)&&_.syncs?.forEach(i=>i())}function Bp(i,t){let e=i.parent,n=e?e.vel:[0,0,0];i.fixed=!1,Ec(i,i.pos,X.add(n,X.mul(X.sub(i.vel,n),t)))}function Ec(i,t,e){let n=X.sub(t,i.pos),s=X.sub(e,i.vel),r=[i];for(let a=0;a<r.length;a++)r.push(..._.world.children(r[a]));let o=_.world.ships.filter(a=>a.mode==="orbit"&&r.some(l=>l.id===a.target));for(let a of r)a.pos=X.add(a.pos,n),a.vel=X.add(a.vel,s);for(let a of o)a.pos=X.add(a.pos,n),a.vel=X.add(a.vel,s)}function em(i){if(_.world.bodies.length<=1){ge("You cannot delete the last body");return}_.world.remove(i),Kp(),vn(),ts()}function I_(i){let t=X.norm([Math.random()-.5,(Math.random()-.5)*.3,Math.random()-.5]),e=Math.max(10,i.r*.03);_.world.add(qi({name:"Asteroid",kind:"debris",cls:"rock",m:2600*4.19*(e*1e3)**3,r:e,T:250,look:"rockdark",pos:X.add(i.pos,X.mul(t,i.r*7)),vel:X.add(i.vel,X.mul(t,-Math.max(6,Math.sqrt(2*xn*i.m/i.r))))})),_.world.updateParents(),(!_.speed||_.speed>3)&&ai(3),ge(`An asteroid is heading for ${i.name}`)}var Sc=[["rock","Rocky",{m:Ss*.5,r:5e3,T:250,atm:.1,look:"mars",comp:{iron:30,rock:70,water:0,ice:0,gas:0}}],["earth","Earth-like",{m:Ss,r:6371,T:288,atm:1,look:"auto",comp:{iron:30,rock:67,water:3,ice:0,gas:0}}],["ice","Icy",{m:Ss*.02,r:1800,T:90,atm:0,look:"europa",comp:{iron:5,rock:30,water:5,ice:60,gas:0}}],["lava","Lava world",{m:Ss*1.4,r:7e3,T:1900,atm:.5,look:"mercury",comp:{iron:35,rock:65,water:0,ice:0,gas:0}}],["moon","Moon",{m:73e21,r:1737,T:250,atm:0,look:"moon",comp:{iron:5,rock:95,water:0,ice:0,gas:0}}],["gas","Gas giant",{m:12e26,r:62e3,T:140,atm:1e3,look:"auto",cls:"gas",comp:{iron:2,rock:3,water:5,ice:5,gas:85}}],["star","Star",{m:bi*.5,r:4e5,T:3900,atm:0,look:"sun",cls:"star",comp:{iron:0,rock:0,water:0,ice:0,gas:100}}]];function Rs(i=!_.create){let t=$t("#create");if(!i){_.create=null,ji.visible=!1,t.classList.add("hidden"),Tr("view");return}Tr("create"),_.create||={preset:1,mass:1,mode:"orbit",speed:25};let e=_.create;t.classList.remove("hidden"),t.innerHTML="";let n=Wt("div","head","<b>New body</b>");n.append(Zt("close","Close",()=>Rs(!1))),t.append(n);let s=Wt("div","grid");Sc.forEach(([,a],l)=>{let c=Wt("button",l===e.preset?"on":"",a);c.onclick=()=>{e.preset=l,Rs(!0)},s.append(c)}),t.append(s),_.syncs||=[];let r=_.syncs;_.syncs=[],Ti(t,"Mass",-2,2,()=>On(e.mass),a=>e.mass=10**a,()=>tm(Sc[e.preset][2].m*e.mass)),t.append(Wt("h4","","Mode"));let o=Wt("div","grid");for(let[a,l,c]of[["fixed","anchor","Fixed"],["orbit","orbit","Orbit"],["crash","crash","Collision"]]){let h=Zt(l,c,()=>{e.mode=a,Rs(!0)},c);e.mode===a&&(h.className="on"),o.append(h)}t.append(o),e.mode==="crash"&&Ti(t,"Impact speed",3,150,()=>e.speed,a=>e.speed=a,()=>Math.round(e.speed)+" km/s"),_.syncs=r,t.append(Wt("div","muted",{fixed:"Click in space: the body will hang in place but still attract the others.",orbit:"Click in space: the body will enter a circular orbit around the nearest host.",crash:"Select a target (click its name in the list), then click where to launch the body from."}[e.mode])),e.mode==="crash"&&t.append(Wt("div","target",`Target: <b>${ri((_.selected||_.focus).name)}</b>`))}function Tr(i){_.mode=i,$t("#moveBtn")?.classList.toggle("on",i==="move"),i!=="create"&&_.create&&(_.create=null,ji.visible=!1,$t("#create").classList.add("hidden")),$t("#hint").textContent=i==="move"?"Move mode: drag a planet with the mouse. M to exit":""}var zp=new fo;function nm(i,t){return zp.setFromCamera({x:i/innerWidth*2-1,y:1-t/innerHeight*2},Ke),zp.ray}function bu(i,t,e=(_.focus.pos[1]-_.cp[1])/fe){let n=nm(i,t),s=(e-n.origin.y)/n.direction.y;if(!(s>0)||s>_.dist*60)return null;let r=n.origin.clone().addScaledVector(n.direction,s);return[r.x*fe+_.cp[0],r.y*fe+_.cp[1],r.z*fe+_.cp[2]]}function bc(i,t){let e=nm(i,t),n=null,s=1/0;for(let r of _.world.bodies){let o=Es(r.pos),a=o.clone().sub(e.origin).dot(e.direction);if(a<0)continue;let l=e.distanceToPoint(o),c=Math.max(r.r/fe,a*.012);l<c&&a<s&&(n=r,s=a)}return n}function im(i,t){let e=_.create,n=_.world,[s,r,o]=Sc[e.preset],a=bu(i,t);if(!a){ge("Tilt the camera to see the orbital plane");return}let l=o.m*e.mass,c=o.r*Math.cbrt(e.mass)**(o.cls==="gas"||o.cls==="star"?.5:1),h=n.bodies.filter(m=>m.created).length+1,d=qi({...structuredClone(o),name:`${r} ${h}`,cls:o.cls||"rock",m:l,r:c,rotH:24,pos:a,vel:[0,0,0],created:!0});if(n.bodies.some(m=>X.dist(m.pos,a)<m.r+c)){ge("Too close to another body");return}let u={pos:a,m:0};n.bodies.push(u),n.updateParents();let p=u.parent;if(n.bodies.splice(n.bodies.indexOf(u),1),n.updateParents(),e.mode==="fixed")d.fixed=!0;else if(e.mode==="orbit")p&&p.m>l*.3?d.vel=To(p,a,l):p&&(d.vel=p.vel.slice());else{let m=_.selected||_.focus,x=X.dist(m.pos,a),f=x/e.speed,g=m.fixed?[0,0,0]:m.vel,v=X.add(m.pos,X.mul(g,Math.min(f,30*ws)));d.vel=X.mul(X.norm(X.sub(v,a)),e.speed);let S=(f>30*ws,g);x<5e6&&(d.vel=X.add(X.mul(X.norm(X.sub(m.pos,a)),e.speed),S)),_.speed?f/Wo[_.speed][0]<3&&ai(Wo.findIndex(([M])=>M>=f/8)):ai(3)}n.add(d),Vp(d)&&Math.random()<.2&&(d.civ=vr(d,1),ge(`${d.name}: intelligent life has appeared!`)),n.updateParents(),ts(),Ri(d)}var Ee=null,oi=Ai.domElement;oi.addEventListener("contextmenu",i=>i.preventDefault());oi.addEventListener("pointerdown",i=>{if(!_.menu){if(_.surface){i.button===0&&(document.pointerLockElement||oi.requestPointerLock?.()?.catch?.(()=>{}),_.surface.tool!=="look"&&(_.holding=!0,["water","lava","dig","raise"].includes(_.surface.tool)||_.surface.use(_.surface.tool))),Ee={x:i.clientX,y:i.clientY};return}if(oi.setPointerCapture(i.pointerId),Ee={x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,button:i.button},_.mode==="move"&&i.button===0){let t=bc(i.clientX,i.clientY);t&&(Ee.body=t,t.held=!0,Ri(t),Ee.rel=t.parent?X.sub(t.vel,t.parent.vel):[0,0,0],Ee.dist=t.parent?X.dist(t.pos,t.parent.pos):0)}}});addEventListener("pointermove",i=>{if(_.surface){let n=document.pointerLockElement===oi;if(n||Ee){let s=n?i.movementX:i.clientX-Ee.x,r=n?i.movementY:i.clientY-Ee.y;_.surface.yaw-=s*.0024,_.surface.pitch=Math.max(-1.55,Math.min(1.55,_.surface.pitch-r*.0024)),Ee&&(Ee.x=i.clientX,Ee.y=i.clientY)}return}if(_.create&&!_.menu){let n=bu(i.clientX,i.clientY);ji.visible=!!n&&i.target===oi,n&&(ji.position.copy(Es(n)),ji.scale.setScalar(Math.max(Sc[_.create.preset][2].r/fe,ji.position.distanceTo(Ke.position)*.012)))}if(!Ee)return;let t=i.clientX-Ee.x,e=i.clientY-Ee.y;if(Ee.x=i.clientX,Ee.y=i.clientY,Ee.body){let n=Ee.body,s=bu(i.clientX,i.clientY,Es(n.pos).y);s&&Ec(n,s,n.vel)}else _.menu?(_.look.x+=t*.0016,_.look.y+=e*.0016):(_.yaw-=t*.0035,_.pitch=Math.max(-1.55,Math.min(1.55,_.pitch-e*.0035)),_.tw=null)});var Go={t:0,x:0,y:0};addEventListener("pointerup",i=>{if(i.pointerType==="touch"&&!_.surface&&!_.menu&&Ee&&Math.hypot(i.clientX-Ee.sx,i.clientY-Ee.sy)<8&&i.target===oi){let e=performance.now();if(e-Go.t<350&&Math.hypot(i.clientX-Go.x,i.clientY-Go.y)<30){let n=bc(i.clientX,i.clientY);n&&Ri(n,!0),Go.t=0}else Go={t:e,x:i.clientX,y:i.clientY}}if(_.holding=!1,!Ee)return;let t=Ee;if(Ee=null,!_.surface){if(t.body){let e=t.body;e.held=!1,_.world.updateParents(),e.parent&&!e.fixed&&Math.hypot(i.clientX-t.sx,i.clientY-t.sy)>4&&Ec(e,e.pos,To(e.parent,e.pos,e.m)),ts();return}if(Math.hypot(i.clientX-t.sx,i.clientY-t.sy)<5&&t.button===0&&i.target===oi)if(_.create)im(i.clientX,i.clientY);else{let e=bc(i.clientX,i.clientY);e&&Ri(e)}}});oi.addEventListener("dblclick",i=>{if(!_.surface&&!_.menu){let t=bc(i.clientX,i.clientY);t&&Ri(t,!0)}});addEventListener("wheel",i=>{if(i.target===oi){if(_.surface&&_.surface.fly){Xo(_.camMult*Math.exp(-Math.sign(i.deltaY)*.18)),ge(`Flight speed \xD7${_.camMult.toFixed(2)}`);return}if(_.surface){let t=Ts.findIndex(e=>e[0]===_.surface.tool);qo(Ts[(t+Math.sign(i.deltaY)+Ts.length)%Ts.length][0]);return}_.menu||!_.world||Xo(_.camMult*Math.exp(-Math.sign(i.deltaY)*.18))}},{passive:!0});addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"&&i.target.type==="text"||i.target.tagName==="INPUT"&&!i.target.type||_.menu)return;if(_.keys[i.code]=!0,["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyC","Space"].includes(i.code)&&!_.surface&&i.preventDefault(),_.surface){let e=_.surface;if(["Space","Tab"].includes(i.code)&&i.preventDefault(),i.repeat)return;let n=Ts.findIndex((s,r)=>i.code===(r<9?"Digit"+(r+1):["Digit0","Minus","Equal"][r-9]));n>=0&&qo(Ts[n][0]),i.code==="KeyF"&&(e.fly=!e.fly,ge(e.fly?"Flight on (space up, C down)":"Flight off")),i.code==="KeyT"&&_.world.bodies.forEach(s=>{s===e.body&&(s.spin+=.8)}),i.code==="KeyH"&&$t("#help").classList.toggle("hidden");return}let t={KeyY:()=>lc(wc,_.selected),KeyP:Qp,Comma:()=>ai(_.speed-1),Period:()=>ai(_.speed+1),KeyN:()=>Rs(),KeyM:()=>Tr(_.mode==="move"?"view":"move"),KeyO:()=>_.orbits=!_.orbits,KeyH:()=>$t("#help").classList.toggle("hidden"),Tab:()=>$t("#list").classList.toggle("hidden"),KeyF:()=>{_.follow?x_():_.selected&&Cs(_.selected)},BracketLeft:()=>Xo(_.camMult/1.5),BracketRight:()=>Xo(_.camMult*1.5),Delete:()=>_.selected&&em(_.selected),Escape:()=>{Rs(!1),Tr("view"),$t("#help").classList.add("hidden")}};t[i.code]&&(i.preventDefault(),t[i.code]())});addEventListener("keyup",i=>{_.keys[i.code]=!1});addEventListener("blur",()=>{_.keys={},_.surface&&(_.surface.keys=_.keys),_.holding=!1});addEventListener("resize",()=>{Ai.setSize(innerWidth,innerHeight),Ke.aspect=innerWidth/innerHeight,Ke.updateProjectionMatrix(),_.surface&&(_.surface.camera.aspect=Ke.aspect,_.surface.camera.updateProjectionMatrix())});var Ts=[["look","eye","Look"],["water","water","Water"],["lava","lava","Lava"],["lightning","bolt","Lightning"],["meteor","meteor","Meteor"],["fire","fire","Fire"],["dig","dig","Dig"],["raise","mound","Raise"],["ball","ball","Throw"],["plant","tree","Plant"],["epidemic","virus","Epidemic"],["zombie","zombie","Zombies"]];function qo(i){_.surface.tool=i,document.querySelectorAll("#tools button").forEach(t=>t.classList.toggle("on",t.dataset.t===i))}function sm(i){let t=Eu(i),e=t.clone().invert(),n=new F(_.cp[0]-i.pos[0],_.cp[1]-i.pos[1],_.cp[2]-i.pos[2]).applyQuaternion(e),s=n.length()*1e3,r=n.clone().normalize(),o=e.clone().multiply(new Ie().setFromEuler(new mn(_.pitch,_.yaw,_.roll,"YXZ"))),a=new F(..._.cv).applyQuaternion(e).multiplyScalar(1e3),l=_.cache&&_.cache.body===i?_.cache.surface:null;try{l||(Tc(),l=new fc(wc,i,Math.asin(r.y),Math.atan2(-r.z,r.x),!0)),_.cache=null,l.keys=_.keys,l.camera.aspect=Ke.aspect,l.camera.updateProjectionMatrix(),l.place(r.toArray(),s-l.T.R,o,a.toArray())}catch(c){console.error(c),_.enterCool=5;return}_.surface=l,_.selected=i,_.focus=i,_.holding=!1,document.body.classList.add("landed"),Tr("view"),$t("#help").classList.add("hidden"),qo("look"),rm(),_.speed>3&&ai(3),$t("#hint").textContent=""}function Tu(){let i=_.surface;if(!i)return;document.exitPointerLock?.();let t=i.body,e=Eu(t),n=i.exitState(),s=new F(...n.P).applyQuaternion(e).multiplyScalar(.001);_.cp=[t.pos[0]+s.x,t.pos[1]+s.y,t.pos[2]+s.z];let r=new mn().setFromQuaternion(e.clone().multiply(n.q),"YXZ");_.yaw=r.y,_.pitch=r.x,_.roll=r.z;let o=new F(...n.v).applyQuaternion(e).multiplyScalar(.001);_.cv=[o.x,o.y,o.z],_.cache={body:t,surface:i,t:_.time},_.surface=null,_.holding=!1,_.enterCool=2,_.tw=null,_.follow=t,_.auto=!0,_.fp=t.pos.slice(),document.body.classList.remove("landed"),$t("#underwater").classList.remove("on"),vn()}function Tc(){_.cache&&(_.cache.surface.dispose(),_.cache=null)}function Xo(i){_.camMult=Math.max(.001,Math.min(1e3,i)),As();let t=$t("#camrange");t&&(t.value=Math.log10(_.camMult))}function P_(){let i=$t("#tools");Ts.forEach(([e,n,s],r)=>{let o=Wt("button","",`<small>${["1","2","3","4","5","6","7","8","9","0","-","="][r]}</small>${Ce(n,26)}<span>${s}</span>`);o.dataset.t=e,o.onclick=()=>{qo(e),o.blur()},i.append(o)}),$t("#surfbar").append(jp(),Zt("fly","Flight mode (F)",()=>_.surface.fly=!_.surface.fly,"Fly"),Zt("sunicon","Advance time of day (T)",()=>_.surface.body.spin+=.8,"Time of day"),Zt("people","Teleport to a settlement",()=>{let e=_.surface,n=e.siteList().length;if(!n){ge("There are no settlements here");return}e.siteIdx=((e.siteIdx??-1)+1)%n,e.gotoSite(e.siteIdx)},"To settlement"),Zt("planet","Random point on the planet",()=>_.surface.gotoRandom(),"Random spot"))}function rm(){if(!_.surface)return;let i=_.surface.body.civ;$t("#surfinfo").innerHTML=ri(_.surface.info())+(i?`<br><small>Population ${Zn(i.pop)}${i.infected?" \xB7 epidemic":""}${i.zombies?" \xB7 zombies "+Zn(i.zombies):""}</small>`:"")}function kp(i){$t("#loading").classList.remove("hidden"),setTimeout(()=>{i(),requestAnimationFrame(()=>requestAnimationFrame(()=>$t("#loading").classList.add("hidden")))},40)}async function L_(){T_(),P_(),Pp(_,{setCamMult:Xo}),Ho()&&$t("#list").classList.add("hidden"),$t("#help .close").onclick=()=>$t("#help").classList.add("hidden");let i=await m_();_.world=new dr(Zh());let t=_.world.bodies.find(n=>n.key==="earth");Cs(t,!0),_.dist=t.r/fe*2.1,_.look.set(.3,.2),_.selected=null,requestAnimationFrame(Jp),setTimeout(()=>{$t("#loading").classList.add("hidden");let n=$t("#menubtns");if(i){let o=Wt("button","wide",Ce("play")+"Continue");o.onclick=()=>kp(()=>{try{p_(i)}catch(a){console.error(a),ge("Save file corrupted, a new game was started"),vc()}}),n.append(o)}let s=Wt("button","wide",Ce("planet")+"New game");s.onclick=()=>kp(vc),n.append(s);let r=Wt("button","wide",Ce("help")+"Controls");r.onclick=()=>$t("#help").classList.toggle("hidden"),n.append(r)},100);function e(n,s,r,o=.05){let a=new F(Math.cos(s)*Math.cos(r),Math.sin(s),-Math.cos(s)*Math.sin(r)).applyQuaternion(Eu(n)).multiplyScalar(n.r+o);_.cp=[n.pos[0]+a.x,n.pos[1]+a.y,n.pos[2]+a.z],_.cv=[0,0,0],_.follow=n,_.auto=!0,_.fp=n.pos.slice(),_.tw=null,_.enterCool=0}window.__u={landAt:e,found:(n,s)=>{let r=sc(_.world,n,s,ge,"outpost");r&&(r.stage=1,r.pop=80)},S:_,newGame:vc,enterSurface:sm,exitSurface:Tu,focusOn:Cs,select:Ri,setSpeed:ai,toggleCreate:Rs,placeBody:im,setTool:qo}}addEventListener("beforeunload",()=>{_.world&&!_.menu&&navigator.sendBeacon?.("save",Xp())});addEventListener("error",i=>ge("Error: "+i.message));L_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
