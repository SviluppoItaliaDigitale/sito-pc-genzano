/* La città dell'emergenza, Protezione Civile Genzano di Roma, CC BY-NC-SA 4.0. Contiene three.js 0.181.2, licenza MIT, (c) 2010-2025 three.js authors. Sorgenti in scripts/citta-emergenza/ */
if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]},writable:true,configurable:true});
if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(){return [].concat.apply([],this)},writable:true,configurable:true});
if(self.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==="number"?[r,r,r,r]:r;this.moveTo(x+r[0],y);this.arcTo(x+w,y,x+w,y+h,r[1]);this.arcTo(x+w,y+h,x,y+h,r[2]);this.arcTo(x,y+h,x,y,r[3]);this.arcTo(x,y,x+w,y,r[0]);this.closePath()};
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qd=0,Qu=1,Xd=2;var ju=1,bc=2,ui=3,Ci=0,mn=1,xn=2,hi=0,Ri=1,ss=2,eh=3,th=4,Yd=5,$i=100,Zd=101,Jd=102,$d=103,Kd=104,Qd=200,jd=201,ep=202,tp=203,Bo=204,ko=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,cp=212,lp=213,up=214,Mc=0,Sc=1,Tc=2,As=3,Ac=4,wc=5,Ec=6,Cc=7,nh=0,hp=1,fp=2,Di=0,dp=1,pp=2,mp=3,Rc=4,xp=5,gp=6,vp=7;var ih=300,Ps=301,Ls=302,Ic=303,Pc=304,Ma=306,Vo=1e3,si=1001,Go=1002,In=1003,_p=1004;var Sa=1005;var Fn=1006,Lc=1007;var rs=1008;var Qn=1009,sh=1010,rh=1011,gr=1012,Dc=1013,as=1014,jn=1015,Ds=1016,Nc=1017,Uc=1018,vr=1020,ah=35902,oh=35899,ch=1021,lh=1022,Gn=1023,or=1026,_r=1027,Fc=1028,Oc=1029,zc=1030,Bc=1031;var kc=1033,Ta=33776,Aa=33777,wa=33778,Ea=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,Zc=37808,Jc=37809,$c=37810,Kc=37811,Qc=37812,jc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,cl=36492,ll=36494,ul=36495,hl=36283,fl=36284,dl=36285,pl=36286;var Yr=2300,Ho=2301,zo=2302,Hu=2400,Wu=2401,qu=2402;var yp=3200,bp=3201;var uh=0,Mp=1,Ni="",un="srgb",ws="srgb-linear",Zr="linear",Ot="srgb";var Ts=7680;var Xu=519,Sp=512,Tp=513,Ap=514,hh=515,wp=516,Ep=517,Cp=518,Rp=519,Yu=35044;var fh="300 es",Jn=2e3,Jr=2001;function dh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ip(){let s=$r("canvas");return s.style.display="block",s}var xd={},cr=null;function ph(...s){let e="THREE."+s.shift();cr?cr("log",e,...s):console.log(e,...s)}function ut(...s){let e="THREE."+s.shift();cr?cr("warn",e,...s):console.warn(e,...s)}function Tt(...s){let e="THREE."+s.shift();cr?cr("error",e,...s):console.error(e,...s)}function lr(...s){let e=s.join(" ");e in xd||(xd[e]=!0,ut(...s))}function Pp(s,e,t){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,c=r.length;o<c;o++)r[o].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pu=Math.PI/180,Wo=180/Math.PI;function Ca(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function Sm(s,e){return(s%e+e)%e}function mu(s,e,t){return(1-t)*s+t*e}function Fr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var tt=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*i-c*r+e.x,this.y=o*r+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,c,u){let d=i[r+0],h=i[r+1],v=i[r+2],_=i[r+3],g=o[c+0],m=o[c+1],S=o[c+2],E=o[c+3];if(u<=0){e[t+0]=d,e[t+1]=h,e[t+2]=v,e[t+3]=_;return}if(u>=1){e[t+0]=g,e[t+1]=m,e[t+2]=S,e[t+3]=E;return}if(_!==E||d!==g||h!==m||v!==S){let x=d*g+h*m+v*S+_*E;x<0&&(g=-g,m=-m,S=-S,E=-E,x=-x);let b=1-u;if(x<.9995){let L=Math.acos(x),D=Math.sin(L);b=Math.sin(b*L)/D,u=Math.sin(u*L)/D,d=d*b+g*u,h=h*b+m*u,v=v*b+S*u,_=_*b+E*u}else{d=d*b+g*u,h=h*b+m*u,v=v*b+S*u,_=_*b+E*u;let L=1/Math.sqrt(d*d+h*h+v*v+_*_);d*=L,h*=L,v*=L,_*=L}}e[t]=d,e[t+1]=h,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,r,o,c){let u=i[r],d=i[r+1],h=i[r+2],v=i[r+3],_=o[c],g=o[c+1],m=o[c+2],S=o[c+3];return e[t]=u*S+v*_+d*m-h*g,e[t+1]=d*S+v*g+h*_-u*m,e[t+2]=h*S+v*m+u*g-d*_,e[t+3]=v*S-u*_-d*g-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(i/2),v=u(r/2),_=u(o/2),g=d(i/2),m=d(r/2),S=d(o/2);switch(c){case"XYZ":this._x=g*v*_+h*m*S,this._y=h*m*_-g*v*S,this._z=h*v*S+g*m*_,this._w=h*v*_-g*m*S;break;case"YXZ":this._x=g*v*_+h*m*S,this._y=h*m*_-g*v*S,this._z=h*v*S-g*m*_,this._w=h*v*_+g*m*S;break;case"ZXY":this._x=g*v*_-h*m*S,this._y=h*m*_+g*v*S,this._z=h*v*S+g*m*_,this._w=h*v*_-g*m*S;break;case"ZYX":this._x=g*v*_-h*m*S,this._y=h*m*_+g*v*S,this._z=h*v*S-g*m*_,this._w=h*v*_+g*m*S;break;case"YZX":this._x=g*v*_+h*m*S,this._y=h*m*_+g*v*S,this._z=h*v*S-g*m*_,this._w=h*v*_-g*m*S;break;case"XZY":this._x=g*v*_-h*m*S,this._y=h*m*_-g*v*S,this._z=h*v*S+g*m*_,this._w=h*v*_+g*m*S;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],c=t[1],u=t[5],d=t[9],h=t[2],v=t[6],_=t[10],g=i+u+_;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(v-d)*m,this._y=(o-h)*m,this._z=(c-r)*m}else if(i>u&&i>_){let m=2*Math.sqrt(1+i-u-_);this._w=(v-d)/m,this._x=.25*m,this._y=(r+c)/m,this._z=(o+h)/m}else if(u>_){let m=2*Math.sqrt(1+u-i-_);this._w=(o-h)/m,this._x=(r+c)/m,this._y=.25*m,this._z=(d+v)/m}else{let m=2*Math.sqrt(1+_-i-u);this._w=(c-r)/m,this._x=(o+h)/m,this._y=(d+v)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,c=e._w,u=t._x,d=t._y,h=t._z,v=t._w;return this._x=i*v+c*u+r*h-o*d,this._y=r*v+c*d+o*u-i*h,this._z=o*v+c*h+i*d-r*u,this._w=c*v-i*u-r*d-o*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,r=e._y,o=e._z,c=e._w,u=this.dot(e);u<0&&(i=-i,r=-r,o=-o,c=-c,u=-u);let d=1-t;if(u<.9995){let h=Math.acos(u),v=Math.sin(h);d=Math.sin(d*h)/v,t=Math.sin(t*h)/v,this._x=this._x*d+i*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,c=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*c,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*c,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*c,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*r-u*i),v=2*(u*t-o*r),_=2*(o*i-c*t);return this.x=t+d*h+c*_-u*v,this.y=i+d*v+u*h-o*_,this.z=r+d*_+o*v-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,c=t.x,u=t.y,d=t.z;return this.x=r*d-o*u,this.y=o*c-i*d,this.z=i*u-r*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new W,gd=new Pi,mt=class s{constructor(e,t,i,r,o,c,u,d,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,c,u,d,h)}set(e,t,i,r,o,c,u,d,h){let v=this.elements;return v[0]=e,v[1]=r,v[2]=u,v[3]=t,v[4]=o,v[5]=d,v[6]=i,v[7]=c,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,c=i[0],u=i[3],d=i[6],h=i[1],v=i[4],_=i[7],g=i[2],m=i[5],S=i[8],E=r[0],x=r[3],b=r[6],L=r[1],D=r[4],N=r[7],B=r[2],U=r[5],k=r[8];return o[0]=c*E+u*L+d*B,o[3]=c*x+u*D+d*U,o[6]=c*b+u*N+d*k,o[1]=h*E+v*L+_*B,o[4]=h*x+v*D+_*U,o[7]=h*b+v*N+_*k,o[2]=g*E+m*L+S*B,o[5]=g*x+m*D+S*U,o[8]=g*b+m*N+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8];return t*c*v-t*u*h-i*o*v+i*u*d+r*o*h-r*c*d}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8],_=v*c-u*h,g=u*d-v*o,m=h*o-c*d,S=t*_+i*g+r*m;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(r*h-v*i)*E,e[2]=(u*i-r*c)*E,e[3]=g*E,e[4]=(v*t-r*d)*E,e[5]=(r*o-u*t)*E,e[6]=m*E,e[7]=(i*d-h*t)*E,e[8]=(c*t-i*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,c,u){let d=Math.cos(o),h=Math.sin(o);return this.set(i*d,i*h,-i*(d*c+h*u)+c+e,-r*h,r*d,-r*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gu.makeScale(e,t)),this}rotate(e){return this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new mt,vd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let s={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Ot&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ot&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ni?Zr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,c){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ws]:{primaries:e,whitePoint:i,transfer:Zr,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Rt=Tm();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ys,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ys===void 0&&(Ys=$r("canvas")),Ys.width=e.width,Ys.height=e.height;let r=Ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let c=0;c<o.length;c++)o[c]=Ei(o[c]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let c=0,u=r.length;c<u;c++)r[c].isDataTexture?o.push(vu(r[c].image)):o.push(vu(r[c]))}else o=vu(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function vu(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var wm=0,_u=new W,An=class s extends Ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=si,r=si,o=Fn,c=rs,u=Gn,d=Qn,h=s.DEFAULT_ANISOTROPY,v=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ca(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ih;An.DEFAULT_ANISOTROPY=1;var Ft=class s{constructor(e=0,t=0,i=0,r=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*r+c[12]*o,this.y=c[1]*t+c[5]*i+c[9]*r+c[13]*o,this.z=c[2]*t+c[6]*i+c[10]*r+c[14]*o,this.w=c[3]*t+c[7]*i+c[11]*r+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,d=e.elements,h=d[0],v=d[4],_=d[8],g=d[1],m=d[5],S=d[9],E=d[2],x=d[6],b=d[10];if(Math.abs(v-g)<.01&&Math.abs(_-E)<.01&&Math.abs(S-x)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+E)<.1&&Math.abs(S+x)<.1&&Math.abs(h+m+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(h+1)/2,N=(m+1)/2,B=(b+1)/2,U=(v+g)/4,k=(_+E)/4,q=(S+x)/4;return D>N&&D>B?D<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(D),r=U/i,o=k/i):N>B?N<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(N),i=U/r,o=q/r):B<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(B),i=k/o,r=q/o),this.set(i,r,o,t),this}let L=Math.sqrt((x-S)*(x-S)+(_-E)*(_-E)+(g-v)*(g-v));return Math.abs(L)<.001&&(L=1),this.x=(x-S)/L,this.y=(_-E)/L,this.z=(g-v)/L,this.w=Math.acos((h+m+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},o=new An(r);this.textures=[];let c=i.count;for(let u=0;u<c;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Xo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kr=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Xn):Xn.fromBufferAttribute(o,c),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let r=e.children;for(let o=0,c=r.length;o<c;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),mo.subVectors(this.max,Or),Zs.subVectors(e.a,Or),Js.subVectors(e.b,Or),$s.subVectors(e.c,Or),Hi.subVectors(Js,Zs),Wi.subVectors($s,Js),ys.subVectors(Zs,$s);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ys.z,ys.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ys.z,0,-ys.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ys.y,ys.x,0];return!yu(t,Zs,Js,$s,mo)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,Zs,Js,$s,mo))?!1:(xo.crossVectors(Hi,Wi),t=[xo.x,xo.y,xo.z],yu(t,Zs,Js,$s,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new W,new W,new W,new W,new W,new W,new W,new W],Xn=new W,po=new oi,Zs=new W,Js=new W,$s=new W,Hi=new W,Wi=new W,ys=new W,Or=new W,mo=new W,xo=new W,bs=new W;function yu(s,e,t,i,r){for(let o=0,c=s.length-3;o<=c;o+=3){bs.fromArray(s,o);let u=r.x*Math.abs(bs.x)+r.y*Math.abs(bs.y)+r.z*Math.abs(bs.z),d=e.dot(bs),h=t.dot(bs),v=i.dot(bs);if(Math.max(-Math.max(d,h,v),Math.min(d,h,v))>u)return!1}return!0}var Em=new oi,zr=new W,bu=new W,ci=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Em.setFromPoints(e).getCenter(i);let r=0;for(let o=0,c=e.length;o<c;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(bu)),this.expandByPoint(zr.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new W,Mu=new W,go=new W,qi=new W,Su=new W,vo=new W,Tu=new W,hr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Mu.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Mu);let o=e.distanceTo(t)*.5,c=-this.direction.dot(go),u=qi.dot(this.direction),d=-qi.dot(go),h=qi.lengthSq(),v=Math.abs(1-c*c),_,g,m,S;if(v>0)if(_=c*d-u,g=c*u-d,S=o*v,_>=0)if(g>=-S)if(g<=S){let E=1/v;_*=E,g*=E,m=_*(_+c*g+2*u)+g*(c*_+g+2*d)+h}else g=o,_=Math.max(0,-(c*g+u)),m=-_*_+g*(g+2*d)+h;else g=-o,_=Math.max(0,-(c*g+u)),m=-_*_+g*(g+2*d)+h;else g<=-S?(_=Math.max(0,-(-c*o+u)),g=_>0?-o:Math.min(Math.max(-o,-d),o),m=-_*_+g*(g+2*d)+h):g<=S?(_=0,g=Math.min(Math.max(-o,-d),o),m=g*(g+2*d)+h):(_=Math.max(0,-(c*o+u)),g=_>0?o:Math.min(Math.max(-o,-d),o),m=-_*_+g*(g+2*d)+h);else g=c>0?-o:o,_=Math.max(0,-(c*g+u)),m=-_*_+g*(g+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(Mu).addScaledVector(go,g),m}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),r=Si.dot(Si)-i*i,o=e.radius*e.radius;if(r>o)return null;let c=Math.sqrt(o-r),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,c,u,d,h=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),v>=0?(o=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(o=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),i>c||o>r||((o>i||isNaN(i))&&(i=o),(c<r||isNaN(r))&&(r=c),_>=0?(u=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(u=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),i>d||u>r)||((u>i||i!==i)&&(i=u),(d<r||r!==r)&&(r=d),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,r,o){Su.subVectors(t,e),vo.subVectors(i,e),Tu.crossVectors(Su,vo);let c=this.direction.dot(Tu),u;if(c>0){if(r)return null;u=1}else if(c<0)u=-1,c=-c;else return null;qi.subVectors(this.origin,e);let d=u*this.direction.dot(vo.crossVectors(qi,vo));if(d<0)return null;let h=u*this.direction.dot(Su.cross(qi));if(h<0||d+h>c)return null;let v=-u*qi.dot(Tu);return v<0?null:this.at(v/c,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class s{constructor(e,t,i,r,o,c,u,d,h,v,_,g,m,S,E,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,c,u,d,h,v,_,g,m,S,E,x)}set(e,t,i,r,o,c,u,d,h,v,_,g,m,S,E,x){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=r,b[1]=o,b[5]=c,b[9]=u,b[13]=d,b[2]=h,b[6]=v,b[10]=_,b[14]=g,b[3]=m,b[7]=S,b[11]=E,b[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ks.setFromMatrixColumn(e,0).length(),o=1/Ks.setFromMatrixColumn(e,1).length(),c=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(r),h=Math.sin(r),v=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){let g=c*v,m=c*_,S=u*v,E=u*_;t[0]=d*v,t[4]=-d*_,t[8]=h,t[1]=m+S*h,t[5]=g-E*h,t[9]=-u*d,t[2]=E-g*h,t[6]=S+m*h,t[10]=c*d}else if(e.order==="YXZ"){let g=d*v,m=d*_,S=h*v,E=h*_;t[0]=g+E*u,t[4]=S*u-m,t[8]=c*h,t[1]=c*_,t[5]=c*v,t[9]=-u,t[2]=m*u-S,t[6]=E+g*u,t[10]=c*d}else if(e.order==="ZXY"){let g=d*v,m=d*_,S=h*v,E=h*_;t[0]=g-E*u,t[4]=-c*_,t[8]=S+m*u,t[1]=m+S*u,t[5]=c*v,t[9]=E-g*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){let g=c*v,m=c*_,S=u*v,E=u*_;t[0]=d*v,t[4]=S*h-m,t[8]=g*h+E,t[1]=d*_,t[5]=E*h+g,t[9]=m*h-S,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){let g=c*d,m=c*h,S=u*d,E=u*h;t[0]=d*v,t[4]=E-g*_,t[8]=S*_+m,t[1]=_,t[5]=c*v,t[9]=-u*v,t[2]=-h*v,t[6]=m*_+S,t[10]=g-E*_}else if(e.order==="XZY"){let g=c*d,m=c*h,S=u*d,E=u*h;t[0]=d*v,t[4]=-_,t[8]=h*v,t[1]=g*_+E,t[5]=c*v,t[9]=m*_-S,t[2]=S*_-m,t[6]=u*v,t[10]=E*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Rm)}lookAt(e,t,i){let r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(i,Nn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(i,Nn)),Xi.normalize(),_o.crossVectors(Nn,Xi),r[0]=Xi.x,r[4]=_o.x,r[8]=Nn.x,r[1]=Xi.y,r[5]=_o.y,r[9]=Nn.y,r[2]=Xi.z,r[6]=_o.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,c=i[0],u=i[4],d=i[8],h=i[12],v=i[1],_=i[5],g=i[9],m=i[13],S=i[2],E=i[6],x=i[10],b=i[14],L=i[3],D=i[7],N=i[11],B=i[15],U=r[0],k=r[4],q=r[8],I=r[12],C=r[1],H=r[5],j=r[9],ie=r[13],ce=r[2],me=r[6],he=r[10],we=r[14],Y=r[3],Se=r[7],Te=r[11],Ke=r[15];return o[0]=c*U+u*C+d*ce+h*Y,o[4]=c*k+u*H+d*me+h*Se,o[8]=c*q+u*j+d*he+h*Te,o[12]=c*I+u*ie+d*we+h*Ke,o[1]=v*U+_*C+g*ce+m*Y,o[5]=v*k+_*H+g*me+m*Se,o[9]=v*q+_*j+g*he+m*Te,o[13]=v*I+_*ie+g*we+m*Ke,o[2]=S*U+E*C+x*ce+b*Y,o[6]=S*k+E*H+x*me+b*Se,o[10]=S*q+E*j+x*he+b*Te,o[14]=S*I+E*ie+x*we+b*Ke,o[3]=L*U+D*C+N*ce+B*Y,o[7]=L*k+D*H+N*me+B*Se,o[11]=L*q+D*j+N*he+B*Te,o[15]=L*I+D*ie+N*we+B*Ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],c=e[1],u=e[5],d=e[9],h=e[13],v=e[2],_=e[6],g=e[10],m=e[14],S=e[3],E=e[7],x=e[11],b=e[15];return S*(+o*d*_-r*h*_-o*u*g+i*h*g+r*u*m-i*d*m)+E*(+t*d*m-t*h*g+o*c*g-r*c*m+r*h*v-o*d*v)+x*(+t*h*_-t*u*m-o*c*_+i*c*m+o*u*v-i*h*v)+b*(-r*u*v-t*d*_+t*u*g+r*c*_-i*c*g+i*d*v)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],v=e[8],_=e[9],g=e[10],m=e[11],S=e[12],E=e[13],x=e[14],b=e[15],L=_*x*h-E*g*h+E*d*m-u*x*m-_*d*b+u*g*b,D=S*g*h-v*x*h-S*d*m+c*x*m+v*d*b-c*g*b,N=v*E*h-S*_*h+S*u*m-c*E*m-v*u*b+c*_*b,B=S*_*d-v*E*d-S*u*g+c*E*g+v*u*x-c*_*x,U=t*L+i*D+r*N+o*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=L*k,e[1]=(E*g*o-_*x*o-E*r*m+i*x*m+_*r*b-i*g*b)*k,e[2]=(u*x*o-E*d*o+E*r*h-i*x*h-u*r*b+i*d*b)*k,e[3]=(_*d*o-u*g*o-_*r*h+i*g*h+u*r*m-i*d*m)*k,e[4]=D*k,e[5]=(v*x*o-S*g*o+S*r*m-t*x*m-v*r*b+t*g*b)*k,e[6]=(S*d*o-c*x*o-S*r*h+t*x*h+c*r*b-t*d*b)*k,e[7]=(c*g*o-v*d*o+v*r*h-t*g*h-c*r*m+t*d*m)*k,e[8]=N*k,e[9]=(S*_*o-v*E*o-S*i*m+t*E*m+v*i*b-t*_*b)*k,e[10]=(c*E*o-S*u*o+S*i*h-t*E*h-c*i*b+t*u*b)*k,e[11]=(v*u*o-c*_*o-v*i*h+t*_*h+c*i*m-t*u*m)*k,e[12]=B*k,e[13]=(v*E*r-S*_*r+S*i*g-t*E*g-v*i*x+t*_*x)*k,e[14]=(S*u*r-c*E*r-S*i*d+t*E*d+c*i*x-t*u*x)*k,e[15]=(c*_*r-v*u*r+v*i*d-t*_*d-c*i*g+t*u*g)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,c=e.x,u=e.y,d=e.z,h=o*c,v=o*u;return this.set(h*c+i,h*u-r*d,h*d+r*u,0,h*u+r*d,v*u+i,v*d-r*c,0,h*d-r*u,v*d+r*c,o*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,c){return this.set(1,i,o,0,e,1,c,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,c=t._y,u=t._z,d=t._w,h=o+o,v=c+c,_=u+u,g=o*h,m=o*v,S=o*_,E=c*v,x=c*_,b=u*_,L=d*h,D=d*v,N=d*_,B=i.x,U=i.y,k=i.z;return r[0]=(1-(E+b))*B,r[1]=(m+N)*B,r[2]=(S-D)*B,r[3]=0,r[4]=(m-N)*U,r[5]=(1-(g+b))*U,r[6]=(x+L)*U,r[7]=0,r[8]=(S+D)*k,r[9]=(x-L)*k,r[10]=(1-(g+E))*k,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,o=Ks.set(r[0],r[1],r[2]).length(),c=Ks.set(r[4],r[5],r[6]).length(),u=Ks.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Yn.copy(this);let h=1/o,v=1/c,_=1/u;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=v,Yn.elements[5]*=v,Yn.elements[6]*=v,Yn.elements[8]*=_,Yn.elements[9]*=_,Yn.elements[10]*=_,t.setFromRotationMatrix(Yn),i.x=o,i.y=c,i.z=u,this}makePerspective(e,t,i,r,o,c,u=Jn,d=!1){let h=this.elements,v=2*o/(t-e),_=2*o/(i-r),g=(t+e)/(t-e),m=(i+r)/(i-r),S,E;if(d)S=o/(c-o),E=c*o/(c-o);else if(u===Jn)S=-(c+o)/(c-o),E=-2*c*o/(c-o);else if(u===Jr)S=-c/(c-o),E=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=v,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,o,c,u=Jn,d=!1){let h=this.elements,v=2/(t-e),_=2/(i-r),g=-(t+e)/(t-e),m=-(i+r)/(i-r),S,E;if(d)S=1/(c-o),E=c/(c-o);else if(u===Jn)S=-2/(c-o),E=-(c+o)/(c-o);else if(u===Jr)S=-1/(c-o),E=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=v,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ks=new W,Yn=new Lt,Cm=new W(0,0,0),Rm=new W(1,1,1),Xi=new W,_o=new W,Nn=new W,yd=new Lt,bd=new Pi,$n=class s{constructor(e=0,t=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],c=r[4],u=r[8],d=r[1],h=r[5],v=r[9],_=r[2],g=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,m),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,m),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(u,m));break;case"XZY":this._z=Math.asin(-Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-v,m),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,Md=new W,Qs=new Pi,Ti=new Lt,yo=new W,Br=new W,Pm=new W,Lm=new Pi,Sd=new W(1,0,0),Td=new W(0,1,0),Ad=new W(0,0,1),wd={type:"added"},Dm={type:"removed"},js={type:"childadded",child:null},Au={type:"childremoved",child:null},jt=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new W,t=new $n,i=new Pi,r=new W(1,1,1);function o(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new mt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yo.copy(e):yo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Br,yo,this.up):Ti.lookAt(yo,Br,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),js.child=e,this.dispatchEvent(js),js.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(u=>({...u})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let d=u.shapes;if(Array.isArray(d))for(let h=0,v=d.length;h<v;h++){let _=d[h];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(o(e.materials,this.material[d]));r.material=u}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let u=0;u<this.children.length;u++)r.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let u=0;u<this.animations.length;u++){let d=this.animations[u];r.animations.push(o(e.animations,d))}}if(t){let u=c(e.geometries),d=c(e.materials),h=c(e.textures),v=c(e.images),_=c(e.shapes),g=c(e.skeletons),m=c(e.animations),S=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),v.length>0&&(i.images=v),_.length>0&&(i.shapes=_),g.length>0&&(i.skeletons=g),m.length>0&&(i.animations=m),S.length>0&&(i.nodes=S)}return i.object=r,i;function c(u){let d=[];for(let h in u){let v=u[h];delete v.metadata,d.push(v)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jt.DEFAULT_UP=new W(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new W,Ai=new W,wu=new W,wi=new W,er=new W,tr=new W,Ed=new W,Eu=new W,Cu=new W,Ru=new W,Iu=new Ft,Pu=new Ft,Lu=new Ft,Ji=class s{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Zn.subVectors(r,t),Ai.subVectors(i,t),wu.subVectors(e,t);let c=Zn.dot(Zn),u=Zn.dot(Ai),d=Zn.dot(wu),h=Ai.dot(Ai),v=Ai.dot(wu),_=c*h-u*u;if(_===0)return o.set(0,0,0),null;let g=1/_,m=(h*d-u*v)*g,S=(c*v-u*d)*g;return o.set(1-m-S,S,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,r,o,c,u,d){return this.getBarycoord(e,t,i,r,wi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,wi.x),d.addScaledVector(c,wi.y),d.addScaledVector(u,wi.z),d)}static getInterpolatedAttribute(e,t,i,r,o,c){return Iu.setScalar(0),Pu.setScalar(0),Lu.setScalar(0),Iu.fromBufferAttribute(e,t),Pu.fromBufferAttribute(e,i),Lu.fromBufferAttribute(e,r),c.setScalar(0),c.addScaledVector(Iu,o.x),c.addScaledVector(Pu,o.y),c.addScaledVector(Lu,o.z),c}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),Ai.subVectors(e,t),Zn.cross(Ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Zn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return s.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,c,u;er.subVectors(r,i),tr.subVectors(o,i),Eu.subVectors(e,i);let d=er.dot(Eu),h=tr.dot(Eu);if(d<=0&&h<=0)return t.copy(i);Cu.subVectors(e,r);let v=er.dot(Cu),_=tr.dot(Cu);if(v>=0&&_<=v)return t.copy(r);let g=d*_-v*h;if(g<=0&&d>=0&&v<=0)return c=d/(d-v),t.copy(i).addScaledVector(er,c);Ru.subVectors(e,o);let m=er.dot(Ru),S=tr.dot(Ru);if(S>=0&&m<=S)return t.copy(o);let E=m*h-d*S;if(E<=0&&h>=0&&S<=0)return u=h/(h-S),t.copy(i).addScaledVector(tr,u);let x=v*S-m*_;if(x<=0&&_-v>=0&&m-S>=0)return Ed.subVectors(o,r),u=(_-v)/(_-v+(m-S)),t.copy(r).addScaledVector(Ed,u);let b=1/(x+E+g);return c=E*b,u=g*b,t.copy(i).addScaledVector(er,c).addScaledVector(tr,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Du(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=Sm(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,c=2*i-o;this.r=Du(c,o,e+1/3),this.g=Du(c,o,e),this.b=Du(c,o,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=un){function i(o){o!==void 0&&parseFloat(o)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,c=r[1],u=r[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Rt.workingToColorSpace(_n.copy(this),e),Math.round(Mt(_n.r*255,0,255))*65536+Math.round(Mt(_n.g*255,0,255))*256+Math.round(Mt(_n.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(_n.copy(this),t);let i=_n.r,r=_n.g,o=_n.b,c=Math.max(i,r,o),u=Math.min(i,r,o),d,h,v=(u+c)/2;if(u===c)d=0,h=0;else{let _=c-u;switch(h=v<=.5?_/(c+u):_/(2-c-u),c){case i:d=(r-o)/_+(r<o?6:0);break;case r:d=(o-i)/_+2;break;case o:d=(i-r)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=v,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=un){Rt.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,r=_n.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(bo);let i=mu(Yi.h,bo.h,t),r=mu(Yi.s,bo.s,t),o=mu(Yi.l,bo.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ot;ot.NAMES=Lp;var Nm=0,li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Ri,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=ko,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bo&&(i.blendSrc=this.blendSrc),this.blendDst!==ko&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let c=[];for(let u in o){let d=o[u];delete d.metadata,c.push(d)}return c}if(t){let o=r(e.textures),c=r(e.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new W,Mo=new tt,Um=0,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),r=Rn(r,this.array),o=Rn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yu&&(e.usage=this.usage),e}},jr=class extends Jt{constructor(e,t,i){super(new Int8Array(e),t,i)}},ea=class extends Jt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var ta=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var na=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fm=0,kn=new Lt,Nu=new jt,nr=new W,Un=new oi,kr=new oi,ln=new W,Bt=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?na:ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new mt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let c=e[r];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){let u=t[o];kr.setFromBufferAttribute(u),this.morphTargetsRelative?(ln.addVectors(Un.min,kr.min),Un.expandByPoint(ln),ln.addVectors(Un.max,kr.max),Un.expandByPoint(ln)):(Un.expandByPoint(kr.min),Un.expandByPoint(kr.max))}Un.getCenter(i);let r=0;for(let o=0,c=e.count;o<c;o++)ln.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let o=0,c=t.length;o<c;o++){let u=t[o],d=this.morphTargetsRelative;for(let h=0,v=u.count;h<v;h++)ln.fromBufferAttribute(u,h),d&&(nr.fromBufferAttribute(e,h),ln.add(nr)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let c=this.getAttribute("tangent"),u=[],d=[];for(let q=0;q<i.count;q++)u[q]=new W,d[q]=new W;let h=new W,v=new W,_=new W,g=new tt,m=new tt,S=new tt,E=new W,x=new W;function b(q,I,C){h.fromBufferAttribute(i,q),v.fromBufferAttribute(i,I),_.fromBufferAttribute(i,C),g.fromBufferAttribute(o,q),m.fromBufferAttribute(o,I),S.fromBufferAttribute(o,C),v.sub(h),_.sub(h),m.sub(g),S.sub(g);let H=1/(m.x*S.y-S.x*m.y);isFinite(H)&&(E.copy(v).multiplyScalar(S.y).addScaledVector(_,-m.y).multiplyScalar(H),x.copy(_).multiplyScalar(m.x).addScaledVector(v,-S.x).multiplyScalar(H),u[q].add(E),u[I].add(E),u[C].add(E),d[q].add(x),d[I].add(x),d[C].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let q=0,I=L.length;q<I;++q){let C=L[q],H=C.start,j=C.count;for(let ie=H,ce=H+j;ie<ce;ie+=3)b(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}let D=new W,N=new W,B=new W,U=new W;function k(q){B.fromBufferAttribute(r,q),U.copy(B);let I=u[q];D.copy(I),D.sub(B.multiplyScalar(B.dot(I))).normalize(),N.crossVectors(U,I);let H=N.dot(d[q])<0?-1:1;c.setXYZW(q,D.x,D.y,D.z,H)}for(let q=0,I=L.length;q<I;++q){let C=L[q],H=C.start,j=C.count;for(let ie=H,ce=H+j;ie<ce;ie+=3)k(e.getX(ie+0)),k(e.getX(ie+1)),k(e.getX(ie+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,m=i.count;g<m;g++)i.setXYZ(g,0,0,0);let r=new W,o=new W,c=new W,u=new W,d=new W,h=new W,v=new W,_=new W;if(e)for(let g=0,m=e.count;g<m;g+=3){let S=e.getX(g+0),E=e.getX(g+1),x=e.getX(g+2);r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,E),c.fromBufferAttribute(t,x),v.subVectors(c,o),_.subVectors(r,o),v.cross(_),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),u.add(v),d.add(v),h.add(v),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let g=0,m=t.count;g<m;g+=3)r.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,o),_.subVectors(r,o),v.cross(_),i.setXYZ(g+0,v.x,v.y,v.z),i.setXYZ(g+1,v.x,v.y,v.z),i.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(u,d){let h=u.array,v=u.itemSize,_=u.normalized,g=new h.constructor(d.length*v),m=0,S=0;for(let E=0,x=d.length;E<x;E++){u.isInterleavedBufferAttribute?m=d[E]*u.data.stride+u.offset:m=d[E]*v;for(let b=0;b<v;b++)g[S++]=h[m++]}return new Jt(g,v,_)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,r=this.attributes;for(let u in r){let d=r[u],h=e(d,i);t.setAttribute(u,h)}let o=this.morphAttributes;for(let u in o){let d=[],h=o[u];for(let v=0,_=h.length;v<_;v++){let g=h[v],m=e(g,i);d.push(m)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let u=0,d=c.length;u<d;u++){let h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let d in i){let h=i[d];e.data.attributes[d]=h.toJSON(e.data)}let r={},o=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],v=[];for(let _=0,g=h.length;_<g;_++){let m=h[_];v.push(m.toJSON(e.data))}v.length>0&&(r[d]=v,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let v=r[h];this.setAttribute(h,v.clone(t))}let o=e.morphAttributes;for(let h in o){let v=[],_=o[h];for(let g=0,m=_.length;g<m;g++)v.push(_[g].clone(t));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let h=0,v=c.length;h<v;h++){let _=c[h];this.addGroup(_.start,_.count,_.materialIndex)}let u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new Lt,Ms=new hr,So=new ci,Rd=new W,To=new W,Ao=new W,wo=new W,Uu=new W,Eo=new W,Id=new W,Co=new W,dt=class extends jt{constructor(e=new Bt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=r.length;o<c;o++){let u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let u=this.morphTargetInfluences;if(o&&u){Eo.set(0,0,0);for(let d=0,h=o.length;d<h;d++){let v=u[d],_=o[d];v!==0&&(Uu.fromBufferAttribute(_,e),c?Eo.addScaledVector(Uu,v):Eo.addScaledVector(Uu.sub(t),v))}t.add(Eo)}return t}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(o),Ms.copy(e.ray).recast(e.near),!(So.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(So,Rd)===null||Ms.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Cd.copy(o).invert(),Ms.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let r,o=this.geometry,c=this.material,u=o.index,d=o.attributes.position,h=o.attributes.uv,v=o.attributes.uv1,_=o.attributes.normal,g=o.groups,m=o.drawRange;if(u!==null)if(Array.isArray(c))for(let S=0,E=g.length;S<E;S++){let x=g[S],b=c[x.materialIndex],L=Math.max(x.start,m.start),D=Math.min(u.count,Math.min(x.start+x.count,m.start+m.count));for(let N=L,B=D;N<B;N+=3){let U=u.getX(N),k=u.getX(N+1),q=u.getX(N+2);r=Ro(this,b,e,i,h,v,_,U,k,q),r&&(r.faceIndex=Math.floor(N/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let S=Math.max(0,m.start),E=Math.min(u.count,m.start+m.count);for(let x=S,b=E;x<b;x+=3){let L=u.getX(x),D=u.getX(x+1),N=u.getX(x+2);r=Ro(this,c,e,i,h,v,_,L,D,N),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(c))for(let S=0,E=g.length;S<E;S++){let x=g[S],b=c[x.materialIndex],L=Math.max(x.start,m.start),D=Math.min(d.count,Math.min(x.start+x.count,m.start+m.count));for(let N=L,B=D;N<B;N+=3){let U=N,k=N+1,q=N+2;r=Ro(this,b,e,i,h,v,_,U,k,q),r&&(r.faceIndex=Math.floor(N/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let S=Math.max(0,m.start),E=Math.min(d.count,m.start+m.count);for(let x=S,b=E;x<b;x+=3){let L=x,D=x+1,N=x+2;r=Ro(this,c,e,i,h,v,_,L,D,N),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Om(s,e,t,i,r,o,c,u){let d;if(e.side===mn?d=i.intersectTriangle(c,o,r,!0,u):d=i.intersectTriangle(r,o,c,e.side===Ci,u),d===null)return null;Co.copy(u),Co.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Co);return h<t.near||h>t.far?null:{distance:h,point:Co.clone(),object:s}}function Ro(s,e,t,i,r,o,c,u,d,h){s.getVertexPosition(u,To),s.getVertexPosition(d,Ao),s.getVertexPosition(h,wo);let v=Om(s,e,t,i,To,Ao,wo,Id);if(v){let _=new W;Ji.getBarycoord(Id,To,Ao,wo,_),r&&(v.uv=Ji.getInterpolatedAttribute(r,u,d,h,_,new tt)),o&&(v.uv1=Ji.getInterpolatedAttribute(o,u,d,h,_,new tt)),c&&(v.normal=Ji.getInterpolatedAttribute(c,u,d,h,_,new W),v.normal.dot(i.direction)>0&&v.normal.multiplyScalar(-1));let g={a:u,b:d,c:h,normal:new W,materialIndex:0};Ji.getNormal(To,Ao,wo,g.normal),v.face=g,v.barycoord=_}return v}var Ki=class s extends Bt{constructor(e=1,t=1,i=1,r=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:c};let u=this;r=Math.floor(r),o=Math.floor(o),c=Math.floor(c);let d=[],h=[],v=[],_=[],g=0,m=0;S("z","y","x",-1,-1,i,t,e,c,o,0),S("z","y","x",1,-1,i,t,-e,c,o,1),S("x","z","y",1,1,e,i,t,r,c,2),S("x","z","y",1,-1,e,i,-t,r,c,3),S("x","y","z",1,-1,e,t,i,r,o,4),S("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(_,2));function S(E,x,b,L,D,N,B,U,k,q,I){let C=N/k,H=B/q,j=N/2,ie=B/2,ce=U/2,me=k+1,he=q+1,we=0,Y=0,Se=new W;for(let Te=0;Te<he;Te++){let Ke=Te*H-ie;for(let ht=0;ht<me;ht++){let Q=ht*C-j;Se[E]=Q*L,Se[x]=Ke*D,Se[b]=ce,h.push(Se.x,Se.y,Se.z),Se[E]=0,Se[x]=0,Se[b]=U>0?1:-1,v.push(Se.x,Se.y,Se.z),_.push(ht/k),_.push(1-Te/q),we+=1}}for(let Te=0;Te<q;Te++)for(let Ke=0;Ke<k;Ke++){let ht=g+Ke+me*Te,Q=g+Ke+me*(Te+1),pe=g+(Ke+1)+me*(Te+1),Re=g+(Ke+1)+me*Te;d.push(ht,Q,Re),d.push(Q,pe,Re),Y+=6}u.addGroup(m,Y,I),m+=Y,g+=we}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let i=Ns(s[t]);for(let r in i)e[r]=i[r]}return e}function zm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Dp={clone:Ns,merge:yn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let c=this.uniforms[r].value;c&&c.isTexture?t.uniforms[r]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[r]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[r]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[r]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[r]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[r]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[r]={type:"m4",value:c.toArray()}:t.uniforms[r]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ia=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new W,Pd=new tt,Ld=new tt,pn=class extends ia{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,i,r,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,c=this.view;if(this.view!==null&&this.view.enabled){let d=c.fullWidth,h=c.fullHeight;o+=c.offsetX*r/d,t-=c.offsetY*i/h,r*=c.width/d,i*=c.height/h}let u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Zo=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new pn(ir,sr,e,t);o.layers=this.layers,this.add(o);let c=new pn(ir,sr,e,t);c.layers=this.layers,this.add(c);let u=new pn(ir,sr,e,t);u.layers=this.layers,this.add(u);let d=new pn(ir,sr,e,t);d.layers=this.layers,this.add(d);let h=new pn(ir,sr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,c,u,d]=t;for(let h of t)this.remove(h);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,c,u,d,h,v]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,c),e.setRenderTarget(i,2,r),e.render(t,u),e.setRenderTarget(i,3,r),e.render(t,d),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,r),e.render(t,v),e.setRenderTarget(_,g,m),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}},sa=class extends An{constructor(e=[],t=Ps,i,r,o,c,u,d,h,v){super(e,t,i,r,o,c,u,d,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),o=new Pn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:hi});o.uniforms.tEquirect.value=t;let c=new dt(r,o),u=t.minFilter;return t.minFilter===rs&&(t.minFilter=Fn),new Zo(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,r);e.setRenderTarget(o)}},ri=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,c=null,u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(let E of e.hand.values()){let x=t.getJointPose(E,i),b=this._getHandJoint(h,E);x!==null&&(b.matrix.fromArray(x.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=x.radius),b.visible=x!==null}let v=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=v.position.distanceTo(_.position),m=.02,S=.005;h.inputState.pinching&&g>m+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=m-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return u!==null&&(u.visible=r!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ra=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var aa=class extends An{constructor(e=null,t=1,i=1,r,o,c,u,d,h=In,v=In,_,g){super(null,c,u,d,h,v,r,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends Jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Lt,Dd=new Lt,Io=[],Nd=new oi,Gm=new Lt,Vr=new dt,Gr=new ci,pr=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),Nd.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),Gr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,c=e*o+1;for(let u=0;u<i.length;u++)i[u]=r[c+u]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,rr),Dd.multiplyMatrices(i,rr),Vr.matrixWorld=Dd,Vr.raycast(e,Io);for(let c=0,u=Io.length;c<u;c++){let d=Io[c];d.instanceId=o,d.object=this,t.push(d)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(r*this.count),r,this.count,Fc,jn));let o=this.morphTexture.source.data.data,c=0;for(let h=0;h<i.length;h++)c+=i[h];let u=this.geometry.morphTargetsRelative?1:1-c,d=r*e;o[d]=u,o.set(i,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fu=new W,Hm=new W,Wm=new mt,ii=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fu.subVectors(i,t).cross(Hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(Fu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new ci,qm=new tt(.5,.5),Po=new W,mr=class{constructor(e=new ii,t=new ii,i=new ii,r=new ii,o=new ii,c=new ii){this.planes=[e,t,i,r,o,c]}set(e,t,i,r,o,c){let u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(r),u[4].copy(o),u[5].copy(c),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){let r=this.planes,o=e.elements,c=o[0],u=o[1],d=o[2],h=o[3],v=o[4],_=o[5],g=o[6],m=o[7],S=o[8],E=o[9],x=o[10],b=o[11],L=o[12],D=o[13],N=o[14],B=o[15];if(r[0].setComponents(h-c,m-v,b-S,B-L).normalize(),r[1].setComponents(h+c,m+v,b+S,B+L).normalize(),r[2].setComponents(h+u,m+_,b+E,B+D).normalize(),r[3].setComponents(h-u,m-_,b-E,B-D).normalize(),i)r[4].setComponents(d,g,x,N).normalize(),r[5].setComponents(h-d,m-g,b-x,B-N).normalize();else if(r[4].setComponents(h-d,m-g,b-x,B-N).normalize(),t===Jn)r[5].setComponents(h+d,m+g,b+x,B+N).normalize();else if(t===Jr)r[5].setComponents(d,g,x,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=qm.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Po.x=r.normal.x>0?e.max.x:e.min.x,Po.y=r.normal.y>0?e.max.y:e.min.y,Po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new W,Ko=new W,Ud=new Lt,Hr=new hr,Lo=new ci,Ou=new W,Fd=new W,Qo=class extends jt{constructor(e=new Bt,t=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)$o.fromBufferAttribute(t,r-1),Ko.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=$o.distanceTo(Ko);e.setAttribute("lineDistance",new ft(i,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=o,e.ray.intersectsSphere(Lo)===!1)return;Ud.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(Ud);let u=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,h=this.isLineSegments?2:1,v=i.index,g=i.attributes.position;if(v!==null){let m=Math.max(0,c.start),S=Math.min(v.count,c.start+c.count);for(let E=m,x=S-1;E<x;E+=h){let b=v.getX(E),L=v.getX(E+1),D=Do(this,e,Hr,d,b,L,E);D&&t.push(D)}if(this.isLineLoop){let E=v.getX(S-1),x=v.getX(m),b=Do(this,e,Hr,d,E,x,S-1);b&&t.push(b)}}else{let m=Math.max(0,c.start),S=Math.min(g.count,c.start+c.count);for(let E=m,x=S-1;E<x;E+=h){let b=Do(this,e,Hr,d,E,E+1,E);b&&t.push(b)}if(this.isLineLoop){let E=Do(this,e,Hr,d,S-1,m,S-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=r.length;o<c;o++){let u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}};function Do(s,e,t,i,r,o,c){let u=s.geometry.attributes.position;if($o.fromBufferAttribute(u,r),Ko.fromBufferAttribute(u,o),t.distanceSqToSegment($o,Ko,Ou,Fd)>i)return;Ou.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Ou);if(!(h<e.near||h>e.far))return{distance:h,point:Fd.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}var Od=new W,zd=new W,ca=class extends Qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)Od.fromBufferAttribute(t,r),zd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Od.distanceTo(zd);e.setAttribute("lineDistance",new ft(i,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jo=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bd=new Lt,Zu=new hr,No=new ci,Uo=new W,la=class extends jt{constructor(e=new Bt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),No.radius+=o,e.ray.intersectsSphere(No)===!1)return;Bd.copy(r).invert(),Zu.copy(e.ray).applyMatrix4(Bd);let u=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,h=i.index,_=i.attributes.position;if(h!==null){let g=Math.max(0,c.start),m=Math.min(h.count,c.start+c.count);for(let S=g,E=m;S<E;S++){let x=h.getX(S);Uo.fromBufferAttribute(_,x),kd(Uo,x,d,r,e,t,this)}}else{let g=Math.max(0,c.start),m=Math.min(_.count,c.start+c.count);for(let S=g,E=m;S<E;S++)Uo.fromBufferAttribute(_,S),kd(Uo,S,d,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=r.length;o<c;o++){let u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}};function kd(s,e,t,i,r,o,c){let u=Zu.distanceSqToPoint(s);if(u<t){let d=new W;Zu.closestPointToPoint(s,d),d.applyMatrix4(i);let h=r.ray.origin.distanceTo(d);if(h<r.near||h>r.far)return;o.push({distance:h,distanceToRay:Math.sqrt(u),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}var Qi=class extends An{constructor(e,t,i,r,o,c,u,d,h){super(e,t,i,r,o,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends An{constructor(e,t,i=as,r,o,c,u=In,d=In,h,v=or,_=1){if(v!==or&&v!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:_};super(g,r,o,c,u,d,v,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ha=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fa=class s extends Bt{constructor(e=1,t=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let c=[],u=[],d=[],h=[],v=t/2,_=Math.PI/2*e,g=t,m=2*_+g,S=i*2+o,E=r+1,x=new W,b=new W;for(let L=0;L<=S;L++){let D=0,N=0,B=0,U=0;if(L<=i){let I=L/i,C=I*Math.PI/2;N=-v-e*Math.cos(C),B=e*Math.sin(C),U=-e*Math.cos(C),D=I*_}else if(L<=i+o){let I=(L-i)/o;N=-v+I*t,B=e,U=0,D=_+I*g}else{let I=(L-i-o)/i,C=I*Math.PI/2;N=v+e*Math.sin(C),B=e*Math.cos(C),U=e*Math.sin(C),D=_+g+I*_}let k=Math.max(0,Math.min(1,D/m)),q=0;L===0?q=.5/r:L===S&&(q=-.5/r);for(let I=0;I<=r;I++){let C=I/r,H=C*Math.PI*2,j=Math.sin(H),ie=Math.cos(H);b.x=-B*ie,b.y=N,b.z=B*j,u.push(b.x,b.y,b.z),x.set(-B*ie,U,B*j),x.normalize(),d.push(x.x,x.y,x.z),h.push(C+q,k)}if(L>0){let I=(L-1)*E;for(let C=0;C<r;C++){let H=I+C,j=I+C+1,ie=L*E+C,ce=L*E+C+1;c.push(H,j,ie),c.push(j,ce,ie)}}}this.setIndex(c),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},da=class s extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let o=[],c=[],u=[],d=[],h=new W,v=new tt;c.push(0,0,0),u.push(0,0,1),d.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){let m=i+_/t*r;h.x=e*Math.cos(m),h.y=e*Math.sin(m),c.push(h.x,h.y,h.z),u.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,d.push(v.x,v.y)}for(let _=1;_<=t;_++)o.push(_,_+1,0);this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Es=class s extends Bt{constructor(e=1,t=1,i=1,r=32,o=1,c=!1,u=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:d};let h=this;r=Math.floor(r),o=Math.floor(o);let v=[],_=[],g=[],m=[],S=0,E=[],x=i/2,b=0;L(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2));function L(){let N=new W,B=new W,U=0,k=(t-e)/i;for(let q=0;q<=o;q++){let I=[],C=q/o,H=C*(t-e)+e;for(let j=0;j<=r;j++){let ie=j/r,ce=ie*d+u,me=Math.sin(ce),he=Math.cos(ce);B.x=H*me,B.y=-C*i+x,B.z=H*he,_.push(B.x,B.y,B.z),N.set(me,k,he).normalize(),g.push(N.x,N.y,N.z),m.push(ie,1-C),I.push(S++)}E.push(I)}for(let q=0;q<r;q++)for(let I=0;I<o;I++){let C=E[I][q],H=E[I+1][q],j=E[I+1][q+1],ie=E[I][q+1];(e>0||I!==0)&&(v.push(C,H,ie),U+=3),(t>0||I!==o-1)&&(v.push(H,j,ie),U+=3)}h.addGroup(b,U,0),b+=U}function D(N){let B=S,U=new tt,k=new W,q=0,I=N===!0?e:t,C=N===!0?1:-1;for(let j=1;j<=r;j++)_.push(0,x*C,0),g.push(0,C,0),m.push(.5,.5),S++;let H=S;for(let j=0;j<=r;j++){let ce=j/r*d+u,me=Math.cos(ce),he=Math.sin(ce);k.x=I*he,k.y=x*C,k.z=I*me,_.push(k.x,k.y,k.z),g.push(0,C,0),U.x=me*.5+.5,U.y=he*.5*C+.5,m.push(U.x,U.y),S++}for(let j=0;j<r;j++){let ie=B+j,ce=H+j;N===!0?v.push(ce,ce+1,ie):v.push(ce+1,ce,ie),q+=3}h.addGroup(b,q,N===!0?1:2),b+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ji=class s extends Es{constructor(e=1,t=1,i=32,r=1,o=!1,c=0,u=Math.PI*2){super(0,e,t,i,r,o,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:u}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ec=class s extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],c=[];u(r),h(i),v(),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(o.slice(),3)),this.setAttribute("uv",new ft(c,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function u(L){let D=new W,N=new W,B=new W;for(let U=0;U<t.length;U+=3)m(t[U+0],D),m(t[U+1],N),m(t[U+2],B),d(D,N,B,L)}function d(L,D,N,B){let U=B+1,k=[];for(let q=0;q<=U;q++){k[q]=[];let I=L.clone().lerp(N,q/U),C=D.clone().lerp(N,q/U),H=U-q;for(let j=0;j<=H;j++)j===0&&q===U?k[q][j]=I:k[q][j]=I.clone().lerp(C,j/H)}for(let q=0;q<U;q++)for(let I=0;I<2*(U-q)-1;I++){let C=Math.floor(I/2);I%2===0?(g(k[q][C+1]),g(k[q+1][C]),g(k[q][C])):(g(k[q][C+1]),g(k[q+1][C+1]),g(k[q+1][C]))}}function h(L){let D=new W;for(let N=0;N<o.length;N+=3)D.x=o[N+0],D.y=o[N+1],D.z=o[N+2],D.normalize().multiplyScalar(L),o[N+0]=D.x,o[N+1]=D.y,o[N+2]=D.z}function v(){let L=new W;for(let D=0;D<o.length;D+=3){L.x=o[D+0],L.y=o[D+1],L.z=o[D+2];let N=x(L)/2/Math.PI+.5,B=b(L)/Math.PI+.5;c.push(N,1-B)}S(),_()}function _(){for(let L=0;L<c.length;L+=6){let D=c[L+0],N=c[L+2],B=c[L+4],U=Math.max(D,N,B),k=Math.min(D,N,B);U>.9&&k<.1&&(D<.2&&(c[L+0]+=1),N<.2&&(c[L+2]+=1),B<.2&&(c[L+4]+=1))}}function g(L){o.push(L.x,L.y,L.z)}function m(L,D){let N=L*3;D.x=e[N+0],D.y=e[N+1],D.z=e[N+2]}function S(){let L=new W,D=new W,N=new W,B=new W,U=new tt,k=new tt,q=new tt;for(let I=0,C=0;I<o.length;I+=9,C+=6){L.set(o[I+0],o[I+1],o[I+2]),D.set(o[I+3],o[I+4],o[I+5]),N.set(o[I+6],o[I+7],o[I+8]),U.set(c[C+0],c[C+1]),k.set(c[C+2],c[C+3]),q.set(c[C+4],c[C+5]),B.copy(L).add(D).add(N).divideScalar(3);let H=x(B);E(U,C+0,L,H),E(k,C+2,D,H),E(q,C+4,N,H)}}function E(L,D,N,B){B<0&&L.x===1&&(c[D]=L.x-1),N.x===0&&N.z===0&&(c[D]=B/2/Math.PI+.5)}function x(L){return Math.atan2(L.z,-L.x)}function b(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let c=1;c<=e;c++)i=this.getPoint(c/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,c;t?c=t:c=e*i[o-1];let u=0,d=o-1,h;for(;u<=d;)if(r=Math.floor(u+(d-u)/2),h=i[r]-c,h<0)u=r+1;else if(h>0)d=r-1;else{d=r;break}if(r=d,i[r]===c)return r/(o-1);let v=i[r],g=i[r+1]-v,m=(c-v)/g;return(r+m)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let c=this.getPoint(r),u=this.getPoint(o),d=t||(c.isVector2?new tt:new W);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,r=[],o=[],c=[],u=new W,d=new Lt;for(let m=0;m<=e;m++){let S=m/e;r[m]=this.getTangentAt(S,new W)}o[0]=new W,c[0]=new W;let h=Number.MAX_VALUE,v=Math.abs(r[0].x),_=Math.abs(r[0].y),g=Math.abs(r[0].z);v<=h&&(h=v,i.set(1,0,0)),_<=h&&(h=_,i.set(0,1,0)),g<=h&&i.set(0,0,1),u.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],u),c[0].crossVectors(r[0],o[0]);for(let m=1;m<=e;m++){if(o[m]=o[m-1].clone(),c[m]=c[m-1].clone(),u.crossVectors(r[m-1],r[m]),u.length()>Number.EPSILON){u.normalize();let S=Math.acos(Mt(r[m-1].dot(r[m]),-1,1));o[m].applyMatrix4(d.makeRotationAxis(u,S))}c[m].crossVectors(r[m],o[m])}if(t===!0){let m=Math.acos(Mt(o[0].dot(o[e]),-1,1));m/=e,r[0].dot(u.crossVectors(o[0],o[e]))>0&&(m=-m);for(let S=1;S<=e;S++)o[S].applyMatrix4(d.makeRotationAxis(r[S],m*S)),c[S].crossVectors(r[S],o[S])}return{tangents:r,normals:o,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends Vn{constructor(e=0,t=0,i=1,r=1,o=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new tt){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,c=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(c?o=0:o=r),this.aClockwise===!0&&!c&&(o===r?o=-r:o=o-r);let u=this.aStartAngle+e*o,d=this.aX+this.xRadius*Math.cos(u),h=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){let v=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=d-this.aX,m=h-this.aY;d=g*v-m*_+this.aX,h=g*_+m*v+this.aY}return i.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends pa{constructor(e,t,i,r,o,c){super(e,t,i,i,r,o,c),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let s=0,e=0,t=0,i=0;function r(o,c,u,d){s=o,e=u,t=-3*o+3*c-2*u-d,i=2*o-2*c+u+d}return{initCatmullRom:function(o,c,u,d,h){r(c,u,h*(u-o),h*(d-c))},initNonuniformCatmullRom:function(o,c,u,d,h,v,_){let g=(c-o)/h-(u-o)/(h+v)+(u-c)/v,m=(u-c)/v-(d-c)/(v+_)+(d-u)/_;g*=v,m*=v,r(c,u,g,m)},calc:function(o){let c=o*o,u=c*o;return s+e*o+t*c+i*u}}}var Fo=new W,zu=new xh,Bu=new xh,ku=new xh,Li=class extends Vn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new W){let i=t,r=this.points,o=r.length,c=(o-(this.closed?0:1))*e,u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/o)+1)*o:d===0&&u===o-1&&(u=o-2,d=1);let h,v;this.closed||u>0?h=r[(u-1)%o]:(Fo.subVectors(r[0],r[1]).add(r[0]),h=Fo);let _=r[u%o],g=r[(u+1)%o];if(this.closed||u+2<o?v=r[(u+2)%o]:(Fo.subVectors(r[o-1],r[o-2]).add(r[o-1]),v=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(_),m),E=Math.pow(_.distanceToSquared(g),m),x=Math.pow(g.distanceToSquared(v),m);E<1e-4&&(E=1),S<1e-4&&(S=E),x<1e-4&&(x=E),zu.initNonuniformCatmullRom(h.x,_.x,g.x,v.x,S,E,x),Bu.initNonuniformCatmullRom(h.y,_.y,g.y,v.y,S,E,x),ku.initNonuniformCatmullRom(h.z,_.z,g.z,v.z,S,E,x)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(h.x,_.x,g.x,v.x,this.tension),Bu.initCatmullRom(h.y,_.y,g.y,v.y,this.tension),ku.initCatmullRom(h.z,_.z,g.z,v.z,this.tension));return i.set(zu.calc(d),Bu.calc(d),ku.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(s,e,t,i,r){let o=(i-e)*.5,c=(r-t)*.5,u=s*s,d=s*u;return(2*t-2*i+o+c)*d+(-3*t+3*i-2*o-c)*u+o*s+t}function Xm(s,e){let t=1-s;return t*t*e}function Ym(s,e){return 2*(1-s)*s*e}function Zm(s,e){return s*s*e}function qr(s,e,t,i){return Xm(s,e)+Ym(s,t)+Zm(s,i)}function Jm(s,e){let t=1-s;return t*t*t*e}function $m(s,e){let t=1-s;return 3*t*t*s*e}function Km(s,e){return 3*(1-s)*s*s*e}function Qm(s,e){return s*s*s*e}function Xr(s,e,t,i,r){return Jm(s,e)+$m(s,t)+Km(s,i)+Qm(s,r)}var nc=class extends Vn{constructor(e=new tt,t=new tt,i=new tt,r=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new tt){let i=t,r=this.v0,o=this.v1,c=this.v2,u=this.v3;return i.set(Xr(e,r.x,o.x,c.x,u.x),Xr(e,r.y,o.y,c.y,u.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Vn{constructor(e=new W,t=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new W){let i=t,r=this.v0,o=this.v1,c=this.v2,u=this.v3;return i.set(Xr(e,r.x,o.x,c.x,u.x),Xr(e,r.y,o.y,c.y,u.y),Xr(e,r.z,o.z,c.z,u.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends Vn{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Vn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Vn{constructor(e=new tt,t=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new tt){let i=t,r=this.v0,o=this.v1,c=this.v2;return i.set(qr(e,r.x,o.x,c.x),qr(e,r.y,o.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Vn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,r=this.v0,o=this.v1,c=this.v2;return i.set(qr(e,r.x,o.x,c.x),qr(e,r.y,o.y,c.y),qr(e,r.z,o.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let i=t,r=this.points,o=(r.length-1)*e,c=Math.floor(o),u=o-c,d=r[c===0?c:c-1],h=r[c],v=r[c>r.length-2?r.length-1:c+1],_=r[c>r.length-3?r.length-1:c+2];return i.set(Vd(u,d.x,h.x,v.x,_.x),Vd(u,d.y,h.y,v.y,_.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new tt().fromArray(r))}return this}},jm=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:Li,CubicBezierCurve:nc,CubicBezierCurve3:ic,EllipseCurve:pa,LineCurve:sc,LineCurve3:rc,QuadraticBezierCurve:ac,QuadraticBezierCurve3:ma,SplineCurve:oc});var xa=class s extends ec{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Kn=class s extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,c=t/2,u=Math.floor(i),d=Math.floor(r),h=u+1,v=d+1,_=e/u,g=t/d,m=[],S=[],E=[],x=[];for(let b=0;b<v;b++){let L=b*g-c;for(let D=0;D<h;D++){let N=D*_-o;S.push(N,-L,0),E.push(0,0,1),x.push(D/u),x.push(1-b/d)}}for(let b=0;b<d;b++)for(let L=0;L<u;L++){let D=L+h*b,N=L+h*(b+1),B=L+1+h*(b+1),U=L+1+h*b;m.push(D,N,U),m.push(N,B,U)}this.setIndex(m),this.setAttribute("position",new ft(S,3)),this.setAttribute("normal",new ft(E,3)),this.setAttribute("uv",new ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var es=class s extends Bt{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let d=Math.min(c+u,Math.PI),h=0,v=[],_=new W,g=new W,m=[],S=[],E=[],x=[];for(let b=0;b<=i;b++){let L=[],D=b/i,N=0;b===0&&c===0?N=.5/t:b===i&&d===Math.PI&&(N=-.5/t);for(let B=0;B<=t;B++){let U=B/t;_.x=-e*Math.cos(r+U*o)*Math.sin(c+D*u),_.y=e*Math.cos(c+D*u),_.z=e*Math.sin(r+U*o)*Math.sin(c+D*u),S.push(_.x,_.y,_.z),g.copy(_).normalize(),E.push(g.x,g.y,g.z),x.push(U+N,1-D),L.push(h++)}v.push(L)}for(let b=0;b<i;b++)for(let L=0;L<t;L++){let D=v[b][L+1],N=v[b][L],B=v[b+1][L],U=v[b+1][L+1];(b!==0||c>0)&&m.push(D,N,U),(b!==i-1||d<Math.PI)&&m.push(N,B,U)}this.setIndex(m),this.setAttribute("position",new ft(S,3)),this.setAttribute("normal",new ft(E,3)),this.setAttribute("uv",new ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class s extends Bt{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],h=[],v=new W,_=new W,g=new W;for(let m=0;m<=i;m++)for(let S=0;S<=r;S++){let E=S/r*o,x=m/i*Math.PI*2;_.x=(e+t*Math.cos(x))*Math.cos(E),_.y=(e+t*Math.cos(x))*Math.sin(E),_.z=t*Math.sin(x),u.push(_.x,_.y,_.z),v.x=e*Math.cos(E),v.y=e*Math.sin(E),g.subVectors(_,v).normalize(),d.push(g.x,g.y,g.z),h.push(S/r),h.push(m/i)}for(let m=1;m<=i;m++)for(let S=1;S<=r;S++){let E=(r+1)*m+S-1,x=(r+1)*(m-1)+S-1,b=(r+1)*(m-1)+S,L=(r+1)*m+S;c.push(E,x,L),c.push(x,b,L)}this.setIndex(c),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ga=class s extends Bt{constructor(e=new ma(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:o};let c=e.computeFrenetFrames(t,o);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;let u=new W,d=new W,h=new tt,v=new W,_=[],g=[],m=[],S=[];E(),this.setIndex(S),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2));function E(){for(let D=0;D<t;D++)x(D);x(o===!1?t:0),L(),b()}function x(D){v=e.getPointAt(D/t,v);let N=c.normals[D],B=c.binormals[D];for(let U=0;U<=r;U++){let k=U/r*Math.PI*2,q=Math.sin(k),I=-Math.cos(k);d.x=I*N.x+q*B.x,d.y=I*N.y+q*B.y,d.z=I*N.z+q*B.z,d.normalize(),g.push(d.x,d.y,d.z),u.x=v.x+i*d.x,u.y=v.y+i*d.y,u.z=v.z+i*d.z,_.push(u.x,u.y,u.z)}}function b(){for(let D=1;D<=t;D++)for(let N=1;N<=r;N++){let B=(r+1)*(D-1)+(N-1),U=(r+1)*D+(N-1),k=(r+1)*D+N,q=(r+1)*(D-1)+N;S.push(B,U,q),S.push(U,k,q)}}function L(){for(let D=0;D<=t;D++)for(let N=0;N<=r;N++)h.x=D/t,h.y=N/r,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new jm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var en=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cc=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ex(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Rs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],o=t[i-1];n:{e:{let c;t:{i:if(!(e<r)){for(let u=i+2;;){if(r===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(o=r,r=t[++i],e<r)break e}c=t.length;break t}if(!(e>=o)){let u=t[1];e<u&&(i=2,o=u);for(let d=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(r=o,o=t[--i-1],e>=o)break e}c=i,i=0;break t}break n}for(;i<c;){let u=i+c>>>1;e<t[u]?c=u:i=u+1}if(r=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r;for(let c=0;c!==r;++c)t[c]=i[o+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends Rs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let r=this.parameterPositions,o=e-2,c=e+1,u=r[o],d=r[c];if(u===void 0)switch(this.getSettings_().endingStart){case Wu:o=e,u=2*t-i;break;case qu:o=r.length-2,u=t+r[o]-r[o+1];break;default:o=e,u=i}if(d===void 0)switch(this.getSettings_().endingEnd){case Wu:c=e,d=2*i-t;break;case qu:c=1,d=i+r[1]-r[0];break;default:c=e-1,d=t}let h=(i-t)*.5,v=this.valueSize;this._weightPrev=h/(t-u),this._weightNext=h/(d-i),this._offsetPrev=o*v,this._offsetNext=c*v}interpolate_(e,t,i,r){let o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,h=d-u,v=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,m=this._weightNext,S=(i-t)/(r-t),E=S*S,x=E*S,b=-g*x+2*g*E-g*S,L=(1+g)*x+(-1.5-2*g)*E+(-.5+g)*S+1,D=(-1-m)*x+(1.5+m)*E+.5*S,N=m*x-m*E;for(let B=0;B!==u;++B)o[B]=b*c[v+B]+L*c[h+B]+D*c[d+B]+N*c[_+B];return o}},hc=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,h=d-u,v=(i-t)/(r-t),_=1-v;for(let g=0;g!==u;++g)o[g]=c[h+g]*_+c[d+g]*v;return o}},fc=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ut("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,o=0,c=r-1;for(;o!==r&&i[o]<e;)++o;for(;c!==-1&&i[c]>t;)--c;if(++c,o!==0||c!==r){o>=c&&(c=Math.max(c,1),o=c-1);let u=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*u,c*u)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,o=i.length;o===0&&(Tt("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==o;u++){let d=i[u];if(typeof d=="number"&&isNaN(d)){Tt("KeyframeTrack: Time is not a valid number.",this,u,d),e=!1;break}if(c!==null&&c>d){Tt("KeyframeTrack: Out of order keys.",this,u,d,c),e=!1;break}c=d}if(r!==void 0&&ex(r))for(let u=0,d=r.length;u!==d;++u){let h=r[u];if(isNaN(h)){Tt("KeyframeTrack: Value is not a valid number.",this,u,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zo,o=e.length-1,c=1;for(let u=1;u<o;++u){let d=!1,h=e[u],v=e[u+1];if(h!==v&&(u!==1||h!==e[0]))if(r)d=!0;else{let _=u*i,g=_-i,m=_+i;for(let S=0;S!==i;++S){let E=t[_+S];if(E!==t[g+S]||E!==t[m+S]){d=!0;break}}}if(d){if(u!==c){e[c]=e[u];let _=u*i,g=c*i;for(let m=0;m!==i;++m)t[g+m]=t[_+m]}++c}}if(o>0){e[c]=e[o];for(let u=o*i,d=c*i,h=0;h!==i;++h)t[d+h]=t[u+h];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ho;var ns=class extends On{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Yr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};dc.prototype.ValueTypeName="color";var pc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};pc.prototype.ValueTypeName="number";var mc=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(i-t)/(r-t),h=e*u;for(let v=h+u;h!==v;h+=4)Pi.slerpFlat(o,0,c,h-u,c,h,d);return o}},va=class extends On{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends On{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Yr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends On{constructor(e,t,i,r){super(e,t,i,r)}};xc.prototype.ValueTypeName="vector";var gc=class{constructor(e,t,i){let r=this,o=!1,c=0,u=0,d,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(v){u++,o===!1&&r.onStart!==void 0&&r.onStart(v,c,u),o=!0},this.itemEnd=function(v){c++,r.onProgress!==void 0&&r.onProgress(v,c,u),c===u&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(v){r.onError!==void 0&&r.onError(v)},this.resolveURL=function(v){return d?d(v):v},this.setURLModifier=function(v){return d=v,this},this.addHandler=function(v,_){return h.push(v,_),this},this.removeHandler=function(v){let _=h.indexOf(v);return _!==-1&&h.splice(_,2),this},this.getHandler=function(v){for(let _=0,g=h.length;_<g;_+=2){let m=h[_],S=h[_+1];if(m.global&&(m.lastIndex=0),m.test(v))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new gc,vc=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,o){i.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Vu=new Lt,Gd=new W,Hd=new W,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),Vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wd=new Lt,Wr=new W,Gu=new W,Ju=class extends _c{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Wr),Gu.copy(i.position),Gu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Gu),i.updateMatrixWorld(),r.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd,i.coordinateSystem,i.reversedDepth)}},Is=class extends _a{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ya=class extends ia{constructor(e=-1,t=1,i=1,r=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,c=i+e,u=r+t,d=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,c=o+h*this.view.width,u-=v*this.view.offsetY,d=u-v*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$u=class extends _c{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",tx=new RegExp("["+gh+"]","g"),vh="[^"+gh+"]",nx="[^"+gh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",vh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),ox=new RegExp("^"+ix+sx+rx+ax+"$"),cx=["material","materials","bones","map"],Ku=class{constructor(e,t,i){let r=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ox.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);cx.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let c=0;c<o.length;c++){let u=o[c];if(u.name===t||u.uuid===t)return u;let d=i(u.children);if(d)return d}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===h){h=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let c=e[r];if(c===void 0){let h=t.nodeName;Tt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?u=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Ku;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J3=new Float32Array(1);function _h(s,e,t,i){let r=lx(i);switch(t){case ch:return s*e;case Fc:return s*e/r.components*r.byteLength;case Oc:return s*e/r.components*r.byteLength;case zc:return s*e*2/r.components*r.byteLength;case Bc:return s*e*2/r.components*r.byteLength;case lh:return s*e*3/r.components*r.byteLength;case Gn:return s*e*4/r.components*r.byteLength;case kc:return s*e*4/r.components*r.byteLength;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(s,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(s,8)*Math.max(e,8)/2;case qc:case Xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case cl:case ll:case ul:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hl:case fl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dl:case pl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(s){switch(s){case Qn:case sh:return{byteLength:1,components:1};case gr:case rh:case Ds:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case as:case Dc:case jn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window!="undefined"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i0(){let s=null,e=!1,t=null,i=null;function r(o,c){t(o,c),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function hx(s){let e=new WeakMap;function t(u,d){let h=u.array,v=u.usage,_=h.byteLength,g=s.createBuffer();s.bindBuffer(d,g),s.bufferData(d,h,v),u.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:_}}function i(u,d,h){let v=d.array,_=d.updateRanges;if(s.bindBuffer(h,u),_.length===0)s.bufferSubData(h,0,v);else{_.sort((m,S)=>m.start-S.start);let g=0;for(let m=1;m<_.length;m++){let S=_[g],E=_[m];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++g,_[g]=E)}_.length=g+1;for(let m=0,S=_.length;m<S;m++){let E=_[m];s.bufferSubData(h,E.start*v.BYTES_PER_ELEMENT,v,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(s.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let v=e.get(u);(!v||v.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let h=e.get(u);if(h===void 0)e.set(u,t(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,u,d),h.version=u.version}}return{get:r,remove:o,update:c}}var fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,L1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,U1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
}`,O1=`#define TOON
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
}`,z1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:fx,alphahash_pars_fragment:dx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:xx,alphatest_pars_fragment:gx,aomap_fragment:vx,aomap_pars_fragment:_x,batching_pars_vertex:yx,batching_vertex:bx,begin_vertex:Mx,beginnormal_vertex:Sx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:wx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:zx,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:Vx,colorspace_fragment:Gx,colorspace_pars_fragment:Hx,envmap_fragment:Wx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Xx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:sg,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:Kx,fog_pars_fragment:Qx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:ag,lights_phong_fragment:og,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:ug,lights_fragment_begin:hg,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:gg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:bg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:wg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Ig,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:zg,opaque_fragment:Bg,packing:kg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:Qg,skinning_vertex:jg,skinnormal_vertex:e1,specularmap_fragment:t1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:a1,uv_pars_fragment:o1,uv_pars_vertex:c1,uv_vertex:l1,worldpos_vertex:u1,background_vert:h1,background_frag:f1,backgroundCube_vert:d1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:x1,depth_vert:g1,depth_frag:v1,distanceRGBA_vert:_1,distanceRGBA_frag:y1,equirect_vert:b1,equirect_frag:M1,linedashed_vert:S1,linedashed_frag:T1,meshbasic_vert:A1,meshbasic_frag:w1,meshlambert_vert:E1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:I1,meshnormal_vert:P1,meshnormal_frag:L1,meshphong_vert:D1,meshphong_frag:N1,meshphysical_vert:U1,meshphysical_frag:F1,meshtoon_vert:O1,meshtoon_frag:z1,points_vert:B1,points_frag:k1,shadow_vert:V1,shadow_frag:G1,sprite_vert:H1,sprite_frag:W1},ze={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},fi={basic:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ot(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:yn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:yn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ot(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:yn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:yn([ze.points,ze.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:yn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:yn([ze.common,ze.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:yn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:yn([ze.sprite,ze.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:yn([ze.common,ze.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:yn([ze.lights,ze.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};fi.physical={uniforms:yn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var ml={r:0,b:0,g:0},Us=new $n,q1=new Lt;function X1(s,e,t,i,r,o,c){let u=new ot(0),d=o===!0?0:1,h,v,_=null,g=0,m=null;function S(D){let N=D.isScene===!0?D.background:null;return N&&N.isTexture&&(N=(D.backgroundBlurriness>0?t:e).get(N)),N}function E(D){let N=!1,B=S(D);B===null?b(u,d):B&&B.isColor&&(b(B,1),N=!0);let U=s.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||N)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(D,N){let B=S(N);B&&(B.isCubeTexture||B.mapping===Ma)?(v===void 0&&(v=new dt(new Ki(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ns(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(U,k,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(v)),Us.copy(N.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),v.material.uniforms.envMap.value=B,v.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Us)),v.material.toneMapped=Rt.getTransfer(B.colorSpace)!==Ot,(_!==B||g!==B.version||m!==s.toneMapping)&&(v.material.needsUpdate=!0,_=B,g=B.version,m=s.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):B&&B.isTexture&&(h===void 0&&(h=new dt(new Kn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ns(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=B,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(B.colorSpace)!==Ot,B.matrixAutoUpdate===!0&&B.updateMatrix(),h.material.uniforms.uvTransform.value.copy(B.matrix),(_!==B||g!==B.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,_=B,g=B.version,m=s.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function b(D,N){D.getRGB(ml,mh(s)),i.buffers.color.setClear(ml.r,ml.g,ml.b,N,c)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(D,N=1){u.set(D),d=N,b(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,b(u,d)},render:E,addToRenderList:x,dispose:L}}function Y1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=g(null),o=r,c=!1;function u(C,H,j,ie,ce){let me=!1,he=_(ie,j,H);o!==he&&(o=he,h(o.object)),me=m(C,ie,j,ce),me&&S(C,ie,j,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(me||c)&&(c=!1,N(C,H,j,ie),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function d(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function v(C){return s.deleteVertexArray(C)}function _(C,H,j){let ie=j.wireframe===!0,ce=i[C.id];ce===void 0&&(ce={},i[C.id]=ce);let me=ce[H.id];me===void 0&&(me={},ce[H.id]=me);let he=me[ie];return he===void 0&&(he=g(d()),me[ie]=he),he}function g(C){let H=[],j=[],ie=[];for(let ce=0;ce<t;ce++)H[ce]=0,j[ce]=0,ie[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:ie,object:C,attributes:{},index:null}}function m(C,H,j,ie){let ce=o.attributes,me=H.attributes,he=0,we=j.getAttributes();for(let Y in we)if(we[Y].location>=0){let Te=ce[Y],Ke=me[Y];if(Ke===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Ke=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Ke=C.instanceColor)),Te===void 0||Te.attribute!==Ke||Ke&&Te.data!==Ke.data)return!0;he++}return o.attributesNum!==he||o.index!==ie}function S(C,H,j,ie){let ce={},me=H.attributes,he=0,we=j.getAttributes();for(let Y in we)if(we[Y].location>=0){let Te=me[Y];Te===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor));let Ke={};Ke.attribute=Te,Te&&Te.data&&(Ke.data=Te.data),ce[Y]=Ke,he++}o.attributes=ce,o.attributesNum=he,o.index=ie}function E(){let C=o.newAttributes;for(let H=0,j=C.length;H<j;H++)C[H]=0}function x(C){b(C,0)}function b(C,H){let j=o.newAttributes,ie=o.enabledAttributes,ce=o.attributeDivisors;j[C]=1,ie[C]===0&&(s.enableVertexAttribArray(C),ie[C]=1),ce[C]!==H&&(s.vertexAttribDivisor(C,H),ce[C]=H)}function L(){let C=o.newAttributes,H=o.enabledAttributes;for(let j=0,ie=H.length;j<ie;j++)H[j]!==C[j]&&(s.disableVertexAttribArray(j),H[j]=0)}function D(C,H,j,ie,ce,me,he){he===!0?s.vertexAttribIPointer(C,H,j,ce,me):s.vertexAttribPointer(C,H,j,ie,ce,me)}function N(C,H,j,ie){E();let ce=ie.attributes,me=j.getAttributes(),he=H.defaultAttributeValues;for(let we in me){let Y=me[we];if(Y.location>=0){let Se=ce[we];if(Se===void 0&&(we==="instanceMatrix"&&C.instanceMatrix&&(Se=C.instanceMatrix),we==="instanceColor"&&C.instanceColor&&(Se=C.instanceColor)),Se!==void 0){let Te=Se.normalized,Ke=Se.itemSize,ht=e.get(Se);if(ht===void 0)continue;let Q=ht.buffer,pe=ht.type,Re=ht.bytesPerElement,K=pe===s.INT||pe===s.UNSIGNED_INT||Se.gpuType===Dc;if(Se.isInterleavedBufferAttribute){let fe=Se.data,ge=fe.stride,Be=Se.offset;if(fe.isInstancedInterleavedBuffer){for(let Ue=0;Ue<Y.locationSize;Ue++)b(Y.location+Ue,fe.meshPerAttribute);C.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<Y.locationSize;Ue++)x(Y.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Ue=0;Ue<Y.locationSize;Ue++)D(Y.location+Ue,Ke/Y.locationSize,pe,Te,ge*Re,(Be+Ke/Y.locationSize*Ue)*Re,K)}else{if(Se.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)b(Y.location+fe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let fe=0;fe<Y.locationSize;fe++)x(Y.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let fe=0;fe<Y.locationSize;fe++)D(Y.location+fe,Ke/Y.locationSize,pe,Te,Ke*Re,Ke/Y.locationSize*fe*Re,K)}}else if(he!==void 0){let Te=he[we];if(Te!==void 0)switch(Te.length){case 2:s.vertexAttrib2fv(Y.location,Te);break;case 3:s.vertexAttrib3fv(Y.location,Te);break;case 4:s.vertexAttrib4fv(Y.location,Te);break;default:s.vertexAttrib1fv(Y.location,Te)}}}}L()}function B(){q();for(let C in i){let H=i[C];for(let j in H){let ie=H[j];for(let ce in ie)v(ie[ce].object),delete ie[ce];delete H[j]}delete i[C]}}function U(C){if(i[C.id]===void 0)return;let H=i[C.id];for(let j in H){let ie=H[j];for(let ce in ie)v(ie[ce].object),delete ie[ce];delete H[j]}delete i[C.id]}function k(C){for(let H in i){let j=i[H];if(j[C.id]===void 0)continue;let ie=j[C.id];for(let ce in ie)v(ie[ce].object),delete ie[ce];delete j[C.id]}}function q(){I(),c=!0,o!==r&&(o=r,h(o.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:q,resetDefaultState:I,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:k,initAttributes:E,enableAttribute:x,disableUnusedAttributes:L}}function Z1(s,e,t){let i;function r(h){i=h}function o(h,v){s.drawArrays(i,h,v),t.update(v,i,1)}function c(h,v,_){_!==0&&(s.drawArraysInstanced(i,h,v,_),t.update(v,i,_))}function u(h,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,v,0,_);let m=0;for(let S=0;S<_;S++)m+=v[S];t.update(m,i,1)}function d(h,v,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let S=0;S<h.length;S++)c(h[S],v[S],g[S]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,v,0,g,0,_);let S=0;for(let E=0;E<_;E++)S+=v[E]*g[E];t.update(S,i,1)}}this.setMode=r,this.render=o,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function J1(s,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(k){return!(k!==Gn&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(k){let q=k===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Qn&&i.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==jn&&!q)}function d(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",v=d(h);v!==h&&(ut("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);let _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=S>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:x,maxAttributes:b,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:N,vertexTextures:B,maxSamples:U}}function $1(s){let e=this,t=null,i=0,r=!1,o=!1,c=new ii,u=new mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let m=_.length!==0||g||i!==0||r;return r=g,i=_.length,m},this.beginShadows=function(){o=!0,v(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=v(_,g,0)},this.setState=function(_,g,m){let S=_.clippingPlanes,E=_.clipIntersection,x=_.clipShadows,b=s.get(_);if(!r||S===null||S.length===0||o&&!x)o?v(null):h();else{let L=o?0:i,D=L*4,N=b.clippingState||null;d.value=N,N=v(S,g,D,m);for(let B=0;B!==D;++B)N[B]=t[B];b.clippingState=N,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=L}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function v(_,g,m,S){let E=_!==null?_.length:0,x=null;if(E!==0){if(x=d.value,S!==!0||x===null){let b=m+E*4,L=g.matrixWorldInverse;u.getNormalMatrix(L),(x===null||x.length<b)&&(x=new Float32Array(b));for(let D=0,N=m;D!==E;++D,N+=4)c.copy(_[D]).applyMatrix4(L,u),c.normal.toArray(x,N),x[N+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}function K1(s){let e=new WeakMap;function t(c,u){return u===Ic?c.mapping=Ps:u===Pc&&(c.mapping=Ls),c}function i(c){if(c&&c.isTexture){let u=c.mapping;if(u===Ic||u===Pc)if(e.has(c)){let d=e.get(c).texture;return t(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let h=new Jo(d.height);return h.fromEquirectangularTexture(s,c),e.set(c,h),c.addEventListener("dispose",r),t(h.texture,c.mapping)}else return null}}return c}function r(c){let u=c.target;u.removeEventListener("dispose",r);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var os=4,Up=[.125,.215,.35,.446,.526,.582],Os=20,Q1=256,Ra=new ya,Fp=new ot,yh=null,bh=0,Mh=0,Sh=!1,j1=new W,Mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:c=256,position:u=j1}=o;yh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,r,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,bh,Mh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ds,format:Gn,colorSpace:ws,depthBuffer:!1},r=Op(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Op(e,t,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=e2(o)),this._blurMaterial=n2(o,e,t),this._ggxMaterial=t2(o,e,t)}return r}_compileMaterial(e){let t=new dt(new Bt,e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,i,r,o){let d=new pn(90,1,t,i),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,m=_.toneMapping;_.getClearColor(Fp),_.toneMapping=Di,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(r),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new Ki,new Wt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));let E=this._backgroundBox,x=E.material,b=!1,L=e.background;L?L.isColor&&(x.color.copy(L),e.background=null,b=!0):(x.color.copy(Fp),b=!0);for(let D=0;D<6;D++){let N=D%3;N===0?(d.up.set(0,h[D],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x+v[D],o.y,o.z)):N===1?(d.up.set(0,0,h[D]),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y+v[D],o.z)):(d.up.set(0,h[D],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y,o.z+v[D]));let B=this._cubeSize;yr(r,N*B,D>2?B:0,B,B),_.setRenderTarget(r),b&&_.render(E,d),_.render(e,d)}_.toneMapping=m,_.autoClear=g,e.background=L}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ps||e.mapping===Ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let o=r?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let u=o.uniforms;u.envMap.value=e;let d=this._cubeSize;yr(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(c,Ra)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,u=this._lodMeshes[i];u.material=c;let d=c.uniforms,h=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),_=Math.sqrt(h*h-v*v),g=.05+h*.95,m=_*g,{_lodMax:S}=this,E=this._sizeLods[i],x=3*E*(i>S-os?i-S+os:0),b=4*(this._cubeSize-E);d.envMap.value=e.texture,d.roughness.value=m,d.mipInt.value=S-t,yr(o,x,b,3*E,2*E),r.setRenderTarget(o),r.render(u,Ra),d.envMap.value=o.texture,d.roughness.value=0,d.mipInt.value=S-i,yr(e,x,b,3*E,2*E),r.setRenderTarget(e),r.render(u,Ra)}_blur(e,t,i,r,o){let c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,r,"latitudinal",o),this._halfBlur(c,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,c,u){let d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&Tt("blur direction must be either latitudinal or longitudinal!");let v=3,_=this._lodMeshes[r];_.material=h;let g=h.uniforms,m=this._sizeLods[i]-1,S=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Os-1),E=o/S,x=isFinite(o)?1+Math.floor(v*E):Os;x>Os&&ut(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Os}`);let b=[],L=0;for(let k=0;k<Os;++k){let q=k/E,I=Math.exp(-q*q/2);b.push(I),k===0?L+=I:k<x&&(L+=2*I)}for(let k=0;k<b.length;k++)b[k]=b[k]/L;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=b,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);let{_lodMax:D}=this;g.dTheta.value=S,g.mipInt.value=D-i;let N=this._sizeLods[r],B=3*N*(r>D-os?r-D+os:0),U=4*(this._cubeSize-N);yr(t,B,U,3*N,2*N),d.setRenderTarget(t),d.render(_,Ra)}};function e2(s){let e=[],t=[],i=[],r=s,o=s-os+1+Up.length;for(let c=0;c<o;c++){let u=Math.pow(2,r);e.push(u);let d=1/u;c>s-os?d=Up[c-s+os-1]:c===0&&(d=0),t.push(d);let h=1/(u-2),v=-h,_=1+h,g=[v,v,_,v,_,_,v,v,_,_,v,_],m=6,S=6,E=3,x=2,b=1,L=new Float32Array(E*S*m),D=new Float32Array(x*S*m),N=new Float32Array(b*S*m);for(let U=0;U<m;U++){let k=U%3*2/3-1,q=U>2?0:-1,I=[k,q,0,k+2/3,q,0,k+2/3,q+1,0,k,q,0,k+2/3,q+1,0,k,q+1,0];L.set(I,E*S*U),D.set(g,x*S*U);let C=[U,U,U,U,U,U];N.set(C,b*S*U)}let B=new Bt;B.setAttribute("position",new Jt(L,E)),B.setAttribute("uv",new Jt(D,x)),B.setAttribute("faceIndex",new Jt(N,b)),i.push(new dt(B,null)),r>os&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Op(s,e,t){let i=new ai(s,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function t2(s,e,t){return new Pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function n2(s,e,t){let i=new Float32Array(Os),r=new W(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function zp(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Bp(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function i2(s){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){let d=u.mapping,h=d===Ic||d===Pc,v=d===Ps||d===Ls;if(h||v){let _=e.get(u),g=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new Mr(s)),_=h?t.fromEquirectangular(u,_):t.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let m=u.image;return h&&m&&m.height>0||v&&m&&r(m)?(t===null&&(t=new Mr(s)),_=h?t.fromEquirectangular(u):t.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",o),_.texture):null}}}return u}function r(u){let d=0,h=6;for(let v=0;v<h;v++)u[v]!==void 0&&d++;return d===h}function o(u){let d=u.target;d.removeEventListener("dispose",o);let h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function s2(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=s.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&lr("WebGLRenderer: "+i+" extension not supported."),r}}}function r2(s,e,t,i){let r={},o=new WeakMap;function c(_){let g=_.target;g.index!==null&&e.remove(g.index);for(let S in g.attributes)e.remove(g.attributes[S]);g.removeEventListener("dispose",c),delete r[g.id];let m=o.get(g);m&&(e.remove(m),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(_,g){return r[g.id]===!0||(g.addEventListener("dispose",c),r[g.id]=!0,t.memory.geometries++),g}function d(_){let g=_.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function h(_){let g=[],m=_.index,S=_.attributes.position,E=0;if(m!==null){let L=m.array;E=m.version;for(let D=0,N=L.length;D<N;D+=3){let B=L[D+0],U=L[D+1],k=L[D+2];g.push(B,U,U,k,k,B)}}else if(S!==void 0){let L=S.array;E=S.version;for(let D=0,N=L.length/3-1;D<N;D+=3){let B=D+0,U=D+1,k=D+2;g.push(B,U,U,k,k,B)}}else return;let x=new(dh(g)?na:ta)(g,1);x.version=E;let b=o.get(_);b&&e.remove(b),o.set(_,x)}function v(_){let g=o.get(_);if(g){let m=_.index;m!==null&&g.version<m.version&&h(_)}else h(_);return o.get(_)}return{get:u,update:d,getWireframeAttribute:v}}function a2(s,e,t){let i;function r(g){i=g}let o,c;function u(g){o=g.type,c=g.bytesPerElement}function d(g,m){s.drawElements(i,m,o,g*c),t.update(m,i,1)}function h(g,m,S){S!==0&&(s.drawElementsInstanced(i,m,o,g*c,S),t.update(m,i,S))}function v(g,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,g,0,S);let x=0;for(let b=0;b<S;b++)x+=m[b];t.update(x,i,1)}function _(g,m,S,E){if(S===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<g.length;b++)h(g[b]/c,m[b],E[b]);else{x.multiDrawElementsInstancedWEBGL(i,m,0,o,g,0,E,0,S);let b=0;for(let L=0;L<S;L++)b+=m[L]*E[L];t.update(b,i,1)}}this.setMode=r,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function o2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,u){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=u*(o/3);break;case s.LINES:t.lines+=u*(o/2);break;case s.LINE_STRIP:t.lines+=u*(o-1);break;case s.LINE_LOOP:t.lines+=u*o;break;case s.POINTS:t.points+=u*o;break;default:Tt("WebGLInfo: Unknown draw mode:",c);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function c2(s,e,t){let i=new WeakMap,r=new Ft;function o(c,u,d){let h=c.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=v!==void 0?v.length:0,g=i.get(u);if(g===void 0||g.count!==_){let I=function(){k.dispose(),i.delete(u),u.removeEventListener("dispose",I)};g!==void 0&&g.texture.dispose();let m=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],D=0;m===!0&&(D=1),S===!0&&(D=2),E===!0&&(D=3);let N=u.attributes.position.count*D,B=1;N>e.maxTextureSize&&(B=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);let U=new Float32Array(N*B*4*_),k=new Kr(U,N,B,_);k.type=jn,k.needsUpdate=!0;let q=D*4;for(let C=0;C<_;C++){let H=x[C],j=b[C],ie=L[C],ce=N*B*4*C;for(let me=0;me<H.count;me++){let he=me*q;m===!0&&(r.fromBufferAttribute(H,me),U[ce+he+0]=r.x,U[ce+he+1]=r.y,U[ce+he+2]=r.z,U[ce+he+3]=0),S===!0&&(r.fromBufferAttribute(j,me),U[ce+he+4]=r.x,U[ce+he+5]=r.y,U[ce+he+6]=r.z,U[ce+he+7]=0),E===!0&&(r.fromBufferAttribute(ie,me),U[ce+he+8]=r.x,U[ce+he+9]=r.y,U[ce+he+10]=r.z,U[ce+he+11]=ie.itemSize===4?r.w:1)}}g={count:_,texture:k,size:new tt(N,B)},i.set(u,g),u.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let m=0;for(let E=0;E<h.length;E++)m+=h[E];let S=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",S),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:o}}function l2(s,e,t,i){let r=new WeakMap;function o(d){let h=i.render.frame,v=d.geometry,_=e.get(d,v);if(r.get(_)!==h&&(e.update(_),r.set(_,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),r.get(d)!==h&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),r.set(d,h))),d.isSkinnedMesh){let g=d.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return _}function c(){r=new WeakMap}function u(d){let h=d.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:c}}var s0=new An,kp=new ua(1,1),r0=new Kr,a0=new Yo,o0=new sa,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function Sr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let r=e*t,o=Vp[r];if(o===void 0&&(o=new Float32Array(r),Vp[r]=o),e!==0){i.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,s[c].toArray(o,u)}return o}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function _l(s,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function u2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function f2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function d2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function p2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;qp.set(i),s.uniformMatrix2fv(this.addr,!1,qp),nn(t,i)}}function m2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Wp.set(i),s.uniformMatrix3fv(this.addr,!1,Wp),nn(t,i)}}function x2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Hp.set(i),s.uniformMatrix4fv(this.addr,!1,Hp),nn(t,i)}}function g2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function v2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function _2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function y2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function b2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function S2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function T2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function A2(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?(kp.compareFunction=hh,o=kp):o=s0,t.setTexture2D(e||o,r)}function w2(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||a0,r)}function E2(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||o0,r)}function C2(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||r0,r)}function R2(s){switch(s){case 5126:return u2;case 35664:return h2;case 35665:return f2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return x2;case 5124:case 35670:return g2;case 35667:case 35671:return v2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return b2;case 36294:return M2;case 36295:return S2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return C2}}function I2(s,e){s.uniform1fv(this.addr,e)}function P2(s,e){let t=Sr(e,this.size,2);s.uniform2fv(this.addr,t)}function L2(s,e){let t=Sr(e,this.size,3);s.uniform3fv(this.addr,t)}function D2(s,e){let t=Sr(e,this.size,4);s.uniform4fv(this.addr,t)}function N2(s,e){let t=Sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U2(s,e){let t=Sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function F2(s,e){let t=Sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function O2(s,e){s.uniform1iv(this.addr,e)}function z2(s,e){s.uniform2iv(this.addr,e)}function B2(s,e){s.uniform3iv(this.addr,e)}function k2(s,e){s.uniform4iv(this.addr,e)}function V2(s,e){s.uniform1uiv(this.addr,e)}function G2(s,e){s.uniform2uiv(this.addr,e)}function H2(s,e){s.uniform3uiv(this.addr,e)}function W2(s,e){s.uniform4uiv(this.addr,e)}function q2(s,e,t){let i=this.cache,r=e.length,o=_l(t,r);tn(i,o)||(s.uniform1iv(this.addr,o),nn(i,o));for(let c=0;c!==r;++c)t.setTexture2D(e[c]||s0,o[c])}function X2(s,e,t){let i=this.cache,r=e.length,o=_l(t,r);tn(i,o)||(s.uniform1iv(this.addr,o),nn(i,o));for(let c=0;c!==r;++c)t.setTexture3D(e[c]||a0,o[c])}function Y2(s,e,t){let i=this.cache,r=e.length,o=_l(t,r);tn(i,o)||(s.uniform1iv(this.addr,o),nn(i,o));for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o0,o[c])}function Z2(s,e,t){let i=this.cache,r=e.length,o=_l(t,r);tn(i,o)||(s.uniform1iv(this.addr,o),nn(i,o));for(let c=0;c!==r;++c)t.setTexture2DArray(e[c]||r0,o[c])}function J2(s){switch(s){case 5126:return I2;case 35664:return P2;case 35665:return L2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return z2;case 35668:case 35672:return B2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return G2;case 36295:return H2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}var Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R2(t.type)}},wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J2(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,c=r.length;o!==c;++o){let u=r[o];u.setValue(e,t[u.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Xp(s,e){s.seq.push(e),s.map[e.id]=e}function $2(s,e,t){let i=s.name,r=i.length;for(Th.lastIndex=0;;){let o=Th.exec(i),c=Th.lastIndex,u=o[1],d=o[2]==="]",h=o[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===r){Xp(t,h===void 0?new Ah(u,s,e):new wh(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new Eh(u),Xp(t,_)),t=_}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);$2(o,c,this)}}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,c=t.length;o!==c;++o){let u=t[o],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let c=e[r];c.id in t&&i.push(c)}return i}};function Yp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var K2=37297,Q2=0;function j2(s,e){let t=s.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=r;c<o;c++){let u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}var Zp=new mt;function e3(s){Rt._getMatrix(Zp,Rt.workingColorSpace,s);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(s)){case Zr:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Jp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let u=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+j2(s.getShaderSource(e),u)}else return o}function t3(s,e){let t=e3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n3(s,e){let t;switch(e){case dp:t="Linear";break;case pp:t="Reinhard";break;case mp:t="Cineon";break;case Rc:t="ACESFilmic";break;case gp:t="AgX";break;case vp:t="Neutral";break;case xp:t="Custom";break;default:ut("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new W;function i3(){Rt.getLuminanceCoefficients(xl);let s=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function r3(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function a3(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=s.getActiveAttrib(e,r),c=o.name,u=1;o.type===s.FLOAT_MAT2&&(u=2),o.type===s.FLOAT_MAT3&&(u=3),o.type===s.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:s.getAttribLocation(e,c),locationSize:u}}return t}function Ia(s){return s!==""}function $p(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(o3,l3)}var c3=new Map;function l3(s,e){let t=yt[e];if(t===void 0){let i=c3.get(e);if(i!==void 0)t=yt[i],ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}var u3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(s){return s.replace(u3,h3)}function h3(s,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function jp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function f3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function d3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p3(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function m3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case fp:e="ENVMAP_BLENDING_ADD";break}return e}function x3(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function g3(s,e,t,i){let r=s.getContext(),o=t.defines,c=t.vertexShader,u=t.fragmentShader,d=f3(t),h=d3(t),v=p3(t),_=m3(t),g=x3(t),m=s3(t),S=r3(o),E=r.createProgram(),x,b,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Ia).join(`
`),x.length>0&&(x+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Ia).join(`
`),b.length>0&&(b+=`
`)):(x=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),b=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?yt.tonemapping_pars_fragment:"",t.toneMapping!==Di?n3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,t3("linearToOutputTexel",t.outputColorSpace),i3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),c=Ch(c),c=$p(c,t),c=Kp(c,t),u=Ch(u),u=$p(u,t),u=Kp(u,t),c=Qp(c),u=Qp(u),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,b=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let D=L+x+c,N=L+b+u,B=Yp(r,r.VERTEX_SHADER,D),U=Yp(r,r.FRAGMENT_SHADER,N);r.attachShader(E,B),r.attachShader(E,U),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function k(H){if(s.debug.checkShaderErrors){let j=r.getProgramInfoLog(E)||"",ie=r.getShaderInfoLog(B)||"",ce=r.getShaderInfoLog(U)||"",me=j.trim(),he=ie.trim(),we=ce.trim(),Y=!0,Se=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,E,B,U);else{let Te=Jp(r,B,"vertex"),Ke=Jp(r,U,"fragment");Tt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+me+`
`+Te+`
`+Ke)}else me!==""?ut("WebGLProgram: Program Info Log:",me):(he===""||we==="")&&(Se=!1);Se&&(H.diagnostics={runnable:Y,programLog:me,vertexShader:{log:he,prefix:x},fragmentShader:{log:we,prefix:b}})}r.deleteShader(B),r.deleteShader(U),q=new br(r,E),I=a3(r,E)}let q;this.getUniforms=function(){return q===void 0&&k(this),q};let I;this.getAttributes=function(){return I===void 0&&k(this),I};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(E,K2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q2++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=B,this.fragmentShader=U,this}var v3=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(r)===!1&&(c.add(r),r.usedTimes++),c.has(o)===!1&&(c.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ih(e),t.set(e,i)),i}},Ih=class{constructor(e){this.id=v3++,this.code=e,this.usedTimes=0}};function _3(s,e,t,i,r,o,c){let u=new Qr,d=new Rh,h=new Set,v=[],_=r.logarithmicDepthBuffer,g=r.vertexTextures,m=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(I){return h.add(I),I===0?"uv":`uv${I}`}function x(I,C,H,j,ie){let ce=j.fog,me=ie.geometry,he=I.isMeshStandardMaterial?j.environment:null,we=(I.isMeshStandardMaterial?t:e).get(I.envMap||he),Y=we&&we.mapping===Ma?we.image.height:null,Se=S[I.type];I.precision!==null&&(m=r.getMaxPrecision(I.precision),m!==I.precision&&ut("WebGLProgram.getParameters:",I.precision,"not supported, using",m,"instead."));let Te=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Ke=Te!==void 0?Te.length:0,ht=0;me.morphAttributes.position!==void 0&&(ht=1),me.morphAttributes.normal!==void 0&&(ht=2),me.morphAttributes.color!==void 0&&(ht=3);let Q,pe,Re,K;if(Se){let wt=fi[Se];Q=wt.vertexShader,pe=wt.fragmentShader}else Q=I.vertexShader,pe=I.fragmentShader,d.update(I),Re=d.getVertexShaderID(I),K=d.getFragmentShaderID(I);let fe=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Be=ie.isInstancedMesh===!0,Ue=ie.isBatchedMesh===!0,We=!!I.map,Ct=!!I.matcap,xt=!!we,Nt=!!I.aoMap,G=!!I.lightMap,gt=!!I.bumpMap,bt=!!I.normalMap,zt=!!I.displacementMap,qe=!!I.emissiveMap,Ce=!!I.metalnessMap,nt=!!I.roughnessMap,pt=I.anisotropy>0,O=I.clearcoat>0,w=I.dispersion>0,te=I.iridescence>0,ne=I.sheen>0,ve=I.transmission>0,ue=pt&&!!I.anisotropyMap,Qe=O&&!!I.clearcoatMap,Fe=O&&!!I.clearcoatNormalMap,Ye=O&&!!I.clearcoatRoughnessMap,Oe=te&&!!I.iridescenceMap,_e=te&&!!I.iridescenceThicknessMap,Ae=ne&&!!I.sheenColorMap,Xe=ne&&!!I.sheenRoughnessMap,Ge=!!I.specularMap,Ie=!!I.specularColorMap,ct=!!I.specularIntensityMap,V=ve&&!!I.transmissionMap,Pe=ve&&!!I.thicknessMap,Le=!!I.gradientMap,X=!!I.alphaMap,Me=I.alphaTest>0,de=!!I.alphaHash,De=!!I.extensions,Je=Di;I.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Je=s.toneMapping);let At={shaderID:Se,shaderType:I.type,shaderName:I.name,vertexShader:Q,fragmentShader:pe,defines:I.defines,customVertexShaderID:Re,customFragmentShaderID:K,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:m,batching:Ue,batchingColor:Ue&&ie._colorsTexture!==null,instancing:Be,instancingColor:Be&&ie.instanceColor!==null,instancingMorph:Be&&ie.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ws,alphaToCoverage:!!I.alphaToCoverage,map:We,matcap:Ct,envMap:xt,envMapMode:xt&&we.mapping,envMapCubeUVHeight:Y,aoMap:Nt,lightMap:G,bumpMap:gt,normalMap:bt,displacementMap:g&&zt,emissiveMap:qe,normalMapObjectSpace:bt&&I.normalMapType===Mp,normalMapTangentSpace:bt&&I.normalMapType===uh,metalnessMap:Ce,roughnessMap:nt,anisotropy:pt,anisotropyMap:ue,clearcoat:O,clearcoatMap:Qe,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Ye,dispersion:w,iridescence:te,iridescenceMap:Oe,iridescenceThicknessMap:_e,sheen:ne,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:Ge,specularColorMap:Ie,specularIntensityMap:ct,transmission:ve,transmissionMap:V,thicknessMap:Pe,gradientMap:Le,opaque:I.transparent===!1&&I.blending===Ri&&I.alphaToCoverage===!1,alphaMap:X,alphaTest:Me,alphaHash:de,combine:I.combine,mapUv:We&&E(I.map.channel),aoMapUv:Nt&&E(I.aoMap.channel),lightMapUv:G&&E(I.lightMap.channel),bumpMapUv:gt&&E(I.bumpMap.channel),normalMapUv:bt&&E(I.normalMap.channel),displacementMapUv:zt&&E(I.displacementMap.channel),emissiveMapUv:qe&&E(I.emissiveMap.channel),metalnessMapUv:Ce&&E(I.metalnessMap.channel),roughnessMapUv:nt&&E(I.roughnessMap.channel),anisotropyMapUv:ue&&E(I.anisotropyMap.channel),clearcoatMapUv:Qe&&E(I.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&E(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&E(I.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&E(I.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&E(I.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&E(I.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&E(I.sheenRoughnessMap.channel),specularMapUv:Ge&&E(I.specularMap.channel),specularColorMapUv:Ie&&E(I.specularColorMap.channel),specularIntensityMapUv:ct&&E(I.specularIntensityMap.channel),transmissionMapUv:V&&E(I.transmissionMap.channel),thicknessMapUv:Pe&&E(I.thicknessMap.channel),alphaMapUv:X&&E(I.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(bt||pt),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!me.attributes.uv&&(We||X),fog:!!ce,useFog:I.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:I.flatShading===!0&&I.wireframe===!1,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ge,skinning:ie.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:Ke,morphTextureStride:ht,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:I.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:We&&I.map.isVideoTexture===!0&&Rt.getTransfer(I.map.colorSpace)===Ot,decodeVideoTextureEmissive:qe&&I.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(I.emissiveMap.colorSpace)===Ot,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===xn,flipSided:I.side===mn,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:De&&I.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&I.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return At.vertexUv1s=h.has(1),At.vertexUv2s=h.has(2),At.vertexUv3s=h.has(3),h.clear(),At}function b(I){let C=[];if(I.shaderID?C.push(I.shaderID):(C.push(I.customVertexShaderID),C.push(I.customFragmentShaderID)),I.defines!==void 0)for(let H in I.defines)C.push(H),C.push(I.defines[H]);return I.isRawShaderMaterial===!1&&(L(C,I),D(C,I),C.push(s.outputColorSpace)),C.push(I.customProgramCacheKey),C.join()}function L(I,C){I.push(C.precision),I.push(C.outputColorSpace),I.push(C.envMapMode),I.push(C.envMapCubeUVHeight),I.push(C.mapUv),I.push(C.alphaMapUv),I.push(C.lightMapUv),I.push(C.aoMapUv),I.push(C.bumpMapUv),I.push(C.normalMapUv),I.push(C.displacementMapUv),I.push(C.emissiveMapUv),I.push(C.metalnessMapUv),I.push(C.roughnessMapUv),I.push(C.anisotropyMapUv),I.push(C.clearcoatMapUv),I.push(C.clearcoatNormalMapUv),I.push(C.clearcoatRoughnessMapUv),I.push(C.iridescenceMapUv),I.push(C.iridescenceThicknessMapUv),I.push(C.sheenColorMapUv),I.push(C.sheenRoughnessMapUv),I.push(C.specularMapUv),I.push(C.specularColorMapUv),I.push(C.specularIntensityMapUv),I.push(C.transmissionMapUv),I.push(C.thicknessMapUv),I.push(C.combine),I.push(C.fogExp2),I.push(C.sizeAttenuation),I.push(C.morphTargetsCount),I.push(C.morphAttributeCount),I.push(C.numDirLights),I.push(C.numPointLights),I.push(C.numSpotLights),I.push(C.numSpotLightMaps),I.push(C.numHemiLights),I.push(C.numRectAreaLights),I.push(C.numDirLightShadows),I.push(C.numPointLightShadows),I.push(C.numSpotLightShadows),I.push(C.numSpotLightShadowsWithMaps),I.push(C.numLightProbes),I.push(C.shadowMapType),I.push(C.toneMapping),I.push(C.numClippingPlanes),I.push(C.numClipIntersection),I.push(C.depthPacking)}function D(I,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),C.gradientMap&&u.enable(22),I.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),I.push(u.mask)}function N(I){let C=S[I.type],H;if(C){let j=fi[C];H=Dp.clone(j.uniforms)}else H=I.uniforms;return H}function B(I,C){let H;for(let j=0,ie=v.length;j<ie;j++){let ce=v[j];if(ce.cacheKey===C){H=ce,++H.usedTimes;break}}return H===void 0&&(H=new g3(s,C,I,o),v.push(H)),H}function U(I){if(--I.usedTimes===0){let C=v.indexOf(I);v[C]=v[v.length-1],v.pop(),I.destroy()}}function k(I){d.remove(I)}function q(){d.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:N,acquireProgram:B,releaseProgram:U,releaseShaderCache:k,programs:v,dispose:q}}function y3(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function r(c,u,d){s.get(c)[u]=d}function o(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function b3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function e0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function t0(){let s=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function c(_,g,m,S,E,x){let b=s[e];return b===void 0?(b={id:_.id,object:_,geometry:g,material:m,groupOrder:S,renderOrder:_.renderOrder,z:E,group:x},s[e]=b):(b.id=_.id,b.object=_,b.geometry=g,b.material=m,b.groupOrder=S,b.renderOrder=_.renderOrder,b.z=E,b.group=x),e++,b}function u(_,g,m,S,E,x){let b=c(_,g,m,S,E,x);m.transmission>0?i.push(b):m.transparent===!0?r.push(b):t.push(b)}function d(_,g,m,S,E,x){let b=c(_,g,m,S,E,x);m.transmission>0?i.unshift(b):m.transparent===!0?r.unshift(b):t.unshift(b)}function h(_,g){t.length>1&&t.sort(_||b3),i.length>1&&i.sort(g||e0),r.length>1&&r.sort(g||e0)}function v(){for(let _=e,g=s.length;_<g;_++){let m=s[_];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:u,unshift:d,finish:v,sort:h}}function M3(){let s=new WeakMap;function e(i,r){let o=s.get(i),c;return o===void 0?(c=new t0,s.set(i,[c])):r>=o.length?(c=new t0,o.push(c)):c=o[r],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function S3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ot};break;case"SpotLight":t={position:new W,direction:new W,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function T3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var A3=0;function w3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E3(s){let e=new S3,t=T3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let r=new W,o=new Lt,c=new Lt;function u(h){let v=0,_=0,g=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let m=0,S=0,E=0,x=0,b=0,L=0,D=0,N=0,B=0,U=0,k=0;h.sort(w3);for(let I=0,C=h.length;I<C;I++){let H=h[I],j=H.color,ie=H.intensity,ce=H.distance,me=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=j.r*ie,_+=j.g*ie,g+=j.b*ie;else if(H.isLightProbe){for(let he=0;he<9;he++)i.probe[he].addScaledVector(H.sh.coefficients[he],ie);k++}else if(H.isDirectionalLight){let he=e.get(H);if(he.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let we=H.shadow,Y=t.get(H);Y.shadowIntensity=we.intensity,Y.shadowBias=we.bias,Y.shadowNormalBias=we.normalBias,Y.shadowRadius=we.radius,Y.shadowMapSize=we.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=me,i.directionalShadowMatrix[m]=H.shadow.matrix,L++}i.directional[m]=he,m++}else if(H.isSpotLight){let he=e.get(H);he.position.setFromMatrixPosition(H.matrixWorld),he.color.copy(j).multiplyScalar(ie),he.distance=ce,he.coneCos=Math.cos(H.angle),he.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),he.decay=H.decay,i.spot[E]=he;let we=H.shadow;if(H.map&&(i.spotLightMap[B]=H.map,B++,we.updateMatrices(H),H.castShadow&&U++),i.spotLightMatrix[E]=we.matrix,H.castShadow){let Y=t.get(H);Y.shadowIntensity=we.intensity,Y.shadowBias=we.bias,Y.shadowNormalBias=we.normalBias,Y.shadowRadius=we.radius,Y.shadowMapSize=we.mapSize,i.spotShadow[E]=Y,i.spotShadowMap[E]=me,N++}E++}else if(H.isRectAreaLight){let he=e.get(H);he.color.copy(j).multiplyScalar(ie),he.halfWidth.set(H.width*.5,0,0),he.halfHeight.set(0,H.height*.5,0),i.rectArea[x]=he,x++}else if(H.isPointLight){let he=e.get(H);if(he.color.copy(H.color).multiplyScalar(H.intensity),he.distance=H.distance,he.decay=H.decay,H.castShadow){let we=H.shadow,Y=t.get(H);Y.shadowIntensity=we.intensity,Y.shadowBias=we.bias,Y.shadowNormalBias=we.normalBias,Y.shadowRadius=we.radius,Y.shadowMapSize=we.mapSize,Y.shadowCameraNear=we.camera.near,Y.shadowCameraFar=we.camera.far,i.pointShadow[S]=Y,i.pointShadowMap[S]=me,i.pointShadowMatrix[S]=H.shadow.matrix,D++}i.point[S]=he,S++}else if(H.isHemisphereLight){let he=e.get(H);he.skyColor.copy(H.color).multiplyScalar(ie),he.groundColor.copy(H.groundColor).multiplyScalar(ie),i.hemi[b]=he,b++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=_,i.ambient[2]=g;let q=i.hash;(q.directionalLength!==m||q.pointLength!==S||q.spotLength!==E||q.rectAreaLength!==x||q.hemiLength!==b||q.numDirectionalShadows!==L||q.numPointShadows!==D||q.numSpotShadows!==N||q.numSpotMaps!==B||q.numLightProbes!==k)&&(i.directional.length=m,i.spot.length=E,i.rectArea.length=x,i.point.length=S,i.hemi.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=D,i.pointShadowMap.length=D,i.spotShadow.length=N,i.spotShadowMap.length=N,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=D,i.spotLightMatrix.length=N+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=k,q.directionalLength=m,q.pointLength=S,q.spotLength=E,q.rectAreaLength=x,q.hemiLength=b,q.numDirectionalShadows=L,q.numPointShadows=D,q.numSpotShadows=N,q.numSpotMaps=B,q.numLightProbes=k,i.version=A3++)}function d(h,v){let _=0,g=0,m=0,S=0,E=0,x=v.matrixWorldInverse;for(let b=0,L=h.length;b<L;b++){let D=h[b];if(D.isDirectionalLight){let N=i.directional[_];N.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(x),_++}else if(D.isSpotLight){let N=i.spot[m];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(x),N.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(x),m++}else if(D.isRectAreaLight){let N=i.rectArea[S];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(x),c.identity(),o.copy(D.matrixWorld),o.premultiply(x),c.extractRotation(o),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),S++}else if(D.isPointLight){let N=i.point[g];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(x),g++}else if(D.isHemisphereLight){let N=i.hemi[E];N.direction.setFromMatrixPosition(D.matrixWorld),N.direction.transformDirection(x),E++}}}return{setup:u,setupView:d,state:i}}function n0(s){let e=new E3(s),t=[],i=[];function r(v){h.camera=v,t.length=0,i.length=0}function o(v){t.push(v)}function c(v){i.push(v)}function u(){e.setup(t)}function d(v){e.setupView(t,v)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:u,setupLightsView:d,pushLight:o,pushShadow:c}}function C3(s){let e=new WeakMap;function t(r,o=0){let c=e.get(r),u;return c===void 0?(u=new n0(s),e.set(r,[u])):o>=c.length?(u=new n0(s),c.push(u)):u=c[o],u}function i(){e=new WeakMap}return{get:t,dispose:i}}var R3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I3=`uniform sampler2D shadow_pass;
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
}`;function P3(s,e,t){let i=new mr,r=new tt,o=new tt,c=new Ft,u=new cc({depthPacking:bp}),d=new lc,h={},v=t.maxTextureSize,_={[Ci]:mn,[mn]:Ci,[xn]:xn},g=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:R3,fragmentShader:I3}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let S=new Bt;S.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new dt(S,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let b=this.type;this.render=function(U,k,q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;let I=s.getRenderTarget(),C=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),j=s.state;j.setBlending(hi),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let ie=b!==ui&&this.type===ui,ce=b===ui&&this.type!==ui;for(let me=0,he=U.length;me<he;me++){let we=U[me],Y=we.shadow;if(Y===void 0){ut("WebGLShadowMap:",we,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let Se=Y.getFrameExtents();if(r.multiply(Se),o.copy(Y.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(o.x=Math.floor(v/Se.x),r.x=o.x*Se.x,Y.mapSize.x=o.x),r.y>v&&(o.y=Math.floor(v/Se.y),r.y=o.y*Se.y,Y.mapSize.y=o.y)),Y.map===null||ie===!0||ce===!0){let Ke=this.type!==ui?{minFilter:In,magFilter:In}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ai(r.x,r.y,Ke),Y.map.texture.name=we.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let Te=Y.getViewportCount();for(let Ke=0;Ke<Te;Ke++){let ht=Y.getViewport(Ke);c.set(o.x*ht.x,o.y*ht.y,o.x*ht.z,o.y*ht.w),j.viewport(c),Y.updateMatrices(we,Ke),i=Y.getFrustum(),N(k,q,Y.camera,we,this.type)}Y.isPointLightShadow!==!0&&this.type===ui&&L(Y,q),Y.needsUpdate=!1}b=this.type,x.needsUpdate=!1,s.setRenderTarget(I,C,H)};function L(U,k){let q=e.update(E);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ai(r.x,r.y)),g.uniforms.shadow_pass.value=U.map.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(k,null,q,g,E,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(k,null,q,m,E,null)}function D(U,k,q,I){let C=null,H=q.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(H!==void 0)C=H;else if(C=q.isPointLight===!0?d:u,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let j=C.uuid,ie=k.uuid,ce=h[j];ce===void 0&&(ce={},h[j]=ce);let me=ce[ie];me===void 0&&(me=C.clone(),ce[ie]=me,k.addEventListener("dispose",B)),C=me}if(C.visible=k.visible,C.wireframe=k.wireframe,I===ui?C.side=k.shadowSide!==null?k.shadowSide:k.side:C.side=k.shadowSide!==null?k.shadowSide:_[k.side],C.alphaMap=k.alphaMap,C.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,C.map=k.map,C.clipShadows=k.clipShadows,C.clippingPlanes=k.clippingPlanes,C.clipIntersection=k.clipIntersection,C.displacementMap=k.displacementMap,C.displacementScale=k.displacementScale,C.displacementBias=k.displacementBias,C.wireframeLinewidth=k.wireframeLinewidth,C.linewidth=k.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let j=s.properties.get(C);j.light=q}return C}function N(U,k,q,I,C){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&C===ui)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,U.matrixWorld);let ie=e.update(U),ce=U.material;if(Array.isArray(ce)){let me=ie.groups;for(let he=0,we=me.length;he<we;he++){let Y=me[he],Se=ce[Y.materialIndex];if(Se&&Se.visible){let Te=D(U,Se,I,C);U.onBeforeShadow(s,U,k,q,ie,Te,Y),s.renderBufferDirect(q,null,ie,Te,U,Y),U.onAfterShadow(s,U,k,q,ie,Te,Y)}}}else if(ce.visible){let me=D(U,ce,I,C);U.onBeforeShadow(s,U,k,q,ie,me,null),s.renderBufferDirect(q,null,ie,me,U,null),U.onAfterShadow(s,U,k,q,ie,me,null)}}let j=U.children;for(let ie=0,ce=j.length;ie<ce;ie++)N(j[ie],k,q,I,C)}function B(U){U.target.removeEventListener("dispose",B);for(let q in h){let I=h[q],C=U.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}var L3={[Mc]:Sc,[Tc]:Ec,[Ac]:Cc,[As]:wc,[Sc]:Mc,[Ec]:Tc,[Cc]:Ac,[wc]:As};function D3(s,e){function t(){let V=!1,Pe=new Ft,Le=null,X=new Ft(0,0,0,0);return{setMask:function(Me){Le!==Me&&!V&&(s.colorMask(Me,Me,Me,Me),Le=Me)},setLocked:function(Me){V=Me},setClear:function(Me,de,De,Je,At){At===!0&&(Me*=Je,de*=Je,De*=Je),Pe.set(Me,de,De,Je),X.equals(Pe)===!1&&(s.clearColor(Me,de,De,Je),X.copy(Pe))},reset:function(){V=!1,Le=null,X.set(-1,0,0,0)}}}function i(){let V=!1,Pe=!1,Le=null,X=null,Me=null;return{setReversed:function(de){if(Pe!==de){let De=e.get("EXT_clip_control");de?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Pe=de;let Je=Me;Me=null,this.setClear(Je)}},getReversed:function(){return Pe},setTest:function(de){de?fe(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(de){Le!==de&&!V&&(s.depthMask(de),Le=de)},setFunc:function(de){if(Pe&&(de=L3[de]),X!==de){switch(de){case Mc:s.depthFunc(s.NEVER);break;case Sc:s.depthFunc(s.ALWAYS);break;case Tc:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case Ac:s.depthFunc(s.EQUAL);break;case wc:s.depthFunc(s.GEQUAL);break;case Ec:s.depthFunc(s.GREATER);break;case Cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}X=de}},setLocked:function(de){V=de},setClear:function(de){Me!==de&&(Pe&&(de=1-de),s.clearDepth(de),Me=de)},reset:function(){V=!1,Le=null,X=null,Me=null,Pe=!1}}}function r(){let V=!1,Pe=null,Le=null,X=null,Me=null,de=null,De=null,Je=null,At=null;return{setTest:function(wt){V||(wt?fe(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(wt){Pe!==wt&&!V&&(s.stencilMask(wt),Pe=wt)},setFunc:function(wt,sn,Ln){(Le!==wt||X!==sn||Me!==Ln)&&(s.stencilFunc(wt,sn,Ln),Le=wt,X=sn,Me=Ln)},setOp:function(wt,sn,Ln){(de!==wt||De!==sn||Je!==Ln)&&(s.stencilOp(wt,sn,Ln),de=wt,De=sn,Je=Ln)},setLocked:function(wt){V=wt},setClear:function(wt){At!==wt&&(s.clearStencil(wt),At=wt)},reset:function(){V=!1,Pe=null,Le=null,X=null,Me=null,de=null,De=null,Je=null,At=null}}}let o=new t,c=new i,u=new r,d=new WeakMap,h=new WeakMap,v={},_={},g=new WeakMap,m=[],S=null,E=!1,x=null,b=null,L=null,D=null,N=null,B=null,U=null,k=new ot(0,0,0),q=0,I=!1,C=null,H=null,j=null,ie=null,ce=null,me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,we=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(we=parseFloat(/^WebGL (\d)/.exec(Y)[1]),he=we>=1):Y.indexOf("OpenGL ES")!==-1&&(we=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),he=we>=2);let Se=null,Te={},Ke=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),Q=new Ft().fromArray(Ke),pe=new Ft().fromArray(ht);function Re(V,Pe,Le,X){let Me=new Uint8Array(4),de=s.createTexture();s.bindTexture(V,de),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<Le;De++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,X,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(Pe+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return de}let K={};K[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),fe(s.DEPTH_TEST),c.setFunc(As),gt(!1),bt(Qu),fe(s.CULL_FACE),Nt(hi);function fe(V){v[V]!==!0&&(s.enable(V),v[V]=!0)}function ge(V){v[V]!==!1&&(s.disable(V),v[V]=!1)}function Be(V,Pe){return _[V]!==Pe?(s.bindFramebuffer(V,Pe),_[V]=Pe,V===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Pe),V===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ue(V,Pe){let Le=m,X=!1;if(V){Le=g.get(Pe),Le===void 0&&(Le=[],g.set(Pe,Le));let Me=V.textures;if(Le.length!==Me.length||Le[0]!==s.COLOR_ATTACHMENT0){for(let de=0,De=Me.length;de<De;de++)Le[de]=s.COLOR_ATTACHMENT0+de;Le.length=Me.length,X=!0}}else Le[0]!==s.BACK&&(Le[0]=s.BACK,X=!0);X&&s.drawBuffers(Le)}function We(V){return S!==V?(s.useProgram(V),S=V,!0):!1}let Ct={[$i]:s.FUNC_ADD,[Zd]:s.FUNC_SUBTRACT,[Jd]:s.FUNC_REVERSE_SUBTRACT};Ct[$d]=s.MIN,Ct[Kd]=s.MAX;let xt={[Qd]:s.ZERO,[jd]:s.ONE,[ep]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[ap]:s.SRC_ALPHA_SATURATE,[sp]:s.DST_COLOR,[np]:s.DST_ALPHA,[tp]:s.ONE_MINUS_SRC_COLOR,[ko]:s.ONE_MINUS_SRC_ALPHA,[rp]:s.ONE_MINUS_DST_COLOR,[ip]:s.ONE_MINUS_DST_ALPHA,[op]:s.CONSTANT_COLOR,[cp]:s.ONE_MINUS_CONSTANT_COLOR,[lp]:s.CONSTANT_ALPHA,[up]:s.ONE_MINUS_CONSTANT_ALPHA};function Nt(V,Pe,Le,X,Me,de,De,Je,At,wt){if(V===hi){E===!0&&(ge(s.BLEND),E=!1);return}if(E===!1&&(fe(s.BLEND),E=!0),V!==Yd){if(V!==x||wt!==I){if((b!==$i||N!==$i)&&(s.blendEquation(s.FUNC_ADD),b=$i,N=$i),wt)switch(V){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.ONE,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Tt("WebGLState: Invalid blending: ",V);break}else switch(V){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eh:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",V);break}L=null,D=null,B=null,U=null,k.set(0,0,0),q=0,x=V,I=wt}return}Me=Me||Pe,de=de||Le,De=De||X,(Pe!==b||Me!==N)&&(s.blendEquationSeparate(Ct[Pe],Ct[Me]),b=Pe,N=Me),(Le!==L||X!==D||de!==B||De!==U)&&(s.blendFuncSeparate(xt[Le],xt[X],xt[de],xt[De]),L=Le,D=X,B=de,U=De),(Je.equals(k)===!1||At!==q)&&(s.blendColor(Je.r,Je.g,Je.b,At),k.copy(Je),q=At),x=V,I=!1}function G(V,Pe){V.side===xn?ge(s.CULL_FACE):fe(s.CULL_FACE);let Le=V.side===mn;Pe&&(Le=!Le),gt(Le),V.blending===Ri&&V.transparent===!1?Nt(hi):Nt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),o.setMask(V.colorWrite);let X=V.stencilWrite;u.setTest(X),X&&(u.setMask(V.stencilWriteMask),u.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),u.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),qe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(V){C!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),C=V)}function bt(V){V!==qd?(fe(s.CULL_FACE),V!==H&&(V===Qu?s.cullFace(s.BACK):V===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),H=V}function zt(V){V!==j&&(he&&s.lineWidth(V),j=V)}function qe(V,Pe,Le){V?(fe(s.POLYGON_OFFSET_FILL),(ie!==Pe||ce!==Le)&&(s.polygonOffset(Pe,Le),ie=Pe,ce=Le)):ge(s.POLYGON_OFFSET_FILL)}function Ce(V){V?fe(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function nt(V){V===void 0&&(V=s.TEXTURE0+me-1),Se!==V&&(s.activeTexture(V),Se=V)}function pt(V,Pe,Le){Le===void 0&&(Se===null?Le=s.TEXTURE0+me-1:Le=Se);let X=Te[Le];X===void 0&&(X={type:void 0,texture:void 0},Te[Le]=X),(X.type!==V||X.texture!==Pe)&&(Se!==Le&&(s.activeTexture(Le),Se=Le),s.bindTexture(V,Pe||K[V]),X.type=V,X.texture=Pe)}function O(){let V=Te[Se];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function ne(){try{s.texSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function ve(){try{s.texSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function ue(){try{s.compressedTexSubImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Fe(){try{s.texStorage2D(...arguments)}catch(V){V("WebGLState:",V)}}function Ye(){try{s.texStorage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Oe(){try{s.texImage2D(...arguments)}catch(V){V("WebGLState:",V)}}function _e(){try{s.texImage3D(...arguments)}catch(V){V("WebGLState:",V)}}function Ae(V){Q.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Q.copy(V))}function Xe(V){pe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),pe.copy(V))}function Ge(V,Pe){let Le=h.get(Pe);Le===void 0&&(Le=new WeakMap,h.set(Pe,Le));let X=Le.get(V);X===void 0&&(X=s.getUniformBlockIndex(Pe,V.name),Le.set(V,X))}function Ie(V,Pe){let X=h.get(Pe).get(V);d.get(Pe)!==X&&(s.uniformBlockBinding(Pe,X,V.__bindingPointIndex),d.set(Pe,X))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},Se=null,Te={},_={},g=new WeakMap,m=[],S=null,E=!1,x=null,b=null,L=null,D=null,N=null,B=null,U=null,k=new ot(0,0,0),q=0,I=!1,C=null,H=null,j=null,ie=null,ce=null,Q.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:fe,disable:ge,bindFramebuffer:Be,drawBuffers:Ue,useProgram:We,setBlending:Nt,setMaterial:G,setFlipSided:gt,setCullFace:bt,setLineWidth:zt,setPolygonOffset:qe,setScissorTest:Ce,activeTexture:nt,bindTexture:pt,unbindTexture:O,compressedTexImage2D:w,compressedTexImage3D:te,texImage2D:Oe,texImage3D:_e,updateUBOMapping:Ge,uniformBlockBinding:Ie,texStorage2D:Fe,texStorage3D:Ye,texSubImage2D:ne,texSubImage3D:ve,compressedTexSubImage2D:ue,compressedTexSubImage3D:Qe,scissor:Ae,viewport:Xe,reset:ct}}function N3(s,e,t,i,r,o,c){let u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,v=new WeakMap,_,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(O){}function S(O,w){return m?new OffscreenCanvas(O,w):$r("canvas")}function E(O,w,te){let ne=1,ve=pt(O);if((ve.width>te||ve.height>te)&&(ne=te/Math.max(ve.width,ve.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&O instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&O instanceof ImageBitmap||typeof VideoFrame!="undefined"&&O instanceof VideoFrame){let ue=Math.floor(ne*ve.width),Qe=Math.floor(ne*ve.height);_===void 0&&(_=S(ue,Qe));let Fe=w?S(ue,Qe):_;return Fe.width=ue,Fe.height=Qe,Fe.getContext("2d").drawImage(O,0,0,ue,Qe),ut("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ue+"x"+Qe+")."),Fe}else return"data"in O&&ut("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),O;return O}function x(O){return O.generateMipmaps}function b(O){s.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(O,w,te,ne,ve=!1){if(O!==null){if(s[O]!==void 0)return s[O];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ue=w;if(w===s.RED&&(te===s.FLOAT&&(ue=s.R32F),te===s.HALF_FLOAT&&(ue=s.R16F),te===s.UNSIGNED_BYTE&&(ue=s.R8)),w===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.R8UI),te===s.UNSIGNED_SHORT&&(ue=s.R16UI),te===s.UNSIGNED_INT&&(ue=s.R32UI),te===s.BYTE&&(ue=s.R8I),te===s.SHORT&&(ue=s.R16I),te===s.INT&&(ue=s.R32I)),w===s.RG&&(te===s.FLOAT&&(ue=s.RG32F),te===s.HALF_FLOAT&&(ue=s.RG16F),te===s.UNSIGNED_BYTE&&(ue=s.RG8)),w===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RG8UI),te===s.UNSIGNED_SHORT&&(ue=s.RG16UI),te===s.UNSIGNED_INT&&(ue=s.RG32UI),te===s.BYTE&&(ue=s.RG8I),te===s.SHORT&&(ue=s.RG16I),te===s.INT&&(ue=s.RG32I)),w===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),te===s.UNSIGNED_INT&&(ue=s.RGB32UI),te===s.BYTE&&(ue=s.RGB8I),te===s.SHORT&&(ue=s.RGB16I),te===s.INT&&(ue=s.RGB32I)),w===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),te===s.UNSIGNED_INT&&(ue=s.RGBA32UI),te===s.BYTE&&(ue=s.RGBA8I),te===s.SHORT&&(ue=s.RGBA16I),te===s.INT&&(ue=s.RGBA32I)),w===s.RGB&&(te===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),w===s.RGBA){let Qe=ve?Zr:Rt.getTransfer(ne);te===s.FLOAT&&(ue=s.RGBA32F),te===s.HALF_FLOAT&&(ue=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ue=Qe===Ot?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function N(O,w){let te;return O?w===null||w===as||w===vr?te=s.DEPTH24_STENCIL8:w===jn?te=s.DEPTH32F_STENCIL8:w===gr&&(te=s.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===as||w===vr?te=s.DEPTH_COMPONENT24:w===jn?te=s.DEPTH_COMPONENT32F:w===gr&&(te=s.DEPTH_COMPONENT16),te}function B(O,w){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==In&&O.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function U(O){let w=O.target;w.removeEventListener("dispose",U),q(w),w.isVideoTexture&&v.delete(w)}function k(O){let w=O.target;w.removeEventListener("dispose",k),C(w)}function q(O){let w=i.get(O);if(w.__webglInit===void 0)return;let te=O.source,ne=g.get(te);if(ne){let ve=ne[w.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&I(O),Object.keys(ne).length===0&&g.delete(te)}i.remove(O)}function I(O){let w=i.get(O);s.deleteTexture(w.__webglTexture);let te=O.source,ne=g.get(te);delete ne[w.__cacheKey],c.memory.textures--}function C(O){let w=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let ve=0;ve<w.__webglFramebuffer[ne].length;ve++)s.deleteFramebuffer(w.__webglFramebuffer[ne][ve]);else s.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)s.deleteFramebuffer(w.__webglFramebuffer[ne]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=O.textures;for(let ne=0,ve=te.length;ne<ve;ne++){let ue=i.get(te[ne]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),c.memory.textures--),i.remove(te[ne])}i.remove(O)}let H=0;function j(){H=0}function ie(){let O=H;return O>=r.maxTextures&&ut("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),H+=1,O}function ce(O){let w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function me(O,w){let te=i.get(O);if(O.isVideoTexture&&Ce(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&te.__version!==O.version){let ne=O.image;if(ne===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{K(te,O,w);return}}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+w)}function he(O,w){let te=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){K(te,O,w);return}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+w)}function we(O,w){let te=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){K(te,O,w);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+w)}function Y(O,w){let te=i.get(O);if(O.version>0&&te.__version!==O.version){fe(te,O,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+w)}let Se={[Vo]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},Te={[In]:s.NEAREST,[_p]:s.NEAREST_MIPMAP_NEAREST,[Sa]:s.NEAREST_MIPMAP_LINEAR,[Fn]:s.LINEAR,[Lc]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Ke={[Sp]:s.NEVER,[Rp]:s.ALWAYS,[Tp]:s.LESS,[hh]:s.LEQUAL,[Ap]:s.EQUAL,[Cp]:s.GEQUAL,[wp]:s.GREATER,[Ep]:s.NOTEQUAL};function ht(O,w){if(w.type===jn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Lc||w.magFilter===Sa||w.magFilter===rs||w.minFilter===Fn||w.minFilter===Lc||w.minFilter===Sa||w.minFilter===rs)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,Se[w.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,Se[w.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,Se[w.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,Te[w.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,Te[w.minFilter]),w.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,Ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==Sa&&w.minFilter!==rs||w.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Q(O,w){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",U));let ne=w.source,ve=g.get(ne);ve===void 0&&(ve={},g.set(ne,ve));let ue=ce(w);if(ue!==O.__cacheKey){ve[ue]===void 0&&(ve[ue]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,te=!0),ve[ue].usedTimes++;let Qe=ve[O.__cacheKey];Qe!==void 0&&(ve[O.__cacheKey].usedTimes--,Qe.usedTimes===0&&I(w)),O.__cacheKey=ue,O.__webglTexture=ve[ue].texture}return te}function pe(O,w,te){return Math.floor(Math.floor(O/te)/w)}function Re(O,w,te,ne){let ue=O.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,te,ne,w.data);else{ue.sort((_e,Ae)=>_e.start-Ae.start);let Qe=0;for(let _e=1;_e<ue.length;_e++){let Ae=ue[Qe],Xe=ue[_e],Ge=Ae.start+Ae.count,Ie=pe(Xe.start,w.width,4),ct=pe(Ae.start,w.width,4);Xe.start<=Ge+1&&Ie===ct&&pe(Xe.start+Xe.count-1,w.width,4)===Ie?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++Qe,ue[Qe]=Xe)}ue.length=Qe+1;let Fe=s.getParameter(s.UNPACK_ROW_LENGTH),Ye=s.getParameter(s.UNPACK_SKIP_PIXELS),Oe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let _e=0,Ae=ue.length;_e<Ae;_e++){let Xe=ue[_e],Ge=Math.floor(Xe.start/4),Ie=Math.ceil(Xe.count/4),ct=Ge%w.width,V=Math.floor(Ge/w.width),Pe=Ie,Le=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,ct,V,Pe,Le,te,ne,w.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Fe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,Oe)}}function K(O,w,te){let ne=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=s.TEXTURE_3D);let ve=Q(O,w),ue=w.source;t.bindTexture(ne,O.__webglTexture,s.TEXTURE0+te);let Qe=i.get(ue);if(ue.version!==Qe.__version||ve===!0){t.activeTexture(s.TEXTURE0+te);let Fe=Rt.getPrimaries(Rt.workingColorSpace),Ye=w.colorSpace===Ni?null:Rt.getPrimaries(w.colorSpace),Oe=w.colorSpace===Ni||Fe===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let _e=E(w.image,!1,r.maxTextureSize);_e=nt(w,_e);let Ae=o.convert(w.format,w.colorSpace),Xe=o.convert(w.type),Ge=D(w.internalFormat,Ae,Xe,w.colorSpace,w.isVideoTexture);ht(ne,w);let Ie,ct=w.mipmaps,V=w.isVideoTexture!==!0,Pe=Qe.__version===void 0||ve===!0,Le=ue.dataReady,X=B(w,_e);if(w.isDepthTexture)Ge=N(w.format===_r,w.type),Pe&&(V?t.texStorage2D(s.TEXTURE_2D,1,Ge,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,Ge,_e.width,_e.height,0,Ae,Xe,null));else if(w.isDataTexture)if(ct.length>0){V&&Pe&&t.texStorage2D(s.TEXTURE_2D,X,Ge,ct[0].width,ct[0].height);for(let Me=0,de=ct.length;Me<de;Me++)Ie=ct[Me],V?Le&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Ae,Xe,Ie.data):t.texImage2D(s.TEXTURE_2D,Me,Ge,Ie.width,Ie.height,0,Ae,Xe,Ie.data);w.generateMipmaps=!1}else V?(Pe&&t.texStorage2D(s.TEXTURE_2D,X,Ge,_e.width,_e.height),Le&&Re(w,_e,Ae,Xe)):t.texImage2D(s.TEXTURE_2D,0,Ge,_e.width,_e.height,0,Ae,Xe,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){V&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ge,ct[0].width,ct[0].height,_e.depth);for(let Me=0,de=ct.length;Me<de;Me++)if(Ie=ct[Me],w.format!==Gn)if(Ae!==null)if(V){if(Le)if(w.layerUpdates.size>0){let De=_h(Ie.width,Ie.height,w.format,w.type);for(let Je of w.layerUpdates){let At=Ie.data.subarray(Je*De/Ie.data.BYTES_PER_ELEMENT,(Je+1)*De/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,Je,Ie.width,Ie.height,1,Ae,At)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,_e.depth,Ae,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,Ge,Ie.width,Ie.height,_e.depth,0,Ie.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,_e.depth,Ae,Xe,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,Ge,Ie.width,Ie.height,_e.depth,0,Ae,Xe,Ie.data)}else{V&&Pe&&t.texStorage2D(s.TEXTURE_2D,X,Ge,ct[0].width,ct[0].height);for(let Me=0,de=ct.length;Me<de;Me++)Ie=ct[Me],w.format!==Gn?Ae!==null?V?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,Ge,Ie.width,Ie.height,0,Ie.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Le&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Ae,Xe,Ie.data):t.texImage2D(s.TEXTURE_2D,Me,Ge,Ie.width,Ie.height,0,Ae,Xe,Ie.data)}else if(w.isDataArrayTexture)if(V){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,X,Ge,_e.width,_e.height,_e.depth),Le)if(w.layerUpdates.size>0){let Me=_h(_e.width,_e.height,w.format,w.type);for(let de of w.layerUpdates){let De=_e.data.subarray(de*Me/_e.data.BYTES_PER_ELEMENT,(de+1)*Me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,_e.width,_e.height,1,Ae,Xe,De)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ge,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(w.isData3DTexture)V?(Pe&&t.texStorage3D(s.TEXTURE_3D,X,Ge,_e.width,_e.height,_e.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)):t.texImage3D(s.TEXTURE_3D,0,Ge,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(w.isFramebufferTexture){if(Pe)if(V)t.texStorage2D(s.TEXTURE_2D,X,Ge,_e.width,_e.height);else{let Me=_e.width,de=_e.height;for(let De=0;De<X;De++)t.texImage2D(s.TEXTURE_2D,De,Ge,Me,de,0,Ae,Xe,null),Me>>=1,de>>=1}}else if(ct.length>0){if(V&&Pe){let Me=pt(ct[0]);t.texStorage2D(s.TEXTURE_2D,X,Ge,Me.width,Me.height)}for(let Me=0,de=ct.length;Me<de;Me++)Ie=ct[Me],V?Le&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ae,Xe,Ie):t.texImage2D(s.TEXTURE_2D,Me,Ge,Ae,Xe,Ie);w.generateMipmaps=!1}else if(V){if(Pe){let Me=pt(_e);t.texStorage2D(s.TEXTURE_2D,X,Ge,Me.width,Me.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Xe,_e)}else t.texImage2D(s.TEXTURE_2D,0,Ge,Ae,Xe,_e);x(w)&&b(ne),Qe.__version=ue.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function fe(O,w,te){if(w.image.length!==6)return;let ne=Q(O,w),ve=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+te);let ue=i.get(ve);if(ve.version!==ue.__version||ne===!0){t.activeTexture(s.TEXTURE0+te);let Qe=Rt.getPrimaries(Rt.workingColorSpace),Fe=w.colorSpace===Ni?null:Rt.getPrimaries(w.colorSpace),Ye=w.colorSpace===Ni||Qe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Oe=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,Ae=[];for(let de=0;de<6;de++)!Oe&&!_e?Ae[de]=E(w.image[de],!0,r.maxCubemapSize):Ae[de]=_e?w.image[de].image:w.image[de],Ae[de]=nt(w,Ae[de]);let Xe=Ae[0],Ge=o.convert(w.format,w.colorSpace),Ie=o.convert(w.type),ct=D(w.internalFormat,Ge,Ie,w.colorSpace),V=w.isVideoTexture!==!0,Pe=ue.__version===void 0||ne===!0,Le=ve.dataReady,X=B(w,Xe);ht(s.TEXTURE_CUBE_MAP,w);let Me;if(Oe){V&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,X,ct,Xe.width,Xe.height);for(let de=0;de<6;de++){Me=Ae[de].mipmaps;for(let De=0;De<Me.length;De++){let Je=Me[De];w.format!==Gn?Ge!==null?V?Le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Je.width,Je.height,Ge,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,ct,Je.width,Je.height,0,Je.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Je.width,Je.height,Ge,Ie,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,ct,Je.width,Je.height,0,Ge,Ie,Je.data)}}}else{if(Me=w.mipmaps,V&&Pe){Me.length>0&&X++;let de=pt(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,X,ct,de.width,de.height)}for(let de=0;de<6;de++)if(_e){V?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ae[de].width,Ae[de].height,Ge,Ie,Ae[de].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ct,Ae[de].width,Ae[de].height,0,Ge,Ie,Ae[de].data);for(let De=0;De<Me.length;De++){let At=Me[De].image[de].image;V?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,At.width,At.height,Ge,Ie,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,ct,At.width,At.height,0,Ge,Ie,At.data)}}else{V?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ge,Ie,Ae[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ct,Ge,Ie,Ae[de]);for(let De=0;De<Me.length;De++){let Je=Me[De];V?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,Ge,Ie,Je.image[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,ct,Ge,Ie,Je.image[de])}}}x(w)&&b(s.TEXTURE_CUBE_MAP),ue.__version=ve.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function ge(O,w,te,ne,ve,ue){let Qe=o.convert(te.format,te.colorSpace),Fe=o.convert(te.type),Ye=D(te.internalFormat,Qe,Fe,te.colorSpace),Oe=i.get(w),_e=i.get(te);if(_e.__renderTarget=w,!Oe.__hasExternalTextures){let Ae=Math.max(1,w.width>>ue),Xe=Math.max(1,w.height>>ue);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,ue,Ye,Ae,Xe,w.depth,0,Qe,Fe,null):t.texImage2D(ve,ue,Ye,Ae,Xe,0,Qe,Fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),qe(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ve,_e.__webglTexture,0,zt(w)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,ve,_e.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(O,w,te){if(s.bindRenderbuffer(s.RENDERBUFFER,O),w.depthBuffer){let ne=w.depthTexture,ve=ne&&ne.isDepthTexture?ne.type:null,ue=N(w.stencilBuffer,ve),Qe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=zt(w);qe(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,ue,w.width,w.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,ue,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ue,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Qe,s.RENDERBUFFER,O)}else{let ne=w.textures;for(let ve=0;ve<ne.length;ve++){let ue=ne[ve],Qe=o.convert(ue.format,ue.colorSpace),Fe=o.convert(ue.type),Ye=D(ue.internalFormat,Qe,Fe,ue.colorSpace),Oe=zt(w);te&&qe(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,Ye,w.width,w.height):qe(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,Ye,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ye,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),me(w.depthTexture,0);let ve=ne.__webglTexture,ue=zt(w);if(w.depthTexture.format===or)qe(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(w.depthTexture.format===_r)qe(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function We(O){let w=i.get(O),te=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){let ne=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let ve=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",ve)};ne.addEventListener("dispose",ve),w.__depthDisposeCallback=ve}w.__boundDepthTexture=ne}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let ne=O.texture.mipmaps;ne&&ne.length>0?Ue(w.__webglFramebuffer[0],O):Ue(w.__webglFramebuffer,O)}else if(te){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=s.createRenderbuffer(),Be(w.__webglDepthbuffer[ne],O,!1);else{let ve=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,ue)}}else{let ne=O.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Be(w.__webglDepthbuffer,O,!1);else{let ve=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,ue)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(O,w,te){let ne=i.get(O);w!==void 0&&ge(ne.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&We(O)}function xt(O){let w=O.texture,te=i.get(O),ne=i.get(w);O.addEventListener("dispose",k);let ve=O.textures,ue=O.isWebGLCubeRenderTarget===!0,Qe=ve.length>1;if(Qe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=w.version,c.memory.textures++),ue){te.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(w.mipmaps&&w.mipmaps.length>0){te.__webglFramebuffer[Fe]=[];for(let Ye=0;Ye<w.mipmaps.length;Ye++)te.__webglFramebuffer[Fe][Ye]=s.createFramebuffer()}else te.__webglFramebuffer[Fe]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){te.__webglFramebuffer=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)te.__webglFramebuffer[Fe]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Qe)for(let Fe=0,Ye=ve.length;Fe<Ye;Fe++){let Oe=i.get(ve[Fe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=s.createTexture(),c.memory.textures++)}if(O.samples>0&&qe(O)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Fe=0;Fe<ve.length;Fe++){let Ye=ve[Fe];te.__webglColorRenderbuffer[Fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Fe]);let Oe=o.convert(Ye.format,Ye.colorSpace),_e=o.convert(Ye.type),Ae=D(Ye.internalFormat,Oe,_e,Ye.colorSpace,O.isXRRenderTarget===!0),Xe=zt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Ae,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,te.__webglColorRenderbuffer[Fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),Be(te.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ht(s.TEXTURE_CUBE_MAP,w);for(let Fe=0;Fe<6;Fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ye=0;Ye<w.mipmaps.length;Ye++)ge(te.__webglFramebuffer[Fe][Ye],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ye);else ge(te.__webglFramebuffer[Fe],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);x(w)&&b(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Qe){for(let Fe=0,Ye=ve.length;Fe<Ye;Fe++){let Oe=ve[Fe],_e=i.get(Oe),Ae=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ae=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),ht(Ae,Oe),ge(te.__webglFramebuffer,O,Oe,s.COLOR_ATTACHMENT0+Fe,Ae,0),x(Oe)&&b(Ae)}t.unbindTexture()}else{let Fe=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Fe=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ne.__webglTexture),ht(Fe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ye=0;Ye<w.mipmaps.length;Ye++)ge(te.__webglFramebuffer[Ye],O,w,s.COLOR_ATTACHMENT0,Fe,Ye);else ge(te.__webglFramebuffer,O,w,s.COLOR_ATTACHMENT0,Fe,0);x(w)&&b(Fe),t.unbindTexture()}O.depthBuffer&&We(O)}function Nt(O){let w=O.textures;for(let te=0,ne=w.length;te<ne;te++){let ve=w[te];if(x(ve)){let ue=L(O),Qe=i.get(ve).__webglTexture;t.bindTexture(ue,Qe),b(ue),t.unbindTexture()}}}let G=[],gt=[];function bt(O){if(O.samples>0){if(qe(O)===!1){let w=O.textures,te=O.width,ne=O.height,ve=s.COLOR_BUFFER_BIT,ue=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Qe=i.get(O),Fe=w.length>1;if(Fe)for(let Oe=0;Oe<w.length;Oe++)t.bindFramebuffer(s.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer);let Ye=O.texture.mipmaps;Ye&&Ye.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Qe.__webglColorRenderbuffer[Oe]);let _e=i.get(w[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,te,ne,0,0,te,ne,ve,s.NEAREST),d===!0&&(G.length=0,gt.length=0,G.push(s.COLOR_ATTACHMENT0+Oe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(G.push(ue),gt.push(ue),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,gt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Fe)for(let Oe=0;Oe<w.length;Oe++){t.bindFramebuffer(s.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Qe.__webglColorRenderbuffer[Oe]);let _e=i.get(w[Oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Qe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&d){let w=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function zt(O){return Math.min(r.maxSamples,O.samples)}function qe(O){let w=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(O){let w=c.render.frame;v.get(O)!==w&&(v.set(O,w),O.update())}function nt(O,w){let te=O.colorSpace,ne=O.format,ve=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==ws&&te!==Ni&&(Rt.getTransfer(te)===Ot?(ne!==Gn||ve!==Qn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",te)),w}function pt(O){return typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame!="undefined"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=j,this.setTexture2D=me,this.setTexture2DArray=he,this.setTexture3D=we,this.setTextureCube=Y,this.rebindTextures=Ct,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=qe}function U3(s,e){function t(i,r=Ni){let o,c=Rt.getTransfer(r);if(i===Qn)return s.UNSIGNED_BYTE;if(i===Nc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return s.BYTE;if(i===rh)return s.SHORT;if(i===gr)return s.UNSIGNED_SHORT;if(i===Dc)return s.INT;if(i===as)return s.UNSIGNED_INT;if(i===jn)return s.FLOAT;if(i===Ds)return s.HALF_FLOAT;if(i===ch)return s.ALPHA;if(i===lh)return s.RGB;if(i===Gn)return s.RGBA;if(i===or)return s.DEPTH_COMPONENT;if(i===_r)return s.DEPTH_STENCIL;if(i===Fc)return s.RED;if(i===Oc)return s.RED_INTEGER;if(i===zc)return s.RG;if(i===Bc)return s.RG_INTEGER;if(i===kc)return s.RGBA_INTEGER;if(i===Ta||i===Aa||i===wa||i===Ea)if(c===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Gc||i===Hc||i===Wc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Xc||i===Yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qc||i===Xc)return c===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Yc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===jc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Zc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return c===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===ll||i===ul)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===cl)return c===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===fl||i===dl||i===pl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===hl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var F3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:F3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Ii{constructor(e,t){super();let i=this,r=null,o=1,c=null,u="local-floor",d=1,h=null,v=null,_=null,g=null,m=null,S=null,E=typeof XRWebGLBinding!="undefined",x=new Ph,b={},L=t.getContextAttributes(),D=null,N=null,B=[],U=[],k=new tt,q=null,I=new pn;I.viewport=new Ft;let C=new pn;C.viewport=new Ft;let H=[I,C],j=new yc,ie=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=B[K];return fe===void 0&&(fe=new fr,B[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=B[K];return fe===void 0&&(fe=new fr,B[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=B[K];return fe===void 0&&(fe=new fr,B[K]=fe),fe.getHandSpace()};function me(K){let fe=U.indexOf(K.inputSource);if(fe===-1)return;let ge=B[fe];ge!==void 0&&(ge.update(K.inputSource,K.frame,h||c),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function he(){r.removeEventListener("select",me),r.removeEventListener("selectstart",me),r.removeEventListener("selectend",me),r.removeEventListener("squeeze",me),r.removeEventListener("squeezestart",me),r.removeEventListener("squeezeend",me),r.removeEventListener("end",he),r.removeEventListener("inputsourceschange",we);for(let K=0;K<B.length;K++){let fe=U[K];fe!==null&&(U[K]=null,B[K].disconnect(fe))}ie=null,ce=null,x.reset();for(let K in b)delete b[K];e.setRenderTarget(D),m=null,g=null,_=null,r=null,N=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(q),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){u=K,i.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",me),r.addEventListener("selectstart",me),r.addEventListener("selectend",me),r.addEventListener("squeeze",me),r.addEventListener("squeezestart",me),r.addEventListener("squeezeend",me),r.addEventListener("end",he),r.addEventListener("inputsourceschange",we),L.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(k),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Be=null,Ue=null;L.depth&&(Ue=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=L.stencil?_r:or,Be=L.stencil?vr:as);let We={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(We),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),N=new ai(g.textureWidth,g.textureHeight,{format:Gn,type:Qn,depthTexture:new ua(g.textureWidth,g.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let ge={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),N=new ai(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await r.requestReferenceSpace(u),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function we(K){for(let fe=0;fe<K.removed.length;fe++){let ge=K.removed[fe],Be=U.indexOf(ge);Be>=0&&(U[Be]=null,B[Be].disconnect(ge))}for(let fe=0;fe<K.added.length;fe++){let ge=K.added[fe],Be=U.indexOf(ge);if(Be===-1){for(let We=0;We<B.length;We++)if(We>=U.length){U.push(ge),Be=We;break}else if(U[We]===null){U[We]=ge,Be=We;break}if(Be===-1)break}let Ue=B[Be];Ue&&Ue.connect(ge)}}let Y=new W,Se=new W;function Te(K,fe,ge){Y.setFromMatrixPosition(fe.matrixWorld),Se.setFromMatrixPosition(ge.matrixWorld);let Be=Y.distanceTo(Se),Ue=fe.projectionMatrix.elements,We=ge.projectionMatrix.elements,Ct=Ue[14]/(Ue[10]-1),xt=Ue[14]/(Ue[10]+1),Nt=(Ue[9]+1)/Ue[5],G=(Ue[9]-1)/Ue[5],gt=(Ue[8]-1)/Ue[0],bt=(We[8]+1)/We[0],zt=Ct*gt,qe=Ct*bt,Ce=Be/(-gt+bt),nt=Ce*-gt;if(fe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(nt),K.translateZ(Ce),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ue[10]===-1)K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let pt=Ct+Ce,O=xt+Ce,w=zt-nt,te=qe+(Be-nt),ne=Nt*xt/O*pt,ve=G*xt/O*pt;K.projectionMatrix.makePerspective(w,te,ne,ve,pt,O),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ke(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let fe=K.near,ge=K.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(ge=x.depthFar)),j.near=C.near=I.near=fe,j.far=C.far=I.far=ge,(ie!==j.near||ce!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ie=j.near,ce=j.far),j.layers.mask=K.layers.mask|6,I.layers.mask=j.layers.mask&3,C.layers.mask=j.layers.mask&5;let Be=K.parent,Ue=j.cameras;Ke(j,Be);for(let We=0;We<Ue.length;We++)Ke(Ue[We],Be);Ue.length===2?Te(j,I,C):j.projectionMatrix.copy(I.projectionMatrix),ht(K,j,Be)};function ht(K,fe,ge){ge===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(g===null&&m===null))return d},this.setFoveation=function(K){d=K,g!==null&&(g.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(K){return b[K]};let Q=null;function pe(K,fe){if(v=fe.getViewerPose(h||c),S=fe,v!==null){let ge=v.views;m!==null&&(e.setRenderTargetFramebuffer(N,m.framebuffer),e.setRenderTarget(N));let Be=!1;ge.length!==j.cameras.length&&(j.cameras.length=0,Be=!0);for(let xt=0;xt<ge.length;xt++){let Nt=ge[xt],G=null;if(m!==null)G=m.getViewport(Nt);else{let bt=_.getViewSubImage(g,Nt);G=bt.viewport,xt===0&&(e.setRenderTargetTextures(N,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(N))}let gt=H[xt];gt===void 0&&(gt=new pn,gt.layers.enable(xt),gt.viewport=new Ft,H[xt]=gt),gt.matrix.fromArray(Nt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Nt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(G.x,G.y,G.width,G.height),xt===0&&(j.matrix.copy(gt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Be===!0&&j.cameras.push(gt)}let Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){_=i.getBinding();let xt=_.getDepthInformation(ge[0]);xt&&xt.isValid&&xt.texture&&x.init(xt,r.renderState)}if(Ue&&Ue.includes("camera-access")&&E){e.state.unbindTexture(),_=i.getBinding();for(let xt=0;xt<ge.length;xt++){let Nt=ge[xt].camera;if(Nt){let G=b[Nt];G||(G=new ha,b[Nt]=G);let gt=_.getCameraImage(Nt);G.sourceTexture=gt}}}}for(let ge=0;ge<B.length;ge++){let Be=U[ge],Ue=B[ge];Be!==null&&Ue!==void 0&&Ue.update(Be,fe,h||c)}Q&&Q(K,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),S=null}let Re=new i0;Re.setAnimationLoop(pe),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},Fs=new $n,z3=new Lt;function B3(s,e){function t(x,b){x.matrixAutoUpdate===!0&&x.updateMatrix(),b.value.copy(x.matrix)}function i(x,b){b.color.getRGB(x.fogColor.value,mh(s)),b.isFog?(x.fogNear.value=b.near,x.fogFar.value=b.far):b.isFogExp2&&(x.fogDensity.value=b.density)}function r(x,b,L,D,N){b.isMeshBasicMaterial||b.isMeshLambertMaterial?o(x,b):b.isMeshToonMaterial?(o(x,b),_(x,b)):b.isMeshPhongMaterial?(o(x,b),v(x,b)):b.isMeshStandardMaterial?(o(x,b),g(x,b),b.isMeshPhysicalMaterial&&m(x,b,N)):b.isMeshMatcapMaterial?(o(x,b),S(x,b)):b.isMeshDepthMaterial?o(x,b):b.isMeshDistanceMaterial?(o(x,b),E(x,b)):b.isMeshNormalMaterial?o(x,b):b.isLineBasicMaterial?(c(x,b),b.isLineDashedMaterial&&u(x,b)):b.isPointsMaterial?d(x,b,L,D):b.isSpriteMaterial?h(x,b):b.isShadowMaterial?(x.color.value.copy(b.color),x.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function o(x,b){x.opacity.value=b.opacity,b.color&&x.diffuse.value.copy(b.color),b.emissive&&x.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(x.map.value=b.map,t(b.map,x.mapTransform)),b.alphaMap&&(x.alphaMap.value=b.alphaMap,t(b.alphaMap,x.alphaMapTransform)),b.bumpMap&&(x.bumpMap.value=b.bumpMap,t(b.bumpMap,x.bumpMapTransform),x.bumpScale.value=b.bumpScale,b.side===mn&&(x.bumpScale.value*=-1)),b.normalMap&&(x.normalMap.value=b.normalMap,t(b.normalMap,x.normalMapTransform),x.normalScale.value.copy(b.normalScale),b.side===mn&&x.normalScale.value.negate()),b.displacementMap&&(x.displacementMap.value=b.displacementMap,t(b.displacementMap,x.displacementMapTransform),x.displacementScale.value=b.displacementScale,x.displacementBias.value=b.displacementBias),b.emissiveMap&&(x.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,x.emissiveMapTransform)),b.specularMap&&(x.specularMap.value=b.specularMap,t(b.specularMap,x.specularMapTransform)),b.alphaTest>0&&(x.alphaTest.value=b.alphaTest);let L=e.get(b),D=L.envMap,N=L.envMapRotation;D&&(x.envMap.value=D,Fs.copy(N),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),x.envMapRotation.value.setFromMatrix4(z3.makeRotationFromEuler(Fs)),x.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=b.reflectivity,x.ior.value=b.ior,x.refractionRatio.value=b.refractionRatio),b.lightMap&&(x.lightMap.value=b.lightMap,x.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,x.lightMapTransform)),b.aoMap&&(x.aoMap.value=b.aoMap,x.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,x.aoMapTransform))}function c(x,b){x.diffuse.value.copy(b.color),x.opacity.value=b.opacity,b.map&&(x.map.value=b.map,t(b.map,x.mapTransform))}function u(x,b){x.dashSize.value=b.dashSize,x.totalSize.value=b.dashSize+b.gapSize,x.scale.value=b.scale}function d(x,b,L,D){x.diffuse.value.copy(b.color),x.opacity.value=b.opacity,x.size.value=b.size*L,x.scale.value=D*.5,b.map&&(x.map.value=b.map,t(b.map,x.uvTransform)),b.alphaMap&&(x.alphaMap.value=b.alphaMap,t(b.alphaMap,x.alphaMapTransform)),b.alphaTest>0&&(x.alphaTest.value=b.alphaTest)}function h(x,b){x.diffuse.value.copy(b.color),x.opacity.value=b.opacity,x.rotation.value=b.rotation,b.map&&(x.map.value=b.map,t(b.map,x.mapTransform)),b.alphaMap&&(x.alphaMap.value=b.alphaMap,t(b.alphaMap,x.alphaMapTransform)),b.alphaTest>0&&(x.alphaTest.value=b.alphaTest)}function v(x,b){x.specular.value.copy(b.specular),x.shininess.value=Math.max(b.shininess,1e-4)}function _(x,b){b.gradientMap&&(x.gradientMap.value=b.gradientMap)}function g(x,b){x.metalness.value=b.metalness,b.metalnessMap&&(x.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,x.metalnessMapTransform)),x.roughness.value=b.roughness,b.roughnessMap&&(x.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,x.roughnessMapTransform)),b.envMap&&(x.envMapIntensity.value=b.envMapIntensity)}function m(x,b,L){x.ior.value=b.ior,b.sheen>0&&(x.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),x.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(x.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,x.sheenColorMapTransform)),b.sheenRoughnessMap&&(x.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,x.sheenRoughnessMapTransform))),b.clearcoat>0&&(x.clearcoat.value=b.clearcoat,x.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(x.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,x.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(x.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===mn&&x.clearcoatNormalScale.value.negate())),b.dispersion>0&&(x.dispersion.value=b.dispersion),b.iridescence>0&&(x.iridescence.value=b.iridescence,x.iridescenceIOR.value=b.iridescenceIOR,x.iridescenceThicknessMinimum.value=b.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=b.iridescenceThicknessRange[1],b.iridescenceMap&&(x.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,x.iridescenceMapTransform)),b.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),b.transmission>0&&(x.transmission.value=b.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),b.transmissionMap&&(x.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,x.transmissionMapTransform)),x.thickness.value=b.thickness,b.thicknessMap&&(x.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=b.attenuationDistance,x.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(x.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(x.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=b.specularIntensity,x.specularColor.value.copy(b.specularColor),b.specularColorMap&&(x.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,x.specularColorMapTransform)),b.specularIntensityMap&&(x.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,b){b.matcap&&(x.matcap.value=b.matcap)}function E(x,b){let L=e.get(b).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function k3(s,e,t,i){let r={},o={},c=[],u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(L,D){let N=D.program;i.uniformBlockBinding(L,N)}function h(L,D){let N=r[L.id];N===void 0&&(S(L),N=v(L),r[L.id]=N,L.addEventListener("dispose",x));let B=D.program;i.updateUBOMapping(L,B);let U=e.render.frame;o[L.id]!==U&&(g(L),o[L.id]=U)}function v(L){let D=_();L.__bindingPointIndex=D;let N=s.createBuffer(),B=L.__size,U=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,B,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,N),N}function _(){for(let L=0;L<u;L++)if(c.indexOf(L)===-1)return c.push(L),L;return Tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(L){let D=r[L.id],N=L.uniforms,B=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let U=0,k=N.length;U<k;U++){let q=Array.isArray(N[U])?N[U]:[N[U]];for(let I=0,C=q.length;I<C;I++){let H=q[I];if(m(H,U,I,B)===!0){let j=H.__offset,ie=Array.isArray(H.value)?H.value:[H.value],ce=0;for(let me=0;me<ie.length;me++){let he=ie[me],we=E(he);typeof he=="number"||typeof he=="boolean"?(H.__data[0]=he,s.bufferSubData(s.UNIFORM_BUFFER,j+ce,H.__data)):he.isMatrix3?(H.__data[0]=he.elements[0],H.__data[1]=he.elements[1],H.__data[2]=he.elements[2],H.__data[3]=0,H.__data[4]=he.elements[3],H.__data[5]=he.elements[4],H.__data[6]=he.elements[5],H.__data[7]=0,H.__data[8]=he.elements[6],H.__data[9]=he.elements[7],H.__data[10]=he.elements[8],H.__data[11]=0):(he.toArray(H.__data,ce),ce+=we.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,j,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(L,D,N,B){let U=L.value,k=D+"_"+N;if(B[k]===void 0)return typeof U=="number"||typeof U=="boolean"?B[k]=U:B[k]=U.clone(),!0;{let q=B[k];if(typeof U=="number"||typeof U=="boolean"){if(q!==U)return B[k]=U,!0}else if(q.equals(U)===!1)return q.copy(U),!0}return!1}function S(L){let D=L.uniforms,N=0,B=16;for(let k=0,q=D.length;k<q;k++){let I=Array.isArray(D[k])?D[k]:[D[k]];for(let C=0,H=I.length;C<H;C++){let j=I[C],ie=Array.isArray(j.value)?j.value:[j.value];for(let ce=0,me=ie.length;ce<me;ce++){let he=ie[ce],we=E(he),Y=N%B,Se=Y%we.boundary,Te=Y+Se;N+=Se,Te!==0&&B-Te<we.storage&&(N+=B-Te),j.__data=new Float32Array(we.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=N,N+=we.storage}}}let U=N%B;return U>0&&(N+=B-U),L.__size=N,L.__cache={},this}function E(L){let D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ut("WebGLRenderer: Unsupported uniform value type.",L),D}function x(L){let D=L.target;D.removeEventListener("dispose",x);let N=c.indexOf(D.__bindingPointIndex);c.splice(N,1),s.deleteBuffer(r[D.id]),delete r[D.id],delete o[D.id]}function b(){for(let L in r)s.deleteBuffer(r[L]);c=[],r={},o={}}return{bind:d,update:h,dispose:b}}var V3=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ui=null;function G3(){return Ui===null&&(Ui=new aa(V3,32,32,zc,Ds),Ui.minFilter=Fn,Ui.magFilter=Fn,Ui.wrapS=si,Ui.wrapT=si,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var gl=class{constructor(e={}){let{canvas:t=Ip(),context:i=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=c;let S=new Set([kc,Bc,Oc]),E=new Set([Qn,as,gr,vr,Nc,Uc]),x=new Uint32Array(4),b=new Int32Array(4),L=null,D=null,N=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,k=!1;this._outputColorSpace=un;let q=0,I=0,C=null,H=-1,j=null,ie=new Ft,ce=new Ft,me=null,he=new ot(0),we=0,Y=t.width,Se=t.height,Te=1,Ke=null,ht=null,Q=new Ft(0,0,Y,Se),pe=new Ft(0,0,Y,Se),Re=!1,K=new mr,fe=!1,ge=!1,Be=new Lt,Ue=new W,We=new Ft,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Nt(){return C===null?Te:1}let G=i;function gt(P,J){return t.getContext(P,J)}try{let P={alpha:!0,depth:r,stencil:o,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",De,!1),G===null){let J="webgl2";if(G=gt(J,P),G===null)throw gt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let bt,zt,qe,Ce,nt,pt,O,w,te,ne,ve,ue,Qe,Fe,Ye,Oe,_e,Ae,Xe,Ge,Ie,ct,V,Pe;function Le(){bt=new s2(G),bt.init(),ct=new U3(G,bt),zt=new J1(G,bt,e,ct),qe=new D3(G,bt),zt.reversedDepthBuffer&&g&&qe.buffers.depth.setReversed(!0),Ce=new o2(G),nt=new y3,pt=new N3(G,bt,qe,nt,zt,ct,Ce),O=new K1(U),w=new i2(U),te=new hx(G),V=new Y1(G,te),ne=new r2(G,te,Ce,V),ve=new l2(G,ne,te,Ce),Xe=new c2(G,zt,pt),Oe=new $1(nt),ue=new _3(U,O,w,bt,zt,V,Oe),Qe=new B3(U,nt),Fe=new M3,Ye=new C3(bt),Ae=new X1(U,O,w,qe,ve,m,d),_e=new P3(U,ve,zt),Pe=new k3(G,Ce,zt,qe),Ge=new Z1(G,bt,Ce),Ie=new a2(G,bt,Ce),Ce.programs=ue.programs,U.capabilities=zt,U.extensions=bt,U.properties=nt,U.renderLists=Fe,U.shadowMap=_e,U.state=qe,U.info=Ce}Le();let X=new Lh(U,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=bt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=bt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(P){P!==void 0&&(Te=P,this.setSize(Y,Se,!1))},this.getSize=function(P){return P.set(Y,Se)},this.setSize=function(P,J,re=!0){if(X.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=P,Se=J,t.width=Math.floor(P*Te),t.height=Math.floor(J*Te),re===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(Y*Te,Se*Te).floor()},this.setDrawingBufferSize=function(P,J,re){Y=P,Se=J,Te=re,t.width=Math.floor(P*re),t.height=Math.floor(J*re),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(ie)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,J,re,ae){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,J,re,ae),qe.viewport(ie.copy(Q).multiplyScalar(Te).round())},this.getScissor=function(P){return P.copy(pe)},this.setScissor=function(P,J,re,ae){P.isVector4?pe.set(P.x,P.y,P.z,P.w):pe.set(P,J,re,ae),qe.scissor(ce.copy(pe).multiplyScalar(Te).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(P){qe.setScissorTest(Re=P)},this.setOpaqueSort=function(P){Ke=P},this.setTransparentSort=function(P){ht=P},this.getClearColor=function(P){return P.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(P=!0,J=!0,re=!0){let ae=0;if(P){let Z=!1;if(C!==null){let Ee=C.texture.format;Z=S.has(Ee)}if(Z){let Ee=C.texture.type,ke=E.has(Ee),He=Ae.getClearColor(),Ve=Ae.getClearAlpha(),at=He.r,lt=He.g,it=He.b;ke?(x[0]=at,x[1]=lt,x[2]=it,x[3]=Ve,G.clearBufferuiv(G.COLOR,0,x)):(b[0]=at,b[1]=lt,b[2]=it,b[3]=Ve,G.clearBufferiv(G.COLOR,0,b))}else ae|=G.COLOR_BUFFER_BIT}J&&(ae|=G.DEPTH_BUFFER_BIT),re&&(ae|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ae.dispose(),Fe.dispose(),Ye.dispose(),nt.dispose(),O.dispose(),w.dispose(),ve.dispose(),V.dispose(),Pe.dispose(),ue.dispose(),X.dispose(),X.removeEventListener("sessionstart",wr),X.removeEventListener("sessionend",di),bn.stop()};function Me(P){P.preventDefault(),ph("WebGLRenderer: Context Lost."),k=!0}function de(){ph("WebGLRenderer: Context Restored."),k=!1;let P=Ce.autoReset,J=_e.enabled,re=_e.autoUpdate,ae=_e.needsUpdate,Z=_e.type;Le(),Ce.autoReset=P,_e.enabled=J,_e.autoUpdate=re,_e.needsUpdate=ae,_e.type=Z}function De(P){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Je(P){let J=P.target;J.removeEventListener("dispose",Je),At(J)}function At(P){wt(P),nt.remove(P)}function wt(P){let J=nt.get(P).programs;J!==void 0&&(J.forEach(function(re){ue.releaseProgram(re)}),P.isShaderMaterial&&ue.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,re,ae,Z,Ee){J===null&&(J=Ct);let ke=Z.isMesh&&Z.matrixWorld.determinant()<0,He=bl(P,J,re,ae,Z);qe.setMaterial(ae,ke);let Ve=re.index,at=1;if(ae.wireframe===!0){if(Ve=ne.getWireframeAttribute(re),Ve===void 0)return;at=2}let lt=re.drawRange,it=re.attributes.position,vt=lt.start*at,St=(lt.start+lt.count)*at;Ee!==null&&(vt=Math.max(vt,Ee.start*at),St=Math.min(St,(Ee.start+Ee.count)*at)),Ve!==null?(vt=Math.max(vt,0),St=Math.min(St,Ve.count)):it!=null&&(vt=Math.max(vt,0),St=Math.min(St,it.count));let ye=St-vt;if(ye<0||ye===1/0)return;V.setup(Z,ae,He,re,Ve);let kt,je=Ge;if(Ve!==null&&(kt=te.get(Ve),je=Ie,je.setIndex(kt)),Z.isMesh)ae.wireframe===!0?(qe.setLineWidth(ae.wireframeLinewidth*Nt()),je.setMode(G.LINES)):je.setMode(G.TRIANGLES);else if(Z.isLine){let Ne=ae.linewidth;Ne===void 0&&(Ne=1),qe.setLineWidth(Ne*Nt()),Z.isLineSegments?je.setMode(G.LINES):Z.isLineLoop?je.setMode(G.LINE_LOOP):je.setMode(G.LINE_STRIP)}else Z.isPoints?je.setMode(G.POINTS):Z.isSprite&&je.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)lr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))je.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ne=Z._multiDrawStarts,Vt=Z._multiDrawCounts,Et=Z._multiDrawCount,rn=Ve?te.get(Ve).bytesPerElement:1,hn=nt.get(ae).currentProgram.getUniforms();for(let Mn=0;Mn<Et;Mn++)hn.setValue(G,"_gl_DrawID",Mn),je.render(Ne[Mn]/rn,Vt[Mn])}else if(Z.isInstancedMesh)je.renderInstances(vt,ye,Z.count);else if(re.isInstancedBufferGeometry){let Ne=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Vt=Math.min(re.instanceCount,Ne);je.renderInstances(vt,ye,Vt)}else je.render(vt,ye)};function sn(P,J,re){P.transparent===!0&&P.side===xn&&P.forceSinglePass===!1?(P.side=mn,P.needsUpdate=!0,le(P,J,re),P.side=Ci,P.needsUpdate=!0,le(P,J,re),P.side=xn):le(P,J,re)}this.compile=function(P,J,re=null){re===null&&(re=P),D=Ye.get(re),D.init(J),B.push(D),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(D.pushLight(Z),Z.castShadow&&D.pushShadow(Z))}),P!==re&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(J.layers)&&(D.pushLight(Z),Z.castShadow&&D.pushShadow(Z))}),D.setupLights();let ae=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){let He=Ee[ke];sn(He,re,Z),ae.add(He)}else sn(Ee,re,Z),ae.add(Ee)}),D=B.pop(),ae},this.compileAsync=function(P,J,re=null){let ae=this.compile(P,J,re);return new Promise(Z=>{function Ee(){if(ae.forEach(function(ke){nt.get(ke).currentProgram.isReady()&&ae.delete(ke)}),ae.size===0){Z(P);return}setTimeout(Ee,10)}bt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ln=null;function Ar(P){Ln&&Ln(P)}function wr(){bn.stop()}function di(){bn.start()}let bn=new i0;bn.setAnimationLoop(Ar),typeof self!="undefined"&&bn.setContext(self),this.setAnimationLoop=function(P){Ln=P,X.setAnimationLoop(P),P===null?bn.stop():bn.start()},X.addEventListener("sessionstart",wr),X.addEventListener("sessionend",di),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(J),J=X.getCamera()),P.isScene===!0&&P.onBeforeRender(U,P,J,C),D=Ye.get(P,B.length),D.init(J),B.push(D),Be.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.setFromProjectionMatrix(Be,Jn,J.reversedDepth),ge=this.localClippingEnabled,fe=Oe.init(this.clippingPlanes,ge),L=Fe.get(P,N.length),L.init(),N.push(L),X.enabled===!0&&X.isPresenting===!0){let Ee=U.xr.getDepthSensingMesh();Ee!==null&&ei(Ee,J,-1/0,U.sortObjects)}ei(P,J,0,U.sortObjects),L.finish(),U.sortObjects===!0&&L.sort(Ke,ht),xt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,xt&&Ae.addToRenderList(L,P),this.info.render.frame++,fe===!0&&Oe.beginShadows();let re=D.state.shadowsArray;_e.render(re,P,J),fe===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=L.opaque,Z=L.transmissive;if(D.setupLights(),J.isArrayCamera){let Ee=J.cameras;if(Z.length>0)for(let ke=0,He=Ee.length;ke<He;ke++){let Ve=Ee[ke];La(ae,Z,P,Ve)}xt&&Ae.render(P);for(let ke=0,He=Ee.length;ke<He;ke++){let Ve=Ee[ke];Pa(L,P,Ve,Ve.viewport)}}else Z.length>0&&La(ae,Z,P,J),xt&&Ae.render(P),Pa(L,P,J);C!==null&&I===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(U,P,J),V.resetDefaultState(),H=-1,j=null,B.pop(),B.length>0?(D=B[B.length-1],fe===!0&&Oe.setGlobalState(U.clippingPlanes,D.state.camera)):D=null,N.pop(),N.length>0?L=N[N.length-1]:L=null};function ei(P,J,re,ae){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)D.pushLight(P),P.castShadow&&D.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){ae&&We.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Be);let ke=ve.update(P),He=P.material;He.visible&&L.push(P,ke,He,re,We.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){let ke=ve.update(P),He=P.material;if(ae&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),We.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),We.copy(ke.boundingSphere.center)),We.applyMatrix4(P.matrixWorld).applyMatrix4(Be)),Array.isArray(He)){let Ve=ke.groups;for(let at=0,lt=Ve.length;at<lt;at++){let it=Ve[at],vt=He[it.materialIndex];vt&&vt.visible&&L.push(P,ke,vt,re,We.z,it)}}else He.visible&&L.push(P,ke,He,re,We.z,null)}}let Ee=P.children;for(let ke=0,He=Ee.length;ke<He;ke++)ei(Ee[ke],J,re,ae)}function Pa(P,J,re,ae){let{opaque:Z,transmissive:Ee,transparent:ke}=P;D.setupLightsView(re),fe===!0&&Oe.setGlobalState(U.clippingPlanes,re),ae&&qe.viewport(ie.copy(ae)),Z.length>0&&zs(Z,J,re),Ee.length>0&&zs(Ee,J,re),ke.length>0&&zs(ke,J,re),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function La(P,J,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;D.state.transmissionRenderTarget[ae.id]===void 0&&(D.state.transmissionRenderTarget[ae.id]=new ai(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?Ds:Qn,minFilter:rs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let Ee=D.state.transmissionRenderTarget[ae.id],ke=ae.viewport||ie;Ee.setSize(ke.z*U.transmissionResolutionScale,ke.w*U.transmissionResolutionScale);let He=U.getRenderTarget(),Ve=U.getActiveCubeFace(),at=U.getActiveMipmapLevel();U.setRenderTarget(Ee),U.getClearColor(he),we=U.getClearAlpha(),we<1&&U.setClearColor(16777215,.5),U.clear(),xt&&Ae.render(re);let lt=U.toneMapping;U.toneMapping=Di;let it=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),D.setupLightsView(ae),fe===!0&&Oe.setGlobalState(U.clippingPlanes,ae),zs(P,re,ae),pt.updateMultisampleRenderTarget(Ee),pt.updateRenderTargetMipmap(Ee),bt.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let St=0,ye=J.length;St<ye;St++){let kt=J[St],{object:je,geometry:Ne,material:Vt,group:Et}=kt;if(Vt.side===xn&&je.layers.test(ae.layers)){let rn=Vt.side;Vt.side=mn,Vt.needsUpdate=!0,Er(je,re,ae,Ne,Vt,Et),Vt.side=rn,Vt.needsUpdate=!0,vt=!0}}vt===!0&&(pt.updateMultisampleRenderTarget(Ee),pt.updateRenderTargetMipmap(Ee))}U.setRenderTarget(He,Ve,at),U.setClearColor(he,we),it!==void 0&&(ae.viewport=it),U.toneMapping=lt}function zs(P,J,re){let ae=J.isScene===!0?J.overrideMaterial:null;for(let Z=0,Ee=P.length;Z<Ee;Z++){let ke=P[Z],{object:He,geometry:Ve,group:at}=ke,lt=ke.material;lt.allowOverride===!0&&ae!==null&&(lt=ae),He.layers.test(re.layers)&&Er(He,J,re,Ve,lt,at)}}function Er(P,J,re,ae,Z,Ee){P.onBeforeRender(U,J,re,ae,Z,Ee),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(U,J,re,ae,P,Ee),Z.transparent===!0&&Z.side===xn&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,U.renderBufferDirect(re,J,ae,Z,P,Ee),Z.side=Ci,Z.needsUpdate=!0,U.renderBufferDirect(re,J,ae,Z,P,Ee),Z.side=xn):U.renderBufferDirect(re,J,ae,Z,P,Ee),P.onAfterRender(U,J,re,ae,Z,Ee)}function le(P,J,re){J.isScene!==!0&&(J=Ct);let ae=nt.get(P),Z=D.state.lights,Ee=D.state.shadowsArray,ke=Z.state.version,He=ue.getParameters(P,Z.state,Ee,J,re),Ve=ue.getProgramCacheKey(He),at=ae.programs;ae.environment=P.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(P.isMeshStandardMaterial?w:O).get(P.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,at===void 0&&(P.addEventListener("dispose",Je),at=new Map,ae.programs=at);let lt=at.get(Ve);if(lt!==void 0){if(ae.currentProgram===lt&&ae.lightsStateVersion===ke)return cs(P,He),lt}else He.uniforms=ue.getUniforms(P),P.onBeforeCompile(He,U),lt=ue.acquireProgram(He,Ve),at.set(Ve,lt),ae.uniforms=He.uniforms;let it=ae.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(it.clippingPlanes=Oe.uniform),cs(P,He),ae.needsLights=Dh(P),ae.lightsStateVersion=ke,ae.needsLights&&(it.ambientLightColor.value=Z.state.ambient,it.lightProbe.value=Z.state.probe,it.directionalLights.value=Z.state.directional,it.directionalLightShadows.value=Z.state.directionalShadow,it.spotLights.value=Z.state.spot,it.spotLightShadows.value=Z.state.spotShadow,it.rectAreaLights.value=Z.state.rectArea,it.ltc_1.value=Z.state.rectAreaLTC1,it.ltc_2.value=Z.state.rectAreaLTC2,it.pointLights.value=Z.state.point,it.pointLightShadows.value=Z.state.pointShadow,it.hemisphereLights.value=Z.state.hemi,it.directionalShadowMap.value=Z.state.directionalShadowMap,it.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,it.spotShadowMap.value=Z.state.spotShadowMap,it.spotLightMatrix.value=Z.state.spotLightMatrix,it.spotLightMap.value=Z.state.spotLightMap,it.pointShadowMap.value=Z.state.pointShadowMap,it.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=lt,ae.uniformsList=null,lt}function pi(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=br.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function cs(P,J){let re=nt.get(P);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function bl(P,J,re,ae,Z){J.isScene!==!0&&(J=Ct),pt.resetTextureUnits();let Ee=J.fog,ke=ae.isMeshStandardMaterial?J.environment:null,He=C===null?U.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ws,Ve=(ae.isMeshStandardMaterial?w:O).get(ae.envMap||ke),at=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),it=!!re.morphAttributes.position,vt=!!re.morphAttributes.normal,St=!!re.morphAttributes.color,ye=Di;ae.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=U.toneMapping);let kt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,je=kt!==void 0?kt.length:0,Ne=nt.get(ae),Vt=D.state.lights;if(fe===!0&&(ge===!0||P!==j)){let Xt=P===j&&ae.id===H;Oe.setState(ae,P,Xt)}let Et=!1;ae.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Vt.state.version||Ne.outputColorSpace!==He||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Ve||ae.fog===!0&&Ne.fog!==Ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Oe.numPlanes||Ne.numIntersection!==Oe.numIntersection)||Ne.vertexAlphas!==at||Ne.vertexTangents!==lt||Ne.morphTargets!==it||Ne.morphNormals!==vt||Ne.morphColors!==St||Ne.toneMapping!==ye||Ne.morphTargetsCount!==je)&&(Et=!0):(Et=!0,Ne.__version=ae.version);let rn=Ne.currentProgram;Et===!0&&(rn=le(ae,J,Z));let hn=!1,Mn=!1,$t=!1,Ut=rn.getUniforms(),Kt=Ne.uniforms;if(qe.useProgram(rn.program)&&(hn=!0,Mn=!0,$t=!0),ae.id!==H&&(H=ae.id,Mn=!0),hn||j!==P){qe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ut.setValue(G,"projectionMatrix",P.projectionMatrix),Ut.setValue(G,"viewMatrix",P.matrixWorldInverse);let an=Ut.map.cameraPosition;an!==void 0&&an.setValue(G,Ue.setFromMatrixPosition(P.matrixWorld)),zt.logarithmicDepthBuffer&&Ut.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ut.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,Mn=!0,$t=!0)}if(Z.isSkinnedMesh){Ut.setOptional(G,Z,"bindMatrix"),Ut.setOptional(G,Z,"bindMatrixInverse");let Xt=Z.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Ut.setValue(G,"boneTexture",Xt.boneTexture,pt))}Z.isBatchedMesh&&(Ut.setOptional(G,Z,"batchingTexture"),Ut.setValue(G,"batchingTexture",Z._matricesTexture,pt),Ut.setOptional(G,Z,"batchingIdTexture"),Ut.setValue(G,"batchingIdTexture",Z._indirectTexture,pt),Ut.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(G,"batchingColorTexture",Z._colorsTexture,pt));let fn=re.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Xe.update(Z,re,rn),(Mn||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,Ut.setValue(G,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Kt.envMap.value=Ve,Kt.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&J.environment!==null&&(Kt.envMapIntensity.value=J.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=G3()),Mn&&(Ut.setValue(G,"toneMappingExposure",U.toneMappingExposure),Ne.needsLights&&Hn(Kt,$t),Ee&&ae.fog===!0&&Qe.refreshFogUniforms(Kt,Ee),Qe.refreshMaterialUniforms(Kt,ae,Te,Se,D.state.transmissionRenderTarget[P.id]),br.upload(G,pi(Ne),Kt,pt)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(br.upload(G,pi(Ne),Kt,pt),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ut.setValue(G,"center",Z.center),Ut.setValue(G,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(G,"normalMatrix",Z.normalMatrix),Ut.setValue(G,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Xt=ae.uniformsGroups;for(let an=0,Bs=Xt.length;an<Bs;an++){let Sn=Xt[an];Pe.update(Sn,rn),Pe.bind(Sn,rn)}}return rn}function Hn(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Dh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,J,re){let ae=nt.get(P);ae.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),nt.get(P.texture).__webglTexture=J,nt.get(P.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,J){let re=nt.get(P);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0};let Ml=G.createFramebuffer();this.setRenderTarget=function(P,J=0,re=0){C=P,q=J,I=re;let ae=!0,Z=null,Ee=!1,ke=!1;if(P){let Ve=nt.get(P);if(Ve.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(G.FRAMEBUFFER,null),ae=!1;else if(Ve.__webglFramebuffer===void 0)pt.setupRenderTarget(P);else if(Ve.__hasExternalTextures)pt.rebindTextures(P,nt.get(P.texture).__webglTexture,nt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let it=P.depthTexture;if(Ve.__boundDepthTexture!==it){if(it!==null&&nt.has(it)&&(P.width!==it.image.width||P.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(P)}}let at=P.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ke=!0);let lt=nt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(lt[J])?Z=lt[J][re]:Z=lt[J],Ee=!0):P.samples>0&&pt.useMultisampledRTT(P)===!1?Z=nt.get(P).__webglMultisampledFramebuffer:Array.isArray(lt)?Z=lt[re]:Z=lt,ie.copy(P.viewport),ce.copy(P.scissor),me=P.scissorTest}else ie.copy(Q).multiplyScalar(Te).floor(),ce.copy(pe).multiplyScalar(Te).floor(),me=Re;if(re!==0&&(Z=Ml),qe.bindFramebuffer(G.FRAMEBUFFER,Z)&&ae&&qe.drawBuffers(P,Z),qe.viewport(ie),qe.scissor(ce),qe.setScissorTest(me),Ee){let Ve=nt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ve.__webglTexture,re)}else if(ke){let Ve=J;for(let at=0;at<P.textures.length;at++){let lt=nt.get(P.textures[at]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+at,lt.__webglTexture,re,Ve)}}else if(P!==null&&re!==0){let Ve=nt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ve.__webglTexture,re)}H=-1},this.readRenderTargetPixels=function(P,J,re,ae,Z,Ee,ke,He=0){if(!(P&&P.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=nt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){qe.bindFramebuffer(G.FRAMEBUFFER,Ve);try{let at=P.textures[He],lt=at.format,it=at.type;if(!zt.textureFormatReadable(lt)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(it)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-ae&&re>=0&&re<=P.height-Z&&(P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He),G.readPixels(J,re,ae,Z,ct.convert(lt),ct.convert(it),Ee))}finally{let at=C!==null?nt.get(C).__webglFramebuffer:null;qe.bindFramebuffer(G.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(P,J,re,ae,Z,Ee,ke,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=nt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve)if(J>=0&&J<=P.width-ae&&re>=0&&re<=P.height-Z){qe.bindFramebuffer(G.FRAMEBUFFER,Ve);let at=P.textures[He],lt=at.format,it=at.type;if(!zt.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,vt),G.bufferData(G.PIXEL_PACK_BUFFER,Ee.byteLength,G.STREAM_READ),P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He),G.readPixels(J,re,ae,Z,ct.convert(lt),ct.convert(it),0);let St=C!==null?nt.get(C).__webglFramebuffer:null;qe.bindFramebuffer(G.FRAMEBUFFER,St);let ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Pp(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,vt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ee),G.deleteBuffer(vt),G.deleteSync(ye),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,J=null,re=0){let ae=Math.pow(2,-re),Z=Math.floor(P.image.width*ae),Ee=Math.floor(P.image.height*ae),ke=J!==null?J.x:0,He=J!==null?J.y:0;pt.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,ke,He,Z,Ee),qe.unbindTexture()};let Sl=G.createFramebuffer(),Tl=G.createFramebuffer();this.copyTextureToTexture=function(P,J,re=null,ae=null,Z=0,Ee=null){Ee===null&&(Z!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Z,Z=0):Ee=0);let ke,He,Ve,at,lt,it,vt,St,ye,kt=P.isCompressedTexture?P.mipmaps[Ee]:P.image;if(re!==null)ke=re.max.x-re.min.x,He=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,at=re.min.x,lt=re.min.y,it=re.isBox3?re.min.z:0;else{let fn=Math.pow(2,-Z);ke=Math.floor(kt.width*fn),He=Math.floor(kt.height*fn),P.isDataArrayTexture?Ve=kt.depth:P.isData3DTexture?Ve=Math.floor(kt.depth*fn):Ve=1,at=0,lt=0,it=0}ae!==null?(vt=ae.x,St=ae.y,ye=ae.z):(vt=0,St=0,ye=0);let je=ct.convert(J.format),Ne=ct.convert(J.type),Vt;J.isData3DTexture?(pt.setTexture3D(J,0),Vt=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(pt.setTexture2DArray(J,0),Vt=G.TEXTURE_2D_ARRAY):(pt.setTexture2D(J,0),Vt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);let Et=G.getParameter(G.UNPACK_ROW_LENGTH),rn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),hn=G.getParameter(G.UNPACK_SKIP_PIXELS),Mn=G.getParameter(G.UNPACK_SKIP_ROWS),$t=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,kt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,kt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,at),G.pixelStorei(G.UNPACK_SKIP_ROWS,lt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Ut=P.isDataArrayTexture||P.isData3DTexture,Kt=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){let fn=nt.get(P),Xt=nt.get(J),an=nt.get(fn.__renderTarget),Bs=nt.get(Xt.__renderTarget);qe.bindFramebuffer(G.READ_FRAMEBUFFER,an.__webglFramebuffer),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bs.__webglFramebuffer);for(let Sn=0;Sn<Ve;Sn++)Ut&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nt.get(P).__webglTexture,Z,it+Sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nt.get(J).__webglTexture,Ee,ye+Sn)),G.blitFramebuffer(at,lt,ke,He,vt,St,ke,He,G.DEPTH_BUFFER_BIT,G.NEAREST);qe.bindFramebuffer(G.READ_FRAMEBUFFER,null),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||nt.has(P)){let fn=nt.get(P),Xt=nt.get(J);qe.bindFramebuffer(G.READ_FRAMEBUFFER,Sl),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Tl);for(let an=0;an<Ve;an++)Ut?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fn.__webglTexture,Z,it+an):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fn.__webglTexture,Z),Kt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.__webglTexture,Ee,ye+an):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xt.__webglTexture,Ee),Z!==0?G.blitFramebuffer(at,lt,ke,He,vt,St,ke,He,G.COLOR_BUFFER_BIT,G.NEAREST):Kt?G.copyTexSubImage3D(Vt,Ee,vt,St,ye+an,at,lt,ke,He):G.copyTexSubImage2D(Vt,Ee,vt,St,at,lt,ke,He);qe.bindFramebuffer(G.READ_FRAMEBUFFER,null),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Kt?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Vt,Ee,vt,St,ye,ke,He,Ve,je,Ne,kt.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,Ee,vt,St,ye,ke,He,Ve,je,kt.data):G.texSubImage3D(Vt,Ee,vt,St,ye,ke,He,Ve,je,Ne,kt):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ee,vt,St,ke,He,je,Ne,kt.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ee,vt,St,kt.width,kt.height,je,kt.data):G.texSubImage2D(G.TEXTURE_2D,Ee,vt,St,ke,He,je,Ne,kt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Et),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,rn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,hn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Mn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$t),Ee===0&&J.generateMipmaps&&G.generateMipmap(Vt),qe.unbindTexture()},this.initRenderTarget=function(P){nt.get(P).__webglFramebuffer===void 0&&pt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?pt.setTextureCube(P,0):P.isData3DTexture?pt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?pt.setTexture2DArray(P,0):pt.setTexture2D(P,0),qe.unbindTexture()},this.resetState=function(){q=0,I=0,C=null,qe.reset(),V.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var c0=typeof document=="undefined"?"/":document.documentElement.getAttribute("data-base")||"/",rt=[{id:"allerta",t:"Allerta meteo",p:[-13,16],y:12,cam:[17,-.25,1.2],i:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona.",si:["Controlla il colore della tua zona quando è previsto maltempo.","Segui gli avvisi del Comune.","Fissa o porta in casa vasi e oggetti che il vento può far cadere."],no:["Non pensare che verde significhi rischio zero: un temporale improvviso è sempre possibile.","Non aspettare l’ultimo momento per organizzarti."],l:["allerte-meteo/","Guarda l’allerta di oggi"],v:"Il colore dell’allerta dice quanto possono essere gravi gli effetti previsti nella tua zona. Verde, giallo, arancione, rosso. Controlla la tua zona, e segui gli avvisi del Comune."},{id:"casa",t:"Il kit di emergenza",p:[7,21],y:10,cam:[13.5,.12,1.2],on:"Apri lo zaino",off:"Richiudi lo zaino",i:"Prepara uno zaino pronto da prendere e tienilo vicino all’uscita. Accordati prima con la tua famiglia.",si:["Metti nello zaino acqua, cibo a lunga conservazione, torcia, radio a pile e medicine.","Aggiungi le copie dei documenti e i numeri importanti scritti su carta.","Scegli con la famiglia due punti di ritrovo: uno vicino a casa e uno più lontano.","Impara dove si chiudono gas, acqua e luce.","Controlla lo zaino almeno due volte l’anno."],no:["Non riempire troppo lo zaino: devi riuscire a portarlo.","Non dimenticare le necessità di bambini, anziani, persone con disabilità e animali."],l:["rischi-prevenzione/kit-emergenza/","Prepara il tuo kit"],v:"Prepara uno zaino, e tienilo vicino all’uscita. Dentro metti acqua, cibo, torcia, radio, medicine e copie dei documenti. E decidi con la tua famiglia dove ritrovarvi."},{id:"temporale",t:"Temporali e vento",p:[-33,10],y:9,cam:[27,-.6,1.34],on:"Fai arrivare il temporale",off:"Fai tornare il sereno",i:"Se senti un tuono, anche lontano, il temporale è già vicino. Cerca subito un riparo.",si:["Entra in un edificio. Se non ce ne sono, ripara in auto con i finestrini chiusi.","Se sei in acqua, esci e allontanati dalla riva.","Aspetta 30 minuti dopo l’ultimo tuono prima di uscire.","Con vento forte stai lontano da alberi, impalcature e cartelloni."],no:["Non ripararti sotto un albero isolato.","Non restare vicino a recinzioni e strutture metalliche.","In casa non usare apparecchi collegati alla corrente."],l:["rischi-prevenzione/temporali-intensi/","Approfondisci temporali e fulmini"],v:"Se senti un tuono, il temporale è già vicino. Entra in un edificio, oppure in auto con i finestrini chiusi. Mai sotto un albero isolato. E aspetta trenta minuti dall’ultimo tuono."},{id:"alluvione",t:"Alluvione",p:[32,9],y:8,cam:[23,-.12,1.02],range:"Alza il livello dell’acqua",i:"L’acqua sale in fretta. Sottopassi, garage e cantine sono i primi ad allagarsi.",si:["Sali ai piani superiori senza usare l’ascensore.","Chiudi il gas e disattiva l’impianto elettrico, solo se puoi farlo in sicurezza.","All’aperto raggiungi un punto più alto, lontano da pendii e scarpate.","Dopo, aspetta le indicazioni delle autorità prima di rientrare."],no:["Non scendere in cantina o in garage per salvare l’auto o altri beni.","Non entrare in un sottopasso allagato, a piedi o in auto.","Non camminare nell’acqua: anche pochi centimetri possono farti cadere.","Non fermarti su ponti e argini."],l:["rischi-prevenzione/rischio-idrogeologico/","Approfondisci il rischio idrogeologico"],v:"L’acqua sale in fretta. Vai ai piani alti, senza ascensore. Non scendere mai in cantina o in garage, e non entrare in un sottopasso allagato. Bastano pochi centimetri d’acqua per farti cadere."},{id:"frana",t:"Frana",p:[26,-24],y:15,cam:[22,.12,1.05],on:"Fai scendere la frana",off:"Ricomincia",i:"Dopo piogge intense un pendio può cedere. Crepe nel terreno e muri che si inclinano sono segnali da non ignorare.",si:["Allontanati subito, di lato rispetto alla frana, verso un punto più alto e stabile.","Se non riesci a scappare, rannicchiati e proteggi la testa.","Se sei in strada, segnala il pericolo alle altre auto.","Segnala al Comune crepe, muri inclinati e piccole frane."],no:["Non fermarti sotto pali e tralicci.","Non avvicinarti al bordo della frana.","Non tornare nella zona: il terreno può muoversi ancora."],l:["comunicazioni/2026-11-12-frane-video-3d/","Guarda il video in 3D sulle frane"],v:"Dopo piogge intense, un pendio può franare. Allontanati in fretta verso un punto più alto e stabile. E non tornare indietro: il terreno può muoversi ancora."},{id:"terremoto",t:"Terremoto",p:[17,-7],y:14,cam:[19,.12,1.2],on:"Avvia la scossa",off:"Ferma la scossa",i:"Durante la scossa resta dove sei e riparati. Non correre fuori.",si:["Riparati sotto un tavolo resistente, sotto una trave o nel vano di una porta in un muro portante.","All’aperto allontanati da edifici, alberi, lampioni e linee elettriche.","Dopo la scossa metti le scarpe, chiudi gas, acqua e luce ed esci con prudenza.","Raggiungi l’area di attesa più vicina."],no:["Non precipitarti verso le scale e non usare l’ascensore.","Non restare al centro della stanza o vicino a mobili alti.","Non occupare telefono e strade: servono ai soccorsi."],l:["rischi-prevenzione/rischio-sismico/","Approfondisci il rischio sismico"],v:"Durante la scossa, resta dove sei e riparati sotto un tavolo resistente, o vicino a un muro portante. Non usare l’ascensore. Dopo la scossa esci con prudenza e raggiungi l’area di attesa."},{id:"incendio",t:"Incendio di bosco",p:[-34,-15],y:15,cam:[27,-.5,1.16],on:"Cambia la direzione del vento",off:"Cambia ancora il vento",i:"Il fuoco segue il vento e può cambiare direzione in pochi minuti. Quasi sempre lo provoca l’uomo.",si:["Se vedi fumo o fiamme chiama subito il 112 e spiega dove sei.","Cerca una via di fuga sicura, come una strada o un corso d’acqua.","Allontanati dalla direzione in cui il vento spinge il fumo.","Lascia libere le strade per i mezzi di soccorso."],no:["Non gettare mozziconi o fiammiferi accesi.","Non parcheggiare con la marmitta sull’erba secca.","Non accendere fuochi quando c’è vento.","Non fermarti a guardare l’incendio."],l:["rischi-prevenzione/rischio-incendio/","Approfondisci il rischio incendio"],v:"Il fuoco segue il vento, e può cambiare direzione in pochi minuti. Se vedi fumo, chiama subito l’uno uno due. Poi cerca una via di fuga sicura, come una strada o un corso d’acqua."},{id:"neve",t:"Neve e ghiaccio",p:[0,-27],y:16,cam:[21,-.1,1.12],on:"Fai passare lo spazzaneve",off:"Fai nevicare di nuovo",i:"Spostati solo se serve e lascia libera la strada ai mezzi che la puliscono.",si:["Tieni pronti pala, sale e catene o pneumatici invernali.","Se devi guidare, vai piano, usa il freno motore e tieni la distanza.","Togli la neve davanti all’ingresso.","Fai attenzione alle lastre di neve che cadono dai tetti.","In montagna leggi il bollettino valanghe prima di partire e porta con te ARTVA, sonda e pala."],no:["Non buttare in strada la neve che togli.","Non usare moto, bici e monopattini.","Non intralciare i mezzi spazzaneve.","Fuori pista non andare mai da solo."],l:["conoscere/catalogo-dei-rischi/rischio-neve-gelo/","Approfondisci neve e gelo"],v:"Con la neve e con il ghiaccio, spostati solo se serve. In auto vai piano, usa il freno motore e tieni la distanza. E lascia passare i mezzi spazzaneve."},{id:"112",h:"chiamata-112",t:"Chiama il 112",p:[2,40],y:8,cam:[16,.1,.86],tg:[2.2,4.6,41.6],on:"Fai arrivare i soccorsi",off:"Ricomincia",i:"Il 112 è il numero unico per le emergenze. È gratuito e funziona anche senza credito.",si:["Spiega dove sei: comune, via, numero civico o un punto riconoscibile.","Racconta che cosa è successo e quante persone sono coinvolte.","Rispondi con calma alle domande.","Di’ come ti chiami e lascia il tuo numero di telefono."],no:["Non chiudere la chiamata prima che te lo dica l’operatore.","Non chiamare il 112 per chiedere informazioni sul meteo o sulla viabilità.","Non dare per scontato che abbia già chiamato qualcun altro."],l:["numeri-utili/","Salva i numeri utili"],v:"Per ogni emergenza, chiama l’uno uno due. È gratuito. Spiega dove sei, che cosa è successo e quante persone sono coinvolte. Poi rispondi alle domande, e non chiudere finché non te lo dicono."},{id:"attesa",h:"area-di-attesa",t:"Area di attesa",p:[22,33],y:8,cam:[17,.3,1.1],on:"Raggiungi l’area di attesa",off:"Ricomincia",i:"È un luogo sicuro all’aperto dove ritrovarsi subito dopo un terremoto o un’evacuazione. Qui ricevi le prime informazioni.",si:["Scopri oggi qual è l’area più vicina a casa, alla scuola e al lavoro.","Vai a piedi, se puoi.","Fatti registrare e segui le indicazioni di chi gestisce l’area.","A Genzano di Roma le aree di attesa sono 10: segui i cartelli."],no:["Non usare l’auto se non è necessario: le strade servono ai soccorsi.","Non tornare in casa finché le autorità non lo permettono."],l:["aree-attesa/","Trova la tua area di attesa"],v:"L’area di attesa è un luogo sicuro all’aperto, dove ritrovarsi subito dopo un terremoto o un’evacuazione. Scopri oggi qual è la più vicina a casa tua, e raggiungila a piedi."},{id:"coc",t:"Centro operativo comunale",p:[0,0],y:17,cam:[15.5,.05,.56],on:"Apri il tetto del municipio",off:"Richiudi il tetto",i:"Nelle emergenze il Comune apre il Centro operativo comunale (COC). Da qui il sindaco coordina soccorsi e assistenza.",si:["Segui le comunicazioni ufficiali del Comune.","Segnala al Comune chi ha bisogno di assistenza, come persone sole o con disabilità.","Leggi il piano di protezione civile del tuo Comune prima che serva."],no:["Non diffondere notizie che non arrivano da fonti ufficiali.","Non chiamare il 112 per avere informazioni: serve a chi è in pericolo."],l:["piano-emergenza/","Leggi il piano di emergenza comunale"],v:"Nelle emergenze, il Comune apre il Centro operativo comunale. Da qui il sindaco coordina soccorsi e assistenza. Segui solo le comunicazioni ufficiali."},{id:"ricovero",h:"area-di-ricovero",t:"Area di ricovero",p:[-18,34],y:8,cam:[25,-.12,.96],tg:[-17.6,4.6,34.6],on:"Monta le tende",off:"Smonta le tende",i:"Qui trova un alloggio temporaneo chi non può tornare a casa. I volontari montano tende e servizi e assistono le persone.",si:["Fatti registrare all’arrivo.","Mostra la scheda con medicine, allergie e altri bisogni a chi ti accoglie.","Porta con te lo zaino di emergenza.","Se vuoi aiutare, diventa volontario: la formazione si fa prima dell’emergenza."],no:["Non andare nelle zone colpite di tua iniziativa: puoi intralciare i soccorsi.","Non confonderla con l’area di attesa, dove si va subito dopo l’evento."],l:["diventa-volontario/","Diventa volontario"],v:"Chi non può tornare a casa, trova qui un alloggio temporaneo. I volontari montano le tende e assistono le persone. Vuoi dare una mano? Diventa volontario."}];rt.push({id:"calore",t:"Ondata di calore",p:[-47,27],y:11,cam:[17,-.45,1.16],tg:[-47,5.9,27],on:"Alza la temperatura",off:"Rinfresca l’aria",i:"Il caldo intenso può mettere in pericolo la salute, soprattutto di anziani, bambini piccoli e persone malate.",si:["Bevi acqua anche se non hai sete.","Stai al fresco o all’ombra dalle 11 alle 18.","Abbassa le tapparelle quando il sole batte sulle finestre.","Chiama o visita i vicini anziani e chi vive da solo.","Controlla il bollettino sul caldo del Ministero della Salute."],no:["Non lasciare mai persone o animali in un’auto parcheggiata al sole.","Non fare sforzi nelle ore più calde.","Non bere alcolici."],l:["rischi-prevenzione/ondate-di-calore/","Approfondisci caldo e ondate di calore"],v:"Con il caldo intenso, bevi acqua anche se non hai sete. Stai al fresco dalle undici alle diciotto. E chiama i vicini anziani, o chi vive da solo. Mai lasciare qualcuno in un’auto al sole."},{id:"siccita",t:"Siccità e crisi idrica",p:[-54,-5],y:10,cam:[16,-1.2,1.1],tg:[-54,4.4,-2.6],on:"Abbassa il livello del bacino",off:"Riempi il bacino",i:"Quando manca la pioggia l’acqua può essere razionata. Ogni litro risparmiato conta.",si:["Rispetta le ordinanze del Comune sull’uso dell’acqua.","Fai docce brevi e chiudi il rubinetto mentre ti lavi i denti.","Usa lavatrice e lavastoviglie solo a pieno carico.","Ripara le perdite in casa e segnala al gestore quelle in strada.","Controlla che i vicini fragili abbiano acqua."],no:["Non bere da pozzi, sorgenti o fontanili non controllati.","Non usare acqua potabile per lavare auto e cortili.","Non accumulare scorte eccessive."],l:["rischi-prevenzione/siccita/","Approfondisci siccità e crisi idrica"],v:"Quando manca la pioggia, ogni litro conta. Rispetta le ordinanze del Comune, fai docce brevi e ripara le perdite. E non bere da pozzi o sorgenti non controllati."},{id:"incendio-casa",t:"Incendio in casa",p:[18,51],y:12,cam:[16.5,.14,1.24],tg:[17.6,6.6,50],on:"Chiudi la porta",off:"Riapri la porta",i:"Il fumo è più pericoloso delle fiamme. Una porta chiusa rallenta il fuoco e ti fa guadagnare tempo.",si:["Esci subito e chiudi le porte dietro di te.","Usa le scale e chiama il 112 quando sei al sicuro.","Se c’è fumo abbassati: vicino al pavimento si respira meglio.","Se non puoi uscire, chiudi la porta, metti panni bagnati nelle fessure e fatti vedere dalla finestra."],no:["Non usare l’ascensore.","Non aprire una porta calda: dall’altra parte c’è il fuoco.","Non rientrare per recuperare oggetti.","Non gettare acqua sull’olio che brucia.","Non usare acqua su apparecchi elettrici in tensione."],l:["comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/","Approfondisci gli incendi in casa"],v:"In casa, il fumo è più pericoloso delle fiamme. Esci, chiudi le porte dietro di te e usa le scale. Se non puoi uscire, chiudi la porta e metti panni bagnati nelle fessure."},{id:"gas",h:"fuga-di-gas",t:"Gas e monossido",p:[51,19],y:9,cam:[13.5,.12,1.2],tg:[52,5.1,17.9],on:"Apri porta e finestre",off:"Richiudi tutto",i:"Il gas di casa ha un odore forte. Il monossido di carbonio invece non si vede e non si sente: per questo è più insidioso. Qui il gas è giallo solo per fartelo vedere.",si:["Se senti odore di gas apri porte e finestre. Chiudi il rubinetto solo se lo raggiungi subito.","Esci e chiama il 112 da fuori.","Fai controllare ogni anno caldaia, stufe e canna fumaria da un tecnico.","Se più persone in casa hanno mal di testa, nausea o vertigini, aprite le finestre, uscite tutti e chiamate il 112 da fuori."],no:["Non accendere luci, fiamme o apparecchi elettrici e non usare il telefono in casa.","Non usare bracieri, barbecue o generatori al chiuso.","Non tappare le prese d’aria."],l:["comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/","Approfondisci il monossido di carbonio"],v:"Se senti odore di gas, apri porte e finestre, esci e chiama l’uno uno due da fuori. Non accendere luci o fiamme. Attenzione anche al monossido: non ha odore. Fai controllare la caldaia da un tecnico."},{id:"blackout",t:"Blackout",p:[40,41],y:10,cam:[17,-.05,1.16],tg:[40,5.4,40.6],on:"Togli la corrente",off:"Riporta la corrente",i:"Di solito la corrente torna presto. Con una torcia e una radio a pile puoi aspettare in sicurezza.",si:["Usa la torcia, non le candele.","Stacca gli elettrodomestici e lascia accesa una sola lampada, per capire quando torna la corrente.","Tieni chiusi frigorifero e congelatore.","Quando torna la corrente, riaccendi gli apparecchi uno alla volta."],no:["Non usare generatori, barbecue o fornelli da campeggio al chiuso.","Non usare l’ascensore.","Non chiamare il 112 se non c’è un pericolo reale."],l:["rischi-prevenzione/blackout/","Approfondisci il blackout"],v:"Se manca la corrente, usa la torcia e non le candele. Stacca gli elettrodomestici, e tieni chiusi frigorifero e congelatore. Mai accendere un generatore al chiuso."},{id:"scuola",t:"Emergenza a scuola",p:[-2,53],y:12,cam:[20,.1,1.08],tg:[-1.5,5.2,53],on:"Avvia l’evacuazione",off:"Ricomincia",i:"Ogni scuola ha un piano di emergenza e un punto di raccolta. Le prove servono a sapere già cosa fare.",si:["Ascolta l’insegnante e segui il percorso indicato.","Con il terremoto riparati sotto il banco ed esci solo quando te lo dicono.","Raggiungi il punto di raccolta con la tua classe.","Avvisa subito se manca un compagno o se qualcuno sta male."],no:["Non correre e non usare l’ascensore.","Non tornare indietro per zaino o telefono.","Non diffondere voci o messaggi non verificati."],l:["rischi-prevenzione/scuole-genzano-rischi-locali/","Approfondisci scuole e rischi locali"],v:"A scuola, ascolta l’insegnante e segui il percorso indicato. Non correre, e non tornare indietro per lo zaino. Raggiungi il punto di raccolta con la tua classe."},{id:"sostanze",h:"sostanze-pericolose",t:"Sostanze pericolose",p:[55,-17],y:11,cam:[21,.3,1.08],tg:[54,4.8,-18],on:"Fai uscire la nube",off:"Ferma la perdita",i:"Un incidente a uno stabilimento o a un’autocisterna può liberare sostanze tossiche. La regola è: entra, chiudi, ascolta. Chi lavora vicino alla perdita indossa una tuta che protegge dalle sostanze chimiche.",si:["Entra nell’edificio più vicino.","Chiudi porte e finestre e spegni ventilazione e condizionatori.","Sigilla le fessure con nastro o panni umidi. Se l’edificio ha più piani, sali ai piani alti: di solito le nubi tossiche pesano più dell’aria. Se le autorità dicono altro, segui le loro istruzioni.","Ascolta radio e canali ufficiali e aspetta il cessato allarme. Se le autorità ordinano di evacuare, esci e segui le istruzioni."],no:["Non attraversare la nube, a piedi o in auto.","Non avvicinarti per curiosità o per fare video.","Non andare a prendere i bambini a scuola durante l’allarme: la scuola applica il proprio piano."],l:["rischi-prevenzione/rischio-industriale/","Approfondisci l’incidente chimico-industriale"],v:"Se c’è una nube tossica, ricorda tre parole: entra, chiudi, ascolta. Entra nell’edificio più vicino, chiudi porte e finestre, e ascolta i canali ufficiali. Non attraversare mai la nube."},{id:"animali",t:"Animali in emergenza",p:[-37,42],y:10,cam:[17,-.3,1.12],tg:[-37,5,42],on:"Metti in salvo gli animali",off:"Ricomincia",i:"Anche gli animali fanno parte del piano familiare. Prepara prima tutto quello che serve a loro.",si:["Prepara cibo, acqua, ciotola, medicine, guinzaglio e trasportino.","Tieni con te il libretto sanitario e una foto recente.","Controlla che il microchip sia registrato con i tuoi dati attuali.","Scrivi nel piano familiare il numero del veterinario.","Con il caldo garantisci sempre acqua e ombra."],no:["Non lasciare mai un animale in auto al sole.","Non portare il cane sull’asfalto rovente.","Non metterti in pericolo per recuperarlo: avvisa i soccorritori."],l:["formazione/kit-calamita-animali/","Prepara il kit per gli animali"],v:"Anche gli animali fanno parte del piano familiare. Prepara cibo, acqua, guinzaglio, trasportino e libretto sanitario. E non metterti in pericolo per recuperarli: avvisa i soccorritori."},{id:"it-alert",t:"IT-alert",p:[48,-1],y:12,cam:[16,.05,1.24],tg:[48,6.6,-1],on:"Fai arrivare il messaggio",off:"Ricomincia",i:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza app.",si:["Leggi tutto il messaggio: dice che cosa succede e che cosa fare.","Avvisa familiari e vicini che potrebbero non averlo ricevuto.","Segui radio, televisione e canali ufficiali.","Se il messaggio inizia con TEST, non devi fare nulla."],no:["Non chiamare il 112 per chiedere informazioni sul messaggio.","Non dare dati o denaro a chi scrive a nome di IT-alert: è una truffa.","Non aspettarti un IT-alert per terremoti, incendi o allerte meteo: per questi non è attivo."],l:["comunicazioni/2026-06-11-it-alert-come-funziona-reagire/","Scopri come funziona IT-alert"],v:"IT-alert è il sistema nazionale di allarme pubblico. Il messaggio arriva sui telefoni accesi nella zona in pericolo, senza installare nulla. Leggilo tutto, segui le indicazioni e avvisa chi ti sta vicino."},{id:"defibrillatore",t:"Arresto cardiaco",p:[-20,52],y:9,cam:[10.5,.25,1.05],tg:[-19.7,4.4,51.9],on:"Porta il defibrillatore",off:"Ricomincia",i:"Se una persona non risponde e non respira normalmente, il cuore può essersi fermato. I primi minuti sono decisivi e tutti possono aiutare.",si:["Se non risponde, chiama subito il 112 e metti il vivavoce. Intanto controlla se respira.","Se non respira normalmente comincia il massaggio cardiaco: mani al centro del torace, da 100 a 120 compressioni al minuto, profonde 5-6 centimetri in un adulto.","Manda qualcuno a prendere il defibrillatore (DAE), accendilo e segui la voce.","Continua fino all’arrivo dei soccorsi."],no:["Non perdere tempo aspettando l’ambulanza senza fare nulla.","Non toccare la persona quando il defibrillatore analizza il ritmo o dà la scarica."],l:["formazione/primo-soccorso/","Impara il primo soccorso"],v:"Se una persona non risponde, chiama subito l’uno uno due. Se non respira normalmente, comincia il massaggio cardiaco, forte e veloce al centro del torace. E manda qualcuno a prendere il defibrillatore."},{id:"dispersi",t:"Persona dispersa",p:[-48,-27],y:14,cam:[18,-.35,1.12],tg:[-48,9.4,-27],on:"Fai partire la ricerca",off:"Ricomincia",i:"Perdersi in un bosco può capitare a tutti. Prima si avvisano i soccorsi, prima iniziano le ricerche.",si:["Se ti perdi fermati, mantieni la calma e chiama il 112.","Descrivi che cosa vedi e da dove sei partito.","Torna sui tuoi passi solo se riconosci la strada ed è sicura.","Prima di partire di’ a qualcuno dove vai e quando torni."],no:["Non andare avanti alla cieca.","Non andare nel bosco da solo o senza telefono carico.","Non aspettare ore prima di segnalare una persona scomparsa."],l:["comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/","Leggi come non perdersi nei boschi"],v:"Se ti perdi nel bosco, fermati e mantieni la calma. Chiama l’uno uno due, e descrivi che cosa vedi. Prima di partire, di’ sempre a qualcuno dove vai e quando torni."},{id:"sede",h:"sala-radio",t:"Volontari e sala radio",p:[-25,-38],y:15,cam:[21,.1,1.05],tg:[-25,8.6,-38],on:"Attiva la squadra",off:"Ricomincia",i:"Dalla sede partono squadre e mezzi. La sala radio tiene i contatti anche quando i telefoni non funzionano.",si:["In emergenza chiama il 112: sono le autorità ad attivare i volontari.","Per segnalazioni di protezione civile non urgenti chiama la Sala operativa della Regione Lazio: 803 555.","Se vuoi aiutare, iscriviti e segui il corso: i volontari si formano prima dell’emergenza."],no:["Non chiamare la sede per chiedere un soccorso urgente.","Non partire da solo verso le zone colpite.","Non intralciare i mezzi di soccorso."],l:["diventa-volontario/","Diventa volontario"],v:"Dalla sede partono squadre e mezzi. E la sala radio tiene i contatti, anche quando i telefoni non funzionano. In emergenza chiama sempre l’uno uno due. Vuoi aiutare? Diventa volontario."},{id:"treno",h:"treno-e-binari",t:"Treno e binari",p:[41,10],y:10,cam:[25,.12,1.02],tg:[42,5.4,10],i:"Un guasto, un’auto o un albero sui binari possono fermare un treno. Scegli una scena e guarda che cosa si fa.",si:["Se il treno si ferma in linea, resta a bordo e segui le indicazioni del personale.","Attraversa i binari solo quando le sbarre sono completamente alzate.","Se resti chiuso fra le sbarre con l’auto, vai avanti e abbatti la sbarra: così escono dai binari le persone e si attivano i segnali che fermano i treni.","Se l’auto non riparte, fai scendere tutti, allontanatevi dai binari e chiama il numero scritto sul cartello del passaggio a livello o il 112.","Se vedi un ostacolo sui binari, stai lontano e chiama il 112."],no:["Non scendere sui binari di tua iniziativa.","Non passare sotto le sbarre e non girarci intorno.","Non provare a togliere un ostacolo dai binari."],l:["numeri-utili/","Vai ai numeri utili"],v:"Se il treno si ferma in mezzo alla linea, resta a bordo e segui il personale. Al passaggio a livello attraversa solo con le sbarre alzate. E se vedi un ostacolo sui binari, stai lontano e chiama il 112."});var W3={allerta:[["Se organizzi un evento all’aperto",["Controlla il bollettino il giorno prima e la mattina stessa.","Segui le ordinanze del Comune: può rinviare o annullare l’evento."]],["Se abiti in un seminterrato",["Con allerta per pioggia non dormire e non restare ai piani interrati."]]],casa:[["Se hai bambini piccoli",["Aggiungi pannolini, latte e un oggetto che li tranquillizzi.","Insegna loro nome, indirizzo e un numero da chiamare."]],["Se prendi medicine o usi apparecchi medici",["Metti nello zaino le medicine per alcuni giorni e la lista delle terapie.","Prepara una batteria di riserva per gli apparecchi."]],["In auto",["Tieni acqua, torcia, coperta termica, giubbotto ad alta visibilità e caricatore."]]],temporale:[["In montagna",["Scendi di quota ed evita creste e vette.","Tieni i piedi uniti, non sdraiarti e stai lontano dalle altre persone."]],["In campeggio",["Ripara in un edificio in muratura o in auto.","In tenda non toccare le pareti e isolati dal terreno."]],["In casa",["Usa il cellulare, non il telefono fisso.","Evita di usare l’acqua e stai lontano da porte e finestre."]],["In auto con vento forte",["Vai piano e fai attenzione all’uscita di gallerie e viadotti."]]],alluvione:[["In auto",["Non entrare in sottopassi e strade allagate.","Se l’acqua ti blocca e puoi uscire senza entrare nella corrente, lascia l’auto e raggiungi un punto più alto.","Se la corrente è forte, resta dentro e chiama il 112."]],["Al piano terra o in un seminterrato",["Sali subito ai piani superiori.","Aiuta anziani e persone con disabilità."]],["Durante l’allerta",["Proteggi i locali al piano strada, solo se non corri pericoli.","Non rischiare per mettere al sicuro l’auto."]],["Quando l’acqua si ritira",["Non bere dal rubinetto finché è vietato.","Butta i cibi toccati dall’acqua.","Non passare sulle strade allagate: possono nascondere buche e tombini aperti."]]],frana:[["In auto",["Fermati prima della frana e avvisa chi arriva.","Resta lontano dai detriti e chiama il 112."]],["Se la frana ha colpito una casa",["Se qualcuno è rimasto intrappolato, chiama il 112 e non entrare nell’area.","Se senti odore di gas non entrare e chiama il 112."]]],terremoto:[["A scuola o al lavoro",["Riparati sotto il banco o la scrivania.","Alla fine della scossa segui il piano di evacuazione."]],["All’aperto",["Allontanati da edifici, alberi, lampioni e linee elettriche."]],["In spiaggia",["Allontanati dalla riva e raggiungi un luogo più alto: può arrivare un maremoto."]],["In sedia a rotelle",["Blocca le ruote, piegati in avanti e copri testa e collo con le braccia o con un cuscino.","Finita la scossa, allontanati dalle finestre e non usare l’ascensore."]]],incendio:[["Se il fuoco è vicino a casa",["Segui subito l’ordine di evacuazione.","Se non puoi uscire, chiudi porte e finestre e sigilla le fessure con panni bagnati."]],["In auto",["Non fermarti lungo la strada.","Lascia passare i mezzi di soccorso."]],["Se sei circondato dal fumo",["Cerca un punto senza vegetazione e stenditi a terra: il fumo sale e così ne respiri meno.","In auto chiudi i finestrini, accendi i fari e rallenta."]]],neve:[["Se devi guidare",["Libera tutta l’auto dalla neve e tieni le luci accese.","Evita frenate e sterzate brusche e non fermarti in salita."]],["A piedi",["Metti scarpe con suola antiscivolo.","Cammina lontano dai cornicioni."]],["Se il tetto è carico di neve",["Fai controllare che regga il peso.","Non salire sul tetto: guardalo da terra e chiama un’impresa."]]],112:[["Se non puoi parlare",["Usa l’app «112 Where Are U»: permette una chiamata muta e invia la tua posizione."]],["Se non parli italiano",["Chiama lo stesso e di’ subito quale lingua parli: possono passarti un interprete."]],["Se è una segnalazione di protezione civile non urgente",["Chiama la Sala operativa della Regione Lazio all’803 555. Se qualcuno è in pericolo chiama sempre il 112."]]],attesa:[["Se non puoi muoverti da solo",["Individua già oggi almeno due persone di fiducia che possano aiutarti a uscire.","Prepara una scheda con medicine, ausili e contatti."]],["Se i tuoi figli sono a scuola",["Non correre a prenderli: la scuola segue il proprio piano.","Chiedi oggi alla scuola dove troverai le comunicazioni per le famiglie."]]],coc:[["Se assisti una persona fragile",["Segnala oggi la sua situazione al Comune o ai servizi sociali."]],["Se leggi una notizia allarmante",["Controllala sui canali del Comune prima di condividerla."]]],ricovero:[["Se hai una terapia salvavita",["Porta le medicine per alcuni giorni e la lista delle terapie.","Dillo subito a chi ti accoglie."]],["Se hai animali",["Porta guinzaglio, trasportino e libretto sanitario.","Chiedi prima al Comune come è prevista l’accoglienza degli animali."]]],calore:[["Se qualcuno ha un colpo di calore",["Se è confuso, ha convulsioni o perde i sensi chiama subito il 112.","Portalo all’ombra, togli i vestiti in più, bagnalo e fagli aria.","Dagli da bere solo se è del tutto sveglio."]],["Se lavori all’aperto",["Fai pause all’ombra e bevi spesso.","Evita i lavori pesanti nelle ore più calde."]],["Se prendi medicine",["Tienile lontano dal caldo.","Non cambiare la terapia senza parlare con il medico."]]],siccita:[["Se l’acqua arriva solo in alcune ore",["Riempi contenitori puliti, coprili e tienili al fresco."]],["Quando l’acqua torna",["Falla scorrere qualche minuto prima di berla.","Segui gli avvisi del gestore."]],["In giardino e nell’orto",["Annaffia la sera e copri il terreno per tenerlo umido."]]],"incendio-casa":[["Se prende fuoco una padella",["Spegni il fornello e copri con un coperchio, se puoi farlo senza bruciarti.","Non usare acqua e non spostare la padella."]],["Se le scale sono piene di fumo",["Resta in casa, chiudi la porta e metti panni bagnati sotto.","Vai alla finestra e fatti vedere."]],["Se brucia un apparecchio elettrico",["Stacca la corrente dal quadro generale, se puoi farlo in sicurezza.","Non usare acqua.","Se il fuoco non si ferma subito, esci e chiama il 112."]]],gas:[["Se rientri e senti odore di gas",["Non suonare il campanello e non accendere la luce.","Esci subito e avvisa i vicini a voce."]],["Se usi una bombola di GPL",["Il GPL è più pesante dell’aria e si raccoglie in basso, anche negli scantinati.","Non lasciare le bombole al sole o vicino a fonti di calore."]],["Se qualcuno è svenuto",["Chiama subito il 112: può essere monossido.","Non entrare in una stanza piena di fumi. Porta fuori la persona solo se puoi farlo senza rischi."]]],blackout:[["Se sei bloccato in ascensore",["Premi il pulsante di allarme e aspetta.","Non forzare le porte."]],["Se usi un apparecchio medico",["Attiva la batteria di riserva.","Se l’apparecchio è salvavita e resta senza corrente, chiama il 112."]],["Il cibo nel congelatore",["Se resta chiuso si conserva fino a 24 ore."]]],scuola:[["Se sei un genitore",["Non andare subito a scuola e non intasare le linee.","Segui le comunicazioni della scuola e del Comune."]],["Se sei in bagno o in corridoio",["Esci con il primo adulto che incontri.","Raggiungi la tua classe al punto di raccolta."]],["Se un compagno ha una disabilità",["L’aiuto è già previsto dal piano: segui le indicazioni dell’insegnante."]]],sostanze:[["In auto",["Chiudi i finestrini e spegni la ventilazione.","Segui le indicazioni delle autorità per allontanarti."]],["Se un’autocisterna con pannelli arancioni ha un incidente o una perdita",["Allontanati e chiama il 112. Fallo anche se vedi fumo o senti un odore insolito.","Riferisci i numeri del pannello solo se li leggi da lontano, senza avvicinarti."]],["Dopo l’allarme",["Arieggia bene la casa.","Non mangiare frutta e verdura dell’orto finché le autorità non lo permettono.","Se hai tosse o bruciore agli occhi chiama il 112."]]],animali:[["Se la casa non è agibile",["Scegli prima un parente, un amico o un luogo che possa ospitare l’animale."]],["Se l’animale è rimasto in una zona evacuata",["Non rientrare: segnala ai soccorritori che è lì."]],["Se trovi un animale ferito",["A Genzano avvisa il servizio veterinario della ASL Roma 6 o i Carabinieri forestali.","Se c’è un pericolo immediato chiama il 112."]]],"it-alert":[["Se il telefono è spento o senza rete",["Il messaggio non arriva: chiedi a chi ti sta vicino e ascolta la radio."]],["Se il telefono è silenzioso",["Il messaggio arriva, ma il suono può non partire."]],["Se non senti bene",["Tieni attivi la vibrazione e il segnale luminoso del telefono.","In base al modello, il messaggio può arrivare anche allo smartwatch collegato."]]],defibrillatore:[["Se non hai mai fatto un corso",["Fai solo le compressioni: l’operatore del 112 ti guida."]],["Se siete in due",["Uno fa il massaggio, l’altro chiama il 112 e cerca il defibrillatore."]],["Se la persona respira normalmente",["Resta con lei, chiama il 112 e controlla che continui a respirare."]]],dispersi:[["Se qualcuno non rientra",["Chiama subito il 112.","Racconta come è vestito, dove andava e se ha bisogno di medicine."]],["Prima di un’escursione",["Installa le app «112 Where Are U» e GeoResQ.","Porta acqua, torcia, fischietto e telefono carico."]],["Se arriva il buio",["Copriti, resta fermo e usa la torcia per farti vedere.","Fischia sei volte in un minuto, poi fai una pausa di un minuto e ripeti."]]],treno:[["Se il treno è fermo al sole",["Chiedi al personale acqua e aiuto per chi sta male.","Se qualcuno perde i sensi chiama il 112."]],["In stazione",["Resta dietro la linea gialla finché il treno non è fermo.","Non attraversare i binari: usa il sottopasso."]],["Se ci sono due binari",["Dopo un treno può arrivarne un altro: aspetta che le sbarre si alzino del tutto."]]],sede:[["Se vuoi diventare volontario",["Leggi i requisiti e compila la domanda sul sito."]],["Se incontri una squadra al lavoro",["Resta fuori dall’area e segui le indicazioni."]]]},q3=[["allerta","Per domani è prevista allerta arancione per temporali. Hai una gita nel bosco.","Rimandi la gita e segui gli avvisi del Comune","Vai lo stesso: è arancione, non rossa","Vai e porti l’ombrello","Con l’arancione i fenomeni possono essere diffusi e pericolosi."],["casa","Stai preparando lo zaino di emergenza. Che cosa non può mancare?","Acqua, torcia, radio a pile e medicine","Il computer e la console","Tutti i vestiti dell’armadio","Lo zaino deve contenere l’essenziale ed essere leggero da portare."],["temporale","Sei in un prato e senti un tuono lontano.","Entri subito in un edificio o in auto","Ti ripari sotto l’albero più alto","Aspetti di vedere se piove","Se senti il tuono il temporale è già vicino. Un albero isolato attira i fulmini."],["alluvione","Piove forte e l’acqua entra in garage, dove c’è la tua auto.","Sali ai piani alti e lasci l’auto dov’è","Scendi di corsa a spostarla","Scendi solo a prendere i documenti dall’auto","Garage e cantine si allagano in pochi minuti: si può restare intrappolati."],["frana","Vedi scendere terra e sassi dal pendio sopra la strada.","Ti allontani in fretta verso un punto più alto e stabile","Ti fermi a filmare","Resti vicino a un traliccio per ripararti","Pali e tralicci possono cadere e la frana può muoversi ancora."],["terremoto","Sei al terzo piano e la casa comincia a tremare.","Ti ripari sotto un tavolo resistente","Corri giù per le scale","Prendi l’ascensore, che è più veloce","Scale e ascensore sono pericolosi durante la scossa."],["incendio","Durante una passeggiata vedi del fumo nel bosco.","Chiami il 112 e spieghi dove sei","Vai a vedere che cosa brucia","Pensi che avrà già chiamato qualcun altro","Non dare per scontato che abbia già chiamato un altro. Prima arrivano i soccorsi, prima si ferma il fuoco."],["neve","Nevica forte e arriva lo spazzaneve.","Lasci libera la strada e aspetti che passi","Lo superi per arrivare prima","Butti in strada la neve del cortile, tanto la toglie lui","La neve buttata in strada intralcia i mezzi che la stanno pulendo."],["112","Hai chiamato il 112. Che cosa dici per prima cosa?","Dove ti trovi","La targa della tua auto","Il tuo codice fiscale","È la prima cosa che chiede l’operatore: senza il luogo i soccorsi non possono partire."],["attesa","La scossa è finita e sei uscito di casa. Dove vai?","Nell’area di attesa più vicina, a piedi","In auto, verso un altro paese","Di nuovo in casa a prendere una giacca","Nell’area di attesa ricevi le prime informazioni e lasci libere le strade."],["coc","In una chat leggi: «Tra un’ora un’altra scossa fortissima».","Non la inoltri e controlli i canali ufficiali","La mandi subito a tutti","Chiami il 112 per sapere se è vero","Oggi nessuno può prevedere l’ora di un terremoto."],["ricovero","Arrivi nell’area di ricovero con la tua famiglia.","Vi fate registrare e segnalate le medicine necessarie","Entrate nella prima tenda libera","Ve ne andate senza dire nulla","La registrazione fa sapere chi è al sicuro e chi ha bisogno di qualcosa."],["calore","Un anziano al parco è confuso e ha la pelle bollente.","Chiami il 112, lo porti all’ombra e lo rinfreschi","Gli fai bere una bibita e lo lasci riposare al sole","Lo accompagni a casa a piedi","Confusione e temperatura alta possono indicare un colpo di calore: è un’emergenza."],["siccita","Il Comune ha limitato l’uso dell’acqua.","Rispetti l’ordinanza e fai docce brevi","Lavi l’auto di notte, così non ti vede nessuno","Riempi la piscina prima che manchi l’acqua","L’acqua che risparmi serve a tutti, prima di tutto per bere."],["incendio-casa","Brucia una stanza e la casa si riempie di fumo.","Esci, chiudi le porte dietro di te e usi le scale","Apri tutte le porte per far uscire il fumo","Prendi l’ascensore","Le porte chiuse rallentano fuoco e fumo. Con un incendio l’ascensore non si usa mai."],["gas","Rientri a casa e senti un forte odore di gas.","Apri porte e finestre, esci e chiami da fuori","Accendi la luce per vedere meglio","Accendi un fiammifero per trovare la perdita","Basta una scintilla per causare un’esplosione."],["blackout","Manca la corrente in tutto il quartiere.","Usi la torcia e tieni chiuso il frigorifero","Accendi il generatore in cantina","Chiami il 112 per sapere quando torna","Un generatore al chiuso produce monossido di carbonio, che può uccidere."],["scuola","A scuola suona l’allarme mentre fai un compito in classe.","Lasci tutto e segui la fila con l’insegnante","Metti via libri e astuccio","Corri fuori per primo","Zaini e corse rallentano tutti e fanno inciampare."],["sostanze","Un’autocisterna perde una nube di fumo giallo vicino a casa tua.","Entri, chiudi porte e finestre e ascolti la radio","Scappi in auto attraverso la nube","Esci sul balcone a guardare","Entra, chiudi, ascolta: di solito al chiuso sei più protetto."],["animali","Devi lasciare casa e hai un gatto.","Lo metti nel trasportino e prendi il libretto","Lo porti in braccio, tanto è tranquillo","Lo lasci in auto sotto il sole mentre cerchi aiuto","Un animale spaventato scappa facilmente. Un’auto al sole diventa caldissima in pochi minuti."],["it-alert","Il telefono suona forte e compare un messaggio IT-alert.","Lo leggi tutto e segui le indicazioni","Lo chiudi: sarà pubblicità","Chiami il 112 per chiedere che cosa significa","Il messaggio dice che cosa succede e che cosa fare."],["defibrillatore","Una persona cade, non risponde e non respira normalmente.","Chiami il 112 e cominci il massaggio cardiaco","La metti seduta e le dai da bere","Aspetti l’ambulanza senza toccarla","I primi minuti sono decisivi: l’operatore del 112 ti guida al telefono."],["dispersi","Ti sei perso nel bosco e il telefono prende.","Ti fermi e chiami il 112","Cammini più in fretta per uscirne","Spegni il telefono per risparmiare la batteria","Chi resta fermo si trova prima, e il telefono aiuta a localizzarti."],["treno","Sei in auto sul passaggio a livello e le sbarre si chiudono davanti e dietro di te.","Vai avanti e abbatti la sbarra","Resti fermo e suoni il clacson","Scendi e provi ad alzare la sbarra","La sbarra abbattuta libera i binari e attiva i segnali che fermano i treni."],["sede","C’è stata un’alluvione in un altro paese e vuoi aiutare.","Contatti un’organizzazione di volontariato e segui le indicazioni","Parti da solo con una pala","Vai a vedere e pubblichi un video","Chi arriva senza coordinamento può mettersi in pericolo e intralciare i soccorsi."]],yl=[["Natura",["allerta","temporale","alluvione","frana","terremoto","incendio","neve","calore","siccita"]],["Casa e città",["casa","incendio-casa","gas","blackout","treno","scuola","sostanze","animali","it-alert"]],["Soccorsi",["112","defibrillatore","dispersi","attesa","coc","ricovero","sede"]]],Tr=["Dipartimento della Protezione Civile, «Sei preparato?»: temporali, vento, neve, frane, alluvioni e crisi idriche","https://rischi.protezionecivile.gov.it/it/meteo-idro/sei-preparato/"],X3={allerta:[["Allerte meteo: che cosa significano i colori","allerte-meteo/"],Tr],casa:[["Kit di emergenza","rischi-prevenzione/kit-emergenza/"],["Piano familiare","piano-familiare/"]],temporale:[Tr,["Temporali intensi","rischi-prevenzione/temporali-intensi/"]],alluvione:[Tr,["Rischio idrogeologico","rischi-prevenzione/rischio-idrogeologico/"]],frana:[Tr,["Frane: riconoscerle e mettersi al sicuro","comunicazioni/2026-11-12-frane-video-3d/"]],terremoto:[["Rischio sismico, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-sismico/"]],incendio:[["Rischio incendi boschivi, sulle indicazioni di «Io non rischio»","rischi-prevenzione/rischio-incendio/"]],neve:[Tr,["Neve e ghiaccio: come prepararsi","comunicazioni/2026-12-02-neve-e-ghiaccio-preparazione/"]],112:[["Numeri utili","numeri-utili/"],["Segnalare un’emergenza al 112","comunicazioni/2026-10-08-segnalare-emergenze-112-come-fare/"],["L’app Where Are U","comunicazioni/2026-04-27-app-where-are-u-112-localizzazione-emergenza/"]],attesa:[["Le aree di attesa di Genzano di Roma","aree-attesa/"],["Piano familiare","piano-familiare/"]],coc:[["Piano di emergenza comunale","piano-emergenza/"],["Il modello di intervento","conoscere/le-quattro-fasi/modello-di-intervento/"]],ricovero:[["Cartografia: le aree di ricovero","cartografia/"],["Piano familiare","piano-familiare/"]],calore:[["Ondate di calore, sulle indicazioni del Ministero della Salute","rischi-prevenzione/ondate-di-calore/"]],siccita:[Tr,["Siccità e crisi idrica","rischi-prevenzione/siccita/"]],"incendio-casa":[["Incendi domestici","comunicazioni/2026-05-13-incendi-domestici-cucina-elettrodomestici/"],["Cosa fare in caso di emergenza","formazione/cosa-fare-in-caso-di/"]],gas:[["Vigili del Fuoco, «Attenti al monossido» (PDF)","https://www.vigilfuoco.it/sites/default/files/noi-docs/14_noivvf_02_2016_attenti%20al%20monossido.pdf"],["Monossido di carbonio","comunicazioni/2026-10-02-monossido-carbonio-intossicazioni/"],["Idee sbagliate: odore di gas","rischi-prevenzione/idee-sbagliate/"]],blackout:[["Blackout","rischi-prevenzione/blackout/"]],scuola:[["Scuole di Genzano e rischi del territorio","rischi-prevenzione/scuole-genzano-rischi-locali/"],["Kit per il docente supplente","formazione/schede-stampabili/kit-docente-supplente/"]],sostanze:[["Rischio chimico-industriale","rischi-prevenzione/rischio-industriale/"],["Io non rischio: industrie, cosa fare","https://iononrischio.protezionecivile.gov.it/it/preparati/industriale/cosa-fare/"],["Dipartimento della Protezione Civile: informazione alla popolazione sul rischio industriale (PDF)","https://www.protezionecivile.gov.it/static/20052ad37957f026e7d7ece33e7ea357/parte-2-linee-guida-linformazione-alla-popolazione.pdf"]],animali:[["Kit calamità per gli animali","formazione/kit-calamita-animali/"],["Piano familiare","piano-familiare/"],["Dossier: gli animali nell’emergenza","dossier/animali-nell-emergenza/"]],"it-alert":[["IT-alert, domande frequenti","https://www.it-alert.gov.it/it/faq/"],["IT-alert: come funziona e come reagire","comunicazioni/2026-06-11-it-alert-come-funziona-reagire/"]],defibrillatore:[["Italian Resuscitation Council, Linee guida 2025, capitolo 4 (PDF)","https://www.ircouncil.it/wp-content/uploads/2026/02/CAPITOLO_4-BLS-ADULTO.pdf"],["Massaggio cardiaco","formazione/primo-soccorso/massaggio-cardiaco/"]],dispersi:[["Perdersi nei boschi dei Castelli Romani","comunicazioni/2026-05-21-perdersi-nei-boschi-castelli-romani/"],["La ricerca dei dispersi","comunicazioni/2026-05-25-ricerca-dispersi-soccorso-volontariato/"]],treno:[["Rete Ferroviaria Italiana, passaggi a livello: l’articolo 147 del Codice della strada","https://www.rfi.it/it/Sicurezza-e-tecnologie/sicurezza-first/guida-ai-comportamenti-sicuri/passaggi-a-livello.html"],["Ministero delle Infrastrutture e dei Trasporti, relazione d’indagine su un urto al passaggio a livello: abbattere le barriere (PDF)","https://www.era.europa.eu/system/files/2023-07/IT%2030.06.2015%20RELAZIONE.pdf"],["Polizia di Stato, regole per viaggiare sicuri: soste impreviste lungo la linea (PDF)","https://www.poliziadistato.it/statics/34/consigli-per-evitare-infortuni--1-.pdf"]],sede:[["Diventa volontario","diventa-volontario/"],["Numeri utili","numeri-utili/"]]};var qt=(()=>{let s=self.AudioContext||self.webkitAudioContext,e=(Q,pe)=>Q+Math.random()*(pe-Q),t=Q=>{try{return localStorage.getItem(Q)!=="0"}catch(pe){return!0}},i=(Q,pe)=>{try{localStorage.setItem(Q,pe?"1":"0")}catch(Re){}},r={musica:t("citta-musica"),effetti:t("citta-effetti")},o={musica:.34,effetti:.8},c=null,u,d,h,v,_,g=0,m=0,S=null,E="",x=0,b=0,L=0,D=0,N=()=>{if(!c)return;let Q=c.currentTime,pe=g?.3:1;u.gain.setTargetAtTime(r.musica?o.musica*pe:0,Q,.35),d.gain.setTargetAtTime(r.effetti?o.effetti*(g?.25:1):0,Q,.15)};function B(){if(!s||c||!self.cittaPronta)return;try{c=new s}catch(K){return}h=c.createDynamicsCompressor(),h.threshold.value=-16,h.ratio.value=6,h.connect(c.destination),u=c.createGain(),d=c.createGain(),u.gain.value=d.gain.value=0,u.connect(h),d.connect(h),v=c.createDelay(1),v.delayTime.value=.42;let Q=c.createGain(),pe=c.createBiquadFilter();Q.gain.value=.38,pe.type="lowpass",pe.frequency.value=1800,v.connect(pe),pe.connect(Q),Q.connect(v),pe.connect(u),_=c.createBuffer(1,c.sampleRate*3,c.sampleRate);let Re=_.getChannelData(0);for(let K=0;K<Re.length;K++)Re[K]=Math.random()*2-1;L=c.currentTime+.3,N(),E&&Y(E,1),setInterval(Ke,200)}let U=(Q,pe,Re,K,fe)=>{Q.gain.setValueAtTime(1e-4,pe),Q.gain.linearRampToValueAtTime(Re,pe+K),Q.gain.exponentialRampToValueAtTime(1e-4,pe+K+fe)};function k(Q,pe,Re,K,fe,ge={}){let Be=c.createOscillator(),Ue=c.createGain();Be.type=ge.tipo||"sine",Be.frequency.setValueAtTime(Q,pe),ge.a&&Be.frequency.exponentialRampToValueAtTime(ge.a,pe+K+fe),U(Ue,pe,Re,K,fe),Be.connect(Ue),Ue.connect(ge.in||d),ge.eco&&Ue.connect(v),Be.start(pe),Be.stop(pe+K+fe+.05)}function q(Q,pe,Re,K,fe,ge,Be={}){let Ue=c.createBufferSource(),We=c.createBiquadFilter(),Ct=c.createGain();Ue.buffer=_,Ue.loop=!0,We.type=fe,We.frequency.setValueAtTime(ge,Q),Be.a&&We.frequency.exponentialRampToValueAtTime(Be.a,Q+Re+K),We.Q.value=Be.q||.7,U(Ct,Q,pe,Re,K),Ue.connect(We),We.connect(Ct),Ct.connect(Be.in||d),Ue.start(Q,e(0,2)),Ue.stop(Q+Re+K+.05)}function I(Q,pe,Re,K,fe={}){let ge=c.createBufferSource(),Be=c.createBiquadFilter(),Ue=c.createGain();ge.buffer=_,ge.loop=!0,Be.type=Re,Be.frequency.value=K,Be.Q.value=fe.q||.7,Ue.gain.value=pe,ge.connect(Be),Be.connect(Ue),Ue.connect(Q),ge.start(0,e(0,2));let We=[ge];if(fe.l){let Ct=c.createOscillator(),xt=c.createGain();Ct.frequency.value=fe.l,xt.gain.value=fe.lf?fe.lf:pe*(fe.lv||.5),Ct.connect(xt),xt.connect(fe.lf?Be.frequency:Ue.gain),Ct.start(),We.push(Ct)}return{n:We,g:Ue,q:Be}}let C=()=>{let Q=c.currentTime+.05;q(Q,.5,.03,.5,"lowpass",420,{a:120}),q(Q+.15,.55,.25,2.6,"lowpass",170,{a:60}),q(Q+.8,.3,.2,1.6,"lowpass",130)},H=()=>{let Q=c.currentTime+.02,pe=e(2300,3300),Re=2+Math.floor(e(0,3));for(let K=0;K<Re;K++)k(pe*e(.95,1.1),Q+K*.13,.045,.015,.07,{a:pe*e(1.1,1.35)})},j=()=>q(c.currentTime+.01,e(.05,.2),.002,e(.02,.06),"bandpass",e(1200,3800),{q:2}),ie=()=>q(c.currentTime+.01,e(.12,.35),.004,e(.08,.22),"bandpass",e(180,620),{q:3}),ce=(Q=6)=>{for(let pe=0;pe<Q;pe++)q(c.currentTime+.05+pe*.3,.34,.006,.09,"bandpass",pe%2?330:400,{q:1.5})},me=()=>q(c.currentTime+.01,.3,.001,.05,"bandpass",1900,{q:2}),he=(Q=.1)=>pe=>I(pe,Q,"bandpass",420,{q:.9,l:.13,lf:190}),we={casa:[null,0,0,()=>{for(let Q=0;Q<14;Q++)q(c.currentTime+Q*.028,.32,.002,.02,"bandpass",1500+Q*130,{q:3})}],allerta:[he(.05),4,H],temporale:[Q=>I(Q,.045,"highpass",1300,{l:.2,lv:.25}),0,0,Q=>Q?C():H()],alluvione:[Q=>{let pe=I(Q,.12,"bandpass",520,{q:.6,l:.31,lf:160});return I(Q,.022,"highpass",2200).n.forEach(Re=>pe.n.push(Re)),pe}],frana:[he(.06),0,0,Q=>{if(!Q)return;let pe=c.currentTime;q(pe,.7,.5,3,"lowpass",210,{a:90});for(let Re=0;Re<22;Re++)setTimeout(()=>c&&E==="frana"&&!m&&ie(),e(200,2800))}],terremoto:[Q=>{let pe=I(Q,1e-4,"lowpass",95);return pe.v=.95,pe},.16,()=>S.on&&q(c.currentTime+.01,e(.03,.1),.003,.05,"bandpass",e(700,1900),{q:5}),Q=>Q&&q(c.currentTime,.4,.4,1.2,"lowpass",160)],incendio:[Q=>I(Q,.17,"lowpass",430,{l:.7,lv:.3}),.09,j,()=>q(c.currentTime,.25,.5,1.4,"bandpass",500,{a:900})],neve:[he(.14),0,0,()=>q(c.currentTime,.3,.5,2.4,"lowpass",260,{a:150})],112:[null,0,0,Q=>{let pe=c.currentTime+.05;if(Q){for(let Re of[0,1])k(425,pe+Re*.75,.13,.02,.42);for(let Re=0;Re<4;Re++)k(Re%2?590:440,pe+1.7+Re*.42,.07,.05,.36,{tipo:"triangle"})}}],attesa:[he(.04),3.5,H,()=>ce(8)],coc:[null,0,0,()=>q(c.currentTime,.4,.3,.9,"bandpass",300,{a:700})],ricovero:[he(.04),4.5,H,()=>{for(let Q=0;Q<4;Q++)q(c.currentTime+Q*.4,.22,.03,.2,"lowpass",650),k(900,c.currentTime+.2+Q*.4,.03,.002,.05,{tipo:"triangle"})}],calore:[Q=>I(Q,.03,"bandpass",5200,{q:6,l:13,lv:.9}),0,0,()=>q(c.currentTime,.12,.6,1.2,"bandpass",700,{a:420})],siccita:[he(.07),0,0,Q=>q(c.currentTime,.2,.4,1.8,"bandpass",Q?900:450,{a:Q?350:900})],"incendio-casa":[Q=>I(Q,.12,"lowpass",430,{l:.7,lv:.3}),.13,j,()=>{q(c.currentTime+.75,.5,.004,.16,"lowpass",260),me()}],gas:[Q=>{let pe=I(Q,.035,"highpass",4200);return pe.v=.004,pe},0,0,()=>{me(),q(c.currentTime+.1,.16,.3,1,"bandpass",500,{a:900})}],blackout:[null,5,()=>q(c.currentTime,.02,.4,.8,"bandpass",420),Q=>{me(),k(Q?190:60,c.currentTime+.04,.12,.03,.8,{a:Q?45:190,tipo:"triangle"})}],scuola:[null,0,0,Q=>{if(Q){for(let pe=0;pe<3;pe++)for(let Re=0;Re<9;Re++)k(1250+Re%2*90,c.currentTime+.05+pe*.75+Re*.05,.075,.004,.07,{tipo:"triangle"});setTimeout(()=>c&&ce(12),2100)}}],sostanze:[Q=>{let pe=I(Q,.008,"highpass",3e3);return pe.v=.022,pe},0,0,()=>me()],animali:[he(.03),2.2,H,()=>ce(8)],"it-alert":[null,0,0,Q=>{if(!Q)return;let pe=c.currentTime+.35;for(let Re=0;Re<3;Re++)q(pe+Re*.5,.9,.02,.32,"bandpass",210,{q:3}),k(180,pe+Re*.5,.12,.02,.3,{tipo:"square"})}],defibrillatore:[null],dispersi:[Q=>I(Q,.02,"bandpass",4300,{q:12,l:7,lv:.95}),0,0,Q=>{if(Q)for(let pe=0;pe<3;pe++)k(2350,c.currentTime+.1+pe*.7,.03,.03,.4,{a:2500,tipo:"triangle"})}],treno:[he(.05),5,H,Q=>{if(!Q)return;let pe=c.currentTime+.05;if(Q===2)for(let Re=0;Re<12;Re++)k(1180,pe+.6+Re*.32,.06,.003,.16,{tipo:"triangle"});else Q===3?(q(pe,.3,.3,1.6,"bandpass",420,{a:800}),q(pe+1.7,.6,.01,.35,"lowpass",240)):q(pe,.22,.2,1.8,"bandpass",2300,{q:5,a:1200})}],sede:[null,6,()=>q(c.currentTime,.05,.02,.3,"bandpass",1700,{q:1.2}),()=>{let Q=c.currentTime;q(Q,.24,.01,.35,"bandpass",1700,{q:1.2}),k(1200,Q+.4,.05,.005,.12),k(1600,Q+.55,.05,.005,.14)}]};function Y(Q,pe){if(E=Q||"",!c)return;if(S){let ge=S;ge.b.gain.setTargetAtTime(0,c.currentTime,.25),setTimeout(()=>ge.n.forEach(Be=>{try{Be.stop()}catch(Ue){}}),1400),S=null}let Re=c.createGain();Re.gain.value=0,Re.gain.setTargetAtTime(m?0:1,c.currentTime+(pe?0:.5),.5),Re.connect(d);let K=we[E],fe=K&&K[0]?K[0](Re):{n:[]};S={b:Re,n:fe.n,x:fe,v0:fe.g?fe.g.gain.value:0,on:0,poi:c.currentTime+1}}let Se=[[261.6,329.6,392,587.3],[220,329.6,392,523.3],[174.6,261.6,440,659.3],[196,293.7,440,587.3]],Te=[523.3,587.3,659.3,784,880,1046.5];function Ke(){if(!c||c.state!=="running")return;let Q=c.currentTime;if(r.musica&&!document.hidden&&L<Q+1.5){L<Q&&(L=Q+.1),Se[b++%4].forEach((Re,K)=>{for(let fe of[-2,2]){let ge=c.createOscillator(),Be=c.createGain(),Ue=c.createBiquadFilter();ge.type="triangle",ge.frequency.value=Re,ge.detune.value=fe*2,Ue.type="lowpass",Ue.frequency.value=950;let We=.05-K*.008;Be.gain.setValueAtTime(0,L),Be.gain.linearRampToValueAtTime(We,L+2.6),Be.gain.setValueAtTime(We,L+6),Be.gain.linearRampToValueAtTime(0,L+10),ge.connect(Ue),Ue.connect(Be),Be.connect(u),ge.start(L),ge.stop(L+10.1)}});for(let Re=0;Re<3;Re++)Math.random()<.75&&k(Te[Math.floor(Math.random()*6)],L+1.2+Re*2.3+e(0,.8),.045,.02,1.7,{in:u,eco:1});L+=8}if(S&&!m&&r.effetti&&!document.hidden){let pe=we[E];pe&&pe[1]&&Q>S.poi&&(pe[2](),S.poi=Q+pe[1]*e(.6,1.5)),E==="temporale"&&S.on&&Math.random()<.02&&C()}}document.addEventListener("visibilitychange",()=>{c&&(document.hidden?c.suspend():c.resume())});for(let Q of["pointerup","keydown"])document.addEventListener(Q,()=>{!r.musica&&!r.effetti||(B(),c&&c.state==="suspended"&&c.resume())},{passive:!0});let ht=Q=>(...pe)=>{c&&c.state==="running"&&r.effetti&&Q(...pe)};return{on:r,ambiente:Q=>Y(Q),attiva:(Q,pe)=>{if(!c||E!==Q)return;S.on=pe,S.x.v&&S.x.g.gain.setTargetAtTime(pe?S.x.v:S.v0,c.currentTime,.5);let Re=we[Q];Re&&Re[3]&&ht(Re[3])(pe)},battito:ht(()=>{S&&S.on&&k(880,c.currentTime,.09,.002,.05,{tipo:"triangle"})}),volo:ht(()=>q(c.currentTime,.07,.35,.8,"bandpass",350,{a:900})),tocco:ht(()=>k(660,c.currentTime,.035,.003,.05,{tipo:"triangle"})),giusto:ht(()=>{let Q=c.currentTime;k(659.3,Q,.11,.008,.22,{tipo:"triangle"}),k(987.8,Q+.13,.11,.008,.4,{tipo:"triangle"})}),sbagliato:ht(()=>{let Q=c.currentTime;k(293.7,Q,.1,.01,.2,{tipo:"triangle"}),k(246.9,Q+.16,.1,.01,.34,{tipo:"triangle"})}),fine:ht(()=>[523.3,659.3,784,1046.5].forEach((Q,pe)=>k(Q,c.currentTime+pe*.13,.1,.01,.5,{tipo:"triangle"}))),tempo:ht(()=>k(740,c.currentTime,.06,.002,.06,{tipo:"triangle"})),voce:Q=>{g=Q,N()},ferma:Q=>{m=Q,S&&S.b.gain.setTargetAtTime(Q?0:1,c.currentTime,.2)},scegli:(Q,pe)=>{r[Q]=pe,i("citta-"+Q,pe),pe&&(B(),c&&c.state==="suspended"&&c.resume(),L=c?Math.max(L,c.currentTime+.1):0),N()},prova:()=>({c,uscita:h,gM:u,gE:d})}})();{let bt=function(n,a){let l=n.st.at(-1),f=n.J,p=n.fase||0;G.set(0,0,0).applyMatrix4(l),gt.set(0,1,0).transformDirection(l);let y=l.getMaxScaleOnAxis();f&&(Nt.set(f.p[0],f.p[1],f.p[2]).applyMatrix4(l),K.set(f.a[0],f.a[1],f.a[2]).transformDirection(l));let M=n.p.length;for(let T=0;T<a;T++){let A=M-(a-T)*3,R=u(0,(n.p[A]-G.x)*gt.x+(n.p[A+1]-G.y)*gt.y+(n.p[A+2]-G.z)*gt.z)*(n.rigido?0:1);f?(n.pv.push(Nt.x,Nt.y,Nt.z,R),n.ax.push(K.x*127,K.y*127,K.z*127,0),n.mv.push(f.t,p*255,c(255,f.v*255),c(255,f.m*127.5))):(n.pv.push(0,0,0,R),n.ax.push(0,0,0,0),n.mv.push(0,p*255,0,0))}},ne=function(n,a){let l=3.9+D(n*.09,a*.09)*1.1+19*te(n,a,-4,-46,7.5)+10*te(n,a,-17,-43,6)+13*te(n,a,26,-37,7.5)+8*te(n,a,-38,-20,9)+3.4*te(n,a,0,-2,14);l+=D(n*.3,a*.3)*g((l-8)*.25)*1.6;for(let[y,M,T,A]of nt){let R=d(n-y,a-M);R<A+6&&(l=m(l,T,S(A+6,A,R)))}let f=w(n,a,O);f<6&&d(n-31,a-9)>10&&(l=u(l,3.5)),f<3.4&&(l=m(l,.5,S(3.4,1.5,f))),n>26.8&&n<31.2&&(l=m(l,1.55,S(5,2.4,o(a-9))*S(2.2,1.5,o(n-29)))),n>38&&(l=m(l,c(l,3.7),S(4.5,2.2,o(a-9))));{let y=d(n+54.5,a+8);y<5&&(l=m(l,1.85,S(4.6,1.4,y)))}let p=d((n+36)/1.15,a-10);return p<14&&(l=m(l,m(3.1,.8,S(9.5,5,p)),S(14,9.6,p))),l},ue=function(){let n=ce?3072:4096,a=n/136,l=document.createElement("canvas");l.width=l.height=n;let f=l.getContext("2d"),p=620,y=document.createElement("canvas");y.width=y.height=p;let M=y.getContext("2d"),T=M.createImageData(p,p),A=($,xe,oe)=>$.map((be,et)=>m(be,xe[et],oe));for(let $=0;$<p;$++)for(let xe=0;xe<p;xe++){let oe=(xe/p-.5)*136,be=($/p-.5)*136,et=[108,140,62];if(d(oe,be)<70){let Ht=ne(oe,be),st=d(ne(oe+.5,be)-Ht,ne(oe,be+.5)-Ht)*2,_t=D(oe*.14,be*.14),Zt=D(oe*.6,be*.6);et=A([98,132,56],[150,163,78],g(.45+_t)),et=A(et,[70,104,48],S(14,6,d(oe+35,be+16))*.7),et=A(et,[128,112,92],S(.9,1.5,st+Zt*.35)),et=A(et,[243,247,252],u(S(9.6,11,Ht+Zt*1.4)*S(16,8,o(oe+6)),S(9.5,7.5,d(oe,be+27)+Zt*2)));let Pt=d((oe+36)/1.15,be-10);et=A(et,[206,186,132],S(9.9,9,Pt)*S(-1,1,1));let dn=w(oe,be,O);et=A(et,[166,150,112],S(3.3,2.4,dn)),et=A(et,[132,92,58],S(5.5,3,o(oe-26)+Zt*2)*S(-34,-32,be)*S(-20,-22,be)*.9)}let Dt=($*p+xe)*4;T.data[Dt]=et[0],T.data[Dt+1]=et[1],T.data[Dt+2]=et[2],T.data[Dt+3]=255}M.putImageData(T,0,0),f.drawImage(y,0,0,n,n);let R=$=>($+68)*a,F=($,xe,oe,be)=>{f.fillStyle=be,f.beginPath(),f.arc(R($),R(xe),oe*a,0,e),f.fill()};for(let $=0;$<36e3;$++){let xe=x(-65,65),oe=x(-65,65);f.fillStyle=x()<.5?`rgba(30,50,10,${x(.05,.16)})`:`rgba(255,250,200,${x(.04,.14)})`;let be=x(.05,.22)*a;f.fillRect(R(xe),R(oe),be,be)}let z=($,xe,oe,be,et,Dt,Ht,st)=>{f.save(),f.translate(R($),R(xe)),f.rotate(et),f.fillStyle=Dt,f.fillRect(-oe*a/2,-be*a/2,oe*a,be*a),f.fillStyle=Ht;for(let _t=-oe/2+.1;_t<oe/2-.1;_t+=st)f.fillRect(_t*a,-be*a/2,st*a*.45,be*a);f.restore()};z(17,14,7,6,.3,"#a98a55","#5d7d33",.55),z(-8,27,7,8,-.2,"#b9a45e","#d8c274",.5),z(-3.5,11.8,4,3,.1,"#8f9d4d","#6d8a38",.4),z(-24,-4,6,8,.4,"#b99b5c","#64863a",.55),z(17,24,5,4,.7,"#93a951","#7b953d",.4);let se=($,xe,oe)=>{let be=(et,Dt,Ht=[])=>{f.strokeStyle=et,f.lineWidth=Dt*a,f.setLineDash(Ht.map(st=>st*a)),f.beginPath(),$.forEach(([st,_t],Zt)=>{if(!Zt)return f.moveTo(R(st),R(_t));let Pt=$[Zt+1];Pt?f.quadraticCurveTo(R(st),R(_t),R((st+Pt[0])/2),R((_t+Pt[1])/2)):f.lineTo(R(st),R(_t))}),f.stroke()};if(f.lineCap="round",f.lineJoin="round",oe===2){be("#b59b6c",xe+.4),be("#d2bd90",xe);return}be(oe?"#cfd8e2":"#c9bfa6",xe+.55),be(oe?"#8d959e":"#5b6067",xe),f.lineCap="butt",be("#f2f2ee",.09,[.7,.6])};se([[0,10],[-4,16],[-2,24],[2,32],[2,41]],1.9),se([[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2],[9,1]],2),se([[13,-3],[8,-12],[8,-20],[0,-25.5]],1.9),se([[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26],[50,-22],[57,-19.5],[70,-18]],2),pt.forEach($=>se($,1.1,2)),se([[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]],1.9),se([[-9,-25.5],[0,-25.3],[9,-25.5]],2.3,1),F(0,1,8.8,"#b7a88f"),f.strokeStyle="#cdbfa6",f.lineWidth=.12*a,f.setLineDash([]);for(let $=1;$<9;$+=1)f.beginPath(),f.arc(R(0),R(4),$*a,0,e),f.stroke();F(17,-5,6.4,"#aeb0ae"),f.fillStyle="#c5c6c2";for(let $=0;$<9;$++)for(let xe=0;xe<9;xe++)($+xe)%2&&f.fillRect(R(12.5+$),R(-9.5+xe),a,a);f.fillStyle="#6a6f76",f.fillRect(R(16),R(28.5),12*a,9*a),f.fillStyle="#f4f4f0";for(let $=0;$<9;$++)f.fillRect(R(16.6+$*1.3),R(28.7),.09*a,2.2*a);f.lineWidth=.16*a,f.strokeStyle="#3ddc6a",f.strokeRect(R(16.6),R(31.6),10.8*a,5.4*a),f.fillStyle="#3ddc6a22",f.fillRect(R(16.6),R(31.6),10.8*a,5.4*a);{F(-54.5,-8,4.5,"#b89a6a"),F(-54.5,-8,3.6,"#a98a5c"),f.strokeStyle="#6f5636",f.lineWidth=.07*a;for(let $=0;$<70;$++){let xe=-54.5+x(-3.4,3.4),oe=-8+x(-3.4,3.4);if(!(d(xe+54.5,oe+8)>3.6)){f.beginPath(),f.moveTo(R(xe),R(oe));for(let be=0;be<4;be++)xe+=x(-.55,.55),oe+=x(-.55,.55),f.lineTo(R(xe),R(oe));f.stroke()}}}f.fillStyle="#b9764a",f.fillRect(R(-7.5),R(52.6),12.5*a,5*a),f.strokeStyle="#fff",f.lineWidth=.1*a,f.strokeRect(R(-.2),R(54.3),3.2*a,2.6*a),f.fillStyle="#5f9a45",f.fillRect(R(-26),R(28),16*a,11.6*a),f.fillStyle="#6aa74e";for(let $=0;$<8;$+=2)f.fillRect(R(-26+$*2),R(28),2*a,11.6*a);f.strokeStyle="#fff",f.lineWidth=.12*a,f.strokeRect(R(-25.5),R(28.5),15*a,10.6*a),f.beginPath(),f.moveTo(R(-18),R(28.5)),f.lineTo(R(-18),R(39.1)),f.stroke(),f.beginPath(),f.arc(R(-18),R(33.8),1.7*a,0,e),f.stroke(),f.fillStyle="#fff";for(let $=0;$<6;$++)f.fillRect(R(-1.2+$*.42),R(37.4),.24*a,1.5*a);let ee=new Qi(l);return ee.colorSpace=un,ee.anisotropy=8,ee},_e=function(n,a,l,f,p,y="#3f6b4f"){n.in(a,l,f,p),n.box("#f6efe2",0,-.07,0,.62,.94,.07),n.box("#2d4154",0,0,.02,.44,.78,.08),n.box("#f6efe2",0,0,.045,.05,.78,.07),n.box(y,-.4,0,.03,.26,.8,.07),n.box(y,.4,0,.03,.26,.8,.07),n.box("#d9cdb8",0,-.13,.06,.8,.08,.16),n.out()},Ae=function(n,a,l,f,p,y){let M=l*.32;n.a("tet",p,0,f,0,a+.5,M,l+.6),n.box("#8f5a3c",0,f-.1,0,a+.36,.12,l+.46);for(let T=-a/2;T<=a/2;T+=.42)for(let A of[1,-1])n.a("box",p,T,f+M*.5+.05,A*(l+.6)*.25,.07,.07,d(M,(l+.6)/2),A*Math.atan2(M,(l+.6)/2),0,0);n.box(p,0,f+M-.05,0,a+.5,.13,.18),y&&n.a("tet","#f7faff",0,f+.12,0,a+.55,M+.12,l+.5)},Xe=function(n,a,l,f,p,y,M,T,A={}){n.in(a,l,f,p);let R=T*1.55,F=A.m||Oe(Qe),z=A.p||Oe(["#3f6b4f","#7b4a34","#56738a"]);n.box(F,0,-1.2,0,y,R+1.2,M),n.box("#b9aa92",0,-1.2,0,y+.1,1.65,M+.1);for(let $=1;$<T;$++)n.box("#f5ead6",0,$*1.55-.04,0,y+.08,.09,M+.08);n.box("#f5ead6",0,R-.16,0,y+.18,.16,M+.18);let se=u(1,_(y/1.45)),ee=u(1,_(M/1.5));for(let $=0;$<T;$++){let xe=$*1.55+.42;for(let oe=0;oe<se;oe++){let be=(oe-(se-1)/2)*y/se;$===0&&oe===_(se/2)&&!A.np||_e(n,be,xe,M/2,0,z),_e(n,be,xe,-M/2,h,z)}for(let oe=0;oe<ee;oe++){let be=(oe-(ee-1)/2)*M/ee;_e(n,y/2,xe,be,h/2,z),_e(n,-y/2,xe,be,-h/2,z)}}if(!A.np){let $=(_(se/2)-(se-1)/2)*y/se;n.box("#d8cbb2",$,0,M/2,.86,1.3,.12),n.box("#5a3825",$,0,M/2+.03,.62,1.16,.12),n.box("#cbbca2",$,0,M/2+.2,1,.1,.4)}if(A.piatto){n.box("#cfc4b0",0,R,0,y+.2,.1,M+.2);for(let $ of[1,-1])n.box(F,0,R,$*M/2,y+.2,.42,.14),n.box(F,$*y/2,R,0,.14,.42,M+.2)}else Ae(n,y,M,R,A.t||Oe(Fe),A.neve),n.box("#b98d6c",y*.27,R+M*.08,-M*.18,.36,M*.3+.25,.36),n.box("#8a4b33",y*.27,R+M*.38+.2,-M*.18,.46,.1,.46);n.out()},X=function(n,a,l,f,p=0,y={}){let M=y.s||1,T=y.pe||Oe(Ge),A=y.c||Oe(Ye),R=y.g||Oe(["#34435e","#4c4a48","#6a5641","#2f4b3e"]),F=y.k;n.in(a,l,f,p,M,y.rx||0);let z=n.vivo(),se=z.fase=++ct*.618%1;z.rigido=y.fermo;let ee=(st,_t,Zt,Pt,dn)=>{z.J=y.fermo||!dn?null:{p:st,a:_t,t:Zt,v:Pt*(.85+se*.3),m:dn}},$=F==="giu"||F==="gin",xe=F==="sed"||F==="man",oe=$?.2:xe?.24:.44,be=oe+.38;for(let st of[-1,1]){let _t=[st*.085,oe+.02,0];F==="cam"||F==="sca"||F==="por"?ee(_t,[st,0,0],F==="sca"?1:2,.35,F==="sca"?.3:.62):F==="sed"?ee([st*.085,oe,.24],[1,0,0],1,.07,.12):ee(),$?(Pe(z,R,[st*.09,.24,-.04],[st*.1,.15,.2],.075),Pe(z,R,[st*.1,.15,.2],[st*.1,.05,F==="gin"?-.12:.05],.065)):xe?(Pe(z,R,_t,[st*.095,oe+.02,.24],.075),Pe(z,R,[st*.095,oe,.25],[st*.095,.05,.27],.065),z.box("#2b2624",st*.095,0,.31,.12,.08,.22)):(Pe(z,R,_t,[st*.085,.06,0],.075),z.box("#2b2624",st*.085,0,.04,.12,.08,.22),y.gi&&z.box(y.gi,st*.085,.2,.03,.13,.1,.1),y.fa&&z.box(y.fa,st*.158,.08,0,.015,.36,.05),y.st&&z.a("cyl",y.st,st*.085,.15,0,.08,.035,.08))}ee(),z.a("cyl",A,0,oe+.22,0,.165,.42,.115),z.a("sph",y.sp||A,0,oe+.41,0,.172,.085,.12),y.v?(z.a("cyl",y.v,0,oe+.24,0,.178,.34,.128),z.a("cyl","#f4f6f8",0,oe+.18,0,.182,.05,.132)):y.st&&z.a("cyl",y.st,0,oe+.16,0,.172,.05,.122),y.tri&&["#0a8a43","#fff","#d3202a"].forEach((st,_t)=>z.a("box",st,-.05+_t*.05,oe+.24,.118,.05,.44,.03,0,0,-.62));let et=Le[F]||[.08,.08,0],Dt=et[2];[-1,1].forEach((st,_t)=>{let Zt=et[_t],Pt=[st*.19,be,0],dn=[st*(.23-Dt),be-r(Zt)*.33,i(Zt)*.33];F==="cam"?ee(Pt,[-st,0,0],2,0,.5):F==="por"?ee():F==="su"?ee(Pt,[0,0,st],1,.62,.34):F==="sal"?ee(Pt,[0,0,1],1,.55,_t?.36:.05):F==="av"?ee(Pt,[-1,0,st*.2],1,.27+_t*.06,.17):F==="tel"?ee(Pt,[-1,0,0],_t?1:3,_t?.12:.14,_t?.05:.7):F==="giu"?ee(Pt,[1,0,0],1,1.3,.05):F==="ind"?_t?ee(Pt,[0,1,.1],1,.1,.42):ee(Pt,[-1,0,0],1,.09,.12):F==="pia"?ee(Pt,[1,0,0],1,.85,.07):F==="sed"?ee(Pt,[-1,0,0],3,.09+_t*.03,.35):F==="man"?_t?ee(Pt,[-1,0,0],3,.2,1.2):ee(Pt,[-1,0,0],1,.1,.05):F==="gin"?ee(Pt,[-1,0,0],1,.42,.2):F==="naso"?ee(Pt,[0,1,0],1,.16,.12):F==="sca"?ee(Pt,[-st,0,0],1,.35,.4):F==="spa"?ee(Pt,[-1,0,0],1,.4,.42):_t?ee(Pt,[-1,0,-.15],3,.075,1.15):ee(Pt,[-1,0,0],1,.1,.09),Pe(z,y.br||A,Pt,dn,.052),z.a("ico",y.gu||T,dn[0],dn[1],dn[2],.057,.057,.057),_t&&y.ma&&y.ma(z,...dn),!_t&&y.ms&&y.ms(z,...dn),_t&&F==="tel"&&z.box("#111",dn[0]-.02,dn[1]-.06,dn[2],.03,.15,.07)});let Ht=[0,oe+.47,0];F==="pia"?ee(Ht,[1,0,0],1,.3,.12):F==="giu"?ee(Ht,[1,0,0],1,.5,.06):ee(Ht,[0,1,0],1,.07,.5),z.a("cyl",T,0,oe+.47,0,.055,.1,.055),z.a("sph",T,0,oe+.63,.005,.135,.15,.135);for(let st of[-.05,.05])z.box("#1d1d22",st,oe+.625,.127,.03,.036,.02);if(y.e)z.a("sph",y.e,0,oe+.69,0,.165,.12,.165),z.a("cyl",y.e,0,oe+.665,.02,.19,.025,.2);else if(y.b)z.a("cyl",y.b,0,oe+.755,-.01,.165,.07,.165),y.bf&&z.a("cyl",y.bf,0,oe+.725,-.01,.158,.035,.158),z.box("#111",0,oe+.7,.15,.2,.02,.12);else{let st=y.h||Oe(Ie);z.a("sph",st,0,oe+.69,-.025,.148,.115,.145),y.lu&&z.a("sph",st,0,oe+.58,-.08,.13,.17,.08),y.cu&&z.box("#fff",0,oe+.76,-.01,.24,.14,.24)}y.cf&&(z.a("cyl","#222",0,oe+.65,0,.155,.03,.05),z.box("#222",.1,oe+.56,.12,.03,.03,.1)),ee(),y.cas&&z.box(y.cas,0,oe+.12,.36,.4,.26,.26),y.z&&z.a("box",y.z,0,oe+.24,-.17,.24,.32,.14),z.J=null,z.rigido=0,n.out()},wt=function(n,a,l,f=.2){for(let p of a)for(let y of[-1,1])n.a("cyl","#1b1c1f",p,f,y*l,f,.16,f,h/2),n.a("cyl","#b9bec5",p,f,y*(l+.07),f*.5,.04,f*.5,h/2)},sn=function(n,a,l,f,p,y){n.in(a,l,f,p),n.box(y,0,.16,0,1.75,.36,.84),n.box(y,-.08,.5,0,1,.32,.74),n.box("#27323f",-.08,.53,0,1.03,.25,.66),n.box("#27323f",-.08,.53,0,.84,.25,.76),n.box(y,-.08,.77,0,.94,.05,.72),n.box("#fff6cf",.86,.3,.27,.05,.12,.18),n.box("#fff6cf",.86,.3,-.27,.05,.12,.18),n.box("#c22",-.86,.3,.27,.05,.12,.18),n.box("#c22",-.86,.3,-.27,.05,.12,.18),wt(n,[-.53,.55],.38),n.out()},Ln=function(n,a,l,f){n.box(a,-.2,.22,0,2.1,1.12,1),n.box(a,1.02,.22,0,.5,.58,.98),n.a("box",a,.92,.98,0,.44,.62,.94,0,0,-.5),n.a("box","#26313e",1.02,.99,0,.36,.44,.84,0,0,-.5),n.box("#26313e",.62,.8,0,.42,.36,1.02),n.box(l,-.2,.52,0,2.12,.2,1.02),f&&(n.box(f,-.5,.82,.51,.36,.12,.03),n.box(f,-.5,.7,.51,.12,.36,.03),n.box(f,-.5,.82,-.51,.36,.12,.03),n.box(f,-.5,.7,-.51,.12,.36,.03)),n.box("#2a6bff",.45,1.34,.24,.2,.13,.3),n.box("#2a6bff",.45,1.34,-.24,.2,.13,.3),n.box("#fff6cf",1.27,.45,.3,.04,.14,.2),n.box("#fff6cf",1.27,.45,-.3,.04,.14,.2),wt(n,[-.75,.85],.46,.24)},Ar=function(n,a){n.box("#24272c",0,.3,0,3.3,.16,.9),n.box(a,1.25,.36,0,.9,1.1,1.08),n.box("#26313e",1.55,.88,0,.34,.42,.98),n.box("#26313e",1.3,.88,0,.5,.4,1.1),n.box("#fff6cf",1.71,.5,.34,.04,.14,.2),n.box("#fff6cf",1.71,.5,-.34,.04,.14,.2),n.box("#2a6bff",1.2,1.46,0,.22,.13,.8),wt(n,[-1.05,-.55,1.15],.48,.27)},di=function(n){let a=new We;return n(a),{g:a.geo(),l:[]}},Tl=function(n,a,l,f=0,p=0){let y=new dt(n,a);return y.rotation.x=-h/2,y.position.set(f,l,p),y.receiveShadow=!0,Y.add(y),y},_0=function(n,a){let l=$e&&$e.id==="treno",f=l?vi.n:0;l?f&&(vi.q=N?1:g(vi.q+a/x0[f-1])):(vi.n=vi.q=0,Va=-1);let p=vi.q,y=ee=>(ee=g(ee),ee*ee*(3-2*ee)),M=l?38:m(22,44,.5+.5*i(n*.12)),T=-1,A=f===1;A&&(M=p<.5?m(54,36,1-(1-g(p/.14))**2):m(36,24.9,y((p-.52)/.2)),T=p<.32?20.6:p<.5?m(20.6,33.05,y((p-.32)/.17)):M-2.95),Ir.visible=A&&p>.3||!l,Ir.position.set(A?T:20.9,5.05,9),Ir.visible=A&&p>.3,Yh.visible=A;for(let ee of d0){let $=g((p-.76-ee.i*.015)/.13);Ne(ee,m(ee.a,ee.c,$),5.02,m(9.9,ee.z,$),a,ee.i%2?-.4:.5),ee.g.visible=A&&p>.76+ee.i*.015}let R=f===2;{let ee=R?y((p-.2)/.1):0,$=R&&p>.455&&p<.84;if(Oi[0].rotation.z=m(-1.4,0,ee),Oi[1].rotation.z=m(1.4,0,ee),$){let et=g((p-.455)/.04);Oi[1].rotation.order="YXZ",Oi[1].rotation.set(0,et*1.4,et*.44),Oi[1].position.set(gi+1.2,5.35-et*.12,10.62)}else Oi[1].position.set(gi+1.2,5.35,10.62),Oi[1].rotation.x=Oi[1].rotation.y=0;if(Wh.color.set(R&&p>.17&&(N||i(n*7)>-.3)?"#ff1030":"#5a0008"),us.visible=R,Vs.visible=R&&p<.5,R){let et=p<.4?m(1.2,9.05,y(p/.15)):m(9.05,13.7,y((p-.42)/.12)),Dt=g((p-.56)/.08);if($h(us,et),Dt>0){let[_t,Zt]=$t([[gi,13.7],[51.3,14.2],[48.6,14.2]],Dt),Pt=us.position,dn=_t-Pt.x,md=Zt-Pt.z;us.position.set(_t,3.78,Zt),us.rotation.set(0,m(-h/2,-h,S(0,.45,Dt)),0)}let Ht=p<.3?m(4.6,12.1,y((p+.06)/.13)):12.1,st=g((p-.3)/.1);if($h(Vs,Ht),st>0){let[_t,Zt]=$t([[gi,12.1],[gi,13.9],[51.3,14.2],[45.5,14.2]],st);Vs.position.set(_t,st<.25?Fi(Zt):3.78,Zt),Vs.rotation.set(0,m(-h/2,-h,S(.15,.45,st)),0)}M=p<.52?m(12,20,g(p/.52)):m(20,41.2,1-(1-g((p-.52)/.18))**2)+11*g((p-.87)/.13)**2,p<.5&&(M=-60)}let xe=g((p-.68)/.06),oe=m(48.6,49.6,xe),be=m(14.7,12.7,xe);Ne(Xh,oe,3.78,be,a,.6),Xh.g.visible=R&&p>.68&&xe<1,Oa.visible=R&&xe>=1,Oa.position.set(49.6,3.78,12.7),Oa.rotation.y=.7}for(let ee of y0){let $=g((p-.71)/.08),[xe,oe]=$t(ee.P,$);Ne(ee.w,xe,oe>13.4?3.78:Fi(oe),oe,a,ee.r),ee.w.g.visible=R&&$>0&&$<1,ee.l.visible=R&&$>=1,ee.l.position.set(xe,Fi(oe),oe),ee.l.rotation.y=ee.r}let F=f===3,z=F?y((p-.03)/.08):0,se=F?y((p-.7)/.07):0;Ba.rotation.x=-z*.93+(F&&p<.05||!F?i(n*2.1)*.02:0),ka.position.set(0,m(2.35,4.3,se)+i(se*h)*.5,m(0,-2.7,se)),ka.rotation.x=-.66*z+se*.1,ka.rotation.z=se*.5,Ba.visible=!0,F&&(M=p<.8?m(17,34.4,1-(1-g((p-.1)/.2))**2):m(34.4,43.5,((p-.8)/.2)**2)),F&&p<.1&&(M=-60);for(let ee of Zh){let $=g((p-.34-ee.i*.015)/.12),xe=g((p-.77)/.1),oe=xe>0?1-xe*(ee.i===2?.55:.62):$,[be,et]=$t(ee.P,oe),Dt=et>12.5?3.76:et<10.7?5.05:m(5.05,3.76,(et-10.7)/1.8);Ne(ee.w,be,Dt,et,a);let Ht=$>=1&&xe<=0;ee.w.g.visible=F&&$>0&&!Ht,ee.l.visible=F&&Ht,ee.l.position.set(be,Dt,et),ee.l.rotation.y=ee.i===2?-1.9:ee.i?h/2+.3:-h/2-.3}if(Jh.o.visible=F,F&&Jh.step(a,p>.48&&p<.7?1:0),Rl.position.x=M,Rl.visible=M>-30,l&&f){let ee=g0[f-1],$=ee.filter(xe=>p>=xe).length;if($!==Va){Va=$;let xe=s("faseV");if(xe&&(xe.textContent=m0[f-1][$]),!bi.size){let oe=f===1&&$===4?{x:25.2,y:5.5,z:10.7,r:9.5,t:1.1,p:.92}:f===1&&$===3?{x:29,y:5.5,z:10,r:16,t:.1,p:1.02}:v0[f-1][0];Object.assign(Ze,oe),Ze.r=oe.r*xs($e)}}}},D0=function(n,a){let l=$e===rt[7],f=wn.q=l?g(wn.q+(wn.go?a*.036:-wn.q)):0;l||(wn.go=0),N&&wn.go&&(wn.q=1);let p=E0,y=g(f/.2),M=y*y*(3-2*y);A0.visible=f<=0,rf.visible=f>0,Ga.visible=f>.13;{let A=S(.13,.2,f);Ga.scale.y=1,Ga.position.y=-.6*(1-A)}Nl.o.visible=l&&f>0,Nl.o.visible&&Nl.step(a,f<.2?1:0),w0.forEach((A,R)=>{let F=g((f-A.d*.12)/.17),z=F*F*(3-2*F),[se,ee]=Dl(z*.92),$=S(.7,1,z),xe=m(se+A.o*2.2*(.5+.5*z),A.f[0],$),oe=m(ee-A.d*3*(1-z),A.f[1],$);ge.position.set(xe,ne(xe,oe)+.05+o(i(z*14+A.r))*.5*i(z*h),oe),ge.rotation.set(z*A.r*3,A.r,z*A.r*2);{let be=f>0?A.s*S(0,.05,F+.001):1e-4,et=1+.5*$;ge.scale.set(be*et,be*m(1.15,.5,$),be*et)}ge.updateMatrix(),fs.setMatrixAt(R,ge.matrix)}),fs.instanceMatrix.needsUpdate=!0,fs.visible=f>0;{let A=n*.12%1,R=g((f-.02)/.09),F=-8.4+i(n*.25)*.9,z=-36.2;Ne(Ya[0],m(F,-10.2,R),p(m(F,-10.2,R),m(z,-33,R)),m(z,-33,R),a,.4),Ya[0].g.visible=l&&f<.1;let se=m(F+1.6,-3.9,R),ee=m(z-.3,-34.6,R);Ne(Ya[1],se,p(se,ee),ee,a,-1.3),Ya[1].g.visible=l&&f<.13,Za.visible=l&&f>=.13,Za.position.set(-3.9,p(-3.9,-34.6),-34.6),Za.rotation.y=-1.1}for(let A of P0){let R=f<.22?0:f<.36?1:f<.66?2:f<.88?3:4,F,z,se=0,ee=g((f-.22)/.13),$=.5-.5*r(g((f-.38)/.27)*h*3),xe=g((f-.66)/.05);f<.36?([F,z]=$t([A.a,[-9.4,-28],A.b],ee),ee>=1&&(se="cerca")):f<.66?(F=m(A.b[0],A.c[0],$),z=m(A.b[1],A.c[1],$),se=(n*.5+A.ry)%2<1.4?"cerca":0):(F=m(A.c[0],A.d[0],xe),z=m(A.c[1],A.d[1],xe),se=xe<1?0:f<.88?"scava":"fine"),se==="cerca"&&f>=.36?(F=A.fx===void 0?F:A.fx,z=A.fz===void 0?z:A.fz):(A.fx=F,A.fz=z),Ne(A.w,F,p(F,z),z,a,se==="cerca"?h:void 0),A.w.g.visible=l&&R>0&&!se;for(let oe in A.P){let be=A.P[oe];be.visible=l&&R>0&&se===oe,be.visible&&(be.position.set(F,p(F,z),z),be.rotation.y=oe==="cerca"?h:Math.atan2(Wa[0]-F,Wa[1]-z))}}{let A=g((f-.21)/.12),R=g((f-.35)/.29),F=R*h*7,z,se;if(f<.35)[z,se]=$t([[-8.2,-24.2],[-9.2,-28],[-10,-29.6]],A);else{let ee=S(.8,1,R);if(z=m(-10.4+i(F)*2.1,Wa[0]+.95,ee),se=m(-29.6-R*3.2+r(F*1.7)*.4,Wa[1]+.25,ee),f>.66){let $=S(.66,.7,f);z=m(z,-12.4,$),se=m(se,-30,$)}}Ne(of,z,p(z,se)+(f>.6&&f<.66?o(i(n*9))*.12:0),se,a,f>.6&&f<.68?-2.2:1.9),of.g.visible=l&&f>.22}{let A=g((f-.68)/.12),[R,F]=$t([[-8,-24.6],[-9,-28],[-9.6,-29.3]],A);qa.visible=l&&f>.68,qa.position.set(R,p(R,F)+.02,F),qa.rotation.y=.4,Xa.visible=l&&f>.88,Xa.position.set(R,p(R,F)+.12,F),Xa.rotation.y=.4}let T=f<=0?0:f<.2?1:f<.36?2:f<.6?3:f<.86?4:5;if(l&&T!==Pr){Pr=T;let A=s("faseV");A&&(wn.go||T)&&(A.textContent=L0[T]),T===3&&!bi.size&&Object.assign(Ze,{x:-10.6,y:10,z:-31.2,r:10*xs(rt[7]),t:-.05,p:1})}l||(Pr=-1)},H0=function(n,a){let l=!$e||$e===rt[11];for(let A of[k0,V0,G0])A.o.visible=$e===rt[11],A.o.visible&&A.step(a,1);if(!l)return;gf(df,mf,Tn,n+2,B0);let f=0;if(a){let A=bf[zl],R=(A[0]-Ja+ds)%ds;Lr>0?(Lr-=a,Lr<=0&&(zl=(zl+1)%bf.length)):R<Mf*a*1.5?Lr=A[1]:Ja=(Ja+Mf*a)%ds}let p=Ja/ds,y=Ol.getPointAt(p),M=Ol.getTangentAt(p);yf.position.set(y.x,ne(y.x,y.z)+.04,y.z),yf.rotation.y=Math.atan2(-M.z,M.x);let T=d(y.x+23.1,y.z-41.4);f=T<2.6&&!(Lr>1.2&&T<2.6)?1:0,Fl.rotation.z=m(Fl.rotation.z,f*1.35,a?c(1,a*4):1)},om=function(n,a,l,f){let p=M=>$e===rt[M],y=(M,T)=>{M.visible=T};{let M=l(12);q0.parent.scale.y=.45+.55*M;let T=2.2+M*1.1+i(a*1.5)*.06;$a.scale.setScalar(T),$a.visible=!$e||p(12);for(let A of W0){let R=g((M-.15-A.k)/.6),F=R?0:1,z=a*.7+A.k*50;Ne(A,m(A.a,A.c,R)+F*i(z)*.8,3.74,m(A.b,A.d,R)+F*r(z)*.5,n,-.5)}}Sf.o.visible=p(13),p(13)&&Sf.step(n,rn.some(M=>M.alt.riempi&&M.alt.riempi.visible)?1:0);{let M=f(l(13));Gs.position.y=m(3.35,2.02,M),Gs.scale.setScalar(m(4.05,1.5,M))}{let M=f(l(14));Tf.rotation.y=m(1.45,0,M);let T=!$e||p(14);y(Gf.o,T),y(Hf.o,T),y(wf.o,p(14)),p(14)&&wf.step(n,1);{let A=.5-.5*r(a*.45),[R,F]=Af,z=X0.g;z.position.set(m(R[0],F[0],A*.84),m(R[1],F[1],A*.84)-.02,m(R[2],F[2],A*.84)),z.rotation.y=Math.atan2(F[0]-R[0],F[2]-R[2])}T&&(Gf.step(n,1),Hf.step(n,1))}{let M=l(15),T=f(g(M/.28));for(let{g:A,q:R}of Ef)A.rotation.y=R*T*1.9;Cf.rotation.y=T*1.75,ja.material.color.set(M>.93?"#00c853":i(a*8)>-.2?"#f0001c":"#5a0008");for(let A of Z0){let R=g((M-A.k)/.68),[F,z]=$t(A.P,R);Ne(A,F,Cn+.02,z,n,R>.5?.1:Math.PI-.3),A.tel&&(A.tel.visible=R>=1,A.g.visible=R<1)}y(Rf.o,p(15)),p(15)&&Rf.step(n,1)}{let M=p(16)?l(16):0,T=p(16);If.forEach((A,R)=>{A.material.color.setScalar(T?M>.25+R*.2?.06:1:.32)}),$0.forEach((A,R)=>A.material.color.set(T&&M<.3+R*.3?"#ffe9a8":"#6f6a58")),eo.material.opacity=T?.2*g(M*2-1):0}{let M=l(17);for(let T of Pf){let A=g((M-T.k)/.36),R=g(A/.3),F=g((A-.3)/.7);Ne(T,m(-2,T.f[0],F),3.74,m(m(52,53.6,R),T.f[1],F),n,h*.9),T.g.visible=A>0}}y(Bl.o,p(18)||!$e),y(Lf.o,p(18)),y(Df.o,p(18)),p(18)&&(Lf.step(n,1),Df.step(n,1)),Bl.o.visible&&Bl.step(n,p(18)?l(18)>.3?1:.05:.35);{let M=l(19),T=3.74,A=R=>S(0,1,R);{let R=g(M/.62),[F,z]=$t([[-40.2,42.6],[-39,41.4],[-37.4,40.8],[-36.9,40.7],[-35.72,40.47],[-34.7,40.26]],R),se=g((F+37.1)/1.35);Ne(K0,F,T+.38*se,z,n,1.77);let ee=g(M/.6),[$,xe]=$t([[-40.6,43.4],[-39,42.4],[-37.2,41.75],[-36.3,41.65]],ee);Ne(Q0,$,T,xe,n,2.6)}kl.rotation.set(0,.2,m(.24,-1.42,A((M-.74)/.14)));{let R=g((M-.12)/.4),F=g((M-.52)/.07),[z,se]=$t([[-38.4,44.4],[-36.6,46],[-34,46.1],[-33.1,45.6]],R);Ne(j0,m(z,-33.1,F),T+(F>0?m(0,.36,F)+i(F*h)*.45:0),m(se,44.05,F),n,F>=1?.6:h);let ee=g((M-.1)/.42),[$,xe]=$t([[-38.9,45],[-36.8,46.8],[-34.4,46.7]],ee);Ne(em,$,T,xe,n,2.5)}{let R=g(M/.16),[F,z]=$t([[-34.6,45.7],[-35.1,44.95],[-35.75,44.92]],R),se=g((M-.24)/.05),ee=.36*g((M-.3)/.14)+.64*g((M-.61)/.17),$=g((M-.79)/.06);Nf.rotation.y=m(1.7,0,A((M-.16)/.05));let[xe,oe]=$t([[-35.9,45.5],[-34.6,45.9],[-32.3,45.2]],ee);if(io.visible=M<.29,io.position.set(-35.55,T,45.55),io.rotation.y=-2.7,no.g.visible=M>=.29,Ne(no,xe,T,oe,n,h),M<.29)zn.position.set(-35.9,3.74,44.9),zn.rotation.y=0;else if($<=0){let be=no.r;zn.position.set(xe+i(be)*.38,T+.42,oe+r(be)*.38),zn.rotation.y=be}else{let be=no.r;zn.position.set(m(xe+i(be)*.38,-32.35,$),T+m(.42,.36,$)+i($*h)*.1,m(oe+r(be)*.38,44.1,$)),zn.rotation.y=h*.5+h*.5*0}M<.24?Ne(to,F,T+(R>.8?.05:0),z,n,-1.6):(to.g.position.set(zn.position.x,zn.position.y+.05,zn.position.z),to.g.rotation.y=zn.rotation.y+h/2,to.u.V.value=0)}}{let M=l(20),T=p(20),A=T?M:0;Ff.scale.setScalar(u(.001,f(g(A*2)))),Ff.visible=A>.01,so.rotation.z=N?0:A>.02&&A<.95?i(a*46)*.012:0,tm.forEach((R,F)=>{let z=(a*.45+F/3)%1;R.visible=A>.3,R.scale.setScalar(2+z*4),R.material.opacity=(1-z)*.55})}{let M=l(21);{let T=(a*1.83+.75)%1;T<Wf&&p(21)&&n&&qt.battito(),Wf=T}zf.rotation.x=.12+.12*i(a*e*1.83),Ne(Bf,m(-17.3,-19.1,M),3.74,m(51.1,52.9,M),n,M>.5?-1.6:.6),Bf.g.visible=M<1,Gl.visible=M>=1}{let M=p(22)?l(22):0,T=M>0&&M<1;kf.forEach((A,R)=>{let F=-44.6+R*.7,z=-19.4-R*1.35,se=-48.4+(R-2)*.55-o(R-2)*.3,ee=-26.9+(R-2)*-1.15,$=(a*.09+R*.37)%1,xe=$<.5?$*2:2-$*2;Ne(A,m(F-(T?0:xe*.8),se,M),8.04,m(z-(T?0:xe*.7),ee,M),n,-2.4)});{let A=M<=0?i(a*.5)*.9:0;Ne(nm,m(-46,-50,M)+A,8.04,m(-22.4,-27.8,M)+(M<=0?r(a*.5)*.5:0),n,-2.4)}Hl.position.set(m(-45,-50,M)+r(a*.5)*(1-M)*2.4,12.4+i(a*1.3)*.15,m(-24,-28.2,M)+i(a*.5)*(1-M)*2)}{let M=l(23),T=rt[23],A=T.d||0,R=g(M/.42),F=f(g((M-.46)/.54));Ut(im,-24.6,7.06,-40+F*6.4,-h/2,A,.6,1),Ut(sm,-20.6+F*1.75,7.02,-39.5+F*4.6,-1.2,A,.6,1);for(let z of rm){let se=g((R-z.i*.05)/.82);Ne(z,m(z.x,z.a,se),7.02,m(z.z,z.c,se),n,.3),z.g.visible=se<1}am.forEach((z,se)=>{let ee=(a*.4+se/3)%1;z.visible=p(23)||!$e,z.scale.setScalar(.3+ee*2.4),z.material.opacity=(1-ee)*.8,z.quaternion.copy(Se.quaternion)})}p(14)?(qn.position.set(15.2,6.6,50),qn.color.set("#ff8a33"),qn.intensity=26+8*i(a*11)+5*i(a*17)):p(16)?(qn.position.set(41,4.9,42.6),qn.color.set("#ffe2a0"),qn.intensity=m(26,9,g(l(16)))):p(22)?(qn.position.set(-49,13,-26),qn.color.set("#dfeaff"),qn.intensity=30):qn.intensity=0},Yf=function(){let n=on/cn;return n<.8?c(350,74/Math.tan(.279)/n*.92):c(250,u(178,178*(1.4/n)))},lm=function(){document.body.classList.toggle("lim",!!ms&&innerWidth>1e3),s("bLim").setAttribute("aria-pressed",!!ms)},ao=function(){on=innerWidth,cn=innerHeight,ql=on<=1e3||cn<=520?1:g(c(on/1440,cn/800),1,3)*(ms?1.16:1),document.documentElement.style.setProperty("--z",ql.toFixed(3)),lm(),we=he(),ie.setPixelRatio(we),ie.setSize(on,cn,!1),Se.aspect=on/cn,Se.updateProjectionMatrix(),ae.value=cn*we/(2*Math.tan(Se.fov*h/360)),$e||(Ze.r=Yf()*(Yt&&!ro()?1.28:1))},xs=function(n){let a=s("scheda").getBoundingClientRect(),l=ro(),f=l?1:u(.35,1-(on-a.left)/on),p=l?u(.3,1-a.height/cn):1;return c(2.6,u(1,.98/(on/cn*f),.8/p)*(n.id==="casa"?1.12:1))},Zf=function(n){s("scheda").classList.toggle("compatta",n),s("leggi").setAttribute("aria-expanded",!n),s("leggi").textContent=n?"Cosa fare e cosa evitare":"Torna alla scena"},hm=function(){Yl();let n=1e9,a=null;hu();for(let l of ud){if(l.hidden)continue;let f=l.getBoundingClientRect(),p=d(f.left+22-on/2,f.top+22-cn/2);p<n&&(n=p,a=l)}a&&(a.classList.add("guida"),a.focus({preventScroll:!0}))},gn=function(n,a=1){if(n&&(Yl(),Zl()),$l(),n!==$e&&qt.volo(),$e=n,qt.ambiente(n&&n.id),document.body.classList.toggle("aperta",!!n),s("scheda").hidden=!n||!!Yt,s("spilli").hidden=!!n,wl.forEach(T=>T.e.hidden=!0),!n){Object.assign(Ze,{x:0,y:1,z:0,r:Yf()*(Yt&&!ro()?1.28:1),t:.35,p:1.07});try{history.replaceState(0,"",location.pathname+location.search)}catch(T){}a&&s("scena").focus({preventScroll:!0});return}let[l,f]=n.p,[p,y,M]=n.cam;for(Ze.x=l,Ze.z=f,Ze.y=ne(l,f)+1.7,n.tg&&([Ze.x,Ze.y,Ze.z]=n.tg),n.id==="coc"&&(Ze.y=7.9,Ze.z=-2.9),n.id==="allerta"&&(Ze.y=8),n.id==="terremoto"&&(Ze.y=7.8,Ze.z=-9),n.id==="temporale"&&(Ze.y=7.6),n.id==="incendio"&&(Ze.y=10),n.id==="frana"&&(Ze.y=7.5),n.id==="casa"&&(Ze.x=9.4,Ze.z=22,Ze.y=6.3),n.id==="alluvione"&&(Ze.x=29.5,Ze.z=10,Ze.y=3.4),Ze.t=y,Ze.p=M,Zf(!0);It.t-Ze.t>h;)It.t-=e;for(;Ze.t-It.t>h;)It.t+=e;s("tit").textContent=n.t,s("intro").textContent=n.i,s("si").innerHTML=q(n.si),s("no").innerHTML=q(n.no),s("casi").innerHTML=n.c.map(T=>`<details><summary>${T[0]}</summary><ul>${q(T[1])}</ul></details>`).join(""),s("link").innerHTML=`<a href="${um(n.l[0])}">${n.l[1]}</a>`,s("fonti").innerHTML=(X3[n.id]||[]).map(T=>`<li><a href="${/^https/.test(T[1])?T[1]:c0+T[1]}">${T[0]}</a></li>`).join(""),s("conta").textContent=`${n.k} di ${rt.length}`,s("corpo").scrollTop=0,pm(n),Ze.r=p*xs(n),n.q=0,n.go=0,n.d=0,n.range?(n.go=.75,s("acqua").value=75):n.id==="treno"?setTimeout(()=>{$e===n&&!n.toc&&!N&&s("azione").querySelector("button").click()},1500):n.on&&n.id!=="incendio"&&setTimeout(()=>{$e===n&&!n.toc&&co(n,1)},N?0:1500),n.toc=0;try{history.replaceState(0,"","#"+n.h)}catch(T){}a&&s("tit").focus({preventScroll:!0})},Jl=function(n){let[a,l]=n.p,[f,p,y]=n.cam;Object.assign(Ze,{x:a,z:l,y:ne(a,l)+1.7,r:f*xs(n),t:p,p:y}),n.tg&&([Ze.x,Ze.y,Ze.z]=n.tg)},pm=function(n){let a=s("azione");if(n.id==="allerta"){a.innerHTML=`<div class="colori" role="group" aria-label="Colori dell’allerta">${fm.map((f,p)=>`<button type="button" data-l="${p}" style="background:${["#1fa34a","#ffd21f","#ff9c2b","#c8161f"][p]};color:${p===3?"#fff":"#111"}">${f}</button>`).join("")}</div><p id="esito" role="status"></p>`;let l=f=>{Na=f,s("esito").textContent=dm[f],a.querySelectorAll("button").forEach((p,y)=>p.setAttribute("aria-pressed",y===f))};a.onclick=f=>{let p=f.target.closest("button");p&&l(+p.dataset.l)},l(Na)}else if(n.range)a.onclick=null,a.innerHTML=`<label for="acqua">${n.range}</label><input id="acqua" type="range" min="0" max="100" value="75">`,s("acqua").oninput=l=>{n.go=l.target.value/100,N&&(n.q=n.go)};else if(n.id==="treno")a.innerHTML=`<div class="tre" role="group" aria-label="Scene">${["Treno fermo","Auto sui binari","Albero sui binari"].map((l,f)=>`<button type="button" data-n="${f+1}">${l}</button>`).join("")}</div><p id="faseV" role="status"></p>`,a.onclick=l=>{let f=l.target.closest("button");f&&(vi.n=+f.dataset.n,vi.q=0,Va=-1,n.toc=1,a.querySelectorAll("button").forEach(p=>p.setAttribute("aria-pressed",p===f)),qt.attiva("treno",vi.n))};else if(n.id==="neve"||n.id==="ricovero"){let l=n.id==="ricovero";a.innerHTML=`<button type="button">${n.on}</button><button type="button" id="due">${l?"Entra nel campo":"Fai scendere la valanga"}</button><p id="faseV" role="status"></p>`;let f=-1;a.onclick=p=>{let y=p.target.closest("button");if(y){if(y.id!=="due"){n.toc=1,co(n,n.go?0:1),l||(wn.go=wn.q=0,Pr=0,s("faseV").textContent="",s("due").textContent="Fai scendere la valanga",Jl(n));return}if(l){f=(f+1)%(oo.length+1);let M=oo[f];M?Object.assign(Ze,{x:M[2],y:M[3],z:M[4],r:M[5]*xs(n),t:M[6],p:M[7]}):(f=-1,Jl(n)),y.textContent=M?oo[f+1]?"Avanti: "+oo[f+1][0]:"Torna a tutto il campo":"Entra nel campo",s("faseV").innerHTML=M?`<b>${M[0]}.</b> ${M[1]}`:""}else{let M=wn.go?0:1;wn.go=M,wn.q=0,Pr=-1,y.textContent=M?"Rimetti la neve sulla montagna":"Fai scendere la valanga",M?(Object.assign(Ze,{x:-9,y:11.6,z:-33.2,r:16.5*xs(n),t:-.1,p:1.12}),qt.attiva("frana",1)):(s("faseV").textContent="",Jl(n))}}}}else a.innerHTML=`<button type="button">${n.on}</button>`,a.onclick=l=>{l.target.closest("button")&&(n.toc=1,co(n,n.go?0:1))}},co=function(n,a){n.go=a,qt.attiva(n.id,a);let l=s("azione").querySelector("button");l&&(l.textContent=a?n.off:n.on),n.id==="incendio"&&(Ee=a?-1:1),(N||yi)&&(n.q=a)},$l=function(){gs.pause(),qt.voce(0),clearTimeout(Nr),s("ascolta").textContent="Ascolta"},$f=function(){let n=$e;if(!n)return;let a="voci/"+n.h+".mp3";gs.src.endsWith(a)||(gs.src=a),gs.currentTime=0,s("ascolta").textContent="Ferma",qt.voce(1),gs.play().catch(()=>{qt.voce(0),s("ascolta").textContent="Ascolta",vs&&(Nr=setTimeout(Kl,11e3))})},Kl=function(){if(!vs)return;let n=I(),a=n.indexOf($e);if(a===n.length-1){Bn(),gn(null);return}gn(n[a+1]),Nr=setTimeout($f,1300)},Bn=function(){vs=0,clearTimeout(Nr),s("bTour").setAttribute("aria-pressed",!1),s("bTour").textContent=Jf},eu=function(n,a){s("gTit").textContent=n,s("gPunti").textContent=a||"",s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0})},tu=function(){Yl(),Zl(),qs(),Bn(),Yt={menu:1},gn(null,0),document.body.classList.add("gioca"),s("gioco").hidden=!1,gm(),eu("Come vuoi giocare?")},gm=function(){let n=(a,l,f)=>`<div class="scelta" role="group" aria-label="${a}"><b>${a}</b><div>${f.map(([p,y])=>`<button type="button" data-c="${l}" data-v="${p}" aria-pressed="${Ws[l]===p}">${y}</button>`).join("")}</div></div>`;s("gCorpo").innerHTML=`<button type="button" class="via largo" id="gSolo">Gioca da solo: 10 missioni</button><button type="button" class="largo" id="gApri">Gioca a squadre</button><div id="gOpz" hidden>${n("Squadre","s",[[2,"2"],[3,"3"],[4,"4"]])}${n("Domande per squadra","d",[[3,"3"],[4,"4"],[6,"6"]])}${n("Tempo per rispondere","t",[[0,"Libero"],[30,"30 s"],[60,"60 s"]])}<p class="reg">Risposta giusta: 2 punti. Se una squadra sbaglia, la successiva può rubare 1 punto.</p></div>`,s("gPiede").innerHTML='<button type="button" class="via" id="gSquadre" hidden>Inizia la sfida</button>'},uo=function(){qs(),Yt=null,document.body.classList.remove("gioca"),s("gioco").hidden=!0,gn(null)},nu=function(){let n=Yt;if(!n||!n.sq||n.finita)return uo();n.chiede||(n.chiede=[...s("gPiede").childNodes],n.sosp=1,s("gPiede").innerHTML='<p class="chiede">Vuoi uscire? I punti andranno persi.</p><button type="button" class="via" id="gResta">Continua</button><button type="button" id="gFine">Esci</button>',s("gResta").focus({preventScroll:!0}))},vm=function(){let n=Yt,a=s("gPiede");a.textContent="",n.chiede.forEach(l=>a.appendChild(l)),n.chiede=null,n.sosp=0},jf=function(){let n=Yt,a=n.l[n.i];n.ruba=0,n.fatta=0,n.no=0,n.chi=n.sq?n.i%n.sq.length:0,gn(null,0),s("gCorpo").innerHTML=`${n.sq?`<ul id="gTab" aria-label="Punteggi"></ul><p id="gTurno" role="status">Tocca alla squadra ${_s(n.chi)}</p>`:""}${n.i?"":'<p class="come">Leggi e tocca la risposta giusta.</p>'}<p class="sit">${a[1]}</p><div class="risp">${Qf([2,3,4]).map(l=>`<button type="button" data-k="${l}">${a[l]}</button>`).join("")}</div><div id="gEsito" role="status"></div>`,s("gPiede").innerHTML="",n.sq&&iu(),eu(`Missione ${n.i+1} di ${n.l.length}`,n.sq?"":`Punti: ${n.p}`),n.t&&ed()},ed=function(){let n=Yt;qs();let a=n.ruba?Math.ceil(n.t/2):n.t;s("gPunti").textContent=a+" s",s("gPiede").innerHTML='<button type="button" id="gStop">Ferma il tempo</button>',jl=setInterval(()=>{Yt!==n||n.sosp||document.hidden||(a--,s("gPunti").textContent=a+" s",a>0&&a<=5&&qt.tempo(),a<=0&&(qs(),td(0)))},1e3)},td=function(n){let a=Yt,l=a.l[a.i],f=n===2,p=rt.find(A=>A.id===l[0]);if(a.fatta||a.sosp)return;qs(),a.sq&&(s("gPunti").textContent="");let y=[...s("gCorpo").querySelectorAll(".risp button")],M=(A,R,F)=>{A.disabled=!0,A.className=R,A.append(F)};if(a.sq&&!f&&!a.ruba){qt.sbagliato(),a.ruba=1,a.no=n;let A=y.find(F=>+F.dataset.k===n);A&&M(A,"ko"," ✗");let R=a.chi;a.chi=(a.chi+1)%a.sq.length,iu(),s("gTurno").innerHTML=`${n?"Risposta sbagliata":"Tempo scaduto"} per la squadra ${_s(R)}. La squadra ${_s(a.chi)} può rubare 1 punto.`,s("gPiede").innerHTML="",a.t&&ed(),s("gCorpo").scrollTop=0,s("gTit").focus({preventScroll:!0});return}a.fatta=1,f?qt.giusto():qt.sbagliato();let T=0;f?a.sq?(T=a.ruba?1:2,a.sq[a.chi]+=T):a.p++:a.e.push(p);for(let A of y){let R=+A.dataset.k;R===2?M(A,"ok"," ✓"):R===n?M(A,"ko"," ✗"):A.disabled=!0}s("gEsito").innerHTML=`<p><b>${f?"Risposta giusta.":n?"Risposta sbagliata.":"Tempo scaduto."}</b> ${l[5]}</p>`,a.sq?(s("gTurno").innerHTML=f?`${T===1?"1 punto rubato dalla":"2 punti alla"} squadra ${_s(a.chi)}`:"Nessun punto per questa missione",iu()):s("gPunti").textContent=`Punti: ${a.p}`,s("gPiede").innerHTML=`<button type="button" class="via" id="gAvanti">${a.i<a.l.length-1?a.sq?`Avanti: squadra ${Vi[(a.i+1)%a.sq.length][0]}`:"Prossima missione":"Guarda il risultato"}</button>`,gn(p,0),s("gAvanti").focus({preventScroll:!0}),s("gEsito").scrollIntoView({block:"nearest"})},ym=function(){let n=Yt,a=n.l.length;n.finita=1,gn(null,0),qt.fine();let l;if(n.sq){let f=u(...n.sq),p=n.sq.map((M,T)=>[M,T]).sort((M,T)=>T[0]-M[0]),y=p.filter(M=>M[0]===f);l=`<p class="vince">${f===0?"Nessun punto: ripassate e riprovate":y.length>1?`Parità fra ${y.map(M=>_s(M[1])).join(" ")}`:`Vince la squadra ${_s(y[0][1])}`}</p><ol class="clas">${p.map(([M,T])=>`<li>${_s(T)}<i><u style="width:${f?M/f*100:0}%;background:${Vi[T][1]}"></u></i><b>${xm(M)}</b></li>`).join("")}</ol>`}else l=`<p class="tot"><b>${n.p}</b> su ${a}</p><p>${n.p===a?"Tutte giuste. Ora spiega queste regole a chi vive con te.":n.p>=7?"Bene: conosci già molte regole importanti.":"Riguarda le schede e riprova: serve a essere pronti davvero."}</p>`;s("gCorpo").innerHTML=l+_m(n.e),s("gPiede").innerHTML=`<button type="button" class="via" id="gAncora">${n.sq?"Rivincita":"Gioca ancora"}</button><button type="button" id="gFine">Torna al menu</button>`,eu(n.sq?"Sfida finita":"Partita finita")},sd=function(n,a){let l=It.r*.0011;Ze.x=g(Ze.x-(r(It.t)*n+i(It.t)*a)*l,-60,60),Ze.z=g(Ze.z-(-i(It.t)*n+r(It.t)*a)*l,-60,60)},bm=function(n){if(Yt)return;let a=130,l=null;for(let f of I()){K.set(f.p[0],ne(...f.p)+1.5,f.p[1]).project(Se);let p=d((K.x+1)*on/2-n.clientX,(1-K.y)*cn/2-n.clientY);p<a&&(a=p,l=f)}l&&(Bn(),gn(l,0))},fo=function(n){Hs+=n;let a=Hs;Ct.t.value=a;for(let T of rt){let A=T===$e?1:0;!A&&T.go>0&&T.id!=="incendio"&&(T.go=0),T.a=m(T.a,A,1-v(-n*2.2)),N&&(T.a=A);let R={casa:.9,alluvione:.6,frana:.42,terremoto:4,neve:.13,112:.16,attesa:.16,coc:.7,ricovero:.5,temporale:.7,incendio:2,calore:.35,siccita:.3,"incendio-casa":.8,gas:.15,blackout:.5,scuola:.13,sostanze:.5,animali:.085,"it-alert":.5,defibrillatore:.3,dispersi:.2,sede:.15}[T.id]||1;if(Mm[T.id]){let F=T.go>=T.q?0:1,z=T.d||0;if(N)T.d=0;else if(z!==F){let se=z+n*.75;F&&z<1&&se>=1?se=1:se>=2&&(se=F?se-2:0),T.d=se;continue}T.q+=g(T.go-T.q,-n*R,n*R)}else{let F={attesa:1,scuola:1,animali:1,defibrillatore:1,dispersi:1,calore:1,frana:1,gas:1,temporale:1}[T.id]?1.15:2;T.q+=g(T.go-T.q,-n*R*(T.go<T.q?F:1),n*R)}}Nh.color.set(N||i(a*9)>0?"#3f7bff":"#dbe6ff"),Mn(a,n),H0(a,n),D0(a,n),_0(a,n);let l=T=>rt[T].q,f=T=>rt[T].a,p=T=>T*T*T*(T*(6*T-15)+10);h0.forEach((T,A)=>{let R=A===Na;T.material.color.set(kh[A]).multiplyScalar(R?1:.45),T.scale.x=T.scale.z=R?1.12+.04*i(a*3):.94});{let T=p(l(1));wl.forEach(({g:A,i:R})=>{let F=m(-1.45,1.45,R/6),z=T*1.5;A.position.set(i(F)*z,.5+T*(.35+r(F)*1.45)+i(a*1.4+R)*.04*T,.12*T),A.scale.setScalar(.2+T*.8),A.rotation.y=a*.4*T*0+.15*i(a*.8+R),A.visible=T>.01})}{let T=u(l(2),0),A=.3+.7*T;if(Ct.tp.value=$e===rt[2]?T:.25,Vh.opacity=g(T*1.2)*.94,El.visible=T>.01,St.material.opacity=T*.55,St.visible=T>.01,El.position.x=-34+(1-T)*-10+i(a*.2),St.visible&&n){let z=St.geometry.attributes.position.array;for(let se=0;se<vt;se++){let ee=se*6,$=z[ee+1]-n*15,xe=z[ee]+n*4;$<2.4&&($=14,xe=-47+(xe+47+13*b(se,3))%26),z[ee]=xe,z[ee+1]=$,z[ee+3]=xe-.26,z[ee+4]=$+.95}St.geometry.attributes.position.needsUpdate=!0}let R=a%5.2,F=!N&&!yi&&T>.7&&R<.5?S(.5,.05,R):0;Cl.visible=F>.12||N&&T>.7,Ke.intensity=F*420;for(let z of f0){let se=g((T-.12-z.k)/.6),ee=m(z.a,z.c,se)+(se?0:i(a*.35+z.k*60)*.5),$=m(z.b,z.d,se)+(se?0:r(a*.35+z.k*60)*.3);Ne(z,ee,ne(ee,$),$,n,.6)}{let z=p(g(T*1.3)),se=a*.12,ee=m(-37+r(se)*3,-32.2,z),$=m(11.5+i(se)*3,7.3,z),xe=ee-xi.position.x,oe=$-xi.position.z;n&&d(xe,oe)>.002&&d(xe,oe)<1&&(xi.rotation.y=kt(xi.rotation.y,Math.atan2(-oe,xe),c(1,n*2))),xi.position.x=ee,xi.position.z=$}xi.rotation.z=i(a*(1+T))*(.03+.12*T),xi.rotation.x=i(a*.9)*(.02+.08*T)}{let T=l(3),A=1.35+T*2.05;J.position.y=A+i(a*1.7)*.02,J.material.color.set("#3d86a3").lerp(ou.set("#a98a5c"),g(T*1.6)),J.material.opacity=.86+.1*T,Ua.position.y=u(1.62,A-.28+i(a*1.5)*.04);let R=g((A-1.9)*1.5);Ua.rotation.set(i(a*1.1)*.05*R,R*.5,i(a*1.3)*.07*R),Ua.position.z=9.6+R*2.2;{let F=A>2.55&&$e===rt[3],z=a*.022%1,se=Gh.getPointAt(z),ee=Gh.getTangentAt(z);Fa.visible=F,F&&(Fa.position.set(se.x,A+.02+i(a*2.3)*.03,se.z),Fa.rotation.set(i(a*1.9)*.04,Math.atan2(-ee.z,ee.x),i(a*2.3)*.04))}}{let T=l(4);for(let A of b0){let R=g((T-.03-A.k)/.5),F=m(A.a,A.c,R),z=m(A.b,A.d,R);Ne(A,F,ne(F,z),z,n,T>.5?A.c>A.a?-1.9:1.9:-2.8*t(A.a-26))}for(let A of Kh){let R=p(g((T-A.k*.6)/(1-A.k*.6))),F=m(A.z0,A.z1,R);A.m.position.set(A.x+(A.x-26)*.35*R,ne(A.x+(A.x-26)*.35*R,F)+.15+o(i(R*h*4+A.r))*.5*i(R*h),F),A.m.rotation.x=R*A.r}Il.rotation.x=p(g(T*2-.9))*1.15,Il.rotation.z=p(g(T*2-.9))*.4}{let T=N?0:l(5)*($e===rt[5]?1:0),A=T*(.6+.4*i(a*.9));Pl.forEach((R,F)=>{R.rotation.z=i(a*13+F*1.7)*.016*A,R.rotation.x=i(a*11+F)*.009*A,R.position.x+=[11.6,22.4,23.4,17][F]+i(a*17+F)*.07*A-R.position.x}),M0.visible=l(5)>.5;for(let{g:R,w:F,x:z,z:se,i:ee}of S0){let $=l(5)>.12,xe=a*.4+ee*2;R.visible=$,F.g.visible=!$,Ne(F,$?z:z+i(xe)*1.1,5.62,$?se:se+r(xe*.8)*.9,$?0:n)}cu=T*.05;for(let R of Qh)if(T>.5){R.k+=n*.8;let F=u(0,R.k-R.d),z=u(5.68,R.y-9*F*F);R.m.visible=F>0,R.m.position.set(R.x,z,R.z+c(F,.65)*1.8),R.m.rotation.set(c(F,.65)*7,R.x,0),F>4&&(R.k=0)}else R.k=0,R.m.visible=!1}{let T=a*.42;_i.position.set(-34+r(T)*8,17.5+i(T*2)*.5,-14.5+i(T)*5),_i.rotation.y=-T-h/2,_i.rotation.x=0,jh.rotation.y=a*24,ef.rotation.z=i(a*2)*.1;let A=i(T)>.1&&r(T)>-.7;ht.intensity=60+18*i(a*9)+12*i(a*14),Ve.o.visible=!$e||$e===rt[6],He.step(n,1),Ve.step(n,1),T0.step(n,A?1:0),Ll.o.visible=$e===rt[6],Ll.o.visible&&Ll.step(n,1)}{let T=l(7),A=rt[7],R=A.go!==T&&!(A.d%1);Ut(zi,m(-8.6,8.6,T),9.05,-25.4,0,A.d||0,.75,-1),zi.updateMatrixWorld(),tf.rotation.y=R?a*14:0,nf.o.visible=$e===A,$e===A&&nf.step(n,R?1:0);let F=zi.position.x;hs.scale.x=u(.001,(9-g(F,-9,9))/18),hs.position.x=(9+g(F,-9,9))/2,T>=1&&(hs.scale.x=.001),at.step(n,T>.9&&$e===A?.12:1)}{let T=l(8),R=(se=>1-(1-g(se))**3)(T/.55),F=rt[8].d||0,z=g((T-.6)/.36);Ut(cf,m(-30,.1,R),3.75,42.1,0,F,.55,1),Ut(lf,m(-40,-4.7,R),3.75,43,0,F,.55,-1),cf.visible=T>.02,lf.visible=T>.04,F0.forEach(({w:se,l:ee,a:$,z:xe,r:oe})=>{let be=z>=1;Ne(se,m($[0],xe[0],z),3.72,m($[1],xe[1],z),n,oe),se.g.visible=z>0&&!be,ee.visible=be}),uf.o.visible=$e===rt[8],$e===rt[8]&&uf.step(n,z>=1?1:0),O0.forEach((se,ee)=>{let $=(a*.55+ee/3)%1;se.scale.setScalar(.35+$*2.1),se.material.opacity=(1-$)*.9*(1-g(T*2)),se.quaternion.copy(Se.quaternion)}),it.step(n,l(8)>.96?.25:1)}{let T=l(9);hf.forEach((A,R)=>{let F=g((T-A.k)/.65),z=g(F/.6),se=g((F-.6)/.4),ee=33.75+R*.56,$=m(m(11.5,20.5,z),24.5,se),xe=m(m(36.5-A.k*8,37.6,z),ee,se);Ne(A,$,m(ne($,xe),3.72,S(14,16,$)),xe,n,h)}),(!$e||$e===rt[9])&&gf(ff,pf,3.72,a,z0)}{let T=p(l(10));Ul.position.y=10.35+T*5.2,Ul.rotation.y=T*.22}vf.forEach((T,A)=>{let R=$e===rt[11]?p(g(l(11)*2-A*.13)):1;T.scale.set(m(.9,1,R),u(.04,R),m(.9,1,R))}),om(n,a,l,p),lt.step(n,$e===rt[4]||$e===rt[5]?1:0),qf.forEach((T,A)=>{let[R,F]=T.userData,z=R+a*.012;T.position.x=r(z)*F,T.position.z=i(z)*F});let y=Wl[$e?$e.id:"x"]||Wl.x;$e===rt[0]&&(y=[...cm[Na],"#fff0d6",.5]),$e===rt[2]&&l(2)<.3&&(y=Wl.x);let M=N?1:1-v(-u(n,.016)*2);au.copy(Y.background).lerp(ou.set(y[0]),M),Y.background.copy(au),Y.fog.color.copy(au),Te.intensity=m(Te.intensity,y[1],M),Te.color.lerp(ou.set(y[2]),M),Y.environmentIntensity=m(Y.environmentIntensity,y[3],M)},od=function(n){let a=N?1:1-v(-n*($e?2.6:3));for(let F in It)It[F]=m(It[F],Ze[F],F==="t"||F==="p"?c(1,a*2):a);!$e&&!yi&&!bi.size&&!vs&&performance.now()-ld>4e3&&(Ze.t+=n*.035);let l=i(It.p),f=cu*i(Hs*31),p=cu*i(Hs*27);Se.position.set(It.x+It.r*l*i(It.t)+f,It.y+It.r*r(It.p)+p,It.z+It.r*l*r(It.t)),Se.lookAt(It.x+f,It.y+p,It.z);let y=ro(),M=Yt?s("gioco"):$e?s("scheda"):0,T=M&&y?M.offsetHeight/2:0,A=M&&!y?cn<=520?190:(Yt?213:203)*ql:0;Xf=m(Xf,1,a),lu=m(lu,A,a),uu=m(uu,T,a),Se.setViewOffset(on,cn,lu,uu,on,cn);let R=g(It.r*.62,17,72);if(Te.target.position.set(It.x,3,It.z),Te.position.set(It.x-46,62,It.z+44),o(R-cd)>.6){cd=R;let F=Te.shadow.camera;F.left=F.bottom=-R,F.right=F.top=R,F.near=5,F.far=230,F.updateProjectionMatrix()}Se.updateMatrixWorld()},hu=function(){$e?$e===rt[1]&&wl.forEach(({g:n,e:a,i:l})=>{let f=rt[1].q>.8;a.hidden=!f,f&&(n.getWorldPosition(K),K.y+=l===3?1.15:-.22,K.project(Se),a.style.transform=`translate(-50%,0) translate(${(K.x+1)*on/2}px,${(1-K.y)*cn/2}px)`)}):U.forEach((n,a)=>{K.set(n.p[0],n.y,n.p[1]).project(Se),ud[a].style.transform=`translate(${(K.x+1)*on/2}px,${(1-K.y)*cn/2}px)`})},hd=function(){let n=$e===rt[15]&&!Yt;if(ps.hidden=!n,!n)return;let a=rt[15].q,l=a<.2?0:a<.93?1:2;ps.textContent=["Gas in casa: pericolo","Il gas sta uscendo","Aria pulita"][l],ps.style.background=["#b3121d","#9a4300","#0b6b34"][l],K.set(ti,Cn+3.35,ni-.2).project(Se),ps.style.transform=`translate(-50%,-100%) translate(${(K.x+1)*on/2}px,${(1-K.y)*cn/2}px)`},fd=function(){ie.render(Y,Se)},pd=function(n){requestAnimationFrame(pd);let a=c(.05,(n-fu)/1e3||.016),l=n-fu;fu=n,fo(yi?0:a),od(a),ad++%(B?3:2)===0&&(ie.shadowMap.needsUpdate=!0),fd(),hu(),hd(),ad>8&&l<8e3&&!document.hidden&&(ho=m(ho,l>40?1:0,1-v(-c(l,900)/2200)),ho>.7&&(ho=0,me>.45?(me*=.78,ao()):dd&&(dd=0,Te.castShadow=!1)))},s=n=>document.getElementById(n),e=Math.PI*2,{sign:t,sin:i,cos:r,abs:o,min:c,max:u,hypot:d,PI:h,exp:v,floor:_}=Math,g=(n,a=0,l=1)=>c(l,u(a,n)),m=(n,a,l)=>n+(a-n)*l,S=(n,a,l)=>(l=g((l-n)/(a-n)),l*l*(3-2*l)),E=7,x=(n=1,a)=>{E=E*16807%2147483647;let l=E/2147483647;return a===void 0?l*n:n+l*(a-n)},b=(n,a)=>{let l=n*374761393+a*668265263|0;return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296},L=(n,a)=>{let l=_(n),f=_(a),p=S(0,1,n-l),y=S(0,1,a-f);return m(m(b(l,f),b(l+1,f),p),m(b(l,f+1),b(l+1,f+1),p),y)*2-1},D=(n,a)=>L(n,a)*.55+L(n*2.1,a*2.1)*.3+L(n*4.3,a*4.3)*.15,N=matchMedia("(prefers-reduced-motion:reduce)").matches,B=c(innerWidth,innerHeight)<600,U=[].concat(...yl.map(n=>n[1])).map(n=>rt.find(a=>a.id===n));yl.forEach((n,a)=>n[1].forEach(l=>rt.find(f=>f.id===l).g=a)),U.forEach((n,a)=>n.k=a+1);let k=c(innerWidth,innerHeight)<600?0:-1;rt.forEach((n,a)=>{n.n=a,n.c=W3[n.id]||[],n.h=n.h||n.id,n.q=0,n.go=0,n.a=0});let q=n=>n.map(a=>`<li>${a}</li>`).join("");s("gruppi").innerHTML=yl.map((n,a)=>`<h3>${n[0]}</h3><ol class="lista">${U.filter(l=>l.g===a).map(l=>`<li><button type="button" data-n="${l.n}">${l.k}. ${l.t}</button></li>`).join("")}</ol>`).join(""),s("spilli").innerHTML=U.map(n=>`<button type="button" data-n="${n.n}" aria-label="${n.k}. ${n.t}"><i class="g${n.g}">${n.k}</i><span>${n.t}</span></button>`).join(""),s("filtri").innerHTML=[["Tutti",0],...yl].map((n,a)=>`<button type="button" data-f="${a-1}">${n[0]}</button>`).join("");let I=()=>k<0?U:U.filter(n=>n.g===k),C=()=>{document.body.classList.toggle("tutti",k<0);for(let n of s("filtri").children)n.setAttribute("aria-pressed",+n.dataset.f===k);for(let n of s("spilli").children)n.hidden=k>=0&&rt[n.dataset.n].g!==k};s("filtri").onclick=n=>{let a=n.target.closest("button");a&&(k=+a.dataset.f,C())},C();let H=s("elenco"),j=()=>H.showModal?H.showModal():H.setAttribute("open","");s("bElenco").onclick=j,s("eChiudi").onclick=()=>H.close?H.close():H.removeAttribute("open");let ie;ie=new gl({canvas:s("scena"),antialias:!0,powerPreference:"high-performance"});let ce=B||(navigator.deviceMemory||8)<=4,me=1,he=()=>me*c(devicePixelRatio||1,B?1.75:2,Math.sqrt((ce?19e5:37e5)/(innerWidth*innerHeight))),we=he();ie.setPixelRatio(we),ie.shadowMap.enabled=!0,ie.shadowMap.type=bc,ie.shadowMap.autoUpdate=!1,ie.toneMapping=Rc,ie.toneMappingExposure=1.08;let Y=new dr,Se=new pn(32,1,1,600);Y.background=new ot("#8fc4e6"),Y.fog=new ra("#8fc4e6",320,760);{let n=new dr,a=new es(10,24,12),l=[],f=a.attributes.position,p=new ot("#3f86c4"),y=new ot("#fff3dc"),M=new ot("#6f7a58");for(let A=0;A<f.count;A++){let R=f.getY(A)/10,F=R>0?y.clone().lerp(p,Math.pow(R,.6)):y.clone().lerp(M,g(-R*3));l.push(F.r,F.g,F.b)}a.setAttribute("color",new ft(l,3)),n.add(new dt(a,new Wt({vertexColors:!0,side:mn})));let T=new Mr(ie);Y.environment=T.fromScene(n,.03).texture,Y.environmentIntensity=.55}let Te=new ba("#fff0d6",3.1);Te.castShadow=!0,Te.shadow.mapSize.setScalar(ce?2048:4096),Te.shadow.bias=-4e-4,Te.shadow.normalBias=.04,Y.add(Te,Te.target);let Ke=new Is("#dfe9ff",0,70,1.2);Ke.position.set(-33,18,10),Y.add(Ke);let ht=new Is("#ff7a22",0,19,1.4);ht.position.set(-33,12,-14),Y.add(ht);let Q={box:new Ki(1,1,1),cyl:new Es(1,1,1,12),con:new ji(1,1,10),sph:new es(1,12,9),ico:new xa(1,1),cap:new fa(1,2,3,8)};Q.tet=(()=>{let n=new Bt,a=[-.5,0,.5],l=[.5,0,.5],f=[.5,0,-.5],p=[-.5,0,-.5],y=[-.5,1,0],M=[.5,1,0];return n.setAttribute("position",new ft([a,l,M,a,M,y,f,p,y,f,y,M,p,a,y,l,f,M,a,p,f,a,f,l].flat(),3)),n.computeVertexNormals(),n})();for(let n in Q)Q[n].index&&(Q[n]=Q[n].toNonIndexed());let pe=new en({vertexColors:!0,roughness:.78,metalness:0}),Re=new en({vertexColors:!0,roughness:.35,metalness:.1}),K=new W,fe=new mt,ge=new jt,Be={},Ue=n=>Be[n]||(Be[n]=new ot(n));class We{constructor(){this.p=[],this.n=[],this.c=[],this.st=[new Lt]}vivo(){return this.uo||(this.uo=new We,this.uo.J=null,this.uo.pv=[],this.uo.ax=[],this.uo.mv=[]),this.uo.st=this.st,this.uo}in(a=0,l=0,f=0,p=0,y=1,M=0,T=0){return ge.position.set(a,l,f),ge.rotation.set(M,p,T),ge.scale.setScalar(y),ge.updateMatrix(),this.st.push(this.st.at(-1).clone().multiply(ge.matrix)),this}out(){return this.st.pop(),this}a(a,l,f,p,y,M,T,A,R=0,F=0,z=0,se=0){a=Q[a]||a,ge.position.set(f,p,y),ge.rotation.set(R,F,z),ge.scale.set(M,T,A),ge.updateMatrix();let ee=this.st.at(-1).clone().multiply(ge.matrix);fe.getNormalMatrix(ee);let $=a.attributes.position,xe=a.attributes.normal,oe=Ue(l);for(let be=0;be<$.count;be++){if(K.fromBufferAttribute($,be),se){let et=1+se*(b(_(K.x*9+f*31),_(K.y*9+K.z*17+y*13))-.5);K.multiplyScalar(et)}K.applyMatrix4(ee),this.p.push(K.x,K.y,K.z),K.fromBufferAttribute(xe,be).applyMatrix3(fe).normalize(),this.n.push(K.x,K.y,K.z),this.c.push(oe.r,oe.g,oe.b)}return this.pv&&bt(this,$.count),this}box(a,l,f,p,y,M,T,A=0,R=0,F=0){return this.a("box",a,l,f+M/2,p,y,M,T,R,A,F)}cyl(a,l,f,p,y,M,T){return T===void 0?this.a("cyl",a,l,f+M/2,p,y,M,y):this.a("cyl",a,l,f+M/2,p,y,M,T)}geo(){let a=new Bt;return a.setAttribute("position",new ft(this.p,3)),a.setAttribute("normal",new ft(this.n,3)),a.setAttribute("color",new ft(this.c,3)),a}mesh(a=Y,l=pe,f=xt){let p=this.p.length?new dt(this.geo(),l):new ri;if(p.castShadow=p.receiveShadow=!0,a.add(p),this.uo){let y=this.uo.geo();y.setAttribute("aP",new ft(this.uo.pv,4)),y.setAttribute("aA",new jr(this.uo.ax,4,!0)),y.setAttribute("aF",new ea(this.uo.mv,4,!0));let M=new dt(y,qe(f));M.castShadow=M.receiveShadow=!0,p.add(M)}return p}}let Ct={t:{value:0},tp:{value:0}},xt={V:{value:0},F:{value:0}},Nt=new W,G=new W,gt=new W,zt=n=>a=>{a.uniforms.uT=Ct.t,a.uniforms.uV=n.V,a.uniforms.uF=n.F,a.vertexShader=`attribute vec4 aP;attribute vec4 aA;attribute vec4 aF;uniform float uT,uV,uF;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float ff=aF.y*6.2832,ty=aF.x*255.;if(ty>.5){float w=uT*aF.z*10.+ff,g=ty<1.5?sin(w):ty<2.5?sin(uF+ff)*uV:smoothstep(.05,.85,sin(w))*(.8+.2*sin(w*5.));g*=aF.w*2.;
 vec3 q=transformed-aP.xyz,x=normalize(aA.xyz);float c=cos(g),n=sin(g);transformed=aP.xyz+q*c+cross(x,q)*n+x*dot(x,q)*(1.-c);}
 transformed.x+=aP.w*.028*sin(uT*1.3+ff);transformed.z+=aP.w*.022*sin(uT*1.05+ff*2.);`)},qe=n=>{if(n.m)return n.m;let a=pe.clone();return a.onBeforeCompile=zt(n),n.m=a},Ce=(n,a,l,f=Y)=>{let p=new ri;return p.position.set(n,a,l),f.add(p),p},nt=[[0,0,7,11],[17,-8,5.6,8.5],[-13,16,5.4,4],[7,20,4.4,6],[22,34,3.7,8],[2,40,3.7,8],[-18,34,3.7,10],[0,-27,9,7],[31,9,2.5,9],[-47,27,3.7,5],[-53,-5,3.7,6.5],[18,51,3.7,6.5],[51,19,3.7,5.2],[40,40,3.7,6.8],[-1.5,53,3.7,7.5],[54,-17,3.7,7],[-37,42,3.7,5.6],[48,-1,3.7,4.8],[-20,52,3.7,5],[-48,-27,8,6],[-25,-38,7,7]],pt=[[[44,-26],[48,-15],[51,-6],[52,3],[47.5,9],[46.5,14]],[[2,41],[0,47]],[[14,42.5],[15,47]],[[-16,43.6],[-19,48]],[[27,40.5],[36,43.5]],[[-28,30],[-42,28.5],[-52.5,18],[-53,2]],[[-16,-20],[-19,-28],[-22,-35]],[[-24,-34],[-36,-32],[-43,-27]]],O=[[43,-19],[40,-12],[36.5,-3],[36.5,7],[39,17],[43,25],[50,29],[57,34],[66,41]],w=(n,a,l)=>{let f=1e9;for(let p=1;p<l.length;p++){let[y,M]=l[p-1],[T,A]=l[p],R=T-y,F=A-M,z=g(((n-y)*R+(a-M)*F)/(R*R+F*F));f=c(f,d(n-y-R*z,a-M-F*z))}return f},te=(n,a,l,f,p)=>v(-((n-l)**2+(a-f)**2)/(2*p*p)),ve=n=>63+L(r(n)*4+9,i(n)*4)*2.2+L(r(n)*13,i(n)*13+5)*.8;{let n=ce?110:150,a=ce?260:360,l=[],f=[],p=[];for(let $=0;$<=n;$++)for(let xe=0;xe<=a;xe++){let oe=xe/a*e,be=ve(oe)*$/n,et=r(oe)*be,Dt=i(oe)*be;l.push(et,ne(et,Dt),Dt),f.push(et/136+.5,.5-Dt/136)}for(let $=0;$<n;$++)for(let xe=0;xe<a;xe++){let oe=$*(a+1)+xe,be=oe+a+1;p.push(oe,oe+1,be,be,oe+1,be+1)}let y=new Bt;y.setAttribute("position",new ft(l,3)),y.setAttribute("uv",new ft(f,2)),y.setIndex(p),y.computeVertexNormals();let M=new dt(y,new en({map:ue(),roughness:.95}));M.receiveShadow=M.castShadow=!0,Y.add(M);let T=[],A=[],R=[],F=46,z=["#5d7a37","#6b4a2c","#8a6238","#a8794a","#7c5a3e","#b08d63","#8d7358","#6d5c4e","#5b5048"].map($=>new ot($));for(let $=0;$<=F;$++)for(let xe=0;xe<=a;xe++){let oe=xe/a*e,be=$/F,et=r(oe),Dt=i(oe),Ht=ve(oe),st=ne(et*Ht,Dt*Ht),_t=L(oe*26,be*7)*.9+L(oe*70,be*22)*.45+o(L(oe*11+3,be*2))*2.6*be,Zt=Ht*(1-.62*Math.pow(be,1.7))+($?_t*(1.1+be*2):0),Pt=m(st,-24-5*L(oe*5,2),Math.pow(be,1.05));T.push(et*Zt,Pt,Dt*Zt);let dn=g(be*1.25)*7.4+L(oe*8,be*3)*.55+.75*($>0),md=g(_(dn),0,8),du=z[$<1?0:md].clone().multiplyScalar(.82+.3*b(xe,$)+.18*_t);A.push(du.r,du.g,du.b)}for(let $=0;$<F;$++)for(let xe=0;xe<a;xe++){let oe=$*(a+1)+xe,be=oe+a+1;R.push(oe,oe+1,be,be,oe+1,be+1)}let se=new Bt;se.setAttribute("position",new ft(T,3)),se.setAttribute("color",new ft(A,3)),se.setIndex(R),se=se.toNonIndexed(),se.computeVertexNormals();let ee=new dt(se,new en({vertexColors:!0,roughness:1}));ee.castShadow=ee.receiveShadow=!0,Y.add(ee)}let Qe=["#e9c98f","#e2a878","#f0dcb4","#d98f6a","#efd0a0","#e8b9a0","#f3e6cc"],Fe=["#b2543a","#a3492f","#bd6545"],Ye=["#c0392b","#2e86ab","#f2b134","#6a4c93","#3b8f5a","#e07a5f","#4a6fa5","#d9d4c7"],Oe=n=>n[_(x(n.length))],Ge=["#f0c9a4","#d9a07a","#a86f4b","#f3d3b5"],Ie=["#3a2a20","#6b4426","#1f1a18","#b58a4c","#8c8c8c"],ct=0,V=new W,Pe=(n,a,l,f,p)=>{V.set(f[0]-l[0],f[1]-l[1],f[2]-l[2]);let y=V.length();V.divideScalar(y),n.a("cap",a,(l[0]+f[0])/2,(l[1]+f[1])/2,(l[2]+f[2])/2,p,y/4+.012,p,Math.atan2(V.z,V.y),0,-Math.asin(g(V.x,-1,1)))},Le={su:[2.6,2.6,0],tel:[.3,2.45,.09],cam:[.05,.05,0],av:[1.2,1.2,.05],giu:[2.7,2.7,.08],ind:[.5,1.12,0],pia:[2.25,2.25,.17],sed:[.95,.95,.06],man:[.95,1.05,.07],gin:[.85,.95,.06],naso:[.8,1.2,.12],sca:[2.5,2.1,.02],spa:[.7,1,.08],sal:[.15,2.8,0],por:[1.25,1.25,.05]},Me=(n,a,l,f,p,y,M,T)=>{n.in(a,l,f,p,y);let A=n.vivo();A.fase=++ct*.618%1,A.rigido=1;let R=(ee,$,xe,oe,be)=>A.J={p:ee,a:$,t:xe,v:oe,m:be},F=T==="cav"?1.05:.42,z=T==="cav"?.62:.36,se=T==="cav"?.26:.15;A.J=null,A.a("cap",M,0,F,0,se,z*.42,se,h/2);for(let ee of[-1,1])for(let $ of[-1,1])R([ee*se*.6,F*.8,$*z*.62],[ee*$,0,0],2,0,.5),A.a("cap",M,ee*se*.6,F*.45,$*z*.62,se*.26,F*.2,se*.26),T==="cav"&&A.cyl("#2b2624",ee*se*.6,0,$*z*.62,.085,.12);R([0,F+se*.3,z*.6],[1,0,0],1,.12,.2),A.a("cap",M,0,F+z*.5,z*.95,se*.55,z*.24,se*.55,.7),A.a("cap",M,0,F+z*.85,z*1.35,se*.5,z*.16,se*.45,1.9);for(let ee of[-1,1])A.a("con",M,ee*se*.35,F+z*1.12,z*1.15,se*.2,se*.7,se*.2),A.a("sph","#1d1d22",ee*se*.42,F+z*.95,z*1.35,.022,.026,.022);T==="cav"&&A.a("box","#3a2a20",0,F+z*.75,z*.78,.06,.62,.2,.7),R([0,F+.05,-z*.95],[0,1,0],1,T==="cav"?.2:.9,.45),T==="cav"?A.a("cap","#3a2a20",0,F-.12,-z*1.15,.06,.16,.06,.25):A.a("cap",M,0,F+.12,-z*1.05,.04,.08,.04,-.8),A.J=null,A.rigido=0,n.out()},de={c:"#c4242b",sp:"#1c2b52",g:"#b5222a",gi:"#1c2b52",st:"#dfe3e8"},De=(n,a,l,f,p,y,M)=>X(n,a,l,f,p,Object.assign({k:y,e:x()<.6?"#ffffff":0,s:1.05},de,M)),Je={c:"#2b2f38",g:"#2b2f38",v:"#e8e23a",e:"#d3202a",st:"#e8e23a",gu:"#33302c",h:"#222",pe:"#e0b48c"},At={c:"#1d9ad6",g:"#1d9ad6",v:"#e3ee3a",gi:"#1b2c4a",st:"#dfe3e8",pe:"#e0b48c",h:"#3a2a20"},wr=pe.clone();wr.onBeforeCompile=n=>{n.uniforms.uT=Ct.t,n.uniforms.uTp=Ct.tp,n.vertexShader=`uniform float uT,uTp;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 ip=instanceMatrix[3].xyz;float fz=smoothstep(17.,8.,distance(ip.xz,vec2(-34.,9.)))*uTp;float k=position.y*position.y;
 transformed.x+=k*(.004*sin(uT*1.6+ip.x)+fz*(.045+.025*sin(uT*5.+ip.z)));transformed.z+=k*.004*cos(uT*1.3+ip.z);`)};let bn={abete:di(n=>{n.cyl("#6b4a30",0,0,0,.12,.8);for(let a=0;a<5;a++)n.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][a],0,.95+a*.46,0,.86-a*.15,.85,.86-a*.15,0,a,0,.16)}),neve:di(n=>{n.cyl("#5d4433",0,0,0,.12,.8);for(let a=0;a<5;a++)n.a("con","#3a6248",0,.9+a*.46,0,.86-a*.15,.8,.86-a*.15,0,a),n.a("con","#f4f8ff",0,1.06+a*.46,0,.74-a*.13,.66,.74-a*.13,0,a,0,.15)}),foglia:di(n=>{n.cyl("#6e4e34",0,0,0,.13,1.3),n.a("cyl","#6e4e34",.2,1.2,0,.06,.7,.06,0,0,-.7),[[0,1.9,0,.8,"#5c8a3a"],[.5,1.6,.2,.55,"#6b9a43"],[-.45,1.65,.25,.56,"#547f35"],[.05,1.55,-.5,.55,"#4c7631"],[.1,2.4,.05,.5,"#78a84c"]].forEach(([a,l,f,p,y])=>n.a("ico",y,a,l,f,p,p*.86,p,0,a*9,0,.3))}),pino:di(n=>{n.a("cyl","#8a5f42",.06,1.3,0,.1,2.7,.1,0,0,-.05);for(let a=0;a<5;a++)n.a("cyl","#7c553b",.12+r(a*1.26)*.35,2.75,i(a*1.26)*.35,.04,.8,.04,i(a*1.26)*.8,0,-r(a*1.26)*.8);[[.1,3.15,0,1.05,"#3f7038"],[.75,3.05,.3,.62,"#4a7f41"],[-.6,3.05,.2,.66,"#376533"],[.1,3.05,-.7,.62,"#366331"],[.15,3.4,.1,.6,"#5a9049"]].forEach(([a,l,f,p,y])=>n.a("ico",y,a,l,f,p,p*.42,p,0,a*7,0,.28))}),cipresso:di(n=>{n.cyl("#5d4433",0,0,0,.09,.5),n.a("ico","#2f5534",0,1.75,0,.36,1.5,.36,0,0,0,.22),n.a("ico","#3b6540",.05,1.5,.06,.36,1.1,.34,0,1,0,.25)}),secco:di(n=>{n.cyl("#2a211d",0,0,0,.1,2);for(let a=0;a<7;a++)n.a("cyl","#2f2621",r(a*2.1)*.22,.9+a*.2,i(a*2.1)*.22,.03,.7-a*.05,.03,i(a*2.1)*.9,0,-r(a*2.1)*.9)})},ei=(n,a,l,f=1)=>bn[n].l.push([a,ne(a,l)-.06,l,f*x(.8,1.2),x(e)]),Pa=rt.filter(n=>!["incendio","coc","temporale"].includes(n.id)).map(n=>{let[a,l,f]=n.cam,p=n.tg?n.tg[0]:n.p[0],y=n.tg?n.tg[2]:n.p[1],M=a*i(f)*1.05;return[[p,y],[p+i(l)*M,y+r(l)*M]]}),La=[...pt,[[44,-26],[50,-22],[57,-19.5],[70,-18]],[[0,10],[-4,16],[-2,24],[2,32],[2,41]],[[-31,37],[-24,43.4],[-10,43.6],[2,41.5],[14,42.5],[27,40.5],[32,31],[29,20],[29,9],[29,0],[25,-3],[13,-2]],[[13,-3],[8,-12],[8,-20],[0,-25.5]],[[8,-19],[18,-18.6],[30,-18.4],[38,-22],[44,-26]],[[-8,-25.5],[-16,-20],[-21,-8],[-21,8],[-22,20],[-28,30],[-31,37]]],zs=[[17,14,5],[-8,27,5.5],[-24,-4,5.5],[17,24,3.5]],Er=(n,a,l=1.9)=>d(n,a)<60.5&&w(n,a,O)>3.6&&d((n+36)/1.15,a-10)>10.6&&La.every(f=>w(n,a,f)>l)&&zs.every(([f,p,y])=>d(n-f,a-p)>y)&&nt.every(([f,p,,y])=>d(n-f,a-p)>y+.6)&&Pa.every(f=>w(n,a,f)>2.7)&&d(n-10,a-26)>5.5&&d(n-27,a-20)>4,le=new We,pi=(n,a)=>ne(n,a),cs=[0,-3.2];[[-7.2,1.5,.35,3,3,2],[-8,5.6,.15,2.8,2.6,2],[7.4,3.6,-.4,3,2.8,3],[8.2,-1,-.2,2.8,3,2],[-5.8,-9.6,.2,3.4,2.8,2],[3,-9.6,0,3.2,2.8,2],[-9.8,-4.6,.5,2.8,2.8,3]].forEach(([n,a,l,f,p,y])=>Xe(le,n,7,a,l,f,p,y)),le.in(-7.3,7,-2.2,.45),le.box("#efe0c2",0,-1,0,2.8,4,4.2),Ae(le,2.8,4.2,3,"#b2543a"),le.box("#e6d3ae",0,-1,2.15,3,4.9,.24),le.a("tet","#e6d3ae",0,3.9,2.15,3.2,1,.3),le.box("#5a3825",0,0,2.26,.8,1.5,.12),le.a("cyl","#33506b",0,2.6,2.28,.42,.1,.42,h/2),le.a("cyl","#f5ead6",0,2.6,2.26,.54,.08,.54,h/2),le.box("#efe0c2",-2,-1,-.9,1.25,7.6,1.25),le.box("#33302c",-2,5.2,-.9,.6,.9,1.3),le.box("#33302c",-2,5.2,-.9,1.3,.9,.6),le.box("#f5ead6",-2,6.5,-.9,1.5,.16,1.5),le.a("con","#b2543a",-2,7.35,-.9,1.05,1.5,1.05,0,.3),le.box("#d8b04a",-2,8.05,-.9,.05,.6,.05),le.box("#d8b04a",-2,8.35,-.9,.3,.05,.05),le.out(),le.cyl("#d9cdb8",0,7,5.4,1.35,.35),le.cyl("#5aa9d6",0,7.3,5.4,1.15,.08),le.cyl("#d9cdb8",0,7,5.4,.2,1.1),le.cyl("#d9cdb8",0,8,5.4,.55,.12),le.a("sph","#d9cdb8",0,8.3,5.4,.17,.22,.17);let bl=(n,a)=>{let l=pi(n,a);le.cyl("#2d3b45",n,l,a,.05,1.9),le.a("sph","#fff3c4",n,l+2,a,.16,.18,.16),le.a("con","#2d3b45",n,l+2.2,a,.2,.12,.2)};[[-3,7.5],[3,7.5],[-4,2],[4,2],[0,12.4],[-5.6,20],[.2,28],[4,35],[13,-4.5],[21,-4.5],[-4,38],[12,40.6]].forEach(n=>bl(...n));for(let[n,a,l]of[[-2.6,5.4,h/2],[2.6,5.4,-h/2],[-1.6,8,h],[1.6,8,h]])le.in(n,7,a,l),le.box("#8a5a36",0,.26,0,1.1,.07,.36),le.box("#8a5a36",0,.42,-.17,1.1,.26,.06),le.box("#333",-.4,0,0,.07,.28,.3),le.box("#333",.4,0,0,.07,.28,.3),le.out();X(le,-1.8,7,4.3,2,{}),X(le,2.2,7,3.4,-1,{lu:1}),X(le,1.7,7,3,1.6,{}),De(le,-2.6,7,.9,.3),De(le,2.9,7,.8,-.4),[[-5.2,36.5,.1,3,2.6,2],[-5.4,40,1.57,2.6,2.6,2],[9.2,37.2,-.1,3,2.8,2],[-17,22,.6,3,2.8,1],[13,28.6,.3,2.8,2.6,1],[-25,21.5,-.3,3,2.6,1],[35,-25.2,.3,2.8,2.6,2],[13.3,-21.6,.1,2.8,2.6,1],[-16,1,.4,3.2,2.8,1]].forEach(([n,a,l,f,p,y])=>Xe(le,n,c(pi(n+f/2,a),pi(n-f/2,a),pi(n,a+p/2)),a,l,f,p,y)),[[-5,-30,.1,3.2,2.8,2],[4.4,-30.2,-.1,3.4,2.8,2],[0,-31.3,0,2.8,2.6,1]].forEach(([n,a,l,f,p,y])=>Xe(le,n,9,a,l,f,p,y,{neve:1})),X(le,-2.6,9,-28,.4,{c:"#c0392b",k:"spa",ma:(n,a,l,f)=>{n.a("cyl","#8a5a36",a-.1,l-.1,f+.1,.02,.9,.02,.8),n.a("box","#7d8790",a-.1,l-.42,f+.44,.3,.03,.26,.4)}}),le.a("sph","#fff",5.6,9.35,-27.7,.42,.42,.42),le.a("sph","#fff",5.6,9.95,-27.7,.3,.3,.3),le.a("con","#f08a24",5.6,9.98,-27.33,.05,.26,.05,h/2),le.cyl("#222",5.6,10.2,-27.7,.22,.22),le.cyl("#222",5.6,10.2,-27.7,.32,.03);{for(let a=20;a<=63;a+=1)le.box(a%2?"#c4a77d":"#b99a70",a,4.35,9,1.01,.5,2);le.box("#9a8f80",41.5,4.85,9,44,.14,1.7);for(let a of[-.4,.4])le.box("#5b5f66",41.5,5,9+a,44,.08,.09);for(let a=20;a<63;a+=.7)le.box("#6b4c33",a,4.96,9,.18,.06,1.3);for(let a of[-1,1])le.box("#d3bb92",41.5,4.85,9+a,44,.3,.12);for(let a of[20.2,26,32,34,39.6,44.5,49.8,55,60.4])le.box("#b99a70",a,-1,9,.9,5.5,1.7),le.box("#d3bb92",a,3.9,9,1.3,.45,1.9);le.in(19,4.6,9,0),le.box("#e9c98f",-1.6,-2.5,0,3,4.6,2.6),le.in(-1.6,0,0),Ae(le,3,2.6,2.1,"#a3492f"),le.out(),_e(le,-2.2,.7,1.3,0),_e(le,-1,.7,1.3,0),le.out()}Xe(le,25,2.5,13.4,.1,3.2,2.8,2,{piatto:1,m:"#f0dcb4"}),Xe(le,24.6,2.5,4.4,-.1,3,2.8,2,{m:"#d98f6a"}),Xe(le,33,2.5,2.6,0,2.6,2.4,2,{m:"#e9c98f"}),Xe(le,33.6,c(2.5,ne(33.6,19.5)),19.5,.2,2.6,2.4,2,{m:"#e8b9a0"}),X(le,24.6,5.62,14,.6,{k:"su",c:"#c0392b"}),X(le,25.5,5.62,13.9,.9,{k:"su",c:"#f2b134",s:.72}),X(le,25.6,5.62,12.8,.8,{c:"#2e86ab",lu:1}),le.in(27.2,2.5,14.2),le.cyl("#888",0,0,0,.05,1.9),le.a("con","#fff",0,2.2,0,.5,.8,.04,0,0,0),le.a("con","#d3202a",0,2.2,-.03,.62,.98,.04),le.out();{let n=pi(-24.5,14);Xe(le,-24.8,n,13.4,-.9,3,2.6,1,{m:"#f0dcb4"});for(let a=0;a<7;a++)le.box("#9b7350",-28.2-a*.42,2.6,6.2,.36,.1,1);for(let a of[-28.2,-29.5,-30.7])for(let l of[-.42,.42])le.cyl("#6b4c33",a,1,6.2+l,.06,1.8);for(let a=0;a<4;a++){let l=-28-a*1.3,f=17.8+a*.5,p=pi(l,f);le.cyl("#ddd",l,p,f,.03,1.2),le.a("con",a%2?"#e4572e":"#2e86ab",l,p+1.3,f,.62,.3,.62)}X(new We,0,0,0,0,{c:"#f2b134"}),X(new We,0,0,0,0,{c:"#c0392b"})}{le.in(-13,5.4,16),le.cyl("#d5d9dd",0,-.4,0,3,.46),le.cyl("#eef1f4",0,0,0,2.7,.1),le.box("#27333f",0,0,-.5,1.7,.3,1),le.box("#27333f",0,.3,-.5,1.5,5.1,.6),le.in(-2,.1,.5),le.cyl("#e8ecf0",0,0,0,.05,2.4),le.box("#e8ecf0",0,2.35,0,1,.05,.05),le.a("con","#c0392b",.55,2.38,0,.12,.4,.12,0,0,-h/2),le.box("#fff",0,1.1,0,.46,.5,.46);for(let n=0;n<4;n++)le.box("#cfd6dc",0,1.15+n*.12,0,.54,.04,.54);le.out(),le.in(2,.1,.4),le.cyl("#9aa3ab",0,0,0,.2,.7),le.cyl("#dfe5ea",0,.7,0,.24,.16),le.out(),X(le,1,.1,1.4,h-.4,{c:"#2e86ab",k:"av"}),X(le,-.6,.1,1.6,.3,{c:"#c0392b",s:.75}),le.out()}{le.in(27.2,3.7,31.4),le.cyl("#9aa3ab",0,0,0,.07,3),le.box("#fff",0,2.5,.06,2.1,1.5,.08),le.box("#0a8a43",0,2.57,.1,1.96,1.36,.06);for(let[n,a]of[[-.5,.9],[0,1.1],[.5,.9]])le.a("sph","#fff",n,3.52*a+(1-a)*2.7,.15,.12,.12,.04),le.box("#fff",n,2.85,.14,.2,.5*a,.03);for(let[n,a,l]of[[-.86,3.75,-.8],[.86,3.75,.8],[-.86,2.75,.8],[.86,2.75,-.8]])le.box("#fff",n,a-.1,.14,.22,.07,.03,0,0,l);le.out(),le.in(24.5,3.7,32.6),le.box("#e8ecf0",0,.55,0,1.8,.07,.7);for(let n of[-.8,.8])le.box("#8b949c",n,0,0,.06,.56,.6);le.box("#fff",-.4,.62,0,.3,.03,.4),le.box("#fff",.2,.62,.1,.3,.03,.4),le.out(),De(le,24.1,3.7,32,0,"man"),De(le,25.1,3.7,32,0,"man"),le.in(24.5,3.7,32.3);for(let n of[-1.4,1.4])for(let a of[-1,1.1])le.cyl("#cdd3d8",n,0,a,.04,2.1);le.a("con","#1f5fbf",0,2.5,.05,2.05,.9,1.6,0,h/10),le.out();for(let[n,a]of[[17.3,"#d9d4c7"],[19.9,"#3b6ea5"]])sn(le,n,3.7,29.8,h/2,a);{let n=new We;[18.4,19.2,20.6,21.6,23,26,18].forEach(a=>X(n,a,3.7,0,x(-.6,.6),{lu:x()<.5,s:x()<.25?.72:1}))}}sn(le,3.4,3.72,41.9,.5,"#c0392b"),sn(le,5.6,3.72,41.1,2.6,"#e8e6df"),X(le,1.2,3.72,39.6,.25,{k:"tel",c:"#f2b134",s:1.15}),le.box("#111",1.02,4.47,39.9,.07,.17,.03),X(le,4.4,3.72,39.9,-.4,{k:"giu",c:"#2e86ab"}),X(le,4.95,3.72,40,-1,{lu:1,c:"#6a4c93"}),le.a("con","#d3202a",6.9,3.95,42.2,.3,.5,.03);{let n=0;for(let a=0;a<16e3&&n<(ce?520:830);a++){let l=x(-61,61),f=x(-61,61);if(!Er(l,f))continue;let p=ne(l,f),y=d(l+36,f+17)<14,M=d(l+36,f-10)<17;if(p>17||d(l-26,f+28)<7.5&&o(l-26)<4.6||!y&&!M&&D(l*.12+3,f*.12)<-.02&&x()<.86)continue;let T=p>9.8&&o(l+4)<16&&f<-22;ei(T?"neve":y?x()<.7?"abete":"pino":f<-20?"abete":Oe(["foglia","foglia","pino","cipresso","foglia"]),l,f,y?1.05:.95),n++}for(let a=0;a<9;a++)ei("cipresso",-6+r(a*.7+2.4)*0-a*0,0,0),bn.cipresso.l.pop();[[4.6,8.6],[-4.6,8.6],[6.4,6.6],[-6.6,8]].forEach(([a,l])=>ei("foglia",a,l,.75));for(let a=0;a<6;a++)ei("cipresso",-2.2+a%2*2.9-(a>3?1.5:0),14.5+a*1.9,.9);for(let a=0;a<5;a++)ei("pino",-28+a*0+x(-1,1),23+a*1.6,1);for(let[a,l]of[[-39.5,-9.5],[-31,-8.5],[-29.5,-12]])ei("secco",a,l,1.1)}let Hn=[[-5.6,-43.2],[-7.4,-37.6],[-10.4,-31.4]];for(let n in bn)bn[n].l=bn[n].l.filter(([a,,l])=>w(a,l,Hn)>3.6&&w(a,l,[[-10.4,-31.4],[-9.4,-25.4]])>2.4&&w(a,l,[[15,-14.5],[36,-15.5]])>2.6&&w(a,l,[[52.4,3],[52.4,14.4],[44.6,14.4],[44.6,5]])>1.9);let Dh=new Lt,Ml=new ot;for(let n in bn){let a=bn[n],l=new pr(a.g,wr,u(1,a.l.length));l.count=a.l.length,a.l.forEach(([f,p,y,M,T],A)=>{ge.position.set(f,p,y),ge.rotation.set(0,T,0),ge.scale.setScalar(M),ge.updateMatrix(),l.setMatrixAt(A,ge.matrix),l.setColorAt(A,Ml.setHSL(.1+x(.08),.35,x(.72,1)))}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,Y.add(l)}for(let n=0;n<520;n++){let a=x(-60,60),l=x(-60,60);!Er(a,l,1.3)||ne(a,l)>9||(x()<.6?le.a("ico",Oe(["#6f9a45","#5b8438","#86a852"]),a,ne(a,l)+.1,l,x(.2,.4),x(.16,.3),x(.2,.4),0,x(6),0,.3):le.a("ico",Oe(["#9a9184","#857d72"]),a,ne(a,l)+.03,l,x(.12,.34),x(.1,.24),x(.12,.3),0,x(6),0,.4))}for(let n=0;n<8;n++)for(let a=0;a<7;a++){let l=14.2+n*.8,f=11.6+a*.8;le.a("ico","#5f8a35",l,ne(l,f)+.28,f,.2,.26,.34,0,n+a,0,.3)}le.mesh();let Sl=(n,a=.86)=>new ts({color:n,roughness:.12,metalness:0,transparent:!0,opacity:a,clearcoat:.6,envMapIntensity:1.5}),P=Tl(new Kn(25,22,40,36),Sl("#2f7fa8"),2.35,-36,10);{let n=P.geometry.attributes.position,a=P.geometry.index.array,l=[];for(let f=0;f<a.length;f+=3){let p=1;for(let y=0;y<3;y++)(d(n.getX(a[f+y])/1.15,n.getY(a[f+y]))>10.4||d(n.getX(a[f+y])-36,10-n.getY(a[f+y]))>60)&&(p=0);p&&l.push(a[f],a[f+1],a[f+2])}P.geometry.setIndex(l)}let J;{let n=[],a=[],l=new Li(O.map(([M,T])=>new W(M,0,T))),f=70;for(let M=0;M<=f;M++){let T=l.getPoint(M/f),A=l.getTangent(M/f);for(let R=0;R<=6;R++){let F=(R/6-.5)*6.4*(M<4?M/4:1),z=T.x-A.z*F,se=T.z+A.x*F,ee=d(z,se),$=ve(Math.atan2(se,z))+.15,xe=ee>$?$/ee:1;n.push(z*xe,0,se*xe)}}for(let M=0;M<f;M++)for(let T=0;T<6;T++){let A=M*7+T,R=A+7;a.push(A,R,A+1,R,R+1,A+1)}let p=n.length/3;n.push(30.5,0,9);for(let M=0;M<=48;M++){let T=M/48*e;n.push(30.5+r(T)*10.4,0,9+i(T)*11),M&&a.push(p,p+M+1,p+M)}let y=new Bt;y.setAttribute("position",new ft(n,3)),y.setIndex(a),y.computeVertexNormals(),J=new dt(y,new ts({color:"#3d86a3",roughness:.14,transparent:!0,opacity:.88,clearcoat:.5,side:xn,envMapIntensity:1.4})),J.receiveShadow=!0,Y.add(J)}let re=n=>{n.onBeforeCompile=a=>{a.uniforms.uT=Ct.t,a.vertexShader=`varying vec3 vMo;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMo=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`varying vec3 vMo;uniform float uT;
`+a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {vec2 q=vMo.xz;vec2 w=vec2(cos(q.x*2.3+uT*1.3+sin(q.y*1.7))+.6*cos(q.x*5.1-q.y*3.+uT*2.),cos(q.y*2.7-uT*1.1+sin(q.x*1.9))+.6*cos(q.y*4.7+q.x*3.3+uT*1.7));normal=normalize(normal+(viewMatrix*vec4(w.x*.11,0.,w.y*.11,0.)).xyz);}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec2 q=vMo.xz;float f=sin(q.x*1.9+sin(q.y*2.1+uT*.7)*1.3)+sin(q.y*2.3+sin(q.x*1.6-uT*.6)*1.4);diffuseColor.rgb*=1.+.09*f;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.93,.95),smoothstep(1.62,1.95,f)*.45);}`)}};re(P.material),re(J.material);let ae={value:1};class Z{constructor(a,l,f,p){this.n=a,this.v=Array.from({length:a},()=>({x:0,y:-99,z:0,s:0,a:0,r:1,g:1,b:1,l:0})),this.nasci=f,this.muovi=p;let y=this.g=new Bt;this.P=new Float32Array(a*3),this.C=new Float32Array(a*4),this.D=new Float32Array(a),y.setAttribute("position",new Jt(this.P,3)),y.setAttribute("col",new Jt(this.C,4)),y.setAttribute("dim",new Jt(this.D,1)),this.o=new la(y,new Pn({uniforms:{uS:ae},transparent:!0,depthWrite:!1,blending:l?ss:Ri,vertexShader:"attribute vec4 col;attribute float dim;varying vec4 v;uniform float uS;void main(){v=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=dim*uS/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*v.a;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,Y.add(this.o)}step(a,l){for(let f=0;f<this.n;f++){let p=this.v[f];p.l-=a,p.l<=0?x()<l?this.nasci(p,f):(p.a=0,p.l=x(.3)):this.muovi(p,a),this.P[f*3]=p.x,this.P[f*3+1]=p.y,this.P[f*3+2]=p.z,this.C.set([p.r,p.g,p.b,p.a],f*4),this.D[f]=p.s}for(let f in this.g.attributes)this.g.attributes[f].needsUpdate=!0}}let Ee=1,ke=[[-36,-14],[-33.5,-13],[-34.6,-16],[-31.6,-14.6],[-37.6,-16.4]],He=new Z(B?130:210,1,n=>{let a=Oe(ke);n.x=a[0]+x(-1.1,1.1),n.z=a[1]+x(-1.1,1.1),n.y=ne(n.x,n.z)+x(0,1.4),n.m=n.l=x(.5,1.1),n.s=x(1,2),n.r=1,n.g=x(.25,.5),n.b=.05,n.a=.8},(n,a)=>{n.y+=a*2.6,n.x+=a*Ee*1.3;let l=n.l/n.m;n.s*=1-a*.9,n.a=.6*l,n.g=.12+.42*l}),Ve=new Z(B?110:170,0,n=>{let a=Oe(ke);n.x=a[0]+x(-1,1),n.z=a[1]+x(-1,1),n.y=ne(n.x,n.z)+2.4,n.m=n.l=x(3,6),n.s=2,n.q=x(.7,1.3);let l=x(.16,.4);n.r=n.g=n.b=l,n.a=0},(n,a)=>{let l=1-n.l/n.m;n.y+=a*2.1*n.q,n.x+=a*Ee*(1.2+l*3.2)*n.q,n.z+=a*x(-.4,.4),n.s=2+l*5,n.a=.42*S(0,.12,l)*(1-l)}),at=new Z(B?380:650,0,n=>{n.x=x(-13,11),n.z=x(-39,-17),n.y=x(11,21),n.l=9,n.s=x(.13,.3),n.r=n.g=n.b=1,n.a=.95,n.f=x(6),n.w=x(1.1,2)},(n,a)=>{n.y-=a*n.w,n.x+=a*i(n.f+=a)*.6,n.y<9&&(n.l=0)}),lt=new Z(150,0,n=>{(rt[5].go>.05&&$e===rt[5]?0:1)?(n.x=26+x(-3,3),n.z=m(-32,-20,rt[4].q)+x(-1.5,1.5),n.y=ne(n.x,n.z)+.5,n.a=rt[4].q>.02&&rt[4].q<.9?.24:0):(n.x=17+x(-6,6),n.z=-6+x(-3,3),n.y=5.6+x(0,.4),n.a=.17),n.a0=n.a,n.m=n.l=x(1,2.2),n.s=x(1,2.4),n.r=.62,n.g=.5,n.b=.38},(n,a)=>{n.y+=a*.7,n.s+=a*1.2,n.a=n.a0*n.l/n.m}),it=new Z(36,0,n=>{n.x=4.15,n.z=41.45,n.y=4.3,n.m=n.l=x(1.5,3),n.s=.5,n.r=n.g=n.b=.75,n.a=.4},(n,a)=>{let l=1-n.l/n.m;n.y+=a*1.1,n.x+=a*.35,n.s=.5+l*1.6,n.a=.4*(1-l)}),vt=B?420:700,St=new ca(new Bt,new xr({color:"#d6e8f7",transparent:!0,opacity:0}));{let n=new Float32Array(vt*6);for(let a=0;a<vt;a++){let l=x(-47,-21),f=x(-2,24),p=x(2,15);n.set([l,p,f,l+.28,p-.95,f],a*6)}St.geometry.setAttribute("position",new Jt(n,3)),St.frustumCulled=!1,Y.add(St)}let ye=(n,a,l,f)=>{let p=new We;return a(p),p.mesh(n,l,f)},kt=(n,a,l)=>{let f=(a-n)%e;return f>h&&(f-=e),f<-h&&(f+=e),n+f*l},je=(n,a=Y)=>{let l={V:{value:0},F:{value:0}},f=Ce(0,-60,0,a);return ye(f,n,pe,l),{g:f,u:l,r:0,v:0}},Ne=(n,a,l,f,p,y)=>{let M=n.g.position,T=a-M.x,A=f-M.z,R=d(T,A),F=p>0&&R>.0015&&R<1.2;M.set(a,l,f),n.v=p>0?m(n.v,F?1:0,c(1,p*9)):0,F?(n.u.F.value+=R*6.2,n.r=kt(n.r,Math.atan2(T,A),c(1,p*9))):y!==void 0&&(n.r=p>0?kt(n.r,y,c(1,p*6)):y),n.u.V.value=n.v,n.g.rotation.y=n.r},Vt=(n,a=.95)=>{let l=0;return{L:n.map((p,y)=>{let M=n[(y+1)%n.length],T={a:p,b:M,t0:l,pa:p[2]||0,tm:u(.01,d(M[0]-p[0],M[1]-p[1])/a)};return l+=T.pa+T.tm,T}),T:l}},Et=(n,a)=>{a%=n.T;for(let l of n.L){let f=a-l.t0;if(f<l.pa)return{x:l.a[0],z:l.a[1],s:l.a};if(f<l.pa+l.tm){let p=(f-l.pa)/l.tm;return{x:m(l.a[0],l.b[0],p),z:m(l.a[1],l.b[1],p)}}}return{x:n.L[0].a[0],z:n.L[0].a[1]}},rn=[],hn=(n,a,l,f,p=0,y,M={})=>{let T=je(A=>X(A,0,0,0,0,Object.assign({k:"cam"},f)));T.G=Vt(l,y),T.off=p,T.y=a,T.luogo=n,T.alt={};for(let A in M){let R=Ce(0,-60,0);ye(R,F=>M[A](F,Object.assign({},f))),T.alt[A]=R}return rn.push(T),T},Mn=(n,a)=>{for(let l of rn){if($e&&$e.id!==l.luogo)continue;let f=Et(l.G,n+l.off),p=typeof l.y=="function"?l.y(f.x,f.z):l.y,y=f.s&&f.s[4];Ne(l,f.x,p,f.z,a,f.s&&f.s[3]),l.g.visible=!y;for(let M in l.alt){let T=l.alt[M];T.visible=y===M,T.visible&&(T.position.set(f.x,p,f.z),T.rotation.y=f.s[3]||0)}}},$t=(n,a)=>{let l=0,f=n.slice(1).map((y,M)=>{let T=d(y[0]-n[M][0],y[1]-n[M][1]);return l+=T,T}),p=g(a)*l;for(let y=0;y<f.length;y++){if(p<=f[y]||y===f.length-1)return[m(n[y][0],n[y+1][0],f[y]?g(p/f[y]):1),m(n[y][1],n[y+1][1],f[y]?g(p/f[y]):1)];p-=f[y]}},Ut=(n,a,l,f,p,y,M=.7,T=1)=>{let A=y*h,R=M*i(A),F=T*M*(1-r(A));n.position.set(a+r(p)*R-i(p)*F,l,f-i(p)*R-r(p)*F),n.rotation.y=p+T*A},Kt=(n,a,l,f,p=.35,y=.26)=>{let M=new Z(B?f*.65|0:f,0,T=>{T.m=T.l=x(.75,1),T.u=x(-1,1),T.w=x(-1,1),T.h=x(-1,1),T.x=n[0],T.y=n[1],T.z=n[2],T.r=.8,T.g=.93,T.b=1,T.s=y,T.a=.85},T=>{let A=1-T.l/T.m;T.x=m(n[0],a[0],A)+T.u*p*A,T.z=m(n[2],a[2],A)+T.w*p*A,T.y=m(n[1],a[1],A)+l*4*A*(1-A)+T.h*p*.6*A,T.s=y*(1+A*2.6),T.a=.85*(1-A*.75)});return M.a=n,M.b=a,M},fn=(n,a="#e3d6b0",l=.05)=>{let f=new dt(new ga(new Li(n.map(p=>new W(...p))),40,l,6),new en({color:a,roughness:.8}));return f.castShadow=!0,Y.add(f),f},Xt=(n,a,l,f)=>{n.a("cyl","#33302c",a,l,f+.12,.035,.42,.035,h/2-.2),n.a("cyl","#d3202a",a,l+.05,f+.34,.045,.08,.045,h/2-.2)},an={},Bs='"Titillium Web",Arial,sans-serif',Sn=(n,a,l,f)=>an[n]||(an[n]=(()=>{let p=document.createElement("canvas"),y=200;p.width=a*y,p.height=l*y;let M=p.getContext("2d");M.scale(y,y),f(M,a,l);let T=new Qi(p);T.colorSpace=un,T.anisotropy=8;let A=new en({map:T,roughness:.45,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2});return A.w=a,A.h=l,A.t=T,A})()),Wn=(n,a,l,f,p,y=0)=>{let M=new dt(new Kn(a.w,a.h),a);return M.position.set(l,f,p),M.rotation.y=y,M.receiveShadow=!0,n.add(M),M},Dn=(n,a,l,f,p,y,M,T="center")=>{n.fillStyle=y,n.textAlign=T,n.textBaseline="middle",n.font=`700 ${p}px ${Bs}`;let A=n.measureText(a).width;M&&A>M&&(n.font=`700 ${p*M/A}px ${Bs}`),n.fillText(a,l,f)},l0=(n,a,l,f,p)=>{n.fillStyle=p;for(let y=0;y<3;y++)n.save(),n.translate(a,l),n.rotate(y*h/3),n.fillRect(-f*.3,-f,f*.6,f*2),n.restore()},Nh=new Wt({color:"#2a6bff",toneMapped:!1}),Cr=(n,a,l,f,p=.2,y=.7)=>{let M=new dt(Q.box,Nh);M.position.set(a,l,f),M.scale.set(p,.13,y),n.add(M)},Uh=n=>Sn("amb"+n,1.6,1.1,(a,l,f)=>{let p=T=>n?l-T:T,y=(T,A,R,F,z)=>{a.fillStyle=T,a.fillRect(c(p(A),p(F)),R,o(F-A),z)},M=(T,A)=>{a.fillStyle=T,a.beginPath(),A.forEach(([R,F],z)=>z?a.lineTo(p(R),F):a.moveTo(p(R),F)),a.fill()};y("#fbfbf6",0,0,l,.55),y("#f5e98e",0,.55,l,.55),y("#1b2733",.42,.2,l,.34),M("#f5e34a",[[.1,.55],[.3,.55],[.52,0],[.32,0]]),M("#35a8dc",[[.02,.55],[.1,.55],[.32,0],[.24,0]]),M("#35a8dc",[[.3,.55],[.38,.55],[.6,0],[.52,0]]),y("#ee5a24",0,.55,l,.13),M("#35a8dc",[[.08,.98],[.15,.98],[.25,.72],[.18,.72]]),M("#35a8dc",[[.24,.98],[.31,.98],[.41,.72],[.34,.72]]),l0(a,p(1.08),.37,.12,"#35a8dc"),Dn(a,"UNITÀ MOBILE DI SOCCORSO",p(1.08),.1,.1,"#1b84bd",.98),Dn(a,"MISERICORDIA",p(.98),.78,.17,"#1179b5",1.06),Dn(a,"ARICCIA",p(.98),.95,.17,"#1179b5",.8),y("#3a3f46",0,1.05,l,.05)}),Fh=n=>(ye(n,a=>{Ln(a,"#f5e98e","#ee5a24"),a.box("#fbfbf6",-.2,.94,0,2.11,.41,1.01),a.box("#fbfbf6",-1.1,1.34,0,.3,.14,.9),a.box("#3a3f46",1.2,.2,0,.2,.2,1.02)}),Wn(n,Uh(0),-.46,.8,.532),Wn(n,Uh(1),-.46,.8,-.532,h),Cr(n,.45,1.42,0,.24,.86),Wn(n,Sn("ambd",.96,1,(a,l)=>{a.fillStyle="#f5e98e",a.fillRect(0,0,l,1),a.fillStyle="#1b2733",a.fillRect(.08,.1,.36,.32),a.fillRect(.52,.1,.36,.32),a.fillStyle="#ee5a24",a.fillRect(0,.5,l,.12),Dn(a,"MISERICORDIA",.48,.75,.14,"#1179b5",.86),Dn(a,"ARICCIA",.48,.9,.12,"#1179b5",.6)}),-1.262,.8,0,-h/2),n),Oh=new Image,zh=[];Oh.onload=()=>zh.forEach(([n,a,l,f,p])=>{a.drawImage(Oh,l-p,f-p,p*2,p*2),n.t.needsUpdate=!0});let Da=(n,a,l,f,p,y,M)=>an[n]||(()=>{let T,A=Sn(n,a,l,(R,F,z)=>{T=R,f(R,F,z)});return zh.push([A,T,p,y,M]),A})(),Bh=(n,a)=>{let l=f=>a?2-f:f;return(n==="pc"?Da:Sn)(n+a,2,1,f=>{let p=(y,M,T,A,R)=>{f.fillStyle=y,f.fillRect(c(l(M),l(A)),T,o(A-M),R)};if(p("#c4242b",0,0,2,1),n==="pc"){p("#c9ced3",1.5,.2,1.92,.62);for(let y=0;y<9;y++)p("#a9b0b7",1.5,.24+y*.066,1.92,.02);p("#a81d24",.06,.3,1.42,.03),p("#a81d24",.06,.5,1.42,.03),Dn(f,"PROTEZIONE CIVILE",l(.98),.12,.17,"#fff",1.84),Dn(f,"CITTÀ DI GENZANO DI ROMA",l(.9),.68,.12,"#fff",1.02),p("#fff",0,.9,2,.05),p("#ffd21f",0,.95,2,.05)}else p("#e8ecf0",0,.36,2,.26),Dn(f,"VIGILI DEL FUOCO",l(1),.5,.23,"#c4242b",1.86),p("#c9ced3",.08,.68,.9,.24),p("#c9ced3",1.05,.68,1.9,.24),p("#ffd21f",0,.95,2,.05)},l(.2),.68,.15)},ls=(n,a)=>{if(ye(n,l=>{Ar(l,"#c4242b"),l.box("#c4242b",-.5,.46,0,2,1,1.04),l.box("#c9ced3",-.5,1.46,.42,2,.08,.06),l.box("#c9ced3",-.5,1.46,-.42,2,.08,.06),l.box("#e8ecf0",1.72,.33,0,.06,.16,1.04),a==="vf"?l.box("#c9ced3",-.4,1.5,0,2.3,.08,.4):l.a("cyl","#222",-1.2,1.55,0,.16,.4,.16,h/2)}),Wn(n,Bh(a,0),-.5,.97,.527),Wn(n,Bh(a,1),-.5,.97,-.527,h),Cr(n,1.2,1.53,0,.2,.8),a==="pc")for(let l of[1,-1])Wn(n,Da("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*l,l>0?0:h);return n},Rr=n=>{ye(n,l=>{let f="#2c4d38";l.box(f,0,.3,0,2.1,.42,.92),l.box(f,-.02,.72,0,1,.36,.88),l.box("#26313e",-.02,.76,0,1.03,.26,.78),l.box("#26313e",-.02,.76,0,.84,.26,.9),l.box("#f0ead8",-.02,1.08,0,1.06,.06,.92),l.box("#1b1c1f",1.07,.26,0,.08,.16,.94),l.box("#5b646b",1.055,.42,0,.03,.24,.5);for(let p of[-1,1])l.box("#fff6cf",1.055,.46,p*.35,.04,.15,.15),l.box("#c22",-1.055,.42,p*.38,.03,.16,.1),l.a("cyl","#22372a",-.55,.95,p*.42,.02,.5,.02),l.a("cyl","#22372a",-1,.95,p*.42,.02,.5,.02),l.box("#22372a",-.78,1.18,p*.42,.5,.04,.04);l.box("#b5222a",-.66,.72,0,.26,.34,.66),l.a("cyl","#1b1c1f",-.92,.9,0,.17,.5,.17,h/2),l.a("cyl","#777",-.92,.9,0,.05,.56,.05,h/2),wt(l,[-.68,.68],.42,.26)});for(let l of[1,-1])Wn(n,Sn("def",1.9,.36,(f,p)=>{Dn(f,"PROTEZIONE CIVILE",p/2,.13,.2,"#fff",1.3),Dn(f,"GENZANO DI ROMA",p/2,.29,.1,"#fff",1)}),0,.55,.466*l,l>0?0:h);return Wn(n,Da("cofano",.46,.46,()=>{},.23,.23,.21),.78,.727,0).rotation.set(-h/2,0,h/2),Cr(n,.3,1.18,.28,.12,.12),Cr(n,.3,1.18,-.28,.12,.12),n},u0=n=>{ye(n,a=>{Ar(a,"#eef1f4"),a.box("#2f9a57",1.22,1.44,0,.86,.07,1.1),a.box("#8b949c",1.72,.32,0,.06,.24,1.04),a.a("cyl","#f4f6f8",-.6,1.05,0,.52,2.2,.52,0,0,h/2);for(let l of[-1.4,.2])a.a("cyl","#2b6fd1",l,1.05,0,.53,.07,.53,0,0,h/2);a.box("#777",-1.75,.5,0,.1,.3,.1)});for(let a of[1,-1])Wn(n,Sn("act",1.5,.4,(l,f)=>{Dn(l,"PROTEZIONE CIVILE",f/2,.13,.19,"#12407f",1.44),Dn(l,"ACQUA POTABILE",f/2,.31,.13,"#1d9ad6",1)}),-.6,1.08,.535*a,a>0?0:h),Wn(n,Da("porta",.4,.4,()=>{},.2,.2,.19),1.02,.68,.548*a,a>0?0:h);return Cr(n,1.2,1.56,0,.2,.8),n},mi=(n,a,l,f,p,y=1)=>{let M=Ce(a,l,f);return M.rotation.y=p,M.scale.setScalar(y),n(M)},kh=["#00b84a","#ffe500","#ff7a00","#f0001c"],Na=1,h0=kh.map((n,a)=>{let l=new dt(new Es(.5,.5,.16,28),new Wt({color:n,toneMapped:!1,fog:!1}));return l.rotation.x=h/2,l.position.set(-13,10.2-a*1.22,15.86),Y.add(l),l}),ks=(n,a,l,f,p,y,M)=>{n.box(y,0,-.12,0,a,.12,l),n.box(p,0,0,-l/2+.06,a,f,.12);for(let T of[-1,1])n.box(p,T*(a/2-.06),0,0,.12,f,l);M(n)};ye(Y,n=>{n.in(3.4,4.6,18.6,.12),n.box("#b9aa92",0,-1,0,5,1,3.6),ks(n,5,3.6,1.7,"#f3e2c0","#b98a5b",a=>{a.box("#fff",-1.8,0,-1.4,1,.75,.6),a.box("#c9ced3",-.9,0,-1.4,.7,1.3,.6),a.box("#8a5a36",.6,.62,-.2,1.3,.08,.8);for(let l of[.05,1.15])for(let f of[-.5,.1])a.box("#8a5a36",l,0,f,.07,.62,.07);X(a,.6,0,-.95,0,{c:"#2e86ab",k:"av"}),X(a,1.6,0,.1,-1.3,{c:"#6a4c93",lu:1,k:"av"}),X(a,-.3,0,.3,.9,{c:"#f2b134",s:.7}),a.box("#fff",.5,.7,-.15,.5,.02,.35),a.box("#5a3825",2.38,0,.9,.1,1.3,.7),a.box("#33506b",-1.4,.8,-1.7,.7,.6,.05)}),n.in(0,1.82,0),ks(n,5,3.6,1.6,"#e7c9b0","#a87848",a=>{a.box("#eae6dc",-1.5,0,-.8,1.2,.4,1.9),a.box("#3b6ea5",-1.5,.4,-.5,1.24,.08,1.3),a.box("#fff",-1.5,.4,-1.45,.8,.14,.35),a.box("#8a5a36",1.6,0,-1.45,1,1.35,.5),a.box("#33506b",.3,.6,-1.7,.8,.7,.05),a.box("#c0392b",.7,.01,.3,1.4,.02,1)}),n.in(0,1.6,-.4),Ae(n,5,3.6,0,"#b2543a"),n.out(),n.out(),n.out()});let Al=Ce(9.9,4.45,22.6);Al.scale.setScalar(1.5),ye(Al,n=>{n.a("cap","#e8590c",0,.55,0,.42,.24,.3),n.box("#e8590c",0,.02,0,.8,.62,.52),n.box("#c44a00",0,.1,.27,.6,.42,.14),n.box("#ffe08a",0,.36,.35,.5,.05,.02);for(let a of[-1,1])n.box("#5b2a0c",a*.22,.1,-.29,.1,.8,.06);n.cyl("#d8d2c0",0,-.06,0,1,.06)});let wl=[["Acqua",n=>{n.cyl("#6fc3ee",0,0,0,.12,.5),n.cyl("#1f6fb2",0,.5,0,.06,.1)}],["Torcia",n=>{n.cyl("#333",0,0,0,.08,.4),n.cyl("#f2b134",0,.4,0,.13,.14)}],["Radio a pile",n=>{n.box("#b5322a",0,0,0,.5,.32,.16),n.a("cyl","#222",-.12,.16,.09,.1,.03,.1,h/2),n.cyl("#ddd",.2,.3,0,.012,.4)}],["Pronto soccorso",n=>{n.box("#fff",0,0,0,.5,.36,.2),n.box("#0a8a43",0,.15,.11,.24,.07,.02),n.box("#0a8a43",0,.065,.11,.07,.24,.02)}],["Medicine",n=>{n.cyl("#f08a24",0,0,0,.12,.3),n.cyl("#fff",0,.3,0,.13,.09)}],["Documenti",n=>{n.box("#1d4f91",0,0,0,.38,.5,.05),n.box("#e9d9a0",0,.18,.03,.2,.14,.01)}],["Cibo",n=>{n.cyl("#c9ced3",0,0,0,.16,.3),n.cyl("#3b8f5a",0,.05,0,.163,.2)}]].map(([n,a],l)=>{let f=Ce(0,.5,0,Al);ye(f,a);let p=document.createElement("b");return p.textContent=n,p.hidden=!0,s("targhe").append(p),{g:f,e:p,i:l}});{let n={c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"},a=(l,f)=>u(ne(l,f),0);hn("casa",a,[[6.6,20.2,2,-2.6],[8.3,23.3,3,h/2-.2,"gin"],[7.2,22.4]],{...n,k:"por",cas:"#6fc3ee"},0,1,{gin:l=>X(l,0,0,0,0,{...n,k:"gin"})}),hn("casa",a,[[6.9,20.9,1.5,-2.6],[11.6,24.2,3.5,-2.4,"gin"],[9.6,24.6],[7.4,22.8]],{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"por",cas:"#c9ced3"},3,1,{gin:l=>X(l,0,0,0,0,{c:"#f2b134",g:"#33698f",pe:"#d9a07a",h:"#3a2a20",s:.72,k:"gin"})})}let El=Ce(-34,14.5,10),Vh=new en({color:"#5f6b7a",roughness:1,transparent:!0,opacity:0});for(let n=0;n<26;n++){let a=new dt(Q.sph,Vh);a.position.set(x(-9,9),x(-.8,1.6),x(-7,7)),a.scale.set(x(2,4),x(1.2,2.1),x(2,3.4)),El.add(a)}let Cl=new dt((()=>{let n=new We,a=0,l=0;for(let f=0;f<7;f++){let p=a+x(-1.1,1.1),y=l-1.65,M=d(p-a,y-l);n.a("box","#fff",(a+p)/2,(l+y)/2,0,.16,M+.1,.16,0,0,-Math.atan2(p-a,l-y)*-1),a=p,l=y}return n.geo()})(),new Wt({color:"#fdfbe6"}));Cl.position.set(-38,14,8),Y.add(Cl);let xi=Ce(-37,2.35,12.5);ye(xi,n=>{n.a("sph","#f4f1ea",0,.12,0,1.1,.36,.4),n.box("#a4703f",0,.36,0,1.5,.05,.5),n.cyl("#c9ab7b",0,.3,0,.04,2.4),n.a("tet","#fff",.42,.65,0,.8,1.8,.03)});let f0=[[-28.6,17,-25.7,14.6,0,{c:"#f2b134",lu:1}],[-29.4,17.6,-26.2,15.1,.05,{c:"#c0392b",s:.75}],[-30.6,18.4,-26.5,14.3,.02,{c:"#2e86ab"}],[-31.8,18.8,-26.9,15.6,.1,{c:"#3b8f5a",lu:1}]].map(([n,a,l,f,p,y])=>({...je(M=>X(M,0,0,0,0,{k:"cam",...y})),a:n,b:a,c:l,d:f,k:p})),Ua=Ce(29,1.62,9.6);ye(Ua,n=>sn(n,0,0,0,h/2-.1,"#2f7ac0"));let Fa=Ce(0,-60,0);ye(Fa,n=>{for(let a of[-1,1])n.a("cap","#e8590c",0,.16,a*.42,.16,.52,.16,0,0,h/2);n.a("cap","#e8590c",.85,.2,0,.16,.18,.16,h/2),n.box("#33302c",-.05,.06,0,1.7,.08,.7),n.box("#22272d",-1.05,.1,0,.2,.5,.26),X(n,.45,.14,0,h/2,{...Je,k:"sal",v:"#ff7a1a"}),X(n,-.6,.14,.05,h/2,{...Je,k:"man",v:"#ff7a1a"})});let Gh=new Li([[45.5,24],[41,18.5],[36.6,15],[31.5,14.9],[28.4,15.4],[27.6,12.6],[29.8,11.6],[34,12.6],[38.2,15.6],[42.5,20.5]].map(([n,a])=>new W(n,0,a)),!0),Hh=[],Rl=Ce(44,5.05,9);ye(Rl,n=>{for(let a=0;a<3;a++){n.in(a*3.1,0,0),n.box("#2b2f36",0,.08,0,2.7,.12,.8),n.box("#8b949c",0,.18,0,2.95,.04,1.02);for(let l of[-1,1]){n.box("#e8ecf0",0,.2,l*.5,2.95,.48,.05),n.box("#1c4f9c",0,.3,l*.515,2.97,.22,.05),n.box("#e8ecf0",0,1.12,l*.5,2.95,.18,.05);for(let f=0;f<=4;f++)n.box("#e8ecf0",-1.45+f*.725,.6,l*.5,.07,.6,.05)}for(let l of[-1,1])n.box("#e8ecf0",l*1.46,.2,0,.05,1.05,1);n.box("#c9ced3",0,1.26,0,2.95,.1,1.05);for(let l of[-.95,0,.95])for(let f of[-1,1])n.a("cyl","#1b1c1f",l,.06,f*.36,.13,.06,.13,h/2);for(let l=0;l<4;l++)(a*4+l)%5!==4&&X(n,-1.08+l*.725,.2,.12-l%2*.3,l%2?.4:-.5,{s:.7,k:(a+l)%4===1?"tel":"",lu:l%2,c:Ye[(a*3+l)%Ye.length],pe:Ge[(a+l)%4],h:Ie[(a*2+l)%5]});n.out()}for(let a of[-1.5,7.7])for(let l of[-.3,.3])n.box("#fff6cf",a,.4,l,.04,.12,.18);n.box("#26313e",-1.495,.72,0,.03,.4,.8),n.box("#26313e",7.695,.72,0,.03,.4,.8)});let gi=52.4,Fi=n=>n<4.6||n>13.4?3.76:n<7.9?m(3.76,5.18,(n-4.6)/3.3):n>10.1?m(5.18,3.76,(n-10.1)/3.3):5.18;ye(Y,n=>{n.in(gi,0,0),n.box("#5a5f68",0,5.08,9,2.3,.1,2.24);for(let a of[-.4,.4])n.box("#9aa3ab",0,5.17,9+a,2.3,.03,.09);for(let a of[-1,1]){n.a("box","#5a5f68",0,4.42,9+a*2.75,2.3,.1,3.62,a*.404);for(let l=0;l<7;l++){let f=1.3+l*.47;n.box("#b99a70",0,3,9+a*f,2.2,u(.1,Fi(9+a*(f+.24))-3.1),.48)}for(let l of[-1,1])n.a("box","#e8ecf0",l*1.05,4.49,9+a*2.75,.07,.02,3.6,a*.404);n.box("#5a5f68",0,3.68,9+a*5.1,2.3,.07,1.5),n.box("#fff",0,Fi(9+a*1.75)+.05,9+a*1.75,2.1,.02,.12)}for(let a of[-1,1]){let l=9+a*1.62;n.cyl("#e8ecf0",a*1.35,4.3,l,.05,2.5);for(let f of[.6,-.6])n.a("box","#fff",a*1.35,6.75,l+a*.06,.1,.62,.03,0,0,f);for(let f of[.6,-.6])n.a("box","#d3202a",a*1.35,6.75,l+a*.075,.1,.2,.02,0,0,f);n.box("#1b1c1f",a*1.35,6.05,l+a*.03,.36,.42,.08),n.box("#f2d21f",a*1.35-0,5.45,l+a*.05,.42,.34,.03),n.box("#1b1c1f",a*1.35,5.53,l+a*.07,.3,.05,.01),n.box("#1b1c1f",a*1.35,5.64,l+a*.07,.3,.05,.01),n.box("#8b949c",a*1.2,4.7,l,.24,.75,.24)}n.out(),n.box("#cfc4b0",25.2,4.35,10.95,5.4,.66,1.75),n.box("#f2d21f",25.2,5.01,10.3,5.4,.02,.12);for(let a of[23,27.4])n.box("#b99a70",a,1.5,11,.6,2.9,1.2);for(let a of[23.4,26.9])n.cyl("#2d3b45",a,5,11.6,.05,1.7);n.box("#1746a2",25.15,6.45,11.6,3.7,.42,.06),n.box("#8a5a36",27.2,5.25,11.35,.9,.06,.35);for(let a of[-.35,.35])n.box("#333",27.2+a,5,11.35,.05,.25,.3);for(let a=0;a<7;a++)n.box("#8b949c",46.7,3.75+a*.18,12.4-a*.3,.9,.05,.28);n.a("cyl","#c9ced3",47.12,4.9,11.5,.025,2.3,.025,-.98)}),Hh.push(()=>En("STAZIONE",3.5,.36,25.15,6.67,11.64,0,"#1746a2"));let Wh=new Wt({color:"#5a0008",toneMapped:!1});for(let n of[-1,1]){let a=new dt(Q.sph,Wh);a.position.set(gi+n*1.35,6.27,9+n*1.7),a.scale.setScalar(.12),Y.add(a)}let qh=n=>{let a=Ce(gi+n*1.2,5.35,9+n*1.62);return ye(a,l=>{for(let f=0;f<7;f++)l.box(f%2?"#fff":"#d3202a",-n*(.2+f*.34),-.04,0,.34,.08,.06)}),a},Oi=[qh(-1),qh(1)],us=Ce(0,-60,0),Vs=Ce(0,-60,0);ye(us,n=>{sn(n,0,0,0,0,"#2f9e57"),X(n,.05,.2,-.18,h/2,{s:.62,k:"sed",c:"#f2b134",pe:Ge[0],h:Ie[0]})}),ye(Vs,n=>sn(n,0,0,0,0,"#e8e6df"));for(let n of[us,Vs])n.rotation.order="YXZ";let Xh=je(n=>X(n,0,0,0,0,{k:"cam",c:"#f2b134",pe:Ge[0],h:Ie[0]})),Oa=Ce(0,-60,0);ye(Oa,n=>X(n,0,0,0,0,{k:"tel",c:"#f2b134",pe:Ge[0],h:Ie[0]}));let za={c:"#ff7a1a",g:"#ff7a1a",st:"#f4f6f8",e:"#ffffff",pe:"#e0b48c",h:"#222"},Ir=Ce(0,-60,0);ye(Ir,n=>{n.box("#2b2f36",0,.08,0,2.5,.16,.8),n.box("#e8a317",0,.24,0,2.6,.62,.98),n.box("#b5222a",0,.34,0,2.62,.14,1),n.box("#e8a317",-.4,.86,0,1.1,.5,.96),n.box("#26313e",-.4,.92,0,1.13,.3,.8),n.box("#26313e",-.4,.92,0,.85,.3,.99),n.box("#c9ced3",-.4,1.36,0,1.2,.06,1);for(let a of[-.8,0,.8])for(let l of[-1,1])n.a("cyl","#1b1c1f",a,.1,l*.38,.17,.06,.17,h/2);n.box("#444",1.4,.24,0,.3,.1,.14),X(n,-.4,.35,0,h/2,{...za,s:.72,k:"man"})});let Y3=[Ir],d0=[[24.1,23.4],[24.4,24.2],[25,25.7],[25.6,26.4],[26.9,25],[27.1,27]].map(([n,a],l)=>({...je(f=>X(f,0,0,0,0,{k:"cam",lu:l%2,s:l===3?.72:1,c:Ye[l%Ye.length],pe:Ge[l%4],h:Ie[(l+1)%5]})),a:n,c:a,z:10.75+l%2*.5,i:l})),Yh=Ce(0,0,0);ye(Yh,n=>{X(n,22.9,5.02,11.3,1.3,{...de,k:"man",ma:(a,l,f,p)=>a.cyl("#6fc3ee",l,f-.03,p+.05,.04,.18)}),X(n,26.9,5.02,11.55,-2.2,{...de,k:"av",lu:1}),n.box("#c0563b",26.75,5.62,11.25,.4,.08,.3),n.box("#2f7ac0",22.7,5.02,11.65,.5,.35,.3)});let Ba=Ce(44.6,3.7,11.9),ka=Ce(0,2.35,0,Ba);ye(Ba,n=>{n.cyl("#6b4a30",0,0,0,.17,2.4)}),ye(ka,n=>{n.cyl("#6b4a30",0,0,0,.14,1.5),[[0,1.7,0,.95,"#4c7631"],[.55,1.35,.1,.65,"#5c8a3a"],[-.5,1.4,-.1,.65,"#547f35"],[0,2.3,0,.65,"#6b9a43"]].forEach(([a,l,f,p,y])=>n.a("ico",y,a,l,f,p,p*.85,p,0,a*7,0,.3))});let p0=(n,a,l,f)=>{n.box("#e8590c",a-.1,l-.06,f+.08,.16,.18,.26),n.box("#c9ced3",a-.1,l,f+.42,.03,.09,.5)},Zh=[[[47.4,14],[46.7,12.6],[46.7,10.6],[45.5,9.5]],[[48,14.4],[46.7,12.6],[46.7,10.6],[43.6,9.45]],[[48.6,14.2],[46.7,12.6],[46.7,10.5],[46.5,9.3]]].map((n,a)=>{let l=a===2?za:Je,f=je(y=>X(y,0,0,0,0,{...l,k:"cam"})),p=Ce(0,-60,0);return ye(p,y=>X(y,0,0,0,0,{...l,k:a===2?"sal":"spa",ma:a<2?p0:0})),{w:f,l:p,P:n,i:a}}),Jh=new Z(40,0,n=>{let a=Zh[x()<.5?0:1].l.position;n.x=a.x+(44.6-a.x)*.5,n.y=a.y+.5,n.z=a.z,n.vx=x(-1,1),n.vz=x(-1,1),n.vy=x(.5,1.6),n.m=n.l=x(.4,.8),n.s=.13,n.r=.93,n.g=.8,n.b=.55,n.a=.95},(n,a)=>{n.vy-=a*6,n.x+=n.vx*a,n.y+=n.vy*a,n.z+=n.vz*a}),vi={n:0,q:0},m0=[["Il treno si ferma per un guasto.","I passeggeri restano a bordo. Il personale spiega che cosa succede: nessuno scende sui binari.","Arriva un locomotore di soccorso e aggancia il treno.","Il treno viene portato in stazione, piano piano.","In stazione i volontari danno acqua e coperte a chi ha aspettato."],["Un’auto entra sui binari, ma davanti c’è la fila e non riesce a uscire.","Suona la campanella, luce rossa: le sbarre si chiudono davanti e dietro.","Che cosa fare? Avanti, abbattendo la sbarra! Così l’auto esce dai binari.","La sbarra abbattuta attiva i segnali: il treno si ferma prima.","Ora il conducente è al sicuro e avvisa. I tecnici riparano la sbarra. Poi il treno riparte."],["Il temporale fa cadere un albero sui binari.","Il treno viene avvisato e si ferma prima dell’ostacolo.","Arrivano i vigili del fuoco e i tecnici della ferrovia. La linea è ferma, quindi possono lavorare.","Tagliano l’albero con le motoseghe e liberano i binari.","Linea libera: il treno riparte piano."]],x0=[24,26,24],g0=[[.14,.32,.5,.74],[.2,.36,.52,.74],[.14,.32,.48,.76]],v0=[[{x:33,y:5.4,z:10,r:21,t:.05,p:1.03}],[{x:49.6,y:5.1,z:10,r:14.5,t:.42,p:.98}],[{x:42.8,y:5.2,z:9.8,r:13.5,t:.72,p:.9}]],Va=-1,$h=(n,a,l)=>{let f=Fi(a);n.position.set(gi,f+.02,a),n.rotation.set(0,-h/2,Math.atan2(Fi(a+.4)-Fi(a-.4),.8))},y0=[[[56.4,12.9],[53.6,12.6],[53.5,11.4]],[[57,13.2],[54.2,13],[54.1,11.5]]].map((n,a)=>{let l=je(p=>X(p,0,0,0,0,{...za,k:"por",cas:a?0:"#d3202a"})),f=Ce(0,-60,0);return ye(f,p=>X(p,0,0,0,0,{...za,k:"gin",lu:a})),{w:l,l:f,P:n,r:h+.3}}),Kh=[];for(let n=0;n<46;n++){let a=new We,l=x(.35,1.05);a.a("ico",Oe(["#7b5637","#8f6a45","#6b4a2f","#94836d"]),0,0,0,l,l*.75,l,x(3),x(3),0,.5);let f=a.mesh();Kh.push({m:f,x:26+x(-3,3),z0:x(-34,-28.5),z1:x(-23,-17.6),k:x(0,.35),r:x(3,9)})}let Il=Ce(29.8,ne(29.8,-22.5),-22.5);ye(Il,n=>{n.cyl("#7a5a3c",0,-.3,0,.09,3.4),n.box("#7a5a3c",0,2.7,0,1.3,.1,.1)}),ye(Y,n=>{sn(n,17.6,ne(17.6,-18.6)+.05,-18.6,0,"#e8e6df")});let b0=[[30.4,-18.6,34.9,-18.6,0,{c:"#c0392b"}],[31,-19.3,35.8,-19.4,.05,{c:"#f2b134",s:.75}],[28.6,-16.6,34.2,-17.4,.02,{c:"#33698f",lu:1}],[22.4,-17,16.6,-16.9,0,{c:"#2e86ab"}],[21.6,-16.2,15.6,-16,.06,{c:"#6a4c93",lu:1}]].map(([n,a,l,f,p,y])=>({...je(M=>X(M,0,0,0,0,{k:"cam",...y})),a:n,b:a,c:l,d:f,k:p})),Pl=[];[[11.6,-11,.25,3,3,3,{m:"#e2a878"}],[22.4,-10.6,-.25,3,3,3,{m:"#e9c98f"}],[23.4,-5.8,-.5,2.6,2.6,2,{m:"#f0dcb4"}]].forEach(([n,a,l,f,p,y,M])=>{let T=Ce(n,5.6,a);ye(T,A=>Xe(A,0,0,0,l,f,p,y,M)),Pl.push(T)});{let n=Ce(17,5.6,-11);Pl.push(n),ye(n,a=>{a.box("#b9aa92",0,-1,0,5.2,1,3.6);for(let l=0;l<3;l++)a.in(0,l*1.75,0),ks(a,5.2,3.6,1.63,["#f3e2c0","#dcd3e6","#d6e3d2"][l],"#b98a5b",f=>{if(l)if(l==1){f.box("#eae6dc",-1.4,0,-.7,1.4,.4,2),f.box("#c0563b",-1.4,.4,-.4,1.44,.08,1.4),f.box("#7d5433",1.5,0,-1.4,1.3,1.35,.4);for(let p=0;p<5;p++)f.box(Ye[p],1.05+p*.22,.75,-1.2,.14,.4,.16)}else f.box("#3b6ea5",0,0,-1.1,2,.45,.8),f.box("#3b6ea5",0,.45,-1.42,2,.45,.2),f.box("#222",1.9,.6,-1.68,1,.6,.06);else{f.box("#8a5a36",0,.78,.4,1.9,.12,1.2);for(let p of[-.85,.85])for(let y of[-.08,.88])f.box("#6d4526",p,0,y,.13,.78,.13);X(f,-.38,0,.5,.2,{k:"giu",c:"#c0392b",s:.86}),X(f,.4,0,.45,-.2,{k:"giu",c:"#2e86ab",s:.72}),f.box("#7d5433",2.1,0,-1.3,.7,1.4,.5),f.box("#fff",-2,0,-1.35,.8,.8,.5)}}),a.out();a.in(0,5.25,-.2),Ae(a,5.2,3.6,0,"#a3492f"),a.out()})}let M0=ye(Y,n=>{for(let a=0;a<4;a++){let l=13+a*2.4,f=-6.4+x(2);for(let p=0;p<6;p++){let y=x(-.7,.7)+a,M=x(.5,.9);n.box("#2b2624",l+r(y)*M/2,5.6,f+i(y)*M/2,M,.035,.09,-y),l+=r(y)*M,f+=i(y)*M}}}),S0=[[17.4,-3.4,{c:"#2e86ab"}],[18.3,-3,{c:"#f2b134",s:.72}],[15.6,-2.6,{c:"#6a4c93",lu:1}],[19.8,-2.2,{c:"#3b8f5a"}]].map(([n,a,l],f)=>{let p={pe:Ge[f%4],h:Ie[f],g:"#34435e",...l},y=Ce(n,5.62,a);return ye(y,M=>X(M,0,0,0,f*1.4,{...p,k:"giu"})),{g:y,w:je(M=>X(M,0,0,0,0,{...p,k:"cam"})),x:n,z:a,i:f}}),Qh=[];for(let n=0;n<14;n++){let a=new We;a.box("#b2543a",0,0,0,.34,.09,.24);let l=a.mesh();Qh.push({m:l,x:x(12.5,21.5),z:x(-8.8,-7.6),y:x(9,11),d:x(1.5),k:0})}let _i=Ce(0,0,0);ye(_i,n=>{n.a("sph","#f2c230",0,0,0,1,.62,.6),n.a("sph","#26313e",.5,.08,0,.6,.45,.5),n.a("cyl","#d3202a",-1.5,.12,0,.12,2,.12,0,0,h/2),n.box("#d3202a",-2.4,.1,0,.4,.7,.07);for(let a of[-.4,.4])n.box("#444",0,-.85,a,1.6,.05,.05),n.cyl("#444",.3,-.85,a,.03,.5),n.cyl("#444",-.3,-.85,a,.03,.5);n.cyl("#444",0,.55,0,.06,.3)});let jh=Ce(0,.88,0,_i);ye(jh,n=>{n.box("#333",0,0,0,4.8,.03,.16),n.box("#333",0,0,0,.16,.03,4.8)});let ef=Ce(0,-3,0,_i);ye(ef,n=>{n.cyl("#ff7a1a",0,0,0,.4,.6),n.cyl("#333",0,.6,0,.015,2)});let T0=new Z(70,0,n=>{n.x=_i.position.x+x(-.3,.3),n.y=_i.position.y-3.1,n.z=_i.position.z+x(-.3,.3),n.l=1.1,n.s=x(.4,.9),n.r=.75,n.g=.9,n.b=1,n.a=.6},(n,a)=>{n.y-=a*7,n.s+=a,n.a-=a*.4});mi(n=>ls(n,"pc"),-22.4,ne(-22.8,-9),-9.6,1.2),mi(Rr,-20.6,ne(-20.6,-5.4)+.05,-5.4,2.2),ye(Y,n=>{let a=(l,f,p,y,M)=>De(n,l,ne(l,f),f,p,y,Object.assign({e:"#1b1c1f"},M));a(-25.3,-10.6,-2,"naso",{ma:Xt}),a(-24.6,-10,-2,"naso"),a(-23.6,-8,2.2,"av"),a(-25.4,-12.8,-1.9,"spa",{ma:(l,f,p,y)=>{l.a("cyl","#8a5a36",f-.1,p-.12,y+.1,.02,.9,.02,.8),l.box("#33302c",f-.1,p-.5,y+.38,.26,.02,.3)}})});let Ll=Kt([-25.75,ne(-25.3,-10.6)+.95,-10.85],[-32.4,ne(-32.4,-13.8)+1.1,-13.8],1.5,110,.7);fn([[-23.2,ne(-23,-9)+.5,-9],[-23.8,ne(-23.8,-9.6)+.08,-9.4],[-24.5,ne(-24.5,-9.6)+.5,-9.9],[-25.6,ne(-25.3,-10.6)+.88,-10.8]]);let zi=Ce(-8.5,9.05,-25.4);ls(zi,"pc"),ye(zi,n=>{n.a("tet","#ff7a1a",-.75,2.05,0,1.7,-.55,1.1),n.box("#eef4fb",-.75,2,0,1.5,.1,.86),n.box("#ff7a1a",-1.68,.5,0,.24,.9,.4),n.a("box","#ff7a1a",2.15,.42,0,.12,.72,2.1,0,.32,-.15),n.box("#444",1.9,.3,0,.4,.12,.4)});let tf=Ce(-1.86,.42,0,zi);ye(tf,n=>{n.cyl("#c9ced3",0,0,0,.3,.05);for(let a=0;a<4;a++)n.box("#8b949c",r(a*h/2)*.15,.05,i(a*h/2)*.15,.26,.06,.03,-a*h/2)});let nf=new Z(B?260:420,0,n=>{K.set(-1.9,.5,0).applyMatrix4(zi.matrixWorld),n.x=K.x,n.y=K.y,n.z=K.z;let a=zi.rotation.y+h+x(-1.15,1.15),l=x(1.6,4.4);n.vx=r(a)*l,n.vz=-i(a)*l,n.vy=x(.6,1.9),n.m=n.l=x(3,5),n.s=x(.13,.22);let f=x(.86,1);n.r=f,n.g=f*.97,n.b=f*.9,n.a=1},(n,a)=>{n.y>9.1&&(n.vy-=a*7,n.x+=n.vx*a,n.z+=n.vz*a,n.y=u(9.1,n.y+n.vy*a)),n.a=c(1,n.l*1.2)*(n.x>-9.6&&n.x<10?1:0)}),hs=new dt(new Kn(18,2.6),new en({color:"#f6f9ff",roughness:1}));hs.rotation.x=-h/2,hs.position.set(0,9.07,-25.4),hs.receiveShadow=!0,Y.add(hs);let Dl=n=>{let a=n<.45?n/.45:1,l=n<.45?0:(n-.45)/.55;return l?[m(Hn[1][0],Hn[2][0],l),m(Hn[1][1],Hn[2][1],l)]:[m(Hn[0][0],Hn[1][0],a),m(Hn[0][1],Hn[1][1],a)]},sf=(n,a,l,f,p)=>{let y=[],M=[];for(let z=0;z<=30;z++){let se=m(n,a,z/30),[ee,$]=Dl(se),xe=l*(.55+.45*se)*(1+.12*L(z*.7,3));for(let oe=0;oe<=6;oe++){let be=ee+(oe/6-.5)*2*xe;if(y.push(be,ne(be,$)+.07,$),z<30&&oe<6){let et=z*7+oe,Dt=et+6+1;M.push(et,Dt,et+1,Dt,Dt+1,et+1)}}}let R=new Bt;R.setAttribute("position",new ft(y,3)),R.setIndex(M),R.computeVertexNormals();let F=new dt(R,new en({color:f,roughness:1,transparent:!0,opacity:p,side:xn,polygonOffset:!0,polygonOffsetFactor:-3}));return F.receiveShadow=!0,Y.add(F),F},A0=sf(0,.93,2.7,"#fbfdff",1),rf=sf(0,.95,2.5,"#c9d8ea",1);rf.visible=!1;let af=B?70:110,fs=new pr(Q.ico,new en({color:"#f4f8fd",roughness:.95}),af);fs.castShadow=fs.receiveShadow=!0,fs.frustumCulled=!1,Y.add(fs);let w0=Array.from({length:af},(n,a)=>({d:x(.34),o:x(-1,1),s:x(.14,.42),f:[-10.4+x(-3,3),-31.8+x(-2.4,1.9)],r:x(6)})),Ga=(()=>{let n=[],a=[];for(let M=0;M<=9;M++)for(let T=0;T<=22;T++){let A=T/22*e,R=(3.7+L(r(A)*3,i(A)*3+7)*.6)*M/9,F=-10.5+r(A)*R,z=-31.9+i(A)*R*.85;if(n.push(F,ne(F,z)+.1+.35*(1-(M/9)**2)*(.7+.3*L(F*1.3,z*1.3)),z),M<9&&T<22){let se=M*23+T,ee=se+22+1;a.push(se,se+1,ee,ee,se+1,ee+1)}}let p=new Bt;p.setAttribute("position",new ft(n,3)),p.setIndex(a),p.computeVertexNormals();let y=new dt(p,new en({color:"#eef4fb",roughness:1,side:xn}));return y.receiveShadow=!0,y.visible=!1,Y.add(y),y})(),E0=(n,a)=>{let l=d(n+10.5,(a+31.9)/.85)/3.7;return ne(n,a)+.08+(l<1?.3*(1-l*l)*Ga.scale.y:0)},Nl=new Z(B?90:150,0,n=>{let a=g(wn.q/.2),[l,f]=Dl(g(a-x(.22)));n.x=l+x(-2.3,2.3),n.z=f+x(-.8,.8),n.y=ne(n.x,n.z)+x(.2,1),n.m=n.l=x(1.2,2.8),n.s=x(1,2),n.r=n.g=n.b=1,n.a0=x(.35,.7),n.a=0,n.on=1},(n,a)=>{if(!n.on)return n.a=0;n.l<=a&&(n.on=0);let l=1-n.l/n.m;n.y+=a*.7*(1-l),n.z+=a*1.4*(1-l),n.s+=a*1.5,n.a=n.a0*S(0,.12,l)*(1-l)}),Ha={c:"#d3202a",sp:"#1b1c1f",g:"#1b1c1f",e:"#ffffff",st:"#ffd21f",pe:"#e0b48c",h:"#222"},C0=(n,a,l,f)=>{n.a("cyl","#f2b134",a-.12,l+.1,f,.016,1.7,.016),n.a("cyl","#c9ced3",a-.12,l+.95,f,.018,.1,.018)},R0=(n,a,l,f)=>{n.a("cyl","#e8590c",a-.1,l-.1,f+.1,.02,.85,.02,.8),n.a("box","#c9ced3",a-.1,l-.42,f+.42,.26,.03,.26,.4)},I0=(n,a,l,f)=>{n.box("#f2d21f",a-.1,l-.03,f+.03,.15,.06,.2),n.box("#0b6b34",a-.1,l+.03,f+.03,.1,.01,.12)},wn={q:0,go:0},Wa=[-10.9,-31.3],P0=[[[-9.2,-25.2],[-12.6,-30.2],[-11.6,-31],[-11.75,-31.1],1.45,"sond"],[[-8.9,-24.6],[-11.4,-30],[-10.8,-30.6],[-10.9,-30.3],h,"scav"],[[-9.6,-24.4],[-10.2,-29.9],[-9.9,-30.6],[-9.95,-31.1],-1.4,"scav"],[[-10,-25],[-8.9,-32.2],[-9.6,-32],[-10.3,-32.25],-.6,"artv"],[[-8.4,-25],[-11.9,-32.2],[-11.4,-32.3],[-11.6,-32.2],.7,"cond"]].map(([n,a,l,f,p,y])=>{let M=je(R=>X(R,0,0,0,0,{...Ha,k:"cam",z:"#e8590c",ma:y==="sond"||y==="scav"?(F,z,se,ee)=>F.a("cyl","#f2b134",z,se,ee,.02,.8,.02,1.2):0})),T={},A=(R,F)=>{let z=Ce(0,-60,0);ye(z,F),T[R]=z};return A("cerca",R=>X(R,0,0,0,0,{...Ha,...y==="artv"?{k:"man",ma:I0}:y==="cond"?{k:"ind"}:{k:"spa",ma:C0}})),A("scava",R=>X(R,0,0,0,0,{...Ha,...y==="scav"||y==="sond"?{k:"spa",ma:R0}:{k:"gin"}})),A("fine",R=>X(R,0,0,0,0,{...Ha,k:y==="artv"?"tel":"gin"})),{w:M,P:T,a:n,b:a,c:l,d:f,ry:p,k:y}}),of=je(n=>{Me(n,0,0,0,0,1.15,"#6b4426"),n.box("#d3202a",0,.42,-.02,.4,.16,.42)}),qa=Ce(0,-60,0);ye(qa,n=>{n.box("#e8590c",0,.06,0,.62,.08,1.6);for(let a of[-1,1])n.box("#e8590c",a*.31,.1,0,.05,.16,1.6);n.box("#e8590c",0,.1,.8,.62,.24,.06)});let Xa=Ce(0,-60,0);ye(Xa,n=>{n.in(0,.2,-.5,0,1,-.75),X(n,0,0,0,0,{k:"sal",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426"}),n.out(),n.a("box","#f2c94c",0,.36,.05,.56,.2,.95,-.05),n.a("box","#fff3b8",0,.47,-.02,.5,.02,.8,-.05)});let Ya=[je(n=>X(n,0,0,0,0,{k:"cam",c:"#2e86ab",pe:"#f0c9a4",h:"#6b4426",z:"#3b8f5a"})),je(n=>X(n,0,0,0,0,{k:"cam",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}))],Za=Ce(0,-60,0);ye(Za,n=>X(n,0,0,0,0,{k:"tel",c:"#6a4c93",pe:"#d9a07a",h:"#1f1a18",lu:1,z:"#e8590c"}));let L0=["Due escursionisti attraversano un pendio ripido.","La valanga scende di colpo. Chi può, scappa di lato.","L’amica chiama il 112. Arriva il soccorso alpino con il cane.","Il cane fiuta la neve. I soccorritori cercano con l’ARTVA, un apparecchio radio, e con le sonde.","Il cane ha trovato il punto: si scava con le pale.","Salvo! Una coperta termica per scaldarlo e il toboga per portarlo a valle."],Pr=-1,cf=Fh(Ce(-24,3.75,42.2)),lf=ls(Ce(-24,3.75,42.8),"vf"),N0=(n,a,l,f)=>Xt(n,a,l,f),U0=(n,a,l,f)=>{n.box("#d3202a",a,l-.3,f,.16,.24,.34),n.box("#fff",a+.085,l-.2,f,.01,.05,.14)},F0=[[[1.2,41.3],[3.75,40.55],n=>X(n,0,0,0,0,{...At,k:"cam",ma:U0}),n=>{X(n,0,0,0,0,{...At,k:"gin"}),n.box("#d3202a",.4,0,.1,.3,.22,.2)},2.2],[[.9,41],[3.6,39.6],n=>X(n,0,0,0,0,{...At,k:"cam",lu:1}),n=>X(n,0,0,0,0,{...At,k:"gin",lu:1}),1.3],[[-2.9,44],[2.5,43.6],n=>X(n,0,0,0,0,{...Je,k:"cam"}),n=>X(n,0,0,0,0,{...Je,k:"naso",ma:N0}),2.45],[[-3.2,44.2],[6.9,42.9],n=>X(n,0,0,0,0,{...Je,k:"cam",ma:(a,l,f,p)=>a.box("#f2b134",l,f-.16,p,.12,.16,.4)}),n=>{X(n,0,0,0,0,{...Je,k:"spa",ma:(a,l,f,p)=>{a.box("#f2b134",l-.12,f-.06,p+.1,.12,.14,.4),a.box("#c9ced3",l-.12,f-.02,p+.4,.05,.06,.3)}})},-2.5]].map(([n,a,l,f,p])=>{let y=je(l),M=Ce(a[0],3.72,a[1]);return M.rotation.y=p,ye(M,f),{w:y,l:M,a:n,z:a,r:p}}),uf=Kt([2.75,4.55,43.35],[4.1,4.3,41.6],.35,60,.35,.2),O0=[0,1,2].map(n=>{let a=new dt(new Cs(.5,.035,8,30),new Wt({color:"#ffffff",transparent:!0}));return a.position.set(1.05,5,39.9),Y.add(a),a}),hf=[];for(let n=0;n<7;n++)hf.push(Object.assign(je(a=>X(a,0,0,0,0,{k:"cam",lu:n%2,s:n%3===2?.72:1,z:Oe(["#e8590c","#3b6ea5","#3b8f5a"])})),{k:n*.05}));{let a=(l,f,p,y)=>{l.in(f,3.72,p,y),l.box("#e8ecf0",0,.2,.06,.4,.05,.4),l.box("#e8ecf0",0,.25,-.14,.4,.36,.05);for(let M of[-1,1])for(let T of[-.1,.22])l.box("#8b949c",M*.17,0,T,.04,.2,.04);l.out()};ye(Y,l=>{X(l,18.6,3.72,35.9,.5,{k:"pia",c:"#6a4c93",lu:1}),De(l,18.15,3.72,36.05,1.2,"man"),X(l,19,3.72,36.35,-.6,{k:"pia",c:"#f2b134",s:.72}),a(l,20.9,33.7,.3),X(l,20.9,3.72,33.7,.3,{k:"sed",c:"#2e86ab",g:"#4c4a48"}),l.box("#fff",21.1,3.72+.24,33.98,.13,.14,.17,.3),X(l,21.35,3.72,34.45,-2.6,{...At,k:"gin"}),l.box("#d3202a",21.9,3.72,34.3,.36,.26,.24),l.box("#fff",21.9,3.72+.09,34.425,.18,.06,.01),l.box("#fff",21.9,3.72+.03,34.425,.06,.18,.01);for(let[f,p,y,M]of[[18.1,33.3,.5,"#d9d4c7"],[18.95,33.05,.2,"#8fb0c4"]])a(l,f,p,y),X(l,f,3.72,p,y,{k:"sed",c:M,h:"#e2e2e2",lu:M==="#8fb0c4"}),l.box("#c0563b",f+i(y)*.13,3.72+.3,p+r(y)*.13,.42,.05,.4,y);X(l,26.3,3.72,35.9,-.6,{k:"tel",c:"#3b8f5a"}),X(l,22.9,3.72,33.6,h/2,{k:"man",c:"#c0392b"}),X(l,23.32,3.72,33.6,-h/2,{k:"man",c:"#33698f",lu:1}),X(l,23.1,3.72,33.95,h,{k:"man",c:"#f2b134",s:.68}),X(l,19.7,3.72,37.1,.4,{c:"#4c7a5a"}),Me(l,20.25,3.72,37.2,.6,.9,"#b58a4c")}),hn("attesa",3.72,[[25.3,33.2,1.5,h],[25.4,34.6],[22.4,34.9],[19.6,34.6,3,-2.2],[18.7,34.4,2.5,-2.6],[19.7,35.6,2,-1.3],[22.3,35.1]],{...de,k:"por",e:"#ffffff",cas:"#6fc3ee"},0,1)}let ff=(()=>{let n=new dt(new es(.15,16,12),new en({color:"#e8590c",roughness:.5}));return n.castShadow=!0,Y.add(n),n})(),df=ff.clone();Y.add(df);let pf=[[21.3,36.6],[22.9,37],[22.5,35.6]],mf=[[-12.6,39.2],[-10.4,39],[-10.9,40.7],[-12.4,40.6]],xf=(n,a)=>n.map(([l,f],p)=>{let y=n.reduce((A,R)=>A+R[0],0)/n.length,M=n.reduce((A,R)=>A+R[1],0)/n.length,T=Ce(l,a,f);return T.rotation.y=Math.atan2(y-l,M-f),ye(T,A=>X(A,0,0,0,0,{k:"su",s:.72,lu:p%2,c:["#e8590c","#2e86ab","#3b8f5a","#c0392b"][p]})),T}),z0=xf(pf,3.72),gf=(n,a,l,f,p)=>{let y=a.length,M=f*.75,T=_(M)%y,A=M%1,R=a[T],F=a[(T+1)%y];n.position.set(m(R[0],F[0],A),l+.75+1.5*A*(1-A)*2,m(R[1],F[1],A)),p.forEach((z,se)=>z.position.y=l+(se===(T+1)%y?u(0,i((A-.6)*h*2.5))*.16:o(i(f*4+se*2))*.03))};ye(Y,n=>{n.in(cs[0],7,cs[1]);let a=7.4,l=5;n.box("#cbbca2",0,-1,0,a+.6,1.15,l+.6),n.box("#a88b64",0,.14,0,a,.04,l);let f="#f0c98a";n.box(f,0,.15,-l/2,a,3.2,.2);for(let p of[-1,1])n.box(f,p*a/2,.15,0,.2,3.2,l);n.box(f,0,2.6,l/2,a,.75,.2);for(let p=0;p<=5;p++){let y=(p/5-.5)*(a-.4);n.box("#f7ecd4",y,.15,l/2+.05,.42,2.5,.36),n.box("#e2cfa6",y,2.5,l/2+.05,.6,.14,.5)}n.box("#f7ecd4",0,3.25,l/2,a+.3,.14,.4),n.box("#f7ecd4",0,3.25,-l/2,a+.3,.14,.4);for(let p of[-1,1])n.box("#f7ecd4",p*a/2,3.25,0,.4,.14,l+.3);n.box("#7b5637",0,.75,-.1,3.6,.1,1.7);for(let p of[-1.6,1.6])n.box("#5d4029",p,.15,-.1,.12,.6,1.4);n.box("#8cc06a",0,.86,-.1,2.8,.02,1.2),n.box("#4a9ed0",.5,.875,-.1,.3,.02,1.2),n.box("#d3202a",-.6,.88,.1,.14,.1,.14),n.box("#ff8a00",.9,.88,-.3,.14,.1,.14);for(let p of[-2.4,-.8,.8,2.4])n.box("#20303f",p,1.3,-l/2+.16,1.35,.85,.06),n.box(["#7ec8f0","#8cd19a","#f5cf6b","#f09a8a"][(p+2.4)/1.6|0],p,1.36,-l/2+.2,1.22,.73,.03);{let y={c:"#1a2340",g:"#1a2340",fa:"#d3202a",b:"#1a2340",bf:"#d3202a"},M={c:"#22406e",g:"#22406e",fa:"#e8ecf0",b:"#fff",bf:"#22406e"},T=(A,R,F,z,se)=>X(n,A,.15,R,F,Object.assign({k:z,pe:Ge[(o(A*10+R*7)|0)%4],h:Ie[(o(A*13+R*5)|0)%5]},se));T(0,-1.14,0,"ind",{c:"#27333f",g:"#27333f",tri:1,pe:"#f0c9a4",h:"#6b6b6b",ma:(A,R,F,z)=>{A.a("cyl","#8a5a36",R-.02,F-.02,z+.36,.016,.8,.016,h/2+.05)}}),T(-2.15,-1.3,.35,"",y),T(-1.45,-1.36,.25,"av",{...de}),T(-.72,-1.4,.1,"",M),T(.72,-1.4,-.1,"av",{...Je,e:0,b:"#2b2f38",bf:"#d3202a"}),T(1.45,-1.36,-.25,"",{...At,lu:1}),T(2.15,-1.3,-.35,"av",{c:"#d9d4c7",v:"#ff7a1a",e:"#fff"}),T(-2.35,-.5,1.5,"tel",{c:"#3b6ea5",cf:1,lu:1}),T(-2.4,.35,1.55,"",{c:"#5c6b7a",v:"#ff7a1a",e:"#f2d21f"}),T(2.35,-.5,-1.5,"man",{c:"#8fb0c4",lu:1,ms:(A,R,F,z)=>A.box("#fff",R,F,z+.06,.24,.02,.3)}),T(2.4,.35,-1.55,"av",de),T(-1.35,1.2,h-.2,"av",{c:"#4c7a5a",lu:1}),T(1.35,1.2,h+.2,"",de),T(-.5,1.25,h,"",{...Je,b:"#2b2f38",e:0,bf:"#d3202a"}),T(.5,1.28,h,"av",{c:"#6a4c93",lu:1}),T(-3,-1.75,h,"av",{...de,cf:1}),T(3,-1.75,h,"av",{c:"#33698f",cf:1,lu:1});for(let A of[-3,3])n.box("#5d4029",A,.15,-2.1,.9,.62,.4),n.box("#222",A,.77,-2.1,.5,.03,.24)}for(let[p,y]of[[-3,["#0a8a43","#fff","#d3202a"]],[3,["#1746a2","#1746a2","#1746a2"]]])n.a("cyl","#c9ab7b",p,4,l/2+.6,.03,1.5,.03,.6),y.forEach((M,T)=>n.box(M,p+(T-1)*.26,3.7,l/2+1.02,.26,.62,.02));n.out()});let Ul=Ce(cs[0],10.35,cs[1]);ye(Ul,n=>{Ae(n,7.6,5.2,.05,"#a3492f"),n.box("#f0c98a",0,.2,2.2,1.9,1.7,.6),n.a("tet","#a3492f",0,1.9,2.2,2.2,.6,.9),n.a("cyl","#fff",0,1.15,2.52,.5,.06,.5,h/2),n.box("#222",0,1.15,2.57,.05,.36,.03),n.box("#222",.1,1.12,2.57,.24,.05,.03)}),mi(Rr,-4.7,7.02,5.1,-2.2,.95),mi(Fh,4.9,7.02,5.6,-1.1,.92),[[[[-3.4,9.6],[0,10.6],[3.2,9.4],[3.6,6.8,2,-2],[2,3.6],[-2,3.4],[-3.4,6.4]],{c:"#c0392b",g:"#34435e",lu:1},0],[[[2.6,1.4,3,h],[3.2,4.6],[1.8,9.4],[0,13],[.2,10],[-2.2,8.8],[-2.6,4]],{c:"#33698f",g:"#4c4a48"},9],[[[-3.4,1.3,2,0],[-2,4],[-2.4,9],[0,9.8],[2.3,8.8],[2.2,2.2]],{c:"#f2b134",g:"#6a5641",s:.74},4],[[[0,14],[-.8,10],[-2.4,6],[-1,1.6,3,h],[1.6,2.4],[2.4,8]],{...de,e:0},14]].forEach(([n,a,l])=>hn("coc",(f,p)=>u(7,ne(f,p)),n,{pe:"#d9a07a",h:"#3a2a20",...a},l));let vf=[],Tn=3.72;for(let n=0;n<8;n++){let a=Ce(-24.2+n%4*4.1,Tn,26.4+_(n/4)*3.5),l=n===5||n===6;ye(a,f=>{if(!l)f.box("#1f5fbf",0,0,0,2.6,.75,2.1),f.a("tet","#2b6fd1",0,.74,0,2.8,.85,2.4,0,0,0),f.box("#12407f",0,0,1.06,.8,1.05,.03),f.box("#fff",0,1.12,1.12,.5,.2,.02);else{f.box("#6d7f92",0,-.02,0,2.8,.06,2.4);for(let p of[-1,1])f.box("#1f5fbf",p*1.34,0,0,.06,.8,2.2);f.box("#1f5fbf",0,0,-1.1,2.7,.8,.06),f.a("box","#2b6fd1",0,1.16,-.6,2.8,.05,1.4,-.62);for(let p of[-1,1])f.cyl("#dfe3e8",p*1.34,0,1.08,.03,.85);[[-.86,n%2],[0,1],[.86,n%2^1]].forEach(([p,y],M)=>{f.box("#8b949c",p,.1,0,.6,.07,1.6);for(let A of[-.7,.7])f.box("#5b646b",p,0,A,.5,.1,.05);f.box("#f7f9fb",p,.17,0,.58,.08,1.56),f.box("#fff",p,.25,-.62,.46,.09,.28);let T=["#c0563b","#3b6ea5","#4c7a5a"][(n+M)%3];y?(f.in(p,.36,.62,0,.98,-h/2),X(f,0,0,0,0,{c:"#d9d4c7",pe:Ge[(n+M)%4],h:Ie[(n*2+M)%5],lu:M%2}),f.out(),f.box(T,p,.27,.2,.62,.27,.98)):f.box(T,p,.25,.25,.6,.05,.9)})}for(let p of[-1,1])f.a("cyl","#eee",p*1.6,.4,1.2,.015,1.1,.015,0,0,p*.75),f.a("cyl","#eee",p*1.6,.4,-1.2,.015,1.1,.015,0,0,p*.75)}),vf.push(a)}let En=(n,a,l,f,p,y,M=0,T="#0b3a75",A="#fff",R=Y,F=0)=>{let z=document.createElement("canvas"),se=128;z.width=a*se,z.height=l*se;let ee=z.getContext("2d");ee.fillStyle=T,ee.fillRect(0,0,z.width,z.height),ee.fillStyle=A,ee.textAlign="center",ee.textBaseline="middle";let $=[].concat(n),xe=z.height/($.length+.35);$.forEach((et,Dt)=>{let Ht=xe*.72;ee.font=`700 ${Ht}px "Titillium Web",Arial,sans-serif`;let st=ee.measureText(et).width;st>z.width*.9&&(Ht*=z.width*.9/st),ee.font=`700 ${Ht}px "Titillium Web",Arial,sans-serif`,ee.fillText(et,z.width/2,(Dt+.68)*xe)});let oe=new Qi(z);oe.colorSpace=un,oe.anisotropy=8;let be=new dt(new Kn(a,l),F?new Wt({map:oe}):new en({map:oe,roughness:.6}));return be.position.set(f,p,y),be.rotation.y=M,R.add(be),be};for(let n of Hh)n();let _f=(n,a,l,f,p,y="#0b3a75",M=Tn,T=1.75)=>{ye(Y,A=>{for(let R of[-1,1])A.cyl("#cdd3d8",f+R*(a/2-.08),M,p-.04,.03,T+l);A.box(y,f,M+T,p-.03,a+.06,l+.04,.04)}),En(n,a,l,f,M+T+l/2+.02,p,0,y)},Fl=Ce(-24.05,Tn+.75,41.5);{let n=Tn,a=(p,y,M,T,A,R)=>{p.box("#7d8b98",y,n-.02,M,T,.05,A),p.box(R,y,n,M-A/2,T,1.5,.05);for(let F of[-1,1])p.box(R,y+F*T/2,n,M-A*.2,.05,1.5,A*.6),p.cyl("#dfe3e8",y+F*T/2,n,M+A/2,.035,1.5);p.a("box",R,y,n+1.78,M-A*.3,T+.2,.05,A*.75,-.5)},l=(p,y,M,T,A)=>{p.box("#e8ecf0",y,n+.5,M,T,.05,A);for(let R of[-1,1])p.box("#8b949c",y+R*(T/2-.1),n,M,.05,.5,A*.8)},f=(p,y,M,T)=>{p.box("#a5713f",y,n+.2,M,T,.05,.26);for(let A of[-1,1])p.box("#5b646b",y+A*(T/2-.12),n,M,.05,.2,.2)};ye(Y,p=>{for(let y=-28;y<=-7.8;y+=1.01){if(y>-24.3&&y<-19.6||y>-9.3&&y<-7)continue;let M=ne(y,41.6);p.cyl("#5b646b",y,M,41.6,.03,.8),p.box("#c9ced3",y+.5,M+.2,41.6,1,.03,.02),p.box("#c9ced3",y+.5,M+.45,41.6,1,.03,.02),p.box("#ff7a1a",y+.5,M+.68,41.6,1,.07,.03)}p.box("#8b949c",-24.05,n,41.5,.22,.85,.22),p.box("#f4f6f8",-21.15,n,40.9,1.15,1.7,1),p.box("#26313e",-21.15,n+.75,41.42,.8,.5,.03),p.box("#26313e",-21.74,n+.75,40.9,.03,.5,.6),p.box("#1746a2",-21.15,n+1.7,40.9,1.3,.1,1.15),De(p,-21.95,n,41.75,-.9,"sal",{e:0});for(let y of[-20.35,-19.35])p.cyl("#0a8a43",y,n,41.6,.05,1.5);p.box("#0a8a43",-19.85,n+1.5,41.6,1.1,.12,.12),De(p,-20.55,n,40.75,.9,"man",{e:0,lu:1}),a(p,-17.2,38.6,3.4,2,"#1f5fbf"),l(p,-17.2,39.35,2.9,.6);for(let[y,M]of[[-18,{}],[-16.4,{lu:1}]])p.box("#3a4653",y,n+.18,38.75,.36,.05,.36),p.box("#3a4653",y,n+.2,38.58,.36,.4,.05),De(p,y,n,38.72,0,"sed",{e:0,...M}),p.box("#222",y,n+.56,39.35,.42,.02,.28),p.box("#7ec8f0",y,n+.57,39.5,.42,.28,.02);p.box("#fff",-17.2,n+.56,39.4,.3,.05,.22),p.box("#3b8f5a",-18.6,n,37.95,.4,1.1,.35),X(p,-16.4,n,40.35,h,{c:"#6a4c93",lu:1,ms:(y,M,T,A)=>y.box("#fff",M,T,A+.04,.02,.2,.15)}),X(p,-15.95,n,40.95,h+.3,{c:"#2e86ab",s:.72}),X(p,-16.5,n,41.05,h,{c:"#d9d4c7",h:"#e2e2e2"}),a(p,-19.1,33,3.4,2.1,"#f4f6f8"),p.box("#8b949c",-19.9,n+.2,33,.7,.08,1.6),p.box("#fff",-19.9,n+.28,33,.68,.08,1.56),p.box("#fff",-19.9,n+.36,32.4,.5,.1,.3),p.in(-19.9,n+.46,33.6,0,.98,-h/2),X(p,0,0,0,0,{c:"#c0392b",k:"",pe:Ge[0],h:Ie[1]}),p.out(),p.box("#9fc3e6",-19.9,n+.38,33.35,.7,.26,.8),X(p,-19.15,n,32.9,-h/2,{...At,k:"man"}),p.cyl("#c9ced3",-20.4,n,32.3,.025,1.4),p.box("#d8f0ff",-20.4,n+1.2,32.3,.16,.26,.06),p.box("#a5713f",-18,n+.2,33.1,.5,.05,.5),X(p,-18,n,33.1,0,{k:"sed",c:"#4c7a5a",lu:1}),X(p,-17.95,n,33.95,h,{...At,k:"gin",lu:1}),p.box("#d3202a",-18.6,n,32.3,.5,.4,.3),p.box("#fff",-18.6,n+.17,32.46,.2,.06,.01),p.box("#fff",-18.6,n+.1,32.46,.06,.2,.01),p.box("#e8ecf0",-25.2,n+.12,32.3,4.6,1.75,.1);for(let y of[-27.5,-26.35,-25.2,-24.05,-22.9])p.box("#e8ecf0",y,n+.12,33,.07,1.75,1.45);p.box("#c9d2da",-25.2,n,33,4.7,.12,1.6);for(let[y,M]of[[-26.92,"#1746a2"],[-25.78,"#0a8a43"]])p.box(M,y,n+.12,33.72,1.05,1.7,.05),p.box("#fff",y+.36,n+.85,33.76,.05,.14,.03);p.box("#f4f6f8",-25.2,n+1.87,32.9,4.75,.09,1.75),p.a("box","#8b98a5",-25.78,n+.04,34.45,1,.06,1.5,.08);for(let y of[-24.63,-23.48])p.box("#5aa9d6",y,n+.42,33.72,.98,.72,.04),p.cyl("#c9ced3",y,n+1.62,32.75,.03,.2),p.a("cyl","#c9ced3",y,n+1.6,32.95,.12,.04,.12),X(p,y,n+.12,33.05,0,{k:"su",c:Ge[y<-24?0:1],pe:Ge[y<-24?0:1],g:"#33698f",lu:y>-24});p.box("#d5dbe0",-22.4,n,33.2,.5,.55,1),p.a("cyl","#c9ced3",-22.4,n+.7,33.4,.02,.3,.02),X(p,-21.85,n,33.35,-h/2,{k:"man",c:"#f2b134",s:.72}),p.box("#e8ecf0",-11.6,n,31.6,4.4,1.7,.1),p.box("#c0563b",-11.6,n+1.75,31.9,4.6,.08,1.1);for(let y of[-1,1])p.box("#e8ecf0",-11.6+y*2.2,n,32,.08,1.75,.9);p.box("#c9ced3",-11.6,n,33.5,4.2,.62,.5),p.box("#8b949c",-12.6,n,32.15,1.7,.55,.55);for(let y of[-13.05,-12.2])p.cyl("#b9c0c7",y,n+.55,32.15,.27,.36),p.cyl("#c0563b",y,n+.88,32.15,.24,.03);for(let[y,M,T,A,R]of[[-13.05,32.62,h,"spa",{ma:(F,z,se,ee)=>F.a("cyl","#c9ced3",z-.1,se,ee+.1,.02,.6,.02,.5)}],[-12.2,32.62,h,"man",{lu:1}],[-13.2,33.02,0,"av",{}],[-11.6,33,0,"man",{lu:1}],[-10.3,32.6,-h/2,"av",{}]])X(p,y,n,M,T,{c:"#fff",g:de.g,cu:1,k:A,...R});for(let y=0;y<5;y++)p.cyl(["#c0563b","#8cc06a","#f2b134"][y%3],-12.9+y*.62,n+.62,33.5,.18,.08);p.box("#3b8f5a",-9.9,n,32.2,.5,.9,.6),[["#c0392b",0],["#33698f",1],["#4c7a5a",0],["#6a4c93",1]].forEach(([y,M],T)=>X(p,-14.35-T*.66,n,34.2+T*.03,h/2,{c:y,lu:M,s:T===2?.72:1,ma:(A,R,F,z)=>0})),[[-12.9,35.5],[-10,35.5]].forEach(([y,M],T)=>{l(p,y,M,2.2,.7),f(p,y,M-.62,2.1),f(p,y,M+.62,2.1),[[-.7,-1],[0,-1],[.7,-1],[-.7,1],[.6,1]].forEach(([A,R],F)=>{T&&F===4||(X(p,y+A,n,M+R*.68,R>0?h:0,{k:"man",c:Ye[(T*3+F)%Ye.length],lu:F%2,s:F===2?.76:1,ma:(z,se,ee,$)=>z.a("cyl","#c9ced3",se,ee+.03,$+.05,.012,.16,.012,1.1)}),p.cyl("#fff",y+A,n+.55,M+R*.2,.13,.03),p.cyl("#c0563b",y+A,n+.58,M+R*.2,.09,.02))}),p.cyl("#6fc3ee",y,n+.55,M,.06,.24)}),p.cyl("#8cc06a",-11.5,n-.05,39.9,1.95,.08),p.cyl("#f2d21f",-11.5,n-.045,39.9,1.55,.08),p.cyl("#8cc06a",-11.5,n-.04,39.9,1.45,.08),X(p,-13.1,n,38.3,.9,{...de,k:"sal",lu:1});for(let y=0;y<6;y++)p.box(["#a5713f","#1f5fbf","#e8ecf0"][y%3],-9.1+y%2*.6,n+_(y/2)*.42,37.6,.52,.4,.5);for(let[y,M]of[[-26.8,29.6],[-9.3,29.8],[-22.5,36.2]])p.cyl("#cdd3d8",y,n,M,.06,4),p.box("#fff6cf",y,n+3.9,M,.8,.32,.18);p.box("#f2b134",-27,n,28.6,.95,.7,.65),p.box("#33302c",-27,n+.7,28.6,.5,.05,.4)}),ye(Fl,p=>{for(let y=0;y<8;y++)p.box(y%2?"#fff":"#d3202a",.16+y*.27,-.04,0,.27,.08,.07)}),_f("INGRESSO MEZZI",1.7,.34,-23,42,"#1746a2",Tn,2.1),En("PERSONE",1.05,.26,-19.85,n+1.78,41.68,0,"#0a8a43"),En("SEGRETERIA",2.2,.4,-17.2,n+2.2,37.75),En("INFERMERIA",2.2,.4,-19.1,n+2.2,32.1,0,"#fff","#1179b5"),En("BAGNI",1.4,.3,-26.35,n+2.12,33.82),En("DOCCE",1.4,.3,-24.05,n+2.12,33.82),En("CUCINA E MENSA",2.8,.36,-11.6,n+2.02,32.5,0,"#8f3d28"),_f("AREA GIOCO",1.4,.32,-11.5,37.8,"#3b7a2f",Tn,1.1),En("GUARDIANIA",1.05,.24,-21.15,n+1.55,41.43,0,"#1746a2")}mi(n=>ls(n,"pc"),-14.7,Tn,39.7,h/2,.95);let B0=xf(mf,Tn);{let n={c:"#e07a5f",g:"#4c4a48",pe:"#f0c9a4",h:"#6b4426",lu:1},a={c:"#33698f",g:"#6a5641",pe:"#d9a07a",h:"#1f1a18"},l=(M,T)=>X(M,0,0,0,0,{...T,k:"man"}),f=(M,T,A,R,F)=>hn("ricovero",Tn,M,T,A,R,F),p=[[-19.85,45,1,h,"h"],[-19.85,41],[-17.9,40.15,6,h],[-19.4,40],[-19.9,36.4],[-22.3,35.6],[-22,31.7],[-24.2,31.1,9,h,"h"],[-22,31.6],[-21.9,35],[-15.8,35.2],[-13.4,34.1,4,h],[-14.6,34.9],[-14.7,37.2],[-19.6,38],[-19.85,41]];f(p,{...n,z:"#e8590c"},4),f(p.map((M,T)=>[M[0]+(T===7?0:.45),M[1]+(T===2?.35:.1),...M.slice(2)]),{c:"#f2b134",g:"#33698f",pe:"#f0c9a4",h:"#b58a4c",s:.7},3.6),f([[-24.2,31.1,6,h,"h"],[-22,31.7],[-22,35],[-24.6,34.7,5,h,"h"],[-22,35.1],[-21.9,31.6]],{...a,k:"por",cas:"#fff"},2),f([[-11.9,31.05,7,h,"h"],[-9,31.2],[-8.8,34.4],[-11.4,34.15,4,h],[-8.5,34.9],[-8.4,36.7],[-9.4,36.18,8,h,"siede"],[-8.4,36.7],[-8.6,31.3]],{c:"#4c7a5a",g:"#34435e",pe:"#a86f4b",h:"#1f1a18"},9,.95,{siede:l}),f([[-14.7,38.2,2,h/2],[-14.8,36.8],[-8.3,36.9],[-8.5,33],[-9.2,32.9,2,-h/2],[-8.4,33.2],[-8.3,36.8]],{...de,k:"por",cas:"#a5713f"},0,1.1),f([[-14.7,38.2,2,h/2],[-14.8,36.7],[-8.2,36.8],[-8.4,33],[-9.2,32.9,2,-h/2],[-8.3,33.2],[-8.2,36.7]],{...de,k:"por",cas:"#1f5fbf"},11,1.1),f([[-18.5,34.7,3,h],[-18.6,37],[-19.3,39,3,h/2],[-19.2,37]],{...At},2),f([[-22.9,34.9,3,-h/2],[-26.9,34.9,4,h],[-27.8,36.3],[-23.2,36.4]],{...de,ma:(M,T,A,R)=>{M.a("cyl","#8a5a36",T,A,R,.02,1,.02),M.box("#7ec8f0",T,A-.55,R,.3,.12,.08)}},0,.8),f([[-16,31.05,5,h,"h"],[-18,31.3],[-22,31.8],[-22,35.2],[-26.9,34.7,5,h,"h"],[-21.9,35.3],[-21.8,31.7],[-18,31.2]],{c:"#8fb0c4",g:"#4c4a48",pe:"#f3d3b5",h:"#e2e2e2",lu:1},14,.8);let y=je(M=>{X(M,0,.06,0,0,{k:"sed",c:"#c0392b",g:"#34435e",pe:"#d9a07a",h:"#3a2a20"}),M.box("#22272d",0,.28,0,.38,.05,.38),M.box("#22272d",0,.3,-.18,.38,.42,.05);for(let T of[-1,1])M.a("cyl","#33302c",T*.25,.25,-.03,.25,.04,.25,0,0,h/2),M.a("cyl","#c9ced3",T*.25,.25,-.03,.2,.05,.2,0,0,h/2),M.a("cyl","#33302c",T*.18,.08,.3,.08,.04,.08,0,0,h/2)});rn.push(Object.assign(y,{G:Vt([[-21.4,36.4,3,0],[-25.6,35.8],[-25.78,34.9,5,h],[-25.4,36.2],[-21.6,37]],.8),off:0,y:Tn,luogo:"ricovero",alt:{}}));for(let M=0;M<2;M++)hn("ricovero",Tn,[[-13.2,41.2],[-9.7,41.1],[-9.4,38.4],[-13.3,38.7]],{c:["#c0392b","#2e86ab"][M],g:"#34435e",pe:Ge[M],h:Ie[M],s:.68,lu:M},M*3.2,1.9)}let yf=Rr(Ce(0,-60,0)),Ol=new Li([[-23.1,41.2],[-23.1,39],[-22,37.2],[-19,36.75],[-14,36.75],[-10,37],[-8.1,38.6],[-8.1,41.2],[-9.4,43.6],[-13,44.3],[-18,44.3],[-21.6,44],[-22.9,42.9]].map(([n,a])=>new W(n,0,a)),!0),ds=Ol.getLength(),bf=[[ds*.945,4],[ds*.33,5]].sort((n,a)=>n[0]-a[0]),Mf=1.7,Ja=ds*.6,Lr=0,zl=0,k0=new Z(40,0,n=>{n.x=Oe([-13.05,-12.2])+x(-.15,.15),n.z=32.2,n.y=Tn+1,n.m=n.l=x(1,2),n.s=.3,n.r=n.g=n.b=.95,n.a=.3},(n,a)=>{let l=1-n.l/n.m;n.y+=a*.7,n.s=.3+l*.8,n.a=.35*(1-l)}),V0=new Z(B?60:100,0,n=>{let a=Oe([-24.63,-23.48]);n.x=a+x(-.13,.13),n.z=32.98+x(-.1,.12),n.y=Tn+1.55,n.m=n.l=.45,n.s=.09,n.r=.75,n.g=.9,n.b=1,n.a=.9},(n,a)=>{n.y-=a*3.2}),G0=new Z(24,0,n=>{n.x=Oe([-24.63,-23.48])+x(-.3,.3),n.z=33,n.y=Tn+1,n.m=n.l=x(1.5,2.5),n.s=.4,n.r=n.g=n.b=1,n.a=.2},(n,a)=>{let l=1-n.l/n.m;n.y+=a*.45,n.s=.4+l*.9,n.a=.25*(1-l)}),qn=new Is("#ffd9a0",0,16,1.3);Y.add(qn),ye(Y,n=>{n.cyl("#e2d2ad",-47,3.5,27,4.8,.24),n.in(-49.6,3.72,28,0,2.3),n.cyl("#6e4e34",0,0,0,.14,1.5),n.a("cyl","#6e4e34",.3,1.45,.05,.07,.7,.07,0,0,-.7),n.a("cyl","#6e4e34",-.3,1.45,.05,.07,.7,.07,0,0,.7),[[0,2.1,0,.95,"#5c8a3a"],[.75,1.85,.2,.68,"#6b9a43"],[-.7,1.9,.25,.68,"#547f35"],[.05,1.8,-.7,.68,"#4c7631"],[.1,2.65,.05,.62,"#78a84c"],[.5,2.3,-.5,.6,"#639040"],[-.5,2.35,-.4,.6,"#5c8a3a"]].forEach(([l,f,p,y,M])=>n.a("ico",M,l,f,p,y,y*.8,y,0,l*9,0,.3)),n.out(),n.in(-46.6,3.72,24.4,-.35),n.box("#8a5a36",0,.24,0,1.9,.08,.45),n.box("#8a5a36",0,.44,-.22,1.9,.3,.06);for(let l of[-.8,.8])n.box("#333",l,0,0,.08,.24,.4);n.out(),X(n,-47,3.72+.04,24.55,-.35,{k:"sed",c:"#d9d4c7",h:"#e2e2e2",lu:1,g:"#4c4a48"}),X(n,-47.65,3.72,25.2,1.9,{k:"man",c:"#2e86ab",ma:(l,f,p,y)=>l.cyl("#9fdcf5",f,p-.02,y+.05,.045,.16)}),n.cyl("#9aa3ab",-44.6,3.72,29.2,.28,.8),n.cyl("#6fc3ee",-44.6,3.72+.78,29.2,.22,.05),n.a("cyl","#777",-44.6,3.72+1,29,.03,.4,.03,.6),n.cyl("#c0392b",-45.4,3.72,25.6,.16,.08),n.cyl("#6fc3ee",-45.4,3.72+.07,25.6,.13,.03),n.box("#f4f6f8",-43.4,3.72,26,1.1,5,.3),n.cyl("#f4f6f8",-43.4,3.72+.2,26.18,.42,.2),n.a("sph","#d3202a",-43.4,3.72+.75,26.2,.4,.4,.16);for(let l=0;l<7;l++)n.box("#444",-43.12,3.72+1.5+l*.5,26.17,.24,.05,.03);n.box("#dfe5ea",-43.4,3.72+1,26.16,.34,3.7,.03)});let W0=[[-45.6,28.6,-45.8,24.9,0,n=>X(n,0,0,0,0,{k:"cam",c:"#c0392b",h:"#3a2a20"})],[-46.8,29.6,-45.2,24.3,.06,n=>X(n,0,0,0,0,{k:"cam",c:"#f2b134",s:.72})],[-47.8,29.9,-46.6,25.5,.1,n=>X(n,0,0,0,0,{k:"cam",c:"#3b8f5a",lu:1,s:.72})],[-46,30.1,-45.1,25.4,.04,n=>Me(n,0,0,0,0,1,"#b58a4c")]].map(([n,a,l,f,p,y])=>({...je(y),a:n,b:a,c:l,d:f,k:p})),q0=ye(Ce(-43.4,4.72,26.2),n=>n.box("#d3202a",0,0,0,.24,3.5,.05)),$a=new dt(new es(1,24,16),new Wt({color:"#ffe680",fog:!1}));$a.position.set(-51,16,14),Y.add($a);let Bi=[-53.42,0,-.3],Ka=["#2e86ab","#f2b134","#ffffff","#e07a5f"];[0,1,2,3].forEach(n=>{let a={c:["#6a4c93","#3b8f5a","#c0392b","#33698f"][n],g:"#4c4a48",pe:Ge[n],h:Ie[n],lu:n%2,s:n===2?.8:1},l=(p,y,M)=>{p.box(Ka[n],y,0,M,.24,.32,.2),p.box(Ka[n],y,.32,M,.1,.05,.08)};hn("siccita",3.72,[...[[-56.2,2.5],[-55.5,1.85],[-54.8,1.2],[-53.95,.15]].map(([p,y],M)=>[p,y,4,M===3?2.3:2.4,M===3?"riempi":0]),[-54.9,-.9],[-57.2,-.6],[-57.6,1.6]],{...a,ma:(p,y,M,T)=>{p.box(Ka[n],y,M-.36,T,.2,.3,.24),p.box(Ka[n],y,M-.07,T,.08,.06,.1)}},n*5,1,{riempi:p=>{X(p,0,0,0,0,{...a,k:"gin"}),l(p,.05,.68)}})});let Sf=new Z(46,0,n=>{n.x=Bi[0]+x(-.02,.02),n.z=Bi[2]+x(-.02,.02),n.y=4.42,n.m=n.l=x(.2,.3),n.s=.13,n.r=.55,n.g=.82,n.b=1,n.a=.95},(n,a)=>{n.y-=a*1.9,n.y<4.02&&(n.y=4.02,n.a*=.6)}),Gs=new dt(new da(1,40),new ts({color:"#3f93b8",roughness:.12,clearcoat:.5,envMapIntensity:1.4}));Gs.rotation.x=-h/2,Gs.position.set(-54.5,3,-8),Y.add(Gs),re(Gs.material),ye(Y,n=>{mi(u0,-51.5,3.72,-1,.35),De(n,-53.05,3.72,.35,-2.4,"man"),n.cyl("#c9ced3",Bi[0],3.72+.72,Bi[2],.05,.12),n.a("cyl","#c9ced3",Bi[0]+.18,3.72+.8,Bi[2]-.07,.04,.42,.04,0,-.35,h/2),n.box("#d3202a",Bi[0],3.72+.86,Bi[2],.14,.03,.04),n.box("#8b949c",-50.4,3.72,-10.6,.5,2.2,.5),n.box("#fff",-50.4,3.72+2.1,-10.35,1.2,.8,.06),n.a("cyl","#3f93b8",-50.4,3.72+2.5,-10.3,.2,.03,.2,h/2),n.a("con","#3f93b8",-50.4,3.72+2.72,-10.3,.17,.24,.03)});{let n=Ce(17,3.72,49.4);ye(n,a=>{a.box("#b9aa92",0,-1,0,6.2,1,3.8);for(let l=0;l<3;l++)a.in(0,l*1.75,0),ks(a,6.2,3.8,1.63,["#efe2c6","#f0dcc0","#dfe3ea"][l],"#a87848",f=>{if(f.box("#e9dcc2",0,0,-.55,.1,1.63,2.6),!l){f.box("#5a3825",-1.6,0,-1.8,.8,1.3,.08);for(let p=0;p<6;p++)f.box("#9a8f80",1+p*.32,0,-1.2,.32,.22*(p+1),1)}l===1&&(f.box("#e8ecf0",-2.5,0,-1.5,.8,.8,.6),f.box("#33302c",-1.6,0,-1.5,.8,.8,.6),f.box("#222",-1.6,.8,-1.5,.5,.12,.4),f.box("#8a5a36",-1.7,.55,.2,1.1,.07,.7),f.box("#8a5a36",-1.7,0,.2,.12,.56,.12),f.box("#eae6dc",2.1,0,-.8,1.2,.4,1.9),f.box("#3b6ea5",2.1,.4,-.5,1.24,.08,1.3),f.box("#9fdcf5",.17,0,.95,.14,.1,.8),X(f,1,0,.9,.1,{k:"su",c:"#c0392b"})),l===2&&(f.box("#7d5433",-2,0,-1.5,1.4,1.3,.45),f.box("#3b6ea5",1.8,0,-1.2,1.7,.45,.7),X(f,.9,0,1,0,{k:"su",c:"#f2b134",lu:1}))}),a.out();a.in(0,5.25,-.2),Ae(a,6.2,3.8,0,"#a3492f"),a.out()})}let Tf=Ce(17,5.47,50.2);ye(Tf,n=>n.box("#7b4a34",0,0,.45,.08,1.35,.9)),mi(n=>ls(n,"vf"),21.5,3.72,53.6,2.75);let Af=[[21.6,5.3,53.5],[18.5,8.05,51.55]];ye(Y,n=>{let l=(M,T,A,R)=>{n.st.push(new Lt),V.set(A[0]-T[0],A[1]-T[1],A[2]-T[2]);let F=V.length();V.divideScalar(F),n.a("cyl",M,(T[0]+A[0])/2,(T[1]+A[1])/2,(T[2]+A[2])/2,R,F,R,Math.atan2(V.z,V.y),0,-Math.asin(V.x)),n.st.pop()},[f,p]=Af,y=[.15,0,-.2];for(let M of[-1,1])l("#c9ced3",[f[0]+M*y[0],f[1],f[2]+M*y[2]],[p[0]+M*y[0],p[1],p[2]+M*y[2]],.04);for(let M=0;M<14;M++){let T=M/13,A=[0,1,2].map(R=>m(f[R],p[R],T));l("#8b949c",[A[0]-y[0],A[1],A[2]-y[2]],[A[0]+y[0],A[1],A[2]+y[2]],.028)}n.cyl("#8b949c",f[0],f[1]-.1,f[2],.32,.16),X(n,18.5,3.72,53.6,-2.45,{...Je,k:"naso",ma:Xt}),X(n,19.1,3.72,54.1,-2.45,{...Je,k:"naso"}),X(n,20.4,3.72,54.6,-1.4,{...Je,k:"spa"}),X(n,14.6,3.72,53.4,2.4,{k:"tel",c:"#6a4c93",lu:1}),X(n,15.5,3.72,52.5,.4,{k:"pia",c:"#3b8f5a"}),X(n,15.1,3.72,52.8,.4,{c:"#e07a5f",s:.72})});let wf=Kt([18.25,4.65,53.3],[15.3,6.15,49.4],1.1,110,.5),X0=je(n=>X(n,0,0,0,0,{...Je,k:"sca"}));fn([[20.6,4.2,54],[20,3.8,54.6],[19.3,4.2,54.3],[18.4,4.6,53.5]]);let ti=50.8,ni=17.4,Cn=3.72,Qa=[-1.3,1.05];ye(Y,n=>{n.in(ti,Cn,ni);let a="#f3e6cc",l=5.4;n.box("#b9aa92",0,-1,0,l,1,3.8),n.box("#c79a68",0,-.02,0,l,.04,3.8),n.box(a,0,0,-1.84,l,1,.12),n.box(a,0,1.8,-1.84,l,.25,.12);for(let[f,p]of[[-2.7,-1.85],[-.75,.5],[1.6,2.7]])n.box(a,(f+p)/2,1,-1.84,p-f,.8,.12);for(let f of Qa){n.box("#fff",f,.95,-1.84,1.24,.07,.2),n.box("#fff",f,1.78,-1.84,1.24,.07,.2);for(let p of[-1,1])n.box("#fff",f+p*.585,1,-1.84,.07,.8,.2)}n.box(a,-2.64,0,0,.12,2.05,3.8),n.box(a,2.64,0,-.8,.12,2.05,2.2),n.box(a,2.64,0,1.62,.12,2.05,.56),n.box(a,2.64,1.6,.82,.12,.45,1.05);for(let f of[.3,1.34])n.box("#7b4a34",2.64,0,f,.18,1.62,.07);n.box("#7b4a34",2.64,1.58,.82,.18,.07,1.1),n.box("#cbbca2",2.95,-.06,.82,.6,.06,1),n.a("box","#b2543a",0,2.42,-1.1,l+.5,.1,2.1,-.42),n.box("#a3492f",0,2.8,-.16,l+.5,.12,.2),n.box("#8f5a3c",0,2.02,-1.95,l+.3,.08,.25),n.box("#e8ecf0",-2.2,0,-1.42,.8,.85,.7),n.box("#33302c",-1.35,0,-1.42,.85,.85,.7),n.box("#5b646b",-1.35,.2,-1.06,.6,.4,.02);for(let f of[-.2,.2])n.cyl("#111",-1.35+f,.85,-1.42,.13,.05);n.cyl("#c9ced3",-1.15,.9,-1.42,.16,.16),n.box("#e8ecf0",-.5,0,-1.42,.8,.85,.7),n.box("#fff",2.15,1,-1.66,.55,.75,.3),n.cyl("#c9ced3",2.15,1.75,-1.66,.08,.3),n.box("#f2d21f",.15,.35,-1.75,.06,.55,.06),n.box("#d3202a",.15,.6,-1.66,.24,.07,.07),n.box("#8a5a36",.9,.62,-.1,1.3,.08,.8);for(let f of[.4,1.4])n.box("#8a5a36",f,0,-.1,.1,.62,.6);n.cyl("#fff",.7,.7,-.1,.14,.03),n.cyl("#fff",1.15,.7,0,.14,.03),n.out(),n.box("#c9ced3",54.3,Cn,15.7,.5,.8,.35),n.box("#f2d21f",54.3,Cn+.3,15.89,.3,.3,.04)});let Y0=new ts({color:"#bfe6fb",transparent:!0,opacity:.55,roughness:.08,metalness:0}),Ef=[];for(let n of Qa)for(let a of[-1,1]){let l=Ce(ti+n+a*.55,Cn+1.02,ni-1.86);ye(l,p=>{for(let y of[0,.7])p.box("#fff",-a*.27,y,0,.54,.06,.05);for(let y of[.03,.51])p.box("#fff",-a*y,0,0,.06,.76,.05)});let f=new dt(Q.box,Y0);f.scale.set(.46,.68,.02),f.position.set(-a*.27,.38,0),l.add(f),Ef.push({g:l,q:a})}let Cf=Ce(ti+2.66,Cn,ni+.32);ye(Cf,n=>{n.box("#a5673f",0,0,.5,.07,1.56,1),n.box("#8a5232",.04,.15,.5,.02,.5,.7),n.box("#8a5232",.04,.8,.5,.02,.55,.7),n.a("sph","#d8b04a",.07,.78,.88,.05,.05,.05)});let ja=new dt(Q.box,new Wt({color:"#f0001c",toneMapped:!1}));ja.position.set(ti-.12,Cn+1.62,ni-1.75),ja.scale.set(.16,.16,.05),Y.add(ja),ye(Y,n=>n.box("#fff",ti-.12,Cn+1.48,ni-1.77,.36,.28,.05));let Z0=[[[[49.9,16.75],[50.9,18.6],[52.6,18.25],[54.6,18.3],[54.7,20.2]],.2,{c:"#2e86ab",s:1.05}],[[[51.1,18.3],[52.6,18.25],[54.6,18.3],[55.7,20]],.12,{c:"#e07a5f",lu:1}],[[[52,18.7],[52.7,18.25],[54.7,18.3],[56.5,20.3]],.06,{c:"#f2b134",s:.72}]].map(([n,a,l],f)=>{let p={pe:Ge[1],h:Ie[0],g:"#34435e",...l},y={...je(M=>X(M,0,0,0,0,{k:"cam",...p})),P:n,k:a};return f||(y.tel=Ce(54.7,Cn,20.2),ye(y.tel,M=>X(M,0,0,0,.1,{...p,k:"tel"}))),y}),J0=[[ti+Qa[0],Cn+1.45,ni-2.1],[ti+Qa[1],Cn+1.45,ni-2.1],[ti+3,Cn+1,ni+.82]],Rf=new Z(B?130:190,0,n=>{if(rt[15].q>.35){n.l=.2,n.a=0,n.s=0;return}n.x=ti+x(-2.4,2.4),n.z=ni+x(-1.4,1.5),n.y=Cn+x(.25,1.75),n.m=n.l=x(2,4.5),n.s=x(1,1.7),n.r=.86,n.g=.86,n.b=.2,n.a0=x(.24,.4),n.a=0,n.u=-1,n.f=x(6)},(n,a)=>{let l=rt[15].q;if(n.s)if(n.u<0&&l>.25+n.f*.03&&(n.u=_(x(3)),n.m=n.l=9,n.v=0,n.a1=u(n.a,.16)),n.u<0){let f=1-n.l/n.m;n.x+=i(Hs*.9+n.f)*a*.25,n.y+=r(Hs*.7+n.f*2)*a*.12,n.a=n.a0*S(0,.15,f)*S(1,.85,f)}else{let f=J0[n.u];if(n.v)n.u===2?n.x+=a*1.5:n.z-=a*1.5,n.y+=a*.8,n.s+=a*.9,n.a1-=a*.17,n.a1<=0&&(n.l=0);else{let p=f[0]-n.x,y=f[1]-n.y,M=f[2]-n.z,T=d(p,y,M),A=a*2.3/u(T,.1);n.x+=p*A,n.y+=y*A,n.z+=M*A,n.s=u(.7,n.s-a*.5),T<.35&&(n.v=1)}n.a=u(0,n.a1)}}),ps=document.createElement("b");ps.className="avviso",ps.hidden=!0,s("targhe").append(ps);let If=[];{let n=(a,l,f,p,y,M,T)=>{let A=Ce(a,l,f);A.rotation.y=p;let R=new We,F=u(1,_(y/1.45));for(let se=0;se<T;se++)for(let ee=0;ee<F;ee++)(se||ee!==_(F/2))&&R.box("#ffd77a",(ee-(F-1)/2)*y/F,se*1.55+.42,M/2+.05,.44,.78,.05);let z=new dt(R.geo(),new Wt({vertexColors:!0}));A.add(z),If.push(z)};[[36.4,37.6,.25,3,2.8,3],[44,37.8,-.25,3,2.8,2],[40.3,36.2,0,3.2,2.8,3]].forEach(([a,l,f,p,y,M])=>{let T=Ce(0,0,0);ye(T,A=>Xe(A,a,3.72,l,f,p,y,M)),n(a,3.72,l,f,p,y,M)}),ye(Y,a=>{a.in(40.2,3.72,41.4),a.box("#b9aa92",0,-1,0,4.8,1,3.2),ks(a,4.8,3.2,1.8,"#e6d9c2","#9c7450",l=>{l.box("#3b6ea5",-1.4,0,-1,1.6,.45,.7),l.box("#3b6ea5",-1.4,.45,-1.28,1.6,.42,.16),l.box("#e8ecf0",1.9,0,-1.2,.75,1.45,.65),l.box("#8a5a36",.4,.5,-.1,1.1,.07,.7),l.box("#8a5a36",.4,0,-.1,.12,.5,.12),l.box("#b5322a",.65,.57,-.2,.36,.24,.12),X(l,-.5,0,.3,.9,{k:"av",c:"#c0392b"}),X(l,1.2,0,.3,-1.2,{c:"#6a4c93",lu:1}),X(l,-1.5,.2,-.75,.2,{k:"giu",c:"#f2b134",s:.72}),l.a("cyl","#333",-.1,.78,.62,.05,.2,.05,h/2,0,-.8)}),a.in(0,1.8,-.1),Ae(a,4.8,3.2,0,"#a3492f"),a.out(),a.out();for(let l of[36.6,43.9])a.cyl("#2d3b45",l,3.7,43.4,.06,2.6)})}let $0=[36.6,43.9].map(n=>{let a=new dt(Q.sph,new Wt({color:"#ffe9a8"}));return a.position.set(n,6.45,43.4),a.scale.setScalar(.26),Y.add(a),a}),eo=new dt(new ji(.55,1.7,20,1,!0),new Wt({color:"#fff0b8",transparent:!0,opacity:0,side:xn,depthWrite:!1,blending:ss}));eo.position.set(40.85,4.45,42.35),eo.rotation.set(0,0,h/2+.15),Y.add(eo),ye(Y,n=>{Xe(n,-2,3.72,49.8,0,9,4,2,{m:"#f0c98a",p:"#33698f",t:"#a3492f"}),n.box("#f5ead6",-2,3.72,52.1,2.2,2.1,.5),n.box("#3a5a74",-2,3.72,52.3,1.5,1.7,.2),n.cyl("#cdd3d8",3.6,3.72,52.6,.05,4),["#0a8a43","#fff","#d3202a"].forEach((l,f)=>n.box(l,3.85+f*.32,3.72+3.2,52.6,.32,.7,.03)),n.in(3.4,3.72,56.2),n.cyl("#9aa3ab",0,0,0,.06,2.4),n.out();for(let l=0;l<5;l++)n.box("#fff",-6.8+l*.5,3.72+.01,54.8,.4,.02,.4);n.box("#d9a441",-7.2,3.72,53.6,.1,1.4,1.4),n.box("#d9a441",-6,3.72+1.35,53.6,2.5,.08,.1),De(n,4.4,3.72,56,-1.2,"av")}),En("SCUOLA",3,.62,-2,6.55,51.98,0,"#33698f"),En(["PUNTO DI","RACCOLTA"],1.7,1,3.4,6,56.27,0,"#0a8a43");let Pf=[];for(let n=0;n<12;n++)Pf.push({...je(a=>X(a,0,0,0,0,{k:"cam",lu:n%2,s:n?.74:1.02,c:n?void 0:"#33698f"})),k:n*.055,f:n?[.4+(n-1)%4*.72,54.9+_((n-1)/4)*.72]:[2.6,54.4]});let ki={c:"#c6d62f",g:"#c6d62f",e:"#c6d62f",gu:"#22272d",s:1.08,pe:"#9fb6c8"};ye(Y,n=>{n.in(55,3.75+.75,-19.6,.35,1.15,-1.35),Ar(n,"#2b6fd1"),n.a("cyl","#d9dfe4",-.6,1.1,0,.6,2.3,.6,0,0,h/2),n.a("sph","#d9dfe4",-1.75,1.1,0,.25,.6,.6),n.box("#ff8a1a",-1,.75,.62,.6,.4,.03),n.box("#111",-1,.94,.64,.6,.03,.03),n.out(),n.cyl("#b9c46a",53.4,3.75-.06,-17.8,1.5,.06),X(n,50.9,3.75,-15.9,2.4,{...ki,k:"naso",ma:Xt}),X(n,50.3,3.75,-15.3,2.4,{...ki,k:"naso"}),X(n,54.7,3.75,-15.4,h+.35,{...ki,k:"naso",ma:Xt}),X(n,53.1,3.75,-18.35,.9,{...ki,k:"spa",ma:(l,f,p,y)=>{l.a("cyl","#8a5a36",f-.1,p-.12,y+.1,.02,.9,.02,.8),l.box("#33302c",f-.1,p-.5,y+.38,.26,.02,.3)}}),X(n,49.2,3.75,-14.4,.9,{...Je,k:"tel"});for(let l=0;l<6;l++){let f=48.6+l*1.5,p=-13.6-(l===0?1.2:0);n.cyl("#ddd",f,3.75,p,.05,.9)}n.box("#d3202a",52.3,3.75+.75,-13.6,7.6,.1,.03),n.box("#fff",52.3,3.75+.62,-13.6,7.6,.1,.03),mi(l=>ls(l,"vf"),47.6,3.75,-15.6,.7),Xe(n,59.2,ne(59.2,-12.6),-12.4,-.5,2.8,2.6,2,{m:"#e9c98f"})});let Lf=Kt([51.25,4.7,-16.25],[53.6,4.9,-18.6],.5,90,.75,.24),Df=Kt([54.55,4.7,-15.85],[53.9,5,-18.3],.5,70,.7,.24);fn([[48.6,4.3,-15.2],[49.2,3.82,-15],[50,4.1,-15.1],[50.85,4.65,-15.85]]),fn([[48.6,4.3,-15],[50.5,3.82,-14.6],[53,3.82,-14.7],[54.3,4,-14.9],[54.65,4.65,-15.35]]),hn("sostanze",3.75,[[49.4,-16.4,2,h*.7],[51,-17.4],[52.1,-18.2,4,1,"gin"],[51,-17.2]],{...ki,k:"por",cas:"#f2b134"},0,.8,{gin:(n,a)=>{X(n,0,0,0,0,{...ki,k:"gin"}),n.box("#f2b134",-.4,0,.1,.3,.24,.3)}}),hn("sostanze",3.75,[[49.6,-14.7,2,1.2],[55.6,-14.6],[56.4,-16.6,3,h,"gin"],[55.7,-14.5]],{...ki,k:"por",cas:"#e8ecf0"},5,.8,{gin:n=>X(n,0,0,0,0,{...ki,k:"gin"})});let Bl=new Z(B?80:120,0,n=>{n.x=53.4+x(-.8,.8),n.z=-18+x(-.8,.8),n.y=4,n.m=n.l=x(3,6),n.s=1.2,n.q=x(.6,1.3),n.r=.74,n.g=.8,n.b=.34},(n,a)=>{let l=1-n.l/n.m;n.y+=a*.55*n.q*(1-l),n.x+=a*1.5*n.q*l*1.6,n.z-=a*.9*n.q*l,n.s=1.4+l*4.4,n.a=.4*S(0,.1,l)*(1-l)});ye(Y,n=>{Xe(n,-40.6,3.72,38.6,.5,3.6,2.8,1,{m:"#c0563b",t:"#7b4a34"});for(let l=0;l<9;l++){let f=2.2+l*.42;n.cyl("#8a5a36",-37+r(f)*4.4,3.72,42+i(f)*4.4,.07,.9);let p=f+.21;if(l<8)for(let y of[.35,.7])n.box("#a5713f",-37+r(p)*4.32,3.72+y,42+i(p)*4.32,1.85,.08,.05,-p-h/2)}n.in(-34.4,3.72,40.2,-.2),n.box("#8b949c",0,.3,0,2.7,.08,1.4),n.box("#d8c274",0,.38,0,2.5,.05,1.2),n.box("#f4f6f8",0,.38,-.66,2.7,1.9,.06),n.box("#f4f6f8",1.32,.38,0,.06,1.9,1.36),n.box("#f4f6f8",0,.38,.66,2.7,.62,.06),n.box("#1f5fbf",0,.6,.695,2.7,.2,.02),n.box("#1f5fbf",0,.6,-.695,2.7,.2,.02);for(let l of[-1.32,0,1.32])n.box("#dfe3e8",l,1,.66,.07,1.28,.07);n.box("#f4f6f8",0,2.24,-.2,2.8,.07,1),n.box("#dfe3e8",0,2.24,.66,2.7,.07,.07),wt(n,[-.4,.4],.66,.26),n.box("#666",1.75,.35,0,.9,.1,.12),n.out(),mi(Rr,-31.5,3.72,39.65,-.2),n.cyl("#c0392b",-38.6,3.72,44.4,.2,.1),n.box("#d8c274",-39.6,3.72,43.6,.9,.6,.6)});let K0=je(n=>Me(n,0,0,0,0,.92,"#8a5530","cav")),Q0=je(n=>De(n,0,0,0,0,"cam",{e:0})),j0=je(n=>Me(n,0,0,0,0,1.05,"#d9b382")),em=je(n=>De(n,0,0,0,0,"cam",{lu:1,e:0})),to=je(n=>Me(n,0,0,0,0,.72,"#e07f2e")),kl=Ce(-34.4-1.34*r(.2),3.72+.34,40.2-1.34*i(.2));kl.rotation.order="YXZ",ye(kl,n=>{n.box("#b98d6c",-.75,0,0,1.5,.06,1.2);for(let a=0;a<6;a++)n.box("#8a5a36",-.2-a*.24,.06,0,.05,.03,1.15)});let Vl=Ce(-32.7,3.72,44.1);Vl.rotation.y=.12,ye(Vl,n=>{let a="#f4f6f8";n.box("#8b949c",-.3,.28,0,2.3,.1,1),n.box(a,-.3,.38,-.48,2.3,1,.05),n.box(a,-1.42,.38,0,.05,1,1),n.box(a,-.3,1.36,0,2.35,.07,1.04),n.box(a,.6,.38,.48,.5,1,.05),n.box(a,-1.28,.38,.48,.3,1,.05),n.box(a,.84,.38,0,.05,1,1),n.box("#dfe3e8",-1.55,.42,.56,.6,.92,.05),n.box(a,1.12,.24,0,.62,.62,1.02),n.a("box",a,1,1.03,0,.5,.62,.98,0,0,-.42),n.a("box","#26313e",1.13,1.02,0,.38,.42,.86,0,0,-.42),n.box("#26313e",.72,.86,0,.36,.36,1.04),n.box("#c4242b",-.3,.24,.515,2.3,.09,.02),n.box("#fff6cf",1.44,.42,.32,.03,.14,.18),n.box("#fff6cf",1.44,.42,-.32,.03,.14,.18),wt(n,[-.85,.95],.47,.24),n.box("#8b949c",-.4,.1,.72,1.1,.06,.42)}),Wn(Vl,Sn("trasa",1.7,.2,(n,a)=>Dn(n,"TRASPORTO ANIMALI",a/2,.1,.17,"#1c2b52",1.6)),-.35,1.395,.53);let zn=Ce(-35.9,3.72,44.9);ye(zn,n=>{let a="#9fb6c8";n.box(a,0,0,0,.6,.05,.42),n.box(a,0,.05,-.19,.6,.36,.04),n.box(a,-.28,.05,0,.04,.36,.42),n.box(a,0,.4,0,.62,.05,.44);for(let l=0;l<6;l++)n.box("#5b7183",-.24+l*.1,.05,.19,.025,.36,.025);n.box("#5b7183",0,.45,0,.26,.05,.06)});let Nf=Ce(.29,.05,-.19,zn);ye(Nf,n=>{for(let a=0;a<5;a++)n.box("#5b7183",0,0,.02+a*.09,.025,.35,.025);n.box("#5b7183",0,.16,.2,.03,.03,.4)});let Uf={c:"#3b8f5a",g:"#34435e",pe:"#f0c9a4",h:"#6b4426",lu:1,s:.85},no=je(n=>X(n,0,0,0,0,{...Uf,k:"por"})),io=Ce(0,-60,0);ye(io,n=>X(n,0,0,0,0,{...Uf,k:"gin"}));let so=Ce(48,3.8,-2.4);ye(so,n=>{n.box("#1a1d22",0,.2,0,3.1,6,.34),n.box("#3a3f46",0,.14,0,3.22,.14,.42),n.box("#3a3f46",0,6.12,0,3.22,.14,.42)});let Z3=En("12:00",2.8,5.6,0,3.2,.18,0,"#16324f","#9fc3e6",so,1),Ff=(()=>{let n=document.createElement("canvas");n.width=560,n.height=700;let a=n.getContext("2d");a.fillStyle="#fff",a.beginPath(),a.roundRect(0,0,560,700,40),a.fill(),a.fillStyle="#c44a00",a.beginPath(),a.roundRect(0,0,560,130,[40,40,0,0]),a.fill(),a.fillStyle="#fff",a.font='700 66px "Titillium Web",Arial',a.textAlign="center",a.fillText("IT-alert",280,88),a.fillStyle="#14253d",a.font='700 52px "Titillium Web",Arial',a.fillText("MESSAGGIO",280,225),a.fillText("DI ESEMPIO",280,285),a.font='400 42px "Titillium Web",Arial',["Leggi tutto il testo","e segui le indicazioni","delle autorità.","Avvisa chi ti è vicino."].forEach((p,y)=>a.fillText(p,280,380+y*62));let l=new Qi(n);l.colorSpace=un,l.anisotropy=8;let f=new dt(new Kn(2.6,3.25),new Wt({map:l,transparent:!0}));return f.position.set(0,3.1,.21),so.add(f),f})();ye(Y,n=>{n.cyl("#d5d9dd",48,3.5,-1,4.3,.26),[[46,.4,2.6,1],[47.2,1.3,3,0],[49.3,1.1,-2.8,1],[50.3,.1,-2.5,0]].forEach(([l,f,p,y],M)=>{X(n,l,3.72,f,p,{k:"av",lu:y,s:M===1?.8:1}),n.box("#111",l+i(p)*.36,3.72+.62,f+r(p)*.36,.1,.18,.03,p)}),X(n,48.2,3.72,1.9,.4,{c:"#d9d4c7",h:"#d8d8d8"})});let tm=[0,1,2].map(()=>{let n=new dt(new Cs(1,.02,8,48),new Wt({color:"#ffffff",transparent:!0}));return n.position.set(48,7,-2.5),Y.add(n),n});ye(Y,n=>{n.cyl("#c9b79a",-20,3.5,52,4.4,.25),n.in(-19.3,3.72+.17,52.34,h/2).in(0,0,0,0,1,-h/2),X(n,0,0,0,0,{c:"#2e86ab",g:"#34435e",fermo:1}),n.out().out(),n.in(-16.9,3.72,50.2,-.35),n.box("#e8ecf0",0,0,0,.6,2.3,.4),n.box("#0a8a43",0,1.15,.2,.52,.9,.06),n.box("#0a8a43",0,2.3,0,.9,.55,.3),n.out(),n.in(-23,3.72,50,.4),n.box("#8a5a36",0,.28,0,1.5,.08,.42),n.box("#8a5a36",0,.46,-.2,1.5,.28,.06),n.out(),X(n,-21.9,3.72,51.1,.9,{k:"tel",c:"#6a4c93",lu:1}),n.box("#6fc3ee",-22.4,3.72,52.9,.16,.16,.3)}),En("DAE",.8,.42,-16.85,6.28,50.38,-.35,"#0a8a43");let Of=Ce(-20,3.72,51.72);ye(Of,n=>{let a="#c0392b",l="#f0c9a4";n.a("cap","#34435e",-.11,.12,-.1,.08,.12,.08,h/2),n.a("cap","#34435e",.11,.12,-.1,.08,.12,.08,h/2)});let zf=Ce(0,.2,0,Of);ye(zf,n=>{let a="#f0c9a4",l="#c0392b";n.a("cyl",l,0,.24,.09,.17,.5,.12,.35);for(let f of[-1,1])n.a("cap",l,f*.11,.32,.42,.05,.1,.05,1.15,f*-.35);n.a("sph",a,0,.17,.62,.08,.07,.08),n.a("sph",a,0,.62,.24,.135,.15,.135),n.a("sph","#3a2a20",0,.68,.2,.148,.115,.145)});let Bf=je(n=>{X(n,0,0,0,0,{k:"cam",c:"#f2b134"}),n.box("#0a8a43",.3,.38,.12,.34,.28,.16),n.box("#fff",.3,.49,.21,.16,.05,.01),n.box("#fff",.3,.435,.21,.05,.16,.01)}),Gl=Ce(-19.2,3.72,53);Gl.rotation.y=-2.5,ye(Gl,n=>{X(n,0,0,0,0,{k:"gin",c:"#f2b134",pe:Ge[1],h:Ie[0]}),n.box("#0a8a43",-.45,0,.15,.34,.16,.28),n.box("#fff",-.45,.161,.15,.14,.01,.04),n.box("#fff",-.45,.161,.15,.04,.01,.14)}),ye(Y,n=>{for(let[l,f,p]of[[-51.8,-29.6,1],[-50.4,-31.2,.9],[-44.2,-31,1],[-52.6,-25.6,1.1],[-46.6,-31.6,1.1]]){n.in(l,ne(l,f)-.05,f,l,1.35*p),n.cyl("#6b4a30",0,0,0,.12,.8);for(let y=0;y<5;y++)n.a("con",["#2f5a34","#376840","#417748","#4a8350","#55905a"][y],0,.95+y*.46,0,.86-y*.15,.85,.86-y*.15,0,y,0,.16);n.out()}X(n,-50.7,8.02,-28.6,.9,{k:"sal",c:"#ff5a1f",h:"#8c8c8c"}),n.a("cyl","#6b4a30",-49.6,8.02+.14,-29.9,.16,1.5,.16,0,.4,h/2),n.cyl("#b98a52",-50,8.02,-28,.18,.16)});let kf=[];for(let n=0;n<5;n++){let a=je(p=>De(p,0,0,0,0,"cam",{e:"#ffffff"})),l=a.g,f=new dt(new ji(.5,2,16,1,!0),new Wt({color:"#fff3c0",transparent:!0,opacity:.13,side:xn,depthWrite:!1,blending:ss}));f.position.set(.2,.65,1.35),f.rotation.x=-h/2-.12,l.add(f),kf.push(a)}let nm=je(n=>Me(n,0,0,0,0,1.1,"#5a3a24")),Hl=Ce(-48,12.4,-27);ye(Hl,n=>{n.box("#2b2f38",0,0,0,.5,.18,.4);for(let a of[-1,1])for(let l of[-1,1])n.box("#444",a*.35,.08,l*.35,.5,.05,.06,a*l*-.78),n.cyl("#c9ced3",a*.52,.16,l*.52,.3,.02);n.a("sph","#ff7a1a",0,-.06,.1,.1,.1,.1)});let Vf=new dt(new ji(1.6,4.3,24,1,!0),new Wt({color:"#dff0ff",transparent:!0,opacity:.09,side:xn,depthWrite:!1,blending:ss}));Vf.position.y=-2.2,Hl.add(Vf),ye(Y,n=>{n.in(-26.4,7.02,-40.2),n.box("#b9aa92",0,-1.4,0,7.4,1.4,4.2),n.in(-1.9,0,0),ks(n,3.6,4.2,2.3,"#dfe7ee","#8b98a5",l=>{l.box("#5d6a77",0,.7,-1.2,2.8,.1,.9);for(let f of[-1.2,1.2])l.box("#5d6a77",f,0,-1.2,.1,.7,.7);for(let f of[-.9,0,.9])l.box("#1b2733",f,.8,-1.45,.7,.5,.06),l.box(f?"#7ec8f0":"#8cd19a",f,.84,-1.41,.62,.42,.02);l.box("#222",-1.15,.8,-1,.4,.2,.3),l.box("#222",.55,.8,-.95,.4,.2,.3),l.box("#3d7f4d",0,1.45,-2,2.2,.65,.04),De(l,-.6,0,-.4,h,"av"),De(l,.6,0,-.4,h,"tel")}),n.out(),n.in(1.8,0,0),n.box("#e9eef3",0,0,-2,3.8,2.3,.12),n.box("#e9eef3",1.84,0,0,.12,2.3,4.2),n.box("#aab4be",0,-.1,0,3.8,.1,4.2),n.box("#e9eef3",0,1.85,2.04,3.8,.45,.12),n.box("#ff7a1a",0,1.72,2.08,3.7,.14,.14),n.out(),n.box("#c9d2da",0,2.3,0,7.8,.22,4.6),n.box("#1746a2",0,2.5,2.1,7.8,.6,.2),n.box("#1746a2",0,2.5,-2.1,7.8,.6,.2);for(let l of[-3.8,3.8])n.box("#1746a2",l,2.5,0,.2,.6,4.4);for(let l=0;l<7;l++)n.cyl("#c0392b",-2.6,2.5+l*1.1,-1,.07-.004*l,.55),n.cyl("#fff",-2.6,3.05+l*1.1,-1,.07-.004*l,.55);for(let l of[7.4,8.6])n.box("#ddd",-2.6,l,-1,1.4,.05,.05),n.box("#ddd",-2.6,l,-1,.05,.05,1.4);n.out(),De(n,-29.8,7.02,-36.6,.7,"sal"),n.box("#8a5a36",-29,7.02,-35.2,1.1,.5,.5),n.box("#d3202a",-29.2,7.02+.5,-35.2,.4,.2,.3),De(n,-29,7.02,-35.9,0,"spa")}),En("PROTEZIONE CIVILE",5.6,.5,-26.4,9.82,-37.9,0,"#1746a2");let im=Rr(Ce(-24.6,7.06,-40)),sm=ls(Ce(-20.6,7.02,-39.5),"pc"),rm=[[-28.4,-37,-25.3,-38.4,"por","#d3202a"],[-27.4,-36.6,-24,-38.2,"cam"],[-28,-36,-21.6,-38.6,"por","#f2b134"],[-26.6,-35.8,-20,-38.1,"cam"]].map(([n,a,l,f,p,y],M)=>Object.assign(je(T=>De(T,0,0,0,0,p,{cas:y,e:"#ffffff"})),{x:n,z:a,a:l,c:f,i:M}));hn("sede",7.02,[[-23.2,-37.2,2,h],[-22.6,-36],[-29,-34.6,2,-.4],[-23.6,-35]],{...de,k:"por",cas:"#8b949c",e:0},3,1);let am=[0,1,2].map(()=>{let n=new dt(new Cs(1,.03,8,40),new Wt({color:"#ffffff",transparent:!0}));return n.position.set(-29,15.9,-41.2),Y.add(n),n}),Gf=new Z(46,1,n=>{n.x=15.2+x(-.8,.8),n.z=48.2+x(-.4,.6),n.y=5.6+x(0,.5),n.m=n.l=x(.35,.8),n.s=x(.5,1),n.r=1,n.b=.05,n.a=.6},(n,a)=>{n.y+=a*1.5;let l=n.l/n.m;n.a=.65*l,n.g=.12+.42*l,n.s*=1-a*.8}),Hf=new Z(70,0,n=>{let a=rt[14].q>.5;n.u=!a&&x()<.5?1:0,n.x=15.2+x(-.8,.8),n.z=49.4+x(-.6,.9),n.y=6.3,n.m=n.l=x(2,4),n.s=.8;let l=x(.18,.38);n.r=n.g=n.b=l},(n,a)=>{let l=1-n.l/n.m;n.u?(n.x+=a*1.3,n.y=c(7,n.y+a*.25),n.z+=a*.35,n.s=.8+l*1.5):(n.z+=a*1.1,n.y+=a*(l>.35?1.9:.25),n.s=.9+l*2.8),n.a=.42*S(0,.12,l)*(1-l)}),Wf=0,qf=[];{let n=new en({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#9fc3dd",emissiveIntensity:.25});for(let a=0;a<7;a++){let l=Ce(0,x(-20,-7),0);for(let f=0;f<6;f++){let p=new dt(Q.sph,n);p.position.set(x(-5,5),x(-.6,1),x(-2,2)),p.scale.set(x(2,4),x(1.1,2),x(1.6,2.6)),l.add(p)}l.userData=[a/7*e,x(76,92)],qf.push(l)}}let Wl={calore:["#f1cd88",3.7,"#ffe09a",.6],siccita:["#ecd09a",3.3,"#ffe6b0",.55],"incendio-casa":["#a7b0ba",1.9,"#f0ece6",.5],blackout:["#22335a",.4,"#9db4e8",.2],sostanze:["#c3cba6",2.3,"#f2f0d2",.5],dispersi:["#40557e",.75,"#a9bfe8",.3],x:["#8fc4e6",3.1,"#fff0d6",.55],allerta:["#8fc4e6",3,"#fff0d6",.55],temporale:["#6d8296",1.1,"#c9d8ea",.4],alluvione:["#9db8c9",2.5,"#eef2f4",.6],frana:["#9db3bd",2.1,"#f0e8da",.5],incendio:["#d9a57c",2.4,"#ffc58a",.45],neve:["#c3d7e8",2.2,"#f3f6ff",.65],ricovero:["#f0c49a",2.8,"#ffd6a0",.5],attesa:["#a9d3ec",3.1,"#fff0d6",.55]},cm=[["#8fc4e6",3.1],["#a9c3cf",2.4],["#9aa9b5",1.7],["#77889a",1.2]],Yt=null,$e=null,yi=N,Hs=0,on=1,cn=1,Xf=0,It={x:0,y:2,z:0,r:150,t:.35,p:1.07},Ze={x:0,y:1,z:0,r:150,t:.35,p:1.07},ms=0,ql=1;try{let n=localStorage.getItem("citta-lim");ms=n===null?matchMedia("(pointer:coarse)").matches&&innerWidth>=1500?1:0:+n}catch(n){}let ro=()=>on<=760&&!(cn<=520&&on>=600);addEventListener("resize",ao);let um=n=>/^(https|\/)/.test(n)?n:c0+n;s("leggi").onclick=()=>{Zf(s("leggi").getAttribute("aria-expanded")==="true"),$e&&(Ze.r=$e.cam[0]*xs($e)),s("corpo").scrollTop=0};let Xl=()=>{Zl(),document.body.classList.add("avvio"),s("avvio").hidden=!1,s("aTit").focus({preventScroll:!0})};s("bMenu").onclick=()=>{let n=Yt;if(n&&n.sq&&!n.finita)return nu();n&&uo(),Bn(),gn(null,0),Xl()};let Yl=()=>{s("avvio").hidden=!0,document.body.classList.remove("avvio")},Zl=()=>{let n=document.querySelector(".guida");n&&n.classList.remove("guida")},fm=["Verde","Gialla","Arancione","Rossa"],dm=["Verde: nessuna allerta. Non sono previsti fenomeni significativi, ma un temporale improvviso è possibile.","Gialla: criticità ordinaria. Sono possibili fenomeni localizzati, anche intensi.","Arancione: criticità moderata. I fenomeni possono essere diffusi e pericolosi.","Rossa: criticità elevata. Sono previsti fenomeni molto intensi, che possono causare gravi danni."],oo=[["Ingresso","La guardiania registra chi entra e chi esce. Mezzi e persone hanno passaggi separati.",-21.6,5,41,10,.12,1.12],["Segreteria","Qui ti registri all’arrivo e segnali medicine, allergie e altri bisogni.",-17.2,4.9,39.4,9,.1,1.1],["Infermeria","I soccorritori della Misericordia assistono chi si è fatto male o non sta bene.",-19.1,4.8,33.2,8.5,.1,1.08],["Bagni e docce","Stanno lontani dalla cucina e si puliscono più volte al giorno. Un bagno è accessibile a chi usa la carrozzina.",-25,4.8,33.4,9.5,.1,1.12],["Cucina e mensa","I volontari cucinano e servono i pasti. Si fa la fila e si mangia insieme.",-12.4,4.8,34,10.5,.05,1.06],["Tende","Ogni famiglia ha i suoi letti e le coperte per dormire.",-18,4.8,30,10.5,.05,1.02],["Area gioco","I bambini giocano con un volontario: anche questo aiuta a stare meglio.",-11.6,4.8,39.8,8.5,.1,1.05]],Dr=n=>gn(U[(($e?$e.k-1:-1)+n+rt.length)%rt.length]),gs=s("voce"),vs=0,Nr=0,Jf=innerWidth<=760?"Visita":"Visita guidata";s("bTour").textContent=Jf,gs.onended=()=>{qt.voce(0),s("ascolta").textContent="Ascolta",vs&&(Nr=setTimeout(Kl,2200))},s("ascolta").onclick=()=>{gs.paused?$f():(Bn(),$l())},s("bTour").onclick=()=>{if(vs){Bn(),$l();return}vs=1,s("bTour").setAttribute("aria-pressed",!0),s("bTour").textContent=innerWidth<=760?"Ferma":"Ferma visita",$e=null,Kl()};let Ql=n=>(...a)=>{Bn(),n(...a)};s("prec").onclick=Ql(()=>Dr(-1)),s("succ").onclick=Ql(()=>Dr(1)),s("chiudi").onclick=s("bCasa").onclick=Ql(()=>gn(null));let Kf=()=>{qt.ferma(yi?1:0),s("bPausa").textContent=yi?"Riprendi":"Pausa",s("bPausa").setAttribute("aria-pressed",yi)};s("bPausa").onclick=()=>{yi=!yi,Kf()},Kf();for(let n of["spilli","gruppi"])s(n).onclick=a=>{let l=a.target.closest("button");l&&(s("eChiudi").click(),Bn(),gn(rt[l.dataset.n]))};{let n=s("pSuoni"),a=s("bSuoni"),l=()=>{for(let y of n.querySelectorAll("[data-s]"))y.setAttribute("aria-checked",qt.on[y.dataset.s]);let p=qt.on.musica||qt.on.effetti;a.classList.toggle("muto",!p),a.setAttribute("aria-label",p?"Suoni accesi: scegli musica ed effetti":"Suoni spenti: scegli musica ed effetti")},f=p=>{n.hidden=!p,a.setAttribute("aria-expanded",p)};a.onclick=()=>f(n.hidden),n.onclick=p=>{let y=p.target.closest("[data-s]");y&&(qt.scegli(y.dataset.s,!qt.on[y.dataset.s]),l())},document.addEventListener("pointerdown",p=>{!n.hidden&&!s("mossa").contains(p.target)&&f(!1)}),n.onkeydown=a.onkeydown=p=>{p.key==="Escape"&&!n.hidden&&(f(!1),a.focus(),p.stopPropagation())},l()}document.addEventListener("click",n=>{let a=n.target.closest("button");a&&!a.closest(".risp,#azione,#mossa")&&qt.tocco()}),s("bLim").onclick=()=>{ms=ms?0:1;try{localStorage.setItem("citta-lim",ms)}catch(n){}ao()};let mm=document.documentElement;document.fullscreenEnabled||(s("bPieno").hidden=!0),s("bPieno").onclick=()=>{let n=document.fullscreenElement?document.exitFullscreen():mm.requestFullscreen();n&&n.catch&&n.catch(()=>{s("bPieno").hidden=!0})},document.addEventListener("fullscreenchange",()=>s("bPieno").textContent=document.fullscreenElement?"Esci da schermo intero":"Schermo intero");{let n=0,a={sx:()=>Ze.t-=.045,dx:()=>Ze.t+=.045,piu:()=>Xs(.975),meno:()=>Xs(1.026)},l=()=>{clearInterval(n),n=0};for(let f of s("mossa").querySelectorAll("[data-m]"))f.onpointerdown=()=>{l(),a[f.dataset.m](),n=setInterval(a[f.dataset.m],30)},f.onpointerup=f.onpointerleave=f.onpointercancel=l,f.oncontextmenu=p=>p.preventDefault(),f.onclick=p=>{if(p.detail===0)for(let y=0;y<5;y++)a[f.dataset.m]()};addEventListener("blur",l)}let Qf=n=>{n=[...n];for(let a=n.length-1;a>0;a--){let l=_(Math.random()*(a+1));[n[a],n[l]]=[n[l],n[a]]}return n},Vi=[["Rossa","#b3221b","#fff"],["Blu","#0b3a75","#fff"],["Verde","#11733a","#fff"],["Gialla","#ffd21f","#14253d"]],Ws={s:2,d:3,t:0},_s=n=>`<span class="sq" style="background:${Vi[n][1]};color:${Vi[n][2]}">${Vi[n][0]}</span>`,xm=n=>n===1?"1 punto":n+" punti",jl=0,qs=()=>{clearInterval(jl),jl=0},lo=n=>{let a=n?Ws.s*Ws.d:10;Yt={l:Qf(q3).slice(0,a),i:0,p:0,e:[],sq:n?Array(Ws.s).fill(0):null,t:n?Ws.t:0},jf()},iu=()=>{let n=Yt;s("gTab").innerHTML=n.sq.map((a,l)=>`<li class="${!n.finita&&l===n.chi?"ora":""}" style="--c:${Vi[l][1]};--k:${Vi[l][2]}"><span>${Vi[l][0]}</span><b>${a}</b></li>`).join("")},_m=n=>n.length?`<h3>Da ripassare</h3><ul class="lista rip">${n.map(a=>`<li><button type="button" data-n="${a.n}">${a.k}. ${a.t}</button></li>`).join("")}</ul>`:"",nd=()=>{s("gOpz").hidden=s("gSquadre").hidden=!1,s("gSolo").hidden=s("gApri").hidden=!0,s("gTit").textContent="Sfida a squadre"};s("bGioca").onclick=tu,s("aSquadre").onclick=()=>{tu(),nd()},s("aGioca").onclick=()=>{tu(),lo(0)},s("aEsplora").onclick=hm,s("gChiudi").onclick=nu,s("gioco").onclick=n=>{var p,y;let a=n.target.closest("button"),l=Yt;if(!a||!l)return;let f=a.dataset;if(f.k)td(+f.k);else if(f.c){Ws[f.c]=+f.v;for(let M of a.parentNode.children)M.setAttribute("aria-pressed",M===a)}else if(f.n){let M=rt[f.n];uo(),gn(M)}else(y=(p={gApri:nd,gSolo:()=>lo(0),gSquadre:()=>lo(1),gAvanti:()=>{l.i<l.l.length-1?(l.i++,jf()):ym()},gAncora:()=>lo(l.sq?1:0),gFine:()=>{uo(),Xl()},gResta:vm,gStop:()=>{qs(),s("gPunti").textContent="",a.remove(),s("gTit").focus({preventScroll:!0})}})[a.id])==null||y.call(p)};let Gi=s("scena"),bi=new Map,Ur=0,su=0,ru=0;Gi.onpointerdown=n=>{Gi.setPointerCapture(n.pointerId),bi.set(n.pointerId,[n.clientX,n.clientY]),ru=0,Ur=0},Gi.onpointermove=n=>{let a=bi.get(n.pointerId);if(!a)return;let l=n.clientX-a[0],f=n.clientY-a[1];if(ru+=o(l)+o(f),a[0]=n.clientX,a[1]=n.clientY,bi.size>1){let[p,y]=[...bi.values()],M=d(p[0]-y[0],p[1]-y[1]);Ur&&Xs(Ur/M),Ur=M,sd(l/2,f/2)}else n.buttons&2||n.shiftKey?sd(l,f):(Ze.t-=l*.0055,Ze.p=g(Ze.p-f*.0045,.25,1.5))};let id=n=>{bi.delete(n.pointerId),Ur=0};Gi.onpointerup=n=>{if(id(n),ru<8&&!bi.size){let a=performance.now();a-su<340?(bm(n),su=0):su=a}},Gi.onpointercancel=id,Gi.oncontextmenu=n=>n.preventDefault(),Gi.addEventListener("wheel",n=>{n.preventDefault(),Xs(v(g(n.deltaY,-90,90)*.0016))},{passive:!1});let Xs=n=>Ze.r=g(Ze.r*n,8,370);addEventListener("keydown",n=>{if(s("elenco").open||n.ctrlKey||n.metaKey||n.altKey||n.target.tagName==="INPUT")return;let a=n.key;if(Yt){a==="Escape"?nu():a==="PageDown"&&s("gAvanti")&&(n.preventDefault(),s("gAvanti").click());return}if(a==="PageDown"||a==="PageUp"){n.preventDefault(),Bn(),Dr(a==="PageDown"?1:-1);return}if(a==="Escape"&&$e)Bn(),gn(null);else if(a==="n"||a==="N")Bn(),Dr(1);else if(a==="p"||a==="P")Bn(),Dr(-1);else if(document.activeElement===Gi){if(a==="ArrowLeft")Ze.t-=.18;else if(a==="ArrowRight")Ze.t+=.18;else if(a==="ArrowUp")Ze.p=g(Ze.p-.1,.25,1.5);else if(a==="ArrowDown")Ze.p=g(Ze.p+.1,.25,1.5);else if(a==="+"||a==="=")Xs(.86);else if(a==="-")Xs(1.16);else return;n.preventDefault()}});let rd=()=>{let n=rt.find(a=>"#"+a.h===location.hash);n&&n!==$e&&gn(n,0)};addEventListener("hashchange",rd);let au=new ot,ou=new ot,ad=0,ho=0,cu=0,Mm={neve:1,112:1,sede:1},lu=0,uu=0,cd=0,ld=0;for(let n of["pointerdown","wheel","keydown"])addEventListener(n,()=>ld=performance.now(),{passive:!0});let ud=[...s("spilli").children],fu=0,dd=1;if(ao(),Object.assign(It,{r:Ze.r*(N?1:1.35),t:N?Ze.t:Ze.t-.7}),N)for(let n=0;n<60;n++)fo(.05);else for(let n=0;n<60;n++)fo(.05);s("attesa").hidden=!0,window.cittaPronta=1,rd(),$e||Xl(),self.__prova?self.P={Z:rt,C:It,D:Ze,vai:n=>gn(n===null?null:rt[n]),avanza:n=>{for(let a=0;a<n*20;a++)fo(.05),od(.05);ie.shadowMap.needsUpdate=!0,fd(),hu(),hd()},attiva:(n,a)=>co(rt[n],a),info:()=>ie.info.render,suoni:qt.prova}:requestAnimationFrame(pd)}})();
