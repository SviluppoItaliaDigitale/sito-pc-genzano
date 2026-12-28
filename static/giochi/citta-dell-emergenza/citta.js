/* La città dell'emergenza, Protezione Civile Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});
if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rh=0,gl=1,ah=2;var _l=1,eo=2,Jn=3,ai=0,nn=1,pn=2,Kn=0,oi=1,Ri=2,vl=3,yl=4,oh=5,Ti=100,ch=101,lh=102,uh=103,hh=104,dh=200,fh=201,ph=202,mh=203,Ta=204,Aa=205,xh=206,gh=207,_h=208,vh=209,yh=210,bh=211,Mh=212,Sh=213,Th=214,to=0,no=1,io=2,Yi=3,so=4,ro=5,ao=6,oo=7,bl=0,Ah=1,wh=2,ui=0,Eh=1,Ch=2,Rh=3,co=4,Ih=5,Ph=6,Lh=7;var Ml=300,ns=301,is=302,lo=303,uo=304,Lr=306,wa=1e3,Wn=1001,Ea=1002,xn=1003,Dh=1004;var Dr=1005;var An=1006,ho=1007;var Ii=1008;var On=1009,Sl=1010,Tl=1011,zs=1012,fo=1013,Pi=1014,Bn=1015,ss=1016,po=1017,mo=1018,ks=1020,Al=35902,wl=35899,El=1021,Cl=1022,Rn=1023,Is=1026,Vs=1027,xo=1028,go=1029,_o=1030,vo=1031;var yo=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,bo=35840,Mo=35841,So=35842,To=35843,Ao=36196,wo=37492,Eo=37496,Co=37808,Ro=37809,Io=37810,Po=37811,Lo=37812,Do=37813,No=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Vo=37821,Go=36492,Ho=36494,Wo=36495,qo=36283,Xo=36284,Yo=36285,$o=36286;var ar=2300,Ca=2301,Sa=2302,cl=2400,ll=2401,ul=2402;var Nh=3200,Uh=3201;var Rl=0,Fh=1,hi="",en="srgb",$i="srgb-linear",or="linear",Rt="srgb";var Xi=7680;var hl=519,Oh=512,Bh=513,zh=514,Il=515,kh=516,Vh=517,Gh=518,Hh=519,dl=35044;var Pl="300 es",Un=2e3,cr=2001;function Ll(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=lr("canvas");return i.style.display="block",i}var Pu={},Ps=null;function Dl(...i){let e="THREE."+i.shift();Ps?Ps("log",e,...i):console.log(e,...i)}function je(...i){let e="THREE."+i.shift();Ps?Ps("warn",e,...i):console.warn(e,...i)}function ft(...i){let e="THREE."+i.shift();Ps?Ps("error",e,...i):console.error(e,...i)}function Ls(...i){let e=i.join(" ");e in Pu||(Pu[e]=!0,je(...i))}function qh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,Ra=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Wd(i,e){return(i%e+e)%e}function Nc(i,e,t){return(1-t)*i+t*e}function Ks(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,c){let u=n[s+0],h=n[s+1],d=n[s+2],f=n[s+3],p=a[o+0],g=a[o+1],b=a[o+2],_=a[o+3];if(c<=0){e[t+0]=u,e[t+1]=h,e[t+2]=d,e[t+3]=f;return}if(c>=1){e[t+0]=p,e[t+1]=g,e[t+2]=b,e[t+3]=_;return}if(f!==_||u!==p||h!==g||d!==b){let v=u*p+h*g+d*b+f*_;v<0&&(p=-p,g=-g,b=-b,_=-_,v=-v);let x=1-c;if(v<.9995){let E=Math.acos(v),w=Math.sin(E);x=Math.sin(x*E)/w,c=Math.sin(c*E)/w,u=u*x+p*c,h=h*x+g*c,d=d*x+b*c,f=f*x+_*c}else{u=u*x+p*c,h=h*x+g*c,d=d*x+b*c,f=f*x+_*c;let E=1/Math.sqrt(u*u+h*h+d*d+f*f);u*=E,h*=E,d*=E,f*=E}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,o){let c=n[s],u=n[s+1],h=n[s+2],d=n[s+3],f=a[o],p=a[o+1],g=a[o+2],b=a[o+3];return e[t]=c*b+d*f+u*g-h*p,e[t+1]=u*b+d*p+h*f-c*g,e[t+2]=h*b+d*g+c*p-u*f,e[t+3]=d*b-c*f-u*p-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,o=e._order,c=Math.cos,u=Math.sin,h=c(n/2),d=c(s/2),f=c(a/2),p=u(n/2),g=u(s/2),b=u(a/2);switch(o){case"XYZ":this._x=p*d*f+h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f-p*g*b;break;case"YXZ":this._x=p*d*f+h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f+p*g*b;break;case"ZXY":this._x=p*d*f-h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f-p*g*b;break;case"ZYX":this._x=p*d*f-h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f+p*g*b;break;case"YZX":this._x=p*d*f+h*g*b,this._y=h*g*f+p*d*b,this._z=h*d*b-p*g*f,this._w=h*d*f-p*g*b;break;case"XZY":this._x=p*d*f-h*g*b,this._y=h*g*f-p*d*b,this._z=h*d*b+p*g*f,this._w=h*d*f+p*g*b;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],c=t[5],u=t[9],h=t[2],d=t[6],f=t[10],p=n+c+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-u)*g,this._y=(a-h)*g,this._z=(o-s)*g}else if(n>c&&n>f){let g=2*Math.sqrt(1+n-c-f);this._w=(d-u)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(a+h)/g}else if(c>f){let g=2*Math.sqrt(1+c-n-f);this._w=(a-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+f-n-c);this._w=(o-s)/g,this._x=(a+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,o=e._w,c=t._x,u=t._y,h=t._z,d=t._w;return this._x=n*d+o*c+s*h-a*u,this._y=s*d+o*u+a*c-n*h,this._z=a*d+o*h+n*u-s*c,this._w=o*d-n*c-s*u-a*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,a=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,a=-a,o=-o,c=-c);let u=1-t;if(c<.9995){let h=Math.acos(c),d=Math.sin(h);u=Math.sin(u*h)/d,t=Math.sin(t*h)/d,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+o*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,c=e.z,u=e.w,h=2*(o*s-c*n),d=2*(c*t-a*s),f=2*(a*n-o*t);return this.x=t+u*h+o*f-c*d,this.y=n+u*d+c*h-a*f,this.z=s+u*f+a*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,o=t.x,c=t.y,u=t.z;return this.x=s*u-a*c,this.y=a*o-n*u,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new G,Lu=new li,it=class i{constructor(e,t,n,s,a,o,c,u,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,c,u,h)}set(e,t,n,s,a,o,c,u,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=c,d[3]=t,d[4]=a,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,o=n[0],c=n[3],u=n[6],h=n[1],d=n[4],f=n[7],p=n[2],g=n[5],b=n[8],_=s[0],v=s[3],x=s[6],E=s[1],w=s[4],P=s[7],D=s[2],C=s[5],B=s[8];return a[0]=o*_+c*E+u*D,a[3]=o*v+c*w+u*C,a[6]=o*x+c*P+u*B,a[1]=h*_+d*E+f*D,a[4]=h*v+d*w+f*C,a[7]=h*x+d*P+f*B,a[2]=p*_+g*E+b*D,a[5]=p*v+g*w+b*C,a[8]=p*x+g*P+b*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8];return t*o*d-t*c*h-n*a*d+n*c*u+s*a*h-s*o*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],f=d*o-c*h,p=c*u-d*a,g=h*a-o*u,b=t*f+n*p+s*g;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/b;return e[0]=f*_,e[1]=(s*h-d*n)*_,e[2]=(c*n-s*o)*_,e[3]=p*_,e[4]=(d*t-s*u)*_,e[5]=(s*a-c*t)*_,e[6]=g*_,e[7]=(n*u-h*t)*_,e[8]=(o*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,c){let u=Math.cos(a),h=Math.sin(a);return this.set(n*u,n*h,-n*(u*o+h*c)+o+e,-s*h,s*u,-s*(-h*o+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new it,Du=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Rt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ls("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ls("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:or,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var _t=qd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=lr("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=ri(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?a.push(Oc(s[o].image)):a.push(Oc(s[o]))}else a=Oc(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Yd=0,Bc=new G,fn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,a=An,o=Ii,c=Rn,u=On,h=i.DEFAULT_ANISOTROPY,d=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Br(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wa:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wa:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ml;fn.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,u=e.elements,h=u[0],d=u[4],f=u[8],p=u[1],g=u[5],b=u[9],_=u[2],v=u[6],x=u[10];if(Math.abs(d-p)<.01&&Math.abs(f-_)<.01&&Math.abs(b-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+_)<.1&&Math.abs(b+v)<.1&&Math.abs(h+g+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(h+1)/2,P=(g+1)/2,D=(x+1)/2,C=(d+p)/4,B=(f+_)/4,X=(b+v)/4;return w>P&&w>D?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=C/n,a=B/n):P>D?P<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(P),n=C/s,a=X/s):D<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(D),n=B/a,s=X/a),this.set(n,s,a,t),this}let E=Math.sqrt((v-b)*(v-b)+(f-_)*(f-_)+(p-d)*(p-d));return Math.abs(E)<.001&&(E=1),this.x=(v-b)/E,this.y=(f-_)/E,this.z=(p-d)/E,this.w=Math.acos((h+g+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},a=new fn(s);this.textures=[];let o=n.count;for(let c=0;c<o;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(a,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),ea.subVectors(this.max,Qs),gs.subVectors(e.a,Qs),_s.subVectors(e.b,Qs),vs.subVectors(e.c,Qs),gi.subVectors(_s,gs),_i.subVectors(vs,_s),Gi.subVectors(gs,vs);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return!zc(t,gs,_s,vs,ea)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,gs,_s,vs,ea))?!1:(ta.crossVectors(gi,_i),t=[ta.x,ta.y,ta.z],zc(t,gs,_s,vs,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new G,new G,new G,new G,new G,new G,new G,new G],Ln=new G,jr=new Xn,gs=new G,_s=new G,vs=new G,gi=new G,_i=new G,Gi=new G,Qs=new G,ea=new G,ta=new G,Hi=new G;function zc(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Hi.fromArray(i,a);let c=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),u=e.dot(Hi),h=t.dot(Hi),d=n.dot(Hi);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>c)return!1}return!0}var $d=new Xn,js=new G,kc=new G,Yn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(kc)),this.expandByPoint(js.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new G,Vc=new G,na=new G,vi=new G,Gc=new G,ia=new G,Hc=new G,Ns=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Vc);let a=e.distanceTo(t)*.5,o=-this.direction.dot(na),c=vi.dot(this.direction),u=-vi.dot(na),h=vi.lengthSq(),d=Math.abs(1-o*o),f,p,g,b;if(d>0)if(f=o*u-c,p=o*c-u,b=a*d,f>=0)if(p>=-b)if(p<=b){let _=1/d;f*=_,p*=_,g=f*(f+o*p+2*c)+p*(o*f+p+2*u)+h}else p=a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;else p=-a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;else p<=-b?(f=Math.max(0,-(-o*a+c)),p=f>0?-a:Math.min(Math.max(-a,-u),a),g=-f*f+p*(p+2*u)+h):p<=b?(f=0,p=Math.min(Math.max(-a,-u),a),g=p*(p+2*u)+h):(f=Math.max(0,-(o*a+c)),p=f>0?a:Math.min(Math.max(-a,-u),a),g=-f*f+p*(p+2*u)+h);else p=o>0?-a:a,f=Math.max(0,-(o*p+c)),g=-f*f+p*(p+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(na,p),g}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,a=e.radius*e.radius;if(s>a)return null;let o=Math.sqrt(a-s),c=n-o,u=n+o;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,c,u,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),d>=0?(a=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(a=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-p.z)*f,u=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,u=(e.min.z-p.z)*f),n>u||c>s)||((c>n||n!==n)&&(n=c),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,a){Gc.subVectors(t,e),ia.subVectors(n,e),Hc.crossVectors(Gc,ia);let o=this.direction.dot(Hc),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;vi.subVectors(this.origin,e);let u=c*this.direction.dot(ia.crossVectors(vi,ia));if(u<0)return null;let h=c*this.direction.dot(Gc.cross(vi));if(h<0||u+h>o)return null;let d=-c*vi.dot(Hc);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v)}set(e,t,n,s,a,o,c,u,h,d,f,p,g,b,_,v){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=a,x[5]=o,x[9]=c,x[13]=u,x[2]=h,x[6]=d,x[10]=f,x[14]=p,x[3]=g,x[7]=b,x[11]=_,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),a=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let p=o*d,g=o*f,b=c*d,_=c*f;t[0]=u*d,t[4]=-u*f,t[8]=h,t[1]=g+b*h,t[5]=p-_*h,t[9]=-c*u,t[2]=_-p*h,t[6]=b+g*h,t[10]=o*u}else if(e.order==="YXZ"){let p=u*d,g=u*f,b=h*d,_=h*f;t[0]=p+_*c,t[4]=b*c-g,t[8]=o*h,t[1]=o*f,t[5]=o*d,t[9]=-c,t[2]=g*c-b,t[6]=_+p*c,t[10]=o*u}else if(e.order==="ZXY"){let p=u*d,g=u*f,b=h*d,_=h*f;t[0]=p-_*c,t[4]=-o*f,t[8]=b+g*c,t[1]=g+b*c,t[5]=o*d,t[9]=_-p*c,t[2]=-o*h,t[6]=c,t[10]=o*u}else if(e.order==="ZYX"){let p=o*d,g=o*f,b=c*d,_=c*f;t[0]=u*d,t[4]=b*h-g,t[8]=p*h+_,t[1]=u*f,t[5]=_*h+p,t[9]=g*h-b,t[2]=-h,t[6]=c*u,t[10]=o*u}else if(e.order==="YZX"){let p=o*u,g=o*h,b=c*u,_=c*h;t[0]=u*d,t[4]=_-p*f,t[8]=b*f+g,t[1]=f,t[5]=o*d,t[9]=-c*d,t[2]=-h*d,t[6]=g*f+b,t[10]=p-_*f}else if(e.order==="XZY"){let p=o*u,g=o*h,b=c*u,_=c*h;t[0]=u*d,t[4]=-f,t[8]=h*d,t[1]=p*f+_,t[5]=o*d,t[9]=g*f-b,t[2]=b*f-g,t[6]=c*d,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),yi.crossVectors(n,Sn),yi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),yi.crossVectors(n,Sn)),yi.normalize(),sa.crossVectors(Sn,yi),s[0]=yi.x,s[4]=sa.x,s[8]=Sn.x,s[1]=yi.y,s[5]=sa.y,s[9]=Sn.y,s[2]=yi.z,s[6]=sa.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,o=n[0],c=n[4],u=n[8],h=n[12],d=n[1],f=n[5],p=n[9],g=n[13],b=n[2],_=n[6],v=n[10],x=n[14],E=n[3],w=n[7],P=n[11],D=n[15],C=s[0],B=s[4],X=s[8],A=s[12],S=s[1],k=s[5],q=s[9],Z=s[13],ee=s[2],re=s[6],ie=s[10],j=s[14],Q=s[3],fe=s[7],ge=s[11],ke=s[15];return a[0]=o*C+c*S+u*ee+h*Q,a[4]=o*B+c*k+u*re+h*fe,a[8]=o*X+c*q+u*ie+h*ge,a[12]=o*A+c*Z+u*j+h*ke,a[1]=d*C+f*S+p*ee+g*Q,a[5]=d*B+f*k+p*re+g*fe,a[9]=d*X+f*q+p*ie+g*ge,a[13]=d*A+f*Z+p*j+g*ke,a[2]=b*C+_*S+v*ee+x*Q,a[6]=b*B+_*k+v*re+x*fe,a[10]=b*X+_*q+v*ie+x*ge,a[14]=b*A+_*Z+v*j+x*ke,a[3]=E*C+w*S+P*ee+D*Q,a[7]=E*B+w*k+P*re+D*fe,a[11]=E*X+w*q+P*ie+D*ge,a[15]=E*A+w*Z+P*j+D*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],c=e[5],u=e[9],h=e[13],d=e[2],f=e[6],p=e[10],g=e[14],b=e[3],_=e[7],v=e[11],x=e[15];return b*(+a*u*f-s*h*f-a*c*p+n*h*p+s*c*g-n*u*g)+_*(+t*u*g-t*h*p+a*o*p-s*o*g+s*h*d-a*u*d)+v*(+t*h*f-t*c*g-a*o*f+n*o*g+a*c*d-n*h*d)+x*(-s*c*d-t*u*f+t*c*p+s*o*f-n*o*p+n*u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],c=e[5],u=e[6],h=e[7],d=e[8],f=e[9],p=e[10],g=e[11],b=e[12],_=e[13],v=e[14],x=e[15],E=f*v*h-_*p*h+_*u*g-c*v*g-f*u*x+c*p*x,w=b*p*h-d*v*h-b*u*g+o*v*g+d*u*x-o*p*x,P=d*_*h-b*f*h+b*c*g-o*_*g-d*c*x+o*f*x,D=b*f*u-d*_*u-b*c*p+o*_*p+d*c*v-o*f*v,C=t*E+n*w+s*P+a*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return e[0]=E*B,e[1]=(_*p*a-f*v*a-_*s*g+n*v*g+f*s*x-n*p*x)*B,e[2]=(c*v*a-_*u*a+_*s*h-n*v*h-c*s*x+n*u*x)*B,e[3]=(f*u*a-c*p*a-f*s*h+n*p*h+c*s*g-n*u*g)*B,e[4]=w*B,e[5]=(d*v*a-b*p*a+b*s*g-t*v*g-d*s*x+t*p*x)*B,e[6]=(b*u*a-o*v*a-b*s*h+t*v*h+o*s*x-t*u*x)*B,e[7]=(o*p*a-d*u*a+d*s*h-t*p*h-o*s*g+t*u*g)*B,e[8]=P*B,e[9]=(b*f*a-d*_*a-b*n*g+t*_*g+d*n*x-t*f*x)*B,e[10]=(o*_*a-b*c*a+b*n*h-t*_*h-o*n*x+t*c*x)*B,e[11]=(d*c*a-o*f*a-d*n*h+t*f*h+o*n*g-t*c*g)*B,e[12]=D*B,e[13]=(d*_*s-b*f*s+b*n*p-t*_*p-d*n*v+t*f*v)*B,e[14]=(b*c*s-o*_*s-b*n*u+t*_*u+o*n*v-t*c*v)*B,e[15]=(o*f*s-d*c*s+d*n*u-t*f*u-o*n*p+t*c*p)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,c=e.y,u=e.z,h=a*o,d=a*c;return this.set(h*o+n,h*c-s*u,h*u+s*c,0,h*c+s*u,d*c+n,d*u-s*o,0,h*u-s*c,d*u+s*o,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,o=t._y,c=t._z,u=t._w,h=a+a,d=o+o,f=c+c,p=a*h,g=a*d,b=a*f,_=o*d,v=o*f,x=c*f,E=u*h,w=u*d,P=u*f,D=n.x,C=n.y,B=n.z;return s[0]=(1-(_+x))*D,s[1]=(g+P)*D,s[2]=(b-w)*D,s[3]=0,s[4]=(g-P)*C,s[5]=(1-(p+x))*C,s[6]=(v+E)*C,s[7]=0,s[8]=(b+w)*B,s[9]=(v-E)*B,s[10]=(1-(p+_))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),c=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let h=1/a,d=1/o,f=1/c;return Dn.elements[0]*=h,Dn.elements[1]*=h,Dn.elements[2]*=h,Dn.elements[4]*=d,Dn.elements[5]*=d,Dn.elements[6]*=d,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,a,o,c=Un,u=!1){let h=this.elements,d=2*a/(t-e),f=2*a/(n-s),p=(t+e)/(t-e),g=(n+s)/(n-s),b,_;if(u)b=a/(o-a),_=o*a/(o-a);else if(c===Un)b=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(c===cr)b=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,o,c=Un,u=!1){let h=this.elements,d=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),g=-(n+s)/(n-s),b,_;if(u)b=1/(o-a),_=o/(o-a);else if(c===Un)b=-2/(o-a),_=-(o+a)/(o-a);else if(c===cr)b=-1/(o-a),_=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=f,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=b,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new G,Dn=new Mt,Zd=new G(0,0,0),Jd=new G(1,1,1),yi=new G,sa=new G,Sn=new G,Uu=new Mt,Fu=new li,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],o=s[4],c=s[8],u=s[1],h=s[5],d=s[9],f=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-d,g),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,Ou=new G,bs=new li,ti=new Mt,ra=new G,er=new G,Qd=new G,jd=new li,Bu=new G(1,0,0),zu=new G(0,1,0),ku=new G(0,0,1),Vu={type:"added"},ef={type:"removed"},Ms={type:"childadded",child:null},Wc={type:"childremoved",child:null},Wt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Fn,n=new li,s=new G(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new it}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(er,ra,this.up):ti.lookAt(ra,er,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ti),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let f=u[h];a(e.shapes,f)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(a(e.materials,this.material[u]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];s.animations.push(a(e.animations,u))}}if(t){let c=o(e.geometries),u=o(e.materials),h=o(e.textures),d=o(e.images),f=o(e.shapes),p=o(e.skeletons),g=o(e.animations),b=o(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),b.length>0&&(n.nodes=b)}return n.object=s,n;function o(c){let u=[];for(let h in c){let d=c[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new G(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new G,ni=new G,qc=new G,ii=new G,Ss=new G,Ts=new G,Gu=new G,Xc=new G,Yc=new G,$c=new G,Zc=new Ct,Jc=new Ct,Kc=new Ct,Si=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Nn.subVectors(s,t),ni.subVectors(n,t),qc.subVectors(e,t);let o=Nn.dot(Nn),c=Nn.dot(ni),u=Nn.dot(qc),h=ni.dot(ni),d=ni.dot(qc),f=o*h-c*c;if(f===0)return a.set(0,0,0),null;let p=1/f,g=(h*u-c*d)*p,b=(o*d-c*u)*p;return a.set(1-g-b,b,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,a,o,c,u){return this.getBarycoord(e,t,n,s,ii)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,ii.x),u.addScaledVector(o,ii.y),u.addScaledVector(c,ii.z),u)}static getInterpolatedAttribute(e,t,n,s,a,o){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,a.x),o.addScaledVector(Jc,a.y),o.addScaledVector(Kc,a.z),o}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ni.subVectors(e,t),Nn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,o,c;Ss.subVectors(s,n),Ts.subVectors(a,n),Xc.subVectors(e,n);let u=Ss.dot(Xc),h=Ts.dot(Xc);if(u<=0&&h<=0)return t.copy(n);Yc.subVectors(e,s);let d=Ss.dot(Yc),f=Ts.dot(Yc);if(d>=0&&f<=d)return t.copy(s);let p=u*f-d*h;if(p<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(Ss,o);$c.subVectors(e,a);let g=Ss.dot($c),b=Ts.dot($c);if(b>=0&&g<=b)return t.copy(a);let _=g*h-u*b;if(_<=0&&h>=0&&b<=0)return c=h/(h-b),t.copy(n).addScaledVector(Ts,c);let v=d*b-g*f;if(v<=0&&f-d>=0&&g-b>=0)return Gu.subVectors(a,s),c=(f-d)/(f-d+(g-b)),t.copy(s).addScaledVector(Gu,c);let x=1/(v+_+p);return o=_*x,c=p*x,t.copy(n).addScaledVector(Ss,o).addScaledVector(Ts,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Wd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=Qc(o,a,e+1/3),this.g=Qc(o,a,e),this.b=Qc(o,a,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return _t.workingToColorSpace(cn.copy(this),e),Math.round(ht(cn.r*255,0,255))*65536+Math.round(ht(cn.g*255,0,255))*256+Math.round(ht(cn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,a=cn.b,o=Math.max(n,s,a),c=Math.min(n,s,a),u,h,d=(c+o)/2;if(c===o)u=0,h=0;else{let f=o-c;switch(h=d<=.5?f/(o+c):f/(2-o-c),o){case n:u=(s-a)/f+(s<a?6:0);break;case s:u=(a-n)/f+2;break;case a:u=(n-s)/f+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=en){_t.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(aa);let n=Nc(bi.h,aa.h,t),s=Nc(bi.s,aa.s,t),a=Nc(bi.l,aa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ke;Ke.NAMES=Xh;var tf=0,$n=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=oi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let o=[];for(let c in a){let u=a[c];delete u.metadata,o.push(u)}return o}if(t){let a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new G,oa=new lt,nf=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ks(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),a=mn(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}};var dr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fr=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=0,Cn=new Mt,jc=new Wt,As=new G,Tn=new Xn,tr=new Xn,Zt=new G,Ot=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ll(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new it().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let c=t[a];tr.setFromBufferAttribute(c),this.morphTargetsRelative?(Zt.addVectors(Tn.min,tr.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,tr.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(tr.min),Tn.expandByPoint(tr.max))}Tn.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)Zt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let a=0,o=t.length;a<o;a++){let c=t[a],u=this.morphTargetsRelative;for(let h=0,d=c.count;h<d;h++)Zt.fromBufferAttribute(c,h),u&&(As.fromBufferAttribute(e,h),Zt.add(As)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],u=[];for(let X=0;X<n.count;X++)c[X]=new G,u[X]=new G;let h=new G,d=new G,f=new G,p=new lt,g=new lt,b=new lt,_=new G,v=new G;function x(X,A,S){h.fromBufferAttribute(n,X),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,S),p.fromBufferAttribute(a,X),g.fromBufferAttribute(a,A),b.fromBufferAttribute(a,S),d.sub(h),f.sub(h),g.sub(p),b.sub(p);let k=1/(g.x*b.y-b.x*g.y);isFinite(k)&&(_.copy(d).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(k),v.copy(f).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(k),c[X].add(_),c[A].add(_),c[S].add(_),u[X].add(v),u[A].add(v),u[S].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let X=0,A=E.length;X<A;++X){let S=E[X],k=S.start,q=S.count;for(let Z=k,ee=k+q;Z<ee;Z+=3)x(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let w=new G,P=new G,D=new G,C=new G;function B(X){D.fromBufferAttribute(s,X),C.copy(D);let A=c[X];w.copy(A),w.sub(D.multiplyScalar(D.dot(A))).normalize(),P.crossVectors(C,A);let k=P.dot(u[X])<0?-1:1;o.setXYZW(X,w.x,w.y,w.z,k)}for(let X=0,A=E.length;X<A;++X){let S=E[X],k=S.start,q=S.count;for(let Z=k,ee=k+q;Z<ee;Z+=3)B(e.getX(Z+0)),B(e.getX(Z+1)),B(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new G,a=new G,o=new G,c=new G,u=new G,h=new G,d=new G,f=new G;if(e)for(let p=0,g=e.count;p<g;p+=3){let b=e.getX(p+0),_=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),c.add(d),u.add(d),h.add(d),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(c,u){let h=c.array,d=c.itemSize,f=c.normalized,p=new h.constructor(u.length*d),g=0,b=0;for(let _=0,v=u.length;_<v;_++){c.isInterleavedBufferAttribute?g=u[_]*c.data.stride+c.offset:g=u[_]*d;for(let x=0;x<d;x++)p[b++]=h[g++]}return new Ht(p,d,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let u=s[c],h=e(u,n);t.setAttribute(c,h)}let a=this.morphAttributes;for(let c in a){let u=[],h=a[c];for(let d=0,f=h.length;d<f;d++){let p=h[d],g=e(p,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},a=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let f=0,p=h.length;f<p;f++){let g=h[f];d.push(g.toJSON(e.data))}d.length>0&&(s[u]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],f=a[h];for(let p=0,g=f.length;p<g;p++)d.push(f[p].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new Mt,Wi=new Ns,ca=new Yn,Wu=new G,la=new G,ua=new G,ha=new G,el=new G,da=new G,qu=new G,fa=new G,pt=class extends Wt{constructor(e=new Ot,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){da.set(0,0,0);for(let u=0,h=a.length;u<h;u++){let d=c[u],f=a[u];d!==0&&(el.fromBufferAttribute(f,e),o?da.addScaledVector(el,d):da.addScaledVector(el.sub(t),d))}t.add(da)}return t}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(a),Wi.copy(e.ray).recast(e.near),!(ca.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ca,Wu)===null||Wi.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Hu.copy(a).invert(),Wi.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,a=this.geometry,o=this.material,c=a.index,u=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,p=a.groups,g=a.drawRange;if(c!==null)if(Array.isArray(o))for(let b=0,_=p.length;b<_;b++){let v=p[b],x=o[v.materialIndex],E=Math.max(v.start,g.start),w=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let P=E,D=w;P<D;P+=3){let C=c.getX(P),B=c.getX(P+1),X=c.getX(P+2);s=pa(this,x,e,n,h,d,f,C,B,X),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let b=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let v=b,x=_;v<x;v+=3){let E=c.getX(v),w=c.getX(v+1),P=c.getX(v+2);s=pa(this,o,e,n,h,d,f,E,w,P),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let b=0,_=p.length;b<_;b++){let v=p[b],x=o[v.materialIndex],E=Math.max(v.start,g.start),w=Math.min(u.count,Math.min(v.start+v.count,g.start+g.count));for(let P=E,D=w;P<D;P+=3){let C=P,B=P+1,X=P+2;s=pa(this,x,e,n,h,d,f,C,B,X),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let b=Math.max(0,g.start),_=Math.min(u.count,g.start+g.count);for(let v=b,x=_;v<x;v+=3){let E=v,w=v+1,P=v+2;s=pa(this,o,e,n,h,d,f,E,w,P),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function rf(i,e,t,n,s,a,o,c){let u;if(e.side===nn?u=n.intersectTriangle(o,a,s,!0,c):u=n.intersectTriangle(s,a,o,e.side===ai,c),u===null)return null;fa.copy(c),fa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(fa);return h<t.near||h>t.far?null:{distance:h,point:fa.clone(),object:i}}function pa(i,e,t,n,s,a,o,c,u,h){i.getVertexPosition(c,la),i.getVertexPosition(u,ua),i.getVertexPosition(h,ha);let d=rf(i,e,t,n,la,ua,ha,qu);if(d){let f=new G;Si.getBarycoord(qu,la,ua,ha,f),s&&(d.uv=Si.getInterpolatedAttribute(s,c,u,h,f,new lt)),a&&(d.uv1=Si.getInterpolatedAttribute(a,c,u,h,f,new lt)),o&&(d.normal=Si.getInterpolatedAttribute(o,c,u,h,f,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:c,b:u,c:h,normal:new G,materialIndex:0};Si.getNormal(la,ua,ha,p.normal),d.face=p,d.barycoord=f}return d}var Ai=class i extends Ot{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};let c=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);let u=[],h=[],d=[],f=[],p=0,g=0;b("z","y","x",-1,-1,n,t,e,o,a,0),b("z","y","x",1,-1,n,t,-e,o,a,1),b("x","z","y",1,1,e,n,t,s,o,2),b("x","z","y",1,-1,e,n,-t,s,o,3),b("x","y","z",1,-1,e,t,n,s,a,4),b("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function b(_,v,x,E,w,P,D,C,B,X,A){let S=P/B,k=D/X,q=P/2,Z=D/2,ee=C/2,re=B+1,ie=X+1,j=0,Q=0,fe=new G;for(let ge=0;ge<ie;ge++){let ke=ge*k-Z;for(let tt=0;tt<re;tt++){let bt=tt*S-q;fe[_]=bt*E,fe[v]=ke*w,fe[x]=ee,h.push(fe.x,fe.y,fe.z),fe[_]=0,fe[v]=0,fe[x]=C>0?1:-1,d.push(fe.x,fe.y,fe.z),f.push(tt/B),f.push(1-ge/X),j+=1}}for(let ge=0;ge<X;ge++)for(let ke=0;ke<B;ke++){let tt=p+ke+re*ge,bt=p+ke+re*(ge+1),It=p+(ke+1)+re*(ge+1),$e=p+(ke+1)+re*ge;u.push(tt,bt,$e),u.push(bt,It,$e),Q+=6}c.addGroup(g,Q,A),g+=Q,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Yh={clone:rs,merge:ln},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new G,Xu=new lt,Yu=new lt,tn=class extends pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,Yu),t.subVectors(Yu,Xu)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;a+=o.offsetX*s/u,t-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Es=1,Da=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(ws,Es,e,t);s.layers=this.layers,this.add(s);let a=new tn(ws,Es,e,t);a.layers=this.layers,this.add(a);let o=new tn(ws,Es,e,t);o.layers=this.layers,this.add(o);let c=new tn(ws,Es,e,t);c.layers=this.layers,this.add(c);let u=new tn(ws,Es,e,t);u.layers=this.layers,this.add(u);let h=new tn(ws,Es,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,c,u]=t;for(let h of t)this.remove(h);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,c,u,h,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,c),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(f,p,g),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},mr=class extends fn{constructor(e=[],t=ns,n,s,a,o,c,u,h,d){super(e,t,n,s,a,o,c,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Kn});a.uniforms.tEquirect.value=t;let o=new pt(s,a),c=t.minFilter;return t.minFilter===Ii&&(t.minFilter=An),new Da(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}},si=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null,c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,n),x=this._getHandJoint(h,_);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=d.position.distanceTo(f.position),g=.02,b=.005;h.inputState.pinching&&p>g+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=g-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var gr=class extends fn{constructor(e=null,t=1,n=1,s,a,o,c,u,h=xn,d=xn,f,p){super(null,o,c,u,h,d,s,a,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Mt,$u=new Mt,ma=[],Zu=new Xn,uf=new Mt,nr=new pt,ir=new Yn,vr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Zu.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Zu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),ir.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Cs),$u.multiplyMatrices(n,Cs),nr.matrixWorld=$u,nr.raycast(e,ma);for(let o=0,c=ma.length;o<c;o++){let u=ma[o];u.instanceId=a,u.object=this,t.push(u)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,xo,Bn));let a=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let c=this.geometry.morphTargetsRelative?1:1-o,u=s*e;a[u]=c,a.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new G,hf=new G,df=new it,Hn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tl.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||df.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Yn,ff=new lt(.5,.5),xa=new G,Os=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,a=new Hn,o=new Hn){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(a),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,a=e.elements,o=a[0],c=a[1],u=a[2],h=a[3],d=a[4],f=a[5],p=a[6],g=a[7],b=a[8],_=a[9],v=a[10],x=a[11],E=a[12],w=a[13],P=a[14],D=a[15];if(s[0].setComponents(h-o,g-d,x-b,D-E).normalize(),s[1].setComponents(h+o,g+d,x+b,D+E).normalize(),s[2].setComponents(h+c,g+f,x+_,D+w).normalize(),s[3].setComponents(h-c,g-f,x-_,D-w).normalize(),n)s[4].setComponents(u,p,v,P).normalize(),s[5].setComponents(h-u,g-p,x-v,D-P).normalize();else if(s[4].setComponents(h-u,g-p,x-v,D-P).normalize(),t===Un)s[5].setComponents(h+u,g+p,x+v,D+P).normalize();else if(t===cr)s[5].setComponents(u,p,v,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=ff.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ua=new G,Fa=new G,Ju=new Mt,sr=new Ns,ga=new Yn,nl=new G,Ku=new G,Oa=class extends Wt{constructor(e=new Ot,t=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ua.fromBufferAttribute(t,s-1),Fa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Fa);e.setAttribute("lineDistance",new at(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=a,e.ray.intersectsSphere(ga)===!1)return;Ju.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Ju);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),b=Math.min(d.count,o.start+o.count);for(let _=g,v=b-1;_<v;_+=h){let x=d.getX(_),E=d.getX(_+1),w=_a(this,e,sr,u,x,E,_);w&&t.push(w)}if(this.isLineLoop){let _=d.getX(b-1),v=d.getX(g),x=_a(this,e,sr,u,_,v,b-1);x&&t.push(x)}}else{let g=Math.max(0,o.start),b=Math.min(p.count,o.start+o.count);for(let _=g,v=b-1;_<v;_+=h){let x=_a(this,e,sr,u,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=_a(this,e,sr,u,b-1,g,b-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function _a(i,e,t,n,s,a,o){let c=i.geometry.attributes.position;if(Ua.fromBufferAttribute(c,s),Fa.fromBufferAttribute(c,a),t.distanceSqToSegment(Ua,Fa,nl,Ku)>n)return;nl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(nl);if(!(h<e.near||h>e.far))return{distance:h,point:Ku.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qu=new G,ju=new G,yr=class extends Oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Qu.fromBufferAttribute(t,s),ju.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qu.distanceTo(ju);e.setAttribute("lineDistance",new at(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new Mt,fl=new Ns,va=new Yn,ya=new G,br=class extends Wt{constructor(e=new Ot,t=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=a,e.ray.intersectsSphere(va)===!1)return;eh.copy(s).invert(),fl.copy(e.ray).applyMatrix4(eh);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=p,_=g;b<_;b++){let v=h.getX(b);ya.fromBufferAttribute(f,v),th(ya,v,u,s,e,t,this)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=p,_=g;b<_;b++)ya.fromBufferAttribute(f,b),th(ya,b,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function th(i,e,t,n,s,a,o){let c=fl.distanceSqToPoint(i);if(c<t){let u=new G;fl.closestPointToPoint(i,u),u.applyMatrix4(n);let h=s.ray.origin.distanceTo(u);if(h<s.near||h>s.far)return;a.push({distance:h,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zi=class extends fn{constructor(e,t,n,s,a,o,c,u,h){super(e,t,n,s,a,o,c,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mr=class extends fn{constructor(e,t,n=Pi,s,a,o,c=xn,u=xn,h,d=Is,f=1){if(d!==Is&&d!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,a,o,c,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tr=class i extends Ot{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let o=[],c=[],u=[],h=[],d=t/2,f=Math.PI/2*e,p=t,g=2*f+p,b=n*2+a,_=s+1,v=new G,x=new G;for(let E=0;E<=b;E++){let w=0,P=0,D=0,C=0;if(E<=n){let A=E/n,S=A*Math.PI/2;P=-d-e*Math.cos(S),D=e*Math.sin(S),C=-e*Math.cos(S),w=A*f}else if(E<=n+a){let A=(E-n)/a;P=-d+A*t,D=e,C=0,w=f+A*p}else{let A=(E-n-a)/n,S=A*Math.PI/2;P=d+e*Math.sin(S),D=e*Math.cos(S),C=e*Math.sin(S),w=f+p+A*f}let B=Math.max(0,Math.min(1,w/g)),X=0;E===0?X=.5/s:E===b&&(X=-.5/s);for(let A=0;A<=s;A++){let S=A/s,k=S*Math.PI*2,q=Math.sin(k),Z=Math.cos(k);x.x=-D*Z,x.y=P,x.z=D*q,c.push(x.x,x.y,x.z),v.set(-D*Z,C,D*q),v.normalize(),u.push(v.x,v.y,v.z),h.push(S+X,B)}if(E>0){let A=(E-1)*_;for(let S=0;S<s;S++){let k=A+S,q=A+S+1,Z=E*_+S,ee=E*_+S+1;o.push(k,q,Z),o.push(q,ee,Z)}}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ar=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],o=[],c=[],u=[],h=new G,d=new lt;o.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let g=n+f/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),o.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,u.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ji=class i extends Ot{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:u};let h=this;s=Math.floor(s),a=Math.floor(a);let d=[],f=[],p=[],g=[],b=0,_=[],v=n/2,x=0;E(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(g,2));function E(){let P=new G,D=new G,C=0,B=(t-e)/n;for(let X=0;X<=a;X++){let A=[],S=X/a,k=S*(t-e)+e;for(let q=0;q<=s;q++){let Z=q/s,ee=Z*u+c,re=Math.sin(ee),ie=Math.cos(ee);D.x=k*re,D.y=-S*n+v,D.z=k*ie,f.push(D.x,D.y,D.z),P.set(re,B,ie).normalize(),p.push(P.x,P.y,P.z),g.push(Z,1-S),A.push(b++)}_.push(A)}for(let X=0;X<s;X++)for(let A=0;A<a;A++){let S=_[A][X],k=_[A+1][X],q=_[A+1][X+1],Z=_[A][X+1];(e>0||A!==0)&&(d.push(S,k,Z),C+=3),(t>0||A!==a-1)&&(d.push(k,q,Z),C+=3)}h.addGroup(x,C,0),x+=C}function w(P){let D=b,C=new lt,B=new G,X=0,A=P===!0?e:t,S=P===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,v*S,0),p.push(0,S,0),g.push(.5,.5),b++;let k=b;for(let q=0;q<=s;q++){let ee=q/s*u+c,re=Math.cos(ee),ie=Math.sin(ee);B.x=A*ie,B.y=v*S,B.z=A*re,f.push(B.x,B.y,B.z),p.push(0,S,0),C.x=re*.5+.5,C.y=ie*.5*S+.5,g.push(C.x,C.y),b++}for(let q=0;q<s;q++){let Z=D+q,ee=k+q;P===!0?d.push(ee,ee+1,Z):d.push(ee+1,ee,Z),X+=3}h.addGroup(x,X,P===!0?1:2),x+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wi=class i extends Ji{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(0,e,t,n,s,a,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let a=[],o=[];c(s),h(n),d(),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(a.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(E){let w=new G,P=new G,D=new G;for(let C=0;C<t.length;C+=3)g(t[C+0],w),g(t[C+1],P),g(t[C+2],D),u(w,P,D,E)}function u(E,w,P,D){let C=D+1,B=[];for(let X=0;X<=C;X++){B[X]=[];let A=E.clone().lerp(P,X/C),S=w.clone().lerp(P,X/C),k=C-X;for(let q=0;q<=k;q++)q===0&&X===C?B[X][q]=A:B[X][q]=A.clone().lerp(S,q/k)}for(let X=0;X<C;X++)for(let A=0;A<2*(C-X)-1;A++){let S=Math.floor(A/2);A%2===0?(p(B[X][S+1]),p(B[X+1][S]),p(B[X][S])):(p(B[X][S+1]),p(B[X+1][S+1]),p(B[X+1][S]))}}function h(E){let w=new G;for(let P=0;P<a.length;P+=3)w.x=a[P+0],w.y=a[P+1],w.z=a[P+2],w.normalize().multiplyScalar(E),a[P+0]=w.x,a[P+1]=w.y,a[P+2]=w.z}function d(){let E=new G;for(let w=0;w<a.length;w+=3){E.x=a[w+0],E.y=a[w+1],E.z=a[w+2];let P=v(E)/2/Math.PI+.5,D=x(E)/Math.PI+.5;o.push(P,1-D)}b(),f()}function f(){for(let E=0;E<o.length;E+=6){let w=o[E+0],P=o[E+2],D=o[E+4],C=Math.max(w,P,D),B=Math.min(w,P,D);C>.9&&B<.1&&(w<.2&&(o[E+0]+=1),P<.2&&(o[E+2]+=1),D<.2&&(o[E+4]+=1))}}function p(E){a.push(E.x,E.y,E.z)}function g(E,w){let P=E*3;w.x=e[P+0],w.y=e[P+1],w.z=e[P+2]}function b(){let E=new G,w=new G,P=new G,D=new G,C=new lt,B=new lt,X=new lt;for(let A=0,S=0;A<a.length;A+=9,S+=6){E.set(a[A+0],a[A+1],a[A+2]),w.set(a[A+3],a[A+4],a[A+5]),P.set(a[A+6],a[A+7],a[A+8]),C.set(o[S+0],o[S+1]),B.set(o[S+2],o[S+3]),X.set(o[S+4],o[S+5]),D.copy(E).add(w).add(P).divideScalar(3);let k=v(D);_(C,S+0,E,k),_(B,S+2,w,k),_(X,S+4,P,k)}}function _(E,w,P,D){D<0&&E.x===1&&(o[w]=E.x-1),P.x===0&&P.z===0&&(o[w]=D/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function x(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ka=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,o;t?o=t:o=e*n[a-1];let c=0,u=a-1,h;for(;c<=u;)if(s=Math.floor(c+(u-c)/2),h=n[s]-o,h<0)c=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(a-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let o=this.getPoint(s),c=this.getPoint(a),u=t||(o.isVector2?new lt:new G);return u.copy(c).sub(o).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],a=[],o=[],c=new G,u=new Mt;for(let g=0;g<=e;g++){let b=g/e;s[g]=this.getTangentAt(b,new G)}a[0]=new G,o[0]=new G;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],c),o[0].crossVectors(s[0],a[0]);for(let g=1;g<=e;g++){if(a[g]=a[g-1].clone(),o[g]=o[g-1].clone(),c.crossVectors(s[g-1],s[g]),c.length()>Number.EPSILON){c.normalize();let b=Math.acos(ht(s[g-1].dot(s[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(c,b))}o[g].crossVectors(s[g],a[g])}if(t===!0){let g=Math.acos(ht(a[0].dot(a[e]),-1,1));g/=e,s[0].dot(c.crossVectors(a[0],a[e]))>0&&(g=-g);for(let b=1;b<=e;b++)a[b].applyMatrix4(u.makeRotationAxis(s[b],g*b)),o[b].crossVectors(s[b],a[b])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ul(){let i=0,e=0,t=0,n=0;function s(a,o,c,u){i=a,e=c,t=-3*a+3*o-2*c-u,n=2*a-2*o+c+u}return{initCatmullRom:function(a,o,c,u,h){s(o,c,h*(c-a),h*(u-o))},initNonuniformCatmullRom:function(a,o,c,u,h,d,f){let p=(o-a)/h-(c-a)/(h+d)+(c-o)/d,g=(c-o)/d-(u-o)/(d+f)+(u-c)/f;p*=d,g*=d,s(o,c,p,g)},calc:function(a){let o=a*a,c=o*a;return i+e*a+t*o+n*c}}}var ba=new G,il=new Ul,sl=new Ul,rl=new Ul,wr=class extends ka{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,a=s.length,o=(a-(this.closed?0:1))*e,c=Math.floor(o),u=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let h,d;this.closed||c>0?h=s[(c-1)%a]:(ba.subVectors(s[0],s[1]).add(s[0]),h=ba);let f=s[c%a],p=s[(c+1)%a];if(this.closed||c+2<a?d=s[(c+2)%a]:(ba.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,b=Math.pow(h.distanceToSquared(f),g),_=Math.pow(f.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(d),g);_<1e-4&&(_=1),b<1e-4&&(b=_),v<1e-4&&(v=_),il.initNonuniformCatmullRom(h.x,f.x,p.x,d.x,b,_,v),sl.initNonuniformCatmullRom(h.y,f.y,p.y,d.y,b,_,v),rl.initNonuniformCatmullRom(h.z,f.z,p.z,d.z,b,_,v)}else this.curveType==="catmullrom"&&(il.initCatmullRom(h.x,f.x,p.x,d.x,this.tension),sl.initCatmullRom(h.y,f.y,p.y,d.y,this.tension),rl.initCatmullRom(h.z,f.z,p.z,d.z,this.tension));return n.set(il.calc(u),sl.calc(u),rl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Er=class i extends za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,o=t/2,c=Math.floor(n),u=Math.floor(s),h=c+1,d=u+1,f=e/c,p=t/u,g=[],b=[],_=[],v=[];for(let x=0;x<d;x++){let E=x*p-o;for(let w=0;w<h;w++){let P=w*f-a;b.push(P,-E,0),_.push(0,0,1),v.push(w/c),v.push(1-x/u)}}for(let x=0;x<u;x++)for(let E=0;E<c;E++){let w=E+h*x,P=E+h*(x+1),D=E+1+h*(x+1),C=E+1+h*x;g.push(w,P,C),g.push(P,D,C)}this.setIndex(g),this.setAttribute("position",new at(b,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class i extends Ot{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+c,Math.PI),h=0,d=[],f=new G,p=new G,g=[],b=[],_=[],v=[];for(let x=0;x<=n;x++){let E=[],w=x/n,P=0;x===0&&o===0?P=.5/t:x===n&&u===Math.PI&&(P=-.5/t);for(let D=0;D<=t;D++){let C=D/t;f.x=-e*Math.cos(s+C*a)*Math.sin(o+w*c),f.y=e*Math.cos(o+w*c),f.z=e*Math.sin(s+C*a)*Math.sin(o+w*c),b.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),v.push(C+P,1-w),E.push(h++)}d.push(E)}for(let x=0;x<n;x++)for(let E=0;E<t;E++){let w=d[x][E+1],P=d[x][E],D=d[x+1][E],C=d[x+1][E+1];(x!==0||o>0)&&g.push(w,P,C),(x!==n-1||u<Math.PI)&&g.push(P,D,C)}this.setIndex(g),this.setAttribute("position",new at(b,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],h=[],d=new G,f=new G,p=new G;for(let g=0;g<=n;g++)for(let b=0;b<=s;b++){let _=b/s*a,v=g/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(b/s),h.push(g/n)}for(let g=1;g<=n;g++)for(let b=1;b<=s;b++){let _=(s+1)*g+b-1,v=(s+1)*(g-1)+b-1,x=(s+1)*(g-1)+b,E=(s+1)*g+b;o.push(_,v,E),o.push(v,x,E)}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _n=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ji=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Va=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ma(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=a)){let c=t[1];e<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let o=0;o!==s;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,o=e+1,c=s[a],u=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case ll:a=e,c=2*t-n;break;case ul:a=s.length-2,c=t+s[a]-s[a+1];break;default:a=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case ll:o=e,u=2*n-t;break;case ul:o=1,u=n+s[1]-s[0];break;default:o=e-1,u=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,b=(n-t)/(s-t),_=b*b,v=_*b,x=-p*v+2*p*_-p*b,E=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*b+1,w=(-1-g)*v+(1.5+g)*_+.5*b,P=g*v-g*_;for(let D=0;D!==c;++D)a[D]=x*o[d+D]+E*o[h+D]+w*o[u+D]+P*o[f+D];return a}},Wa=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=(n-t)/(s-t),f=1-d;for(let p=0;p!==c;++p)a[p]=o[h+p]*f+o[u+p]*d;return a}},qa=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,a=0,o=s-1;for(;a!==s&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let c=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){ft("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(o!==null&&o>u){ft("KeyframeTrack: Out of order keys.",this,c,u,o),e=!1;break}o=u}if(s!==void 0&&pf(s))for(let c=0,u=s.length;c!==u;++c){let h=s[c];if(isNaN(h)){ft("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,a=e.length-1,o=1;for(let c=1;c<a;++c){let u=!1,h=e[c],d=e[c+1];if(h!==d&&(c!==1||h!==e[0]))if(s)u=!0;else{let f=c*n,p=f-n,g=f+n;for(let b=0;b!==n;++b){let _=t[f+b];if(_!==t[p+b]||_!==t[g+b]){u=!0;break}}}if(u){if(c!==o){e[o]=e[c];let f=c*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[f+g]}++o}}if(a>0){e[o]=e[a];for(let c=a*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ca;var Ei=class extends wn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ar;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="color";var Ya=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="number";var $a=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,u=(n-t)/(s-t),h=e*c;for(let d=h+c;h!==d;h+=4)li.slerpFlat(a,0,o,h-c,o,h,u);return a}},Cr=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends wn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ar;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(e,t,n){let s=this,a=!1,o=0,c=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){c++,a===!1&&s.onStart!==void 0&&s.onStart(d,o,c),a=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,c),o===c&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=h.length;f<p;f+=2){let g=h[f],b=h[f+1];if(g.global&&(g.lastIndex=0),g.test(d))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new Ja,Ka=class{constructor(e){this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var al=new Mt,nh=new G,ih=new G,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ih),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sh=new Mt,rr=new G,ol=new G,pl=class extends Qa{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(rr),ol.copy(n.position),ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,n.coordinateSystem,n.reversedDepth)}},ts=class extends Rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ir=class extends pr{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,o=n+e,c=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,c-=d*this.view.offsetY,u=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ml=class extends Qa{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ja=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fl="\\[\\]\\.:\\/",mf=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",xf="[^"+Fl.replace("\\.","")+"]",gf=/((?:WC+[\/:])*)/.source.replace("WC",Ol),_f=/(WCOD+)?/.source.replace("WCOD",xf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),bf=new RegExp("^"+gf+_f+vf+yf+"$"),Mf=["material","materials","bones","map"],xl=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(e){let t=bf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Mf.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let o=0;o<a.length;o++){let c=a[o];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=xl;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cg=new Float32Array(1);function Bl(i,e,t,n){let s=Sf(n);switch(t){case El:return i*e;case xo:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case yo:return i*e*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case To:return Math.max(i,16)*Math.max(e,8)/4;case bo:case So:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sf(i){switch(i){case On:case Sl:return{byteLength:1,components:1};case zs:case Tl:case ss:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Pi:case fo:case Bn:return{byteLength:4,components:1};case Al:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window!="undefined"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Af(i){let e=new WeakMap;function t(c,u){let h=c.array,d=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,h){let d=u.array,f=u.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,d);else{f.sort((g,b)=>g.start-b.start);let p=0;for(let g=1;g<f.length;g++){let b=f[p],_=f[g];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++p,f[p]=_)}f.length=p+1;for(let g=0,b=f.length;g<b;g++){let _=f[g];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:s,remove:a,update:o}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Ap=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:wf,alphahash_pars_fragment:Ef,alphamap_fragment:Cf,alphamap_pars_fragment:Rf,alphatest_fragment:If,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:zf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Wf,color_fragment:qf,color_pars_fragment:Xf,color_pars_vertex:Yf,color_vertex:$f,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:Qf,displacementmap_vertex:jf,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:up,fog_fragment:hp,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:xp,lights_pars_begin:gp,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:bp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:wp,lights_fragment_end:Ep,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Pp,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:qp,normal_pars_vertex:Xp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Qp,opaque_fragment:jp,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:u0,skinbase_vertex:h0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:x0,tonemapping_fragment:g0,tonemapping_pars_fragment:_0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:b0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:T0,background_vert:A0,background_frag:w0,backgroundCube_vert:E0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:I0,depth_vert:P0,depth_frag:L0,distanceRGBA_vert:D0,distanceRGBA_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:q0,meshnormal_frag:X0,meshphong_vert:Y0,meshphong_frag:$0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:K0,meshtoon_frag:Q0,points_vert:j0,points_frag:em,shadow_vert:tm,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Ae={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Qn={basic:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:ln([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:ln([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:ln([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:ln([Ae.lights,Ae.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Qn.physical={uniforms:ln([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zo={r:0,b:0,g:0},as=new Fn,rm=new Mt;function am(i,e,t,n,s,a,o){let c=new Ke(0),u=a===!0?0:1,h,d,f=null,p=0,g=null;function b(w){let P=w.isScene===!0?w.background:null;return P&&P.isTexture&&(P=(w.backgroundBlurriness>0?t:e).get(P)),P}function _(w){let P=!1,D=b(w);D===null?x(c,u):D&&D.isColor&&(x(D,1),P=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,P){let D=b(P);D&&(D.isCubeTexture||D.mapping===Lr)?(d===void 0&&(d=new pt(new Ai(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:rs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,B,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),as.copy(P.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),d.material.uniforms.envMap.value=D,d.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(as)),d.material.toneMapped=_t.getTransfer(D.colorSpace)!==Rt,(f!==D||p!==D.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,f=D,p=D.version,g=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new pt(new Zn(2,2),new gn({name:"BackgroundMaterial",uniforms:rs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=_t.getTransfer(D.colorSpace)!==Rt,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||p!==D.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,p=D.version,g=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function x(w,P){w.getRGB(Zo,Nl(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,P,o)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(w,P=1){c.set(w),u=P,x(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(w){u=w,x(c,u)},render:_,addToRenderList:v,dispose:E}}function om(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),a=s,o=!1;function c(S,k,q,Z,ee){let re=!1,ie=f(Z,q,k);a!==ie&&(a=ie,h(a.object)),re=g(S,Z,q,ee),re&&b(S,Z,q,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,P(S,k,q,Z),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function u(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function f(S,k,q){let Z=q.wireframe===!0,ee=n[S.id];ee===void 0&&(ee={},n[S.id]=ee);let re=ee[k.id];re===void 0&&(re={},ee[k.id]=re);let ie=re[Z];return ie===void 0&&(ie=p(u()),re[Z]=ie),ie}function p(S){let k=[],q=[],Z=[];for(let ee=0;ee<t;ee++)k[ee]=0,q[ee]=0,Z[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:Z,object:S,attributes:{},index:null}}function g(S,k,q,Z){let ee=a.attributes,re=k.attributes,ie=0,j=q.getAttributes();for(let Q in j)if(j[Q].location>=0){let ge=ee[Q],ke=re[Q];if(ke===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ke=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ke=S.instanceColor)),ge===void 0||ge.attribute!==ke||ke&&ge.data!==ke.data)return!0;ie++}return a.attributesNum!==ie||a.index!==Z}function b(S,k,q,Z){let ee={},re=k.attributes,ie=0,j=q.getAttributes();for(let Q in j)if(j[Q].location>=0){let ge=re[Q];ge===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let ke={};ke.attribute=ge,ge&&ge.data&&(ke.data=ge.data),ee[Q]=ke,ie++}a.attributes=ee,a.attributesNum=ie,a.index=Z}function _(){let S=a.newAttributes;for(let k=0,q=S.length;k<q;k++)S[k]=0}function v(S){x(S,0)}function x(S,k){let q=a.newAttributes,Z=a.enabledAttributes,ee=a.attributeDivisors;q[S]=1,Z[S]===0&&(i.enableVertexAttribArray(S),Z[S]=1),ee[S]!==k&&(i.vertexAttribDivisor(S,k),ee[S]=k)}function E(){let S=a.newAttributes,k=a.enabledAttributes;for(let q=0,Z=k.length;q<Z;q++)k[q]!==S[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function w(S,k,q,Z,ee,re,ie){ie===!0?i.vertexAttribIPointer(S,k,q,ee,re):i.vertexAttribPointer(S,k,q,Z,ee,re)}function P(S,k,q,Z){_();let ee=Z.attributes,re=q.getAttributes(),ie=k.defaultAttributeValues;for(let j in re){let Q=re[j];if(Q.location>=0){let fe=ee[j];if(fe===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let ge=fe.normalized,ke=fe.itemSize,tt=e.get(fe);if(tt===void 0)continue;let bt=tt.buffer,It=tt.type,$e=tt.bytesPerElement,ae=It===i.INT||It===i.UNSIGNED_INT||fe.gpuType===fo;if(fe.isInterleavedBufferAttribute){let se=fe.data,Pe=se.stride,nt=fe.offset;if(se.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Q.locationSize;Fe++)x(Q.location+Fe,se.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Fe=0;Fe<Q.locationSize;Fe++)v(Q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Fe=0;Fe<Q.locationSize;Fe++)w(Q.location+Fe,ke/Q.locationSize,It,ge,Pe*$e,(nt+ke/Q.locationSize*Fe)*$e,ae)}else{if(fe.isInstancedBufferAttribute){for(let se=0;se<Q.locationSize;se++)x(Q.location+se,fe.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let se=0;se<Q.locationSize;se++)v(Q.location+se);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let se=0;se<Q.locationSize;se++)w(Q.location+se,ke/Q.locationSize,It,ge,ke*$e,ke/Q.locationSize*se*$e,ae)}}else if(ie!==void 0){let ge=ie[j];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}E()}function D(){X();for(let S in n){let k=n[S];for(let q in k){let Z=k[q];for(let ee in Z)d(Z[ee].object),delete Z[ee];delete k[q]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let k=n[S.id];for(let q in k){let Z=k[q];for(let ee in Z)d(Z[ee].object),delete Z[ee];delete k[q]}delete n[S.id]}function B(S){for(let k in n){let q=n[k];if(q[S.id]===void 0)continue;let Z=q[S.id];for(let ee in Z)d(Z[ee].object),delete Z[ee];delete q[S.id]}}function X(){A(),o=!0,a!==s&&(a=s,h(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:X,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:v,disableUnusedAttributes:E}}function cm(i,e,t){let n;function s(h){n=h}function a(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=d[b];t.update(g,n,1)}function u(h,d,f,p){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let b=0;b<h.length;b++)o(h[b],d[b],p[b]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,d,0,p,0,f);let b=0;for(let _=0;_<f;_++)b+=d[_]*p[_];t.update(b,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function lm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==Rn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(B){let X=B===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==On&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Bn&&!X)}function u(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=u(h);d!==h&&(je("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=b>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:P,vertexTextures:D,maxSamples:C}}function um(i){let e=this,t=null,n=0,s=!1,a=!1,o=new Hn,c=new it,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||n!==0||s;return s=p,n=f.length,g},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,g){let b=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,x=i.get(f);if(!s||b===null||b.length===0||a&&!v)a?d(null):h();else{let E=a?0:n,w=E*4,P=x.clippingState||null;u.value=P,P=d(b,p,w,g);for(let D=0;D!==w;++D)P[D]=t[D];x.clippingState=P,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,p,g,b){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=u.value,b!==!0||v===null){let x=g+_*4,E=p.matrixWorldInverse;c.getNormalMatrix(E),(v===null||v.length<x)&&(v=new Float32Array(x));for(let w=0,P=g;w!==_;++w,P+=4)o.copy(f[w]).applyMatrix4(E,c),o.normal.toArray(v,P),v[P+3]=o.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function hm(i){let e=new WeakMap;function t(o,c){return c===lo?o.mapping=ns:c===uo&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let c=o.mapping;if(c===lo||c===uo)if(e.has(o)){let u=e.get(o).texture;return t(u,o.mapping)}else{let u=o.image;if(u&&u.height>0){let h=new Na(u.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Li=4,Zh=[.125,.215,.35,.446,.526,.582],cs=20,dm=256,zr=new Ir,Jh=new Ke,zl=null,kl=0,Vl=0,Gl=!1,fm=new G,Ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:o=256,position:c=fm}=a;zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,c),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,kl,Vl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ss,format:Rn,colorSpace:$i,depthBuffer:!1},s=Kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,n);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pm(a)),this._blurMaterial=xm(a,e,t),this._ggxMaterial=mm(a,e,t)}return s}_compileMaterial(e){let t=new pt(new Ot,e);this._renderer.compile(t,zr)}_sceneToCubeUV(e,t,n,s,a){let u=new tn(90,1,t,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,g=f.toneMapping;f.getClearColor(Jh),f.toneMapping=ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pt(new Ai,new qt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,v=_.material,x=!1,E=e.background;E?E.isColor&&(v.color.copy(E),e.background=null,x=!0):(v.color.copy(Jh),x=!0);for(let w=0;w<6;w++){let P=w%3;P===0?(u.up.set(0,h[w],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x+d[w],a.y,a.z)):P===1?(u.up.set(0,0,h[w]),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y+d[w],a.z)):(u.up.set(0,h[w],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y,a.z+d[w]));let D=this._cubeSize;Gs(s,P*D,w>2?D:0,D,D),f.setRenderTarget(s),x&&f.render(_,u),f.render(e,u)}f.toneMapping=g,f.autoClear=p,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ns||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;let c=a.uniforms;c.envMap.value=e;let u=this._cubeSize;Gs(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,zr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[n];c.material=o;let u=o.uniforms,h=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(h*h-d*d),p=.05+h*.95,g=f*p,{_lodMax:b}=this,_=this._sizeLods[n],v=3*_*(n>b-Li?n-b+Li:0),x=4*(this._cubeSize-_);u.envMap.value=e.texture,u.roughness.value=g,u.mipInt.value=b-t,Gs(a,v,x,3*_,2*_),s.setRenderTarget(a),s.render(c,zr),u.envMap.value=a.texture,u.roughness.value=0,u.mipInt.value=b-n,Gs(e,v,x,3*_,2*_),s.setRenderTarget(e),s.render(c,zr)}_blur(e,t,n,s,a){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,c){let u=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ft("blur direction must be either latitudinal or longitudinal!");let d=3,f=this._lodMeshes[s];f.material=h;let p=h.uniforms,g=this._sizeLods[n]-1,b=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*cs-1),_=a/b,v=isFinite(a)?1+Math.floor(d*_):cs;v>cs&&je(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${cs}`);let x=[],E=0;for(let B=0;B<cs;++B){let X=B/_,A=Math.exp(-X*X/2);x.push(A),B===0?E+=A:B<v&&(E+=2*A)}for(let B=0;B<x.length;B++)x[B]=x[B]/E;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=x,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);let{_lodMax:w}=this;p.dTheta.value=b,p.mipInt.value=w-n;let P=this._sizeLods[s],D=3*P*(s>w-Li?s-w+Li:0),C=4*(this._cubeSize-P);Gs(t,D,C,3*P,2*P),u.setRenderTarget(t),u.render(f,zr)}};function pm(i){let e=[],t=[],n=[],s=i,a=i-Li+1+Zh.length;for(let o=0;o<a;o++){let c=Math.pow(2,s);e.push(c);let u=1/c;o>i-Li?u=Zh[o-i+Li-1]:o===0&&(u=0),t.push(u);let h=1/(c-2),d=-h,f=1+h,p=[d,d,f,d,f,f,d,d,f,f,d,f],g=6,b=6,_=3,v=2,x=1,E=new Float32Array(_*b*g),w=new Float32Array(v*b*g),P=new Float32Array(x*b*g);for(let C=0;C<g;C++){let B=C%3*2/3-1,X=C>2?0:-1,A=[B,X,0,B+2/3,X,0,B+2/3,X+1,0,B,X,0,B+2/3,X+1,0,B,X+1,0];E.set(A,_*b*C),w.set(p,v*b*C);let S=[C,C,C,C,C,C];P.set(S,x*b*C)}let D=new Ot;D.setAttribute("position",new Ht(E,_)),D.setAttribute("uv",new Ht(w,v)),D.setAttribute("faceIndex",new Ht(P,x)),n.push(new pt(D,null)),s>Li&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Kh(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function xm(i,e,t){let n=new Float32Array(cs),s=new G(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Qh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function jh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function gm(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){let u=c.mapping,h=u===lo||u===uo,d=u===ns||u===is;if(h||d){let f=e.get(c),p=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return t===null&&(t=new Ws(i)),f=h?t.fromEquirectangular(c,f):t.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let g=c.image;return h&&g&&g.height>0||d&&g&&s(g)?(t===null&&(t=new Ws(i)),f=h?t.fromEquirectangular(c):t.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c}function s(c){let u=0,h=6;for(let d=0;d<h;d++)c[d]!==void 0&&u++;return u===h}function a(c){let u=c.target;u.removeEventListener("dispose",a);let h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _m(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ls("WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},a=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",o),delete s[p.id];let g=a.get(p);g&&(e.remove(g),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function u(f){let p=f.attributes;for(let g in p)e.update(p[g],i.ARRAY_BUFFER)}function h(f){let p=[],g=f.index,b=f.attributes.position,_=0;if(g!==null){let E=g.array;_=g.version;for(let w=0,P=E.length;w<P;w+=3){let D=E[w+0],C=E[w+1],B=E[w+2];p.push(D,C,C,B,B,D)}}else if(b!==void 0){let E=b.array;_=b.version;for(let w=0,P=E.length/3-1;w<P;w+=3){let D=w+0,C=w+1,B=w+2;p.push(D,C,C,B,B,D)}}else return;let v=new(Ll(p)?fr:dr)(p,1);v.version=_;let x=a.get(f);x&&e.remove(x),a.set(f,v)}function d(f){let p=a.get(f);if(p){let g=f.index;g!==null&&p.version<g.version&&h(f)}else h(f);return a.get(f)}return{get:c,update:u,getWireframeAttribute:d}}function ym(i,e,t){let n;function s(p){n=p}let a,o;function c(p){a=p.type,o=p.bytesPerElement}function u(p,g){i.drawElements(n,g,a,p*o),t.update(g,n,1)}function h(p,g,b){b!==0&&(i.drawElementsInstanced(n,g,a,p*o,b),t.update(g,n,b))}function d(p,g,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,p,0,b);let v=0;for(let x=0;x<b;x++)v+=g[x];t.update(v,n,1)}function f(p,g,b,_){if(b===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<p.length;x++)h(p[x]/o,g[x],_[x]);else{v.multiDrawElementsInstancedWEBGL(n,g,0,a,p,0,_,0,b);let x=0;for(let E=0;E<b;E++)x+=g[E]*_[E];t.update(x,n,1)}}this.setMode=s,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(a/3);break;case i.LINES:t.lines+=c*(a/2);break;case i.LINE_STRIP:t.lines+=c*(a-1);break;case i.LINE_LOOP:t.lines+=c*a;break;case i.POINTS:t.points+=c*a;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new Ct;function a(o,c,u){let h=o.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(c);if(p===void 0||p.count!==f){let A=function(){B.dispose(),n.delete(c),c.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],w=0;g===!0&&(w=1),b===!0&&(w=2),_===!0&&(w=3);let P=c.attributes.position.count*w,D=1;P>e.maxTextureSize&&(D=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let C=new Float32Array(P*D*4*f),B=new ur(C,P,D,f);B.type=Bn,B.needsUpdate=!0;let X=w*4;for(let S=0;S<f;S++){let k=v[S],q=x[S],Z=E[S],ee=P*D*4*S;for(let re=0;re<k.count;re++){let ie=re*X;g===!0&&(s.fromBufferAttribute(k,re),C[ee+ie+0]=s.x,C[ee+ie+1]=s.y,C[ee+ie+2]=s.z,C[ee+ie+3]=0),b===!0&&(s.fromBufferAttribute(q,re),C[ee+ie+4]=s.x,C[ee+ie+5]=s.y,C[ee+ie+6]=s.z,C[ee+ie+7]=0),_===!0&&(s.fromBufferAttribute(Z,re),C[ee+ie+8]=s.x,C[ee+ie+9]=s.y,C[ee+ie+10]=s.z,C[ee+ie+11]=Z.itemSize===4?s.w:1)}}p={count:f,texture:B,size:new lt(P,D)},n.set(c,p),c.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let b=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Sm(i,e,t,n){let s=new WeakMap;function a(u){let h=n.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var _d=new fn,ed=new Mr(1,1),vd=new ur,yd=new La,bd=new mr,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=td[s];if(a===void 0&&(a=new Float32Array(s),td[s]=a),e!==0){n.toArray(a,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(a,c)}return a}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Yt(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Yt(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Yt(t,n)}}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=Il,a=ed):a=_d,t.setTexture2D(e||a,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yd,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bd,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vd,s)}function Hm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return wm;case 35666:return Em;case 35674:return Cm;case 35675:return Rm;case 35676:return Im;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Wm(i,e){i.uniform1fv(this.addr,e)}function qm(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Xm(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function $m(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zm(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jm(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Km(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function jm(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function rx(i,e,t){let n=this.cache,s=e.length,a=jo(t,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_d,a[o])}function ax(i,e,t){let n=this.cache,s=e.length,a=jo(t,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yd,a[o])}function ox(i,e,t){let n=this.cache,s=e.length,a=jo(t,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bd,a[o])}function cx(i,e,t){let n=this.cache,s=e.length,a=jo(t,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vd,a[o])}function lx(i){switch(i){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return $m;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return jm;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hm(t.type)}},ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lx(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,o=s.length;a!==o;++a){let c=s[a];c.setValue(e,t[c.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function ad(i,e){i.seq.push(e),i.map[e.id]=e}function ux(i,e,t){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let a=Hl.exec(n),o=Hl.lastIndex,c=a[1],u=a[2]==="]",h=a[3];if(u&&(c=c|0),h===void 0||h==="["&&o+2===s){ad(t,h===void 0?new Wl(c,i,e):new ql(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Xl(c),ad(t,f)),t=f}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);ux(a,o,this)}}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){let c=t[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hx=37297,dx=0;function fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var cd=new it;function px(i){_t._getMatrix(cd,_t.workingColorSpace,i);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+fx(i.getShaderSource(e),c)}else return a}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xx(i,e){let t;switch(e){case Eh:t="Linear";break;case Ch:t="Reinhard";break;case Rh:t="Cineon";break;case co:t="ACESFilmic";break;case Ph:t="AgX";break;case Lh:t="Neutral";break;case Ih:t="Custom";break;default:je("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new G;function gx(){_t.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),o=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function kr(i){return i!==""}function ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(bx,Sx)}var Mx=new Map;function Sx(i,e){let t=ut[e];if(t===void 0){let n=Mx.get(e);if(n!==void 0)t=ut[n],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(Tx,Ax)}function Ax(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===eo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function Rx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ah:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function Ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Px(i,e,t,n){let s=i.getContext(),a=t.defines,o=t.vertexShader,c=t.fragmentShader,u=wx(t),h=Ex(t),d=Cx(t),f=Rx(t),p=Ix(t),g=_x(t),b=vx(a),_=s.createProgram(),v,x,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(kr).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(kr).join(`
`),x.length>0&&(x+=`
`)):(v=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),x=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?ut.tonemapping_pars_fragment:"",t.toneMapping!==ui?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Yl(o),o=ud(o,t),o=hd(o,t),c=Yl(c),c=ud(c,t),c=hd(c,t),o=dd(o),c=dd(c),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=E+v+o,P=E+x+c,D=od(s,s.VERTEX_SHADER,w),C=od(s,s.FRAGMENT_SHADER,P);s.attachShader(_,D),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function B(k){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_)||"",Z=s.getShaderInfoLog(D)||"",ee=s.getShaderInfoLog(C)||"",re=q.trim(),ie=Z.trim(),j=ee.trim(),Q=!0,fe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,C);else{let ge=ld(s,D,"vertex"),ke=ld(s,C,"fragment");ft("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+re+`
`+ge+`
`+ke)}else re!==""?je("WebGLProgram: Program Info Log:",re):(ie===""||j==="")&&(fe=!1);fe&&(k.diagnostics={runnable:Q,programLog:re,vertexShader:{log:ie,prefix:v},fragmentShader:{log:j,prefix:x}})}s.deleteShader(D),s.deleteShader(C),X=new Hs(s,_),A=yx(s,_)}let X;this.getUniforms=function(){return X===void 0&&B(this),X};let A;this.getAttributes=function(){return A===void 0&&B(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,hx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=C,this}var Lx=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}};function Dx(i,e,t,n,s,a,o){let c=new hr,u=new $l,h=new Set,d=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return h.add(A),A===0?"uv":`uv${A}`}function v(A,S,k,q,Z){let ee=q.fog,re=Z.geometry,ie=A.isMeshStandardMaterial?q.environment:null,j=(A.isMeshStandardMaterial?t:e).get(A.envMap||ie),Q=j&&j.mapping===Lr?j.image.height:null,fe=b[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&je("WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));let ge=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ke=ge!==void 0?ge.length:0,tt=0;re.morphAttributes.position!==void 0&&(tt=1),re.morphAttributes.normal!==void 0&&(tt=2),re.morphAttributes.color!==void 0&&(tt=3);let bt,It,$e,ae;if(fe){let Et=Qn[fe];bt=Et.vertexShader,It=Et.fragmentShader}else bt=A.vertexShader,It=A.fragmentShader,u.update(A),$e=u.getVertexShaderID(A),ae=u.getFragmentShaderID(A);let se=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),nt=Z.isInstancedMesh===!0,Fe=Z.isBatchedMesh===!0,Me=!!A.map,Bt=!!A.matcap,ot=!!j,wt=!!A.aoMap,U=!!A.lightMap,st=!!A.bumpMap,Le=!!A.normalMap,St=!!A.displacementMap,Ue=!!A.emissiveMap,Lt=!!A.metalnessMap,Ve=!!A.roughnessMap,et=A.anisotropy>0,R=A.clearcoat>0,M=A.dispersion>0,$=A.iridescence>0,ne=A.sheen>0,ue=A.transmission>0,te=et&&!!A.anisotropyMap,ce=R&&!!A.clearcoatMap,de=R&&!!A.clearcoatNormalMap,Be=R&&!!A.clearcoatRoughnessMap,De=$&&!!A.iridescenceMap,he=$&&!!A.iridescenceThicknessMap,me=ne&&!!A.sheenColorMap,Ge=ne&&!!A.sheenRoughnessMap,We=!!A.specularMap,Te=!!A.specularColorMap,Xe=!!A.specularIntensityMap,O=ue&&!!A.transmissionMap,Se=ue&&!!A.thicknessMap,_e=!!A.gradientMap,ve=!!A.alphaMap,pe=A.alphaTest>0,L=!!A.alphaHash,Ee=!!A.extensions,Qe=ui;A.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Pt={shaderID:fe,shaderType:A.type,shaderName:A.name,vertexShader:bt,fragmentShader:It,defines:A.defines,customVertexShaderID:$e,customFragmentShaderID:ae,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Fe,batchingColor:Fe&&Z._colorsTexture!==null,instancing:nt,instancingColor:nt&&Z.instanceColor!==null,instancingMorph:nt&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:$i,alphaToCoverage:!!A.alphaToCoverage,map:Me,matcap:Bt,envMap:ot,envMapMode:ot&&j.mapping,envMapCubeUVHeight:Q,aoMap:wt,lightMap:U,bumpMap:st,normalMap:Le,displacementMap:p&&St,emissiveMap:Ue,normalMapObjectSpace:Le&&A.normalMapType===Fh,normalMapTangentSpace:Le&&A.normalMapType===Rl,metalnessMap:Lt,roughnessMap:Ve,anisotropy:et,anisotropyMap:te,clearcoat:R,clearcoatMap:ce,clearcoatNormalMap:de,clearcoatRoughnessMap:Be,dispersion:M,iridescence:$,iridescenceMap:De,iridescenceThicknessMap:he,sheen:ne,sheenColorMap:me,sheenRoughnessMap:Ge,specularMap:We,specularColorMap:Te,specularIntensityMap:Xe,transmission:ue,transmissionMap:O,thicknessMap:Se,gradientMap:_e,opaque:A.transparent===!1&&A.blending===oi&&A.alphaToCoverage===!1,alphaMap:ve,alphaTest:pe,alphaHash:L,combine:A.combine,mapUv:Me&&_(A.map.channel),aoMapUv:wt&&_(A.aoMap.channel),lightMapUv:U&&_(A.lightMap.channel),bumpMapUv:st&&_(A.bumpMap.channel),normalMapUv:Le&&_(A.normalMap.channel),displacementMapUv:St&&_(A.displacementMap.channel),emissiveMapUv:Ue&&_(A.emissiveMap.channel),metalnessMapUv:Lt&&_(A.metalnessMap.channel),roughnessMapUv:Ve&&_(A.roughnessMap.channel),anisotropyMapUv:te&&_(A.anisotropyMap.channel),clearcoatMapUv:ce&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(A.sheenRoughnessMap.channel),specularMapUv:We&&_(A.specularMap.channel),specularColorMapUv:Te&&_(A.specularColorMap.channel),specularIntensityMapUv:Xe&&_(A.specularIntensityMap.channel),transmissionMapUv:O&&_(A.transmissionMap.channel),thicknessMapUv:Se&&_(A.thicknessMap.channel),alphaMapUv:ve&&_(A.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Le||et),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!re.attributes.uv&&(Me||ve),fog:!!ee,useFog:A.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:Z.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:tt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Me&&A.map.isVideoTexture===!0&&_t.getTransfer(A.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ue&&A.emissiveMap.isVideoTexture===!0&&_t.getTransfer(A.emissiveMap.colorSpace)===Rt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===pn,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ee&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&A.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=h.has(1),Pt.vertexUv2s=h.has(2),Pt.vertexUv3s=h.has(3),h.clear(),Pt}function x(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let k in A.defines)S.push(k),S.push(A.defines[k]);return A.isRawShaderMaterial===!1&&(E(S,A),w(S,A),S.push(i.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function E(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function w(A,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),S.gradientMap&&c.enable(22),A.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reversedDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),A.push(c.mask)}function P(A){let S=b[A.type],k;if(S){let q=Qn[S];k=Yh.clone(q.uniforms)}else k=A.uniforms;return k}function D(A,S){let k;for(let q=0,Z=d.length;q<Z;q++){let ee=d[q];if(ee.cacheKey===S){k=ee,++k.usedTimes;break}}return k===void 0&&(k=new Px(i,S,A,a),d.push(k)),k}function C(A){if(--A.usedTimes===0){let S=d.indexOf(A);d[S]=d[d.length-1],d.pop(),A.destroy()}}function B(A){u.remove(A)}function X(){u.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:P,acquireProgram:D,releaseProgram:C,releaseShaderCache:B,programs:d,dispose:X}}function Nx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,u){i.get(o)[c]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function md(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,g,b,_,v){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:g,groupOrder:b,renderOrder:f.renderOrder,z:_,group:v},i[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=g,x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=_,x.group=v),e++,x}function c(f,p,g,b,_,v){let x=o(f,p,g,b,_,v);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function u(f,p,g,b,_,v){let x=o(f,p,g,b,_,v);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,p){t.length>1&&t.sort(f||Ux),n.length>1&&n.sort(p||pd),s.length>1&&s.sort(p||pd)}function d(){for(let f=e,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:u,finish:d,sort:h}}function Fx(){let i=new WeakMap;function e(n,s){let a=i.get(n),o;return a===void 0?(o=new md,i.set(n,[o])):s>=a.length?(o=new md,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ke};break;case"SpotLight":t={position:new G,direction:new G,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){let e=new Ox,t=Bx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);let s=new G,a=new Mt,o=new Mt;function c(h){let d=0,f=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,b=0,_=0,v=0,x=0,E=0,w=0,P=0,D=0,C=0,B=0;h.sort(kx);for(let A=0,S=h.length;A<S;A++){let k=h[A],q=k.color,Z=k.intensity,ee=k.distance,re=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=q.r*Z,f+=q.g*Z,p+=q.b*Z;else if(k.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(k.sh.coefficients[ie],Z);B++}else if(k.isDirectionalLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,Q=t.get(k);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=re,n.directionalShadowMatrix[g]=k.shadow.matrix,E++}n.directional[g]=ie,g++}else if(k.isSpotLight){let ie=e.get(k);ie.position.setFromMatrixPosition(k.matrixWorld),ie.color.copy(q).multiplyScalar(Z),ie.distance=ee,ie.coneCos=Math.cos(k.angle),ie.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ie.decay=k.decay,n.spot[_]=ie;let j=k.shadow;if(k.map&&(n.spotLightMap[D]=k.map,D++,j.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[_]=j.matrix,k.castShadow){let Q=t.get(k);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=re,P++}_++}else if(k.isRectAreaLight){let ie=e.get(k);ie.color.copy(q).multiplyScalar(Z),ie.halfWidth.set(k.width*.5,0,0),ie.halfHeight.set(0,k.height*.5,0),n.rectArea[v]=ie,v++}else if(k.isPointLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),ie.distance=k.distance,ie.decay=k.decay,k.castShadow){let j=k.shadow,Q=t.get(k);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,n.pointShadow[b]=Q,n.pointShadowMap[b]=re,n.pointShadowMatrix[b]=k.shadow.matrix,w++}n.point[b]=ie,b++}else if(k.isHemisphereLight){let ie=e.get(k);ie.skyColor.copy(k.color).multiplyScalar(Z),ie.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[x]=ie,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let X=n.hash;(X.directionalLength!==g||X.pointLength!==b||X.spotLength!==_||X.rectAreaLength!==v||X.hemiLength!==x||X.numDirectionalShadows!==E||X.numPointShadows!==w||X.numSpotShadows!==P||X.numSpotMaps!==D||X.numLightProbes!==B)&&(n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=b,n.hemi.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=P+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=B,X.directionalLength=g,X.pointLength=b,X.spotLength=_,X.rectAreaLength=v,X.hemiLength=x,X.numDirectionalShadows=E,X.numPointShadows=w,X.numSpotShadows=P,X.numSpotMaps=D,X.numLightProbes=B,n.version=zx++)}function u(h,d){let f=0,p=0,g=0,b=0,_=0,v=d.matrixWorldInverse;for(let x=0,E=h.length;x<E;x++){let w=h[x];if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),f++}else if(w.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),g++}else if(w.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),o.identity(),a.copy(w.matrixWorld),a.premultiply(v),o.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),p++}else if(w.isHemisphereLight){let P=n.hemi[_];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(v),_++}}}return{setup:c,setupView:u,state:n}}function xd(i){let e=new Vx(i),t=[],n=[];function s(d){h.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function Gx(i){let e=new WeakMap;function t(s,a=0){let o=e.get(s),c;return o===void 0?(c=new xd(i),e.set(s,[c])):a>=o.length?(c=new xd(i),o.push(c)):c=o[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function qx(i,e,t){let n=new Os,s=new lt,a=new lt,o=new Ct,c=new Va({depthPacking:Uh}),u=new Ga,h={},d=t.maxTextureSize,f={[ai]:nn,[nn]:ai,[pn]:pn},p=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Hx,fragmentShader:Wx}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let b=new Ot;b.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(b,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let x=this.type;this.render=function(C,B,X){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;let A=i.getRenderTarget(),S=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Kn),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Z=x!==Jn&&this.type===Jn,ee=x===Jn&&this.type!==Jn;for(let re=0,ie=C.length;re<ie;re++){let j=C[re],Q=j.shadow;if(Q===void 0){je("WebGLShadowMap:",j,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let fe=Q.getFrameExtents();if(s.multiply(fe),a.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/fe.x),s.x=a.x*fe.x,Q.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/fe.y),s.y=a.y*fe.y,Q.mapSize.y=a.y)),Q.map===null||Z===!0||ee===!0){let ke=this.type!==Jn?{minFilter:xn,magFilter:xn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new qn(s.x,s.y,ke),Q.map.texture.name=j.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let ge=Q.getViewportCount();for(let ke=0;ke<ge;ke++){let tt=Q.getViewport(ke);o.set(a.x*tt.x,a.y*tt.y,a.x*tt.z,a.y*tt.w),q.viewport(o),Q.updateMatrices(j,ke),n=Q.getFrustum(),P(B,X,Q.camera,j,this.type)}Q.isPointLightShadow!==!0&&this.type===Jn&&E(Q,X),Q.needsUpdate=!1}x=this.type,v.needsUpdate=!1,i.setRenderTarget(A,S,k)};function E(C,B){let X=e.update(_);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qn(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(B,null,X,p,_,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(B,null,X,g,_,null)}function w(C,B,X,A){let S=null,k=X.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)S=k;else if(S=X.isPointLight===!0?u:c,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let q=S.uuid,Z=B.uuid,ee=h[q];ee===void 0&&(ee={},h[q]=ee);let re=ee[Z];re===void 0&&(re=S.clone(),ee[Z]=re,B.addEventListener("dispose",D)),S=re}if(S.visible=B.visible,S.wireframe=B.wireframe,A===Jn?S.side=B.shadowSide!==null?B.shadowSide:B.side:S.side=B.shadowSide!==null?B.shadowSide:f[B.side],S.alphaMap=B.alphaMap,S.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,S.map=B.map,S.clipShadows=B.clipShadows,S.clippingPlanes=B.clippingPlanes,S.clipIntersection=B.clipIntersection,S.displacementMap=B.displacementMap,S.displacementScale=B.displacementScale,S.displacementBias=B.displacementBias,S.wireframeLinewidth=B.wireframeLinewidth,S.linewidth=B.linewidth,X.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=i.properties.get(S);q.light=X}return S}function P(C,B,X,A,S){if(C.visible===!1)return;if(C.layers.test(B.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld);let Z=e.update(C),ee=C.material;if(Array.isArray(ee)){let re=Z.groups;for(let ie=0,j=re.length;ie<j;ie++){let Q=re[ie],fe=ee[Q.materialIndex];if(fe&&fe.visible){let ge=w(C,fe,A,S);C.onBeforeShadow(i,C,B,X,Z,ge,Q),i.renderBufferDirect(X,null,Z,ge,C,Q),C.onAfterShadow(i,C,B,X,Z,ge,Q)}}}else if(ee.visible){let re=w(C,ee,A,S);C.onBeforeShadow(i,C,B,X,Z,re,null),i.renderBufferDirect(X,null,Z,re,C,null),C.onAfterShadow(i,C,B,X,Z,re,null)}}let q=C.children;for(let Z=0,ee=q.length;Z<ee;Z++)P(q[Z],B,X,A,S)}function D(C){C.target.removeEventListener("dispose",D);for(let X in h){let A=h[X],S=C.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var Xx={[to]:no,[io]:ao,[so]:oo,[Yi]:ro,[no]:to,[ao]:io,[oo]:so,[ro]:Yi};function Yx(i,e){function t(){let O=!1,Se=new Ct,_e=null,ve=new Ct(0,0,0,0);return{setMask:function(pe){_e!==pe&&!O&&(i.colorMask(pe,pe,pe,pe),_e=pe)},setLocked:function(pe){O=pe},setClear:function(pe,L,Ee,Qe,Pt){Pt===!0&&(pe*=Qe,L*=Qe,Ee*=Qe),Se.set(pe,L,Ee,Qe),ve.equals(Se)===!1&&(i.clearColor(pe,L,Ee,Qe),ve.copy(Se))},reset:function(){O=!1,_e=null,ve.set(-1,0,0,0)}}}function n(){let O=!1,Se=!1,_e=null,ve=null,pe=null;return{setReversed:function(L){if(Se!==L){let Ee=e.get("EXT_clip_control");L?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),Se=L;let Qe=pe;pe=null,this.setClear(Qe)}},getReversed:function(){return Se},setTest:function(L){L?se(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(L){_e!==L&&!O&&(i.depthMask(L),_e=L)},setFunc:function(L){if(Se&&(L=Xx[L]),ve!==L){switch(L){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=L}},setLocked:function(L){O=L},setClear:function(L){pe!==L&&(Se&&(L=1-L),i.clearDepth(L),pe=L)},reset:function(){O=!1,_e=null,ve=null,pe=null,Se=!1}}}function s(){let O=!1,Se=null,_e=null,ve=null,pe=null,L=null,Ee=null,Qe=null,Pt=null;return{setTest:function(Et){O||(Et?se(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Et){Se!==Et&&!O&&(i.stencilMask(Et),Se=Et)},setFunc:function(Et,En,vn){(_e!==Et||ve!==En||pe!==vn)&&(i.stencilFunc(Et,En,vn),_e=Et,ve=En,pe=vn)},setOp:function(Et,En,vn){(L!==Et||Ee!==En||Qe!==vn)&&(i.stencilOp(Et,En,vn),L=Et,Ee=En,Qe=vn)},setLocked:function(Et){O=Et},setClear:function(Et){Pt!==Et&&(i.clearStencil(Et),Pt=Et)},reset:function(){O=!1,Se=null,_e=null,ve=null,pe=null,L=null,Ee=null,Qe=null,Pt=null}}}let a=new t,o=new n,c=new s,u=new WeakMap,h=new WeakMap,d={},f={},p=new WeakMap,g=[],b=null,_=!1,v=null,x=null,E=null,w=null,P=null,D=null,C=null,B=new Ke(0,0,0),X=0,A=!1,S=null,k=null,q=null,Z=null,ee=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,j=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ie=j>=1):Q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ie=j>=2);let fe=null,ge={},ke=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),bt=new Ct().fromArray(ke),It=new Ct().fromArray(tt);function $e(O,Se,_e,ve){let pe=new Uint8Array(4),L=i.createTexture();i.bindTexture(O,L),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<_e;Ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Se+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return L}let ae={};ae[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),se(i.DEPTH_TEST),o.setFunc(Yi),st(!1),Le(gl),se(i.CULL_FACE),wt(Kn);function se(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Pe(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function nt(O,Se){return f[O]!==Se?(i.bindFramebuffer(O,Se),f[O]=Se,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Se),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Fe(O,Se){let _e=g,ve=!1;if(O){_e=p.get(Se),_e===void 0&&(_e=[],p.set(Se,_e));let pe=O.textures;if(_e.length!==pe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let L=0,Ee=pe.length;L<Ee;L++)_e[L]=i.COLOR_ATTACHMENT0+L;_e.length=pe.length,ve=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,ve=!0);ve&&i.drawBuffers(_e)}function Me(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let Bt={[Ti]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};Bt[uh]=i.MIN,Bt[hh]=i.MAX;let ot={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[_h]:i.DST_COLOR,[xh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(O,Se,_e,ve,pe,L,Ee,Qe,Pt,Et){if(O===Kn){_===!0&&(Pe(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),O!==oh){if(O!==v||Et!==A){if((x!==Ti||P!==Ti)&&(i.blendEquation(i.FUNC_ADD),x=Ti,P=Ti),Et)switch(O){case oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",O);break}else switch(O){case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",O);break}E=null,w=null,D=null,C=null,B.set(0,0,0),X=0,v=O,A=Et}return}pe=pe||Se,L=L||_e,Ee=Ee||ve,(Se!==x||pe!==P)&&(i.blendEquationSeparate(Bt[Se],Bt[pe]),x=Se,P=pe),(_e!==E||ve!==w||L!==D||Ee!==C)&&(i.blendFuncSeparate(ot[_e],ot[ve],ot[L],ot[Ee]),E=_e,w=ve,D=L,C=Ee),(Qe.equals(B)===!1||Pt!==X)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Pt),B.copy(Qe),X=Pt),v=O,A=!1}function U(O,Se){O.side===pn?Pe(i.CULL_FACE):se(i.CULL_FACE);let _e=O.side===nn;Se&&(_e=!_e),st(_e),O.blending===oi&&O.transparent===!1?wt(Kn):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),a.setMask(O.colorWrite);let ve=O.stencilWrite;c.setTest(ve),ve&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Le(O){O!==rh?(se(i.CULL_FACE),O!==k&&(O===gl?i.cullFace(i.BACK):O===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),k=O}function St(O){O!==q&&(ie&&i.lineWidth(O),q=O)}function Ue(O,Se,_e){O?(se(i.POLYGON_OFFSET_FILL),(Z!==Se||ee!==_e)&&(i.polygonOffset(Se,_e),Z=Se,ee=_e)):Pe(i.POLYGON_OFFSET_FILL)}function Lt(O){O?se(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=i.TEXTURE0+re-1),fe!==O&&(i.activeTexture(O),fe=O)}function et(O,Se,_e){_e===void 0&&(fe===null?_e=i.TEXTURE0+re-1:_e=fe);let ve=ge[_e];ve===void 0&&(ve={type:void 0,texture:void 0},ge[_e]=ve),(ve.type!==O||ve.texture!==Se)&&(fe!==_e&&(i.activeTexture(_e),fe=_e),i.bindTexture(O,Se||ae[O]),ve.type=O,ve.texture=Se)}function R(){let O=ge[fe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ne(){try{i.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ue(){try{i.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function de(){try{i.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Be(){try{i.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function De(){try{i.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function he(){try{i.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function me(O){bt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),bt.copy(O))}function Ge(O){It.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),It.copy(O))}function We(O,Se){let _e=h.get(Se);_e===void 0&&(_e=new WeakMap,h.set(Se,_e));let ve=_e.get(O);ve===void 0&&(ve=i.getUniformBlockIndex(Se,O.name),_e.set(O,ve))}function Te(O,Se){let ve=h.get(Se).get(O);u.get(Se)!==ve&&(i.uniformBlockBinding(Se,ve,O.__bindingPointIndex),u.set(Se,ve))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},fe=null,ge={},f={},p=new WeakMap,g=[],b=null,_=!1,v=null,x=null,E=null,w=null,P=null,D=null,C=null,B=new Ke(0,0,0),X=0,A=!1,S=null,k=null,q=null,Z=null,ee=null,bt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:se,disable:Pe,bindFramebuffer:nt,drawBuffers:Fe,useProgram:Me,setBlending:wt,setMaterial:U,setFlipSided:st,setCullFace:Le,setLineWidth:St,setPolygonOffset:Ue,setScissorTest:Lt,activeTexture:Ve,bindTexture:et,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:$,texImage2D:De,texImage3D:he,updateUBOMapping:We,uniformBlockBinding:Te,texStorage2D:de,texStorage3D:Be,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:me,viewport:Ge,reset:Xe}}function $x(i,e,t,n,s,a,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,d=new WeakMap,f,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function b(R,M){return g?new OffscreenCanvas(R,M):lr("canvas")}function _(R,M,$){let ne=1,ue=et(R);if((ue.width>$||ue.height>$)&&(ne=$/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let te=Math.floor(ne*ue.width),ce=Math.floor(ne*ue.height);f===void 0&&(f=b(te,ce));let de=M?b(te,ce):f;return de.width=te,de.height=ce,de.getContext("2d").drawImage(R,0,0,te,ce),je("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+ce+")."),de}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function v(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,$,ne,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=M;if(M===i.RED&&($===i.FLOAT&&(te=i.R32F),$===i.HALF_FLOAT&&(te=i.R16F),$===i.UNSIGNED_BYTE&&(te=i.R8)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.R8UI),$===i.UNSIGNED_SHORT&&(te=i.R16UI),$===i.UNSIGNED_INT&&(te=i.R32UI),$===i.BYTE&&(te=i.R8I),$===i.SHORT&&(te=i.R16I),$===i.INT&&(te=i.R32I)),M===i.RG&&($===i.FLOAT&&(te=i.RG32F),$===i.HALF_FLOAT&&(te=i.RG16F),$===i.UNSIGNED_BYTE&&(te=i.RG8)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RG8UI),$===i.UNSIGNED_SHORT&&(te=i.RG16UI),$===i.UNSIGNED_INT&&(te=i.RG32UI),$===i.BYTE&&(te=i.RG8I),$===i.SHORT&&(te=i.RG16I),$===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGB8UI),$===i.UNSIGNED_SHORT&&(te=i.RGB16UI),$===i.UNSIGNED_INT&&(te=i.RGB32UI),$===i.BYTE&&(te=i.RGB8I),$===i.SHORT&&(te=i.RGB16I),$===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),$===i.UNSIGNED_INT&&(te=i.RGBA32UI),$===i.BYTE&&(te=i.RGBA8I),$===i.SHORT&&(te=i.RGBA16I),$===i.INT&&(te=i.RGBA32I)),M===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let ce=ue?or:_t.getTransfer(ne);$===i.FLOAT&&(te=i.RGBA32F),$===i.HALF_FLOAT&&(te=i.RGBA16F),$===i.UNSIGNED_BYTE&&(te=ce===Rt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function P(R,M){let $;return R?M===null||M===Pi||M===ks?$=i.DEPTH24_STENCIL8:M===Bn?$=i.DEPTH32F_STENCIL8:M===zs&&($=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===ks?$=i.DEPTH_COMPONENT24:M===Bn?$=i.DEPTH_COMPONENT32F:M===zs&&($=i.DEPTH_COMPONENT16),$}function D(R,M){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=R.target;M.removeEventListener("dispose",C),X(M),M.isVideoTexture&&d.delete(M)}function B(R){let M=R.target;M.removeEventListener("dispose",B),S(M)}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let $=R.source,ne=p.get($);if(ne){let ue=ne[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&A(R),Object.keys(ne).length===0&&p.delete($)}n.remove(R)}function A(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let $=R.source,ne=p.get($);delete ne[M.__cacheKey],o.memory.textures--}function S(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let ue=0;ue<M.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=R.textures;for(let ne=0,ue=$.length;ne<ue;ne++){let te=n.get($[ne]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove($[ne])}n.remove(R)}let k=0;function q(){k=0}function Z(){let R=k;return R>=s.maxTextures&&je("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function ee(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function re(R,M){let $=n.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let ne=R.image;if(ne===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ae($,R,M);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function ie(R,M){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){ae($,R,M);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function j(R,M){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){ae($,R,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function Q(R,M){let $=n.get(R);if(R.version>0&&$.__version!==R.version){se($,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}let fe={[wa]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ge={[xn]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ke={[Oh]:i.NEVER,[Hh]:i.ALWAYS,[Bh]:i.LESS,[Il]:i.LEQUAL,[zh]:i.EQUAL,[Gh]:i.GEQUAL,[kh]:i.GREATER,[Vh]:i.NOTEQUAL};function tt(R,M){if(M.type===Bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===ho||M.magFilter===Dr||M.magFilter===Ii||M.minFilter===An||M.minFilter===ho||M.minFilter===Dr||M.minFilter===Ii)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,fe[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,fe[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,fe[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==Dr&&M.minFilter!==Ii||M.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function bt(R,M){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));let ne=M.source,ue=p.get(ne);ue===void 0&&(ue={},p.set(ne,ue));let te=ee(M);if(te!==R.__cacheKey){ue[te]===void 0&&(ue[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[te].usedTimes++;let ce=ue[R.__cacheKey];ce!==void 0&&(ue[R.__cacheKey].usedTimes--,ce.usedTimes===0&&A(M)),R.__cacheKey=te,R.__webglTexture=ue[te].texture}return $}function It(R,M,$){return Math.floor(Math.floor(R/$)/M)}function $e(R,M,$,ne){let te=R.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,$,ne,M.data);else{te.sort((he,me)=>he.start-me.start);let ce=0;for(let he=1;he<te.length;he++){let me=te[ce],Ge=te[he],We=me.start+me.count,Te=It(Ge.start,M.width,4),Xe=It(me.start,M.width,4);Ge.start<=We+1&&Te===Xe&&It(Ge.start+Ge.count-1,M.width,4)===Te?me.count=Math.max(me.count,Ge.start+Ge.count-me.start):(++ce,te[ce]=Ge)}te.length=ce+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let he=0,me=te.length;he<me;he++){let Ge=te[he],We=Math.floor(Ge.start/4),Te=Math.ceil(Ge.count/4),Xe=We%M.width,O=Math.floor(We/M.width),Se=Te,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Xe,O,Se,_e,$,ne,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function ae(R,M,$){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ue=bt(R,M),te=M.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+$);let ce=n.get(te);if(te.version!==ce.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let de=_t.getPrimaries(_t.workingColorSpace),Be=M.colorSpace===hi?null:_t.getPrimaries(M.colorSpace),De=M.colorSpace===hi||de===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let he=_(M.image,!1,s.maxTextureSize);he=Ve(M,he);let me=a.convert(M.format,M.colorSpace),Ge=a.convert(M.type),We=w(M.internalFormat,me,Ge,M.colorSpace,M.isVideoTexture);tt(ne,M);let Te,Xe=M.mipmaps,O=M.isVideoTexture!==!0,Se=ce.__version===void 0||ue===!0,_e=te.dataReady,ve=D(M,he);if(M.isDepthTexture)We=P(M.format===Vs,M.type),Se&&(O?t.texStorage2D(i.TEXTURE_2D,1,We,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,We,he.width,he.height,0,me,Ge,null));else if(M.isDataTexture)if(Xe.length>0){O&&Se&&t.texStorage2D(i.TEXTURE_2D,ve,We,Xe[0].width,Xe[0].height);for(let pe=0,L=Xe.length;pe<L;pe++)Te=Xe[pe],O?_e&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,me,Ge,Te.data):t.texImage2D(i.TEXTURE_2D,pe,We,Te.width,Te.height,0,me,Ge,Te.data);M.generateMipmaps=!1}else O?(Se&&t.texStorage2D(i.TEXTURE_2D,ve,We,he.width,he.height),_e&&$e(M,he,me,Ge)):t.texImage2D(i.TEXTURE_2D,0,We,he.width,he.height,0,me,Ge,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,We,Xe[0].width,Xe[0].height,he.depth);for(let pe=0,L=Xe.length;pe<L;pe++)if(Te=Xe[pe],M.format!==Rn)if(me!==null)if(O){if(_e)if(M.layerUpdates.size>0){let Ee=Bl(Te.width,Te.height,M.format,M.type);for(let Qe of M.layerUpdates){let Pt=Te.data.subarray(Qe*Ee/Te.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Qe,Te.width,Te.height,1,me,Pt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,he.depth,me,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,We,Te.width,Te.height,he.depth,0,Te.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,he.depth,me,Ge,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,We,Te.width,Te.height,he.depth,0,me,Ge,Te.data)}else{O&&Se&&t.texStorage2D(i.TEXTURE_2D,ve,We,Xe[0].width,Xe[0].height);for(let pe=0,L=Xe.length;pe<L;pe++)Te=Xe[pe],M.format!==Rn?me!==null?O?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,me,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,We,Te.width,Te.height,0,Te.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?_e&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,me,Ge,Te.data):t.texImage2D(i.TEXTURE_2D,pe,We,Te.width,Te.height,0,me,Ge,Te.data)}else if(M.isDataArrayTexture)if(O){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,We,he.width,he.height,he.depth),_e)if(M.layerUpdates.size>0){let pe=Bl(he.width,he.height,M.format,M.type);for(let L of M.layerUpdates){let Ee=he.data.subarray(L*pe/he.data.BYTES_PER_ELEMENT,(L+1)*pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,L,he.width,he.height,1,me,Ge,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,me,Ge,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,he.width,he.height,he.depth,0,me,Ge,he.data);else if(M.isData3DTexture)O?(Se&&t.texStorage3D(i.TEXTURE_3D,ve,We,he.width,he.height,he.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,me,Ge,he.data)):t.texImage3D(i.TEXTURE_3D,0,We,he.width,he.height,he.depth,0,me,Ge,he.data);else if(M.isFramebufferTexture){if(Se)if(O)t.texStorage2D(i.TEXTURE_2D,ve,We,he.width,he.height);else{let pe=he.width,L=he.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,We,pe,L,0,me,Ge,null),pe>>=1,L>>=1}}else if(Xe.length>0){if(O&&Se){let pe=et(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ve,We,pe.width,pe.height)}for(let pe=0,L=Xe.length;pe<L;pe++)Te=Xe[pe],O?_e&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,me,Ge,Te):t.texImage2D(i.TEXTURE_2D,pe,We,me,Ge,Te);M.generateMipmaps=!1}else if(O){if(Se){let pe=et(he);t.texStorage2D(i.TEXTURE_2D,ve,We,pe.width,pe.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ge,he)}else t.texImage2D(i.TEXTURE_2D,0,We,me,Ge,he);v(M)&&x(ne),ce.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function se(R,M,$){if(M.image.length!==6)return;let ne=bt(R,M),ue=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let te=n.get(ue);if(ue.version!==te.__version||ne===!0){t.activeTexture(i.TEXTURE0+$);let ce=_t.getPrimaries(_t.workingColorSpace),de=M.colorSpace===hi?null:_t.getPrimaries(M.colorSpace),Be=M.colorSpace===hi||ce===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let De=M.isCompressedTexture||M.image[0].isCompressedTexture,he=M.image[0]&&M.image[0].isDataTexture,me=[];for(let L=0;L<6;L++)!De&&!he?me[L]=_(M.image[L],!0,s.maxCubemapSize):me[L]=he?M.image[L].image:M.image[L],me[L]=Ve(M,me[L]);let Ge=me[0],We=a.convert(M.format,M.colorSpace),Te=a.convert(M.type),Xe=w(M.internalFormat,We,Te,M.colorSpace),O=M.isVideoTexture!==!0,Se=te.__version===void 0||ne===!0,_e=ue.dataReady,ve=D(M,Ge);tt(i.TEXTURE_CUBE_MAP,M);let pe;if(De){O&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,Ge.width,Ge.height);for(let L=0;L<6;L++){pe=me[L].mipmaps;for(let Ee=0;Ee<pe.length;Ee++){let Qe=pe[Ee];M.format!==Rn?We!==null?O?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee,0,0,Qe.width,Qe.height,We,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee,Xe,Qe.width,Qe.height,0,Qe.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee,0,0,Qe.width,Qe.height,We,Te,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee,Xe,Qe.width,Qe.height,0,We,Te,Qe.data)}}}else{if(pe=M.mipmaps,O&&Se){pe.length>0&&ve++;let L=et(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,L.width,L.height)}for(let L=0;L<6;L++)if(he){O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,me[L].width,me[L].height,We,Te,me[L].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Xe,me[L].width,me[L].height,0,We,Te,me[L].data);for(let Ee=0;Ee<pe.length;Ee++){let Pt=pe[Ee].image[L].image;O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee+1,0,0,Pt.width,Pt.height,We,Te,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee+1,Xe,Pt.width,Pt.height,0,We,Te,Pt.data)}}else{O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,We,Te,me[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Xe,We,Te,me[L]);for(let Ee=0;Ee<pe.length;Ee++){let Qe=pe[Ee];O?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee+1,0,0,We,Te,Qe.image[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee+1,Xe,We,Te,Qe.image[L])}}}v(M)&&x(i.TEXTURE_CUBE_MAP),te.__version=ue.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Pe(R,M,$,ne,ue,te){let ce=a.convert($.format,$.colorSpace),de=a.convert($.type),Be=w($.internalFormat,ce,de,$.colorSpace),De=n.get(M),he=n.get($);if(he.__renderTarget=M,!De.__hasExternalTextures){let me=Math.max(1,M.width>>te),Ge=Math.max(1,M.height>>te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,Be,me,Ge,M.depth,0,ce,de,null):t.texImage2D(ue,te,Be,me,Ge,0,ce,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ue(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,he.__webglTexture,0,St(M)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,he.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(R,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ne=M.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,te=P(M.stencilBuffer,ue),ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=St(M);Ue(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,te,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,R)}else{let ne=M.textures;for(let ue=0;ue<ne.length;ue++){let te=ne[ue],ce=a.convert(te.format,te.colorSpace),de=a.convert(te.type),Be=w(te.internalFormat,ce,de,te.colorSpace),De=St(M);$&&Ue(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Be,M.width,M.height):Ue(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),re(M.depthTexture,0);let ue=ne.__webglTexture,te=St(M);if(M.depthTexture.format===Is)Ue(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(M.depthTexture.format===Vs)Ue(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Me(R){let M=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=ne}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ne=R.texture.mipmaps;ne&&ne.length>0?Fe(M.__webglFramebuffer[0],R):Fe(M.__webglFramebuffer,R)}else if($){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),nt(M.__webglDepthbuffer[ne],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}else{let ne=R.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),nt(M.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(R,M,$){let ne=n.get(R);M!==void 0&&Pe(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Me(R)}function ot(R){let M=R.texture,$=n.get(R),ne=n.get(M);R.addEventListener("dispose",B);let ue=R.textures,te=R.isWebGLCubeRenderTarget===!0,ce=ue.length>1;if(ce||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,o.memory.textures++),te){$.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[de]=[];for(let Be=0;Be<M.mipmaps.length;Be++)$.__webglFramebuffer[de][Be]=i.createFramebuffer()}else $.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)$.__webglFramebuffer[de]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ce)for(let de=0,Be=ue.length;de<Be;de++){let De=n.get(ue[de]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ue(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let Be=ue[de];$.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[de]);let De=a.convert(Be.format,Be.colorSpace),he=a.convert(Be.type),me=w(Be.internalFormat,De,he,Be.colorSpace,R.isXRRenderTarget===!0),Ge=St(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,$.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),nt($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Pe($.__webglFramebuffer[de][Be],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be);else Pe($.__webglFramebuffer[de],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);v(M)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let de=0,Be=ue.length;de<Be;de++){let De=ue[de],he=n.get(De),me=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,he.__webglTexture),tt(me,De),Pe($.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+de,me,0),v(De)&&x(me)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),tt(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)Pe($.__webglFramebuffer[Be],R,M,i.COLOR_ATTACHMENT0,de,Be);else Pe($.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,de,0);v(M)&&x(de),t.unbindTexture()}R.depthBuffer&&Me(R)}function wt(R){let M=R.textures;for(let $=0,ne=M.length;$<ne;$++){let ue=M[$];if(v(ue)){let te=E(R),ce=n.get(ue).__webglTexture;t.bindTexture(te,ce),x(te),t.unbindTexture()}}}let U=[],st=[];function Le(R){if(R.samples>0){if(Ue(R)===!1){let M=R.textures,$=R.width,ne=R.height,ue=i.COLOR_BUFFER_BIT,te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(R),de=M.length>1;if(de)for(let De=0;De<M.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let De=0;De<M.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[De]);let he=n.get(M[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,$,ne,0,0,$,ne,ue,i.NEAREST),u===!0&&(U.length=0,st.length=0,U.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(U.push(te),st.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<M.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ce.__webglColorRenderbuffer[De]);let he=n.get(M[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&u){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function St(R){return Math.min(s.maxSamples,R.samples)}function Ue(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(R){let M=o.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function Ve(R,M){let $=R.colorSpace,ne=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==$i&&$!==hi&&(_t.getTransfer($)===Rt?(ne!==Rn||ue!==On)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",$)),M}function et(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.setTexture2D=re,this.setTexture2DArray=ie,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=Bt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ue}function Zx(i,e){function t(n,s=hi){let a,o=_t.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Cl)return i.RGB;if(n===Rn)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===_o)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===Or)if(o===Rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Nr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Nr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Mo||n===So||n===To)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===bo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===wo||n===Eo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ao||n===wo)return o===Rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Eo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Co)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return o===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ho||n===Wo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Go)return o===Rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Xo||n===Yo||n===$o)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===qo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends ci{constructor(e,t){super();let n=this,s=null,a=1,o=null,c="local-floor",u=1,h=null,d=null,f=null,p=null,g=null,b=null,_=typeof XRWebGLBinding!="undefined",v=new Jl,x={},E=t.getContextAttributes(),w=null,P=null,D=[],C=[],B=new lt,X=null,A=new tn;A.viewport=new Ct;let S=new tn;S.viewport=new Ct;let k=[A,S],q=new ja,Z=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let se=D[ae];return se===void 0&&(se=new Us,D[ae]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ae){let se=D[ae];return se===void 0&&(se=new Us,D[ae]=se),se.getGripSpace()},this.getHand=function(ae){let se=D[ae];return se===void 0&&(se=new Us,D[ae]=se),se.getHandSpace()};function re(ae){let se=C.indexOf(ae.inputSource);if(se===-1)return;let Pe=D[se];Pe!==void 0&&(Pe.update(ae.inputSource,ae.frame,h||o),Pe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function ie(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",j);for(let ae=0;ae<D.length;ae++){let se=C[ae];se!==null&&(C[ae]=null,D[ae].disconnect(se))}Z=null,ee=null,v.reset();for(let ae in x)delete x[ae];e.setRenderTarget(w),g=null,p=null,f=null,s=null,P=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){c=ae,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(B),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,nt=null,Fe=null;E.depth&&(Fe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=E.stencil?Vs:Is,nt=E.stencil?ks:Pi);let Me={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(Me),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),P=new qn(p.textureWidth,p.textureHeight,{format:Rn,type:On,depthTexture:new Mr(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Pe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),P=new qn(g.framebufferWidth,g.framebufferHeight,{format:Rn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(c),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(ae){for(let se=0;se<ae.removed.length;se++){let Pe=ae.removed[se],nt=C.indexOf(Pe);nt>=0&&(C[nt]=null,D[nt].disconnect(Pe))}for(let se=0;se<ae.added.length;se++){let Pe=ae.added[se],nt=C.indexOf(Pe);if(nt===-1){for(let Me=0;Me<D.length;Me++)if(Me>=C.length){C.push(Pe),nt=Me;break}else if(C[Me]===null){C[Me]=Pe,nt=Me;break}if(nt===-1)break}let Fe=D[nt];Fe&&Fe.connect(Pe)}}let Q=new G,fe=new G;function ge(ae,se,Pe){Q.setFromMatrixPosition(se.matrixWorld),fe.setFromMatrixPosition(Pe.matrixWorld);let nt=Q.distanceTo(fe),Fe=se.projectionMatrix.elements,Me=Pe.projectionMatrix.elements,Bt=Fe[14]/(Fe[10]-1),ot=Fe[14]/(Fe[10]+1),wt=(Fe[9]+1)/Fe[5],U=(Fe[9]-1)/Fe[5],st=(Fe[8]-1)/Fe[0],Le=(Me[8]+1)/Me[0],St=Bt*st,Ue=Bt*Le,Lt=nt/(-st+Le),Ve=Lt*-st;if(se.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Ve),ae.translateZ(Lt),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Fe[10]===-1)ae.projectionMatrix.copy(se.projectionMatrix),ae.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let et=Bt+Lt,R=ot+Lt,M=St-Ve,$=Ue+(nt-Ve),ne=wt*ot/R*et,ue=U*ot/R*et;ae.projectionMatrix.makePerspective(M,$,ne,ue,et,R),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function ke(ae,se){se===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(se.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let se=ae.near,Pe=ae.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),q.near=S.near=A.near=se,q.far=S.far=A.far=Pe,(Z!==q.near||ee!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),Z=q.near,ee=q.far),q.layers.mask=ae.layers.mask|6,A.layers.mask=q.layers.mask&3,S.layers.mask=q.layers.mask&5;let nt=ae.parent,Fe=q.cameras;ke(q,nt);for(let Me=0;Me<Fe.length;Me++)ke(Fe[Me],nt);Fe.length===2?ge(q,A,S):q.projectionMatrix.copy(A.projectionMatrix),tt(ae,q,nt)};function tt(ae,se,Pe){Pe===null?ae.matrix.copy(se.matrixWorld):(ae.matrix.copy(Pe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(se.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(se.projectionMatrix),ae.projectionMatrixInverse.copy(se.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ra*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(p===null&&g===null))return u},this.setFoveation=function(ae){u=ae,p!==null&&(p.fixedFoveation=ae),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(q)},this.getCameraTexture=function(ae){return x[ae]};let bt=null;function It(ae,se){if(d=se.getViewerPose(h||o),b=se,d!==null){let Pe=d.views;g!==null&&(e.setRenderTargetFramebuffer(P,g.framebuffer),e.setRenderTarget(P));let nt=!1;Pe.length!==q.cameras.length&&(q.cameras.length=0,nt=!0);for(let ot=0;ot<Pe.length;ot++){let wt=Pe[ot],U=null;if(g!==null)U=g.getViewport(wt);else{let Le=f.getViewSubImage(p,wt);U=Le.viewport,ot===0&&(e.setRenderTargetTextures(P,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(P))}let st=k[ot];st===void 0&&(st=new tn,st.layers.enable(ot),st.viewport=new Ct,k[ot]=st),st.matrix.fromArray(wt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(wt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(U.x,U.y,U.width,U.height),ot===0&&(q.matrix.copy(st.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),nt===!0&&q.cameras.push(st)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let ot=f.getDepthInformation(Pe[0]);ot&&ot.isValid&&ot.texture&&v.init(ot,s.renderState)}if(Fe&&Fe.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let ot=0;ot<Pe.length;ot++){let wt=Pe[ot].camera;if(wt){let U=x[wt];U||(U=new Sr,x[wt]=U);let st=f.getCameraImage(wt);U.sourceTexture=st}}}}for(let Pe=0;Pe<D.length;Pe++){let nt=C[Pe],Fe=D[Pe];nt!==null&&Fe!==void 0&&Fe.update(nt,se,h||o)}bt&&bt(ae,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),b=null}let $e=new gd;$e.setAnimationLoop(It),this.setAnimationLoop=function(ae){bt=ae},this.dispose=function(){}}},os=new Fn,Qx=new Mt;function jx(i,e){function t(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function n(v,x){x.color.getRGB(v.fogColor.value,Nl(i)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,E,w,P){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(v,x):x.isMeshToonMaterial?(a(v,x),f(v,x)):x.isMeshPhongMaterial?(a(v,x),d(v,x)):x.isMeshStandardMaterial?(a(v,x),p(v,x),x.isMeshPhysicalMaterial&&g(v,x,P)):x.isMeshMatcapMaterial?(a(v,x),b(v,x)):x.isMeshDepthMaterial?a(v,x):x.isMeshDistanceMaterial?(a(v,x),_(v,x)):x.isMeshNormalMaterial?a(v,x):x.isLineBasicMaterial?(o(v,x),x.isLineDashedMaterial&&c(v,x)):x.isPointsMaterial?u(v,x,E,w):x.isSpriteMaterial?h(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,t(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===nn&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,t(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===nn&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,t(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,t(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let E=e.get(x),w=E.envMap,P=E.envMapRotation;w&&(v.envMap.value=w,os.copy(P),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),v.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(os)),v.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,v.aoMapTransform))}function o(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform))}function c(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function u(v,x,E,w){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*E,v.scale.value=w*.5,x.map&&(v.map.value=x.map,t(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function h(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,t(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,t(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function d(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function f(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function p(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function g(v,x,E){v.ior.value=x.ior,x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,v.specularIntensityMapTransform))}function b(v,x){x.matcap&&(v.matcap.value=x.matcap)}function _(v,x){let E=e.get(x).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,e,t,n){let s={},a={},o=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(E,w){let P=w.program;n.uniformBlockBinding(E,P)}function h(E,w){let P=s[E.id];P===void 0&&(b(E),P=d(E),s[E.id]=P,E.addEventListener("dispose",v));let D=w.program;n.updateUBOMapping(E,D);let C=e.render.frame;a[E.id]!==C&&(p(E),a[E.id]=C)}function d(E){let w=f();E.__bindingPointIndex=w;let P=i.createBuffer(),D=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,P),P}function f(){for(let E=0;E<c;E++)if(o.indexOf(E)===-1)return o.push(E),E;return ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let w=s[E.id],P=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,B=P.length;C<B;C++){let X=Array.isArray(P[C])?P[C]:[P[C]];for(let A=0,S=X.length;A<S;A++){let k=X[A];if(g(k,C,A,D)===!0){let q=k.__offset,Z=Array.isArray(k.value)?k.value:[k.value],ee=0;for(let re=0;re<Z.length;re++){let ie=Z[re],j=_(ie);typeof ie=="number"||typeof ie=="boolean"?(k.__data[0]=ie,i.bufferSubData(i.UNIFORM_BUFFER,q+ee,k.__data)):ie.isMatrix3?(k.__data[0]=ie.elements[0],k.__data[1]=ie.elements[1],k.__data[2]=ie.elements[2],k.__data[3]=0,k.__data[4]=ie.elements[3],k.__data[5]=ie.elements[4],k.__data[6]=ie.elements[5],k.__data[7]=0,k.__data[8]=ie.elements[6],k.__data[9]=ie.elements[7],k.__data[10]=ie.elements[8],k.__data[11]=0):(ie.toArray(k.__data,ee),ee+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(E,w,P,D){let C=E.value,B=w+"_"+P;if(D[B]===void 0)return typeof C=="number"||typeof C=="boolean"?D[B]=C:D[B]=C.clone(),!0;{let X=D[B];if(typeof C=="number"||typeof C=="boolean"){if(X!==C)return D[B]=C,!0}else if(X.equals(C)===!1)return X.copy(C),!0}return!1}function b(E){let w=E.uniforms,P=0,D=16;for(let B=0,X=w.length;B<X;B++){let A=Array.isArray(w[B])?w[B]:[w[B]];for(let S=0,k=A.length;S<k;S++){let q=A[S],Z=Array.isArray(q.value)?q.value:[q.value];for(let ee=0,re=Z.length;ee<re;ee++){let ie=Z[ee],j=_(ie),Q=P%D,fe=Q%j.boundary,ge=Q+fe;P+=fe,ge!==0&&D-ge<j.storage&&(P+=D-ge),q.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=P,P+=j.storage}}}let C=P%D;return C>0&&(P+=D-C),E.__size=P,E.__cache={},this}function _(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):je("WebGLRenderer: Unsupported uniform value type.",E),w}function v(E){let w=E.target;w.removeEventListener("dispose",v);let P=o.indexOf(w.__bindingPointIndex);o.splice(P,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function x(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},a={}}return{bind:u,update:h,dispose:x}}var tg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),di=null;function ng(){return di===null&&(di=new gr(tg,32,32,_o,ss),di.minFilter=An,di.magFilter=An,di.wrapS=Wn,di.wrapT=Wn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ko=class{constructor(e={}){let{canvas:t=Wh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=new Set([yo,vo,go]),_=new Set([On,Pi,zs,ks,po,mo]),v=new Uint32Array(4),x=new Int32Array(4),E=null,w=null,P=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1;this._outputColorSpace=en;let X=0,A=0,S=null,k=-1,q=null,Z=new Ct,ee=new Ct,re=null,ie=new Ke(0),j=0,Q=t.width,fe=t.height,ge=1,ke=null,tt=null,bt=new Ct(0,0,Q,fe),It=new Ct(0,0,Q,fe),$e=!1,ae=new Os,se=!1,Pe=!1,nt=new Mt,Fe=new G,Me=new Ct,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function wt(){return S===null?ge:1}let U=n;function st(T,W){return t.getContext(T,W)}try{let T={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let W="webgl2";if(U=st(W,T),U===null)throw st(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let Le,St,Ue,Lt,Ve,et,R,M,$,ne,ue,te,ce,de,Be,De,he,me,Ge,We,Te,Xe,O,Se;function _e(){Le=new _m(U),Le.init(),Xe=new Zx(U,Le),St=new lm(U,Le,e,Xe),Ue=new Yx(U,Le),St.reversedDepthBuffer&&p&&Ue.buffers.depth.setReversed(!0),Lt=new bm(U),Ve=new Nx,et=new $x(U,Le,Ue,Ve,St,Xe,Lt),R=new hm(C),M=new gm(C),$=new Af(U),O=new om(U,$),ne=new vm(U,$,Lt,O),ue=new Sm(U,ne,$,Lt),Ge=new Mm(U,St,et),De=new um(Ve),te=new Dx(C,R,M,Le,St,O,De),ce=new jx(C,Ve),de=new Fx,Be=new Gx(Le),me=new am(C,R,M,Ue,ue,g,u),he=new qx(C,ue,St),Se=new eg(U,Lt,St,Ue),We=new cm(U,Le,Lt),Te=new ym(U,Le,Lt),Lt.programs=te.programs,C.capabilities=St,C.extensions=Le,C.properties=Ve,C.renderLists=de,C.shadowMap=he,C.state=Ue,C.info=Lt}_e();let ve=new Kl(C,U);this.xr=ve,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(Q,fe,!1))},this.getSize=function(T){return T.set(Q,fe)},this.setSize=function(T,W,J=!0){if(ve.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,fe=W,t.width=Math.floor(T*ge),t.height=Math.floor(W*ge),J===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Q*ge,fe*ge).floor()},this.setDrawingBufferSize=function(T,W,J){Q=T,fe=W,ge=J,t.width=Math.floor(T*J),t.height=Math.floor(W*J),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(bt)},this.setViewport=function(T,W,J,K){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,W,J,K),Ue.viewport(Z.copy(bt).multiplyScalar(ge).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,W,J,K){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,W,J,K),Ue.scissor(ee.copy(It).multiplyScalar(ge).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){Ue.setScissorTest($e=T)},this.setOpaqueSort=function(T){ke=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,J=!0){let K=0;if(T){let Y=!1;if(S!==null){let xe=S.texture.format;Y=b.has(xe)}if(Y){let xe=S.texture.type,we=_.has(xe),Ne=me.getClearColor(),Ce=me.getClearAlpha(),Ye=Ne.r,Ze=Ne.g,Oe=Ne.b;we?(v[0]=Ye,v[1]=Ze,v[2]=Oe,v[3]=Ce,U.clearBufferuiv(U.COLOR,0,v)):(x[0]=Ye,x[1]=Ze,x[2]=Oe,x[3]=Ce,U.clearBufferiv(U.COLOR,0,x))}else K|=U.COLOR_BUFFER_BIT}W&&(K|=U.DEPTH_BUFFER_BIT),J&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),me.dispose(),de.dispose(),Be.dispose(),Ve.dispose(),R.dispose(),M.dispose(),ue.dispose(),O.dispose(),Se.dispose(),te.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Di),ve.removeEventListener("sessionend",zn),In.stop()};function pe(T){T.preventDefault(),Dl("WebGLRenderer: Context Lost."),B=!0}function L(){Dl("WebGLRenderer: Context Restored."),B=!1;let T=Lt.autoReset,W=he.enabled,J=he.autoUpdate,K=he.needsUpdate,Y=he.type;_e(),Lt.autoReset=T,he.enabled=W,he.autoUpdate=J,he.needsUpdate=K,he.type=Y}function Ee(T){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){let W=T.target;W.removeEventListener("dispose",Qe),Pt(W)}function Pt(T){Et(T),Ve.remove(T)}function Et(T){let W=Ve.get(T).programs;W!==void 0&&(W.forEach(function(J){te.releaseProgram(J)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,J,K,Y,xe){W===null&&(W=Bt);let we=Y.isMesh&&Y.matrixWorld.determinant()<0,Ne=nc(T,W,J,K,Y);Ue.setMaterial(K,we);let Ce=J.index,Ye=1;if(K.wireframe===!0){if(Ce=ne.getWireframeAttribute(J),Ce===void 0)return;Ye=2}let Ze=J.drawRange,Oe=J.attributes.position,ct=Ze.start*Ye,Tt=(Ze.start+Ze.count)*Ye;xe!==null&&(ct=Math.max(ct,xe.start*Ye),Tt=Math.min(Tt,(xe.start+xe.count)*Ye)),Ce!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,Ce.count)):Oe!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,Oe.count));let Dt=Tt-ct;if(Dt<0||Dt===1/0)return;O.setup(Y,K,Ne,J,Ce);let vt,At=We;if(Ce!==null&&(vt=$.get(Ce),At=Te,At.setIndex(vt)),Y.isMesh)K.wireframe===!0?(Ue.setLineWidth(K.wireframeLinewidth*wt()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(Y.isLine){let He=K.linewidth;He===void 0&&(He=1),Ue.setLineWidth(He*wt()),Y.isLineSegments?At.setMode(U.LINES):Y.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else Y.isPoints?At.setMode(U.POINTS):Y.isSprite&&At.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ls("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))At.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let He=Y._multiDrawStarts,Nt=Y._multiDrawCounts,mt=Y._multiDrawCount,zt=Ce?$.get(Ce).bytesPerElement:1,Vn=Ve.get(K).currentProgram.getUniforms();for(let Jt=0;Jt<mt;Jt++)Vn.setValue(U,"_gl_DrawID",Jt),At.render(He[Jt]/zt,Nt[Jt])}else if(Y.isInstancedMesh)At.renderInstances(ct,Dt,Y.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,He);At.renderInstances(ct,Dt,Nt)}else At.render(ct,Dt)};function En(T,W,J){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,hs(T,W,J),T.side=ai,T.needsUpdate=!0,hs(T,W,J),T.side=pn):hs(T,W,J)}this.compile=function(T,W,J=null){J===null&&(J=T),w=Be.get(J),w.init(W),D.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights();let K=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){let Ne=xe[we];En(Ne,J,Y),K.add(Ne)}else En(xe,J,Y),K.add(xe)}),w=D.pop(),K},this.compileAsync=function(T,W,J=null){let K=this.compile(T,W,J);return new Promise(Y=>{function xe(){if(K.forEach(function(we){Ve.get(we).currentProgram.isReady()&&K.delete(we)}),K.size===0){Y(T);return}setTimeout(xe,10)}Le.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let vn=null;function tc(T){vn&&vn(T)}function Di(){In.stop()}function zn(){In.start()}let In=new gd;In.setAnimationLoop(tc),typeof self!="undefined"&&In.setContext(self),this.setAnimationLoop=function(T){vn=T,ve.setAnimationLoop(T),T===null?In.stop():In.start()},ve.addEventListener("sessionstart",Di),ve.addEventListener("sessionend",zn),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(W),W=ve.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,W,S),w=Be.get(T,D.length),w.init(W),D.push(w),nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ae.setFromProjectionMatrix(nt,Un,W.reversedDepth),Pe=this.localClippingEnabled,se=De.init(this.clippingPlanes,Pe),E=de.get(T,P.length),E.init(),P.push(E),ve.enabled===!0&&ve.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&ls(xe,W,-1/0,C.sortObjects)}ls(T,W,0,C.sortObjects),E.finish(),C.sortObjects===!0&&E.sort(ke,tt),ot=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ot&&me.addToRenderList(E,T),this.info.render.frame++,se===!0&&De.beginShadows();let J=w.state.shadowsArray;he.render(J,T,W),se===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=E.opaque,Y=E.transmissive;if(w.setupLights(),W.isArrayCamera){let xe=W.cameras;if(Y.length>0)for(let we=0,Ne=xe.length;we<Ne;we++){let Ce=xe[we];us(K,Y,T,Ce)}ot&&me.render(T);for(let we=0,Ne=xe.length;we<Ne;we++){let Ce=xe[we];yn(E,T,Ce,Ce.viewport)}}else Y.length>0&&us(K,Y,T,W),ot&&me.render(T),yn(E,T,W);S!==null&&A===0&&(et.updateMultisampleRenderTarget(S),et.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(C,T,W),O.resetDefaultState(),k=-1,q=null,D.pop(),D.length>0?(w=D[D.length-1],se===!0&&De.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,P.pop(),P.length>0?E=P[P.length-1]:E=null};function ls(T,W,J,K){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ae.intersectsSprite(T)){K&&Me.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);let we=ue.update(T),Ne=T.material;Ne.visible&&E.push(T,we,Ne,J,Me.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ae.intersectsObject(T))){let we=ue.update(T),Ne=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Me.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Me.copy(we.boundingSphere.center)),Me.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(Ne)){let Ce=we.groups;for(let Ye=0,Ze=Ce.length;Ye<Ze;Ye++){let Oe=Ce[Ye],ct=Ne[Oe.materialIndex];ct&&ct.visible&&E.push(T,we,ct,J,Me.z,Oe)}}else Ne.visible&&E.push(T,we,Ne,J,Me.z,null)}}let xe=T.children;for(let we=0,Ne=xe.length;we<Ne;we++)ls(xe[we],W,J,K)}function yn(T,W,J,K){let{opaque:Y,transmissive:xe,transparent:we}=T;w.setupLightsView(J),se===!0&&De.setGlobalState(C.clippingPlanes,J),K&&Ue.viewport(Z.copy(K)),Y.length>0&&Ni(Y,W,J),xe.length>0&&Ni(xe,W,J),we.length>0&&Ni(we,W,J),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function us(T,W,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;w.state.transmissionRenderTarget[K.id]===void 0&&(w.state.transmissionRenderTarget[K.id]=new qn(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?ss:On,minFilter:Ii,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let xe=w.state.transmissionRenderTarget[K.id],we=K.viewport||Z;xe.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);let Ne=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ye=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(ie),j=C.getClearAlpha(),j<1&&C.setClearColor(16777215,.5),C.clear(),ot&&me.render(J);let Ze=C.toneMapping;C.toneMapping=ui;let Oe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),se===!0&&De.setGlobalState(C.clippingPlanes,K),Ni(T,J,K),et.updateMultisampleRenderTarget(xe),et.updateRenderTargetMipmap(xe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Tt=0,Dt=W.length;Tt<Dt;Tt++){let vt=W[Tt],{object:At,geometry:He,material:Nt,group:mt}=vt;if(Nt.side===pn&&At.layers.test(K.layers)){let zt=Nt.side;Nt.side=nn,Nt.needsUpdate=!0,Vr(At,J,K,He,Nt,mt),Nt.side=zt,Nt.needsUpdate=!0,ct=!0}}ct===!0&&(et.updateMultisampleRenderTarget(xe),et.updateRenderTargetMipmap(xe))}C.setRenderTarget(Ne,Ce,Ye),C.setClearColor(ie,j),Oe!==void 0&&(K.viewport=Oe),C.toneMapping=Ze}function Ni(T,W,J){let K=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,xe=T.length;Y<xe;Y++){let we=T[Y],{object:Ne,geometry:Ce,group:Ye}=we,Ze=we.material;Ze.allowOverride===!0&&K!==null&&(Ze=K),Ne.layers.test(J.layers)&&Vr(Ne,W,J,Ce,Ze,Ye)}}function Vr(T,W,J,K,Y,xe){T.onBeforeRender(C,W,J,K,Y,xe),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(C,W,J,K,T,xe),Y.transparent===!0&&Y.side===pn&&Y.forceSinglePass===!1?(Y.side=nn,Y.needsUpdate=!0,C.renderBufferDirect(J,W,K,Y,T,xe),Y.side=ai,Y.needsUpdate=!0,C.renderBufferDirect(J,W,K,Y,T,xe),Y.side=pn):C.renderBufferDirect(J,W,K,Y,T,xe),T.onAfterRender(C,W,J,K,Y,xe)}function hs(T,W,J){W.isScene!==!0&&(W=Bt);let K=Ve.get(T),Y=w.state.lights,xe=w.state.shadowsArray,we=Y.state.version,Ne=te.getParameters(T,Y.state,xe,W,J),Ce=te.getProgramCacheKey(Ne),Ye=K.programs;K.environment=T.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(T.isMeshStandardMaterial?M:R).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",Qe),Ye=new Map,K.programs=Ye);let Ze=Ye.get(Ce);if(Ze!==void 0){if(K.currentProgram===Ze&&K.lightsStateVersion===we)return Hr(T,Ne),Ze}else Ne.uniforms=te.getUniforms(T),T.onBeforeCompile(Ne,C),Ze=te.acquireProgram(Ne,Ce),Ye.set(Ce,Ze),K.uniforms=Ne.uniforms;let Oe=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=De.uniform),Hr(T,Ne),K.needsLights=kn(T),K.lightsStateVersion=we,K.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Ze,K.uniformsList=null,Ze}function Gr(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Hs.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Hr(T,W){let J=Ve.get(T);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function nc(T,W,J,K,Y){W.isScene!==!0&&(W=Bt),et.resetTextureUnits();let xe=W.fog,we=K.isMeshStandardMaterial?W.environment:null,Ne=S===null?C.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:$i,Ce=(K.isMeshStandardMaterial?M:R).get(K.envMap||we),Ye=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ze=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!J.morphAttributes.position,ct=!!J.morphAttributes.normal,Tt=!!J.morphAttributes.color,Dt=ui;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=vt!==void 0?vt.length:0,He=Ve.get(K),Nt=w.state.lights;if(se===!0&&(Pe===!0||T!==q)){let $t=T===q&&K.id===k;De.setState(K,T,$t)}let mt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Nt.state.version||He.outputColorSpace!==Ne||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Ce||K.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==De.numPlanes||He.numIntersection!==De.numIntersection)||He.vertexAlphas!==Ye||He.vertexTangents!==Ze||He.morphTargets!==Oe||He.morphNormals!==ct||He.morphColors!==Tt||He.toneMapping!==Dt||He.morphTargetsCount!==At)&&(mt=!0):(mt=!0,He.__version=K.version);let zt=He.currentProgram;mt===!0&&(zt=hs(K,W,Y));let Vn=!1,Jt=!1,fi=!1,Ut=zt.getUniforms(),Kt=He.uniforms;if(Ue.useProgram(zt.program)&&(Vn=!0,Jt=!0,fi=!0),K.id!==k&&(k=K.id,Jt=!0),Vn||q!==T){Ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ut.setValue(U,"projectionMatrix",T.projectionMatrix),Ut.setValue(U,"viewMatrix",T.matrixWorldInverse);let kt=Ut.map.cameraPosition;kt!==void 0&&kt.setValue(U,Fe.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Jt=!0,fi=!0)}if(Y.isSkinnedMesh){Ut.setOptional(U,Y,"bindMatrix"),Ut.setOptional(U,Y,"bindMatrixInverse");let $t=Y.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ut.setValue(U,"boneTexture",$t.boneTexture,et))}Y.isBatchedMesh&&(Ut.setOptional(U,Y,"batchingTexture"),Ut.setValue(U,"batchingTexture",Y._matricesTexture,et),Ut.setOptional(U,Y,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",Y._indirectTexture,et),Ut.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",Y._colorsTexture,et));let sn=J.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Ge.update(Y,J,zt),(Jt||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,Ut.setValue(U,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Kt.envMap.value=Ce,Kt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(Kt.envMapIntensity.value=W.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=ng()),Jt&&(Ut.setValue(U,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&Ys(Kt,fi),xe&&K.fog===!0&&ce.refreshFogUniforms(Kt,xe),ce.refreshMaterialUniforms(Kt,K,ge,fe,w.state.transmissionRenderTarget[T.id]),Hs.upload(U,Gr(He),Kt,et)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hs.upload(U,Gr(He),Kt,et),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(U,"center",Y.center),Ut.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Ut.setValue(U,"normalMatrix",Y.normalMatrix),Ut.setValue(U,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let $t=K.uniformsGroups;for(let kt=0,un=$t.length;kt<un;kt++){let bn=$t[kt];Se.update(bn,zt),Se.bind(bn,zt)}}return zt}function Ys(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function kn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,W,J){let K=Ve.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=W,Ve.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let J=Ve.get(T);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let ze=U.createFramebuffer();this.setRenderTarget=function(T,W=0,J=0){S=T,X=W,A=J;let K=!0,Y=null,xe=!1,we=!1;if(T){let Ce=Ve.get(T);if(Ce.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Ce.__webglFramebuffer===void 0)et.setupRenderTarget(T);else if(Ce.__hasExternalTextures)et.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&Ve.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(T)}}let Ye=T.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(we=!0);let Ze=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?Y=Ze[W][J]:Y=Ze[W],xe=!0):T.samples>0&&et.useMultisampledRTT(T)===!1?Y=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?Y=Ze[J]:Y=Ze,Z.copy(T.viewport),ee.copy(T.scissor),re=T.scissorTest}else Z.copy(bt).multiplyScalar(ge).floor(),ee.copy(It).multiplyScalar(ge).floor(),re=$e;if(J!==0&&(Y=ze),Ue.bindFramebuffer(U.FRAMEBUFFER,Y)&&K&&Ue.drawBuffers(T,Y),Ue.viewport(Z),Ue.scissor(ee),Ue.setScissorTest(re),xe){let Ce=Ve.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ce.__webglTexture,J)}else if(we){let Ce=W;for(let Ye=0;Ye<T.textures.length;Ye++){let Ze=Ve.get(T.textures[Ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,J,Ce)}}else if(T!==null&&J!==0){let Ce=Ve.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,J)}k=-1},this.readRenderTargetPixels=function(T,W,J,K,Y,xe,we,Ne=0){if(!(T&&T.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){Ue.bindFramebuffer(U.FRAMEBUFFER,Ce);try{let Ye=T.textures[Ne],Ze=Ye.format,Oe=Ye.type;if(!St.textureFormatReadable(Ze)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Oe)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-K&&J>=0&&J<=T.height-Y&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(W,J,K,Y,Xe.convert(Ze),Xe.convert(Oe),xe))}finally{let Ye=S!==null?Ve.get(S).__webglFramebuffer:null;Ue.bindFramebuffer(U.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,W,J,K,Y,xe,we,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(W>=0&&W<=T.width-K&&J>=0&&J<=T.height-Y){Ue.bindFramebuffer(U.FRAMEBUFFER,Ce);let Ye=T.textures[Ne],Ze=Ye.format,Oe=Ye.type;if(!St.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(W,J,K,Y,Xe.convert(Ze),Xe.convert(Oe),0);let Tt=S!==null?Ve.get(S).__webglFramebuffer:null;Ue.bindFramebuffer(U.FRAMEBUFFER,Tt);let Dt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qh(U,Dt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(ct),U.deleteSync(Dt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,J=0){let K=Math.pow(2,-J),Y=Math.floor(T.image.width*K),xe=Math.floor(T.image.height*K),we=W!==null?W.x:0,Ne=W!==null?W.y:0;et.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,we,Ne,Y,xe),Ue.unbindTexture()};let Wr=U.createFramebuffer(),Ui=U.createFramebuffer();this.copyTextureToTexture=function(T,W,J=null,K=null,Y=0,xe=null){xe===null&&(Y!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let we,Ne,Ce,Ye,Ze,Oe,ct,Tt,Dt,vt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(J!==null)we=J.max.x-J.min.x,Ne=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ye=J.min.x,Ze=J.min.y,Oe=J.isBox3?J.min.z:0;else{let sn=Math.pow(2,-Y);we=Math.floor(vt.width*sn),Ne=Math.floor(vt.height*sn),T.isDataArrayTexture?Ce=vt.depth:T.isData3DTexture?Ce=Math.floor(vt.depth*sn):Ce=1,Ye=0,Ze=0,Oe=0}K!==null?(ct=K.x,Tt=K.y,Dt=K.z):(ct=0,Tt=0,Dt=0);let At=Xe.convert(W.format),He=Xe.convert(W.type),Nt;W.isData3DTexture?(et.setTexture3D(W,0),Nt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(et.setTexture2DArray(W,0),Nt=U.TEXTURE_2D_ARRAY):(et.setTexture2D(W,0),Nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let mt=U.getParameter(U.UNPACK_ROW_LENGTH),zt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Vn=U.getParameter(U.UNPACK_SKIP_PIXELS),Jt=U.getParameter(U.UNPACK_SKIP_ROWS),fi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Oe);let Ut=T.isDataArrayTexture||T.isData3DTexture,Kt=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let sn=Ve.get(T),$t=Ve.get(W),kt=Ve.get(sn.__renderTarget),un=Ve.get($t.__renderTarget);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,kt.__webglFramebuffer),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let bn=0;bn<Ce;bn++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,Y,Oe+bn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(W).__webglTexture,xe,Dt+bn)),U.blitFramebuffer(Ye,Ze,we,Ne,ct,Tt,we,Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Ve.has(T)){let sn=Ve.get(T),$t=Ve.get(W);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,Wr),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ui);for(let kt=0;kt<Ce;kt++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,Y,Oe+kt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,Y),Kt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.__webglTexture,xe,Dt+kt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$t.__webglTexture,xe),Y!==0?U.blitFramebuffer(Ye,Ze,we,Ne,ct,Tt,we,Ne,U.COLOR_BUFFER_BIT,U.NEAREST):Kt?U.copyTexSubImage3D(Nt,xe,ct,Tt,Dt+kt,Ye,Ze,we,Ne):U.copyTexSubImage2D(Nt,xe,ct,Tt,Ye,Ze,we,Ne);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kt?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Nt,xe,ct,Tt,Dt,we,Ne,Ce,At,He,vt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,xe,ct,Tt,Dt,we,Ne,Ce,At,vt.data):U.texSubImage3D(Nt,xe,ct,Tt,Dt,we,Ne,Ce,At,He,vt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,ct,Tt,we,Ne,At,He,vt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,ct,Tt,vt.width,vt.height,At,vt.data):U.texSubImage2D(U.TEXTURE_2D,xe,ct,Tt,we,Ne,At,He,vt);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fi),xe===0&&W.generateMipmaps&&U.generateMipmap(Nt),Ue.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?et.setTextureCube(T,0):T.isData3DTexture?et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?et.setTexture2DArray(T,0):et.setTexture2D(T,0),Ue.unbindTexture()},this.resetState=function(){X=0,A=0,S=null,Ue.reset(),O.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Md="/",dt=[{id:"allerta",t:"Allerta meteo",p:[-13,16],y:12,cam:[17,-.25,1.2],i:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona.",si:["Controlla il colore della tua zona quando è previsto maltempo.","Segui gli avvisi del Comune.","Fissa o porta in casa vasi e oggetti che il vento può far cadere."],no:["Non pensare che verde significhi rischio zero: un temporale improvviso è sempre possibile.","Non aspettare l’ultimo momento per organizzarti."],l:["allerte-meteo/","Guarda l’allerta di oggi"],v:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona. Verde, giallo, arancione, rosso. Controlla la tua zona, e segui gli avvisi del Comune."},{id:"casa",t:"Il kit di emergenza",p:[7,21],y:10,cam:[13.5,.12,1.2],on:"Apri lo zaino",off:"Richiudi lo zaino",i:"Prepara uno zaino pronto da prendere e tienilo vicino all’uscita. Accordati prima con la tua famiglia.",si:["Metti nello zaino acqua, cibo a lunga conservazione, torcia, radio a pile e medicine.","Aggiungi le copie dei documenti e i numeri importanti scritti su carta.","Scegli con la famiglia due punti di ritrovo: uno vicino a casa e uno più lontano.","Impara dove si chiudono gas, acqua e luce.","Controlla lo zaino almeno due volte l’anno."],no:["Non riempire troppo lo zaino: devi riuscire a portarlo.","Non dimenticare le necessità di bambini, anziani, persone con disabilità e animali."],l:["rischi-prevenzione/kit-emergenza/","Prepara il tuo kit"],v:"Prepara uno zaino, e tienilo vicino all’uscita. Dentro metti acqua, cibo, torcia, radio, medicine e copie dei documenti. E decidi con la tua famiglia dove ritrovarvi."},{id:"temporale",t:"Temporali e vento",p:[-33,10],y:9,cam:[27,-.6,1.34],on:"Fai arrivare il temporale",off:"Fai tornare il sereno",i:"Se senti un tuono, anche lontano, il temporale è già vicino. Cerca subito un riparo.",si:["Entra in un edificio. Se non ce ne sono, ripara in auto con i finestrini chiusi.","Se sei in acqua, esci e allontanati dalla riva.","Aspetta 30 minuti dopo l’ultimo tuono prima di uscire.","Con vento forte stai lontano da alberi, impalcature e cartelloni."],no:["Non ripararti sotto un albero isolato.","Non restare vicino a recinzioni e strutture metalliche.","In casa non usare apparecchi collegati alla corrente."],l:["rischi-prevenzione/temporali-intensi/","Approfondisci temporali e fulmini"],v:"Se senti un tuono, il temporale è già vicino. Entra in un edificio, oppure in auto con i finestrini chiusi. Mai sotto un albero isolato. E aspetta trenta minuti dall’ultimo tuono."},{id:"alluvione",t:"Alluvione",p:[32,9],y:8,cam:[23,-.12,1.02],range:"Alza il livello dell’acqua",i:"L’acqua sale in fretta. Sottopassi, garage e cantine sono i primi ad allagarsi.",si:["Sali ai piani superiori senza usare l’ascensore.","Chiudi il gas e disattiva l’impianto elettrico, solo se puoi farlo in sicurezza.","All’aperto raggiungi un punto più alto, lontano da pendii e scarpate.","Dopo, aspetta le indicazioni delle autorità prima di rientrare."],no:["Non scendere in cantina o in garage per salvare l’auto o altri beni.","Non entrare in un sottopasso allagato, a piedi o in auto.","Non camminare nell’acqua: anche pochi centimetri possono farti cadere.","Non fermarti su ponti e argini."],l:["rischi-prevenzione/rischio-idrogeologico/","Approfondisci il rischio idrogeologico"],v:"L’acqua sale in fretta. Vai ai piani alti, senza ascensore. Non scendere mai in cantina o in garage, e non entrare in un sottopasso allagato. Bastano pochi centimetri d’acqua per farti cadere."},{id:"frana",t:"Frana",p:[26,-24],y:15,cam:[27,.15,1.12],on:"Fai scendere la frana",off:"Ricomincia",i:"Dopo piogge intense un pendio può cedere. Crepe nel terreno e muri che si inclinano sono segnali da non ignorare.",si:["Allontanati subito, di lato rispetto alla frana, verso un punto più alto e stabile.","Se non riesci a scappare, rannicchiati e proteggi la testa.","Se sei in strada, segnala il pericolo alle altre auto.","Segnala al Comune crepe, muri inclinati e piccole frane."],no:["Non fermarti sotto pali e tralicci.","Non avvicinarti al bordo della frana.","Non tornare nella zona: il terreno può muoversi ancora."],l:["comunicazioni/2026-11-12-frane-video-3d/","Guarda il video in 3D sulle frane"],v:"Dopo piogge intense, un pendio può franare. Allontanati in fretta verso un punto più alto e stabile. E non tornare indietro: il terreno può muoversi ancora."},{id:"terremoto",t:"Terremoto",p:[17,-7],y:14,cam:[19,.12,1.2],on:"Avvia la scossa",off:"Ferma la scossa",i:"Durante la scossa resta dove sei e riparati. Non correre fuori.",si:["Riparati sotto un tavolo resistente, sotto una trave o nel vano di una porta in un muro portante.","All’aperto allontanati da edifici, alberi, lampioni e linee elettriche.","Dopo la scossa metti le scarpe, chiudi gas, acqua e luce ed esci con prudenza.","Raggiungi l’area di attesa più vicina."],no:["Non precipitarti verso le scale e non usare l’ascensore.","Non restare al centro della stanza o vicino a mobili alti.","Non occupare telefono e strade: servono ai soccorsi."],l:["rischi-prevenzione/rischio-sismico/","Approfondisci il rischio sismico"],v:"Durante la scossa, resta dove sei e riparati sotto un tavolo resistente, o vicino a un muro portante. Non usare l’ascensore. Dopo la scossa esci con prudenza e raggiungi l’area di attesa."},{id:"incendio",t:"Incendio di bosco",p:[-34,-15],y:15,cam:[27,-.5,1.16],on:"Cambia la direzione del vento",off:"Cambia ancora il vento",i:"Il fuoco segue il vento e può cambiare direzione in pochi minuti. Quasi sempre lo provoca l’uomo.",si:["Se vedi fumo o fiamme chiama subito il 112 e spiega dove sei.","Cerca una via di fuga sicura, come una strada o un corso d’acqua.","Allontanati dalla direzione in cui il vento spinge il fumo.","Lascia libere le strade per i mezzi di soccorso."],no:["Non gettare mozziconi o fiammiferi accesi.","Non parcheggiare con la marmitta sull’erba secca.","Non accendere fuochi quando c’è vento.","Non fermarti a guardare l’incendio."],l:["rischi-prevenzione/rischio-incendio/","Approfondisci il rischio incendio"],v:"Il fuoco segue il vento, e può cambiare direzione in pochi minuti. Se vedi fumo, chiama subito l’uno uno due. Poi cerca una via di fuga sicura, come una strada o un corso d’acqua."},{id:"neve",t:"Neve e ghiaccio",p:[0,-27],y:16,cam:[21,-.1,1.12],on:"Fai passare lo spazzaneve",off:"Fai nevicare di nuovo",i:"Spostati solo se serve e lascia libera la strada ai mezzi che la puliscono.",si:["Tieni pronti pala, sale e catene o pneumatici invernali.","Se devi guidare, vai piano, usa il freno motore e tieni la distanza.","Togli la neve davanti all’ingresso.","Fai attenzione alle lastre di neve che cadono dai tetti."],no:["Non buttare in strada la neve che togli.","Non usare moto, bici e monopattini.","Non intralciare i mezzi spazzaneve."],l:["conoscere/catalogo-dei-rischi/rischio-neve-gelo/","Approfondisci neve e gelo"],v:"Con la neve e con il ghiaccio, spostati solo se serve. In auto vai piano, usa il freno motore e tieni la distanza. E lascia passare i mezzi spazzaneve."},{id:"112",h:"chiamata-112",t:"Chiama il 112",p:[2,40],y:8,cam:[19,.1,1.14],on:"Fai arrivare i soccorsi",off:"Ricomincia",i:"Il 112 è il numero unico per le emergenze. È gratuito e funziona anche senza credito.",si:["Spiega dove sei: comune, via, numero civico o un punto riconoscibile.","Racconta che cosa è successo e quante persone sono coinvolte.","Rispondi con calma alle domande.","Di’ come ti chiami e lascia il tuo numero di telefono."],no:["Non chiudere la chiamata prima che te lo dica l’operatore.","Non chiamare il 112 per chiedere informazioni sul meteo o sulla viabilità.","Non dare per scontato che abbia già chiamato qualcun altro."],l:["numeri-utili/","Salva i numeri utili"],v:"Per ogni emergenza, chiama l’uno uno due. È gratuito. Spiega dove sei, che cosa è successo e quante persone sono coinvolte. Poi rispondi alle domande, e non chiudere finché non te lo dicono."},{id:"attesa",h:"area-di-attesa",t:"Area di attesa",p:[22,33],y:8,cam:[17,.3,1.1],on:"Raggiungi l’area di attesa",off:"Ricomincia",i:"È un luogo sicuro all’aperto dove ritrovarsi subito dopo un terremoto o un’evacuazione. Qui ricevi le prime informazioni.",si:["Scopri oggi qual è l’area più vicina a casa, alla scuola e al lavoro.","Vai a piedi, se puoi.","Fatti registrare e segui le indicazioni di chi gestisce l’area.","A Genzano di Roma le aree di attesa sono 10: segui i cartelli."],no:["Non usare l’auto se non è necessario: le strade servono ai soccorsi.","Non tornare in casa finché le autorità non lo permettono."],l:["aree-attesa/","Trova la tua area di attesa"],v:"L’area di attesa è un luogo sicuro all’aperto, dove ritrovarsi subito dopo un terremoto o un’evacuazione. Scopri oggi qual è la più vicina a casa tua, e raggiungila a piedi."},{id:"coc",t:"Centro operativo comunale",p:[0,0],y:17,cam:[20,.05,.8],on:"Apri il tetto del municipio",off:"Richiudi il tetto",i:"Nelle emergenze il Comune apre il Centro operativo comunale (COC). Da qui il sindaco coordina soccorsi e assistenza.",si:["Segui le comunicazioni ufficiali del Comune.","Segnala al Comune chi ha bisogno di assistenza, come persone sole o con disabilità.","Leggi il piano di protezione civile del tuo Comune prima che serva."],no:["Non diffondere notizie che non arrivano da fonti ufficiali.","Non chiamare il 112 per avere informazioni: serve a chi è in pericolo."],l:["piano-emergenza/","Leggi il piano di emergenza comunale"],v:"Nelle emergenze, il Comune apre il Centro operativo comunale. Da qui il sindaco coordina soccorsi e assistenza. Segui solo le comunicazioni ufficiali."},{id:"ricovero",h:"area-di-ricovero",t:"Area di ricovero",p:[-18,34],y:8,cam:[21,-.2,1.02],on:"Monta le tende",off:"Smonta le tende",i:"Qui trova un alloggio temporaneo chi non può tornare a casa. I volontari montano tende e servizi e assistono le persone.",si:["Fatti registrare all’arrivo.","Mostra la scheda con medicine, allergie e altri bisogni a chi ti accoglie.","Porta con te lo zaino di emergenza.","Se vuoi aiutare, diventa volontario: la formazione si fa prima dell’emergenza."],no:["Non andare nelle zone colpite di tua iniziativa: puoi intralciare i soccorsi.","Non confonderla con l’area di attesa, dove si va subito dopo l’evento."],l:["diventa-volontario/","Diventa volontario"],v:"Chi non può tornare a casa, trova qui un alloggio temporaneo. I volontari montano le tende e assistono le persone. Vuoi dare una mano? Diventa volontario."}];dt.push({id:"calore",t:"Ondata di calore",p:[-47,27],y:11,cam:[17,-.45,1.16],tg:[-47,5.9,27],on:"Alza la temperatura",off:"Rinfresca l’aria",i:"Il caldo intenso può mettere in pericolo la salute, soprattutto di anziani, bambini piccoli e persone malate.",si:["Bevi acqua anche se non hai sete.","Stai al fresco o all’ombra dalle 11 alle 18.","Abbassa le tapparelle quando il sole batte sulle finestre.","Chiama o visita i vicini anziani e chi vive da solo.","Controlla il bollettino sul caldo del Ministero della Salute."],no:["Non lasciare mai persone o animali in un’auto parcheggiata al sole.","Non fare sforzi nelle ore più calde.","Non bere alcolici."],l:["rischi-prevenzione/ondate-di-calore/","Approfondisci caldo e ondate di calore"],v:"Con il caldo intenso, bevi acqua anche se non hai sete. Stai al fresco dalle undici alle diciotto. E chiama i vicini anziani, o chi vive da solo. Mai lasciare qualcuno in un’auto al sole."},{id:"siccita",t:"Siccità e crisi idrica",p:[-54,-5],y:10,cam:[20,-.75,1.05],tg:[-53,4.2,-5],on:"Abbassa il livello del bacino",off:"Riempi il bacino",i:"Quando manca la pioggia l’acqua può essere razionata. Ogni litro risparmiato conta.",si:["Rispetta le ordinanze del Comune sull’uso dell’acqua.","Fai docce brevi e chiudi il rubinetto mentre ti lavi i denti.","Usa lavatrice e lavastoviglie solo a pieno carico.","Ripara le perdite in casa e segnala al gestore quelle in strada.","Controlla che i vicini fragili abbiano acqua."],no:["Non bere da pozzi, sorgenti o fontanili non controllati.","Non usare acqua potabile per lavare auto e cortili.","Non accumulare scorte eccessive."],l:["rischi-prevenzione/siccita/","Approfondisci siccità e crisi idrica"],v:"Quando manca la pioggia, ogni litro conta. Rispetta le ordinanze del Comune, fai docce brevi e ripara le perdite. E non bere da pozzi o sorgenti non controllati."},{id:"incendio-casa",t:"Incendio in casa",p:[18,51],y:12,cam:[16.5,.14,1.24],tg:[17.6,6.6,50],on:"Chiudi la porta",off:"Riapri la porta",i:"Il fumo è più pericoloso delle fiamme. Una porta chiusa rallenta il fuoco e ti fa guadagnare tempo.",si:["Esci subito e chiudi le porte dietro di te.","Usa le scale e chiama il 112 quando sei al sicuro.","Se c’è fumo abbassati: vicino al pavimento si respira meglio.","Se non puoi uscire, chiudi la porta, metti panni bagnati nelle fessure e fatti vedere dalla finestra."],no:["Non usare l’ascensore.","Non aprire una porta calda: dall’altra parte c’è il fuoco.","Non rientrare per recuperare oggetti.","Non gettare acqua sull’olio che brucia.","Non usare acqua su apparecchi elettrici in tensione."],l:["comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/","Approfondisci gli incendi in casa"],v:"In casa, il fumo è più pericoloso delle fiamme. Esci, chiudi le porte dietro di te e usa le scale. Se non puoi uscire, chiudi la porta e metti panni bagnati nelle fessure."},{id:"gas",h:"fuga-di-gas",t:"Gas e monossido",p:[51,19],y:9,cam:[11.5,.05,1.4],tg:[50.8,5,18],on:"Apri porta e finestra",off:"Richiudi tutto",i:"Il gas di casa ha un odore forte. Il monossido di carbonio invece non si vede e non si sente: per questo è più insidioso.",si:["Se senti odore di gas apri porte e finestre. Chiudi il rubinetto solo se lo raggiungi subito.","Esci e chiama il 112 da fuori.","Fai controllare ogni anno caldaia, stufe e canna fumaria da un tecnico.","Se più persone in casa hanno mal di testa, nausea o vertigini, aprite le finestre, uscite tutti e chiamate il 112 da fuori."],no:["Non accendere luci, fiamme o apparecchi elettrici e non usare il telefono in casa.","Non usare bracieri, barbecue o generatori al chiuso.","Non tappare le prese d’aria."],l:["comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/","Approfondisci il monossido di carbonio"],v:"Se senti odore di gas, apri porte e finestre, esci e chiama l’uno uno due da fuori. Non accendere luci o fiamme. Attenzione anche al monossido: non ha odore. Fai controllare la caldaia da un tecnico."},{id:"blackout",t:"Blackout",p:[40,41],y:10,cam:[17,-.05,1.16],tg:[40,5.4,40.6],on:"Togli la corrente",off:"Riporta la corrente",i:"Di solito la corrente torna presto. Con una torcia e una radio a pile puoi aspettare in sicurezza.",si:["Usa la torcia, non le candele.","Stacca gli elettrodomestici e lascia accesa una sola lampada, per capire quando torna la corrente.","Tieni chiusi frigorifero e congelatore.","Quando torna la corrente, riaccendi gli apparecchi uno alla volta."],no:["Non usare generatori, barbecue o fornelli da campeggio al chiuso.","Non usare l’ascensore.","Non chiamare il 112 se non c’è un pericolo reale."],l:["rischi-prevenzione/blackout/","Approfondisci il blackout"],v:"Se manca la corrente, usa la torcia e non le candele. Stacca gli elettrodomestici, e tieni chiusi frigorifero e congelatore. Mai accendere un generatore al chiuso."},{id:"scuola",t:"Emergenza a scuola",p:[-2,53],y:12,cam:[20,.1,1.08],tg:[-1.5,5.2,53],on:"Avvia l’evacuazione",off:"Ricomincia",i:"Ogni scuola ha un piano di emergenza e un punto di raccolta. Le prove servono a sapere già cosa fare.",si:["Ascolta l’insegnante e segui il percorso indicato.","Con il terremoto riparati sotto il banco ed esci solo quando te lo dicono.","Raggiungi il punto di raccolta con la tua classe.","Avvisa subito se manca un compagno o se qualcuno sta male."],no:["Non correre e non usare l’ascensore.","Non tornare indietro per zaino o telefono.","Non diffondere voci o messaggi non verificati."],l:["rischi-prevenzione/scuole-genzano-rischi-locali/","Approfondisci scuole e rischi locali"],v:"A scuola, ascolta l’insegnante e segui il percorso indicato. Non correre, e non tornare indietro per lo zaino. Raggiungi il punto di raccolta con la tua classe."},{id:"sostanze",h:"sostanze-pericolose",t:"Sostanze pericolose",p:[55,-17],y:11,cam:[21,.3,1.08],tg:[54,4.8,-18],on:"Fai uscire la nube",off:"Ferma la perdita",i:"Un incidente a uno stabilimento o a un’autocisterna può liberare sostanze tossiche. La regola è: entra, chiudi, ascolta.",si:["Entra nell’edificio più vicino.","Chiudi porte e finestre e spegni ventilazione e condizionatori.","Sigilla le fessure con nastro o panni umidi. Se l’edificio ha più piani, sali ai piani alti: di solito le nubi tossiche pesano più dell’aria. Se le autorità dicono altro, segui le loro istruzioni.","Ascolta radio e canali ufficiali e aspetta il cessato allarme. Se le autorità ordinano di evacuare, esci e segui le istruzioni."],no:["Non attraversare la nube, a piedi o in auto.","Non avvicinarti per curiosità o per fare video.","Non andare a prendere i bambini a scuola durante l’allarme: la scuola applica il proprio piano."],l:["rischi-prevenzione/rischio-industriale/","Approfondisci l’incidente chimico-industriale"],v:"Se c’è una nube tossica, ricorda tre parole: entra, chiudi, ascolta. Entra nell’edificio più vicino, chiudi porte e finestre, e ascolta i canali ufficiali. Non attraversare mai la nube."},{id:"animali",t:"Animali in emergenza",p:[-37,42],y:10,cam:[17,-.3,1.12],tg:[-37,5,42],on:"Metti in salvo gli animali",off:"Ricomincia",i:"Anche gli animali fanno parte del piano familiare. Prepara prima tutto quello che serve a loro.",si:["Prepara cibo, acqua, ciotola, medicine, guinzaglio e trasportino.","Tieni con te il libretto sanitario e una foto recente.","Controlla che il microchip sia registrato con i tuoi dati attuali.","Scrivi nel piano familiare il numero del veterinario.","Con il caldo garantisci sempre acqua e ombra."],no:["Non lasciare mai un animale in auto al sole.","Non portare il cane sull’asfalto rovente.","Non metterti in pericolo per recuperarlo: avvisa i soccorritori."],l:["formazione/kit-calamita-animali/","Prepara il kit per gli animali"],v:"Anche gli animali fanno parte del piano familiare. Prepara cibo, acqua, guinzaglio, trasportino e libretto sanitario. E non metterti in pericolo per recuperarli: avvisa i soccorritori."},{id:"it-alert",t:"IT-alert",p:[48,-1],y:12,cam:[16,.05,1.24],tg:[48,6.6,-1],on:"Fai arrivare il messaggio",off:"Ricomincia",i:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza app.",si:["Leggi tutto il messaggio: dice che cosa succede e che cosa fare.","Avvisa familiari e vicini che potrebbero non averlo ricevuto.","Segui radio, televisione e canali ufficiali.","Se il messaggio inizia con TEST, non devi fare nulla."],no:["Non chiamare il 112 per chiedere informazioni sul messaggio.","Non dare dati o denaro a chi scrive a nome di IT-alert: è una truffa.","Non aspettarti un IT-alert per terremoti, incendi o allerte meteo: per questi non è attivo."],l:["comunicazioni/2026-06-11-it-alert-come-funziona-reagire/","Scopri come funziona IT-alert"],v:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza installare nulla. Leggilo tutto, segui le indicazioni e avvisa chi ti sta vicino."},{id:"defibrillatore",t:"Arresto cardiaco",p:[-20,52],y:9,cam:[10.5,.25,1.05],tg:[-19.7,4.4,51.9],on:"Porta il defibrillatore",off:"Ricomincia",i:"Se una persona non risponde e non respira normalmente, il cuore può essersi fermato. I primi minuti sono decisivi e tutti possono aiutare.",si:["Se non risponde, chiama subito il 112 e metti il vivavoce. Intanto controlla se respira.","Se non respira normalmente comincia il massaggio cardiaco: mani al centro del torace, da 100 a 120 compressioni al minuto, profonde 5-6 centimetri in un adulto.","Manda qualcuno a prendere il defibrillatore (DAE), accendilo e segui la voce.","Continua fino all’arrivo dei soccorsi."],no:["Non perdere tempo aspettando l’ambulanza senza fare nulla.","Non toccare la persona quando il defibrillatore analizza il ritmo o dà la scarica."],l:["formazione/primo-soccorso/","Impara il primo soccorso"],v:"Se una persona non risponde, chiama subito l’uno uno due. Se non respira normalmente, comincia il massaggio cardiaco, forte e veloce al centro del torace. E manda qualcuno a prendere il defibrillatore."},{id:"dispersi",t:"Persona dispersa",p:[-48,-27],y:14,cam:[18,-.35,1.12],tg:[-48,9.4,-27],on:"Fai partire la ricerca",off:"Ricomincia",i:"Perdersi in un bosco può capitare a tutti. Prima si avvisano i soccorsi, prima iniziano le ricerche.",si:["Se ti perdi fermati, mantieni la calma e chiama il 112.","Descrivi che cosa vedi e da dove sei partito.","Torna sui tuoi passi solo se riconosci la strada ed è sicura.","Prima di partire di’ a qualcuno dove vai e quando torni."],no:["Non andare avanti alla cieca.","Non andare nel bosco da solo o senza telefono carico.","Non aspettare ore prima di segnalare una persona scomparsa."],l:["comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/","Leggi come non perdersi nei boschi"],v:"Se ti perdi nel bosco, fermati e mantieni la calma. Chiama l’uno uno due, e descrivi che cosa vedi. Prima di partire, di’ sempre a qualcuno dove vai e quando torni."},{id:"sede",h:"sala-radio",t:"Volontari e sala radio",p:[-25,-38],y:15,cam:[21,.1,1.05],tg:[-25,8.6,-38],on:"Attiva la squadra",off:"Ricomincia",i:"Dalla sede partono squadre e mezzi. La sala radio tiene i contatti anche quando i telefoni non funzionano.",si:["In emergenza chiama il 112: sono le autorità ad attivare i volontari.","Per segnalazioni non urgenti nel Lazio chiama l’803 555.","Se vuoi aiutare, iscriviti e segui il corso: i volontari si formano prima dell’emergenza."],no:["Non chiamare la sede per chiedere un soccorso urgente.","Non partire da solo verso le zone colpite.","Non intralciare i mezzi di soccorso."],l:["diventa-volontario/","Diventa volontario"],v:"Dalla sede partono squadre e mezzi. E la sala radio tiene i contatti, anche quando i telefoni non funzionano. In emergenza chiama sempre l’uno uno due. Vuoi aiutare? Diventa volontario."});var sg={allerta:[["Se organizzi un evento all’aperto",["Controlla il bollettino il giorno prima e la mattina stessa.","Segui le ordinanze del Comune: può rinviare o annullare l’evento."]],["Se abiti in un seminterrato",["Con allerta per pioggia non dormire e non restare ai piani interrati."]]],casa:[["Se hai bambini piccoli",["Aggiungi pannolini, latte e un oggetto che li tranquillizzi.","Insegna loro nome, indirizzo e un numero da chiamare."]],["Se prendi medicine o usi apparecchi medici",["Metti nello zaino le medicine per alcuni giorni e la lista delle terapie.","Prepara una batteria di riserva per gli apparecchi."]],["In auto",["Tieni acqua, torcia, coperta termica, giubbotto ad alta visibilità e caricatore."]]],temporale:[["In montagna",["Scendi di quota ed evita creste e vette.","Tieni i piedi uniti, non sdraiarti e stai lontano dalle altre persone."]],["In campeggio",["Ripara in un edificio in muratura o in auto.","In tenda non toccare le pareti e isolati dal terreno."]],["In casa",["Usa il cellulare, non il telefono fisso.","Evita di usare l’acqua e stai lontano da porte e finestre."]],["In auto con vento forte",["Vai piano e fai attenzione all’uscita di gallerie e viadotti."]]],alluvione:[["In auto",["Non entrare in sottopassi e strade allagate.","Se l’acqua ti blocca e puoi uscire senza entrare nella corrente, lascia l’auto e raggiungi un punto più alto.","Se la corrente è forte, resta dentro e chiama il 112."]],["Al piano terra o in un seminterrato",["Sali subito ai piani superiori.","Aiuta anziani e persone con disabilità."]],["Durante l’allerta",["Proteggi i locali al piano strada, solo se non corri pericoli.","Non rischiare per mettere al sicuro l’auto."]],["Quando l’acqua si ritira",["Non bere dal rubinetto finché è vietato.","Butta i cibi toccati dall’acqua.","Non passare sulle strade allagate: possono nascondere buche e tombini aperti."]]],frana:[["In auto",["Fermati prima della frana e avvisa chi arriva.","Resta lontano dai detriti e chiama il 112."]],["Se la frana ha colpito una casa",["Se qualcuno è rimasto intrappolato, chiama il 112 e non entrare nell’area.","Se senti odore di gas non entrare e chiama il 112."]]],terremoto:[["A scuola o al lavoro",["Riparati sotto il banco o la scrivania.","Alla fine della scossa segui il piano di evacuazione."]],["All’aperto",["Allontanati da edifici, alberi, lampioni e linee elettriche."]],["In spiaggia",["Allontanati dalla riva e raggiungi un luogo più alto: può arrivare un maremoto."]],["In sedia a rotelle",["Blocca le ruote, piegati in avanti e copri testa e collo con le braccia o con un cuscino.","Finita la scossa, allontanati dalle finestre e non usare l’ascensore."]]],incendio:[["Se il fuoco è vicino a casa",["Segui subito l’ordine di evacuazione.","Se non puoi uscire, chiudi porte e finestre e sigilla le fessure con panni bagnati."]],["In auto",["Non fermarti lungo la strada.","Lascia passare i mezzi di soccorso."]],["Se sei circondato dal fumo",["Cerca un punto senza vegetazione e stenditi a terra: il fumo sale e così ne respiri meno.","In auto chiudi i finestrini, accendi i fari e rallenta."]]],neve:[["Se devi guidare",["Libera tutta l’auto dalla neve e tieni le luci accese.","Evita frenate e sterzate brusche e non fermarti in salita."]],["A piedi",["Metti scarpe con suola antiscivolo.","Cammina lontano dai cornicioni."]],["Se il tetto è carico di neve",["Fai controllare che regga il peso.","Non salire sul tetto: guardalo da terra e chiama un’impresa."]]],112:[["Se non puoi parlare",["Usa l’app «112 Where Are U»: permette una chiamata muta e invia la tua posizione."]],["Se non parli italiano",["Chiama lo stesso e di’ subito quale lingua parli: possono passarti un interprete."]],["Se la segnalazione non è urgente",["Nel Lazio chiama la sala operativa di protezione civile all’803 555."]]],attesa:[["Se non puoi muoverti da solo",["Individua già oggi almeno due persone di fiducia che possano aiutarti a uscire.","Prepara una scheda con medicine, ausili e contatti."]],["Se i tuoi figli sono a scuola",["Non correre a prenderli: la scuola segue il proprio piano.","Chiedi oggi alla scuola dove troverai le comunicazioni per le famiglie."]]],coc:[["Se assisti una persona fragile",["Segnala oggi la sua situazione al Comune o ai servizi sociali."]],["Se leggi una notizia allarmante",["Controllala sui canali del Comune prima di condividerla."]]],ricovero:[["Se hai una terapia salvavita",["Porta le medicine per alcuni giorni e la lista delle terapie.","Dillo subito a chi ti accoglie."]],["Se hai animali",["Porta guinzaglio, trasportino e libretto sanitario.","Chiedi prima al Comune come è prevista l’accoglienza degli animali."]]],calore:[["Se qualcuno ha un colpo di calore",["Se è confuso, ha convulsioni o perde i sensi chiama subito il 112.","Portalo all’ombra, togli i vestiti in più, bagnalo e fagli aria.","Dagli da bere solo se è del tutto sveglio."]],["Se lavori all’aperto",["Fai pause all’ombra e bevi spesso.","Evita i lavori pesanti nelle ore più calde."]],["Se prendi medicine",["Tienile lontano dal caldo.","Non cambiare la terapia senza parlare con il medico."]]],siccita:[["Se l’acqua arriva solo in alcune ore",["Riempi contenitori puliti, coprili e tienili al fresco."]],["Quando l’acqua torna",["Falla scorrere qualche minuto prima di berla.","Segui gli avvisi del gestore."]],["In giardino e nell’orto",["Annaffia la sera e copri il terreno per tenerlo umido."]]],"incendio-casa":[["Se prende fuoco una padella",["Spegni il fornello e copri con un coperchio, se puoi farlo senza bruciarti.","Non usare acqua e non spostare la padella."]],["Se le scale sono piene di fumo",["Resta in casa, chiudi la porta e metti panni bagnati sotto.","Vai alla finestra e fatti vedere."]],["Se brucia un apparecchio elettrico",["Stacca la corrente dal quadro generale, se puoi farlo in sicurezza.","Non usare acqua.","Se il fuoco non si ferma subito, esci e chiama il 112."]]],gas:[["Se rientri e senti odore di gas",["Non suonare il campanello e non accendere la luce.","Esci subito e avvisa i vicini a voce."]],["Se usi una bombola di GPL",["Il GPL è più pesante dell’aria e si raccoglie in basso, anche negli scantinati.","Non lasciare le bombole al sole o vicino a fonti di calore."]],["Se qualcuno è svenuto",["Chiama subito il 112: può essere monossido.","Non entrare in una stanza piena di fumi. Porta fuori la persona solo se puoi farlo senza rischi."]]],blackout:[["Se sei bloccato in ascensore",["Premi il pulsante di allarme e aspetta.","Non forzare le porte."]],["Se usi un apparecchio medico",["Attiva la batteria di riserva.","Se l’apparecchio è salvavita e resta senza corrente, chiama il 112."]],["Il cibo nel congelatore",["Se resta chiuso si conserva fino a 24 ore."]]],scuola:[["Se sei un genitore",["Non andare subito a scuola e non intasare le linee.","Segui le comunicazioni della scuola e del Comune."]],["Se sei in bagno o in corridoio",["Esci con il primo adulto che incontri.","Raggiungi la tua classe al punto di raccolta."]],["Se un compagno ha una disabilità",["L’aiuto è già previsto dal piano: segui le indicazioni dell’insegnante."]]],sostanze:[["In auto",["Chiudi i finestrini e spegni la ventilazione.","Segui le indicazioni delle autorità per allontanarti."]],["Se un’autocisterna con pannelli arancioni ha un incidente o una perdita",["Allontanati e chiama il 112. Fallo anche se vedi fumo o senti un odore insolito.","Riferisci i numeri del pannello solo se li leggi da lontano, senza avvicinarti."]],["Dopo l’allarme",["Arieggia bene la casa.","Non mangiare frutta e verdura dell’orto finché le autorità non lo permettono.","Se hai tosse o bruciore agli occhi chiama il 112."]]],animali:[["Se la casa non è agibile",["Scegli prima un parente, un amico o un luogo che possa ospitare l’animale."]],["Se l’animale è rimasto in una zona evacuata",["Non rientrare: segnala ai soccorritori che è lì."]],["Se trovi un animale ferito",["A Genzano avvisa il servizio veterinario della ASL Roma 6 o i Carabinieri forestali.","Se c’è un pericolo immediato chiama il 112."]]],"it-alert":[["Se il telefono è spento o senza rete",["Il messaggio non arriva: chiedi a chi ti sta vicino e ascolta la radio."]],["Se il telefono è silenzioso",["Il messaggio arriva, ma il suono può non partire."]],["Se non senti bene",["Tieni attivi la vibrazione e il segnale luminoso del telefono.","In base al modello, il messaggio può arrivare anche allo smartwatch collegato."]]],defibrillatore:[["Se non hai mai fatto un corso",["Fai solo le compressioni: l’operatore del 112 ti guida."]],["Se siete in due",["Uno fa il massaggio, l’altro chiama il 112 e cerca il defibrillatore."]],["Se la persona respira normalmente",["Resta con lei, chiama il 112 e controlla che continui a respirare."]]],dispersi:[["Se qualcuno non rientra",["Chiama subito il 112.","Racconta come è vestito, dove andava e se ha bisogno di medicine."]],["Prima di un’escursione",["Installa le app «112 Where Are U» e GeoResQ.","Porta acqua, torcia, fischietto e telefono carico."]],["Se arriva il buio",["Copriti, resta fermo e usa la torcia per farti vedere.","Fischia sei volte in un minuto, poi fai una pausa di un minuto e ripeti."]]],sede:[["Se vuoi diventare volontario",["Leggi i requisiti e compila la domanda sul sito."]],["Se incontri una squadra al lavoro",["Resta fuori dall’area e segui le indicazioni."]]]},rg=[["allerta","Per domani è prevista allerta arancione per temporali. Hai una gita nel bosco.","Rimandi la gita e segui gli avvisi del Comune","Vai lo stesso: è arancione, non rossa","Vai e porti l’ombrello","Con l’arancione i fenomeni possono essere diffusi e pericolosi."],["casa","Stai preparando lo zaino di emergenza. Che cosa non può mancare?","Acqua, torcia, radio a pile e medicine","Il computer e la console","Tutti i vestiti dell’armadio","Lo zaino deve contenere l’essenziale ed essere leggero da portare."],["temporale","Sei in un prato e senti un tuono lontano.","Entri subito in un edificio o in auto","Ti ripari sotto l’albero più alto","Aspetti di vedere se piove","Se senti il tuono il temporale è già vicino. Un albero isolato attira i fulmini."],["alluvione","Piove forte e l’acqua entra in garage, dove c’è la tua auto.","Sali ai piani alti e lasci l’auto dov’è","Scendi di corsa a spostarla","Scendi solo a prendere i documenti dall’auto","Garage e cantine si allagano in pochi minuti: si può restare intrappolati."],["frana","Vedi scendere terra e sassi dal pendio sopra la strada.","Ti allontani in fretta verso un punto più alto e stabile","Ti fermi a filmare","Resti vicino a un traliccio per ripararti","Pali e tralicci possono cadere e la frana può muoversi ancora."],["terremoto","Sei al terzo piano e la casa comincia a tremare.","Ti ripari sotto un tavolo resistente","Corri giù per le scale","Prendi l’ascensore, che è più veloce","Scale e ascensore sono pericolosi durante la scossa."],["incendio","Durante una passeggiata vedi del fumo nel bosco.","Chiami il 112 e spieghi dove sei","Vai a vedere che cosa brucia","Pensi che avrà già chiamato qualcun altro","Non dare per scontato che abbia già chiamato un altro. Prima arrivano i soccorsi, prima si ferma il fuoco."],["neve","Nevica forte e arriva lo spazzaneve.","Lasci libera la strada e aspetti che passi","Lo superi per arrivare prima","Butti in strada la neve del cortile, tanto la toglie lui","La neve buttata in strada intralcia i mezzi che la stanno pulendo."],["112","Hai chiamato il 112. Che cosa dici per prima cosa?","Dove ti trovi","La targa della tua auto","Il tuo codice fiscale","È la prima cosa che chiede l’operatore: senza il luogo i soccorsi non possono partire."],["attesa","La scossa è finita e sei uscito di casa. Dove vai?","Nell’area di attesa più vicina, a piedi","In auto, verso un altro paese","Di nuovo in casa a prendere una giacca","Nell’area di attesa ricevi le prime informazioni e lasci libere le strade."],["coc","In una chat leggi: «Tra un’ora un’altra scossa fortissima».","Non la inoltri e controlli i canali ufficiali","La mandi subito a tutti","Chiami il 112 per sapere se è vero","Oggi nessuno può prevedere l’ora di un terremoto."],["ricovero","Arrivi nell’area di ricovero con la tua famiglia.","Vi fate registrare e segnalate le medicine necessarie","Entrate nella prima tenda libera","Ve ne andate senza dire nulla","La registrazione fa sapere chi è al sicuro e chi ha bisogno di qualcosa."],["calore","Un anziano al parco è confuso e ha la pelle bollente.","Chiami il 112, lo porti all’ombra e lo rinfreschi","Gli fai bere una bibita e lo lasci riposare al sole","Lo accompagni a casa a piedi","Confusione e temperatura alta possono indicare un colpo di calore: è un’emergenza."],["siccita","Il Comune ha limitato l’uso dell’acqua.","Rispetti l’ordinanza e fai docce brevi","Lavi l’auto di notte, così non ti vede nessuno","Riempi la piscina prima che manchi l’acqua","L’acqua che risparmi serve a tutti, prima di tutto per bere."],["incendio-casa","Brucia una stanza e la casa si riempie di fumo.","Esci, chiudi le porte dietro di te e usi le scale","Apri tutte le porte per far uscire il fumo","Prendi l’ascensore","Le porte chiuse rallentano fuoco e fumo. Con un incendio l’ascensore non si usa mai."],["gas","Rientri a casa e senti un forte odore di gas.","Apri porte e finestre, esci e chiami da fuori","Accendi la luce per vedere meglio","Accendi un fiammifero per trovare la perdita","Basta una scintilla per causare un’esplosione."],["blackout","Manca la corrente in tutto il quartiere.","Usi la torcia e tieni chiuso il frigorifero","Accendi il generatore in cantina","Chiami il 112 per sapere quando torna","Un generatore al chiuso produce monossido di carbonio, che può uccidere."],["scuola","A scuola suona l’allarme mentre fai un compito in classe.","Lasci tutto e segui la fila con l’insegnante","Metti via libri e astuccio","Corri fuori per primo","Zaini e corse rallentano tutti e fanno inciampare."],["sostanze","Un’autocisterna perde una nube di fumo giallo vicino a casa tua.","Entri, chiudi porte e finestre e ascolti la radio","Scappi in auto attraverso la nube","Esci sul balcone a guardare","Entra, chiudi, ascolta: di solito al chiuso sei più protetto."],["animali","Devi lasciare casa e hai un gatto.","Lo metti nel trasportino e prendi il libretto","Lo porti in braccio, tanto è tranquillo","Lo lasci in auto sotto il sole mentre cerchi aiuto","Un animale spaventato scappa facilmente. Un’auto al sole diventa caldissima in pochi minuti."],["it-alert","Il telefono suona forte e compare un messaggio IT-alert.","Lo leggi tutto e segui le indicazioni","Lo chiudi: sarà pubblicità","Chiami il 112 per chiedere che cosa significa","Il messaggio dice che cosa succede e che cosa fare."],["defibrillatore","Una persona cade, non risponde e non respira normalmente.","Chiami il 112 e cominci il massaggio cardiaco","La metti seduta e le dai da bere","Aspetti l’ambulanza senza toccarla","I primi minuti sono decisivi: l’operatore del 112 ti guida al telefono."],["dispersi","Ti sei perso nel bosco e il telefono prende.","Ti fermi e chiami il 112","Cammini più in fretta per uscirne","Spegni il telefono per risparmiare la batteria","Chi resta fermo si trova prima, e il telefono aiuta a localizzarti."],["sede","C’è stata un’alluvione in un altro paese e vuoi aiutare.","Contatti un’organizzazione di volontariato e segui le indicazioni","Parti da solo con una pala","Vai a vedere e pubblichi un video","Chi arriva senza coordinamento può mettersi in pericolo e intralciare i soccorsi."]],ec=[["Natura",["allerta","temporale","alluvione","frana","terremoto","incendio","neve","calore","siccita"]],["Casa e città",["casa","incendio-casa","gas","blackout","scuola","sostanze","animali","it-alert"]],["Soccorsi",["112","defibrillatore","dispersi","attesa","coc","ricovero","sede"]]],Xs=["Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche","https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/"],ag={allerta:[["Allerte meteo: che cosa significano i colori","allerte-meteo/"],Xs],casa:[["Kit di emergenza","rischi-prevenzione/kit-emergenza/"],["Piano familiare","piano-familiare/"]],temporale:[Xs,["Temporali intensi","rischi-prevenzione/temporali-intensi/"]],alluvione:[Xs,["Rischio idrogeologico","rischi-prevenzione/rischio-idrogeologico/"]],frana:[Xs,["Frane: riconoscerle e mettersi al sicuro","comunicazioni/2026-11-12-frane-video-3d/"]],terremoto:[["Rischio sismico, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-sismico/"]],incendio:[["Rischio incendi boschivi, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-incendio/"]],neve:[Xs,["Neve e ghiaccio: come prepararsi","comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/"]],112:[["Numeri utili","numeri-utili/"],["Segnalare un’emergenza al 112","comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/"],["L’app Where Are U","comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/"]],attesa:[["Le aree di attesa di Genzano di Roma","aree-attesa/"],["Piano familiare","piano-familiare/"]],coc:[["Piano di emergenza comunale","piano-emergenza/"],["Il modello di intervento","conoscere/le-quattro-fasi/modello-di-intervento/"]],ricovero:[["Cartografia: le aree di ricovero","cartografia/"],["Piano familiare","piano-familiare/"]],calore:[["Ondate di calore, sulle indicazioni del Ministero della Salute","rischi-prevenzione/ondate-di-calore/"]],siccita:[Xs,["Siccità e crisi idrica","rischi-prevenzione/siccita/"]],"incendio-casa":[["Incendi domestici","comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/"],["Cosa fare in caso di emergenza","formazione/cosa-fare-in-caso-di/"]],gas:[["Vigili del Fuoco, «Attenti al monossido» (PDF)","https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf"],["Monossido di carbonio","comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/"],["Idee sbagliate: odore di gas","rischi-prevenzione/idee-sbagliate/"]],blackout:[["Blackout","rischi-prevenzione/blackout/"]],scuola:[["Scuole di Genzano e rischi del territorio","rischi-prevenzione/scuole-genzano-rischi-locali/"],["Kit per il docente supplente","formazione/schede-stampabili/kit-docente-supplente/"]],sostanze:[["Rischio chimico-industriale","rischi-prevenzione/rischio-industriale/"],["Io non rischio: industrie, cosa fare","https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/"],["Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)","https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf"]],animali:[["Kit calamità per gli animali","formazione/kit-calamita-animali/"],["Piano familiare","piano-familiare/"],["Dossier: gli animali nell’emergenza","dossier/animali-nell-emergenza/"]],"it-alert":[["IT-alert, domande frequenti","https://www.it-alert.gov.it/it/faq/"],["IT-alert: come funziona e come reagire","comunicazioni/2026-06-11-it-alert-come-funziona-reagire/"]],defibrillatore:[["Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)","https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf"],["Massaggio cardiaco","formazione/primo-soccorso/massaggio-cardiaco/"]],dispersi:[["Perdersi nei boschi dei Castelli Romani","comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/"],["La ricerca dei dispersi","comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/"]],sede:[["Diventa volontario","diventa-volontario/"],["Numeri utili","numeri-utili/"]]};{let Le=function(r,l){let m=3.9+E(r*.09,l*.09)*1.1+19*st(r,l,-4,-46,7.5)+10*st(r,l,-17,-43,6)+13*st(r,l,26,-37,7.5)+8*st(r,l,-38,-20,9)+3.4*st(r,l,0,-2,14);m+=E(r*.3,l*.3)*f((m-8)*.25)*1.6;for(let[N,z,F,H]of Bt){let V=c(r-N,l-z);V<H+6&&(m=p(m,F,g(H+6,H,V)))}let y=U(r,l,wt);y<6&&c(r-31,l-9)>10&&(m=o(m,3.5)),y<3.4&&(m=p(m,.5,g(3.4,1.5,y))),r>26.8&&r<31.2&&(m=p(m,1.55,g(5,2.4,s(l-9))*g(2.2,1.5,s(r-29)))),r>38&&(m=p(m,a(m,3.7),g(4.5,2.2,s(l-9))));{let N=c(r+54.5,l+8);N<5&&(m=p(m,1.85,g(4.6,1.4,N)))}let I=c((r+36)/1.15,l-10);return I<14&&(m=p(m,p(3.1,.8,g(9.5,5,I)),g(14,9.6,I))),m},Ue=function(){let r=Z?3072:4096,l=r/136,m=document.createElement("canvas");m.width=m.height=r;let y=m.getContext("2d"),I=620,N=document.createElement("canvas");N.width=N.height=I;let z=N.getContext("2d"),F=z.createImageData(I,I),H=(oe,Re,be)=>oe.map((Ie,xt)=>p(Ie,Re[xt],be));for(let oe=0;oe<I;oe++)for(let Re=0;Re<I;Re++){let be=(Re/I-.5)*136,Ie=(oe/I-.5)*136,xt=[108,140,62];if(c(be,Ie)<70){let dn=Le(be,Ie),an=c(Le(be+.5,Ie)-dn,Le(be,Ie+.5)-dn)*2,Mn=E(be*.14,Ie*.14),Gn=E(be*.6,Ie*.6);xt=H([98,132,56],[150,163,78],f(.45+Mn)),xt=H(xt,[70,104,48],g(14,6,c(be+35,Ie+16))*.7),xt=H(xt,[128,112,92],g(.9,1.5,an+Gn*.35)),xt=H(xt,[243,247,252],o(g(9.6,11,dn+Gn*1.4)*g(16,8,s(be+6)),g(9.5,7.5,c(be,Ie+27)+Gn*2)));let Vi=c((be+36)/1.15,Ie-10);xt=H(xt,[206,186,132],g(9.9,9,Vi)*g(-1,1,1));let Pc=U(be,Ie,wt);xt=H(xt,[166,150,112],g(3.3,2.4,Pc)),xt=H(xt,[132,92,58],g(5.5,3,s(be-26)+Gn*2)*g(-34,-32,Ie)*g(-20,-22,Ie)*.9)}let jt=(oe*I+Re)*4;F.data[jt]=xt[0],F.data[jt+1]=xt[1],F.data[jt+2]=xt[2],F.data[jt+3]=255}z.putImageData(F,0,0),y.drawImage(N,0,0,r,r);let V=oe=>(oe+68)*l,le=(oe,Re,be,Ie)=>{y.fillStyle=Ie,y.beginPath(),y.arc(V(oe),V(Re),be*l,0,e),y.fill()};for(let oe=0;oe<36e3;oe++){let Re=_(-65,65),be=_(-65,65);y.fillStyle=_()<.5?`rgba(30,50,10,${_(.05,.16)})`:`rgba(255,250,200,${_(.04,.14)})`;let Ie=_(.05,.22)*l;y.fillRect(V(Re),V(be),Ie,Ie)}let ye=(oe,Re,be,Ie,xt,jt,dn,an)=>{y.save(),y.translate(V(oe),V(Re)),y.rotate(xt),y.fillStyle=jt,y.fillRect(-be*l/2,-Ie*l/2,be*l,Ie*l),y.fillStyle=dn;for(let Mn=-be/2+.1;Mn<be/2-.1;Mn+=an)y.fillRect(Mn*l,-Ie*l/2,an*l*.45,Ie*l);y.restore()};ye(17,14,7,6,.3,"#a98a55","#5d7d33",.55),ye(-8,27,7,8,-.2,"#b9a45e","#d8c274",.5),ye(-3.5,11.8,4,3,.1,"#8f9d4d","#6d8a38",.4),ye(-24,-4,6,8,.4,"#b99b5c","#64863a",.55),ye(17,24,5,4,.7,"#93a951","#7b953d",.4);let qe=(oe,Re,be)=>{let Ie=(xt,jt,dn=[])=>{y.strokeStyle=xt,y.lineWidth=jt*l,y.setLineDash(dn.map(an=>an*l)),y.beginPath(),oe.forEach(([an,Mn],Gn)=>{if(!Gn)return y.moveTo(V(an),V(Mn));let Vi=oe[Gn+1];Vi?y.quadraticCurveTo(V(an),V(Mn),V((an+Vi[0])/2),V((Mn+Vi[1])/2)):y.lineTo(V(an),V(Mn))}),y.stroke()};if(y.lineCap="round",y.lineJoin="round",be===2){Ie("#b59b6c",Re+.4),Ie("#d2bd90",Re);return}Ie(be?"#cfd8e2":"#c9bfa6",Re+.55),Ie(be?"#8d959e":"#5b6067",Re),y.lineCap="butt",Ie("#f2f2ee",.09,[.7,.6])};qe([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9),qe([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2),qe([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9),qe([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[70,-18]],2),ot.forEach(oe=>qe(oe,1.1,2)),qe([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9),qe([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1),le(0,1,8.8,"#b7a88f"),y.strokeStyle="#cdbfa6",y.lineWidth=.12*l,y.setLineDash([]);for(let oe=1;oe<9;oe+=1)y.beginPath(),y.arc(V(0),V(4),oe*l,0,e),y.stroke();le(17,-5,6.4,"#aeb0ae"),y.fillStyle="#c5c6c2";for(let oe=0;oe<9;oe++)for(let Re=0;Re<9;Re++)(oe+Re)%2&&y.fillRect(V(12.5+oe),V(-9.5+Re),l,l);y.fillStyle="#6a6f76",y.fillRect(V(16),V(28.5),12*l,9*l),y.fillStyle="#f4f4f0";for(let oe=0;oe<9;oe++)y.fillRect(V(16.6+oe*1.3),V(28.7),.09*l,2.2*l);y.lineWidth=.16*l,y.strokeStyle="#3ddc6a",y.strokeRect(V(16.6),V(31.6),10.8*l,5.4*l),y.fillStyle="#3ddc6a22",y.fillRect(V(16.6),V(31.6),10.8*l,5.4*l);{le(-54.5,-8,4.5,"#b89a6a"),le(-54.5,-8,3.6,"#a98a5c"),y.strokeStyle="#6f5636",y.lineWidth=.07*l;for(let oe=0;oe<70;oe++){let Re=-54.5+_(-3.4,3.4),be=-8+_(-3.4,3.4);if(!(c(Re+54.5,be+8)>3.6)){y.beginPath(),y.moveTo(V(Re),V(be));for(let Ie=0;Ie<4;Ie++)Re+=_(-.55,.55),be+=_(-.55,.55),y.lineTo(V(Re),V(be));y.stroke()}}}y.fillStyle="#b9764a",y.fillRect(V(-7.5),V(52.6),12.5*l,5*l),y.strokeStyle="#fff",y.lineWidth=.1*l,y.strokeRect(V(-.2),V(54.3),3.2*l,2.6*l),y.fillStyle="#5f9a45",y.fillRect(V(-26),V(28),16*l,11.6*l),y.fillStyle="#6aa74e";for(let oe=0;oe<8;oe+=2)y.fillRect(V(-26+oe*2),V(28),2*l,11.6*l);y.strokeStyle="#fff",y.lineWidth=.12*l,y.strokeRect(V(-25.5),V(28.5),15*l,10.6*l),y.beginPath(),y.moveTo(V(-18),V(28.5)),y.lineTo(V(-18),V(39.1)),y.stroke(),y.beginPath(),y.arc(V(-18),V(33.8),1.7*l,0,e),y.stroke(),y.fillStyle="#fff";for(let oe=0;oe<6;oe++)y.fillRect(V(-1.2+oe*.42),V(37.4),.24*l,1.5*l);let rt=new Zi(m);return rt.colorSpace=en,rt.anisotropy=8,rt},M=function(r,l,m,y,I,N="#3f6b4f"){r.in(l,m,y,I),r.box("#f6efe2",0,-.07,0,.62,.94,.07),r.box("#2d4154",0,0,.02,.44,.78,.08),r.box("#f6efe2",0,0,.045,.05,.78,.07),r.box(N,-.4,0,.03,.26,.8,.07),r.box(N,.4,0,.03,.26,.8,.07),r.box("#d9cdb8",0,-.13,.06,.8,.08,.16),r.out()},$=function(r,l,m,y,I,N){let z=m*.32;r.a("tet",I,0,y,0,l+.5,z,m+.6),r.box("#8f5a3c",0,y-.1,0,l+.36,.12,m+.46);for(let F=-l/2;F<=l/2;F+=.42)for(let H of[1,-1])r.a("box",I,F,y+z*.5+.05,H*(m+.6)*.25,.07,.07,c(z,(m+.6)/2),H*Math.atan2(z,(m+.6)/2),0,0);r.box(I,0,y+z-.05,0,l+.5,.13,.18),N&&r.a("tet","#f7faff",0,y+.12,0,l+.55,z+.12,m+.5)},ne=function(r,l,m,y,I,N,z,F,H={}){r.in(l,m,y,I);let V=F*1.55,le=H.m||R(Lt),ye=H.p||R(["#3f6b4f","#7b4a34","#56738a"]);r.box(le,0,-1.2,0,N,V+1.2,z),r.box("#b9aa92",0,-1.2,0,N+.1,1.65,z+.1);for(let oe=1;oe<F;oe++)r.box("#f5ead6",0,oe*1.55-.04,0,N+.08,.09,z+.08);r.box("#f5ead6",0,V-.16,0,N+.18,.16,z+.18);let qe=o(1,d(N/1.45)),rt=o(1,d(z/1.5));for(let oe=0;oe<F;oe++){let Re=oe*1.55+.42;for(let be=0;be<qe;be++){let Ie=(be-(qe-1)/2)*N/qe;oe===0&&be===d(qe/2)&&!H.np||M(r,Ie,Re,z/2,0,ye),M(r,Ie,Re,-z/2,u,ye)}for(let be=0;be<rt;be++){let Ie=(be-(rt-1)/2)*z/rt;M(r,N/2,Re,Ie,u/2,ye),M(r,-N/2,Re,Ie,-u/2,ye)}}if(!H.np){let oe=(d(qe/2)-(qe-1)/2)*N/qe;r.box("#d8cbb2",oe,0,z/2,.86,1.3,.12),r.box("#5a3825",oe,0,z/2+.03,.62,1.16,.12),r.box("#cbbca2",oe,0,z/2+.2,1,.1,.4)}if(H.piatto){r.box("#cfc4b0",0,V,0,N+.2,.1,z+.2);for(let oe of[1,-1])r.box(le,0,V,oe*z/2,N+.2,.42,.14),r.box(le,oe*N/2,V,0,.14,.42,z+.2)}else $(r,N,z,V,H.t||R(Ve),H.neve),r.box("#b98d6c",N*.27,V+z*.08,-z*.18,.36,z*.3+.25,.36),r.box("#8a4b33",N*.27,V+z*.38+.2,-z*.18,.46,.1,.46);r.out()},ce=function(r,l,m,y,I=0,N={}){let z=N.s||1,F=N.pe||R(ue),H=N.c||R(et),V=N.g||R(["#34435e","#4c4a48","#6a5641","#2f4b3e"]);r.in(l,m,y,I,z,N.rx||0);let le=N.k==="giu",ye=le?.2:.44;if(le)for(let oe of[-.09,.09])r.a("cap",V,oe,.16,.12,.075,.1,.075,1.35),r.a("cap",V,oe,.13,.02,.07,.07,.07);else{let oe=N.k==="cam"?.45:0;for(let Re of[-1,1])r.a("cap",V,Re*.085,.24,Re*oe*.18,.075,.1,.075,-Re*oe),r.box("#2b2624",Re*.085,0,Re*oe*.34+.04,.12,.08,.22)}r.a("cyl",H,0,ye+.22,0,.165,.42,.115),r.a("sph",H,0,ye+.41,0,.165,.08,.115),N.v&&(r.a("cyl",N.v,0,ye+.24,0,.178,.34,.128),r.a("cyl","#f4f6f8",0,ye+.18,0,.182,.05,.132));let qe={su:[2.6,2.6],tel:[2.35,.1],cam:[.6,-.6],av:[1.25,1.25],giu:[2.7,2.7]}[N.k]||[.12,-.12],rt=ye+.38;qe.forEach((oe,Re)=>{let be=Re?1:-1;r.a("cap",H,be*.2,rt-n(oe)*.15,t(oe)*.15,.052,.085,.052,-oe,0,be*.13),r.a("sph",F,be*.23,rt-n(oe)*.33,t(oe)*.33,.055,.055,.055)}),r.a("cyl",F,0,ye+.47,0,.055,.1,.055),r.a("sph",F,0,ye+.63,.005,.135,.15,.135);for(let oe of[-.05,.05])r.a("sph","#1d1d22",oe,ye+.645,.127,.017,.02,.012);if(N.e)r.a("sph",N.e,0,ye+.69,0,.165,.12,.165),r.a("cyl",N.e,0,ye+.665,.02,.19,.025,.2);else{let oe=N.h||R(te);r.a("sph",oe,0,ye+.69,-.025,.148,.115,.145),N.lu&&r.a("sph",oe,0,ye+.58,-.08,.13,.17,.08)}N.z&&r.a("box",N.z,0,ye+.24,-.17,.24,.32,.14),r.out()},Be=function(r,l,m,y=.2){for(let I of l)for(let N of[-1,1])r.a("cyl","#1b1c1f",I,y,N*m,y,.16,y,u/2),r.a("cyl","#b9bec5",I,y,N*(m+.07),y*.5,.04,y*.5,u/2)},De=function(r,l,m,y,I,N){r.in(l,m,y,I),r.box(N,0,.16,0,1.75,.36,.84),r.box(N,-.08,.5,0,1,.32,.74),r.box("#27323f",-.08,.53,0,1.03,.25,.66),r.box("#27323f",-.08,.53,0,.84,.25,.76),r.box(N,-.08,.77,0,.94,.05,.72),r.box("#fff6cf",.86,.3,.27,.05,.12,.18),r.box("#fff6cf",.86,.3,-.27,.05,.12,.18),r.box("#c22",-.86,.3,.27,.05,.12,.18),r.box("#c22",-.86,.3,-.27,.05,.12,.18),Be(r,[-.53,.55],.38),r.out()},he=function(r,l,m,y){r.box(l,-.2,.22,0,2.1,1.12,1),r.box(l,1.02,.22,0,.5,.58,.98),r.a("box",l,.92,.98,0,.44,.62,.94,0,0,-.5),r.a("box","#26313e",1.02,.99,0,.36,.44,.84,0,0,-.5),r.box("#26313e",.62,.8,0,.42,.36,1.02),r.box(m,-.2,.52,0,2.12,.2,1.02),y&&(r.box(y,-.5,.82,.51,.36,.12,.03),r.box(y,-.5,.7,.51,.12,.36,.03),r.box(y,-.5,.82,-.51,.36,.12,.03),r.box(y,-.5,.7,-.51,.12,.36,.03)),r.box("#2a6bff",.45,1.34,.24,.2,.13,.3),r.box("#2a6bff",.45,1.34,-.24,.2,.13,.3),r.box("#fff6cf",1.27,.45,.3,.04,.14,.2),r.box("#fff6cf",1.27,.45,-.3,.04,.14,.2),Be(r,[-.75,.85],.46,.24)},me=function(r,l){r.box("#24272c",0,.3,0,3.3,.16,.9),r.box(l,1.25,.36,0,.9,1.1,1.08),r.box("#26313e",1.55,.88,0,.34,.42,.98),r.box("#26313e",1.3,.88,0,.5,.4,1.1),r.box("#fff6cf",1.71,.5,.34,.04,.14,.2),r.box("#fff6cf",1.71,.5,-.34,.04,.14,.2),r.box("#2a6bff",1.2,1.46,0,.22,.13,.8),Be(r,[-1.05,-.55,1.15],.48,.27)},Te=function(r){let l=new Fe;return r(l),{g:l.geo(),l:[]}},tc=function(r,l,m,y=0,I=0){let N=new pt(r,l);return N.rotation.x=-u/2,N.position.set(y,m,I),N.receiveShadow=!0,j.add(N),N},Ed=function(r,l,m,y){let I=z=>gt===dt[z],N=(z,F)=>{z.visible=F};{let z=m(12);Sd.parent.scale.y=.45+.55*z;let F=2.2+z*1.1+t(l*1.5)*.06;qr.scale.setScalar(F),qr.visible=!gt||I(12);let H=y(f(z*1.2));ic.position.set(p(-43.6,-47.6,H),3.74,p(28.6,26.6,H)),ic.rotation.y=-2}{let z=y(m(13));ds.position.y=p(3.35,2.02,z),ds.scale.setScalar(p(4.05,1.5,z))}{let z=y(m(14));Ql.rotation.y=p(1.45,0,z);let F=!gt||I(14);N(ou.o,F),N(cu.o,F),F&&(ou.step(r,1),cu.step(r,1))}{let z=y(m(15));Xr[0].rotation.y=-z*1.7,Xr[1].rotation.y=z*1.7,Xr[0].position.x=49.6-.5,Xr[1].position.x=49.6+.5,N(jl.o,I(15)),I(15)&&jl.step(r,z>.98?.25:1)}{let z=I(16)?m(16):0,F=I(16);eu.forEach((H,V)=>{H.material.color.setScalar(F?z>.25+V*.2?.06:1:.32)}),Td.forEach((H,V)=>H.material.color.set(F&&z<.3+V*.3?"#ffe9a8":"#6f6a58")),Yr.material.opacity=F?.5*f(z*2-1):0}{let z=m(17);for(let F of tu){let H=f((z-F.k)/.36),V=f(H/.3),le=f((H-.3)/.7);F.g.visible=H>0,F.g.position.set(p(-2,F.f[0],le),3.74+(H>0&&H<1?s(t(l*8+F.k*50))*.06:0),p(p(52,53.6,V),F.f[1],le)),F.g.rotation.y=le>0?le<1?1.2:u*.9:0}}N(sc.o,I(18)||!gt),sc.o.visible&&sc.step(r,I(18)?m(18)>.3?1:.05:.35);{let z=y(m(19)),F=y(f(m(19)*1.4-.4));rc.position.set(p(-39.2,-36.4,z),3.74+(z>0&&z<1?s(t(l*6))*.05:0),p(41.6,40.5,z)),rc.rotation.y=u/2+.15,ac.position.set(p(-38.4,-36.2,F),3.74,p(43.6,42.2,F)),ac.rotation.y=u/2+.5*0}{let z=m(20),F=I(20),H=F?z:0;nu.scale.setScalar(o(.001,y(f(H*2)))),nu.visible=H>.01,$r.rotation.z=w?0:H>.02&&H<.95?t(l*46)*.012:0,Ad.forEach((V,le)=>{let ye=(l*.45+le/3)%1;V.visible=H>.3,V.scale.setScalar(2+ye*4),V.material.opacity=(1-ye)*.55})}{let z=m(21);su.rotation.x=.12+.12*t(l*e*1.83);let F=y(f(z));oc.position.set(p(-17.3,-19.1,F),3.74,p(51.1,52.9,F)),oc.rotation.y=F<1?-.75:-1.6}{let z=I(22)?y(m(22)):0;ru.forEach((F,H)=>{let V=-44.4+H*.55,le=-20.8-H*1.05+1.2,ye=-48.9+(H-2)*.35,qe=-26.9+s(H-2)*-.5+(H-2)*-.75;F.position.set(p(V,ye,z),8.04+(z>0&&z<1?s(t(l*7+H))*.05:0),p(le,qe,z)),F.rotation.y=-2.5+(1-z)*t(l*.8+H)*.35}),cc.position.set(p(-46,-50,z),8.04,p(-22.4,-27.8,z)),cc.rotation.y=-2.4,lc.position.set(p(-45,-50,z)+n(l*.5)*(1-z)*2.4,12.4+t(l*1.3)*.15,p(-24,-28.2,z)+t(l*.5)*(1-z)*2)}{let z=y(m(23));uc.position.set(p(-24.6,-22.9,z),7.06,p(-40,-34.2,z)),uc.rotation.y=z*.25,wd.forEach((F,H)=>{let V=(l*.4+H/3)%1;F.visible=I(23)||!gt,F.scale.setScalar(.3+V*2.4),F.material.opacity=(1-V)*.8,F.quaternion.copy(Q.quaternion)})}I(14)?(un.position.set(15.2,6.6,50),un.color.set("#ff8a33"),un.intensity=26+8*t(l*11)+5*t(l*17)):I(16)?(un.position.set(41,4.9,42.6),un.color.set("#ffe2a0"),un.intensity=p(26,9,f(m(16)))):I(22)?(un.position.set(-49,13,-26),un.color.set("#dfeaff"),un.intensity=30):un.intensity=0},hu=function(){let r=rn/Qt;return r<.8?a(350,74/Math.tan(.279)/r*.92):a(250,o(178,178*(1.4/r)))},Rd=function(){document.body.classList.toggle("lim",!!Fi&&innerWidth>1e3),i("bLim").setAttribute("aria-pressed",!!Fi)},Jr=function(){rn=innerWidth,Qt=innerHeight,dc=rn<=1e3||Qt<=520?1:f(a(rn/1440,Qt/800),1,3)*(Fi?1.16:1),document.documentElement.style.setProperty("--z",dc.toFixed(3)),Rd(),ie=re(),q.setPixelRatio(ie),q.setSize(rn,Qt,!1),Q.aspect=rn/Qt,Q.updateProjectionMatrix(),ls.value=Qt*ie/(2*Math.tan(Q.fov*u/360)),gt||(Je.r=hu()*(Gt&&!fc()?1.28:1))},hn=function(r,l=1){if(mc(),gt=r,document.body.classList.toggle("aperta",!!r),i("scheda").hidden=!r||!!Gt,i("spilli").hidden=!!r,K.forEach(H=>H.e.hidden=!0),!r){Object.assign(Je,{x:0,y:1,z:0,r:hu()*(Gt&&!fc()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,"",location.pathname+location.search)}catch(H){}l&&i("scena").focus({preventScroll:!0});return}let[m,y]=r.p,[I,N,z]=r.cam,F=rn/Qt<.8?r.id==="casa"?1.72:1.48:rn/Qt<1.2?1.3:rn/Qt<1.45?1.16:1;for(Je.x=m,Je.z=y,Je.y=Le(m,y)+1.7,r.tg&&([Je.x,Je.y,Je.z]=r.tg),r.id==="coc"&&(Je.y=8.2,Je.z=-2.4),r.id==="allerta"&&(Je.y=8),r.id==="terremoto"&&(Je.y=7.8,Je.z=-9),r.id==="temporale"&&(Je.y=7.6),r.id==="incendio"&&(Je.y=10),r.id==="frana"&&(Je.y=7.5),r.id==="casa"&&(Je.x=9.4,Je.z=22,Je.y=6.3),r.id==="alluvione"&&(Je.x=29.5,Je.z=10,Je.y=3.4),Je.r=I*F,Je.t=N,Je.p=z;yt.t-Je.t>u;)yt.t-=e;for(;Je.t-yt.t>u;)yt.t+=e;i("tit").textContent=r.t,i("intro").textContent=r.i,i("si").innerHTML=B(r.si),i("no").innerHTML=B(r.no),i("casi").innerHTML=r.c.map(H=>`<details><summary>${H[0]}</summary><ul>${B(H[1])}</ul></details>`).join(""),i("link").innerHTML=`<a href="${Id(r.l[0])}">${r.l[1]}</a>`,i("fonti").innerHTML=(ag[r.id]||[]).map(H=>`<li><a href="${/^https/.test(H[1])?H[1]:Md+H[1]}">${H[0]}</a></li>`).join(""),i("conta").textContent=`${r.k} di ${dt.length}`,i("corpo").scrollTop=0,Dd(r),r.q=0,r.go=0,r.range?(r.go=.75,i("acqua").value=75):r.on&&r.id!=="incendio"&&setTimeout(()=>{gt===r&&!r.toc&&pc(r,1)},w?0:1500),r.toc=0;try{history.replaceState(0,"","#"+r.h)}catch(H){}l&&i("tit").focus({preventScroll:!0})},Dd=function(r){let l=i("azione");if(r.id==="allerta"){l.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${Pd.map((y,I)=>`<button type="button" data-l="${I}" style="background:${["#1fa34a","#ffd21f","#ff9c2b","#c8161f"][I]};color:${I===3?"#fff":"#111"}">${y}</button>`).join("")}</div><p id="esito" role="status"></p>`;let m=y=>{Ui=y,i("esito").textContent=Ld[y],l.querySelectorAll("button").forEach((I,N)=>I.setAttribute("aria-pressed",N===y))};l.onclick=y=>{let I=y.target.closest("button");I&&m(+I.dataset.l)},m(Ui)}else r.range?(l.onclick=null,l.innerHTML=`<label for="acqua">${r.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`,i("acqua").oninput=m=>{r.go=m.target.value/100,w&&(r.q=r.go)}):(l.innerHTML=`<button type="button">${r.on}</button>`,l.onclick=m=>{m.target.closest("button")&&(r.toc=1,pc(r,r.go?0:1))})},pc=function(r,l){r.go=l;let m=i("azione").querySelector("button");m&&(m.textContent=l?r.off:r.on),r.id==="incendio"&&(us=l?-1:1),(w||pi)&&(r.q=l)},mc=function(){Oi.pause(),clearTimeout(Zs),i("ascolta").textContent="Ascolta"},fu=function(){let r=gt;if(!r)return;let l="voci/"+r.h+".mp3";Oi.src.endsWith(l)||(Oi.src=l),Oi.currentTime=0,i("ascolta").textContent="Ferma",Oi.play().catch(()=>{i("ascolta").textContent="Ascolta",Bi&&(Zs=setTimeout(xc,11e3))})},xc=function(){if(!Bi)return;let r=X(),l=r.indexOf(gt);if(l===r.length-1){Pn(),hn(null);return}hn(r[l+1]),Zs=setTimeout(fu,1300)},Pn=function(){Bi=0,clearTimeout(Zs),i("bTour").setAttribute("aria-pressed",!1),i("bTour").textContent=du},vc=function(r,l){i("gTit").textContent=r,i("gPunti").textContent=l||"",i("gCorpo").scrollTop=0,i("gTit").focus({preventScroll:!0})},Fd=function(){ps(),Pn(),Gt={menu:1},hn(null,0),document.body.classList.add("gioca"),i("gioco").hidden=!1,Od(),vc("Come vuoi giocare?")},Od=function(){let r=(l,m,y)=>`<div class="scelta" role="group" aria-label="${l}"><b>${l}</b><div>${y.map(([I,N])=>`<button type="button" data-c="${m}" data-v="${I}" aria-pressed="${fs[m]===I}">${N}</button>`).join("")}</div></div>`;i("gCorpo").innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><h3 class="tsq">Sfida a squadre</h3>${r("Squadre","s",[[2,"2"],[3,"3"],[4,"4"]])}${r("Domande per squadra","d",[[3,"3"],[4,"4"],[6,"6"]])}${r("Tempo per rispondere","t",[[0,"Libero"],[30,"30 s"],[60,"60 s"]])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p>`,i("gPiede").innerHTML='<button type="button" class="via" id="gSquadre">Inizia la sfida</button>'},bc=function(){ps(),Gt=null,document.body.classList.remove("gioca"),i("gioco").hidden=!0,hn(null)},xu=function(){let r=Gt;if(!r||!r.sq||r.finita)return bc();r.chiede||(r.chiede=[...i("gPiede").childNodes],r.sosp=1,i("gPiede").innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>',i("gResta").focus({preventScroll:!0}))},Bd=function(){let r=Gt,l=i("gPiede");l.textContent="",r.chiede.forEach(m=>l.appendChild(m)),r.chiede=null,r.sosp=0},gu=function(){let r=Gt,l=r.l[r.i];r.ruba=0,r.fatta=0,r.no=0,r.chi=r.sq?r.i%r.sq.length:0,hn(null,0),i("gCorpo").innerHTML=`${r.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${zi(r.chi)}</p>`:""}<p class="sit">${l[1]}</p><div class="risp">${mu([2,3,4]).map(m=>`<button type="button" data-k="${m}">${l[m]}</button>`).join("")}</div><div id="gEsito" role="status"></div>`,i("gPiede").innerHTML="",r.sq&&Mc(),vc(`Missione ${r.i+1} di ${r.l.length}`,r.sq?"":`Punti: ${r.p}`),r.t&&_u()},_u=function(){let r=Gt;ps();let l=r.ruba?Math.ceil(r.t/2):r.t;i("gPunti").textContent=l+" s",i("gPiede").innerHTML='<button type="button" id="gStop">Ferma il tempo</button>',_c=setInterval(()=>{Gt!==r||r.sosp||document.hidden||(l--,i("gPunti").textContent=l+" s",l<=0&&(ps(),vu(0)))},1e3)},vu=function(r){let l=Gt,m=l.l[l.i],y=r===2,I=dt.find(H=>H.id===m[0]);if(l.fatta||l.sosp)return;ps(),l.sq&&(i("gPunti").textContent="");let N=[...i("gCorpo").querySelectorAll(".risp button")],z=(H,V,le)=>{H.disabled=!0,H.className=V,H.append(le)};if(l.sq&&!y&&!l.ruba){l.ruba=1,l.no=r;let H=N.find(le=>+le.dataset.k===r);H&&z(H,"ko"," ✗");let V=l.chi;l.chi=(l.chi+1)%l.sq.length,Mc(),i("gTurno").innerHTML=`${r?"Risposta sbagliata":"Tempo scaduto"} per la squadra ${zi(V)}. La squadra ${zi(l.chi)} può rubare 1 punto.`,i("gPiede").innerHTML="",l.t&&_u(),i("gCorpo").scrollTop=0,i("gTit").focus({preventScroll:!0});return}l.fatta=1;let F=0;y?l.sq?(F=l.ruba?1:2,l.sq[l.chi]+=F):l.p++:l.e.push(I);for(let H of N){let V=+H.dataset.k;V===2?z(H,"ok"," ✓"):V===r?z(H,"ko"," ✗"):H.disabled=!0}i("gEsito").innerHTML=`<p><b>${y?"Risposta giusta.":r?"Risposta sbagliata.":"Tempo scaduto."}</b> ${m[5]}</p>`,l.sq?(i("gTurno").innerHTML=y?`${F===1?"1 punto rubato dalla":"2 punti alla"} squadra ${zi(l.chi)}`:"Nessun punto per questa missione",Mc()):i("gPunti").textContent=`Punti: ${l.p}`,i("gPiede").innerHTML=`<button type="button" class="via" id="gAvanti">${l.i<l.l.length-1?l.sq?`Avanti: squadra ${mi[(l.i+1)%l.sq.length][0]}`:"Prossima missione":"Guarda il risultato"}</button>`,hn(I,0),i("gAvanti").focus({preventScroll:!0}),i("gEsito").scrollIntoView({block:"nearest"})},kd=function(){let r=Gt,l=r.l.length;r.finita=1,hn(null,0);let m;if(r.sq){let y=o(...r.sq),I=r.sq.map((z,F)=>[z,F]).sort((z,F)=>F[0]-z[0]),N=I.filter(z=>z[0]===y);m=`<p class="vince">${y===0?"Nessun punto: ripassate e riprovate":N.length>1?`Parità fra ${N.map(z=>zi(z[1])).join(" ")}`:`Vince la squadra ${zi(N[0][1])}`}</p><ol class="clas">${I.map(([z,F])=>`<li>${zi(F)}<i><u style="width:${y?z/y*100:0}%;background:${mi[F][1]}"></u></i><b>${Ud(z)}</b></li>`).join("")}</ol>`}else m=`<p class="tot"><b>${r.p}</b> su ${l}</p><p>${r.p===l?"Tutte giuste. Ora spiega queste regole a chi vive con te.":r.p>=7?"Bene: conosci già molte regole importanti.":"Riguarda le schede e riprova: serve a essere pronti davvero."}</p>`;i("gCorpo").innerHTML=m+zd(r.e),i("gPiede").innerHTML=`<button type="button" class="via" id="gAncora">${r.sq?"Rivincita":"Gioca ancora"}</button><button type="button" id="gFine">Torna alla città</button>`,vc(r.sq?"Sfida finita":"Partita finita")},bu=function(r,l){let m=yt.r*.0011;Je.x=f(Je.x-(n(yt.t)*r+t(yt.t)*l)*m,-60,60),Je.z=f(Je.z-(-t(yt.t)*r+n(yt.t)*l)*m,-60,60)},Vd=function(r){if(Gt)return;let l=130,m=null;for(let y of X()){$e.set(y.p[0],Le(...y.p)+1.5,y.p[1]).project(Q);let I=c(($e.x+1)*rn/2-r.clientX,(1-$e.y)*Qt/2-r.clientY);I<l&&(l=I,m=y)}m&&(Pn(),hn(m,0))},Qr=function(r){Zr+=r;let l=Zr;Ge.t.value=l;for(let F of dt){let H=F===gt?1:0;F.a=p(F.a,H,1-h(-r*2.2)),w&&(F.a=H);let V={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.17,112:.3,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,"incendio-casa":.8,gas:.6,blackout:.5,scuola:.13,sostanze:.5,animali:.25,"it-alert":.5,defibrillatore:.3,dispersi:.2,sede:.3}[F.id]||1;F.q+=f(F.go-F.q,-r*V*(F.go<F.q?2:1),r*V)}let m=F=>dt[F].q,y=F=>dt[F].a,I=F=>F*F*F*(F*(6*F-15)+10);T.forEach((F,H)=>F.material.emissiveIntensity=p(F.material.emissiveIntensity,H===Ui?1.5+.25*t(l*3):.02,.2)),T.forEach((F,H)=>F.material.color.set(Wr[H]).multiplyScalar(H===Ui?1:.28));{let F=I(m(1));K.forEach(({g:H,i:V})=>{let le=p(-1.45,1.45,V/6),ye=F*1.5;H.position.set(t(le)*ye,.5+F*(.35+n(le)*1.45)+t(l*1.4+V)*.04*F,.12*F),H.scale.setScalar(.2+F*.8),H.rotation.y=l*.4*F*0+.15*t(l*.8+V),H.visible=F>.01})}{let F=o(m(2),0),H=.3+.7*F;if(Ge.tp.value=gt===dt[2]?F:.25,xe.opacity=f(F*1.2)*.94,Y.visible=F>.01,kn.material.opacity=F*.55,kn.visible=F>.01,Y.position.x=-34+(1-F)*-10+t(l*.2),kn.visible&&r){let ye=kn.geometry.attributes.position.array;for(let qe=0;qe<Ys;qe++){let rt=qe*6,oe=ye[rt+1]-r*15,Re=ye[rt]+r*4;oe<2.4&&(oe=14,Re=-47+(Re+47+13*v(qe,3))%26),ye[rt]=Re,ye[rt+1]=oe,ye[rt+3]=Re-.26,ye[rt+4]=oe+.95}kn.geometry.attributes.position.needsUpdate=!0}let V=l%5.2,le=!w&&!pi&&F>.7&&V<.5?g(.5,.05,V):0;we.visible=le>.12||w&&F>.7,ge.intensity=le*420,Ne.rotation.z=t(l*(1+F))*(.03+.12*F),Ne.rotation.x=t(l*.9)*(.02+.08*F)}{let F=m(3),H=1.35+F*2.05;zn.position.y=H+t(l*1.7)*.02,zn.material.color.set("#3d86a3").lerp(wc.set("#a98a5c"),f(F*1.6)),zn.material.opacity=.86+.1*F,Ce.position.y=o(1.62,H-.28+t(l*1.5)*.04);let V=f((H-1.9)*1.5);Ce.rotation.set(t(l*1.1)*.05*V,V*.5,t(l*1.3)*.07*V),Ce.position.z=9.6+V*2.2,Ye.position.x=gt===dt[3]?44:p(22,54,.5+.5*t(l*.12))}{let F=m(4);for(let H of Ze){let V=I(f((F-H.k*.6)/(1-H.k*.6))),le=p(H.z0,H.z1,V);H.m.position.set(H.x+(H.x-26)*.35*V,Le(H.x+(H.x-26)*.35*V,le)+.15+s(t(V*u*4+H.r))*.5*t(V*u),le),H.m.rotation.x=V*H.r}Oe.rotation.x=I(f(F*2-.9))*1.15,Oe.rotation.z=I(f(F*2-.9))*.4}{let F=w?0:m(5)*(gt===dt[5]?1:0),H=F*(.6+.4*t(l*.9));ct.forEach((V,le)=>{V.rotation.z=t(l*13+le*1.7)*.016*H,V.rotation.x=t(l*11+le)*.009*H,V.position.x+=[11.6,22.4,23.4,17][le]+t(l*17+le)*.07*H-V.position.x}),Tt.visible=m(5)>.5,Ec=F*.05;for(let V of Dt)if(F>.5){V.k+=r*.8;let le=o(0,V.k-V.d),ye=o(5.68,V.y-9*le*le);V.m.visible=le>0,V.m.position.set(V.x,ye,V.z+a(le,.65)*1.8),V.m.rotation.set(a(le,.65)*7,V.x,0),le>4&&(V.k=0)}else V.k=0,V.m.visible=!1}{let F=l*.42;vt.position.set(-34+n(F)*8,17.5+t(F*2)*.5,-14.5+t(F)*5),vt.rotation.y=-F-u/2,vt.rotation.x=0,At.rotation.y=l*24,He.rotation.z=t(l*2)*.1;let H=t(F)>.1&&n(F)>-.7;ke.intensity=60+18*t(l*9)+12*t(l*14),Vr.step(r,1),hs.step(r,1),Nt.step(r,H?1:0)}{let F=m(7);mt.position.x=p(-11.5,11.5,F),mt.visible=F>.001&&F<.999;let H=18*(1-F);zt.scale.x=o(.001,1-F),zt.position.x=9-H/2,Gr.step(r,F>.9&&gt===dt[7]?.12:1)}{let F=m(8),H=V=>1-(1-f(V))**3;Vn.position.set(p(-30,.1,H(F*1.25)),p(3.75,3.75,F),42.1),Jt.position.set(p(-42,-4.6,H(F)),3.75,43),Vn.visible=F>.02,Jt.visible=F>.05,fi.visible=F>.9,Ut.forEach((V,le)=>{let ye=(l*.55+le/3)%1;V.scale.setScalar(.35+ye*2.1),V.material.opacity=(1-ye)*.9*(1-f(F*2)),V.quaternion.copy(Q.quaternion)}),nc.step(r,1)}{let F=m(9);for(let H of Kt){let V=I(f((F-H.k)/.65)),le=f((F-H.k)/.65),ye=p(11.5,H.f[0],le),qe=p(36.5-H.k*8,H.f[1],le);H.g.position.set(ye,p(Le(ye,qe),3.72,g(14,16,ye))+(le>0&&le<1?s(t(l*7+H.k*40))*.07:0),qe),H.g.rotation.y=le<1?u/2+.3:H.k*9-1}}{let F=I(m(10));sn.position.y=10.35+F*5.2,sn.rotation.y=F*.22}$t.forEach((F,H)=>{let V=gt===dt[11]?I(f(m(11)*2-H*.13)):1;F.scale.set(p(.9,1,V),o(.04,V),p(.9,1,V))}),Ed(r,l,m,I),Hr.step(r,gt===dt[4]||gt===dt[5]?1:0),lu.forEach((F,H)=>{let[V,le]=F.userData,ye=V+l*.012;F.position.x=n(ye)*le,F.position.z=t(ye)*le});let N=hc[gt?gt.id:"x"]||hc.x;gt===dt[0]&&(N=[...Cd[Ui],"#fff0d6",.5]),gt===dt[2]&&m(2)<.3&&(N=hc.x);let z=w?1:1-h(-o(r,.016)*2);Ac.copy(j.background).lerp(wc.set(N[0]),z),j.background.copy(Ac),j.fog.color.copy(Ac),fe.intensity=p(fe.intensity,N[1],z),fe.color.lerp(wc.set(N[2]),z),j.environmentIntensity=p(j.environmentIntensity,N[3],z)},Tu=function(r){let l=w?1:1-h(-r*(gt?2.6:3));for(let le in yt)yt[le]=p(yt[le],Je[le],le==="t"||le==="p"?a(1,l*2):l);!gt&&!pi&&!ki.size&&!Bi&&performance.now()-wu>4e3&&(Je.t+=r*.035);let m=t(yt.p),y=Ec*t(Zr*31),I=Ec*t(Zr*27);Q.position.set(yt.x+yt.r*m*t(yt.t)+y,yt.y+yt.r*n(yt.p)+I,yt.z+yt.r*m*n(yt.t)),Q.lookAt(yt.x+y,yt.y+I,yt.z);let N=fc(),z=Gt?i("gioco"):gt?i("scheda"):0,F=z&&N?z.offsetHeight/2:0,H=z&&!N?Qt<=520?190:(Gt?213:203)*dc:0;uu=p(uu,1,l),Cc=p(Cc,H,l),Rc=p(Rc,F,l),Q.setViewOffset(rn,Qt,Cc,Rc,rn,Qt);let V=f(yt.r*.62,17,72);if(fe.target.position.set(yt.x,3,yt.z),fe.position.set(yt.x-46,62,yt.z+44),s(V-Au)>.6){Au=V;let le=fe.shadow.camera;le.left=le.bottom=-V,le.right=le.top=V,le.near=5,le.far=230,le.updateProjectionMatrix()}Q.updateMatrixWorld()},Eu=function(){gt?gt===dt[1]&&K.forEach(({g:r,e:l,i:m})=>{let y=dt[1].q>.8;l.hidden=!y,y&&(r.getWorldPosition($e),$e.y+=m===3?1.15:-.22,$e.project(Q),l.style.transform=`translate(-50%,0) translate(${($e.x+1)*rn/2}px,${(1-$e.y)*Qt/2}px)`)}):D.forEach((r,l)=>{$e.set(r.p[0],r.y,r.p[1]).project(Q),Gd[l].style.transform=`translate(${($e.x+1)*rn/2}px,${(1-$e.y)*Qt/2}px)`})},Cu=function(){q.render(j,Q)},Iu=function(r){requestAnimationFrame(Iu);let l=a(.05,(r-Ic)/1e3||.016),m=r-Ic;Ic=r,Qr(pi?0:l),Tu(l),Su++%(P?3:2)===0&&(q.shadowMap.needsUpdate=!0),Cu(),Eu(),Su>8&&m<8e3&&!document.hidden&&(Kr=p(Kr,m>40?1:0,1-h(-a(m,900)/2200)),Kr>.7&&(Kr=0,ee>.45?(ee*=.78,Jr()):Ru&&(Ru=0,fe.castShadow=!1)))},i=r=>document.getElementById(r),e=Math.PI*2,{sin:t,cos:n,abs:s,min:a,max:o,hypot:c,PI:u,exp:h,floor:d}=Math,f=(r,l=0,m=1)=>a(m,o(l,r)),p=(r,l,m)=>r+(l-r)*m,g=(r,l,m)=>(m=f((m-r)/(l-r)),m*m*(3-2*m)),b=7,_=(r=1,l)=>{b=b*16807%2147483647;let m=b/2147483647;return l===void 0?m*r:r+m*(l-r)},v=(r,l)=>{let m=r*374761393+l*668265263|0;return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},x=(r,l)=>{let m=d(r),y=d(l),I=g(0,1,r-m),N=g(0,1,l-y);return p(p(v(m,y),v(m+1,y),I),p(v(m,y+1),v(m+1,y+1),I),N)*2-1},E=(r,l)=>x(r,l)*.55+x(r*2.1,l*2.1)*.3+x(r*4.3,l*4.3)*.15,w=matchMedia("(prefers-reduced-motion:reduce)").matches,P=a(innerWidth,innerHeight)<600,D=[].concat(...ec.map(r=>r[1])).map(r=>dt.find(l=>l.id===r));ec.forEach((r,l)=>r[1].forEach(m=>dt.find(y=>y.id===m).g=l)),D.forEach((r,l)=>r.k=l+1);let C=a(innerWidth,innerHeight)<600?0:-1;dt.forEach((r,l)=>{r.n=l,r.c=sg[r.id]||[],r.h=r.h||r.id,r.q=0,r.go=0,r.a=0});let B=r=>r.map(l=>`<li>${l}</li>`).join("");i("gruppi").innerHTML=ec.map((r,l)=>`<h3>${r[0]}</h3><ol class="lista">${D.filter(m=>m.g===l).map(m=>`<li><button type="button" data-n="${m.n}">${m.k}. ${m.t}</button></li>`).join("")}</ol>`).join(""),i("spilli").innerHTML=D.map(r=>`<button type="button" data-n="${r.n}" aria-label="${r.k}. ${r.t}"><i class="g${r.g}">${r.k}</i><span>${r.t}</span></button>`).join(""),i("filtri").innerHTML=[["Tutti",0],...ec].map((r,l)=>`<button type="button" data-f="${l-1}">${r[0]}</button>`).join("");let X=()=>C<0?D:D.filter(r=>r.g===C),A=()=>{document.body.classList.toggle("tutti",C<0);for(let r of i("filtri").children)r.setAttribute("aria-pressed",+r.dataset.f===C);for(let r of i("spilli").children)r.hidden=C>=0&&dt[r.dataset.n].g!==C};i("filtri").onclick=r=>{let l=r.target.closest("button");l&&(C=+l.dataset.f,A())},A();let S=i("elenco"),k=()=>S.showModal?S.showModal():S.setAttribute("open","");i("bElenco").onclick=k,i("eChiudi").onclick=()=>S.close?S.close():S.removeAttribute("open");let q;q=new Ko({canvas:i("scena"),antialias:!0,powerPreference:"high-performance"});let Z=P||(navigator.deviceMemory||8)<=4,ee=1,re=()=>ee*a(devicePixelRatio||1,P?1.75:2,Math.sqrt((Z?19e5:37e5)/(innerWidth*innerHeight))),ie=re();q.setPixelRatio(ie),q.shadowMap.enabled=!0,q.shadowMap.type=eo,q.shadowMap.autoUpdate=!1,q.toneMapping=co,q.toneMappingExposure=1.08;let j=new Fs,Q=new tn(32,1,1,600);j.background=new Ke("#8fc4e6"),j.fog=new xr("#8fc4e6",320,760);{let r=new Fs,l=new Ki(10,24,12),m=[],y=l.attributes.position,I=new Ke("#3f86c4"),N=new Ke("#fff3dc"),z=new Ke("#6f7a58");for(let H=0;H<y.count;H++){let V=y.getY(H)/10,le=V>0?N.clone().lerp(I,Math.pow(V,.6)):N.clone().lerp(z,f(-V*3));m.push(le.r,le.g,le.b)}l.setAttribute("color",new at(m,3)),r.add(new pt(l,new qt({vertexColors:!0,side:nn})));let F=new Ws(q);j.environment=F.fromScene(r,.03).texture,j.environmentIntensity=.55}let fe=new Pr("#fff0d6",3.1);fe.castShadow=!0,fe.shadow.mapSize.setScalar(Z?2048:4096),fe.shadow.bias=-4e-4,fe.shadow.normalBias=.04,j.add(fe,fe.target);let ge=new ts("#dfe9ff",0,70,1.2);ge.position.set(-33,18,10),j.add(ge);let ke=new ts("#ff7a22",0,19,1.4);ke.position.set(-33,12,-14),j.add(ke);let tt={box:new Ai(1,1,1),cyl:new Ji(1,1,1,12),con:new wi(1,1,10),sph:new Ki(1,12,9),ico:new Er(1,1),cap:new Tr(1,2,3,8)};tt.tet=(()=>{let r=new Ot,l=[-.5,0,.5],m=[.5,0,.5],y=[.5,0,-.5],I=[-.5,0,-.5],N=[-.5,1,0],z=[.5,1,0];return r.setAttribute("position",new at([l,m,z,l,z,N,y,I,N,y,N,z,I,l,N,m,y,z,l,I,y,l,y,m].flat(),3)),r.computeVertexNormals(),r})();for(let r in tt)tt[r].index&&(tt[r]=tt[r].toNonIndexed());let bt=new _n({vertexColors:!0,roughness:.78,metalness:0}),It=new _n({vertexColors:!0,roughness:.35,metalness:.1}),$e=new G,ae=new it,se=new Wt,Pe={},nt=r=>Pe[r]||(Pe[r]=new Ke(r));class Fe{constructor(){this.p=[],this.n=[],this.c=[],this.st=[new Mt]}in(l=0,m=0,y=0,I=0,N=1,z=0,F=0){return se.position.set(l,m,y),se.rotation.set(z,I,F),se.scale.setScalar(N),se.updateMatrix(),this.st.push(this.st.at(-1).clone().multiply(se.matrix)),this}out(){return this.st.pop(),this}a(l,m,y,I,N,z,F,H,V=0,le=0,ye=0,qe=0){l=tt[l]||l,se.position.set(y,I,N),se.rotation.set(V,le,ye),se.scale.set(z,F,H),se.updateMatrix();let rt=this.st.at(-1).clone().multiply(se.matrix);ae.getNormalMatrix(rt);let oe=l.attributes.position,Re=l.attributes.normal,be=nt(m);for(let Ie=0;Ie<oe.count;Ie++){if($e.fromBufferAttribute(oe,Ie),qe){let xt=1+qe*(v(d($e.x*9+y*31),d($e.y*9+$e.z*17+N*13))-.5);$e.multiplyScalar(xt)}$e.applyMatrix4(rt),this.p.push($e.x,$e.y,$e.z),$e.fromBufferAttribute(Re,Ie).applyMatrix3(ae).normalize(),this.n.push($e.x,$e.y,$e.z),this.c.push(be.r,be.g,be.b)}return this}box(l,m,y,I,N,z,F,H=0,V=0,le=0){return this.a("box",l,m,y+z/2,I,N,z,F,V,H,le)}cyl(l,m,y,I,N,z,F){return F===void 0?this.a("cyl",l,m,y+z/2,I,N,z,N):this.a("cyl",l,m,y+z/2,I,N,z,F)}geo(){let l=new Ot;return l.setAttribute("position",new at(this.p,3)),l.setAttribute("normal",new at(this.n,3)),l.setAttribute("color",new at(this.c,3)),l}mesh(l=j,m=bt){let y=new pt(this.geo(),m);return y.castShadow=y.receiveShadow=!0,l.add(y),y}}let Me=(r,l,m,y=j)=>{let I=new si;return I.position.set(r,l,m),y.add(I),I},Bt=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7]],ot=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]],wt=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41]],U=(r,l,m)=>{let y=1e9;for(let I=1;I<m.length;I++){let[N,z]=m[I-1],[F,H]=m[I],V=F-N,le=H-z,ye=f(((r-N)*V+(l-z)*le)/(V*V+le*le));y=a(y,c(r-N-V*ye,l-z-le*ye))}return y},st=(r,l,m,y,I)=>h(-((r-m)**2+(l-y)**2)/(2*I*I)),St=r=>63+x(n(r)*4+9,t(r)*4)*2.2+x(n(r)*13,t(r)*13+5)*.8;{let r=Z?110:150,l=Z?260:360,m=[],y=[],I=[];for(let oe=0;oe<=r;oe++)for(let Re=0;Re<=l;Re++){let be=Re/l*e,Ie=St(be)*oe/r,xt=n(be)*Ie,jt=t(be)*Ie;m.push(xt,Le(xt,jt),jt),y.push(xt/136+.5,.5-jt/136)}for(let oe=0;oe<r;oe++)for(let Re=0;Re<l;Re++){let be=oe*(l+1)+Re,Ie=be+l+1;I.push(be,be+1,Ie,Ie,be+1,Ie+1)}let N=new Ot;N.setAttribute("position",new at(m,3)),N.setAttribute("uv",new at(y,2)),N.setIndex(I),N.computeVertexNormals();let z=new pt(N,new _n({map:Ue(),roughness:.95}));z.receiveShadow=z.castShadow=!0,j.add(z);let F=[],H=[],V=[],le=46,ye=["#5d7a37","#6b4a2c","#8a6238","#a8794a","#7c5a3e","#b08d63","#8d7358","#6d5c4e","#5b5048"].map(oe=>new Ke(oe));for(let oe=0;oe<=le;oe++)for(let Re=0;Re<=l;Re++){let be=Re/l*e,Ie=oe/le,xt=n(be),jt=t(be),dn=St(be),an=Le(xt*dn,jt*dn),Mn=x(be*26,Ie*7)*.9+x(be*70,Ie*22)*.45+s(x(be*11+3,Ie*2))*2.6*Ie,Gn=dn*(1-.62*Math.pow(Ie,1.7))+(oe?Mn*(1.1+Ie*2):0),Vi=p(an,-24-5*x(be*5,2),Math.pow(Ie,1.05));F.push(xt*Gn,Vi,jt*Gn);let Pc=f(Ie*1.25)*7.4+x(be*8,Ie*3)*.55+.75*(oe>0),Hd=f(d(Pc),0,8),Lc=ye[oe<1?0:Hd].clone().multiplyScalar(.82+.3*v(Re,oe)+.18*Mn);H.push(Lc.r,Lc.g,Lc.b)}for(let oe=0;oe<le;oe++)for(let Re=0;Re<l;Re++){let be=oe*(l+1)+Re,Ie=be+l+1;V.push(be,be+1,Ie,Ie,be+1,Ie+1)}let qe=new Ot;qe.setAttribute("position",new at(F,3)),qe.setAttribute("color",new at(H,3)),qe.setIndex(V),qe=qe.toNonIndexed(),qe.computeVertexNormals();let rt=new pt(qe,new _n({vertexColors:!0,roughness:1}));rt.castShadow=rt.receiveShadow=!0,j.add(rt)}let Lt=["#e9c98f","#e2a878","#f0dcb4","#d98f6a","#efd0a0","#e8b9a0","#f3e6cc"],Ve=["#b2543a","#a3492f","#bd6545"],et=["#c0392b","#2e86ab","#f2b134","#6a4c93","#3b8f5a","#e07a5f","#4a6fa5","#d9d4c7"],R=r=>r[d(_(r.length))],ue=["#f0c9a4","#d9a07a","#a86f4b","#f3d3b5"],te=["#3a2a20","#6b4426","#1f1a18","#b58a4c","#8c8c8c"],de=(r,l,m,y,I,N)=>ce(r,l,m,y,I,{k:N,c:"#16479a",g:"#16479a",v:"#ff7a1a",e:_()<.6?"#ffffff":0,s:1.05}),Ge={t:{value:0},tp:{value:0}},We=bt.clone();We.onBeforeCompile=r=>{r.uniforms.uT=Ge.t,r.uniforms.uTp=Ge.tp,r.vertexShader=`uniform float uT,uTp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};let Xe={abete:Te(r=>{r.cyl("#6b4a30",0,0,0,.12,.8);for(let l=0;l<5;l++)r.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][l],0,.95+l*.46,0,.86-l*.15,.85,.86-l*.15,0,l,0,.16)}),neve:Te(r=>{r.cyl("#5d4433",0,0,0,.12,.8);for(let l=0;l<5;l++)r.a("con","#3a6248",0,.9+l*.46,0,.86-l*.15,.8,.86-l*.15,0,l),r.a("con","#f4f8ff",0,1.06+l*.46,0,.74-l*.13,.66,.74-l*.13,0,l,0,.15)}),foglia:Te(r=>{r.cyl("#6e4e34",0,0,0,.13,1.3),r.a("cyl","#6e4e34",.2,1.2,0,.06,.7,.06,0,0,-.7),[[0,1.9,0,.8,"#5c8a3a"],[.5,1.6,.2,.55,"#6b9a43"],[-.45,1.65,.25,.56,"#547f35"],[.05,1.55,-.5,.55,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([l,m,y,I,N])=>r.a("ico",N,l,m,y,I,I*.86,I,0,l*9,0,.3))}),pino:Te(r=>{r.a("cyl","#8a5f42",.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let l=0;l<5;l++)r.a("cyl","#7c553b",.12+n(l*1.26)*.35,2.75,t(l*1.26)*.35,.04,.8,.04,t(l*1.26)*.8,0,-n(l*1.26)*.8);[[.1,3.15,0,1.05,"#3f7038"],[.75,3.05,.3,.62,"#4a7f41"],[-.6,3.05,.2,.66,"#376533"],[.1,3.05,-.7,.62,"#366331"],[.15,3.4,.1,.6,"#5a9049"]].forEach(([l,m,y,I,N])=>r.a("ico",N,l,m,y,I,I*.42,I,0,l*7,0,.28))}),cipresso:Te(r=>{r.cyl("#5d4433",0,0,0,.09,.5),r.a("ico","#2f5534",0,1.75,0,.36,1.5,.36,0,0,0,.22),r.a("ico","#3b6540",.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),secco:Te(r=>{r.cyl("#2a211d",0,0,0,.1,2);for(let l=0;l<7;l++)r.a("cyl","#2f2621",n(l*2.1)*.22,.9+l*.2,t(l*2.1)*.22,.03,.7-l*.05,.03,t(l*2.1)*.9,0,-n(l*2.1)*.9)})},O=(r,l,m,y=1)=>Xe[r].l.push([l,Le(l,m)-.06,m,y*_(.8,1.2),_(e)]),Se=dt.filter(r=>!["incendio","coc","temporale"].includes(r.id)).map(r=>{let[l,m,y]=r.cam,I=r.tg?r.tg[0]:r.p[0],N=r.tg?r.tg[2]:r.p[1],z=l*t(y)*1.05;return[[I,N],[I+t(m)*z,N+n(m)*z]]}),_e=[...ot,[[44,-26],[50,-22],[57,-19.5],[70,-18]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]],ve=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]],pe=(r,l,m=1.9)=>c(r,l)<60.5&&U(r,l,wt)>3.6&&c((r+36)/1.15,l-10)>10.6&&_e.every(y=>U(r,l,y)>m)&&ve.every(([y,I,N])=>c(r-y,l-I)>N)&&Bt.every(([y,I,,N])=>c(r-y,l-I)>N+.6)&&Se.every(y=>U(r,l,y)>2.7)&&c(r-10,l-26)>5.5&&c(r-27,l-20)>4,L=new Fe,Ee=(r,l)=>Le(r,l),Qe=[0,-3.2];[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([r,l,m,y,I,N])=>ne(L,r,7,l,m,y,I,N)),L.in(-7.3,7,-2.2,.45),L.box("#efe0c2",0,-1,0,2.8,4,4.2),$(L,2.8,4.2,3,"#b2543a"),L.box("#e6d3ae",0,-1,2.15,3,4.9,.24),L.a("tet","#e6d3ae",0,3.9,2.15,3.2,1,.3),L.box("#5a3825",0,0,2.26,.8,1.5,.12),L.a("cyl","#33506b",0,2.6,2.28,.42,.1,.42,u/2),L.a("cyl","#f5ead6",0,2.6,2.26,.54,.08,.54,u/2),L.box("#efe0c2",-2,-1,-.9,1.25,7.6,1.25),L.box("#33302c",-2,5.2,-.9,.6,.9,1.3),L.box("#33302c",-2,5.2,-.9,1.3,.9,.6),L.box("#f5ead6",-2,6.5,-.9,1.5,.16,1.5),L.a("con","#b2543a",-2,7.35,-.9,1.05,1.5,1.05,0,.3),L.box("#d8b04a",-2,8.05,-.9,.05,.6,.05),L.box("#d8b04a",-2,8.35,-.9,.3,.05,.05),L.out(),L.cyl("#d9cdb8",0,7,5.4,1.35,.35),L.cyl("#5aa9d6",0,7.3,5.4,1.15,.08),L.cyl("#d9cdb8",0,7,5.4,.2,1.1),L.cyl("#d9cdb8",0,8,5.4,.55,.12),L.a("sph","#d9cdb8",0,8.3,5.4,.17,.22,.17);let Pt=(r,l)=>{let m=Ee(r,l);L.cyl("#2d3b45",r,m,l,.05,1.9),L.a("sph","#fff3c4",r,m+2,l,.16,.18,.16),L.a("con","#2d3b45",r,m+2.2,l,.2,.12,.2)};[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(r=>Pt(...r));for(let[r,l,m]of[[-2.6,5.4,u/2],[2.6,5.4,-u/2],[-1.6,8,u],[1.6,8,u]])L.in(r,7,l,m),L.box("#8a5a36",0,.26,0,1.1,.07,.36),L.box("#8a5a36",0,.42,-.17,1.1,.26,.06),L.box("#333",-.4,0,0,.07,.28,.3),L.box("#333",.4,0,0,.07,.28,.3),L.out();ce(L,-1.8,7,4.3,2,{}),ce(L,2.2,7,3.4,-1,{lu:1}),ce(L,1.7,7,3,1.6,{}),de(L,-2.6,7,.9,.3),de(L,2.9,7,.8,-.4),[[-7,36.5,.1,3,2.6,2],[-7.3,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([r,l,m,y,I,N])=>ne(L,r,a(Ee(r+y/2,l),Ee(r-y/2,l),Ee(r,l+I/2)),l,m,y,I,N)),[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([r,l,m,y,I,N])=>ne(L,r,9,l,m,y,I,N,{neve:1})),ce(L,-2.6,9,-28,.4,{c:"#c0392b",k:"av"}),L.a("cyl","#8a5a36",-2.45,9.5,-27.6,.03,1,.03,.7),L.a("box","#7d8790",-2.3,9.12,-27.2,.34,.05,.3,.4),L.a("sph","#fff",5.6,9.35,-27.7,.42,.42,.42),L.a("sph","#fff",5.6,9.95,-27.7,.3,.3,.3),L.a("con","#f08a24",5.6,9.98,-27.33,.05,.26,.05,u/2),L.cyl("#222",5.6,10.2,-27.7,.22,.22),L.cyl("#222",5.6,10.2,-27.7,.32,.03);{for(let l=20;l<=63;l+=1)L.box(l%2?"#c4a77d":"#b99a70",l,4.35,9,1.01,.5,2);L.box("#9a8f80",41.5,4.85,9,44,.14,1.7);for(let l of[-.4,.4])L.box("#5b5f66",41.5,5,9+l,44,.08,.09);for(let l=20;l<63;l+=.7)L.box("#6b4c33",l,4.96,9,.18,.06,1.3);for(let l of[-1,1])L.box("#d3bb92",41.5,4.85,9+l,44,.3,.12);for(let l of[20.2,26,32,34,39.6,44.5,49.8,55,60.4])L.box("#b99a70",l,-1,9,.9,5.5,1.7),L.box("#d3bb92",l,3.9,9,1.3,.45,1.9);L.in(19,4.6,9,0),L.box("#e9c98f",-1.6,-2.5,0,3,4.6,2.6),L.in(-1.6,0,0),$(L,3,2.6,2.1,"#a3492f"),L.out(),M(L,-2.2,.7,1.3,0),M(L,-1,.7,1.3,0),L.out()}ne(L,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:"#f0dcb4"}),ne(L,24.6,2.5,4.4,-.1,3,2.8,2,{m:"#d98f6a"}),ne(L,33,2.5,2.6,0,2.6,2.4,2,{m:"#e9c98f"}),ne(L,33.6,a(2.5,Le(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:"#e8b9a0"}),ce(L,24.6,5.62,14,.6,{k:"su",c:"#c0392b"}),ce(L,25.5,5.62,13.9,.9,{k:"su",c:"#f2b134",s:.72}),ce(L,25.6,5.62,12.8,.8,{c:"#2e86ab",lu:1}),L.in(27.2,2.5,14.2),L.cyl("#888",0,0,0,.05,1.9),L.a("con","#fff",0,2.2,0,.5,.8,.04,0,0,0),L.a("con","#d3202a",0,2.2,-.03,.62,.98,.04),L.out();{let r=Ee(-24.5,14);ne(L,-24.8,r,13.4,-.9,3,2.6,1,{m:"#f0dcb4"});for(let l=0;l<7;l++)L.box("#9b7350",-28.2-l*.42,2.6,6.2,.36,.1,1);for(let l of[-28.2,-29.5,-30.7])for(let m of[-.42,.42])L.cyl("#6b4c33",l,1,6.2+m,.06,1.8);for(let l=0;l<4;l++){let m=-28-l*1.3,y=17.8+l*.5,I=Ee(m,y);L.cyl("#ddd",m,I,y,.03,1.2),L.a("con",l%2?"#e4572e":"#2e86ab",m,I+1.3,y,.62,.3,.62)}ce(L,-26.6,Ee(-26.6,15.2),15.2,1.1,{k:"cam",c:"#f2b134"}),ce(L,-27.5,Ee(-27.5,14.6),14.6,1.2,{k:"cam",c:"#c0392b",s:.75})}{L.in(-13,5.4,16),L.cyl("#d5d9dd",0,-.4,0,3,.46),L.cyl("#eef1f4",0,0,0,2.7,.1),L.box("#27333f",0,0,-.5,1.7,.3,1),L.box("#27333f",0,.3,-.5,1.5,5.1,.6),L.in(-2,.1,.5),L.cyl("#e8ecf0",0,0,0,.05,2.4),L.box("#e8ecf0",0,2.35,0,1,.05,.05),L.a("con","#c0392b",.55,2.38,0,.12,.4,.12,0,0,-u/2),L.box("#fff",0,1.1,0,.46,.5,.46);for(let r=0;r<4;r++)L.box("#cfd6dc",0,1.15+r*.12,0,.54,.04,.54);L.out(),L.in(2,.1,.4),L.cyl("#9aa3ab",0,0,0,.2,.7),L.cyl("#dfe5ea",0,.7,0,.24,.16),L.out(),ce(L,1,.1,1.4,-.5,{c:"#2e86ab",k:"av"}),ce(L,-.6,.1,1.6,.3,{c:"#c0392b",s:.75}),L.out()}{L.in(27.2,3.7,31.4),L.cyl("#9aa3ab",0,0,0,.07,3),L.box("#fff",0,2.5,.06,2.1,1.5,.08),L.box("#0a8a43",0,2.57,.1,1.96,1.36,.06);for(let[r,l]of[[-.5,.9],[0,1.1],[.5,.9]])L.a("sph","#fff",r,3.52*l+(1-l)*2.7,.15,.12,.12,.04),L.box("#fff",r,2.85,.14,.2,.5*l,.03);for(let[r,l,m]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])L.box("#fff",r,l-.1,.14,.22,.07,.03,0,0,m);L.out(),L.in(24.5,3.7,32.6),L.box("#e8ecf0",0,.55,0,1.8,.07,.7);for(let r of[-.8,.8])L.box("#8b949c",r,0,0,.06,.56,.6);L.box("#fff",-.4,.62,0,.3,.03,.4),L.box("#fff",.2,.62,.1,.3,.03,.4),L.out(),de(L,24.1,3.7,32,0),de(L,25.1,3.7,32,0),L.in(24.5,3.7,32.3);for(let r of[-1.4,1.4])for(let l of[-1,1.1])L.cyl("#cdd3d8",r,0,l,.04,2.1);L.a("con","#1f5fbf",0,2.5,.05,2.05,.9,1.6,0,u/10),L.out();for(let[r,l]of[[17.3,"#d9d4c7"],[19.9,"#3b6ea5"]])De(L,r,3.7,29.8,u/2,l);[[18.4,33.6],[19.2,35.4],[20.6,34.2],[21.6,36],[23,35.2],[26,35.6],[18,36.2]].forEach(([r,l])=>ce(L,r,3.7,l,_(-.6,.6),{lu:_()<.5,s:_()<.25?.72:1}))}De(L,3.4,3.72,41.9,.5,"#c0392b"),De(L,5.6,3.72,41.1,2.6,"#e8e6df"),ce(L,1.2,3.72,39.6,.25,{k:"tel",c:"#f2b134",s:1.15}),L.box("#111",1.02,4.47,39.9,.07,.17,.03),ce(L,4.4,3.72,39.9,-.4,{k:"giu",c:"#2e86ab"}),ce(L,4.95,3.72,40,-1,{lu:1,c:"#6a4c93"}),L.a("con","#d3202a",6.9,3.95,42.2,.3,.5,.03);{let r=0;for(let l=0;l<16e3&&r<(Z?520:830);l++){let m=_(-61,61),y=_(-61,61);if(!pe(m,y))continue;let I=Le(m,y),N=c(m+36,y+17)<14,z=c(m+36,y-10)<17;if(I>17||c(m-26,y+28)<7.5&&s(m-26)<4.6||!N&&!z&&E(m*.12+3,y*.12)<-.02&&_()<.86)continue;let F=I>9.8&&s(m+4)<16&&y<-22;O(F?"neve":N?_()<.7?"abete":"pino":y<-20?"abete":R(["foglia","foglia","pino","cipresso","foglia"]),m,y,N?1.05:.95),r++}for(let l=0;l<9;l++)O("cipresso",-6+n(l*.7+2.4)*0-l*0,0,0),Xe.cipresso.l.pop();[[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([l,m])=>O("foglia",l,m,.75));for(let l=0;l<6;l++)O("cipresso",-2.2+l%2*2.9-(l>3?1.5:0),14.5+l*1.9,.9);for(let l=0;l<5;l++)O("pino",-28+l*0+_(-1,1),23+l*1.6,1);for(let[l,m]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])O("secco",l,m,1.1)}let Et=new Mt,En=new Ke;for(let r in Xe){let l=Xe[r],m=new vr(l.g,We,o(1,l.l.length));m.count=l.l.length,l.l.forEach(([y,I,N,z,F],H)=>{se.position.set(y,I,N),se.rotation.set(0,F,0),se.scale.setScalar(z),se.updateMatrix(),m.setMatrixAt(H,se.matrix),m.setColorAt(H,En.setHSL(.1+_(.08),.35,_(.72,1)))}),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,j.add(m)}for(let r=0;r<520;r++){let l=_(-60,60),m=_(-60,60);!pe(l,m,1.3)||Le(l,m)>9||(_()<.6?L.a("ico",R(["#6f9a45","#5b8438","#86a852"]),l,Le(l,m)+.1,m,_(.2,.4),_(.16,.3),_(.2,.4),0,_(6),0,.3):L.a("ico",R(["#9a9184","#857d72"]),l,Le(l,m)+.03,m,_(.12,.34),_(.1,.24),_(.12,.3),0,_(6),0,.4))}for(let r=0;r<8;r++)for(let l=0;l<7;l++){let m=14.2+r*.8,y=11.6+l*.8;L.a("ico","#5f8a35",m,Le(m,y)+.28,y,.2,.26,.34,0,r+l,0,.3)}L.mesh();let vn=(r,l=.86)=>new ji({color:r,roughness:.12,metalness:0,transparent:!0,opacity:l,clearcoat:.6,envMapIntensity:1.5}),Di=tc(new Zn(25,22,40,36),vn("#2f7fa8"),2.35,-36,10);{let r=Di.geometry.attributes.position,l=Di.geometry.index.array,m=[];for(let y=0;y<l.length;y+=3){let I=1;for(let N=0;N<3;N++)(c(r.getX(l[y+N])/1.15,r.getY(l[y+N]))>10.4||c(r.getX(l[y+N])-36,10-r.getY(l[y+N]))>60)&&(I=0);I&&m.push(l[y],l[y+1],l[y+2])}Di.geometry.setIndex(m)}let zn;{let r=[],l=[],m=new wr(wt.map(([z,F])=>new G(z,0,F))),y=70;for(let z=0;z<=y;z++){let F=m.getPoint(z/y),H=m.getTangent(z/y);for(let V=0;V<=6;V++){let le=(V/6-.5)*6.4*(z<4?z/4:1),ye=F.x-H.z*le,qe=F.z+H.x*le,rt=c(ye,qe),oe=St(Math.atan2(qe,ye))+.15,Re=rt>oe?oe/rt:1;r.push(ye*Re,0,qe*Re)}}for(let z=0;z<y;z++)for(let F=0;F<6;F++){let H=z*7+F,V=H+7;l.push(H,V,H+1,V,V+1,H+1)}let I=r.length/3;r.push(30.5,0,9);for(let z=0;z<=48;z++){let F=z/48*e;r.push(30.5+n(F)*10.4,0,9+t(F)*11),z&&l.push(I,I+z+1,I+z)}let N=new Ot;N.setAttribute("position",new at(r,3)),N.setIndex(l),N.computeVertexNormals(),zn=new pt(N,new ji({color:"#3d86a3",roughness:.14,transparent:!0,opacity:.88,clearcoat:.5,side:pn,envMapIntensity:1.4})),zn.receiveShadow=!0,j.add(zn)}let In=r=>{r.onBeforeCompile=l=>{l.uniforms.uT=Ge.t,l.vertexShader=`varying vec3 vMo;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMo=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 vMo;uniform float uT;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};In(Di.material),In(zn.material);let ls={value:1};class yn{constructor(l,m,y,I){this.n=l,this.v=Array.from({length:l},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0})),this.nasci=y,this.muovi=I;let N=this.g=new Ot;this.P=new Float32Array(l*3),this.C=new Float32Array(l*4),this.D=new Float32Array(l),N.setAttribute("position",new Ht(this.P,3)),N.setAttribute("col",new Ht(this.C,4)),N.setAttribute("dim",new Ht(this.D,1)),this.o=new br(N,new gn({uniforms:{uS:ls},transparent:!0,depthWrite:!1,blending:m?Ri:oi,vertexShader:"attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,j.add(this.o)}step(l,m){for(let y=0;y<this.n;y++){let I=this.v[y];I.l-=l,I.l<=0?_()<m?this.nasci(I,y):(I.a=0,I.l=_(.3)):this.muovi(I,l),this.P[y*3]=I.x,this.P[y*3+1]=I.y,this.P[y*3+2]=I.z,this.C.set([I.r,I.g,I.b,I.a],y*4),this.D[y]=I.s}for(let y in this.g.attributes)this.g.attributes[y].needsUpdate=!0}}let us=1,Ni=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]],Vr=new yn(P?130:210,1,r=>{let l=R(Ni);r.x=l[0]+_(-1.1,1.1),r.z=l[1]+_(-1.1,1.1),r.y=Le(r.x,r.z)+_(0,1.4),r.m=r.l=_(.5,1.1),r.s=_(1,2),r.r=1,r.g=_(.25,.5),r.b=.05,r.a=.8},(r,l)=>{r.y+=l*2.6,r.x+=l*us*1.3;let m=r.l/r.m;r.s*=1-l*.9,r.a=.6*m,r.g=.12+.42*m}),hs=new yn(P?110:170,0,r=>{let l=R(Ni);r.x=l[0]+_(-1,1),r.z=l[1]+_(-1,1),r.y=Le(r.x,r.z)+2.4,r.m=r.l=_(3,6),r.s=2,r.q=_(.7,1.3);let m=_(.16,.4);r.r=r.g=r.b=m,r.a=0},(r,l)=>{let m=1-r.l/r.m;r.y+=l*2.1*r.q,r.x+=l*us*(1.2+m*3.2)*r.q,r.z+=l*_(-.4,.4),r.s=2+m*5,r.a=.42*g(0,.12,m)*(1-m)}),Gr=new yn(P?380:650,0,r=>{r.x=_(-13,11),r.z=_(-39,-17),r.y=_(11,21),r.l=9,r.s=_(.13,.3),r.r=r.g=r.b=1,r.a=.95,r.f=_(6),r.w=_(1.1,2)},(r,l)=>{r.y-=l*r.w,r.x+=l*t(r.f+=l)*.6,r.y<9&&(r.l=0)}),Hr=new yn(150,0,r=>{(dt[5].go>.05&&gt===dt[5]?0:1)?(r.x=26+_(-3,3),r.z=p(-32,-20,dt[4].q)+_(-1.5,1.5),r.y=Le(r.x,r.z)+.5,r.a=dt[4].q>.02&&dt[4].q<.9?.24:0):(r.x=17+_(-6,6),r.z=-6+_(-3,3),r.y=5.6+_(0,.4),r.a=.17),r.a0=r.a,r.m=r.l=_(1,2.2),r.s=_(1,2.4),r.r=.62,r.g=.5,r.b=.38},(r,l)=>{r.y+=l*.7,r.s+=l*1.2,r.a=r.a0*r.l/r.m}),nc=new yn(36,0,r=>{r.x=4.15,r.z=41.45,r.y=4.3,r.m=r.l=_(1.5,3),r.s=.5,r.r=r.g=r.b=.75,r.a=.4},(r,l)=>{let m=1-r.l/r.m;r.y+=l*1.1,r.x+=l*.35,r.s=.5+m*1.6,r.a=.4*(1-m)}),Ys=P?420:700,kn=new yr(new Ot,new Bs({color:"#d6e8f7",transparent:!0,opacity:0}));{let r=new Float32Array(Ys*6);for(let l=0;l<Ys;l++){let m=_(-47,-21),y=_(-2,24),I=_(2,15);r.set([m,I,y,m+.28,I-.95,y],l*6)}kn.geometry.setAttribute("position",new Ht(r,3)),kn.frustumCulled=!1,j.add(kn)}let ze=(r,l,m)=>{let y=new Fe;return l(y),y.mesh(r,m)},Wr=["#1fa34a","#ffd21f","#ff8a00","#e0202a"],Ui=1,T=Wr.map((r,l)=>{let m=new pt(new Ji(.5,.5,.16,28),new _n({color:r,emissive:r,emissiveIntensity:0,roughness:.35}));return m.rotation.x=u/2,m.position.set(-13,10.2-l*1.22,15.86),j.add(m),m}),W=(r,l,m,y,I,N,z)=>{r.box(N,0,-.12,0,l,.12,m),r.box(I,0,0,-m/2+.06,l,y,.12);for(let F of[-1,1])r.box(I,F*(l/2-.06),0,0,.12,y,m);z(r)};ze(j,r=>{r.in(3.4,4.6,18.6,.12),r.box("#b9aa92",0,-1,0,5,1,3.6),W(r,5,3.6,1.7,"#f3e2c0","#b98a5b",l=>{l.box("#fff",-1.8,0,-1.4,1,.75,.6),l.box("#c9ced3",-.9,0,-1.4,.7,1.3,.6),l.box("#8a5a36",.6,.62,-.2,1.3,.08,.8);for(let m of[.05,1.15])for(let y of[-.5,.1])l.box("#8a5a36",m,0,y,.07,.62,.07);ce(l,.6,0,-.95,0,{c:"#2e86ab",k:"av"}),ce(l,1.6,0,.1,-1.3,{c:"#6a4c93",lu:1,k:"av"}),ce(l,-.3,0,.3,.9,{c:"#f2b134",s:.7}),l.box("#fff",.5,.7,-.15,.5,.02,.35),l.box("#5a3825",2.38,0,.9,.1,1.3,.7),l.box("#33506b",-1.4,.8,-1.7,.7,.6,.05)}),r.in(0,1.82,0),W(r,5,3.6,1.6,"#e7c9b0","#a87848",l=>{l.box("#eae6dc",-1.5,0,-.8,1.2,.4,1.9),l.box("#3b6ea5",-1.5,.4,-.5,1.24,.08,1.3),l.box("#fff",-1.5,.4,-1.45,.8,.14,.35),l.box("#8a5a36",1.6,0,-1.45,1,1.35,.5),l.box("#33506b",.3,.6,-1.7,.8,.7,.05),l.box("#c0392b",.7,.01,.3,1.4,.02,1)}),r.in(0,1.6,-.4),$(r,5,3.6,0,"#b2543a"),r.out(),r.out(),r.out()});let J=Me(9.9,4.45,22.6);J.scale.setScalar(1.5),ze(J,r=>{r.a("cap","#e8590c",0,.55,0,.42,.24,.3),r.box("#e8590c",0,.02,0,.8,.62,.52),r.box("#c44a00",0,.1,.27,.6,.42,.14),r.box("#ffe08a",0,.36,.35,.5,.05,.02);for(let l of[-1,1])r.box("#5b2a0c",l*.22,.1,-.29,.1,.8,.06);r.cyl("#d8d2c0",0,-.06,0,1,.06)});let K=[["Acqua",r=>{r.cyl("#6fc3ee",0,0,0,.12,.5),r.cyl("#1f6fb2",0,.5,0,.06,.1)}],["Torcia",r=>{r.cyl("#333",0,0,0,.08,.4),r.cyl("#f2b134",0,.4,0,.13,.14)}],["Radio a pile",r=>{r.box("#b5322a",0,0,0,.5,.32,.16),r.a("cyl","#222",-.12,.16,.09,.1,.03,.1,u/2),r.cyl("#ddd",.2,.3,0,.012,.4)}],["Pronto soccorso",r=>{r.box("#fff",0,0,0,.5,.36,.2),r.box("#0a8a43",0,.15,.11,.24,.07,.02),r.box("#0a8a43",0,.065,.11,.07,.24,.02)}],["Medicine",r=>{r.cyl("#f08a24",0,0,0,.12,.3),r.cyl("#fff",0,.3,0,.13,.09)}],["Documenti",r=>{r.box("#1d4f91",0,0,0,.38,.5,.05),r.box("#e9d9a0",0,.18,.03,.2,.14,.01)}],["Cibo",r=>{r.cyl("#c9ced3",0,0,0,.16,.3),r.cyl("#3b8f5a",0,.05,0,.163,.2)}]].map(([r,l],m)=>{let y=Me(0,.5,0,J);ze(y,l);let I=document.createElement("b");return I.textContent=r,I.hidden=!0,i("targhe").append(I),{g:y,e:I,i:m}}),Y=Me(-34,14.5,10),xe=new _n({color:"#5f6b7a",roughness:1,transparent:!0,opacity:0});for(let r=0;r<26;r++){let l=new pt(tt.sph,xe);l.position.set(_(-9,9),_(-.8,1.6),_(-7,7)),l.scale.set(_(2,4),_(1.2,2.1),_(2,3.4)),Y.add(l)}let we=new pt((()=>{let r=new Fe,l=0,m=0;for(let y=0;y<7;y++){let I=l+_(-1.1,1.1),N=m-1.65,z=c(I-l,N-m);r.a("box","#fff",(l+I)/2,(m+N)/2,0,.16,z+.1,.16,0,0,-Math.atan2(I-l,m-N)*-1),l=I,m=N}return r.geo()})(),new qt({color:"#fdfbe6"}));we.position.set(-38,14,8),j.add(we);let Ne=Me(-37,2.35,12.5);ze(Ne,r=>{r.a("sph","#f4f1ea",0,.12,0,1.1,.36,.4),r.box("#a4703f",0,.36,0,1.5,.05,.5),r.cyl("#c9ab7b",0,.3,0,.04,2.4),r.a("tet","#fff",.42,.65,0,.8,1.8,.03)});let Ce=Me(29,1.62,9.6);ze(Ce,r=>De(r,0,0,0,u/2-.1,"#2f7ac0"));let Ye=Me(44,5.05,9);ze(Ye,r=>{for(let l=0;l<3;l++)r.in(l*3.1,0,0),r.box("#e8ecf0",0,.18,0,2.95,1.1,1.05),r.box("#1c4f9c",0,.3,0,2.97,.22,1.08),r.box("#26313e",0,.72,0,2.6,.36,1.08),r.box("#c9ced3",0,1.28,0,2.8,.1,.9),r.out()});let Ze=[];for(let r=0;r<46;r++){let l=new Fe,m=_(.35,1.05);l.a("ico",R(["#7b5637","#8f6a45","#6b4a2f","#94836d"]),0,0,0,m,m*.75,m,_(3),_(3),0,.5);let y=l.mesh();Ze.push({m:y,x:26+_(-3,3),z0:_(-34,-28.5),z1:_(-23,-17.6),k:_(0,.35),r:_(3,9)})}let Oe=Me(29.8,Le(29.8,-22.5),-22.5);ze(Oe,r=>{r.cyl("#7a5a3c",0,-.3,0,.09,3.4),r.box("#7a5a3c",0,2.7,0,1.3,.1,.1)}),ze(j,r=>{let l=(m,y,I,N)=>ce(r,m,Le(m,y),y,I,N);l(33,-20.6,1.4,{k:"cam",c:"#c0392b"}),l(34,-21.2,1.4,{k:"cam",c:"#f2b134",s:.75}),l(20.2,-17,-1.2,{k:"su",c:"#2e86ab"}),De(r,17.6,Le(17.6,-18.6)+.05,-18.6,0,"#e8e6df")});let ct=[];[[11.6,-11,.25,3,3,3,{m:"#e2a878"}],[22.4,-10.6,-.25,3,3,3,{m:"#e9c98f"}],[23.4,-5.8,-.5,2.6,2.6,2,{m:"#f0dcb4"}]].forEach(([r,l,m,y,I,N,z])=>{let F=Me(r,5.6,l);ze(F,H=>ne(H,0,0,0,m,y,I,N,z)),ct.push(F)});{let r=Me(17,5.6,-11);ct.push(r),ze(r,l=>{l.box("#b9aa92",0,-1,0,5.2,1,3.6);for(let m=0;m<3;m++)l.in(0,m*1.75,0),W(l,5.2,3.6,1.63,["#f3e2c0","#dcd3e6","#d6e3d2"][m],"#b98a5b",y=>{if(m)if(m==1){y.box("#eae6dc",-1.4,0,-.7,1.4,.4,2),y.box("#c0563b",-1.4,.4,-.4,1.44,.08,1.4),y.box("#7d5433",1.5,0,-1.4,1.3,1.35,.4);for(let I=0;I<5;I++)y.box(et[I],1.05+I*.22,.75,-1.2,.14,.4,.16)}else y.box("#3b6ea5",0,0,-1.1,2,.45,.8),y.box("#3b6ea5",0,.45,-1.42,2,.45,.2),y.box("#222",1.9,.6,-1.68,1,.6,.06);else{y.box("#8a5a36",0,.78,.4,1.9,.12,1.2);for(let I of[-.85,.85])for(let N of[-.08,.88])y.box("#6d4526",I,0,N,.13,.78,.13);ce(y,-.38,0,.5,.2,{k:"giu",c:"#c0392b",s:.86}),ce(y,.4,0,.45,-.2,{k:"giu",c:"#2e86ab",s:.72}),y.box("#7d5433",2.1,0,-1.3,.7,1.4,.5),y.box("#fff",-2,0,-1.35,.8,.8,.5)}}),l.out();l.in(0,5.25,-.2),$(l,5.2,3.6,0,"#a3492f"),l.out()})}let Tt=ze(j,r=>{for(let l=0;l<4;l++){let m=13+l*2.4,y=-6.4+_(2);for(let I=0;I<6;I++){let N=_(-.7,.7)+l,z=_(.5,.9);r.box("#2b2624",m+n(N)*z/2,5.6,y+t(N)*z/2,z,.035,.09,-N),m+=n(N)*z,y+=t(N)*z}}}),Dt=[];for(let r=0;r<14;r++){let l=new Fe;l.box("#b2543a",0,0,0,.34,.09,.24);let m=l.mesh();Dt.push({m,x:_(12.5,21.5),z:_(-8.8,-7.6),y:_(9,11),d:_(1.5),k:0})}let vt=Me(0,0,0);ze(vt,r=>{r.a("sph","#f2c230",0,0,0,1,.62,.6),r.a("sph","#26313e",.5,.08,0,.6,.45,.5),r.a("cyl","#d3202a",-1.5,.12,0,.12,2,.12,0,0,u/2),r.box("#d3202a",-2.4,.1,0,.4,.7,.07);for(let l of[-.4,.4])r.box("#444",0,-.85,l,1.6,.05,.05),r.cyl("#444",.3,-.85,l,.03,.5),r.cyl("#444",-.3,-.85,l,.03,.5);r.cyl("#444",0,.55,0,.06,.3)});let At=Me(0,.88,0,vt);ze(At,r=>{r.box("#333",0,0,0,4.8,.03,.16),r.box("#333",0,0,0,.16,.03,4.8)});let He=Me(0,-3,0,vt);ze(He,r=>{r.cyl("#ff7a1a",0,0,0,.4,.6),r.cyl("#333",0,.6,0,.015,2)});let Nt=new yn(70,0,r=>{r.x=vt.position.x+_(-.3,.3),r.y=vt.position.y-3.1,r.z=vt.position.z+_(-.3,.3),r.l=1.1,r.s=_(.4,.9),r.r=.75,r.g=.9,r.b=1,r.a=.6},(r,l)=>{r.y-=l*7,r.s+=l,r.a-=l*.4});ze(j,r=>{let l=Le(-22.8,-9);r.in(-22.4,l,-9.6,1.2),me(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.9,0,2.02,.12,1.06),r.box("#c9ced3",-.5,1.48,.2,2.2,.07,.1),r.box("#c9ced3",-.5,1.48,-.2,2.2,.07,.1),r.out(),de(r,-25,Le(-25,-10.4),-10.4,-1.4,"av"),de(r,-25.3,Le(-25.3,-9),-9,-1.5,"av")});let mt=Me(-10,9.05,-25.4);ze(mt,r=>{me(r,"#c8202a"),r.a("tet","#ff7a1a",-.75,1.75,0,1.7,-1.1,1.1),r.box("#ff7a1a",-.75,1.68,0,1.75,.12,1.14),r.box("#ff7a1a",-1.75,.45,0,.3,.6,.5),r.a("box","#ff7a1a",2.15,.42,0,.12,.72,2.1,0,.32,-.15),r.box("#444",1.9,.3,0,.4,.12,.4)});let zt=new pt(new Zn(18,2.6),new _n({color:"#f6f9ff",roughness:1}));zt.rotation.x=-u/2,zt.position.set(0,9.07,-25.4),zt.receiveShadow=!0,j.add(zt);let Vn=Me(-24,3.75,42.2),Jt=Me(-24,3.75,42.8);ze(Vn,r=>he(r,"#fbfbf8","#ff7a1a","#1f5fbf")),ze(Jt,r=>{me(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.72,0,2.02,.12,1.06),r.box("#c9ced3",-.4,1.5,0,2.5,.1,.5)});let fi=Me(0,0,0);ze(fi,r=>{ce(r,3.4,3.72,40.1,1.1,{c:"#ff7a1a",g:"#ff7a1a",v:"#e8e23a",k:"av"}),ce(r,2.7,3.72,40.7,1,{c:"#ff7a1a",g:"#ff7a1a",v:"#e8e23a",k:"cam"}),r.box("#d3202a",2.9,3.72,39.9,.3,.22,.2)});let Ut=[0,1,2].map(r=>{let l=new pt(new Qi(.5,.035,8,30),new qt({color:"#ffffff",transparent:!0}));return l.position.set(1.05,5,39.9),j.add(l),l}),Kt=[];for(let r=0;r<7;r++){let l=Me(0,3.72,0);ze(l,m=>ce(m,0,0,0,0,{k:"cam",lu:r%2,s:r%3===2?.72:1,z:R(["#e8590c","#3b6ea5","#3b8f5a"])})),Kt.push({g:l,k:r*.05,f:[19.4+r%4*1.25,33+d(r/4)*1.5]})}ze(j,r=>{r.in(Qe[0],7,Qe[1]);let l=7.4,m=5;r.box("#cbbca2",0,-1,0,l+.6,1.15,m+.6),r.box("#a88b64",0,.14,0,l,.04,m);let y="#f0c98a";r.box(y,0,.15,-m/2,l,3.2,.2);for(let I of[-1,1])r.box(y,I*l/2,.15,0,.2,3.2,m);r.box(y,0,2.6,m/2,l,.75,.2);for(let I=0;I<=5;I++){let N=(I/5-.5)*(l-.4);r.box("#f7ecd4",N,.15,m/2+.05,.42,2.5,.36),r.box("#e2cfa6",N,2.5,m/2+.05,.6,.14,.5)}r.box("#f7ecd4",0,3.25,m/2,l+.3,.14,.4),r.box("#f7ecd4",0,3.25,-m/2,l+.3,.14,.4);for(let I of[-1,1])r.box("#f7ecd4",I*l/2,3.25,0,.4,.14,m+.3);r.box("#7b5637",0,.75,-.1,3.6,.1,1.7);for(let I of[-1.6,1.6])r.box("#5d4029",I,.15,-.1,.12,.6,1.4);r.box("#8cc06a",0,.86,-.1,2.8,.02,1.2),r.box("#4a9ed0",.5,.875,-.1,.3,.02,1.2),r.box("#d3202a",-.6,.88,.1,.14,.1,.14),r.box("#ff8a00",.9,.88,-.3,.14,.1,.14);for(let I of[-2.4,-.8,.8,2.4])r.box("#20303f",I,1.3,-m/2+.16,1.35,.85,.06),r.box(["#7ec8f0","#8cd19a","#f5cf6b","#f09a8a"][(I+2.4)/1.6|0],I,1.36,-m/2+.2,1.22,.73,.03);de(r,-1.4,.15,-1.35,0,"av"),ce(r,0,.15,-1.4,0,{c:"#27333f",k:"av",v:0}),r.a("box","#0a8a43",-.09,.85,-1.24,.05,.4,.03,0,0,-.5),r.a("box","#fff",-.04,.85,-1.24,.05,.4,.03,0,0,-.5),r.a("box","#d3202a",.01,.85,-1.24,.05,.4,.03,0,0,-.5),de(r,1.4,.15,-1.35,0,"av"),ce(r,-2.3,.15,.1,1.5,{c:"#2e86ab",k:"tel",lu:1}),ce(r,2.35,.15,0,-1.5,{c:"#d9d4c7"}),de(r,-.7,.15,1.15,u,"av"),ce(r,.8,.15,1.15,u,{c:"#b5322a",g:"#33302c",k:"av"});for(let[I,N]of[[-3,["#0a8a43","#fff","#d3202a"]],[3,["#1746a2","#1746a2","#1746a2"]]])r.a("cyl","#c9ab7b",I,4,m/2+.6,.03,1.5,.03,.6),N.forEach((z,F)=>r.box(z,I+(F-1)*.26,3.7,m/2+1.02,.26,.62,.02));r.out()});let sn=Me(Qe[0],10.35,Qe[1]);ze(sn,r=>{$(r,7.6,5.2,.05,"#a3492f"),r.box("#f0c98a",0,.2,2.2,1.9,1.7,.6),r.a("tet","#a3492f",0,1.9,2.2,2.2,.6,.9),r.a("cyl","#fff",0,1.15,2.52,.5,.06,.5,u/2),r.box("#222",0,1.15,2.57,.05,.36,.03),r.box("#222",.1,1.12,2.57,.24,.05,.03)});let $t=[];for(let r=0;r<8;r++){let l=Me(-24.2+r%4*4.1,3.72,30.4+d(r/4)*4);ze(l,m=>{m.box("#1f5fbf",0,0,0,2.6,.75,2.1),m.a("tet","#2b6fd1",0,.74,0,2.8,.85,2.4,0,0,0),m.box("#12407f",0,0,1.06,.8,1.05,.03),m.box("#fff",0,1.12,1.12,.5,.2,.02);for(let y of[-1,1])m.a("cyl","#eee",y*1.6,.4,1.2,.015,1.1,.015,0,0,y*.75),m.a("cyl","#eee",y*1.6,.4,-1.2,.015,1.1,.015,0,0,y*.75)}),$t.push(l)}ze(j,r=>{[[-22,32.7,.4],[-14.8,32.6,-.6],[-18.4,36.9,.1],[-11.2,36.8,-1]].forEach(([l,m,y],I)=>de(r,l,3.72,m,y,I%2?"av":"su")),[[-20.4,32.5],[-16.4,36.8],[-13,32.8]].forEach(([l,m])=>ce(r,l,3.72,m,_(6),{lu:_()<.5})),ce(r,-19.8,3.72,32.6,1,{s:.7});for(let l of[-26.6,-9.3])r.cyl("#cdd3d8",l,3.7,29,.08,4.6),r.box("#fff6cf",l,8.2,29,.9,.4,.2),r.box("#f2b134",l,3.7,29,.9,.6,.6);r.in(-14,3.72,39.9,0),he(r,"#f4f6f8","#1f5fbf"),r.out(),r.in(-19,3.72,40.1,0),me(r,"#1f5fbf"),r.box("#3a6b4a",-.55,.46,0,2.1,1.1,1.06),r.out()});let kt=(r,l,m,y,I,N,z=0,F="#0b3a75",H="#fff",V=j,le=0)=>{let ye=document.createElement("canvas"),qe=128;ye.width=l*qe,ye.height=m*qe;let rt=ye.getContext("2d");rt.fillStyle=F,rt.fillRect(0,0,ye.width,ye.height),rt.fillStyle=H,rt.textAlign="center",rt.textBaseline="middle";let oe=[].concat(r),Re=ye.height/(oe.length+.35);oe.forEach((xt,jt)=>{let dn=Re*.72;rt.font=`700 ${dn}px "Titillium Web",Arial,sans-serif`;let an=rt.measureText(xt).width;an>ye.width*.9&&(dn*=ye.width*.9/an),rt.font=`700 ${dn}px "Titillium Web",Arial,sans-serif`,rt.fillText(xt,ye.width/2,(jt+.68)*Re)});let be=new Zi(ye);be.colorSpace=en,be.anisotropy=8;let Ie=new pt(new Zn(l,m),le?new qt({map:be}):new _n({map:be,roughness:.6}));return Ie.position.set(y,I,N),Ie.rotation.y=z,V.add(Ie),Ie},un=new ts("#ffd9a0",0,16,1.3);j.add(un);let bn=(r,l,m,y,I,N,z,F)=>{r.in(l,m,y,I,N);let H=F==="cav"?1.05:.42,V=F==="cav"?.62:.36,le=F==="cav"?.26:.15;r.a("cap",z,0,H,0,le,V*.42,le,u/2);for(let ye of[-1,1])for(let qe of[-1,1])r.a("cap",z,ye*le*.6,H*.45,qe*V*.62,le*.26,H*.2,le*.26),F==="cav"&&r.cyl("#2b2624",ye*le*.6,0,qe*V*.62,.085,.12);r.a("cap",z,0,H+V*.5,V*.95,le*.55,V*.24,le*.55,.7),r.a("cap",z,0,H+V*.85,V*1.35,le*.5,V*.16,le*.45,1.9);for(let ye of[-1,1])r.a("con",z,ye*le*.35,H+V*1.12,V*1.15,le*.2,le*.7,le*.2),r.a("sph","#1d1d22",ye*le*.42,H+V*.95,V*1.35,.022,.026,.022);F==="cav"?(r.a("box","#3a2a20",0,H+V*.75,V*.78,.06,.62,.2,.7),r.a("cap","#3a2a20",0,H-.12,-V*1.15,.06,.16,.06,.25)):r.a("cap",z,0,H+.12,-V*1.05,.04,.08,.04,-.8),r.out()};ze(j,r=>{r.cyl("#e2d2ad",-47,3.5,27,4.6,.24),r.in(-49,3.72,26,0,1.9),Xe.foglia.g,r.cyl("#6e4e34",0,0,0,.13,1.3),[[0,1.9,0,.85,"#5c8a3a"],[.55,1.65,.2,.6,"#6b9a43"],[-.5,1.7,.25,.6,"#547f35"],[.05,1.6,-.5,.6,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([m,y,I,N,z])=>r.a("ico",z,m,y,I,N,N*.86,N,0,m*9,0,.3)),r.out(),r.in(-49,3.72,27.5,0),r.box("#8a5a36",0,.3,0,1.7,.08,.45),r.box("#8a5a36",0,.5,-.22,1.7,.3,.06);for(let m of[-.7,.7])r.box("#333",m,0,0,.08,.3,.4);r.out(),ce(r,-49.4,3.72+.17,27.6,0,{k:"giu",c:"#d9d4c7",h:"#d8d8d8",lu:1}),ce(r,-48.4,3.72,28.2,-2.4,{k:"av",c:"#2e86ab"}),r.cyl("#9fdcf5",-48.65,3.72+.72,27.95,.05,.2),r.cyl("#9aa3ab",-45.1,3.72,29.2,.28,.8),r.cyl("#6fc3ee",-45.1,3.72+.78,29.2,.22,.05),r.a("cyl","#777",-45.1,3.72+1,29,.03,.4,.03,.6),ce(r,-45.7,3.72,29.7,2.2,{k:"av",c:"#f2b134",s:.72}),bn(r,-46.9,3.72,29.6,1.2,1,"#b58a4c"),r.cyl("#c0392b",-46.2,3.72,29.9,.16,.08),r.box("#f4f6f8",-45,3.72,25.6,1.1,5,.3),r.cyl("#f4f6f8",-45,3.72+.2,25.78,.42,.2),r.a("sph","#d3202a",-45,3.72+.75,25.8,.4,.4,.16);for(let m=0;m<7;m++)r.box("#444",-44.72,3.72+1.5+m*.5,25.77,.24,.05,.03);r.box("#dfe5ea",-45,3.72+1,25.76,.34,3.7,.03)});let Sd=ze(Me(-45,4.72,25.8),r=>r.box("#d3202a",0,0,0,.24,3.5,.05)),qr=new pt(new Ki(1,24,16),new qt({color:"#ffe680",fog:!1}));qr.position.set(-51,16,14),j.add(qr);let ic=Me(-44,3.74,27.6);ze(ic,r=>ce(r,0,0,0,0,{k:"cam",c:"#c0392b",h:"#3a2a20"}));let ds=new pt(new Ar(1,40),new ji({color:"#3f93b8",roughness:.12,clearcoat:.5,envMapIntensity:1.4}));ds.rotation.x=-u/2,ds.position.set(-54.5,3,-8),j.add(ds),In(ds.material),ze(j,r=>{r.in(-51.5,3.72,-1,.35),me(r,"#1f5fbf"),r.a("cyl","#c9d3da",-.6,1.05,0,.52,2.2,.52,0,0,u/2),r.a("cyl","#1f5fbf",-.6,1.05,0,.53,.2,.53,0,0,u/2),r.box("#777",-1.75,.5,0,.1,.3,.1),r.out(),de(r,-53.7,3.72,-.2,1.2,"av"),[[-54.4,.8,0],[-55.1,1.3,1],[-55.7,.6,2]].forEach(([m,y,I])=>{ce(r,m,3.72,y,1.4,{lu:I%2,s:I===2?.75:1}),r.box(["#2e86ab","#f2b134","#fff"][I],m+.38,3.72,y+.1,.2,.32,.24)}),r.box("#8b949c",-50.4,3.72,-10.6,.5,2.2,.5),r.box("#fff",-50.4,3.72+2.1,-10.35,1.2,.8,.06),r.a("cyl","#3f93b8",-50.4,3.72+2.5,-10.3,.2,.03,.2,u/2),r.a("con","#3f93b8",-50.4,3.72+2.72,-10.3,.17,.24,.03)});{let r=Me(17,3.72,49.4);ze(r,l=>{l.box("#b9aa92",0,-1,0,6.2,1,3.8);for(let m=0;m<3;m++)l.in(0,m*1.75,0),W(l,6.2,3.8,1.63,["#efe2c6","#f0dcc0","#dfe3ea"][m],"#a87848",y=>{if(y.box("#e9dcc2",0,0,-.55,.1,1.63,2.6),!m){y.box("#5a3825",-1.6,0,-1.8,.8,1.3,.08);for(let I=0;I<6;I++)y.box("#9a8f80",1+I*.32,0,-1.2,.32,.22*(I+1),1)}m===1&&(y.box("#e8ecf0",-2.5,0,-1.5,.8,.8,.6),y.box("#33302c",-1.6,0,-1.5,.8,.8,.6),y.box("#222",-1.6,.8,-1.5,.5,.12,.4),y.box("#8a5a36",-1.7,.55,.2,1.1,.07,.7),y.box("#8a5a36",-1.7,0,.2,.12,.56,.12),y.box("#eae6dc",2.1,0,-.8,1.2,.4,1.9),y.box("#3b6ea5",2.1,.4,-.5,1.24,.08,1.3),y.box("#9fdcf5",.17,0,.95,.14,.1,.8),ce(y,1,0,.9,.1,{k:"su",c:"#c0392b"})),m===2&&(y.box("#7d5433",-2,0,-1.5,1.4,1.3,.45),y.box("#3b6ea5",1.8,0,-1.2,1.7,.45,.7),ce(y,.9,0,1,0,{k:"su",c:"#f2b134",lu:1}))}),l.out();l.in(0,5.25,-.2),$(l,6.2,3.8,0,"#a3492f"),l.out()})}let Ql=Me(17,5.47,50.2);ze(Ql,r=>r.box("#7b4a34",0,0,.45,.08,1.35,.9)),ze(j,r=>{r.in(21.5,3.72,53.4,2.75),me(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.8,0,2.02,.12,1.06),r.a("box","#c9ced3",-.9,2.4,0,3.4,.1,.5,0,0,-.5);for(let m=0;m<8;m++)r.a("box","#8b949c",-2.2+m*.38,3.1-m*.2,0,.06,.12,.52,0,0,-.5);r.out();for(let[m,y,I]of[[18.8,53.4,3],[17.7,53.8,2.8]])ce(r,m,3.72,y,I,{c:"#2b2f38",g:"#2b2f38",v:"#e8e23a",e:"#d3202a",k:"av"});ce(r,14.6,3.72,53.4,2.4,{k:"tel",c:"#6a4c93",lu:1}),ce(r,15.5,3.72,52.5,.4,{k:"cam",c:"#3b8f5a"}),ce(r,15.1,3.72,52.8,.4,{k:"cam",c:"#e07a5f",s:.72})});{let r=Me(50.8,3.72,17.4);ze(r,l=>{l.box("#b9aa92",0,-1,0,5.4,1,3.8),W(l,5.4,3.8,2,"#f3e6cc","#b98a5b",m=>{m.box("#e8ecf0",-2.1,0,-1.45,.9,.85,.7),m.box("#33302c",-1.2,0,-1.45,.85,.85,.7);for(let y of[-.2,.2])m.cyl("#111",-1.2+y,.85,-1.45,.13,.05);m.box("#e8ecf0",-.35,0,-1.45,.8,.85,.7),m.box("#fff",1.2,.95,-1.7,.62,.85,.3),m.cyl("#c9ced3",1.2,1.75,-1.7,.09,.6),m.box("#f2d21f",.72,.6,-1.72,.06,.4,.06),m.box("#d3202a",.72,.8,-1.62,.22,.06,.06),m.box("#8a5a36",.9,.62,.3,1.4,.08,.8);for(let y of[.35,1.45])m.box("#8a5a36",y,0,.3,.1,.62,.6);m.box("#bfe0f0",-1.2,1,-1.83,1,.75,.02)}),l.in(0,2,-.1),$(l,5.4,3.8,0,"#b2543a"),l.out()})}let Xr=[-1,1].map(r=>{let l=Me(49.599999999999994+r*.5,4.72,15.64);return ze(l,m=>m.box("#f6efe2",-r*.25,0,0,.5,.75,.05)),l});ze(j,r=>{ce(r,48.6,3.72,21.2,.3,{k:"tel",c:"#2e86ab",s:1.05}),ce(r,49.6,3.72,21.4,-.3,{c:"#e07a5f",lu:1}),ce(r,50.3,3.72,21.3,-.5,{c:"#f2b134",s:.72}),r.box("#c9ced3",54.2,3.72,18.4,.5,.8,.35),r.box("#f2d21f",54.2,3.72+.3,18.6,.3,.3,.04)});let jl=new yn(80,0,r=>{let l=dt[15].q;r.x=50.8+_(-1.8,2.3),r.z=17.4+_(-1.3,1.2),r.y=3.9+_(0,1),r.m=r.l=_(1.5,3),r.s=_(.8,1.5),r.r=.82,r.g=.85,r.b=.3,r.a0=.3,r.a=0,r.u=l>.6?1:0},(r,l)=>{let m=1-r.l/r.m;r.u?(r.x+=(49.6-r.x)*l*1.4,r.z-=l*(1.5+m*3),r.y+=(5.1-r.y)*l*2):(r.x+=l*_(-.5,.5),r.y=a(5.4,r.y+l*.3)),r.a=r.a0*g(0,.2,m)*(1-m)}),eu=[];{let r=(l,m,y,I,N,z,F)=>{let H=Me(l,m,y);H.rotation.y=I;let V=new Fe,le=o(1,d(N/1.45));for(let qe=0;qe<F;qe++)for(let rt=0;rt<le;rt++)(qe||rt!==d(le/2))&&V.box("#ffd77a",(rt-(le-1)/2)*N/le,qe*1.55+.42,z/2+.05,.44,.78,.05);let ye=new pt(V.geo(),new qt({vertexColors:!0}));H.add(ye),eu.push(ye)};[[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([l,m,y,I,N,z])=>{let F=Me(0,0,0);ze(F,H=>ne(H,l,3.72,m,y,I,N,z)),r(l,3.72,m,y,I,N,z)}),ze(j,l=>{l.in(40.2,3.72,41.4),l.box("#b9aa92",0,-1,0,4.8,1,3.2),W(l,4.8,3.2,1.8,"#e6d9c2","#9c7450",m=>{m.box("#3b6ea5",-1.4,0,-1,1.6,.45,.7),m.box("#3b6ea5",-1.4,.45,-1.28,1.6,.42,.16),m.box("#e8ecf0",1.9,0,-1.2,.75,1.45,.65),m.box("#8a5a36",.4,.5,-.1,1.1,.07,.7),m.box("#8a5a36",.4,0,-.1,.12,.5,.12),m.box("#b5322a",.65,.57,-.2,.36,.24,.12),ce(m,-.5,0,.3,.9,{k:"av",c:"#c0392b"}),ce(m,1.2,0,.3,-1.2,{c:"#6a4c93",lu:1}),ce(m,-1.5,.2,-.75,.2,{k:"giu",c:"#f2b134",s:.72}),m.a("cyl","#333",-.1,.78,.62,.05,.2,.05,u/2,0,-.8)}),l.in(0,1.8,-.1),$(l,4.8,3.2,0,"#a3492f"),l.out(),l.out();for(let m of[36.6,43.9])l.cyl("#2d3b45",m,3.7,43.4,.06,2.6)})}let Td=[36.6,43.9].map(r=>{let l=new pt(tt.sph,new qt({color:"#ffe9a8"}));return l.position.set(r,6.45,43.4),l.scale.setScalar(.26),j.add(l),l}),Yr=new pt(new wi(.55,1.7,20,1,!0),new qt({color:"#fff0b8",transparent:!0,opacity:0,side:pn,depthWrite:!1,blending:Ri}));Yr.position.set(40.85,4.45,42.35),Yr.rotation.set(0,0,u/2+.15),j.add(Yr),ze(j,r=>{ne(r,-2,3.72,49.8,0,9,4,2,{m:"#f0c98a",p:"#33698f",t:"#a3492f"}),r.box("#f5ead6",-2,3.72,52.1,2.2,2.1,.5),r.box("#3a5a74",-2,3.72,52.3,1.5,1.7,.2),r.cyl("#cdd3d8",3.6,3.72,52.6,.05,4),["#0a8a43","#fff","#d3202a"].forEach((m,y)=>r.box(m,3.85+y*.32,3.72+3.2,52.6,.32,.7,.03)),r.in(3.4,3.72,56.2),r.cyl("#9aa3ab",0,0,0,.06,2.4),r.out();for(let m=0;m<5;m++)r.box("#fff",-6.8+m*.5,3.72+.01,54.8,.4,.02,.4);r.box("#d9a441",-7.2,3.72,53.6,.1,1.4,1.4),r.box("#d9a441",-6,3.72+1.35,53.6,2.5,.08,.1),de(r,4.4,3.72,56,-1.2,"av")}),kt("SCUOLA",3,.62,-2,6.55,51.98,0,"#33698f"),kt(["PUNTO DI","RACCOLTA"],1.7,1,3.4,6,56.27,0,"#0a8a43");let tu=[];for(let r=0;r<12;r++){let l=Me(0,3.74,0);ze(l,m=>ce(m,0,0,0,0,{k:"cam",lu:r%2,s:r?.74:1.02,c:r?void 0:"#33698f"})),tu.push({g:l,k:r*.055,f:r?[.4+(r-1)%4*.72,54.9+d((r-1)/4)*.72]:[2.6,54.4]})}ze(j,r=>{r.in(55,3.75+.75,-19.6,.35,1.15,-1.35),me(r,"#2b6fd1"),r.a("cyl","#d9dfe4",-.6,1.1,0,.6,2.3,.6,0,0,u/2),r.a("sph","#d9dfe4",-1.75,1.1,0,.25,.6,.6),r.box("#ff8a1a",-1,.75,.62,.6,.4,.03),r.box("#111",-1,.94,.64,.6,.03,.03),r.out(),r.cyl("#b9c46a",53.4,3.75-.06,-17.8,1.5,.06);for(let[m,y,I]of[[50.4,-15.8,.8],[51.4,-14.9,.9],[52.7,-14.4,1.2]])ce(r,m,3.75,y,u-I*.3,{c:"#c6d62f",g:"#c6d62f",e:"#c6d62f",k:"av",s:1.08});for(let m=0;m<6;m++){let y=48.6+m*1.5,I=-13.6-(m===0?1.2:0);r.cyl("#ddd",y,3.75,I,.05,.9)}r.box("#d3202a",52.3,3.75+.75,-13.6,7.6,.1,.03),r.box("#fff",52.3,3.75+.62,-13.6,7.6,.1,.03),r.in(47.6,3.75,-15.6,.7),me(r,"#c8202a"),r.box("#c8202a",-.5,.46,0,2,1,1.04),r.box("#e8ecf0",-.5,.8,0,2.02,.12,1.06),r.out(),ne(r,59.2,Le(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:"#e9c98f"})});let sc=new yn(P?80:120,0,r=>{r.x=53.4+_(-.8,.8),r.z=-18+_(-.8,.8),r.y=4,r.m=r.l=_(3,6),r.s=1.2,r.q=_(.6,1.3),r.r=.74,r.g=.8,r.b=.34},(r,l)=>{let m=1-r.l/r.m;r.y+=l*.55*r.q*(1-m),r.x+=l*1.5*r.q*m*1.6,r.z-=l*.9*r.q*m,r.s=1.4+m*4.4,r.a=.4*g(0,.1,m)*(1-m)});ze(j,r=>{ne(r,-40.6,3.72,38.6,.5,3.6,2.8,1,{m:"#c0563b",t:"#7b4a34"});for(let m=0;m<9;m++){let y=2.2+m*.42;r.cyl("#8a5a36",-37+n(y)*4.4,3.72,42+t(y)*4.4,.07,.9);let I=y+.21;if(m<8)for(let N of[.35,.7])r.box("#a5713f",-37+n(I)*4.32,3.72+N,42+t(I)*4.32,1.85,.08,.05,-I-u/2)}r.in(-34.4,3.72,40.2,-.2),r.box("#f4f6f8",0,.35,0,2.6,1.5,1.3),r.box("#1f5fbf",0,.6,0,2.62,.22,1.32),r.box("#26313e",.5,1.2,0,.8,.35,1.32),r.a("box","#b98d6c",-1.75,.2,0,1.1,.07,1.1,0,0,.35),Be(r,[-.4,.4],.62,.26),r.box("#666",1.7,.35,0,.9,.1,.12),r.out(),De(r,-31.6,3.72,39.65,-.2,"#1f5fbf"),r.box("#9fb6c8",-36,3.72,44.6,.75,.5,.5),r.box("#33414e",-35.62,3.72+.08,44.6,.02,.34,.36),bn(r,-34.9,3.72,44.7,-.4,.75,"#e07f2e"),r.cyl("#c0392b",-38.6,3.72,44.4,.2,.1),r.box("#d8c274",-39.6,3.72,43.6,.9,.6,.6),ce(r,-35.4,3.72,43.6,-.2,{c:"#3b8f5a",lu:1,s:.8,k:"av"})});let rc=Me(-39,3.74,42),ac=Me(-38,3.74,43.4);ze(rc,r=>{bn(r,0,0,0,0,1,"#8a5530","cav"),de(r,-.55,0,.9,0,"av")}),ze(ac,r=>{bn(r,0,0,0,0,1.05,"#d9b382"),de(r,.45,0,.1,0,"cam")});let $r=Me(48,3.8,-2.4);ze($r,r=>{r.box("#1a1d22",0,.2,0,3.1,6,.34),r.box("#3a3f46",0,.14,0,3.22,.14,.42),r.box("#3a3f46",0,6.12,0,3.22,.14,.42)});let og=kt("12:00",2.8,5.6,0,3.2,.18,0,"#16324f","#9fc3e6",$r,1),nu=(()=>{let r=document.createElement("canvas");r.width=560,r.height=700;let l=r.getContext("2d");l.fillStyle="#fff",l.beginPath(),l.roundRect(0,0,560,700,40),l.fill(),l.fillStyle="#c44a00",l.beginPath(),l.roundRect(0,0,560,130,[40,40,0,0]),l.fill(),l.fillStyle="#fff",l.font='700 66px "Titillium Web",Arial',l.textAlign="center",l.fillText("IT-alert",280,88),l.fillStyle="#14253d",l.font='700 52px "Titillium Web",Arial',l.fillText("MESSAGGIO",280,225),l.fillText("DI ESEMPIO",280,285),l.font='400 42px "Titillium Web",Arial',["Leggi tutto il testo","e segui le indicazioni","delle autorità.","Avvisa chi ti è vicino."].forEach((I,N)=>l.fillText(I,280,380+N*62));let m=new Zi(r);m.colorSpace=en,m.anisotropy=8;let y=new pt(new Zn(2.6,3.25),new qt({map:m,transparent:!0}));return y.position.set(0,3.1,.21),$r.add(y),y})();ze(j,r=>{r.cyl("#d5d9dd",48,3.5,-1,4.3,.26),[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([m,y,I,N],z)=>{ce(r,m,3.72,y,I,{k:"av",lu:N,s:z===1?.8:1}),r.box("#111",m+t(I)*.36,3.72+.62,y+n(I)*.36,.1,.18,.03,I)}),ce(r,48.2,3.72,1.9,.4,{c:"#d9d4c7",h:"#d8d8d8"})});let Ad=[0,1,2].map(()=>{let r=new pt(new Qi(1,.02,8,48),new qt({color:"#ffffff",transparent:!0}));return r.position.set(48,7,-2.5),j.add(r),r});ze(j,r=>{r.cyl("#c9b79a",-20,3.5,52,4.4,.25),r.in(-19.3,3.72+.17,52.34,u/2).in(0,0,0,0,1,-u/2),ce(r,0,0,0,0,{c:"#2e86ab",g:"#34435e"}),r.out().out(),r.in(-16.9,3.72,50.2,-.35),r.box("#e8ecf0",0,0,0,.6,2.3,.4),r.box("#0a8a43",0,1.15,.2,.52,.9,.06),r.box("#0a8a43",0,2.3,0,.9,.55,.3),r.out(),r.in(-23,3.72,50,.4),r.box("#8a5a36",0,.28,0,1.5,.08,.42),r.box("#8a5a36",0,.46,-.2,1.5,.28,.06),r.out(),ce(r,-21.9,3.72,51.1,.9,{k:"tel",c:"#6a4c93",lu:1}),r.box("#6fc3ee",-22.4,3.72,52.9,.16,.16,.3)}),kt("DAE",.8,.42,-16.85,6.28,50.38,-.35,"#0a8a43");let iu=Me(-20,3.72,51.72);ze(iu,r=>{let l="#c0392b",m="#f0c9a4";r.a("cap","#34435e",-.11,.12,-.1,.08,.12,.08,u/2),r.a("cap","#34435e",.11,.12,-.1,.08,.12,.08,u/2)});let su=Me(0,.2,0,iu);ze(su,r=>{let l="#f0c9a4",m="#c0392b";r.a("cyl",m,0,.24,.09,.17,.5,.12,.35);for(let y of[-1,1])r.a("cap",m,y*.11,.32,.42,.05,.1,.05,1.15,y*-.35);r.a("sph",l,0,.17,.62,.08,.07,.08),r.a("sph",l,0,.62,.24,.135,.15,.135),r.a("sph","#3a2a20",0,.68,.2,.148,.115,.145)});let oc=Me(-17.4,3.74,51);ze(oc,r=>{ce(r,0,0,0,0,{k:"cam",c:"#f2b134"}),r.box("#0a8a43",.3,.38,.12,.34,.28,.16),r.box("#fff",.3,.49,.21,.16,.05,.01),r.box("#fff",.3,.435,.21,.05,.16,.01)}),ze(j,r=>{for(let[m,y,I]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){r.in(m,Le(m,y)-.05,y,m,1.35*I),r.cyl("#6b4a30",0,0,0,.12,.8);for(let N=0;N<5;N++)r.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][N],0,.95+N*.46,0,.86-N*.15,.85,.86-N*.15,0,N,0,.16);r.out()}ce(r,-50.7,8.02,-28.6,.9,{k:"giu",c:"#ff5a1f",h:"#8c8c8c"}),r.a("cyl","#6b4a30",-49.6,8.02+.14,-29.9,.16,1.5,.16,0,.4,u/2),r.cyl("#b98a52",-50,8.02,-28,.18,.16)});let ru=[];for(let r=0;r<5;r++){let l=Me(-44+r*.1,8.04,-22+r*0);ze(l,y=>de(y,0,0,0,0,"cam"));let m=new pt(new wi(.5,2,16,1,!0),new qt({color:"#fff3c0",transparent:!0,opacity:.28,side:pn,depthWrite:!1,blending:Ri}));m.position.set(.2,.65,1.35),m.rotation.x=-u/2-.12,l.add(m),ru.push(l)}let cc=Me(0,8.04,0);ze(cc,r=>bn(r,0,0,0,0,1.1,"#5a3a24"));let lc=Me(-48,12.4,-27);ze(lc,r=>{r.box("#2b2f38",0,0,0,.5,.18,.4);for(let l of[-1,1])for(let m of[-1,1])r.box("#444",l*.35,.08,m*.35,.5,.05,.06,l*m*-.78),r.cyl("#c9ced3",l*.52,.16,m*.52,.3,.02);r.a("sph","#ff7a1a",0,-.06,.1,.1,.1,.1)});let au=new pt(new wi(1.6,4.3,24,1,!0),new qt({color:"#dff0ff",transparent:!0,opacity:.09,side:pn,depthWrite:!1,blending:Ri}));au.position.y=-2.2,lc.add(au),ze(j,r=>{r.in(-26.4,7.02,-40.2),r.box("#b9aa92",0,-1.4,0,7.4,1.4,4.2),r.in(-1.9,0,0),W(r,3.6,4.2,2.3,"#dfe7ee","#8b98a5",m=>{m.box("#5d6a77",0,.7,-1.2,2.8,.1,.9);for(let y of[-1.2,1.2])m.box("#5d6a77",y,0,-1.2,.1,.7,.7);for(let y of[-.9,0,.9])m.box("#1b2733",y,.8,-1.45,.7,.5,.06),m.box(y?"#7ec8f0":"#8cd19a",y,.84,-1.41,.62,.42,.02);m.box("#222",-1.15,.8,-1,.4,.2,.3),m.box("#222",.55,.8,-.95,.4,.2,.3),m.box("#3d7f4d",0,1.45,-2,2.2,.65,.04),de(m,-.6,0,-.4,u,"av"),de(m,.6,0,-.4,u,"tel")}),r.out(),r.in(1.8,0,0),r.box("#e9eef3",0,0,-2,3.8,2.3,.12),r.box("#e9eef3",1.84,0,0,.12,2.3,4.2),r.box("#aab4be",0,-.1,0,3.8,.1,4.2),r.box("#e9eef3",0,1.85,2.04,3.8,.45,.12),r.box("#ff7a1a",0,1.72,2.08,3.7,.14,.14),r.out(),r.box("#c9d2da",0,2.3,0,7.8,.22,4.6),r.box("#1746a2",0,2.5,2.1,7.8,.6,.2),r.box("#1746a2",0,2.5,-2.1,7.8,.6,.2);for(let m of[-3.8,3.8])r.box("#1746a2",m,2.5,0,.2,.6,4.4);for(let m=0;m<7;m++)r.cyl("#c0392b",-2.6,2.5+m*1.1,-1,.07-.004*m,.55),r.cyl("#fff",-2.6,3.05+m*1.1,-1,.07-.004*m,.55);for(let m of[7.4,8.6])r.box("#ddd",-2.6,m,-1,1.4,.05,.05),r.box("#ddd",-2.6,m,-1,.05,.05,1.4);r.out(),r.in(-20.6,7.02,-39.5,-1.2),he(r,"#f4f6f8","#1746a2"),r.out(),de(r,-22.6,7.02,-36.6,.4),de(r,-28.6,7.02,-35.4,.2,"su"),de(r,-29.6,7.02,-35.9,.5)}),kt("PROTEZIONE CIVILE",5.6,.5,-26.4,9.82,-38,0,"#1746a2");let uc=Me(-24.6,7.06,-40);ze(uc,r=>{r.in(0,0,0,-u/2),De(r,0,0,0,0,"#1746a2"),r.box("#ff7a1a",0,.36,0,1.78,.08,.86),r.box("#2a6bff",-.1,.84,0,.2,.1,.6),r.out()});let wd=[0,1,2].map(()=>{let r=new pt(new Qi(1,.03,8,40),new qt({color:"#ffffff",transparent:!0}));return r.position.set(-29,15.9,-41.2),j.add(r),r}),ou=new yn(46,1,r=>{r.x=15.2+_(-.8,.8),r.z=48.2+_(-.4,.6),r.y=5.6+_(0,.5),r.m=r.l=_(.35,.8),r.s=_(.5,1),r.r=1,r.b=.05,r.a=.6},(r,l)=>{r.y+=l*1.5;let m=r.l/r.m;r.a=.65*m,r.g=.12+.42*m,r.s*=1-l*.8}),cu=new yn(70,0,r=>{let l=dt[14].q>.5;r.u=!l&&_()<.5?1:0,r.x=15.2+_(-.8,.8),r.z=49.4+_(-.6,.9),r.y=6.3,r.m=r.l=_(2,4),r.s=.8;let m=_(.18,.38);r.r=r.g=r.b=m},(r,l)=>{let m=1-r.l/r.m;r.u?(r.x+=l*1.3,r.y=a(7,r.y+l*.25),r.z+=l*.35,r.s=.8+m*1.5):(r.z+=l*1.1,r.y+=l*(m>.35?1.9:.25),r.s=.9+m*2.8),r.a=.42*g(0,.12,m)*(1-m)}),lu=[];{let r=new _n({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#9fc3dd",emissiveIntensity:.25});for(let l=0;l<7;l++){let m=Me(0,_(-20,-7),0);for(let y=0;y<6;y++){let I=new pt(tt.sph,r);I.position.set(_(-5,5),_(-.6,1),_(-2,2)),I.scale.set(_(2,4),_(1.1,2),_(1.6,2.6)),m.add(I)}m.userData=[l/7*e,_(76,92)],lu.push(m)}}let hc={calore:["#f1cd88",3.7,"#ffe09a",.6],siccita:["#ecd09a",3.3,"#ffe6b0",.55],"incendio-casa":["#a7b0ba",1.9,"#f0ece6",.5],blackout:["#22335a",.4,"#9db4e8",.2],sostanze:["#c3cba6",2.3,"#f2f0d2",.5],dispersi:["#40557e",.75,"#a9bfe8",.3],x:["#8fc4e6",3.1,"#fff0d6",.55],allerta:["#8fc4e6",3,"#fff0d6",.55],temporale:["#6d8296",1.1,"#c9d8ea",.4],alluvione:["#9db8c9",2.5,"#eef2f4",.6],frana:["#9db3bd",2.1,"#f0e8da",.5],incendio:["#d9a57c",2.4,"#ffc58a",.45],neve:["#c3d7e8",2.2,"#f3f6ff",.65],ricovero:["#f0c49a",2.8,"#ffd6a0",.5],attesa:["#a9d3ec",3.1,"#fff0d6",.55]},Cd=[["#8fc4e6",3.1],["#a9c3cf",2.4],["#9aa9b5",1.7],["#77889a",1.2]],Gt=null,gt=null,pi=w,Zr=0,rn=1,Qt=1,uu=0,yt={x:0,y:2,z:0,r:150,t:.35,p:1.07},Je={x:0,y:1,z:0,r:150,t:.35,p:1.07},Fi=0,dc=1;try{let r=localStorage.getItem("citta-lim");Fi=r===null?matchMedia("(pointer:coarse)").matches&&innerWidth>=1500?1:0:+r}catch(r){}let fc=()=>rn<=760&&!(Qt<=520&&rn>=600);addEventListener("resize",Jr);let Id=r=>Md+r,Pd=["Verde","Gialla","Arancione","Rossa"],Ld=["Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.","Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.","Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.","Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni."],$s=r=>hn(D[((gt?gt.k-1:-1)+r+dt.length)%dt.length]),Oi=i("voce"),Bi=0,Zs=0,du=innerWidth<=760?"Visita":"Visita guidata";i("bTour").textContent=du,Oi.onended=()=>{i("ascolta").textContent="Ascolta",Bi&&(Zs=setTimeout(xc,2200))},i("ascolta").onclick=()=>{Oi.paused?fu():(Pn(),mc())},i("bTour").onclick=()=>{if(Bi){Pn(),mc();return}Bi=1,i("bTour").setAttribute("aria-pressed",!0),i("bTour").textContent=innerWidth<=760?"Ferma":"Ferma visita",gt=null,xc()};let gc=r=>(...l)=>{Pn(),r(...l)};i("prec").onclick=gc(()=>$s(-1)),i("succ").onclick=gc(()=>$s(1)),i("chiudi").onclick=i("bCasa").onclick=gc(()=>hn(null));let pu=()=>{i("bPausa").textContent=pi?"Riprendi":"Pausa",i("bPausa").setAttribute("aria-pressed",pi)};i("bPausa").onclick=()=>{pi=!pi,pu()},pu();for(let r of["spilli","gruppi"])i(r).onclick=l=>{let m=l.target.closest("button");m&&(i("eChiudi").click(),Pn(),hn(dt[m.dataset.n]))};i("bLim").onclick=()=>{Fi=Fi?0:1;try{localStorage.setItem("citta-lim",Fi)}catch(r){}Jr()};let Nd=document.documentElement;document.fullscreenEnabled||(i("bPieno").hidden=!0),i("bPieno").onclick=()=>{let r=document.fullscreenElement?document.exitFullscreen():Nd.requestFullscreen();r&&r.catch&&r.catch(()=>{i("bPieno").hidden=!0})},document.addEventListener("fullscreenchange",()=>i("bPieno").textContent=document.fullscreenElement?"Esci da schermo intero":"Schermo intero");{let r=0,l={sx:()=>Je.t-=.045,dx:()=>Je.t+=.045,piu:()=>ms(.975),meno:()=>ms(1.026)},m=()=>{clearInterval(r),r=0};for(let y of i("mossa").children)y.onpointerdown=()=>{m(),l[y.dataset.m](),r=setInterval(l[y.dataset.m],30)},y.onpointerup=y.onpointerleave=y.onpointercancel=m,y.oncontextmenu=I=>I.preventDefault(),y.onclick=I=>{if(I.detail===0)for(let N=0;N<5;N++)l[y.dataset.m]()};addEventListener("blur",m)}let mu=r=>{r=[...r];for(let l=r.length-1;l>0;l--){let m=d(Math.random()*(l+1));[r[l],r[m]]=[r[m],r[l]]}return r},mi=[["Rossa","#b3221b","#fff"],["Blu","#0b3a75","#fff"],["Verde","#11733a","#fff"],["Gialla","#ffd21f","#14253d"]],fs={s:2,d:3,t:0},zi=r=>`<span class="sq" style="background:${mi[r][1]};color:${mi[r][2]}">${mi[r][0]}</span>`,Ud=r=>r===1?"1 punto":r+" punti",_c=0,ps=()=>{clearInterval(_c),_c=0},yc=r=>{let l=r?fs.s*fs.d:10;Gt={l:mu(rg).slice(0,l),i:0,p:0,e:[],sq:r?Array(fs.s).fill(0):null,t:r?fs.t:0},gu()},Mc=()=>{let r=Gt;i("gTab").innerHTML=r.sq.map((l,m)=>`<li class="${!r.finita&&m===r.chi?"ora":""}" style="--c:${mi[m][1]};--k:${mi[m][2]}"><span>${mi[m][0]}</span><b>${l}</b></li>`).join("")},zd=r=>r.length?`<h3>Da ripassare</h3><ul class="lista rip">${r.map(l=>`<li><button type="button" data-n="${l.n}">${l.k}. ${l.t}</button></li>`).join("")}</ul>`:"";i("bGioca").onclick=Fd,i("gChiudi").onclick=xu,i("gioco").onclick=r=>{var I,N;let l=r.target.closest("button"),m=Gt;if(!l||!m)return;let y=l.dataset;if(y.k)vu(+y.k);else if(y.c){fs[y.c]=+y.v;for(let z of l.parentNode.children)z.setAttribute("aria-pressed",z===l)}else if(y.n){let z=dt[y.n];bc(),hn(z)}else(N=(I={gSolo:()=>yc(0),gSquadre:()=>yc(1),gAvanti:()=>{m.i<m.l.length-1?(m.i++,gu()):kd()},gAncora:()=>yc(m.sq?1:0),gFine:bc,gResta:Bd,gStop:()=>{ps(),i("gPunti").textContent="",l.remove(),i("gTit").focus({preventScroll:!0})}})[l.id])==null||N.call(I)};let xi=i("scena"),ki=new Map,Js=0,Sc=0,Tc=0;xi.onpointerdown=r=>{xi.setPointerCapture(r.pointerId),ki.set(r.pointerId,[r.clientX,r.clientY]),Tc=0,Js=0},xi.onpointermove=r=>{let l=ki.get(r.pointerId);if(!l)return;let m=r.clientX-l[0],y=r.clientY-l[1];if(Tc+=s(m)+s(y),l[0]=r.clientX,l[1]=r.clientY,ki.size>1){let[I,N]=[...ki.values()],z=c(I[0]-N[0],I[1]-N[1]);Js&&ms(Js/z),Js=z,bu(m/2,y/2)}else r.buttons&2||r.shiftKey?bu(m,y):(Je.t-=m*.0055,Je.p=f(Je.p-y*.0045,.25,1.5))};let yu=r=>{ki.delete(r.pointerId),Js=0};xi.onpointerup=r=>{if(yu(r),Tc<8&&!ki.size){let l=performance.now();l-Sc<340?(Vd(r),Sc=0):Sc=l}},xi.onpointercancel=yu,xi.oncontextmenu=r=>r.preventDefault(),xi.addEventListener("wheel",r=>{r.preventDefault(),ms(h(f(r.deltaY,-90,90)*.0016))},{passive:!1});let ms=r=>Je.r=f(Je.r*r,8,370);addEventListener("keydown",r=>{if(i("elenco").open||r.ctrlKey||r.metaKey||r.altKey||r.target.tagName==="INPUT")return;let l=r.key;if(Gt){l==="Escape"?xu():l==="PageDown"&&i("gAvanti")&&(r.preventDefault(),i("gAvanti").click());return}if(l==="PageDown"||l==="PageUp"){r.preventDefault(),Pn(),$s(l==="PageDown"?1:-1);return}if(l==="Escape"&&gt)Pn(),hn(null);else if(l==="n"||l==="N")Pn(),$s(1);else if(l==="p"||l==="P")Pn(),$s(-1);else if(document.activeElement===xi){if(l==="ArrowLeft")Je.t-=.18;else if(l==="ArrowRight")Je.t+=.18;else if(l==="ArrowUp")Je.p=f(Je.p-.1,.25,1.5);else if(l==="ArrowDown")Je.p=f(Je.p+.1,.25,1.5);else if(l==="+"||l==="=")ms(.86);else if(l==="-")ms(1.16);else return;r.preventDefault()}});let Mu=()=>{let r=dt.find(l=>"#"+l.h===location.hash);r&&r!==gt&&hn(r,0)};addEventListener("hashchange",Mu);let Ac=new Ke,wc=new Ke,Su=0,Kr=0,Ec=0,Cc=0,Rc=0,Au=0,wu=0;for(let r of["pointerdown","wheel","keydown"])addEventListener(r,()=>wu=performance.now(),{passive:!0});let Gd=[...i("spilli").children],Ic=0,Ru=1;if(Jr(),Object.assign(yt,{r:Je.r*(w?1:1.35),t:w?Je.t:Je.t-.7}),w)for(let r=0;r<60;r++)Qr(.05);else for(let r=0;r<60;r++)Qr(.05);i("attesa").hidden=!0,window.cittaPronta=1,Mu(),self.__prova?self.P={Z:dt,C:yt,D:Je,vai:r=>hn(r===null?null:dt[r]),avanza:r=>{for(let l=0;l<r*20;l++)Qr(.05),Tu(.05);q.shadowMap.needsUpdate=!0,Cu(),Eu()},attiva:(r,l)=>pc(dt[r],l),info:()=>q.info.render}:requestAnimationFrame(Iu)}})();
