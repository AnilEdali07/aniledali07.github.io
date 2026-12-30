(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zc=0,ol=1,jc=2;var Qr=1,$c=2,wn=3,rn=0,Mt=1,zt=2,an=0,_i=1,ll=2,cl=3,ul=4,Jc=5,$n=100,Qc=101,eu=102,tu=103,nu=104,iu=200,ru=201,su=202,au=203,Hs=204,Ws=205,ou=206,lu=207,cu=208,uu=209,du=210,hu=211,fu=212,pu=213,mu=214,fa=0,pa=1,ma=2,bi=3,ga=4,xa=5,ya=6,va=7,es=0,gu=1,xu=2,Bn=0,yu=1,vu=2,_u=3,_a=4,bu=5,Mu=6,Su=7;var dl=300,Ei=301,ki=302,ba=303,Ma=304,ts=306,Xs=1e3,yn=1001,Ys=1002,Ht=1003,Au=1004;var ns=1005;var jt=1006,Sa=1007;var ai=1008;var fn=1009,hl=1010,fl=1011,ar=1012,Aa=1013,oi=1014,pn=1015,Ci=1016,wa=1017,Ta=1018,or=1020,pl=35902,ml=35899,gl=1021,xl=1022,on=1023,$i=1026,lr=1027,Ea=1028,ka=1029,Ca=1030,Ra=1031;var Pa=1033,is=33776,rs=33777,ss=33778,as=33779,Ia=35840,Da=35841,La=35842,Na=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37808,za=37809,Va=37810,Ga=37811,Ha=37812,Wa=37813,Xa=37814,Ya=37815,qa=37816,Ka=37817,Za=37818,ja=37819,$a=37820,Ja=37821,Qa=36492,eo=36494,to=36495,no=36283,io=36284,ro=36285,so=36286;var Rr=2300,qs=2301,Gs=2302,Qo=2400,el=2401,tl=2402;var wu=3200,Tu=3201;var os=0,Eu=1,zn="",Ft="srgb",Mi="srgb-linear",Pr="linear",ot="srgb";var yi=7680,ls=7681;var yl=34055,vl=34056;var _l=517;var Ir=519,ku=512,Cu=513,Ru=514,bl=515,Pu=516,Iu=517,Du=518,Lu=519,nl=35044,Ml=35048;var Sl="300 es",dn=2e3,Dr=2001;function Al(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){let i=Lr("canvas");return i.style.display="block",i}var Sc={},Ji=null;function wl(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function Fe(...i){let e="THREE."+i.shift();Ji?Ji("warn",e,...i):console.warn(e,...i)}function $e(...i){let e="THREE."+i.shift();Ji?Ji("error",e,...i):console.error(e,...i)}function Qi(...i){let e=i.join(" ");e in Sc||(Sc[e]=!0,Fe(...i))}function Uu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var _n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ac=1234567,kr=Math.PI/180,er=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function Oh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Bh(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function zh(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function Vh(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function Gh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xh(i,e){return i+Math.random()*(e-i)}function Yh(i){return i*(.5-Math.random())}function qh(i){i!==void 0&&(Ac=i);let e=Ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kh(i){return i*kr}function Zh(i){return i*er}function jh(i){return(i&i-1)===0&&i!==0}function $h(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qh(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),d=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*d,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cs={DEG2RAD:kr,RAD2DEG:er,generateUUID:cr,clamp:Ke,euclideanModulo:Tl,mapLinear:Oh,inverseLerp:Bh,lerp:Cr,damp:zh,pingpong:Vh,smoothstep:Gh,smootherstep:Hh,randInt:Wh,randFloat:Xh,randFloatSpread:Yh,seededRandom:qh,degToRad:Kh,radToDeg:Zh,isPowerOfTwo:jh,ceilPowerOfTwo:$h,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:Qh,normalize:Ut,denormalize:Zi},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],h=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==g){let m=l*h+c*f+d*g+u*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+x*o}else{l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+x*o;let M=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=M,c*=M,d*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-o*f,e[t+2]=c*g+d*f+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),u=o(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new F,wc=new sn,Ge=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],M=r[1],b=r[4],k=r[7],E=r[2],w=r[5],C=r[8];return s[0]=a*x+o*M+l*E,s[3]=a*m+o*b+l*w,s[6]=a*p+o*k+l*C,s[1]=c*x+d*M+u*E,s[4]=c*m+d*b+u*w,s[7]=c*p+d*k+u*C,s[2]=h*x+f*M+g*E,s[5]=h*m+f*b+g*w,s[8]=h*p+f*k+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*s,f=c*s-a*l,g=t*u+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-d*n)*x,e[2]=(o*n-r*a)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new Ge,Tc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?Pr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Qi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Qi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var tt=ef();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,Ks=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Lr("canvas")),Ui.width=e.width,Ui.height=e.height;let r=Ui.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Un(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tf=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Io(r[a].image)):s.push(Io(r[a]))}else s=Io(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ks.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var nf=0,Do=new F,Bt=class i extends _n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,r=yn,s=jt,a=ai,o=on,l=fn,c=i.DEFAULT_ANISOTROPY,d=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=cr(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=dl;Bt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,k=(f+1)/2,E=(p+1)/2,w=(d+h)/4,C=(u+x)/4,D=(g+m)/4;return b>k&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=C/n):k>E?k<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(k),n=w/r,s=D/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=D/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(h-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zs=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Bt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Zs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var js=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(s,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),As.subVectors(this.max,br),Fi.subVectors(e.a,br),Oi.subVectors(e.b,br),Bi.subVectors(e.c,br),Xn.subVectors(Oi,Fi),Yn.subVectors(Bi,Oi),pi.subVectors(Fi,Bi);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-pi.z,pi.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,pi.z,0,-pi.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-pi.y,pi.x,0];return!Lo(t,Fi,Oi,Bi,As)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Fi,Oi,Bi,As))?!1:(ws.crossVectors(Xn,Yn),t=[ws.x,ws.y,ws.z],Lo(t,Fi,Oi,Bi,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new F,new F,new F,new F,new F,new F,new F,new F],ln=new F,Ss=new Dt,Fi=new F,Oi=new F,Bi=new F,Xn=new F,Yn=new F,pi=new F,br=new F,As=new F,ws=new F,mi=new F;function Lo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){mi.fromArray(i,s);let o=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),d=n.dot(mi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var rf=new Dt,Mr=new F,No=new F,Jn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Mr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(No)),this.expandByPoint(Mr.copy(e.center).sub(No))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},In=new F,Uo=new F,Ts=new F,qn=new F,Fo=new F,Es=new F,Oo=new F,Si=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Uo.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Uo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ts),o=qn.dot(this.direction),l=-qn.dot(Ts),c=qn.lengthSq(),d=Math.abs(1-a*a),u,h,f,g;if(d>0)if(u=a*l-o,h=a*o-l,g=s*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Uo).addScaledVector(Ts,h),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){Fo.subVectors(t,e),Es.subVectors(n,e),Oo.crossVectors(Fo,Es);let a=this.direction.dot(Oo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let l=o*this.direction.dot(Es.crossVectors(qn,Es));if(l<0)return null;let c=o*this.direction.dot(Fo.cross(qn));if(c<0||l+c>a)return null;let d=-o*qn.dot(Oo);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,a,o,l,c,d,u,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,u,h,f,g,x,m)}set(e,t,n,r,s,a,o,l,c,d,u,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*d,f=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,f=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=a*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,af)}lookAt(e,t,n){let r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Kn.crossVectors(n,Kt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Kn.crossVectors(n,Kt)),Kn.normalize(),ks.crossVectors(Kt,Kn),r[0]=Kn.x,r[4]=ks.x,r[8]=Kt.x,r[1]=Kn.y,r[5]=ks.y,r[9]=Kt.y,r[2]=Kn.z,r[6]=ks.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],b=n[7],k=n[11],E=n[15],w=r[0],C=r[4],D=r[8],_=r[12],y=r[1],R=r[5],N=r[9],G=r[13],W=r[2],H=r[6],Y=r[10],ne=r[14],X=r[3],re=r[7],K=r[11],he=r[15];return s[0]=a*w+o*y+l*W+c*X,s[4]=a*C+o*R+l*H+c*re,s[8]=a*D+o*N+l*Y+c*K,s[12]=a*_+o*G+l*ne+c*he,s[1]=d*w+u*y+h*W+f*X,s[5]=d*C+u*R+h*H+f*re,s[9]=d*D+u*N+h*Y+f*K,s[13]=d*_+u*G+h*ne+f*he,s[2]=g*w+x*y+m*W+p*X,s[6]=g*C+x*R+m*H+p*re,s[10]=g*D+x*N+m*Y+p*K,s[14]=g*_+x*G+m*ne+p*he,s[3]=M*w+b*y+k*W+E*X,s[7]=M*C+b*R+k*H+E*re,s[11]=M*D+b*N+k*Y+E*K,s[15]=M*_+b*G+k*ne+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*h+n*c*h+r*o*f-n*l*f)+x*(+t*l*f-t*c*h+s*a*h-r*a*f+r*c*d-s*l*d)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*d-n*c*d)+p*(-r*o*d-t*l*u+t*o*h+r*a*u-n*a*h+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*c-x*h*c+x*l*f-o*m*f-u*l*p+o*h*p,b=g*h*c-d*m*c-g*l*f+a*m*f+d*l*p-a*h*p,k=d*x*c-g*u*c+g*o*f-a*x*f-d*o*p+a*u*p,E=g*u*l-d*x*l-g*o*h+a*x*h+d*o*m-a*u*m,w=t*M+n*b+r*k+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=M*C,e[1]=(x*h*s-u*m*s-x*r*f+n*m*f+u*r*p-n*h*p)*C,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*C,e[3]=(u*l*s-o*h*s-u*r*c+n*h*c+o*r*f-n*l*f)*C,e[4]=b*C,e[5]=(d*m*s-g*h*s+g*r*f-t*m*f-d*r*p+t*h*p)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*C,e[7]=(a*h*s-d*l*s+d*r*c-t*h*c-a*r*f+t*l*f)*C,e[8]=k*C,e[9]=(g*u*s-d*x*s-g*n*f+t*x*f+d*n*p-t*u*p)*C,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*C,e[11]=(d*o*s-a*u*s-d*n*c+t*u*c+a*n*f-t*o*f)*C,e[12]=E*C,e[13]=(d*x*r-g*u*r+g*n*h-t*x*h-d*n*m+t*u*m)*C,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*C,e[15]=(a*u*r-d*o*r+d*n*l-t*u*l-a*n*h+t*o*h)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,u=o+o,h=s*c,f=s*d,g=s*u,x=a*d,m=a*u,p=o*u,M=l*c,b=l*d,k=l*u,E=n.x,w=n.y,C=n.z;return r[0]=(1-(x+p))*E,r[1]=(f+k)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(f-k)*w,r[5]=(1-(h+p))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(g+b)*C,r[9]=(m-M)*C,r[10]=(1-(h+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=zi.set(r[0],r[1],r[2]).length(),a=zi.set(r[4],r[5],r[6]).length(),o=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);let c=1/s,d=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=d,cn.elements[5]*=d,cn.elements[6]*=d,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=dn,l=!1){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===dn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Dr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=dn,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===dn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Dr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new F,cn=new je,sf=new F(0,0,0),af=new F(1,1,1),Kn=new F,ks=new F,Kt=new F,kc=new je,Cc=new sn,$t=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},of=0,Rc=new F,Vi=new sn,Dn=new je,Cs=new F,Sr=new F,lf=new F,cf=new sn,Pc=new F(1,0,0),Ic=new F(0,1,0),Dc=new F(0,0,1),Lc={type:"added"},uf={type:"removed"},Gi={type:"childadded",child:null},Bo={type:"childremoved",child:null},kt=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new $t,n=new sn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Ge}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cs.copy(e):Cs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Sr,Cs,this.up):Dn.lookAt(Cs,Sr,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new F,Ln=new F,zo=new F,Nn=new F,Hi=new F,Wi=new F,Nc=new F,Vo=new F,Go=new F,Ho=new F,Wo=new at,Xo=new at,Yo=new at,xn=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),un.subVectors(e,t),r.cross(un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){un.subVectors(r,t),Ln.subVectors(n,t),zo.subVectors(e,t);let a=un.dot(un),o=un.dot(Ln),l=un.dot(zo),c=Ln.dot(Ln),d=Ln.dot(zo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(c*l-o*d)*h,g=(a*d-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Wo.setScalar(0),Xo.setScalar(0),Yo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wo,s.x),a.addScaledVector(Xo,s.y),a.addScaledVector(Yo,s.z),a}static isFrontFacing(e,t,n,r){return un.subVectors(n,t),Ln.subVectors(e,t),un.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Hi.subVectors(r,n),Wi.subVectors(s,n),Vo.subVectors(e,n);let l=Hi.dot(Vo),c=Wi.dot(Vo);if(l<=0&&c<=0)return t.copy(n);Go.subVectors(e,r);let d=Hi.dot(Go),u=Wi.dot(Go);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Hi,a);Ho.subVectors(e,s);let f=Hi.dot(Ho),g=Wi.dot(Ho);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wi,o);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Nc.subVectors(s,r),o=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(Nc,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Tl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=qo(a,s,e+1/3),this.g=qo(a,s,e),this.b=qo(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.workingToColorSpace(Pt.copy(this),e),Math.round(Ke(Pt.r*255,0,255))*65536+Math.round(Ke(Pt.g*255,0,255))*256+Math.round(Ke(Pt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Ft){tt.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Rs);let n=Cr(Zn.h,Rs.h,t),r=Cr(Zn.s,Rs.s,t),s=Cr(Zn.l,Rs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Be;Be.NAMES=Fu;var df=0,Mn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=_i,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hs,this.blendDst=Ws,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ir,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ir&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=es,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new F,Ps=new Ce,hf=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var Ur=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vn=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},ff=0,nn=new je,Ko=new kt,Xi=new F,Zt=new Dt,Ar=new Dt,Tt=new F,Jt=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Al(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Zt.min,Ar.min),Zt.expandByPoint(Tt),Tt.addVectors(Zt.max,Ar.max),Zt.expandByPoint(Tt)):(Zt.expandByPoint(Ar.min),Zt.expandByPoint(Ar.max))}Zt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Tt.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Tt.add(Xi)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let c=new F,d=new F,u=new F,h=new Ce,f=new Ce,g=new Ce,x=new F,m=new F;function p(D,_,y){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),h.fromBufferAttribute(s,D),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,y),d.sub(c),u.sub(c),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),o[D].add(x),o[_].add(x),o[y].add(x),l[D].add(m),l[_].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,_=M.length;D<_;++D){let y=M[D],R=y.start,N=y.count;for(let G=R,W=R+N;G<W;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let b=new F,k=new F,E=new F,w=new F;function C(D){E.fromBufferAttribute(r,D),w.copy(E);let _=o[D];b.copy(_),b.sub(E.multiplyScalar(E.dot(_))).normalize(),k.crossVectors(w,_);let R=k.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,_=M.length;D<_;++D){let y=M[D],R=y.start,N=y.count;for(let G=R,W=R+N;G<W;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,d=new F,u=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new Et(h,d,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new je,gi=new Si,Is=new Jn,Fc=new F,Ds=new F,Ls=new F,Ns=new F,Zo=new F,Us=new F,Oc=new F,Fs=new F,ft=class extends kt{constructor(e=new Jt,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=o[l],u=s[l];d!==0&&(Zo.fromBufferAttribute(u,e),a?Us.addScaledVector(Zo,d):Us.addScaledVector(Zo.sub(t),d))}t.add(Us)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(Is.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Is,Fc)===null||gi.origin.distanceToSquared(Fc)>(e.far-e.near)**2))&&(Uc.copy(s).invert(),gi.copy(e.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let k=M,E=b;k<E;k+=3){let w=o.getX(k),C=o.getX(k+1),D=o.getX(k+2);r=Os(this,p,e,n,c,d,u,w,C,D),r&&(r.faceIndex=Math.floor(k/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),k=o.getX(m+2);r=Os(this,a,e,n,c,d,u,M,b,k),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let k=M,E=b;k<E;k+=3){let w=k,C=k+1,D=k+2;r=Os(this,p,e,n,c,d,u,w,C,D),r&&(r.faceIndex=Math.floor(k/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,b=m+1,k=m+2;r=Os(this,a,e,n,c,d,u,M,b,k),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function pf(i,e,t,n,r,s,a,o){let l;if(e.side===Mt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===rn,o),l===null)return null;Fs.copy(o),Fs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fs);return c<t.near||c>t.far?null:{distance:c,point:Fs.clone(),object:i}}function Os(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ds),i.getVertexPosition(l,Ls),i.getVertexPosition(c,Ns);let d=pf(i,e,t,n,Ds,Ls,Ns,Oc);if(d){let u=new F;xn.getBarycoord(Oc,Ds,Ls,Ns,u),r&&(d.uv=xn.getInterpolatedAttribute(r,o,l,c,u,new Ce)),s&&(d.uv1=xn.getInterpolatedAttribute(s,o,l,c,u,new Ce)),a&&(d.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};xn.getNormal(Ds,Ls,Ns,h.normal),d.face=h,d.barycoord=u}return d}var Qn=class i extends Jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(d,3)),this.setAttribute("uv",new vn(u,2));function g(x,m,p,M,b,k,E,w,C,D,_){let y=k/C,R=E/D,N=k/2,G=E/2,W=w/2,H=C+1,Y=D+1,ne=0,X=0,re=new F;for(let K=0;K<Y;K++){let he=K*R-G;for(let pe=0;pe<H;pe++){let ge=pe*y-N;re[x]=ge*M,re[m]=he*b,re[p]=W,c.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=w>0?1:-1,d.push(re.x,re.y,re.z),u.push(pe/C),u.push(1-K/D),ne+=1}}for(let K=0;K<D;K++)for(let he=0;he<C;he++){let pe=h+he+H*K,ge=h+he+H*(K+1),Ee=h+(he+1)+H*(K+1),ze=h+(he+1)+H*K;l.push(pe,ge,ze),l.push(ge,Ee,ze),X+=6}o.addGroup(f,X,_),f+=X,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ri(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Lt(i){let e={};for(let t=0;t<i.length;t++){let n=Ri(i[t]);for(let r in n)e[r]=n[r]}return e}function mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Ou={clone:Ri,merge:Lt},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ri(e.uniforms),this.uniformsGroups=mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new F,Bc=new Ce,zc=new Ce,Ot=class extends Or{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,zc),t.subVectors(zc,Bc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=-90,qi=1,$s=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(Yi,qi,e,t);r.layers=this.layers,this.add(r);let s=new Ot(Yi,qi,e,t);s.layers=this.layers,this.add(s);let a=new Ot(Yi,qi,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Yi,qi,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Yi,qi,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Yi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends Bt{constructor(e=[],t=Ei,n,r,s,a,o,l,c,d){super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Js=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Br(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qn(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:an});s.uniforms.tEquirect.value=t;let a=new ft(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=jt),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},vi=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yf={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var hn=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zr=class extends Bt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ht,d=Ht,u,h){super(null,a,o,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Et{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new je,Vc=new je,Bs=[],Gc=new Dt,vf=new je,wr=new ft,Tr=new Jn,Sn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Gc.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Tr.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ki),Vc.multiplyMatrices(n,Ki),wr.matrixWorld=Vc,wr.raycast(e,Bs);for(let a=0,o=Bs.length;a<o;a++){let l=Bs[a];l.instanceId=s,l.object=this,t.push(l)}Bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(r*this.count),r,this.count,Ea,pn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jo=new F,_f=new F,bf=new Ge,It=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jo.subVectors(n,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bf.getNormalMatrix(e),r=this.coplanarPoint(jo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Jn,Mf=new Ce(.5,.5),zs=new F,rr=class{constructor(e=new It,t=new It,n=new It,r=new It,s=new It,a=new It){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],b=s[13],k=s[14],E=s[15];if(r[0].setComponents(c-a,f-d,p-g,E-M).normalize(),r[1].setComponents(c+a,f+d,p+g,E+M).normalize(),r[2].setComponents(c+o,f+u,p+x,E+b).normalize(),r[3].setComponents(c-o,f-u,p-x,E-b).normalize(),n)r[4].setComponents(l,h,m,k).normalize(),r[5].setComponents(c-l,f-h,p-m,E-k).normalize();else if(r[4].setComponents(c-l,f-h,p-m,E-k).normalize(),t===dn)r[5].setComponents(c+l,f+h,p+m,E+k).normalize();else if(t===Dr)r[5].setComponents(l,h,m,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Mf.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zs.x=r.normal.x>0?e.max.x:e.min.x,zs.y=r.normal.y>0?e.max.y:e.min.y,zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends Bt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends Bt{constructor(e,t,n=oi,r,s,a,o=Ht,l=Ht,c,d=$i,u=1){if(d!==$i&&d!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let d=n[r],h=n[r+1]-d,f=(a-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ce:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,l=new je;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ke(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ke(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Hc(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}var Xr=class extends Qs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Hc(o,l.x,c.x,d.x,u.x),Hc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}};var ei=class i extends Jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,u=e/o,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){let M=p*h-a;for(let b=0;b<c;b++){let k=b*u-s;g.push(k,-M,0),x.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,k=M+c*(p+1),E=M+1+c*(p+1),w=M+1+c*p;f.push(b,k,w),f.push(k,E,w)}this.setIndex(f),this.setAttribute("position",new vn(g,3)),this.setAttribute("normal",new vn(x,3)),this.setAttribute("uv",new vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ti=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ai=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=es,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yr=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=os,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=es,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ea=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},na=class extends wi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case el:s=e,o=2*t-n;break;case tl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case el:a=e,l=2*n-t;break;case tl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,M=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,k=f*m-f*x;for(let E=0;E!==o;++E)s[E]=p*a[d+E]+M*a[c+E]+b*a[l+E]+k*a[u+E];return s}},ia=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(r-t),u=1-d;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*d;return s}},ra=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Gs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Gs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Sf(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gs,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=qs;var ni=class extends Qt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Rr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};sa.prototype.ValueTypeName="color";var aa=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};aa.prototype.ValueTypeName="number";var oa=class extends wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let d=c+o;c!==d;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},qr=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Qt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Rr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new ca,ua=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends Ti{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$o=new je,Wc=new F,Xc=new F,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yc=new je,Er=new F,Jo=new F,il=class extends da{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Er.setFromMatrixPosition(e.matrixWorld),n.position.copy(Er),Jo.copy(n.position),Jo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jo),n.updateMatrixWorld(),r.makeTranslation(-Er.x,-Er.y,-Er.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}},Zr=class extends Ti{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},On=class extends Or{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rl=class extends da{constructor(){super(new On(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},An=class extends Ti{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jr=class extends Ti{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ha=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kl="\\[\\]\\.:\\/",Af=new RegExp("["+kl+"]","g"),Cl="[^"+kl+"]",wf="[^"+kl.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Ef=/(WCOD+)?/.source.replace("WCOD",wf),kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),Rf=new RegExp("^"+Tf+Ef+kf+Cf+"$"),Pf=["material","materials","bones","map"],sl=class{constructor(e,t,n){let r=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Pf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=sl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var qc=new je,$r=class{constructor(e,t,n=0,r=1/0){this.ray=new Si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(e,t=!0,n=[]){return al(e,this,n,t),n.sort(Kc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)al(e[r],this,n,t);return n.sort(Kc),n}};function Kc(i,e){return i.distance-e.distance}function al(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)al(s[a],e,t,!0)}}var sr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jr=class extends _n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Fe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Rl(i,e,t,n){let r=If(n);switch(t){case gl:return i*e;case Ea:return i*e/r.components*r.byteLength;case ka:return i*e/r.components*r.byteLength;case Ca:return i*e*2/r.components*r.byteLength;case Ra:return i*e*2/r.components*r.byteLength;case xl:return i*e*3/r.components*r.byteLength;case on:return i*e*4/r.components*r.byteLength;case Pa:return i*e*4/r.components*r.byteLength;case is:case rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ss:case as:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function If(i){switch(i){case fn:case hl:return{byteLength:1,components:1};case ar:case fl:case Ci:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case oi:case Aa:case pn:return{byteLength:4,components:1};case pl:case ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Lf(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Lp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Nf,alphahash_pars_fragment:Uf,alphamap_fragment:Ff,alphamap_pars_fragment:Of,alphatest_fragment:Bf,alphatest_pars_fragment:zf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:Yf,bsdfs:qf,iridescence_fragment:Kf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Qf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:rp,cube_uv_reflection_fragment:sp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:hp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:vp,fog_fragment:_p,fog_pars_fragment:bp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:kp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Dp,lights_fragment_begin:Lp,lights_fragment_maps:Np,lights_fragment_end:Up,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:qp,morphcolor_vertex:Kp,morphnormal_vertex:Zp,morphtarget_pars_vertex:jp,morphtarget_vertex:$p,normal_fragment_begin:Jp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:hm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:ym,shadowmask_pars_fragment:vm,skinbase_vertex:_m,skinning_pars_vertex:bm,skinning_vertex:Mm,skinnormal_vertex:Sm,specularmap_fragment:Am,specularmap_pars_fragment:wm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Em,transmission_fragment:km,transmission_pars_fragment:Cm,uv_pars_fragment:Rm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Dm,background_vert:Lm,background_frag:Nm,backgroundCube_vert:Um,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:Ym,linedashed_frag:qm,meshbasic_vert:Km,meshbasic_frag:Zm,meshlambert_vert:jm,meshlambert_frag:$m,meshmatcap_vert:Jm,meshmatcap_frag:Qm,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:r0,meshphysical_frag:s0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:u0,shadow_frag:d0,sprite_vert:h0,sprite_frag:f0},me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Tn={basic:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Lt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Lt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Lt([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Lt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Lt([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Lt([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Lt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Lt([me.lights,me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Tn.physical={uniforms:Lt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ao={r:0,b:0,g:0},Pi=new $t,p0=new je;function m0(i,e,t,n,r,s,a){let o=new Be(0),l=s===!0?0:1,c,d,u=null,h=0,f=null;function g(b){let k=b.isScene===!0?b.background:null;return k&&k.isTexture&&(k=(b.backgroundBlurriness>0?t:e).get(k)),k}function x(b){let k=!1,E=g(b);E===null?p(o,l):E&&E.isColor&&(p(E,1),k=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||k)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,k){let E=g(k);E&&(E.isCubeTexture||E.mapping===ts)?(d===void 0&&(d=new ft(new Qn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ri(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Pi.copy(k.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Pi)),d.material.toneMapped=tt.getTransfer(E.colorSpace)!==ot,(u!==E||h!==E.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=E,h=E.version,f=i.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ft(new ei(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ri(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,c.material.toneMapped=tt.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,k){b.getRGB(ao,El(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,k,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,k=1){o.set(b),l=k,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:m,dispose:M}}function g0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(y,R,N,G,W){let H=!1,Y=u(G,N,R);s!==Y&&(s=Y,c(s.object)),H=f(y,G,N,W),H&&g(y,G,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,k(y,R,N,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,R,N){let G=N.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let H=W[R.id];H===void 0&&(H={},W[R.id]=H);let Y=H[G];return Y===void 0&&(Y=h(l()),H[G]=Y),Y}function h(y){let R=[],N=[],G=[];for(let W=0;W<t;W++)R[W]=0,N[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,R,N,G){let W=s.attributes,H=R.attributes,Y=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let K=W[X],he=H[X];if(he===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),K===void 0||K.attribute!==he||he&&K.data!==he.data)return!0;Y++}return s.attributesNum!==Y||s.index!==G}function g(y,R,N,G){let W={},H=R.attributes,Y=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let K=H[X];K===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let he={};he.attribute=K,K&&K.data&&(he.data=K.data),W[X]=he,Y++}s.attributes=W,s.attributesNum=Y,s.index=G}function x(){let y=s.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let N=s.newAttributes,G=s.enabledAttributes,W=s.attributeDivisors;N[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),W[y]!==R&&(i.vertexAttribDivisor(y,R),W[y]=R)}function M(){let y=s.newAttributes,R=s.enabledAttributes;for(let N=0,G=R.length;N<G;N++)R[N]!==y[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function b(y,R,N,G,W,H,Y){Y===!0?i.vertexAttribIPointer(y,R,N,W,H):i.vertexAttribPointer(y,R,N,G,W,H)}function k(y,R,N,G){x();let W=G.attributes,H=N.getAttributes(),Y=R.defaultAttributeValues;for(let ne in H){let X=H[ne];if(X.location>=0){let re=W[ne];if(re===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),re!==void 0){let K=re.normalized,he=re.itemSize,pe=e.get(re);if(pe===void 0)continue;let ge=pe.buffer,Ee=pe.type,ze=pe.bytesPerElement,Q=Ee===i.INT||Ee===i.UNSIGNED_INT||re.gpuType===Aa;if(re.isInterleavedBufferAttribute){let ee=re.data,ue=ee.stride,De=re.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye,ee.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ye=0;ye<X.locationSize;ye++)b(X.location+ye,he/X.locationSize,Ee,K,ue*ze,(De+he/X.locationSize*ye)*ze,Q)}else{if(re.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)p(X.location+ee,re.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ee=0;ee<X.locationSize;ee++)b(X.location+ee,he/X.locationSize,Ee,K,he*ze,he/X.locationSize*ee*ze,Q)}}else if(Y!==void 0){let K=Y[ne];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(X.location,K);break;case 3:i.vertexAttrib3fv(X.location,K);break;case 4:i.vertexAttrib4fv(X.location,K);break;default:i.vertexAttrib1fv(X.location,K)}}}}M()}function E(){D();for(let y in n){let R=n[y];for(let N in R){let G=R[N];for(let W in G)d(G[W].object),delete G[W];delete R[N]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let N in R){let G=R[N];for(let W in G)d(G[W].object),delete G[W];delete R[N]}delete n[y.id]}function C(y){for(let R in n){let N=n[R];if(N[y.id]===void 0)continue;let G=N[y.id];for(let W in G)d(G[W].object),delete G[W];delete N[y.id]}}function D(){_(),a=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function x0(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,n,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function y0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==on&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Fe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),k=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:k,vertexTextures:E,maxSamples:w}}function v0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new It,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let M=s?0:n,b=M*4,k=p.clippingState||null;l.value=k,k=d(g,h,b,f);for(let E=0;E!==b;++E)k[E]=t[E];p.clippingState=k,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,k=f;b!==x;++b,k+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(m,k),m[k+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _0(i){let e=new WeakMap;function t(a,o){return o===ba?a.mapping=Ei:o===Ma&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ba||o===Ma)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Js(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var li=4,zu=[.125,.215,.35,.446,.526,.582],Di=20,b0=256,us=new On,Vu=new Be,Pl=null,Il=0,Dl=0,Ll=!1,M0=new F,hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=M0}=s;Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pl,Il,Dl),this._renderer.xr.enabled=Ll,e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Ci,format:on,colorSpace:Mi,depthBuffer:!1},r=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=S0(s)),this._blurMaterial=w0(s,e,t),this._ggxMaterial=A0(s,e,t)}return r}_compileMaterial(e){let t=new ft(new Jt,e);this._renderer.compile(t,us)}_sceneToCubeUV(e,t,n,r,s){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Vu),u.toneMapping=Bn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Qn,new Fn({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Vu),p=!0);for(let b=0;b<6;b++){let k=b%3;k===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[b],s.y,s.z)):k===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[b]));let E=this._cubeSize;ur(r,k*E,b>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(x,l),u.render(e,l)}u.toneMapping=f,u.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ei||e.mapping===ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ur(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,us)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=.05+c*.95,f=u*h,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-li?n-g+li:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ur(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(o,us),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ur(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(o,us)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");let d=3,u=this._lodMeshes[r];u.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Di-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):Di;m>Di&&Fe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let p=[],M=0;for(let C=0;C<Di;++C){let D=C/x,_=Math.exp(-D*D/2);p.push(_),C===0?M+=_:C<m&&(M+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let k=this._sizeLods[r],E=3*k*(r>b-li?r-b+li:0),w=4*(this._cubeSize-k);ur(t,E,w,3*k,2*k),l.setRenderTarget(t),l.render(u,us)}};function S0(i){let e=[],t=[],n=[],r=i,s=i-li+1+zu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-li?l=zu[a-i+li-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),b=new Float32Array(m*g*f),k=new Float32Array(p*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,D=w>2?0:-1,_=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(_,x*g*w),b.set(h,m*g*w);let y=[w,w,w,w,w,w];k.set(y,p*g*w)}let E=new Jt;E.setAttribute("position",new Et(M,x)),E.setAttribute("uv",new Et(b,m)),E.setAttribute("faceIndex",new Et(k,p)),n.push(new ft(E,null)),r>li&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Gu(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function A0(i,e,t){return new Wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:b0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lo(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function w0(i,e,t){let n=new Float32Array(Di),r=new F(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lo(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Hu(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lo(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Wu(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function lo(){return`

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
	`}function T0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ba||l===Ma,d=l===Ei||l===ki;if(c||d){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new hr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new hr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function E0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Qi("WebGLRenderer: "+n+" extension not supported."),r}}}function k0(i,e,t,n){let r={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,k=M.length;b<k;b+=3){let E=M[b+0],w=M[b+1],C=M[b+2];h.push(E,w,w,C,C,E)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,k=M.length/3-1;b<k;b+=3){let E=b+0,w=b+1,C=b+2;h.push(E,w,w,C,C,E)}}else return;let m=new(Al(h)?Fr:Ur)(h,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function C0(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*a,g),t.update(f,n,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function R0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function P0(i,e,t){let n=new WeakMap,r=new at;function s(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let k=o.attributes.position.count*b,E=1;k>e.maxTextureSize&&(E=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);let w=new Float32Array(k*E*4*u),C=new Nr(w,k,E,u);C.type=pn,C.needsUpdate=!0;let D=b*4;for(let y=0;y<u;y++){let R=m[y],N=p[y],G=M[y],W=k*E*4*y;for(let H=0;H<R.count;H++){let Y=H*D;f===!0&&(r.fromBufferAttribute(R,H),w[W+Y+0]=r.x,w[W+Y+1]=r.y,w[W+Y+2]=r.z,w[W+Y+3]=0),g===!0&&(r.fromBufferAttribute(N,H),w[W+Y+4]=r.x,w[W+Y+5]=r.y,w[W+Y+6]=r.z,w[W+Y+7]=0),x===!0&&(r.fromBufferAttribute(G,H),w[W+Y+8]=r.x,w[W+Y+9]=r.y,w[W+Y+10]=r.z,w[W+Y+11]=G.itemSize===4?r.w:1)}}h={count:u,texture:C,size:new Ce(k,E)},n.set(o,h),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function I0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var cd=new Bt,Xu=new Hr(1,1),ud=new Nr,dd=new js,hd=new Br,Yu=[],qu=[],Ku=new Float32Array(16),Zu=new Float32Array(9),ju=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function D0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(St(t,n))return;ju.set(n),i.uniformMatrix2fv(this.addr,!1,ju),At(t,n)}}function O0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(St(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),At(t,n)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(St(t,n))return;Ku.set(n),i.uniformMatrix4fv(this.addr,!1,Ku),At(t,n)}}function z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function K0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=bl,s=Xu):s=cd,t.setTexture2D(e||s,r)}function Z0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dd,r)}function j0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||hd,r)}function $0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ud,r)}function J0(i){switch(i){case 5126:return D0;case 35664:return L0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return V0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return W0;case 36294:return X0;case 36295:return Y0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return $0}}function Q0(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sg(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ag(i,e){i.uniform1iv(this.addr,e)}function og(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function cg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function fg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||cd,s[a])}function mg(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||dd,s[a])}function gg(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||hd,s[a])}function xg(i,e,t){let n=this.cache,r=e.length,s=co(t,r);St(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ud,s[a])}function yg(i){switch(i){case 5126:return Q0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return rg;case 35676:return sg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return dg;case 36295:return hg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}var Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J0(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){let n=i.name,r=n.length;for(Nl.lastIndex=0;;){let s=Nl.exec(n),a=Nl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$u(t,c===void 0?new Ul(o,i,e):new Fl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ol(o),$u(t,u)),t=u}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);vg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _g=37297,bg=0;function Mg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qu=new Ge;function Sg(i){tt._getMatrix(Qu,tt.workingColorSpace,i);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Mg(i.getShaderSource(e),o)}else return s}function Ag(i,e){let t=Sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wg(i,e){let t;switch(e){case yu:t="Linear";break;case vu:t="Reinhard";break;case _u:t="Cineon";break;case _a:t="ACESFilmic";break;case Mu:t="AgX";break;case Su:t="Neutral";break;case bu:t="Custom";break;default:Fe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oo=new F;function Tg(){tt.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function kg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ds(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(Rg,Ig)}var Pg=new Map;function Ig(i,e){let t=Ze[e];if(t===void 0){let n=Pg.get(e);if(n!==void 0)t=Ze[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}var Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(Dg,Lg)}function Lg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ug(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case ki:e="ENVMAP_TYPE_CUBE";break;case ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function Og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case es:e="ENVMAP_BLENDING_MULTIPLY";break;case gu:e="ENVMAP_BLENDING_MIX";break;case xu:e="ENVMAP_BLENDING_ADD";break}return e}function Bg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ng(t),c=Ug(t),d=Fg(t),u=Og(t),h=Bg(t),f=Eg(t),g=kg(s),x=r.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Bn?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),a=Bl(a),a=td(a,t),a=nd(a,t),o=Bl(o),o=td(o,t),o=nd(o,t),a=id(a),o=id(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,k=M+p+o,E=Ju(r,r.VERTEX_SHADER,b),w=Ju(r,r.FRAGMENT_SHADER,k);r.attachShader(x,E),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(E)||"",W=r.getShaderInfoLog(w)||"",H=N.trim(),Y=G.trim(),ne=W.trim(),X=!0,re=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,w);else{let K=ed(r,E,"vertex"),he=ed(r,w,"fragment");$e("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+K+`
`+he)}else H!==""?Fe("WebGLProgram: Program Info Log:",H):(Y===""||ne==="")&&(re=!1);re&&(R.diagnostics={runnable:X,programLog:H,vertexShader:{log:Y,prefix:m},fragmentShader:{log:ne,prefix:p}})}r.deleteShader(E),r.deleteShader(w),D=new dr(r,x),_=Cg(r,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,_g)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Vg=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vl(e),t.set(e,n)),n}},Vl=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Gg(i,e,t,n,r,s,a){let o=new nr,l=new zl,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,N,G){let W=N.fog,H=G.geometry,Y=_.isMeshStandardMaterial?N.environment:null,ne=(_.isMeshStandardMaterial?t:e).get(_.envMap||Y),X=ne&&ne.mapping===ts?ne.image.height:null,re=g[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=K!==void 0?K.length:0,pe=0;H.morphAttributes.position!==void 0&&(pe=1),H.morphAttributes.normal!==void 0&&(pe=2),H.morphAttributes.color!==void 0&&(pe=3);let ge,Ee,ze,Q;if(re){let Ie=Tn[re];ge=Ie.vertexShader,Ee=Ie.fragmentShader}else ge=_.vertexShader,Ee=_.fragmentShader,l.update(_),ze=l.getVertexShaderID(_),Q=l.getFragmentShaderID(_);let ee=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),De=G.isInstancedMesh===!0,ye=G.isBatchedMesh===!0,He=!!_.map,gt=!!_.matcap,Ve=!!ne,We=!!_.aoMap,I=!!_.lightMap,Xe=!!_.bumpMap,Ye=!!_.normalMap,nt=!!_.displacementMap,Me=!!_.emissiveMap,st=!!_.metalnessMap,Te=!!_.roughnessMap,ke=_.anisotropy>0,T=_.clearcoat>0,v=_.dispersion>0,L=_.iridescence>0,$=_.sheen>0,J=_.transmission>0,q=ke&&!!_.anisotropyMap,ve=T&&!!_.clearcoatMap,se=T&&!!_.clearcoatNormalMap,ce=T&&!!_.clearcoatRoughnessMap,_e=L&&!!_.iridescenceMap,ie=L&&!!_.iridescenceThicknessMap,oe=$&&!!_.sheenColorMap,Re=$&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,fe=!!_.specularColorMap,Pe=!!_.specularIntensityMap,P=J&&!!_.transmissionMap,ae=J&&!!_.thicknessMap,A=!!_.gradientMap,z=!!_.alphaMap,V=_.alphaTest>0,U=!!_.alphaHash,le=!!_.extensions,be=Bn;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(be=i.toneMapping);let qe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:ge,fragmentShader:Ee,defines:_.defines,customVertexShaderID:ze,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ye,batchingColor:ye&&G._colorsTexture!==null,instancing:De,instancingColor:De&&G.instanceColor!==null,instancingMorph:De&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Mi,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:gt,envMap:Ve,envMapMode:Ve&&ne.mapping,envMapCubeUVHeight:X,aoMap:We,lightMap:I,bumpMap:Xe,normalMap:Ye,displacementMap:h&&nt,emissiveMap:Me,normalMapObjectSpace:Ye&&_.normalMapType===Eu,normalMapTangentSpace:Ye&&_.normalMapType===os,metalnessMap:st,roughnessMap:Te,anisotropy:ke,anisotropyMap:q,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:se,clearcoatRoughnessMap:ce,dispersion:v,iridescence:L,iridescenceMap:_e,iridescenceThicknessMap:ie,sheen:$,sheenColorMap:oe,sheenRoughnessMap:Re,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Pe,transmission:J,transmissionMap:P,thicknessMap:ae,gradientMap:A,opaque:_.transparent===!1&&_.blending===_i&&_.alphaToCoverage===!1,alphaMap:z,alphaTest:V,alphaHash:U,combine:_.combine,mapUv:He&&x(_.map.channel),aoMapUv:We&&x(_.aoMap.channel),lightMapUv:I&&x(_.lightMap.channel),bumpMapUv:Xe&&x(_.bumpMap.channel),normalMapUv:Ye&&x(_.normalMap.channel),displacementMapUv:nt&&x(_.displacementMap.channel),emissiveMapUv:Me&&x(_.emissiveMap.channel),metalnessMapUv:st&&x(_.metalnessMap.channel),roughnessMapUv:Te&&x(_.roughnessMap.channel),anisotropyMapUv:q&&x(_.anisotropyMap.channel),clearcoatMapUv:ve&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(_.sheenRoughnessMap.channel),specularMapUv:Ae&&x(_.specularMap.channel),specularColorMapUv:fe&&x(_.specularColorMap.channel),specularIntensityMapUv:Pe&&x(_.specularIntensityMap.channel),transmissionMapUv:P&&x(_.transmissionMap.channel),thicknessMapUv:ae&&x(_.thicknessMap.channel),alphaMapUv:z&&x(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ye||ke),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!H.attributes.uv&&(He||z),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:G.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zt,flipSided:_.side===Mt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(M(y,_),b(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function k(_){let y=g[_.type],R;if(y){let N=Tn[y];R=Ou.clone(N.uniforms)}else R=_.uniforms;return R}function E(_,y){let R;for(let N=0,G=d.length;N<G;N++){let W=d[N];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new zg(i,y,_,s),d.push(R)),R}function w(_){if(--_.usedTimes===0){let y=d.indexOf(_);d[y]=d[d.length-1],d.pop(),_.destroy()}}function C(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:k,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:D}}function Hg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,h,f,g,x,m){let p=a(u,h,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,h,f,g,x,m){let p=a(u,h,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||Wg),n.length>1&&n.sort(h||sd),r.length>1&&r.sort(h||sd)}function d(){for(let u=e,h=i.length;u<h;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Xg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ad,i.set(n,[a])):r>=s.length?(a=new ad,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kg=0;function Zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jg(i){let e=new Yg,t=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new je,a=new je;function o(c){let d=0,u=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,b=0,k=0,E=0,w=0,C=0;c.sort(Zg);for(let _=0,y=c.length;_<y;_++){let R=c[_],N=R.color,G=R.intensity,W=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=N.r*G,u+=N.g*G,h+=N.b*G;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],G);C++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,X=t.get(R);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=Y,f++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(N).multiplyScalar(G),Y.distance=W,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[x]=Y;let ne=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,ne.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=ne.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=H,k++}x++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(N).multiplyScalar(G),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=Y,m++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ne=R.shadow,X=t.get(R);X.shadowIntensity=ne.intensity,X.shadowBias=ne.bias,X.shadowNormalBias=ne.normalBias,X.shadowRadius=ne.radius,X.shadowMapSize=ne.mapSize,X.shadowCameraNear=ne.camera.near,X.shadowCameraFar=ne.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(G),Y.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==k||D.numSpotMaps!==E||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=k,n.spotShadowMap.length=k,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=k+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=k,D.numSpotMaps=E,D.numLightProbes=C,n.version=Kg++)}function l(c,d){let u=0,h=0,f=0,g=0,x=0,m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let k=n.directional[u];k.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(m),u++}else if(b.isSpotLight){let k=n.spot[f];k.position.setFromMatrixPosition(b.matrixWorld),k.position.applyMatrix4(m),k.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let k=n.rectArea[g];k.position.setFromMatrixPosition(b.matrixWorld),k.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),k.halfWidth.applyMatrix4(a),k.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let k=n.point[h];k.position.setFromMatrixPosition(b.matrixWorld),k.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let k=n.hemi[x];k.direction.setFromMatrixPosition(b.matrixWorld),k.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function od(i){let e=new jg(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function $g(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new od(i),e.set(r,[o])):s>=a.length?(o=new od(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function ex(i,e,t){let n=new rr,r=new Ce,s=new Ce,a=new at,o=new ea({depthPacking:Tu}),l=new ta,c={},d=t.maxTextureSize,u={[rn]:Mt,[Mt]:rn,[zt]:zt},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Jg,fragmentShader:Qg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let p=this.type;this.render=function(w,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(an),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==wn&&this.type===wn,W=p===wn&&this.type!==wn;for(let H=0,Y=w.length;H<Y;H++){let ne=w[H],X=ne.shadow;if(X===void 0){Fe("WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let re=X.getFrameExtents();if(r.multiply(re),s.copy(X.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/re.y),r.y=s.y*re.y,X.mapSize.y=s.y)),X.map===null||G===!0||W===!0){let he=this.type!==wn?{minFilter:Ht,magFilter:Ht}:{};X.map!==null&&X.map.dispose(),X.map=new bn(r.x,r.y,he),X.map.texture.name=ne.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let K=X.getViewportCount();for(let he=0;he<K;he++){let pe=X.getViewport(he);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),N.viewport(a),X.updateMatrices(ne,he),n=X.getFrustum(),k(C,D,X.camera,ne,this.type)}X.isPointLightShadow!==!0&&this.type===wn&&M(X,D),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,R)};function M(w,C){let D=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bn(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,D,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,D,f,x,null)}function b(w,C,D,_){let y=null,R=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=y.uuid,G=C.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let H=W[G];H===void 0&&(H=y.clone(),W[G]=H,C.addEventListener("dispose",E)),y=H}if(y.visible=C.visible,y.wireframe=C.wireframe,_===wn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=D}return y}function k(w,C,D,_,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let G=e.update(w),W=w.material;if(Array.isArray(W)){let H=G.groups;for(let Y=0,ne=H.length;Y<ne;Y++){let X=H[Y],re=W[X.materialIndex];if(re&&re.visible){let K=b(w,re,_,y);w.onBeforeShadow(i,w,C,D,G,K,X),i.renderBufferDirect(D,null,G,K,w,X),w.onAfterShadow(i,w,C,D,G,K,X)}}}else if(W.visible){let H=b(w,W,_,y);w.onBeforeShadow(i,w,C,D,G,H,null),i.renderBufferDirect(D,null,G,H,w,null),w.onAfterShadow(i,w,C,D,G,H,null)}}let N=w.children;for(let G=0,W=N.length;G<W;G++)k(N[G],C,D,_,y)}function E(w){w.target.removeEventListener("dispose",E);for(let D in c){let _=c[D],y=w.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var tx={[fa]:pa,[ma]:ya,[ga]:va,[bi]:xa,[pa]:fa,[ya]:ma,[va]:ga,[xa]:bi};function nx(i,e){function t(){let P=!1,ae=new at,A=null,z=new at(0,0,0,0);return{setMask:function(V){A!==V&&!P&&(i.colorMask(V,V,V,V),A=V)},setLocked:function(V){P=V},setClear:function(V,U,le,be,qe){qe===!0&&(V*=be,U*=be,le*=be),ae.set(V,U,le,be),z.equals(ae)===!1&&(i.clearColor(V,U,le,be),z.copy(ae))},reset:function(){P=!1,A=null,z.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,A=null,z=null,V=null;return{setReversed:function(U){if(ae!==U){let le=e.get("EXT_clip_control");U?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ae=U;let be=V;V=null,this.setClear(be)}},getReversed:function(){return ae},setTest:function(U){U?ee(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(U){A!==U&&!P&&(i.depthMask(U),A=U)},setFunc:function(U){if(ae&&(U=tx[U]),z!==U){switch(U){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=U}},setLocked:function(U){P=U},setClear:function(U){V!==U&&(ae&&(U=1-U),i.clearDepth(U),V=U)},reset:function(){P=!1,A=null,z=null,V=null,ae=!1}}}function r(){let P=!1,ae=null,A=null,z=null,V=null,U=null,le=null,be=null,qe=null;return{setTest:function(Ie){P||(Ie?ee(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ie){ae!==Ie&&!P&&(i.stencilMask(Ie),ae=Ie)},setFunc:function(Ie,it,et){(A!==Ie||z!==it||V!==et)&&(i.stencilFunc(Ie,it,et),A=Ie,z=it,V=et)},setOp:function(Ie,it,et){(U!==Ie||le!==it||be!==et)&&(i.stencilOp(Ie,it,et),U=Ie,le=it,be=et)},setLocked:function(Ie){P=Ie},setClear:function(Ie){qe!==Ie&&(i.clearStencil(Ie),qe=Ie)},reset:function(){P=!1,ae=null,A=null,z=null,V=null,U=null,le=null,be=null,qe=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,k=null,E=null,w=null,C=new Be(0,0,0),D=0,_=!1,y=null,R=null,N=null,G=null,W=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=ne>=2);let re=null,K={},he=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ge=new at().fromArray(he),Ee=new at().fromArray(pe);function ze(P,ae,A,z){let V=new Uint8Array(4),U=i.createTexture();i.bindTexture(P,U),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<A;le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(ae+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return U}let Q={};Q[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(bi),Xe(!1),Ye(ol),ee(i.CULL_FACE),We(an);function ee(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function ue(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function De(P,ae){return u[P]!==ae?(i.bindFramebuffer(P,ae),u[P]=ae,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ye(P,ae){let A=f,z=!1;if(P){A=h.get(ae),A===void 0&&(A=[],h.set(ae,A));let V=P.textures;if(A.length!==V.length||A[0]!==i.COLOR_ATTACHMENT0){for(let U=0,le=V.length;U<le;U++)A[U]=i.COLOR_ATTACHMENT0+U;A.length=V.length,z=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,z=!0);z&&i.drawBuffers(A)}function He(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let gt={[$n]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};gt[tu]=i.MIN,gt[nu]=i.MAX;let Ve={[iu]:i.ZERO,[ru]:i.ONE,[su]:i.SRC_COLOR,[Hs]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function We(P,ae,A,z,V,U,le,be,qe,Ie){if(P===an){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),P!==Jc){if(P!==m||Ie!==_){if((p!==$n||k!==$n)&&(i.blendEquation(i.FUNC_ADD),p=$n,k=$n),Ie)switch(P){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}M=null,b=null,E=null,w=null,C.set(0,0,0),D=0,m=P,_=Ie}return}V=V||ae,U=U||A,le=le||z,(ae!==p||V!==k)&&(i.blendEquationSeparate(gt[ae],gt[V]),p=ae,k=V),(A!==M||z!==b||U!==E||le!==w)&&(i.blendFuncSeparate(Ve[A],Ve[z],Ve[U],Ve[le]),M=A,b=z,E=U,w=le),(be.equals(C)===!1||qe!==D)&&(i.blendColor(be.r,be.g,be.b,qe),C.copy(be),D=qe),m=P,_=!1}function I(P,ae){P.side===zt?ue(i.CULL_FACE):ee(i.CULL_FACE);let A=P.side===Mt;ae&&(A=!A),Xe(A),P.blending===_i&&P.transparent===!1?We(an):We(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let z=P.stencilWrite;o.setTest(z),z&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Me(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function Ye(P){P!==Zc?(ee(i.CULL_FACE),P!==R&&(P===ol?i.cullFace(i.BACK):P===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),R=P}function nt(P){P!==N&&(Y&&i.lineWidth(P),N=P)}function Me(P,ae,A){P?(ee(i.POLYGON_OFFSET_FILL),(G!==ae||W!==A)&&(i.polygonOffset(ae,A),G=ae,W=A)):ue(i.POLYGON_OFFSET_FILL)}function st(P){P?ee(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Te(P){P===void 0&&(P=i.TEXTURE0+H-1),re!==P&&(i.activeTexture(P),re=P)}function ke(P,ae,A){A===void 0&&(re===null?A=i.TEXTURE0+H-1:A=re);let z=K[A];z===void 0&&(z={type:void 0,texture:void 0},K[A]=z),(z.type!==P||z.texture!==ae)&&(re!==A&&(i.activeTexture(A),re=A),i.bindTexture(P,ae||Q[P]),z.type=P,z.texture=ae)}function T(){let P=K[re];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function $(){try{i.texSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function J(){try{i.texSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function se(){try{i.texStorage2D(...arguments)}catch(P){P("WebGLState:",P)}}function ce(){try{i.texStorage3D(...arguments)}catch(P){P("WebGLState:",P)}}function _e(){try{i.texImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function ie(){try{i.texImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function oe(P){ge.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ge.copy(P))}function Re(P){Ee.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Ee.copy(P))}function Ae(P,ae){let A=c.get(ae);A===void 0&&(A=new WeakMap,c.set(ae,A));let z=A.get(P);z===void 0&&(z=i.getUniformBlockIndex(ae,P.name),A.set(P,z))}function fe(P,ae){let z=c.get(ae).get(P);l.get(ae)!==z&&(i.uniformBlockBinding(ae,z,P.__bindingPointIndex),l.set(ae,z))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},re=null,K={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,k=null,E=null,w=null,C=new Be(0,0,0),D=0,_=!1,y=null,R=null,N=null,G=null,W=null,ge.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:ue,bindFramebuffer:De,drawBuffers:ye,useProgram:He,setBlending:We,setMaterial:I,setFlipSided:Xe,setCullFace:Ye,setLineWidth:nt,setPolygonOffset:Me,setScissorTest:st,activeTexture:Te,bindTexture:ke,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:_e,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:se,texStorage3D:ce,texSubImage2D:$,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:ve,scissor:oe,viewport:Re,reset:Pe}}function ix(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return f?new OffscreenCanvas(T,v):Lr("canvas")}function x(T,v,L){let $=1,J=ke(T);if((J.width>L||J.height>L)&&($=L/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor($*J.width),ve=Math.floor($*J.height);u===void 0&&(u=g(q,ve));let se=v?g(q,ve):u;return se.width=q,se.height=ve,se.getContext("2d").drawImage(T,0,0,q,ve),Fe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+ve+")."),se}else return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,L,$,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=v;if(v===i.RED&&(L===i.FLOAT&&(q=i.R32F),L===i.HALF_FLOAT&&(q=i.R16F),L===i.UNSIGNED_BYTE&&(q=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.R8UI),L===i.UNSIGNED_SHORT&&(q=i.R16UI),L===i.UNSIGNED_INT&&(q=i.R32UI),L===i.BYTE&&(q=i.R8I),L===i.SHORT&&(q=i.R16I),L===i.INT&&(q=i.R32I)),v===i.RG&&(L===i.FLOAT&&(q=i.RG32F),L===i.HALF_FLOAT&&(q=i.RG16F),L===i.UNSIGNED_BYTE&&(q=i.RG8)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RG8UI),L===i.UNSIGNED_SHORT&&(q=i.RG16UI),L===i.UNSIGNED_INT&&(q=i.RG32UI),L===i.BYTE&&(q=i.RG8I),L===i.SHORT&&(q=i.RG16I),L===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(q=i.RGB16UI),L===i.UNSIGNED_INT&&(q=i.RGB32UI),L===i.BYTE&&(q=i.RGB8I),L===i.SHORT&&(q=i.RGB16I),L===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),L===i.UNSIGNED_INT&&(q=i.RGBA32UI),L===i.BYTE&&(q=i.RGBA8I),L===i.SHORT&&(q=i.RGBA16I),L===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){let ve=J?Pr:tt.getTransfer($);L===i.FLOAT&&(q=i.RGBA32F),L===i.HALF_FLOAT&&(q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(q=ve===ot?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function k(T,v){let L;return T?v===null||v===oi||v===or?L=i.DEPTH24_STENCIL8:v===pn?L=i.DEPTH32F_STENCIL8:v===ar&&(L=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===oi||v===or?L=i.DEPTH_COMPONENT24:v===pn?L=i.DEPTH_COMPONENT32F:v===ar&&(L=i.DEPTH_COMPONENT16),L}function E(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ht&&T.minFilter!==jt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function w(T){let v=T.target;v.removeEventListener("dispose",w),D(v),v.isVideoTexture&&d.delete(v)}function C(T){let v=T.target;v.removeEventListener("dispose",C),y(v)}function D(T){let v=n.get(T);if(v.__webglInit===void 0)return;let L=T.source,$=h.get(L);if($){let J=$[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&_(T),Object.keys($).length===0&&h.delete(L)}n.remove(T)}function _(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let L=T.source,$=h.get(L);delete $[v.__cacheKey],a.memory.textures--}function y(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let J=0;J<v.__webglFramebuffer[$].length;J++)i.deleteFramebuffer(v.__webglFramebuffer[$][J]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=T.textures;for(let $=0,J=L.length;$<J;$++){let q=n.get(L[$]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(L[$])}n.remove(T)}let R=0;function N(){R=0}function G(){let T=R;return T>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),R+=1,T}function W(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function H(T,v){let L=n.get(T);if(T.isVideoTexture&&st(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let $=T.image;if($===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(L,T,v);return}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function Y(T,v){let L=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){Q(L,T,v);return}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function ne(T,v){let L=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){Q(L,T,v);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function X(T,v){let L=n.get(T);if(T.version>0&&L.__version!==T.version){ee(L,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let re={[Xs]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},K={[Ht]:i.NEAREST,[Au]:i.NEAREST_MIPMAP_NEAREST,[ns]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},he={[ku]:i.NEVER,[Lu]:i.ALWAYS,[Cu]:i.LESS,[bl]:i.LEQUAL,[Ru]:i.EQUAL,[Du]:i.GEQUAL,[Pu]:i.GREATER,[Iu]:i.NOTEQUAL};function pe(T,v){if(v.type===pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===jt||v.magFilter===Sa||v.magFilter===ns||v.magFilter===ai||v.minFilter===jt||v.minFilter===Sa||v.minFilter===ns||v.minFilter===ai)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,re[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,re[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,re[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,K[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,K[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ht||v.minFilter!==ns&&v.minFilter!==ai||v.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ge(T,v){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",w));let $=v.source,J=h.get($);J===void 0&&(J={},h.set($,J));let q=W(v);if(q!==T.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),J[q].usedTimes++;let ve=J[T.__cacheKey];ve!==void 0&&(J[T.__cacheKey].usedTimes--,ve.usedTimes===0&&_(v)),T.__cacheKey=q,T.__webglTexture=J[q].texture}return L}function Ee(T,v,L){return Math.floor(Math.floor(T/L)/v)}function ze(T,v,L,$){let q=T.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,$,v.data);else{q.sort((ie,oe)=>ie.start-oe.start);let ve=0;for(let ie=1;ie<q.length;ie++){let oe=q[ve],Re=q[ie],Ae=oe.start+oe.count,fe=Ee(Re.start,v.width,4),Pe=Ee(oe.start,v.width,4);Re.start<=Ae+1&&fe===Pe&&Ee(Re.start+Re.count-1,v.width,4)===fe?oe.count=Math.max(oe.count,Re.start+Re.count-oe.start):(++ve,q[ve]=Re)}q.length=ve+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ie=0,oe=q.length;ie<oe;ie++){let Re=q[ie],Ae=Math.floor(Re.start/4),fe=Math.ceil(Re.count/4),Pe=Ae%v.width,P=Math.floor(Ae/v.width),ae=fe,A=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Pe,P,ae,A,L,$,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Q(T,v,L){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let J=ge(T,v),q=v.source;t.bindTexture($,T.__webglTexture,i.TEXTURE0+L);let ve=n.get(q);if(q.version!==ve.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let se=tt.getPrimaries(tt.workingColorSpace),ce=v.colorSpace===zn?null:tt.getPrimaries(v.colorSpace),_e=v.colorSpace===zn||se===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ie=x(v.image,!1,r.maxTextureSize);ie=Te(v,ie);let oe=s.convert(v.format,v.colorSpace),Re=s.convert(v.type),Ae=b(v.internalFormat,oe,Re,v.colorSpace,v.isVideoTexture);pe($,v);let fe,Pe=v.mipmaps,P=v.isVideoTexture!==!0,ae=ve.__version===void 0||J===!0,A=q.dataReady,z=E(v,ie);if(v.isDepthTexture)Ae=k(v.format===lr,v.type),ae&&(P?t.texStorage2D(i.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,oe,Re,null));else if(v.isDataTexture)if(Pe.length>0){P&&ae&&t.texStorage2D(i.TEXTURE_2D,z,Ae,Pe[0].width,Pe[0].height);for(let V=0,U=Pe.length;V<U;V++)fe=Pe[V],P?A&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,fe.width,fe.height,oe,Re,fe.data):t.texImage2D(i.TEXTURE_2D,V,Ae,fe.width,fe.height,0,oe,Re,fe.data);v.generateMipmaps=!1}else P?(ae&&t.texStorage2D(i.TEXTURE_2D,z,Ae,ie.width,ie.height),A&&ze(v,ie,oe,Re)):t.texImage2D(i.TEXTURE_2D,0,Ae,ie.width,ie.height,0,oe,Re,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){P&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,Ae,Pe[0].width,Pe[0].height,ie.depth);for(let V=0,U=Pe.length;V<U;V++)if(fe=Pe[V],v.format!==on)if(oe!==null)if(P){if(A)if(v.layerUpdates.size>0){let le=Rl(fe.width,fe.height,v.format,v.type);for(let be of v.layerUpdates){let qe=fe.data.subarray(be*le/fe.data.BYTES_PER_ELEMENT,(be+1)*le/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,be,fe.width,fe.height,1,oe,qe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,ie.depth,oe,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Ae,fe.width,fe.height,ie.depth,0,fe.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?A&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,ie.depth,oe,Re,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Ae,fe.width,fe.height,ie.depth,0,oe,Re,fe.data)}else{P&&ae&&t.texStorage2D(i.TEXTURE_2D,z,Ae,Pe[0].width,Pe[0].height);for(let V=0,U=Pe.length;V<U;V++)fe=Pe[V],v.format!==on?oe!==null?P?A&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,fe.width,fe.height,oe,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Ae,fe.width,fe.height,0,fe.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?A&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,fe.width,fe.height,oe,Re,fe.data):t.texImage2D(i.TEXTURE_2D,V,Ae,fe.width,fe.height,0,oe,Re,fe.data)}else if(v.isDataArrayTexture)if(P){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,Ae,ie.width,ie.height,ie.depth),A)if(v.layerUpdates.size>0){let V=Rl(ie.width,ie.height,v.format,v.type);for(let U of v.layerUpdates){let le=ie.data.subarray(U*V/ie.data.BYTES_PER_ELEMENT,(U+1)*V/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,U,ie.width,ie.height,1,oe,Re,le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,oe,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,oe,Re,ie.data);else if(v.isData3DTexture)P?(ae&&t.texStorage3D(i.TEXTURE_3D,z,Ae,ie.width,ie.height,ie.depth),A&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,oe,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,oe,Re,ie.data);else if(v.isFramebufferTexture){if(ae)if(P)t.texStorage2D(i.TEXTURE_2D,z,Ae,ie.width,ie.height);else{let V=ie.width,U=ie.height;for(let le=0;le<z;le++)t.texImage2D(i.TEXTURE_2D,le,Ae,V,U,0,oe,Re,null),V>>=1,U>>=1}}else if(Pe.length>0){if(P&&ae){let V=ke(Pe[0]);t.texStorage2D(i.TEXTURE_2D,z,Ae,V.width,V.height)}for(let V=0,U=Pe.length;V<U;V++)fe=Pe[V],P?A&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,oe,Re,fe):t.texImage2D(i.TEXTURE_2D,V,Ae,oe,Re,fe);v.generateMipmaps=!1}else if(P){if(ae){let V=ke(ie);t.texStorage2D(i.TEXTURE_2D,z,Ae,V.width,V.height)}A&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ae,oe,Re,ie);m(v)&&p($),ve.__version=q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ee(T,v,L){if(v.image.length!==6)return;let $=ge(T,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+L);let q=n.get(J);if(J.version!==q.__version||$===!0){t.activeTexture(i.TEXTURE0+L);let ve=tt.getPrimaries(tt.workingColorSpace),se=v.colorSpace===zn?null:tt.getPrimaries(v.colorSpace),ce=v.colorSpace===zn||ve===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,ie=v.image[0]&&v.image[0].isDataTexture,oe=[];for(let U=0;U<6;U++)!_e&&!ie?oe[U]=x(v.image[U],!0,r.maxCubemapSize):oe[U]=ie?v.image[U].image:v.image[U],oe[U]=Te(v,oe[U]);let Re=oe[0],Ae=s.convert(v.format,v.colorSpace),fe=s.convert(v.type),Pe=b(v.internalFormat,Ae,fe,v.colorSpace),P=v.isVideoTexture!==!0,ae=q.__version===void 0||$===!0,A=J.dataReady,z=E(v,Re);pe(i.TEXTURE_CUBE_MAP,v);let V;if(_e){P&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,z,Pe,Re.width,Re.height);for(let U=0;U<6;U++){V=oe[U].mipmaps;for(let le=0;le<V.length;le++){let be=V[le];v.format!==on?Ae!==null?P?A&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le,0,0,be.width,be.height,Ae,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le,Pe,be.width,be.height,0,be.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le,0,0,be.width,be.height,Ae,fe,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le,Pe,be.width,be.height,0,Ae,fe,be.data)}}}else{if(V=v.mipmaps,P&&ae){V.length>0&&z++;let U=ke(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,z,Pe,U.width,U.height)}for(let U=0;U<6;U++)if(ie){P?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,oe[U].width,oe[U].height,Ae,fe,oe[U].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Pe,oe[U].width,oe[U].height,0,Ae,fe,oe[U].data);for(let le=0;le<V.length;le++){let qe=V[le].image[U].image;P?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le+1,0,0,qe.width,qe.height,Ae,fe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le+1,Pe,qe.width,qe.height,0,Ae,fe,qe.data)}}else{P?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ae,fe,oe[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Pe,Ae,fe,oe[U]);for(let le=0;le<V.length;le++){let be=V[le];P?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le+1,0,0,Ae,fe,be.image[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,le+1,Pe,Ae,fe,be.image[U])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),q.__version=J.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ue(T,v,L,$,J,q){let ve=s.convert(L.format,L.colorSpace),se=s.convert(L.type),ce=b(L.internalFormat,ve,se,L.colorSpace),_e=n.get(v),ie=n.get(L);if(ie.__renderTarget=v,!_e.__hasExternalTextures){let oe=Math.max(1,v.width>>q),Re=Math.max(1,v.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,q,ce,oe,Re,v.depth,0,ve,se,null):t.texImage2D(J,q,ce,oe,Re,0,ve,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,ie.__webglTexture,0,nt(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,ie.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(T,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let $=v.depthTexture,J=$&&$.isDepthTexture?$.type:null,q=k(v.stencilBuffer,J),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=nt(v);Me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,q,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{let $=v.textures;for(let J=0;J<$.length;J++){let q=$[J],ve=s.convert(q.format,q.colorSpace),se=s.convert(q.type),ce=b(q.internalFormat,ve,se,q.colorSpace),_e=nt(v);L&&Me(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ce,v.width,v.height):Me(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ce,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ce,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let J=$.__webglTexture,q=nt(v);if(v.depthTexture.format===$i)Me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(v.depthTexture.format===lr)Me(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function He(T){let v=n.get(T),L=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=$}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let $=T.texture.mipmaps;$&&$.length>0?ye(v.__webglFramebuffer[0],T):ye(v.__webglFramebuffer,T)}else if(L){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),De(v.__webglDepthbuffer[$],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else{let $=T.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),De(v.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(T,v,L){let $=n.get(T);v!==void 0&&ue($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&He(T)}function Ve(T){let v=T.texture,L=n.get(T),$=n.get(v);T.addEventListener("dispose",C);let J=T.textures,q=T.isWebGLCubeRenderTarget===!0,ve=J.length>1;if(ve||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),q){L.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[se]=[];for(let ce=0;ce<v.mipmaps.length;ce++)L.__webglFramebuffer[se][ce]=i.createFramebuffer()}else L.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)L.__webglFramebuffer[se]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ve)for(let se=0,ce=J.length;se<ce;se++){let _e=n.get(J[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Me(T)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let ce=J[se];L.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[se]);let _e=s.convert(ce.format,ce.colorSpace),ie=s.convert(ce.type),oe=b(ce.internalFormat,_e,ie,ce.colorSpace,T.isXRRenderTarget===!0),Re=nt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,L.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),De(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),pe(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)ue(L.__webglFramebuffer[se][ce],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else ue(L.__webglFramebuffer[se],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let se=0,ce=J.length;se<ce;se++){let _e=J[se],ie=n.get(_e),oe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ie.__webglTexture),pe(oe,_e),ue(L.__webglFramebuffer,T,_e,i.COLOR_ATTACHMENT0+se,oe,0),m(_e)&&p(oe)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),pe(se,v),v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)ue(L.__webglFramebuffer[ce],T,v,i.COLOR_ATTACHMENT0,se,ce);else ue(L.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,se,0);m(v)&&p(se),t.unbindTexture()}T.depthBuffer&&He(T)}function We(T){let v=T.textures;for(let L=0,$=v.length;L<$;L++){let J=v[L];if(m(J)){let q=M(T),ve=n.get(J).__webglTexture;t.bindTexture(q,ve),p(q),t.unbindTexture()}}}let I=[],Xe=[];function Ye(T){if(T.samples>0){if(Me(T)===!1){let v=T.textures,L=T.width,$=T.height,J=i.COLOR_BUFFER_BIT,q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),se=v.length>1;if(se)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let ce=T.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let ie=n.get(v[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,L,$,0,0,L,$,J,i.NEAREST),l===!0&&(I.length=0,Xe.length=0,I.push(i.COLOR_ATTACHMENT0+_e),T.depthBuffer&&T.resolveDepthBuffer===!1&&(I.push(q),Xe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let ie=n.get(v[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function nt(T){return Math.min(r.maxSamples,T.samples)}function Me(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function st(T){let v=a.render.frame;d.get(T)!==v&&(d.set(T,v),T.update())}function Te(T,v){let L=T.colorSpace,$=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==Mi&&L!==zn&&(tt.getTransfer(L)===ot?($!==on||J!==fn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",L)),v}function ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=ne,this.setTextureCube=X,this.rebindTextures=gt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Me}function rx(i,e){function t(n,r=zn){let s,a=tt.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===fl)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===gl)return i.ALPHA;if(n===xl)return i.RGB;if(n===on)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Ca)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===is||n===rs||n===ss||n===as)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Da||n===La||n===Na)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Oa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ua||n===Fa)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===Ya||n===qa||n===Ka||n===Za||n===ja||n===$a||n===Ja)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ba)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===eo||n===to)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qa)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===ro||n===so)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===no)return s.COMPRESSED_RED_RGTC1_EXT;if(n===io)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:sx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends _n{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gl,p={},M=t.getContextAttributes(),b=null,k=null,E=[],w=[],C=new Ce,D=null,_=new Ot;_.viewport=new at;let y=new Ot;y.viewport=new at;let R=[_,y],N=new ha,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=E[Q];return ee===void 0&&(ee=new ir,E[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=E[Q];return ee===void 0&&(ee=new ir,E[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=E[Q];return ee===void 0&&(ee=new ir,E[Q]=ee),ee.getHandSpace()};function H(Q){let ee=w.indexOf(Q.inputSource);if(ee===-1)return;let ue=E[ee];ue!==void 0&&(ue.update(Q.inputSource,Q.frame,c||a),ue.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ne);for(let Q=0;Q<E.length;Q++){let ee=w[Q];ee!==null&&(w[Q]=null,E[Q].disconnect(ee))}G=null,W=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(b),f=null,h=null,u=null,r=null,k=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ne),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,De=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?lr:$i,De=M.stencil?or:oi);let He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(He),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),k=new bn(h.textureWidth,h.textureHeight,{format:on,type:fn,depthTexture:new Hr(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),k=new bn(f.framebufferWidth,f.framebufferHeight,{format:on,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ze.setContext(r),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Q){for(let ee=0;ee<Q.removed.length;ee++){let ue=Q.removed[ee],De=w.indexOf(ue);De>=0&&(w[De]=null,E[De].disconnect(ue))}for(let ee=0;ee<Q.added.length;ee++){let ue=Q.added[ee],De=w.indexOf(ue);if(De===-1){for(let He=0;He<E.length;He++)if(He>=w.length){w.push(ue),De=He;break}else if(w[He]===null){w[He]=ue,De=He;break}if(De===-1)break}let ye=E[De];ye&&ye.connect(ue)}}let X=new F,re=new F;function K(Q,ee,ue){X.setFromMatrixPosition(ee.matrixWorld),re.setFromMatrixPosition(ue.matrixWorld);let De=X.distanceTo(re),ye=ee.projectionMatrix.elements,He=ue.projectionMatrix.elements,gt=ye[14]/(ye[10]-1),Ve=ye[14]/(ye[10]+1),We=(ye[9]+1)/ye[5],I=(ye[9]-1)/ye[5],Xe=(ye[8]-1)/ye[0],Ye=(He[8]+1)/He[0],nt=gt*Xe,Me=gt*Ye,st=De/(-Xe+Ye),Te=st*-Xe;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Te),Q.translateZ(st),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ye[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ke=gt+st,T=Ve+st,v=nt-Te,L=Me+(De-Te),$=We*Ve/T*ke,J=I*Ve/T*ke;Q.projectionMatrix.makePerspective(v,L,$,J,ke,T),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function he(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ee=Q.near,ue=Q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),N.near=y.near=_.near=ee,N.far=y.far=_.far=ue,(G!==N.near||W!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,W=N.far),N.layers.mask=Q.layers.mask|6,_.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let De=Q.parent,ye=N.cameras;he(N,De);for(let He=0;He<ye.length;He++)he(ye[He],De);ye.length===2?K(N,_,y):N.projectionMatrix.copy(_.projectionMatrix),pe(Q,N,De)};function pe(Q,ee,ue){ue===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(ue.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=er*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let ge=null;function Ee(Q,ee){if(d=ee.getViewerPose(c||a),g=ee,d!==null){let ue=d.views;f!==null&&(e.setRenderTargetFramebuffer(k,f.framebuffer),e.setRenderTarget(k));let De=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let Ve=0;Ve<ue.length;Ve++){let We=ue[Ve],I=null;if(f!==null)I=f.getViewport(We);else{let Ye=u.getViewSubImage(h,We);I=Ye.viewport,Ve===0&&(e.setRenderTargetTextures(k,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(k))}let Xe=R[Ve];Xe===void 0&&(Xe=new Ot,Xe.layers.enable(Ve),Xe.viewport=new at,R[Ve]=Xe),Xe.matrix.fromArray(We.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(We.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(I.x,I.y,I.width,I.height),Ve===0&&(N.matrix.copy(Xe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push(Xe)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ve=u.getDepthInformation(ue[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,r.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<ue.length;Ve++){let We=ue[Ve].camera;if(We){let I=p[We];I||(I=new Wr,p[We]=I);let Xe=u.getCameraImage(We);I.sourceTexture=Xe}}}}for(let ue=0;ue<E.length;ue++){let De=w[ue],ye=E[ue];De!==null&&ye!==void 0&&ye.update(De,ee,c||a)}ge&&ge(Q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ze=new ld;ze.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}},Ii=new $t,ox=new je;function lx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,El(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,b,k){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,k)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,k=M.envMapRotation;b&&(m.envMap.value=b,Ii.copy(k),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(Ii)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let k=b.program;n.uniformBlockBinding(M,k)}function c(M,b){let k=r[M.id];k===void 0&&(g(M),k=d(M),r[M.id]=k,M.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(M,E);let w=e.render.frame;s[M.id]!==w&&(h(M),s[M.id]=w)}function d(M){let b=u();M.__bindingPointIndex=b;let k=i.createBuffer(),E=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,k),k}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=r[M.id],k=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,C=k.length;w<C;w++){let D=Array.isArray(k[w])?k[w]:[k[w]];for(let _=0,y=D.length;_<y;_++){let R=D[_];if(f(R,w,_,E)===!0){let N=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],W=0;for(let H=0;H<G.length;H++){let Y=G[H],ne=x(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,N+W,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,k,E){let w=M.value,C=b+"_"+k;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let D=E[C];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return E[C]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(M){let b=M.uniforms,k=0,E=16;for(let C=0,D=b.length;C<D;C++){let _=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,R=_.length;y<R;y++){let N=_[y],G=Array.isArray(N.value)?N.value:[N.value];for(let W=0,H=G.length;W<H;W++){let Y=G[W],ne=x(Y),X=k%E,re=X%ne.boundary,K=X+re;k+=re,K!==0&&E-K<ne.storage&&(k+=E-K),N.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=k,k+=ne.storage}}}let w=k%E;return w>0&&(k+=E-w),M.__size=k,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let k=a.indexOf(b.__bindingPointIndex);a.splice(k,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ux=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Vn=null;function dx(){return Vn===null&&(Vn=new zr(ux,32,32,Ca,Ci),Vn.minFilter=jt,Vn.magFilter=jt,Vn.wrapS=yn,Vn.wrapT=yn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var fr=class{constructor(e={}){let{canvas:t=Nu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Set([Pa,Ra,ka]),x=new Set([fn,oi,ar,or,wa,Ta]),m=new Uint32Array(4),p=new Int32Array(4),M=null,b=null,k=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1;this._outputColorSpace=Ft;let D=0,_=0,y=null,R=-1,N=null,G=new at,W=new at,H=null,Y=new Be(0),ne=0,X=t.width,re=t.height,K=1,he=null,pe=null,ge=new at(0,0,X,re),Ee=new at(0,0,X,re),ze=!1,Q=new rr,ee=!1,ue=!1,De=new je,ye=new F,He=new at,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function We(){return y===null?K:1}let I=n;function Xe(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",V,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",le,!1),I===null){let O="webgl2";if(I=Xe(O,S),I===null)throw Xe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw S("WebGLRenderer: "+S.message),S}let Ye,nt,Me,st,Te,ke,T,v,L,$,J,q,ve,se,ce,_e,ie,oe,Re,Ae,fe,Pe,P,ae;function A(){Ye=new E0(I),Ye.init(),Pe=new rx(I,Ye),nt=new y0(I,Ye,e,Pe),Me=new nx(I,Ye),nt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),st=new R0(I),Te=new Hg,ke=new ix(I,Ye,Me,Te,nt,Pe,st),T=new _0(w),v=new T0(w),L=new Lf(I),P=new g0(I,L),$=new k0(I,L,st,P),J=new I0(I,$,L,st),Re=new P0(I,nt,ke),_e=new v0(Te),q=new Gg(w,T,v,Ye,nt,P,_e),ve=new lx(w,Te),se=new Xg,ce=new $g(Ye),oe=new m0(w,T,v,Me,J,f,l),ie=new ex(w,J,nt),ae=new cx(I,st,nt,Me),Ae=new x0(I,Ye,st),fe=new C0(I,Ye,st),st.programs=q.programs,w.capabilities=nt,w.extensions=Ye,w.properties=Te,w.renderLists=se,w.shadowMap=ie,w.state=Me,w.info=st}A();let z=new Hl(w,I);this.xr=z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(X,re,!1))},this.getSize=function(S){return S.set(X,re)},this.setSize=function(S,O,Z=!0){if(z.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,re=O,t.width=Math.floor(S*K),t.height=Math.floor(O*K),Z===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(X*K,re*K).floor()},this.setDrawingBufferSize=function(S,O,Z){X=S,re=O,K=Z,t.width=Math.floor(S*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(G)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,O,Z,j){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,O,Z,j),Me.viewport(G.copy(ge).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(Ee)},this.setScissor=function(S,O,Z,j){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,O,Z,j),Me.scissor(W.copy(Ee).multiplyScalar(K).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(S){Me.setScissorTest(ze=S)},this.setOpaqueSort=function(S){he=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,Z=!0){let j=0;if(S){let B=!1;if(y!==null){let de=y.texture.format;B=g.has(de)}if(B){let de=y.texture.type,xe=x.has(de),we=oe.getClearColor(),Se=oe.getClearAlpha(),Ue=we.r,Oe=we.g,Le=we.b;xe?(m[0]=Ue,m[1]=Oe,m[2]=Le,m[3]=Se,I.clearBufferuiv(I.COLOR,0,m)):(p[0]=Ue,p[1]=Oe,p[2]=Le,p[3]=Se,I.clearBufferiv(I.COLOR,0,p))}else j|=I.COLOR_BUFFER_BIT}O&&(j|=I.DEPTH_BUFFER_BIT),Z&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",V,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",le,!1),oe.dispose(),se.dispose(),ce.dispose(),Te.dispose(),T.dispose(),v.dispose(),J.dispose(),P.dispose(),ae.dispose(),q.dispose(),z.dispose(),z.removeEventListener("sessionstart",en),z.removeEventListener("sessionend",Wn),hi.stop()};function V(S){S.preventDefault(),wl("WebGLRenderer: Context Lost."),C=!0}function U(){wl("WebGLRenderer: Context Restored."),C=!1;let S=st.autoReset,O=ie.enabled,Z=ie.autoUpdate,j=ie.needsUpdate,B=ie.type;A(),st.autoReset=S,ie.enabled=O,ie.autoUpdate=Z,ie.needsUpdate=j,ie.type=B}function le(S){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function be(S){let O=S.target;O.removeEventListener("dispose",be),qe(O)}function qe(S){Ie(S),Te.remove(S)}function Ie(S){let O=Te.get(S).programs;O!==void 0&&(O.forEach(function(Z){q.releaseProgram(Z)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,Z,j,B,de){O===null&&(O=gt);let xe=B.isMesh&&B.matrixWorld.determinant()<0,we=Ih(S,O,Z,j,B);Me.setMaterial(j,xe);let Se=Z.index,Ue=1;if(j.wireframe===!0){if(Se=$.getWireframeAttribute(Z),Se===void 0)return;Ue=2}let Oe=Z.drawRange,Le=Z.attributes.position,Je=Oe.start*Ue,lt=(Oe.start+Oe.count)*Ue;de!==null&&(Je=Math.max(Je,de.start*Ue),lt=Math.min(lt,(de.start+de.count)*Ue)),Se!==null?(Je=Math.max(Je,0),lt=Math.min(lt,Se.count)):Le!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Le.count));let xt=lt-Je;if(xt<0||xt===1/0)return;P.setup(B,j,we,Z,Se);let yt,ut=Ae;if(Se!==null&&(yt=L.get(Se),ut=fe,ut.setIndex(yt)),B.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*We()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(B.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),Me.setLineWidth(Ne*We()),B.isLineSegments?ut.setMode(I.LINES):B.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else B.isPoints?ut.setMode(I.POINTS):B.isSprite&&ut.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qi("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,pt=B._multiDrawCounts,rt=B._multiDrawCount,Yt=Se?L.get(Se).bytesPerElement:1,Ni=Te.get(j).currentProgram.getUniforms();for(let qt=0;qt<rt;qt++)Ni.setValue(I,"_gl_DrawID",qt),ut.render(Ne[qt]/Yt,pt[qt])}else if(B.isInstancedMesh)ut.renderInstances(Je,xt,B.count);else if(Z.isInstancedBufferGeometry){let Ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pt=Math.min(Z.instanceCount,Ne);ut.renderInstances(Je,xt,pt)}else ut.render(Je,xt)};function it(S,O,Z){S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=Mt,S.needsUpdate=!0,Ms(S,O,Z),S.side=rn,S.needsUpdate=!0,Ms(S,O,Z),S.side=zt):Ms(S,O,Z)}this.compile=function(S,O,Z=null){Z===null&&(Z=S),b=ce.get(Z),b.init(O),E.push(b),Z.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),S!==Z&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights();let j=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let de=B.material;if(de)if(Array.isArray(de))for(let xe=0;xe<de.length;xe++){let we=de[xe];it(we,Z,B),j.add(we)}else it(de,Z,B),j.add(de)}),b=E.pop(),j},this.compileAsync=function(S,O,Z=null){let j=this.compile(S,O,Z);return new Promise(B=>{function de(){if(j.forEach(function(xe){Te.get(xe).currentProgram.isReady()&&j.delete(xe)}),j.size===0){B(S);return}setTimeout(de,10)}Ye.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let et=null;function Ct(S){et&&et(S)}function en(){hi.stop()}function Wn(){hi.start()}let hi=new ld;hi.setAnimationLoop(Ct),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(S){et=S,z.setAnimationLoop(S),S===null?hi.stop():hi.start()},z.addEventListener("sessionstart",en),z.addEventListener("sessionend",Wn),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(O),O=z.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,O,y),b=ce.get(S,E.length),b.init(O),E.push(b),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(De,dn,O.reversedDepth),ue=this.localClippingEnabled,ee=_e.init(this.clippingPlanes,ue),M=se.get(S,k.length),M.init(),k.push(M),z.enabled===!0&&z.isPresenting===!0){let de=w.xr.getDepthSensingMesh();de!==null&&ko(de,O,-1/0,w.sortObjects)}ko(S,O,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(he,pe),Ve=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Ve&&oe.addToRenderList(M,S),this.info.render.frame++,ee===!0&&_e.beginShadows();let Z=b.state.shadowsArray;ie.render(Z,S,O),ee===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=M.opaque,B=M.transmissive;if(b.setupLights(),O.isArrayCamera){let de=O.cameras;if(B.length>0)for(let xe=0,we=de.length;xe<we;xe++){let Se=de[xe];vc(j,B,S,Se)}Ve&&oe.render(S);for(let xe=0,we=de.length;xe<we;xe++){let Se=de[xe];yc(M,S,Se,Se.viewport)}}else B.length>0&&vc(j,B,S,O),Ve&&oe.render(S),yc(M,S,O);y!==null&&_===0&&(ke.updateMultisampleRenderTarget(y),ke.updateRenderTargetMipmap(y)),S.isScene===!0&&S.onAfterRender(w,S,O),P.resetDefaultState(),R=-1,N=null,E.pop(),E.length>0?(b=E[E.length-1],ee===!0&&_e.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,k.pop(),k.length>0?M=k[k.length-1]:M=null};function ko(S,O,Z,j){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){j&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(De);let xe=J.update(S),we=S.material;we.visible&&M.push(S,xe,we,Z,He.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){let xe=J.update(S),we=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),He.copy(xe.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(De)),Array.isArray(we)){let Se=xe.groups;for(let Ue=0,Oe=Se.length;Ue<Oe;Ue++){let Le=Se[Ue],Je=we[Le.materialIndex];Je&&Je.visible&&M.push(S,xe,Je,Z,He.z,Le)}}else we.visible&&M.push(S,xe,we,Z,He.z,null)}}let de=S.children;for(let xe=0,we=de.length;xe<we;xe++)ko(de[xe],O,Z,j)}function yc(S,O,Z,j){let{opaque:B,transmissive:de,transparent:xe}=S;b.setupLightsView(Z),ee===!0&&_e.setGlobalState(w.clippingPlanes,Z),j&&Me.viewport(G.copy(j)),B.length>0&&bs(B,O,Z),de.length>0&&bs(de,O,Z),xe.length>0&&bs(xe,O,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function vc(S,O,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[j.id]===void 0&&(b.state.transmissionRenderTarget[j.id]=new bn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Ci:fn,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let de=b.state.transmissionRenderTarget[j.id],xe=j.viewport||G;de.setSize(xe.z*w.transmissionResolutionScale,xe.w*w.transmissionResolutionScale);let we=w.getRenderTarget(),Se=w.getActiveCubeFace(),Ue=w.getActiveMipmapLevel();w.setRenderTarget(de),w.getClearColor(Y),ne=w.getClearAlpha(),ne<1&&w.setClearColor(16777215,.5),w.clear(),Ve&&oe.render(Z);let Oe=w.toneMapping;w.toneMapping=Bn;let Le=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),ee===!0&&_e.setGlobalState(w.clippingPlanes,j),bs(S,Z,j),ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let lt=0,xt=O.length;lt<xt;lt++){let yt=O[lt],{object:ut,geometry:Ne,material:pt,group:rt}=yt;if(pt.side===zt&&ut.layers.test(j.layers)){let Yt=pt.side;pt.side=Mt,pt.needsUpdate=!0,_c(ut,Z,j,Ne,pt,rt),pt.side=Yt,pt.needsUpdate=!0,Je=!0}}Je===!0&&(ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de))}w.setRenderTarget(we,Se,Ue),w.setClearColor(Y,ne),Le!==void 0&&(j.viewport=Le),w.toneMapping=Oe}function bs(S,O,Z){let j=O.isScene===!0?O.overrideMaterial:null;for(let B=0,de=S.length;B<de;B++){let xe=S[B],{object:we,geometry:Se,group:Ue}=xe,Oe=xe.material;Oe.allowOverride===!0&&j!==null&&(Oe=j),we.layers.test(Z.layers)&&_c(we,O,Z,Se,Oe,Ue)}}function _c(S,O,Z,j,B,de){S.onBeforeRender(w,O,Z,j,B,de),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(w,O,Z,j,S,de),B.transparent===!0&&B.side===zt&&B.forceSinglePass===!1?(B.side=Mt,B.needsUpdate=!0,w.renderBufferDirect(Z,O,j,B,S,de),B.side=rn,B.needsUpdate=!0,w.renderBufferDirect(Z,O,j,B,S,de),B.side=zt):w.renderBufferDirect(Z,O,j,B,S,de),S.onAfterRender(w,O,Z,j,B,de)}function Ms(S,O,Z){O.isScene!==!0&&(O=gt);let j=Te.get(S),B=b.state.lights,de=b.state.shadowsArray,xe=B.state.version,we=q.getParameters(S,B.state,de,O,Z),Se=q.getProgramCacheKey(we),Ue=j.programs;j.environment=S.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(S.isMeshStandardMaterial?v:T).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",be),Ue=new Map,j.programs=Ue);let Oe=Ue.get(Se);if(Oe!==void 0){if(j.currentProgram===Oe&&j.lightsStateVersion===xe)return Mc(S,we),Oe}else we.uniforms=q.getUniforms(S),S.onBeforeCompile(we,w),Oe=q.acquireProgram(we,Se),Ue.set(Se,Oe),j.uniforms=we.uniforms;let Le=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=_e.uniform),Mc(S,we),j.needsLights=Lh(S),j.lightsStateVersion=xe,j.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=Oe,j.uniformsList=null,Oe}function bc(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=dr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Mc(S,O){let Z=Te.get(S);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Ih(S,O,Z,j,B){O.isScene!==!0&&(O=gt),ke.resetTextureUnits();let de=O.fog,xe=j.isMeshStandardMaterial?O.environment:null,we=y===null?w.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Mi,Se=(j.isMeshStandardMaterial?v:T).get(j.envMap||xe),Ue=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Oe=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Le=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,lt=!!Z.morphAttributes.color,xt=Bn;j.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(xt=w.toneMapping);let yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=yt!==void 0?yt.length:0,Ne=Te.get(j),pt=b.state.lights;if(ee===!0&&(ue===!0||S!==N)){let Nt=S===N&&j.id===R;_e.setState(j,S,Nt)}let rt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==pt.state.version||Ne.outputColorSpace!==we||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==Se||j.fog===!0&&Ne.fog!==de||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==_e.numPlanes||Ne.numIntersection!==_e.numIntersection)||Ne.vertexAlphas!==Ue||Ne.vertexTangents!==Oe||Ne.morphTargets!==Le||Ne.morphNormals!==Je||Ne.morphColors!==lt||Ne.toneMapping!==xt||Ne.morphTargetsCount!==ut)&&(rt=!0):(rt=!0,Ne.__version=j.version);let Yt=Ne.currentProgram;rt===!0&&(Yt=Ms(j,O,B));let Ni=!1,qt=!1,_r=!1,mt=Yt.getUniforms(),Vt=Ne.uniforms;if(Me.useProgram(Yt.program)&&(Ni=!0,qt=!0,_r=!0),j.id!==R&&(R=j.id,qt=!0),Ni||N!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(I,"projectionMatrix",S.projectionMatrix),mt.setValue(I,"viewMatrix",S.matrixWorldInverse);let Gt=mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(I,ye.setFromMatrixPosition(S.matrixWorld)),nt.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&mt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),N!==S&&(N=S,qt=!0,_r=!0)}if(B.isSkinnedMesh){mt.setOptional(I,B,"bindMatrix"),mt.setOptional(I,B,"bindMatrixInverse");let Nt=B.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(I,"boneTexture",Nt.boneTexture,ke))}B.isBatchedMesh&&(mt.setOptional(I,B,"batchingTexture"),mt.setValue(I,"batchingTexture",B._matricesTexture,ke),mt.setOptional(I,B,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",B._indirectTexture,ke),mt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",B._colorsTexture,ke));let tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Re.update(B,Z,Yt),(qt||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,mt.setValue(I,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Vt.envMap.value=Se,Vt.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=dx()),qt&&(mt.setValue(I,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&Dh(Vt,_r),de&&j.fog===!0&&ve.refreshFogUniforms(Vt,de),ve.refreshMaterialUniforms(Vt,j,K,re,b.state.transmissionRenderTarget[S.id]),dr.upload(I,bc(Ne),Vt,ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(dr.upload(I,bc(Ne),Vt,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&mt.setValue(I,"center",B.center),mt.setValue(I,"modelViewMatrix",B.modelViewMatrix),mt.setValue(I,"normalMatrix",B.normalMatrix),mt.setValue(I,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Nt=j.uniformsGroups;for(let Gt=0,Co=Nt.length;Gt<Co;Gt++){let fi=Nt[Gt];ae.update(fi,Yt),ae.bind(fi,Yt)}}return Yt}function Dh(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Lh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(S,O,Z){let j=Te.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=O,Te.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let Z=Te.get(S);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0};let Nh=I.createFramebuffer();this.setRenderTarget=function(S,O=0,Z=0){y=S,D=O,_=Z;let j=!0,B=null,de=!1,xe=!1;if(S){let Se=Te.get(S);if(Se.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Se.__webglFramebuffer===void 0)ke.setupRenderTarget(S);else if(Se.__hasExternalTextures)ke.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Le=S.depthTexture;if(Se.__boundDepthTexture!==Le){if(Le!==null&&Te.has(Le)&&(S.width!==Le.image.width||S.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);let Oe=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?B=Oe[O][Z]:B=Oe[O],de=!0):S.samples>0&&ke.useMultisampledRTT(S)===!1?B=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[Z]:B=Oe,G.copy(S.viewport),W.copy(S.scissor),H=S.scissorTest}else G.copy(ge).multiplyScalar(K).floor(),W.copy(Ee).multiplyScalar(K).floor(),H=ze;if(Z!==0&&(B=Nh),Me.bindFramebuffer(I.FRAMEBUFFER,B)&&j&&Me.drawBuffers(S,B),Me.viewport(G),Me.scissor(W),Me.setScissorTest(H),de){let Se=Te.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Z)}else if(xe){let Se=O;for(let Ue=0;Ue<S.textures.length;Ue++){let Oe=Te.get(S.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,Z,Se)}}else if(S!==null&&Z!==0){let Se=Te.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,Z)}R=-1},this.readRenderTargetPixels=function(S,O,Z,j,B,de,xe,we=0){if(!(S&&S.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Me.bindFramebuffer(I.FRAMEBUFFER,Se);try{let Ue=S.textures[we],Oe=Ue.format,Le=Ue.type;if(!nt.textureFormatReadable(Oe)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Le)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-j&&Z>=0&&Z<=S.height-B&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(O,Z,j,B,Pe.convert(Oe),Pe.convert(Le),de))}finally{let Ue=y!==null?Te.get(y).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,O,Z,j,B,de,xe,we=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(O>=0&&O<=S.width-j&&Z>=0&&Z<=S.height-B){Me.bindFramebuffer(I.FRAMEBUFFER,Se);let Ue=S.textures[we],Oe=Ue.format,Le=Ue.type;if(!nt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,de.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(O,Z,j,B,Pe.convert(Oe),Pe.convert(Le),0);let lt=y!==null?Te.get(y).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,lt);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Uu(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,de),I.deleteBuffer(Je),I.deleteSync(xt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,Z=0){let j=Math.pow(2,-Z),B=Math.floor(S.image.width*j),de=Math.floor(S.image.height*j),xe=O!==null?O.x:0,we=O!==null?O.y:0;ke.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,xe,we,B,de),Me.unbindTexture()};let Uh=I.createFramebuffer(),Fh=I.createFramebuffer();this.copyTextureToTexture=function(S,O,Z=null,j=null,B=0,de=null){de===null&&(B!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=B,B=0):de=0);let xe,we,Se,Ue,Oe,Le,Je,lt,xt,yt=S.isCompressedTexture?S.mipmaps[de]:S.image;if(Z!==null)xe=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ue=Z.min.x,Oe=Z.min.y,Le=Z.isBox3?Z.min.z:0;else{let tn=Math.pow(2,-B);xe=Math.floor(yt.width*tn),we=Math.floor(yt.height*tn),S.isDataArrayTexture?Se=yt.depth:S.isData3DTexture?Se=Math.floor(yt.depth*tn):Se=1,Ue=0,Oe=0,Le=0}j!==null?(Je=j.x,lt=j.y,xt=j.z):(Je=0,lt=0,xt=0);let ut=Pe.convert(O.format),Ne=Pe.convert(O.type),pt;O.isData3DTexture?(ke.setTexture3D(O,0),pt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ke.setTexture2DArray(O,0),pt=I.TEXTURE_2D_ARRAY):(ke.setTexture2D(O,0),pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let rt=I.getParameter(I.UNPACK_ROW_LENGTH),Yt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),qt=I.getParameter(I.UNPACK_SKIP_ROWS),_r=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Le);let mt=S.isDataArrayTexture||S.isData3DTexture,Vt=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let tn=Te.get(S),Nt=Te.get(O),Gt=Te.get(tn.__renderTarget),Co=Te.get(Nt.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Co.__webglFramebuffer);for(let fi=0;fi<Se;fi++)mt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,B,Le+fi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,de,xt+fi)),I.blitFramebuffer(Ue,Oe,xe,we,Je,lt,xe,we,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Te.has(S)){let tn=Te.get(S),Nt=Te.get(O);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Uh),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fh);for(let Gt=0;Gt<Se;Gt++)mt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,B,Le+Gt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,B),Vt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nt.__webglTexture,de,xt+Gt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nt.__webglTexture,de),B!==0?I.blitFramebuffer(Ue,Oe,xe,we,Je,lt,xe,we,I.COLOR_BUFFER_BIT,I.NEAREST):Vt?I.copyTexSubImage3D(pt,de,Je,lt,xt+Gt,Ue,Oe,xe,we):I.copyTexSubImage2D(pt,de,Je,lt,Ue,Oe,xe,we);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Vt?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(pt,de,Je,lt,xt,xe,we,Se,ut,Ne,yt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(pt,de,Je,lt,xt,xe,we,Se,ut,yt.data):I.texSubImage3D(pt,de,Je,lt,xt,xe,we,Se,ut,Ne,yt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,de,Je,lt,xe,we,ut,Ne,yt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,de,Je,lt,yt.width,yt.height,ut,yt.data):I.texSubImage2D(I.TEXTURE_2D,de,Je,lt,xe,we,ut,Ne,yt);I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Yt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_r),de===0&&O.generateMipmaps&&I.generateMipmap(pt),Me.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ke.setTextureCube(S,0):S.isData3DTexture?ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ke.setTexture2DArray(S,0):ke.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){D=0,_=0,y=null,Me.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function fd(i){let e=new Map,t=Object.freeze([1,0,0]),n=(u,h=1)=>"07-"+String(u).padStart(3,"0")+"-"+String(h).padStart(3,"0");function r(u,h,f){let g=n(u,h);if(e.has(g))throw new Error("Yinelenen pompa par\xE7as\u0131 "+g);let x=Object.freeze([...f.center]);e.set(g,Object.freeze({axis:t,pivot:x,order:e.size,info:Object.freeze({...f,center:x})}))}for(let u=46;u<=56;u++){let h=i.get(n(u));if(!h?.info)throw new Error("Eksik aksesuar di\u015Flisi "+n(u));r(u,1,{...h.info,kind:"Aksesuar kutusu",marker:u===46})}let s=u=>e.get(n(u)).info;function a(u,h,f,g,x="Tahrik mili"){let{center:[,m,p],ratio:M}=s(h);r(u,1,{role:g,kind:x,ratio:M,orbit:0,center:[f,m,p],radius:0,marker:!1})}let o=1.1667*25.4;function l(u,h,f,g,x,m,p){let{center:[,M,b],ratio:k}=s(h),E=p*Math.PI/180,w=m*Math.cos(E),C=m*Math.sin(E);g.forEach((D,_)=>{let y=g.length===1?f:f+(_?" \xB7 arka":" \xB7 \xF6n"),R={teeth:x,kind:f,orbit:0,radius:m/2,marker:_===0};r(u,_+1,{...R,role:y+" \xB7 s\xFCr\xFCc\xFC",ratio:k,center:[D,M,b]}),r(u+1,_+1,{...R,role:y+" \xB7 avare",ratio:-k,center:[D,M+w,b+C]})})}l(74,52,"Ya\u011F bas\u0131n\xE7 pompas\u0131",[1393],7,o,-43.5),l(81,52,"\u0130\xE7 toplama pompas\u0131",[1459.925,1466.075],7,o,-133.5),l(90,54,"D\u0131\u015F toplama pompas\u0131",[1502,1522],7,o,-107),l(114,50,"Yak\u0131t pompas\u0131",[1520],18,18*1.2,210);for(let[u,h,f]of[[30,46,1411.5],[33,47,1437.5],[34,50,1455.531],[35,52,1420.5],[36,54,1475.031],[37,48,1455.531],[38,56,1455.531]])a(u,h,f,s(h).role+" mili");a(71,75,1393,"Ya\u011F bas\u0131n\xE7 pompas\u0131 avare mili","Avare mil"),a(77,82,1476,"\u0130\xE7 toplama avare mili","Avare mil"),a(86,91,1512,"D\u0131\u015F toplama avare mili","Avare mil"),a(58,47,1502.5,"Mar\u015F kavrama man\u015Fonu","Kaplin"),a(108,50,1482.7285,"Yak\u0131t pompas\u0131 giri\u015F kaplini","Kaplin"),a(109,114,1513.45,"Yak\u0131t pompas\u0131 s\xFCr\xFCc\xFC mili"),a(110,115,1516.5,"Yak\u0131t pompas\u0131 avare mili","Avare mil"),a(184,109,1535.45,"Pompa ve FCU ara kaplini","Kaplin"),a(131,184,1538.2,"Ng reg\xFClat\xF6r\xFC g\xF6be\u011Fi","FCU giri\u015Fi"),a(132,131,1549.5,"Ng reg\xFClat\xF6r\xFC devralma mili","FCU giri\u015Fi");function c(u){let h=[];return u.forEach((f,g)=>{e.has(f?.code)&&h.push(g)}),h.sort((f,g)=>e.get(u[f].code).order-e.get(u[g].code).order)}return{group:{key:"pumps",title:"Pompa tahrikleri",direction:1,steps:17,spool:!0,inputLabel:"Giri\u015F",outputLabel:"D\u0131\u015F ya\u011F pompas\u0131",ratio:s(90).ratio,detail:"Aksesuar kutusu, be\u015F ya\u011F pompas\u0131 eleman\u0131n\u0131 ve yak\u0131t pompas\u0131n\u0131 d\xF6nd\xFCr\xFCr."},lookup:u=>e.get(u)??null,indices:c}}var hx=Object.freeze([1,0,0]),pd=Object.freeze([0,0,0]),Wl=(i,e)=>i+"-"+String(e).padStart(3,"0");function md(i,e,t){let n=i*e,r=new Map,s=new Map,a=[{key:"ng",title:"Gaz \xFCreticisi",spool:!0,steps:58,direction:1,ratio:1,inputLabel:"Kompres\xF6r t\xFCrbini",outputLabel:"Kompres\xF6r",detail:"58 kanatl\u0131 t\xFCrbin, \xFC\xE7 eksenel rotor ve santrif\xFCj \xE7ark ayn\u0131 devirde d\xF6ner."},{key:"pt",title:"Serbest t\xFCrbin",spool:!0,steps:41,direction:-1,ratio:n,inputLabel:"Serbest t\xFCrbin",outputLabel:"Pervane mili",detail:"41 kanatl\u0131 t\xFCrbin pervane milini iki planet kademesi \xFCzerinden d\xF6nd\xFCr\xFCr."}];function o(m,p,M,b=pd){if(m.has(p))throw new Error("Yinelenen rotor par\xE7as\u0131 "+p);m.set(p,{axis:hx,pivot:b,info:Object.freeze(M),order:m.size})}function l(m,p,M,b,k=1,E=1,w=null){let C=w?Object.freeze([w[0],0,0]):pd;for(let D=1;D<=E;D++)o(m,Wl(p,D),{role:E===1?M:M+" "+D,kind:b,ratio:k,orbit:0,marker:!!w,center:C,radius:w?w[1]:0})}l(r,"04-005","T\xFCrbin diski","Kompres\xF6r t\xFCrbini",1,1,[693,68]),l(r,"04-006","T\xFCrbin kanad\u0131","58 kanat",1,58),l(r,"04-001","T\xFCrbin ba\u011Flant\u0131 mili","Mil");for(let[m,p]of[["05-001","\xD6n k\xFCt mil"],["05-002","Kompres\xF6r ara borusu"],["05-003","Arka g\xF6bek mili"],["05-004","Labirent rotoru"],["05-005","G\xF6bek ara burcu"]])l(r,m,p,"Kompres\xF6r");let c=[["K1","05-044","05-045","05-048",16,1156],["K2","05-049","05-050","05-053",32,1096],["K3","05-054","05-055","05-058",32,1047]];for(let[m,p,M,b,k,E]of c)l(r,p,m+" rotor diski","Eksenel rotor",1,1,[E,66]),l(r,M,m+" kanad\u0131",k+" kanat",1,k),l(r,b,m+" ara tamburu","Eksenel rotor");l(r,"05-059","\xC7ark g\xF6be\u011Fi","Santrif\xFCj \xE7ark",1,1,[946,104]),l(r,"05-060","Ana kanat","Santrif\xFCj \xE7ark",1,16),l(r,"05-061","Ara kanat","Santrif\xFCj \xE7ark",1,16),l(r,"04-002","Merkez kilit pulu","Kompres\xF6r t\xFCrbini"),l(r,"04-003","Merkez c\u0131vatas\u0131","Kompres\xF6r t\xFCrbini"),l(r,"04-007","K\xF6k per\xE7ini","Kompres\xF6r t\xFCrbini",1,58);for(let[m,p]of[["05-006","Gergi \xE7ubu\u011Fu"],["05-007","Gergi pulu"],["05-008","Gergi somunu"]])l(r,m,p,"Rotor ba\u011Flant\u0131s\u0131",1,6);for(let[m,p]of[["05-009","2. yatak i\xE7 bilezi\u011Fi"],["05-022","1. yatak \xF6n i\xE7 bilezi\u011Fi"],["05-023","1. yatak arka i\xE7 bilezi\u011Fi"],["05-027","\xC7anak pul"],["05-028","Kilit somunu"]])l(r,m,p,"Kompres\xF6r mili");l(r,"05-018","\xD6n mil s\u0131zd\u0131rmazl\u0131k burcu","Kompres\xF6r mili"),l(r,"05-019","\xD6n ara bilezik","Kompres\xF6r mili"),l(r,"06-004","Aksesuar tahrik mili","Aksesuar tahriki"),l(r,"07-030","Aksesuar kutusu giri\u015F mili","Aksesuar tahriki");let d=t.get("07-046-001");o(r,"07-046-001",{...d.info,role:"Aksesuar giri\u015F \xE7ark\u0131",marker:!1},d.pivot),l(s,"03-004","T\xFCrbin diski","Serbest t\xFCrbin",1,1,[619,58]),l(s,"03-005","T\xFCrbin kanad\u0131","41 kanat",1,41),l(s,"03-001","G\xFC\xE7 mili arka ucu","Serbest t\xFCrbin"),l(s,"02-015","G\xFC\xE7 t\xFCrbini mili","Mil"),l(s,"02-031","G\xFCne\u015F kaplini","Tahrik ba\u011Flant\u0131s\u0131"),l(s,"01-036","T\xFCrbin giri\u015F mili","Red\xFCkt\xF6r");function u(m,p,M,b,k,E){let w=[[p,1],[M,k],[b,1]];for(let[C,D]of w)for(let _=1;_<=D;_++){let y=Wl(C,_),{info:R,pivot:N}=t.get(y);o(s,y,{...R,role:m+". kademe \xB7 "+R.role,ratio:R.ratio*E,orbit:R.orbit*E,marker:C===M&&_===1},N),C===M&&o(s,Wl(m===1?"01-025":"01-032",_),{role:m+". kademe \xB7 Planet burcu "+_,kind:"Planet burcu",center:R.center,radius:0,marker:!1,ratio:R.ratio*E,orbit:R.orbit*E},N)}}function h(m,p,M,b,k,E,w){let C=m+". kademe";l(s,M,"\xD6n ta\u015F\u0131y\u0131c\u0131",C,p),l(s,b,"Arka ta\u015F\u0131y\u0131c\u0131",C,p),l(s,k,"Planet pimi",C,p,w),l(s,E,"Planet i\xE7 mili",C,p,w)}u(1,"01-022","01-023","01-024",3,1),h(1,i,"01-027","01-028","01-026","01-088",3);for(let[m,p]of[["01-119","Pim i\xE7i s\xFCzge\xE7"],["01-120","S\xFCzge\xE7 O halkas\u0131"],["01-121","Pim ke\xE7esi"],["01-122","Yar\u0131m ay kamas\u0131"],["01-123","Pim c\u0131vatas\u0131"],["01-124","Pim kilit pulu"]])l(s,m,p,"1. kademe",i,3);l(s,"01-076","Ya\u011F k\u0131s\u0131c\u0131s\u0131","1. kademe",i,3),l(s,"01-087","Kanal k\xF6r tapas\u0131","1. kademe",i,3),l(s,"01-037","Ara kaplin","Kademe ba\u011Flant\u0131s\u0131",i),l(s,"01-038","Esnek ara bilezik","Kademe ba\u011Flant\u0131s\u0131",i),u(2,"01-029","01-030","01-031",5,i),h(2,n,"01-034","01-035","01-033","01-118",5);for(let[m,p]of[["01-075","Ya\u011F memesi"],["01-085","Meme c\u0131vatas\u0131"],["01-086","Meme kilit pulu"]])l(s,m,p,"2. kademe",n,5);l(s,"01-001","Pervane mili","\xC7\u0131k\u0131\u015F flan\u015F\u0131",n,1,[8,55]),l(s,"01-002","Pervane ya\u011F borusu","Pervane mili",n),l(s,"01-108","Ya\u011F aktar\u0131m adapt\xF6r\xFC","Pervane mili",n),l(s,"01-117","Konumlama pimi","Pervane flan\u015F\u0131",n,2);let f=t.get("01-045-001");o(s,"01-045-001",{...f.info,role:"\xC7\u0131k\u0131\u015F konik \xE7ark\u0131",ratio:n,marker:!1},f.pivot),l(s,"01-125","Konik \xE7ark kilit pulu","Pervane mili",n),l(s,"01-016","6. yatak i\xE7 bilezi\u011Fi","Pervane mili",n),l(s,"01-020","5. yatak i\xE7 bilezi\u011Fi","Pervane mili",n),l(s,"03-002","Merkez kilit pulu","Serbest t\xFCrbin"),l(s,"03-003","Merkez c\u0131vatas\u0131","Serbest t\xFCrbin"),l(s,"03-006","K\xF6k per\xE7ini","Serbest t\xFCrbin",1,41);for(let[m,p]of[["02-016","4. yatak \xF6n i\xE7 bilezi\u011Fi"],["02-017","4. yatak arka i\xE7 bilezi\u011Fi"],["02-021","3. yatak i\xE7 bilezi\u011Fi"],["02-029","Kilit somunu"],["02-030","Emniyet pulu"],["02-032","Konum halkas\u0131"],["02-044","Labirent rotoru"],["02-050","\xD6n segman"],["02-051","Arka segman"]])l(s,m,p,"G\xFC\xE7 mili");function g(m,p){return m==="ng"?r.get(p):m==="pt"?s.get(p):null}function x(m,p){let M=[],b=[];p.forEach((E,w)=>{g(m,E?.code)&&(E.code.endsWith("-001")?M:b).push(w)});let k=(E,w)=>g(m,p[E].code).order-g(m,p[w].code).order;return M.sort(k).concat(b.sort(k))}return{trains:a,lookup:g,indices:x}}var Yl=2*Math.PI,ql=Object.freeze([1,0,0]),fx=Object.freeze([0,0,0]),mr=new Map;function fs(i,e,t,n=ql,r=t.center){Object.freeze(t.center),mr.set(e,{key:i,info:Object.freeze(t),axis:Object.freeze(n),pivot:Object.freeze(r)})}function gd(i,e,t){return[i,e*Math.cos(t),e*Math.sin(t)]}function xd(i,e,t,n,r,s,a,o){let l=r/(r+a),c=n*(r+s)/2,d=l-(1-l)*r/s,u=(h,f,g,x,m,p=0)=>fs(i,h,{teeth:f,role:g,ratio:x,orbit:p,center:m,radius:f*n/2});u(`01-0${e}-001`,r,"G\xFCne\u015F",1,[t,0,0]);for(let h=0;h<o;h++){let f=gd(t,c,Yl*h/o);u(`01-0${e+1}-00${h+1}`,s,`Planet ${h+1}`,d,f,l)}return u(`01-0${e+2}-001`,a,"Sabit \xE7ember",0,[t,0,0]),l}var yd=xd("planet1",22,282.37,1.27,27,45,117,3),vd=xd("planet2",29,206,2.54,46,19,84,5);function _d(i,e,t,n){let[,r,s]=gd(0,e,t*Yl/360);return{role:i,y:r,z:s,ratio:n}}function gr(i,e,t,n,r,s,a,o,l){let c=_d(a,o,l,-t.ratio*n/r),d=Math.hypot(c.y-t.y,c.z-t.z)/(n+r),u=(h,f,g,x)=>fs("agb",`07-0${h}-001`,{teeth:x,role:g.role,ratio:g.ratio,orbit:0,center:[f,g.y,g.z],radius:x*d});return mr.has(`07-0${i}-001`)||u(i,i===46?1440:s,t,n),u(e,s,c,r),c}var bd=_d("Giri\u015F",0,0,1),Md=gr(46,47,bd,17,58,1437,"Mar\u015F",76.5,104),px=gr(46,48,bd,17,53,1443,"Y\xFCksek devir B",71.4,171.5),mx=gr(49,50,Md,49,86,1431,"Yak\u0131t",114,30),gx=gr(51,52,mx,49,73,1449,"\u0130\xE7 ya\u011F pompas\u0131",96.5,-43.5);gr(53,54,gx,50,55,1437,"D\u0131\u015F ya\u011F pompas\u0131",108,-107);gr(55,56,px,35,55,1449,"Hidrolik C",117,-148.5);var ho=[93.1+40,0,0],Kl=40/21,Zl=2.2105*25.4/2-.175*25.4/2*21/Math.hypot(40,21),Xl=Zl*Kl;fs("bevel","01-045-001",{teeth:40,role:"Pervane mili",ratio:1,orbit:0,radius:Xl,center:[ho[0]-Zl,0,0]},ql,ho);for(let[i,e,t,n]of[["01-046-001","Nf takometresi",1,0],["01-051-001","Pervane reg\xFClat\xF6r\xFC",0,1],["01-056-001","A\u015F\u0131r\u0131 devir reg\xFClat\xF6r\xFC",-1,0]])fs("bevel",i,{teeth:21,role:e,ratio:Kl,orbit:0,radius:Zl,center:[ho[0],t*Xl,n*Xl]},[0,t,n],ho);var hs=mr.get("01-046-001");for(let[i,e,t]of[["01-047-001","Nf tahrik mili","Mil"],["01-128-001","Kare tahrik eki","3102469-02"],["01-129-001","Tahrik eki pimi 1","MS9486-04"],["01-129-002","Tahrik eki pimi 2","MS9486-04"],["01-130-001","Takojenerat\xF6r giri\u015F mili","Kare u\xE7"]])fs(hs.key,i,{role:e,kind:t,ratio:hs.info.ratio,orbit:0,center:hs.pivot,radius:0,marker:!1},hs.axis,hs.pivot);var xx=[{key:"planet1",title:"Birinci kademe",detail:"\xDC\xE7 planet sabit \xE7emberin i\xE7inde yuvarlan\u0131r.",inputLabel:"G\xFCne\u015F",outputLabel:"Ta\u015F\u0131y\u0131c\u0131",ratio:yd,direction:-1},{key:"planet2",title:"\u0130kinci kademe",detail:"Be\u015F planet ta\u015F\u0131y\u0131c\u0131yla birlikte pervane milini s\xFCrer.",inputLabel:"G\xFCne\u015F",outputLabel:"Ta\u015F\u0131y\u0131c\u0131",ratio:vd,direction:-1},{key:"agb",title:"Aksesuar kutusu",detail:"Giri\u015F \xE7ark\u0131 mar\u015F ve y\xFCksek devir B millerini s\xFCrer.",inputLabel:"Giri\u015F",outputLabel:"Mar\u015F",ratio:Md.ratio,direction:1},{key:"bevel",title:"Konik tahrik",detail:"Her pinyon kendi tablas\u0131na d\u0131\u015Far\u0131dan bak\u0131ld\u0131\u011F\u0131nda saat y\xF6n\xFCnde d\xF6ner.",inputLabel:"Pervane mili",outputLabel:"Pinyon",ratio:Kl,direction:-1}],jl=md(yd,vd,mr),$l=fd(mr),En=[...xx,...jl.trains,$l.group];function Jl(i,e){if(i==="pumps")return $l.lookup(e?.code);let t=mr.get(e?.code);return t&&t.key===i?t:jl.lookup(i,e?.code)??null}function Sd(i,e){if(i==="pumps")return $l.indices(e);if(i==="ng"||i==="pt")return jl.indices(i,e);let t=[];return e.forEach((n,r)=>{Jl(i,n)&&t.push(r)}),t}function _t(i,e){return Jl(i,e)?.info??null}function Ql(i,e,t){let n=Jl(i,e);if(!n)return{pivot:fx,axis:ql,angle:0,orbit:0};let{pivot:r,axis:s,info:a}=n,o=Yl*t;if(!Number.isFinite(o))throw new RangeError("Giri\u015F turu sonlu olmal\u0131.");let l=(a.ratio-a.orbit)*o,c=a.orbit*o;return{pivot:r,axis:s,angle:l||0,orbit:c||0}}var ps=new je,ec=new je,yx=new F;function Ad({pivot:i,axis:e,angle:t,orbit:n}){let[r,s,a]=i;return ps.makeTranslation(r,s,a),ps.multiply(ec.makeRotationAxis(yx.fromArray(e),t)),ps.multiply(ec.makeTranslation(-r,-s,-a)),n&&ps.premultiply(ec.makeRotationX(n)),ps}function ci(i,e,t){let n=Ql(i,e,t);return!n.angle&&!n.orbit?e.world.copy(e.local):e.world.multiplyMatrices(Ad(n),e.local)}function wd(i,e,t,n){let r=_t(i,e);if(!r)return null;let s=Ql(i,e,t);return n.fromArray(r.center),s.axis[0]?n.y+=.78*r.radius:n.x+=.78*r.radius,n.applyMatrix4(Ad(s))}var Td=En.find(i=>i.key==="ng"),tc=En.find(i=>i.key==="pt"),fo=2*Math.PI;function Ed(i,e,t=e){return _t("ng",i)?ci("ng",i,Td.direction*e/fo):_t("pt",i)?ci("pt",i,tc.direction*t/fo):_t("bevel",i)?ci("bevel",i,tc.direction*tc.ratio*t/fo):_t("pumps",i)?ci("pumps",i,Td.direction*e/fo):i.world.copy(i.local)}var nc=[["T\xFCm motor",780,0,1710,670,"Hava sa\u011Fdan girer. Turkuaz rotor kompres\xF6r\xFC, alt\u0131n renkli g\xFC\xE7 t\xFCrbini pervane milini d\xF6nd\xFCr\xFCr. Yanma odas\u0131nda y\xF6n de\u011Fi\u015Ftiren gaz, iki ba\u011F\u0131ms\u0131z t\xFCrbinden ge\xE7er ve iki yan egzoza ayr\u0131l\u0131r."],["S\u0131k\u0131\u015Ft\u0131rma",1070,92,590,380,"\xDC\xE7 eksenel kademe havay\u0131 s\u0131k\u0131\u015Ft\u0131r\u0131r. Santrif\xFCj \xE7ark havay\u0131 d\u0131\u015Fa savurur. Dif\xFCz\xF6rde ak\u0131\u015F yava\u015Flar ve statik bas\u0131n\xE7 artar."],["Yanma",797,151,348,232,"14 meme yak\u0131t\u0131 \xE7evresel y\xF6nde p\xFCsk\xFCrt\xFCr. \u0130lk ate\u015Flemeden sonra yanma s\xFCrekli devam eder. Havan\u0131n bir b\xF6l\xFCm\xFC g\xF6mle\u011Fi so\u011Futur ve s\u0131cak gaz\u0131 seyreltir."],["T\xFCrbinler",662,52,670,460,"\u0130lk t\xFCrbin kompres\xF6r\xFC d\xF6nd\xFCr\xFCr. Gaz\u0131n kalan enerjisi mekanik olarak ba\u011F\u0131ms\u0131z g\xFC\xE7 t\xFCrbinini ve red\xFCkt\xF6r \xFCzerinden pervane milini d\xF6nd\xFCr\xFCr."],["Red\xFCkt\xF6r",195,0,480,395,"\u0130ki planet kademesi devri d\xFC\u015F\xFCr\xFCr. Modelde g\xFC\xE7 t\xFCrbininin 1.040 turuna kar\u015F\u0131l\u0131k pervane mili 69 tur atar. Di\u015Flerin kavramas\u0131n\u0131 a\u015Fa\u011F\u0131daki 3B ba\u011Flant\u0131lardan izleyebilirsin."]],vx=[[1280,264],[1280,195],[1273,145],[1250,111],[1210,99],[1155,96],[1095,98],[1047,100],[1010,98],[985,101],[967,116],[960,139],[960,162],[954,181],[937,190],[912,190],[887,201],[860,213],[812,212],[781,210],[749,207],[731,198],[723,189],[723,182],[729,182],[746,179],[767,174]],_x=[[767,174],[813,174],[838,171],[855,160],[866,142],[864,120],[850,103],[831,95],[804,93],[734,93],[692,94],[657,94],[621,99],[590,115],[548,129],[486,142],[476,166]],kd=[];for(let i of[1,-1])for(let[e,t,n]of[[vx,"#4ce4ff",105],[_x,"#ff8b41",142],[[[761,255],[761,211],[761,174]],"#ffe366",58],[[[799,212],[799,183]],"#4ce4ff",46]]){let r=new Xr(e.map(([s,a])=>new Ce(s,a*i)));kd.push({points:r.getSpacedPoints(Math.ceil(r.getLength()/2)),color:t,speed:n})}function Cd({solids:i,loadAll:e,motor:t,enter:n,busy:r}){let s=K=>document.getElementById(K),a=s("cycle"),o=s("cy-stage"),l=s("cy-flow"),c=l.getContext("2d"),d,u,h,f,g=[],x=0,m=0,p=!1,M=0,b=0,k=-1,E,w,C,D,_,y=matchMedia("(prefers-reduced-motion: reduce)");function R(){if(d)return;d=new fr({canvas:s("cy-model"),alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),d.localClippingEnabled=!0,u=new On(-1,1,1,-1,1,6e3),u.up.set(0,0,1),h=new hn,f=new hn;for(let pe of[h,f]){let ge=new An(16777215,2.4);ge.position.set(1,-2,3),pe.add(ge,new Kr(15857919,11189970,1.5))}let K=new Ai({side:zt,shininess:28,clippingPlanes:[new It(new F(0,1,0),0)]}),he=new Map;for(let pe of i){let ge=["ng","pt","bevel","pumps"].some(ze=>_t(ze,pe));if(!ge&&!pe.retained)continue;let Ee=pe.geo.uuid+ge;he.has(Ee)||he.set(Ee,[]),he.get(Ee).push({...pe,world:pe.local.clone(),moving:ge})}for(let pe of he.values()){let ge=new Sn(pe[0].geo,K,pe.length);ge.frustumCulled=!1,pe.forEach((Ee,ze)=>{ge.setMatrixAt(ze,Ee.local),ge.setColorAt(ze,Ee.moving?new Be(_t("ng",Ee)?"#4bbbcf":"#d69d5d"):new Be(Ee.color).lerp(new Be("#466076"),.66))}),pe[0].moving?(f.add(ge),g.push([ge,pe])):h.add(ge)}}function N(){if(!a.open||!d)return;let[,K,he,pe,ge]=nc[x];if(w=o.clientWidth,C=o.clientHeight,!w||!C)return;let Ee=Math.min(devicePixelRatio,1.5,1500/w);E=Math.min(w/pe,C/ge),D=w/2-K*E,_=C/2+he*E,u.position.set(K,-2500,he),u.lookAt(K,0,he),Object.assign(u,{left:-w/2/E,right:w/2/E,top:C/2/E,bottom:-C/2/E}),u.updateProjectionMatrix(),d.setSize(Math.round(w*Ee),Math.round(C*Ee),!1),l.width=s("cy-still").width=d.domElement.width,l.height=s("cy-still").height=d.domElement.height,c.setTransform(Ee,0,0,Ee,0,0),d.render(h,u),s("cy-still").getContext("2d").drawImage(d.domElement,0,0),k=-1,G()}function G(){if(w){if(k<0||Math.abs(m-k)>.052){for(let[K,he]of g)he.forEach((pe,ge)=>K.setMatrixAt(ge,Ed(pe,m*1.82,m*1.31))),K.instanceMatrix.needsUpdate=!0;d.render(f,u),k=m}if(c.clearRect(0,0,w,C),!!s("cy-path").checked){c.save(),c.translate(D,_),c.scale(E,-E);for(let K of[1,-1]){c.save(),c.scale(1,K);let he=c.createRadialGradient(796,174,1,796,174,43);if(he.addColorStop(0,"#fff2ae"),he.addColorStop(.48,"#ff8a20db"),he.addColorStop(1,"#f73d0600"),c.fillStyle=he,c.beginPath(),c.ellipse(796,174,43,14+Math.sin(m*11)*1.6,0,0,7),c.fill(),x===2)for(let pe=0;pe<40;pe++){let ge=(m*.86+pe*.618)%1,Ee=2+10*Math.sin(ge*Math.PI);c.fillStyle=pe%3?"#ffed9c":"#fffbe5",c.globalAlpha=.85*(1-ge),c.beginPath(),c.arc(764+ge*72,174+Ee*Math.sin(pe*2.4+ge*5),1.1,0,7),c.fill()}c.restore()}for(let{points:K,color:he,speed:pe}of kd){let ge=Math.max(2,2.1/E);c.beginPath();for(let ze of K)c.lineTo(ze.x,ze.y);c.strokeStyle="#061927a8",c.lineWidth=ge*3.4,c.stroke(),c.strokeStyle=he,c.lineWidth=ge*1.3,c.globalAlpha=.76,c.stroke(),c.globalAlpha=1;let Ee=Math.ceil(K.length/Math.max(23,33/E));for(let ze=0;ze<Ee;ze++){let Q=Math.floor((m*pe/2+ze*(K.length-1)/Ee)%(K.length-1)),ee=K[Q],ue=K[Q+1];c.save(),c.translate(ee.x,ee.y),c.rotate(Math.atan2(ue.y-ee.y,ue.x-ee.x)),c.fillStyle=he,c.beginPath(),c.moveTo(ge*3,0),c.lineTo(-ge*2,ge*1.8),c.lineTo(-ge*2,-ge*1.8),c.closePath(),c.fill(),c.restore()}}c.restore()}}}function W(K){!p||!a.open||(m+=Math.max(0,Math.min(.09,(K-M)/1e3))*Number(s("cy-speed").value),M=K,G(),b=requestAnimationFrame(W))}function H(K){cancelAnimationFrame(b),p=K,M=performance.now(),s("cy-play").textContent=K?"\u2161 Duraklat":"\u25B6 Oynat",K&&(b=requestAnimationFrame(W))}function Y(K){x=K,s("cy-note").textContent=nc[K][5],Array.from(s("cy-steps").children).forEach((he,pe)=>he.setAttribute("aria-pressed",String(pe===K))),N()}nc.forEach(([K],he)=>{let pe=document.createElement("button");pe.textContent=K,pe.onclick=()=>Y(he),s("cy-steps").append(pe)}),s("cy-play").onclick=()=>H(!p),s("cy-path").onchange=G,s("cy-close").onclick=()=>a.close(),a.onclose=()=>{H(!1),location.hash==="#cycle"&&history.replaceState(null,"",location.pathname+location.search)};for(let K of a.querySelectorAll("[data-jump]"))K.onclick=()=>{a.close(),n(K.dataset.jump,!0)};new ResizeObserver(N).observe(o);let ne=location.hash==="#cycle";function X(){r()||a.open||(t.pause(),R(),a.showModal(),Y(0),H(!y.matches))}s("cycle-open").hidden=!1,s("cycle-open").onclick=()=>{r()||(ne=!0,re())};function re(){if(!(!ne||r())){if(i.some(K=>!K.geo)){e();return}ne=!1,X()}}return{ready:re}}var bx=[["Red\xFCkt\xF6r","Birinci planet kademesinin hareketi",[282,0,32],.2,-1,{drive:"planet1"}],["G\xFC\xE7 t\xFCrbini","Serbest t\xFCrbinden pervane miline g\xFC\xE7 aktar\u0131m\u0131",[625,0,-90],.29,1,{drive:"pt"}],["Kompres\xF6r","Gaz \xFCreticisi ve kompres\xF6r kademelerinin hareketi",[1160,0,82],.65,-1,{drive:"ng"}],["Aksesuar kutusu","Aksesuar kutusundaki di\u015Flilerin hareketi",[1449,0,-24],.8,1,{drive:"agb"}]];function Rd(i,e,t,n){let r=h=>document.getElementById(h),s=r("landmarks"),a=r("points-toggle"),o=h=>document.createElementNS("http://www.w3.org/2000/svg",h),l=o("svg");l.setAttribute("aria-hidden","true"),s.append(l);let c=bx.map(([h,f,g,x,m,p])=>{let M=o("path"),b=o("circle");b.setAttribute("r",4),l.append(M,b);let k=document.createElement("button");return k.className="callout",k.textContent=h,k.title=f,k.setAttribute("aria-label",h+" \xB7 "+f),k.onclick=()=>e(p),s.append(k),{button:k,line:M,dot:b,v:new F(...g),column:x,sign:m}}),d=!0,u=new F;return a.onclick=()=>{d=s.hidden,d?t():n()},(h,f,g,x)=>{let m=!document.body.hasAttribute("data-starter")&&i.mode==="all"&&!i.only&&!i.hidden.size&&!i.groupsOff.size&&!i.amount&&i.picked===null&&g>=370&&f>=300;if(!m&&a.hidden&&s.hidden)return;a.hidden=!m;let p=document.querySelector('[data-view="hero"]').getAttribute("aria-pressed")==="true";if(s.hidden=!(m&&d&&p&&x),a.setAttribute("aria-pressed",String(!s.hidden)),a.title=s.hidden?"Par\xE7a adlar\u0131yla 3B g\xF6r\xFCn\xFCme d\xF6n":"Par\xE7a adlar\u0131n\u0131 gizle",s.hidden)return;let M=Math.min(.27*f+48,g/2-88);for(let b of c){let{button:k,line:E,dot:w,v:C,column:D,sign:_}=b,y=k.offsetWidth/2,R=Math.round(Math.min(f-y-12,Math.max(y+12,f*D))),N=Math.round(g/2+_*M);k.style.left=R+"px",k.style.top=N+"px",u.copy(C).project(h);let G=Math.round((1+u.x)*f/2),W=Math.round((1-u.y)*g/2),H=(N+W)/2;E.setAttribute("d","M"+G+" "+W+" L"+G+" "+H+" L"+R+" "+(N+H)/2+" V"+N),w.setAttribute("cx",G),w.setAttribute("cy",W)}}}var Pd=4,ms=1e-8;function Mx(i,e,t,n){let{index:r,attributes:{position:s},drawRange:a}=i,o=Math.min(r?.count??s.count,a.start+a.count),l=new xn,c=new F,d=new F,u=new F,h=g=>r?r.getX(g):g,f=1/0;for(let g=a.start;g+2<o;g+=3){l.setFromAttributeAndIndices(s,h(g),h(g+1),h(g+2));let{a:x,b:m,c:p}=l;if(x.applyMatrix4(e),m.applyMatrix4(e),p.applyMatrix4(e),(m.x-x.x)*(p.y-x.y)===(m.y-x.y)*(p.x-x.x))continue;l.closestPointToPoint(t,c);let M=c.distanceTo(t);M<=n+ms&&M<f&&(f=M,d.copy(c),l.getMidpoint(u))}if(Number.isFinite(f))return{nearest:d,inside:u,distance:f}}function Id(i,e,t,n,r,s){if(!(r>0&&s>0))return;let a=new je().makeScale(r/2,s/2,0).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),o=new F(e.x*r/2,e.y*s/2,0),l=new Dt,c=new je,d=new je,u=[],h=new Set;for(let M of n){if(!M.visible||!M.layers.test(i.layers))continue;let b=M.geometry;b.boundingBox||b.computeBoundingBox();let k=M.isInstancedMesh?M.count:1;for(let E=0;E<k;E++){d.multiplyMatrices(a,M.matrixWorld),M.isInstancedMesh&&(M.getMatrixAt(E,c),d.multiply(c)),l.copy(b.boundingBox).applyMatrix4(d);let w=l.distanceToPoint(o);w>Pd+ms||(w<ms&&h.add(M),u.push({mesh:M,screen:d.clone(),min:w}))}}i.setFromCamera(e,t);let f=i.intersectObjects([...h],!1)[0];if(f||!u.length)return f;let g=new Ce;function x(M,b){return g.set(2*b.x/r,2*b.y/s),i.setFromCamera(g,t),i.intersectObject(M,!1)[0]}let m,p=Pd;try{for(let{mesh:M,screen:b,min:k}of u.sort((E,w)=>E.min-w.min)){if(k>p+ms)break;let E=Mx(M.geometry,b,o,p);if(!E)continue;let{nearest:w,inside:C,distance:D}=E,_=x(M,w)??x(M,w.lerp(C,1e-5/Math.max(1,C.distanceTo(w))));_&&(!m||D<p-ms||_.distance<m.distance)&&(m=_,p=D)}return m}finally{i.setFromCamera(e,t)}}var Sx=new Intl.NumberFormat("tr-TR",{maximumFractionDigits:2}),po=(...i)=>new F(...i),ic=i=>!i.drive&&!i.amount;function Dd(i,e){return{position:i.position.toArray(),target:e.target.toArray(),up:i.up.toArray(),zoom:i.zoom}}function Ld(i,e,t){let n=l=>Array.isArray(l)&&l.length===3&&[0,1,2].every(c=>Number.isFinite(l[c]));if(!t||![t.position,t.target,t.up].every(n)||!Number.isFinite(t.zoom)||t.zoom<e.minZoom||t.zoom>e.maxZoom)return!1;let r=po(...t.up),s=po(...t.target),a=po(...t.position),o=a.clone().sub(s);return![r,o].every(l=>l.lengthSq()>0&&Number.isFinite(l.lengthSq()))||o.normalize().cross(r.normalize()).lengthSq()<1e-20?!1:(i.position.copy(a),i.up.copy(r),e.target.copy(s),i.zoom=t.zoom,i.updateProjectionMatrix(),e.update(),i.updateMatrixWorld(),!0)}function Nd(){let i;function e(){i=null}function t(s){i=s.isPrimary&&s.button===0?{x:s.clientX,y:s.clientY,id:s.pointerId}:null}function n(s){i&&(i.id!==s.pointerId||Math.hypot(i.x-s.clientX,i.y-s.clientY)>5)&&e()}function r(s){n(s);let a=!!i&&s.isPrimary&&s.button===0;return e(),a}return{down:t,move:n,up:r,cancel:e}}function Ud(i,e,t){let n=t&&t.distanceToPoint(e.origin)<0&&e.direction.dot(t.normal)>0,r=new Map,s=null;for(let{object:a,point:o,instanceId:l,face:c}of i){if(!a.visible||a.material?.visible===!1||a.userData.visibleIds&&a.userData.visibleIds[l]===void 0||t&&t.distanceToPoint(o)<-1e-5)continue;if(!n)return o;if(s??(s=o),!c)continue;r.has(a)||r.set(a,new Set);let d=r.get(a);if(d.has(l))continue;d.add(l);let u=a.matrixWorld.clone();if(a.isInstancedMesh){let f=new je;a.getMatrixAt(l,f),u.multiply(f)}if(c.normal.clone().applyMatrix3(new Ge().getNormalMatrix(u)).dot(e.direction)>1e-9)return e.intersectPlane(t,po())}return s}function Fd(i,e,t,n){let r=i.ownerDocument;function s(_,y,R){let N=r.createElement(_);return N.id="measure-"+y,R&&(N.textContent=R),N}function a(_,y={}){let R=r.createElementNS("http://www.w3.org/2000/svg",_);for(let[N,G]of Object.entries(y))R.setAttribute(N,G);return R}let o=s("div","layer");o.hidden=!0;let l=a("svg",{"aria-hidden":"true"}),c=a("line",{class:"measure-halo"}),d=a("line");d.id="measure-line",l.append(c,d);let u=["A","B"].map(_=>{let y=a("g"),R=a("g"),N=a("text",{y:"0.35em","text-anchor":"middle"});return N.textContent=_,R.append(a("circle",{r:9}),N),y.append(a("circle",{r:4}),R),l.append(y),{group:y,tag:R}}),h=s("div","result");h.setAttribute("aria-hidden","true");let f=s("div","tools"),g=s("div","copy"),x=s("span","status");f.setAttribute("role","group"),f.setAttribute("aria-label","3B mesafe \xF6l\xE7\xFCm\xFC"),x.setAttribute("role","status"),x.setAttribute("aria-atomic","true"),g.append(x,s("small","note","\xDC\xE7gen a\u011Fdan yakla\u015F\u0131k \xF6l\xE7\xFC"));let m=s("button","clear","Temizle"),p=s("button","cancel","\xC7\u0131k");m.type=p.type="button",m.setAttribute("aria-label","\xD6l\xE7\xFCy\xFC temizle"),p.setAttribute("aria-label","\xD6l\xE7\xFCmden \xE7\u0131k"),p.title="\xD6l\xE7\xFCmden \xE7\u0131k (Esc)",f.append(g,m,p),o.append(l,h,f),i.append(o),e?.setAttribute("aria-controls",o.id),e?.setAttribute("aria-pressed","false");let M=[],b=()=>!o.hidden;function k(){M=[],m.disabled=!0,h.hidden=!0,l.style.display="none",x.textContent=t.mode==="oil"?"A i\xE7in kanal se\xE7":"A i\xE7in y\xFCzey se\xE7"}function E(){b()&&(o.hidden=!0,i.classList.toggle("measuring",!1),e?.setAttribute("aria-pressed","false"),k(),n())}function w(){return b()||!ic(t)?(E(),!1):(k(),o.hidden=!1,i.classList.toggle("measuring",!0),e?.setAttribute("aria-pressed","true"),n(),!0)}m.onclick=()=>{k(),n()},p.onclick=()=>{E(),e?.focus()};function C(_){if(b()){if(!ic(t))return E();if(!_){x.textContent=t.mode==="oil"?"Kanal se\xE7ilemedi":"Y\xFCzey se\xE7ilemedi";return}if(M.length===2&&k(),M.push(_.clone()),m.disabled=!1,M.length===1)x.textContent=t.mode==="oil"?"B i\xE7in kanal se\xE7":"B i\xE7in y\xFCzey se\xE7";else{let y=M[0].distanceTo(M[1]);h.textContent="\u2248 "+Sx.format(y)+" mm",x.textContent="A\u2013B "+h.textContent}n()}}function D(_,y,R){if(!b())return;if(!ic(t))return E();if(!y||!R||!M.length)return;let N=M.map(H=>{let Y=H.clone().project(_);return{x:(1+Y.x)*y/2,y:(1-Y.y)*R/2}}),[G,W]=N;l.style.display="",h.hidden=!W;for(let H of[c,d])H.setAttribute("visibility",W?"visible":"hidden"),W&&(H.setAttribute("x1",G.x),H.setAttribute("y1",G.y),H.setAttribute("x2",W.x),H.setAttribute("y2",W.y));if(u.forEach(({group:H,tag:Y},ne)=>{let X=N[ne];if(H.setAttribute("visibility",X?"visible":"hidden"),!X)return;H.setAttribute("transform","translate("+X.x+","+X.y+")");let re=(ne===0?-1:1)*(W&&W.x<G.x?-1:1),K=X.x<26?15:X.x>y-26?-15:15*re,he=X.y<22?13:X.y>R-22?-13:10*re;Y.setAttribute("transform","translate("+K+","+he+")")}),W){let H=(G.x+W.x)/2,Y=(G.y+W.y)/2,ne=Math.min(y/2,75),X=Math.abs(W.y-G.y)>Math.abs(W.x-G.x),re=X?H+(H<y/2?77:-77):H,K=X?Y:Y+(Y<95?34:-34);h.style.left=Math.max(ne,Math.min(y-ne,re))+"px",h.style.top=Math.max(Math.min(76,R/2),Math.min(R-90,K))+"px"}}return{active:b,toggle:w,cancel:E,take:C,render:D}}var Od={type:"change"},sc={type:"start"},zd={type:"end"},mo=new Si,Bd=new It,Ax=Math.cos(70*cs.DEG2RAD),wt=new F,Xt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rc=1e-6,go=class extends Jr{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new sn,this._lastTargetPosition=new F,this._quat=new sn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new F,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tx.bind(this),this._onPointerDown=wx.bind(this),this._onPointerUp=Ex.bind(this),this._onContextMenu=Lx.bind(this),this._onMouseWheel=Rx.bind(this),this._onKeyDown=Px.bind(this),this._onTouchStart=Ix.bind(this),this._onTouchMove=Dx.bind(this),this._onMouseDown=kx.bind(this),this._onMouseMove=Cx.bind(this),this._interceptControlDown=Nx.bind(this),this._interceptControlUp=Ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Od),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;wt.copy(t).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Xt:n>Math.PI&&(n-=Xt),r<-Math.PI?r+=Xt:r>Math.PI&&(r-=Xt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=wt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mo.origin.copy(this.object.position),mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mo.direction))<Ax?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),mo.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rc||this._lastTargetPosition.distanceToSquared(this.target)>rc?(this.dispatchEvent(Od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xt/60*this.autoRotateSpeed*e:Xt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wt.setFromMatrixColumn(t,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,t){this.screenSpacePanning===!0?wt.setFromMatrixColumn(t,1):(wt.setFromMatrixColumn(t,0),wt.crossVectors(this.object.up,wt)),wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;wt.copy(r).sub(this.target);let s=wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Xt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function wx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Tx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ex(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zd),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(sc)}function Cx(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Rx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(sc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(zd))}function Px(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ix(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(sc)}function Dx(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function Lx(i){this.enabled!==!1&&i.preventDefault()}function Nx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xo=class extends hn{constructor(){super();let e=new Qn;e.deleteAttribute("uv");let t=new ti({side:Mt}),n=new ti,r=new Zr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ft(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Sn(e,n,6),o=new kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ft(e,xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ft(e,xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new ft(e,xr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let u=new ft(e,xr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new ft(e,xr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new ft(e,xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function xr(i){return new Yr({color:0,emissive:16777215,emissiveIntensity:i})}var yo=["all","cut","core","oil"];function gs(i){return i.toLocaleLowerCase("tr-TR").replaceAll("\u0131","i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim()}function Vd(i,e){let t=gs(i);if(t.startsWith("oil ")){let s=e.flatMap((a,o)=>a.endsWith(" "+t)?[o]:[]);if(s.length)return s}let n=i.trim().match(/^p?((?:sg)?\d{2}[-_\s]\d{3}(?:[-_\s]\d{3})?)$/i);if(n){let s=gs(n[1]);return e.flatMap((a,o)=>{let l=a.match(/(?:^| )((?:sg)?\d{2} \d{3} \d{3})$/u)?.[1];if(!l)return[];let c=s.startsWith("sg")?l:l.replace(/^sg/,"");return c===s||c.startsWith(s+" ")?[o]:[]})}let r=t.split(" ").filter(Boolean);return e.map((s,a)=>r.every(o=>s.includes(o))?a:-1).filter(s=>s>=0)}function xs(){return{mode:"all",groupsOff:new Set,hidden:new Set,only:null,picked:null,amount:0,kind:"all",circuit:"",context:"ghost"}}function ui(i,e,t){return i.mode==="oil"!=!!e.oil||e.oil&&i.circuit&&e.circuit!==i.circuit||e.oil&&i.kind!=="all"&&i.kind!==e.subset?!1:(!i.only||i.only.has(t))&&!i.hidden.has(t)&&!i.groupsOff.has(e.group)&&!(i.mode==="core"&&e.role==="shell")}function ys(i){i.groupsOff.clear(),i.hidden.clear(),i.only=null,i.kind="all",i.circuit=""}function ac(i,e,t){i.only&&!i.only.has(t)&&(i.only=null),i.groupsOff.delete(e.group),i.hidden.delete(t),i.mode==="core"&&e.role==="shell"&&(i.mode="all"),e.oil&&i.kind!==e.subset&&(i.kind="all"),e.oil&&i.circuit!==e.circuit&&(i.circuit=""),i.picked=t}function Gd(i,e,t,n){i.only=null,n?(i.groupsOff.delete(e),t.forEach(r=>i.hidden.delete(r))):i.groupsOff.add(e)}function mn(i,e){return i.only?.size===e.length&&e.every(t=>i.only.has(t))}function di(i,e){i.only=mn(i,e)?null:new Set(e)}function vo(i,e){let t=Number(i);return t===8?[0,0,620*e]:[(t-4)*172*e,0,0]}function Hd(i,e,t,n){let r=Math.max(1,i),s=Math.max(1,e),a=Math.min(48,r*.065),o=Math.min(96,s*.2);return Math.min((r-2*a)/Math.max(1,t),(s-2*o)/Math.max(1,n))}function Xd(i,e){let t=1/0,n=-1/0,r=1/0,s=-1/0,a=e[0],o=e[1],l=e[2],c=e[3],d=e[4],u=e[5],h=e[6],f=e[7];for(let g=0;g<i.length;g+=3){let x=i[g],m=i[g+1],p=i[g+2],M=a*x+o*m+l*p+c,b=d*x+u*m+h*p+f;M<t&&(t=M),M>n&&(n=M),b<r&&(r=b),b>s&&(s=b)}return{x0:t,x1:n,y0:r,y1:s}}var Wd=1e-5;function _o(i,e,t,n=0){if(e!=="x"&&e!=="y")throw new RangeError("Kesit ekseni x veya y olmal\u0131.");let r=e==="x"?i.x0+n:i.y0,a=(e==="x"?i.x1+n:i.y1)>t+Wd;return{retained:a,crosses:a&&r<t-Wd}}var Gn=i=>document.getElementById(i),kn=(...i)=>new F(...i),oc={hero:[-.56,-1,.39],drive:[1,-.34,.22],stack:[1,-.7,.32],gear:[-1,-.21,.14],rotor:[-1,-.48,.25],iso:[-1,-1,1],front:[-1,0,0],side:[0,-1,0],top:[0,-1e-6,1]};function Fx(i,e){let t=new xo,n=new hr(e);i.environment=n.fromScene(t,.035).texture,i.environmentRotation.x=Math.PI/2,i.environmentIntensity=.64,n.dispose(),t.dispose();let r=new An(16774623,1.9);r.position.set(-260,-1740,2400),r.target.position.set(790,0,0),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-1450,right:1450,top:1250,bottom:-1250,near:100,far:5400}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-3e-4,r.shadow.normalBias=1.15,r.shadow.radius=2;let s=new An(15136511,1.75);s.position.set(2,4,3);let a=new An(13294831,.55);a.position.set(-1,-1.3,-.8),i.add(r,r.target,s,a),e.shadowMap.enabled=!0,e.shadowMap.type=Qr,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let o=document.createElement("canvas");o.width=256,o.height=256;let l=o.getContext("2d"),c=l.createRadialGradient(128,128,0,128,128,128);for(let[h,f]of[[0,.3],[.46,.19],[.78,.06],[1,0]])c.addColorStop(h,"rgba(25,46,63,"+f+")");l.fillStyle=c,l.fillRect(0,0,256,256);let d=new Gr(o);d.colorSpace=Ft;let u=new ft(new ei(1,1),new Fn({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));return u.renderOrder=1,i.add(u),u}function Ox(i){function e(n,r){return new Fn({side:n,clippingPlanes:i,colorWrite:!1,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilFunc:Ir,stencilFail:r,stencilZFail:r,stencilZPass:r})}let t=new ft(new ei(1e4,1e4),new Wt({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"void main(){float d=mod(gl_FragCoord.x-gl_FragCoord.y,7.0);float l=smoothstep(0.0,1.4,min(d,7.0-d));gl_FragColor=vec4(mix(vec3(.61,.30,.14),vec3(.93,.65,.35),l),1.0);}",side:rn,stencilWrite:!0,stencilRef:0,stencilFunc:_l,stencilFail:ls,stencilZFail:ls,stencilZPass:ls}));return t.rotation.x=Math.PI/2,t.position.x=790,t.renderOrder=-1,{cap:t,masks:[e(Mt,yl),e(rn,vl)]}}function Bx(i,e,t,n,r,s){let{parts:a,geometries:o}=i,l=new Map,c=new Map;return a.forEach((d,u)=>{if(d.local||!o[d.m])return;d.local=new je().set(...d.matrix),d.world=d.local.clone(),d.shade=new Be(d.color);let h=o[d.m];if(d.local.determinant()<0){if(!c.has(d.m)){let f=h.clone().scale(-1,1,1),g=f.index.array;for(let x=0;x<g.length;x+=3){let m=g[x];g[x]=g[x+2],g[x+2]=m}c.set(d.m,f)}d.local.scale(kn(-1,1,1)),h=c.get(d.m)}d.geo=h,d.oil||(d.bounds=Xd(o[d.m].attributes.position.array,d.matrix),Object.assign(d,_o(d.bounds,"y",0))),l.has(h)||l.set(h,[]),l.get(h).push(u)}),[...l.entries()].map(([d,u])=>{u.sort((m,p)=>Number(a[p].crosses)-Number(a[m].crosses));let h=!!a[u[0]].oil,f=new Sn(d,h?s:t,u.length);f.instanceMatrix.setUsage(Ml),f.castShadow=!h,f.receiveShadow=!h,f.frustumCulled=!1,f.userData.visibleIds=[];let g=[];function x(){h||g.length||n.forEach((m,p)=>{let M=new Sn(d,m,1);M.instanceMatrix=f.instanceMatrix,M.frustumCulled=!1,M.renderOrder=-3+p,e.add(M),g.push(M)})}return(h?r:e).add(f),{mesh:f,ids:u,stencil:g,oil:h,ensureMasks:x}})}function zx(){let i=Gn("axes"),e=r=>document.createElementNS("http://www.w3.org/2000/svg",r),t=["X","Y","Z"].map((r,s)=>{let a=e("g"),o=e("line"),l=e("text"),c=["#b9503c","#16826b","#346ba3"][s];return o.setAttribute("stroke",c),l.setAttribute("fill",c),l.textContent=r,a.append(o,l),i.append(a),{line:o,label:l}}),n=e("circle");return n.setAttribute("r","2.8"),n.setAttribute("fill","#415568"),n.setAttribute("stroke","#fff"),i.append(n),r=>{let s=r.matrixWorldInverse.elements;t.forEach(({line:c,label:d},u)=>{let h=s[u*4],f=-s[u*4+1],g=Math.hypot(h,f);c.setAttribute("x2",23*h),c.setAttribute("y2",23*f),d.setAttribute("x",23*h+9*h/Math.max(.1,g)),d.setAttribute("y",23*f+9*f/Math.max(.1,g)),d.setAttribute("opacity",Math.min(1,Math.max(0,(g-.13)*6)))});let a=115/r.zoom,o=10**Math.floor(Math.log10(a)),l=[5,2,1].find(c=>c*o<=a)*o;Gn("scale").querySelector("span").textContent=l.toLocaleString("tr-TR",{maximumFractionDigits:3})+" mm",Gn("scale").querySelector("div").style.width=l*r.zoom+"px"}}function Yd(i,e,t,n,r,s){let{parts:a}=i,o=Gn("engine"),l=new fr({canvas:o,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});l.toneMapping=_a,l.toneMappingExposure=1.02,l.localClippingEnabled=!0,l.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let c=new hn,d=Fx(c,l),u=new On(-1,1,1,-1,.1,4e4);u.up.set(0,0,1),u.position.set(...oc.hero).multiplyScalar(1e4);let h=new go(u,o);h.zoomToCursor=!0,h.zoomSpeed=1.15,h.minZoom=.012,h.maxZoom=200,h.screenSpacePanning=!0;let f=[new It(kn(0,1,0),0)],{cap:g,masks:x}=Ox(f),m=new ti({side:zt,metalness:.63,roughness:.34,clipShadows:!0}),p=m.clone();Object.assign(p,{transparent:!0,opacity:.23,blending:an,depthWrite:!0,premultipliedAlpha:!0,forceSinglePass:!0});let M=new hn,b=new An(16777215,1.85);b.position.set(-2,-3,4),M.add(new jr(16777215,1.65),b);let k=new Ai({side:zt,shininess:27,specular:3422264,toneMapped:!1}),E=[];function w(){E.push(...Bx(i,c,m,x,M,k))}let C=new ft(new Jt,new Fn({color:"#00f2e4",opacity:.24,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));C.matrixAutoUpdate=!1,C.renderOrder=2;let D=new Be("#00b6b5");c.add(g,C);let _=zx(),y=new $r,R=new Ce,N=new Dt,G=new Dt,W=new Dt,H=new je,Y=[],ne=[],X,re,K=!0,he=!1,pe,ge,Ee=u.position.clone().normalize(),ze=Gn("markers"),Q=Rd(e,r,s,We),ee=Nd(),ue=Fd(Gn("viewport"),Gn("measure-toggle"),e,We),De=kn(),ye=[];function He(){if(ye.length=0,ze.replaceChildren(),ze.hidden=!e.drive||!e.markers,!ze.hidden)for(let T of Y){let v=a[T],L=_t(e.drive,v);if(!L?.ratio||L.marker===!1&&T!==e.picked)continue;let $=document.createElement("i");$.className=e.picked===T?"picked":L.ratio===1?"input":"",ze.append($),ye.push({p:v,dot:$})}}function gt(){for(let{p:T,dot:v}of ye){if(!(_t(e.drive,T)?.marker===!1?T.geo.boundingBox.getCenter(De).applyMatrix4(T.world):wd(e.drive,T,e.turns,De))){v.hidden=!0;continue}v.hidden=!1,De.project(u);let $=(1+De.x)*X/2,J=(1-De.y)*re/2;v.style.transform="translate3d("+$+"px,"+J+"px,0)"}}function Ve(){if(e.drive){for(let T of ne){let v=T.userData.visibleIds;for(let L=0;L<v.length;L++){let $=v[L],J=a[$];ci(e.drive,J,e.turns),T.setMatrixAt(L,J.world),$===e.picked&&(C.matrix.copy(J.world),C.matrixWorldNeedsUpdate=!0)}T.instanceMatrix.needsUpdate=!0,T.boundingSphere=null}We()}}function We(){he||(he=!0,requestAnimationFrame(()=>{he=!1,d.visible=Y.length>1&&!e.only&&u.position.z-h.target.z>10&&e.mode!=="cut"&&e.mode!=="oil",l.render(c,u),e.mode==="oil"&&(l.autoClear=!1,l.clearDepth(),l.render(M,u),l.autoClear=!0),_(u),ye.length&&gt(),Q(u,X,re,K),ue.render(u,X,re)}))}function I(T=!1){if(!Y.length||!X||!re)return;let v=u.position.clone().sub(h.target);u.updateMatrixWorld(),G.makeEmpty();for(let J of Y){if(T&&J!==e.picked)continue;let q=a[J];H.multiplyMatrices(u.matrixWorldInverse,q.world),G.union(N.copy(q.geo.boundingBox).applyMatrix4(H))}if(G.isEmpty())return;let L=G.getSize(kn()),$=G.getCenter(kn()).applyMatrix4(u.matrixWorld);h.target.copy($),u.position.copy($).add(v),u.zoom=cs.clamp(Hd(X,re,L.x,L.y)*(T?.84:1),h.minZoom,h.maxZoom),u.updateProjectionMatrix(),K=!T,ge=T?e.picked:void 0,h.update(),We()}function Xe({fitAll:T=!1,shadow:v=!0}={}){(e.drive||e.amount)&&ue.cancel(),pe!==void 0&&(e.only?.size!==1||!e.only.has(pe))&&(pe=void 0,u.up.set(0,0,1),h.update());let L=e.mode==="cut",$=e.mode==="oil",J=$&&e.context!=="bare",q=J&&!e.only&&!e.circuit&&e.kind==="all",ve=0;m.clippingPlanes=L?f:null,C.material.clippingPlanes=L?f:null,C.material.color.set($?"#fffaca":"#00f2e4");let se=$?M:c;if(se!==C.parent&&se.add(C),g.visible=L,L){let ce=e.axis==="x";f[0].normal.set(ce?1:0,ce?0:1,0),f[0].constant=-e.pos,g.rotation.set(ce?0:Math.PI/2,ce?-Math.PI/2:0,0),g.position.set(ce?e.pos:790,ce?0:e.pos,0)}W.makeEmpty(),ne.length=0,Y.length=0,C.visible=!1;for(let{mesh:ce,ids:_e,stencil:ie,oil:oe,ensureMasks:Re}of E){L&&!oe&&_e.length>1&&_e.sort((P,ae)=>Number(a[ae].crosses)-Number(a[P].crosses));let Ae=J&&!oe;oe||(ce.material=Ae&&e.context==="ghost"?p:m);let fe=ce.userData.visibleIds;fe.length=0;let Pe=0;for(let P of _e){let ae=a[P];if(!Ae&&(!ui(e,ae,P)||L&&!ae.retained))continue;e.drive?ci(e.drive,ae,e.turns):ae.world.copy(ae.local);let[A,,z]=vo(ae.group,e.amount);ae.world.elements[12]+=A,ae.world.elements[14]+=z,W.union(N.copy(ae.geo.boundingBox).applyMatrix4(ae.world));let V=fe.length;ce.setMatrixAt(V,ae.world),ce.setColorAt(V,!oe&&P===e.picked&&e.only?.size!==1?D:ae.shade),P===e.picked&&(C.geometry=ae.geo,C.matrix.copy(ae.world),C.matrixWorldNeedsUpdate=!0,C.visible=e.only?.size!==1),ae.crosses&&Pe++,fe.push(P),Ae||ve++,(!Ae||q)&&Y.push(P)}ce.count=fe.length,ce.visible=ce.count>0,ce.visible&&(ce.castShadow=ce.receiveShadow=!oe&&!e.drive&&!Ae,Ae||ne.push(ce),ce.instanceMatrix.needsUpdate=!0,ce.instanceColor.needsUpdate=!0,ce.boundingSphere=null),L&&Pe>0&&Re();for(let P of ie)P.count=Pe,P.visible=L&&Pe>0}if(Y.length){let ce=W.getSize(kn());W.getCenter(d.position),d.position.z=W.min.z-9,d.scale.set(ce.x*1.46,Math.max(16,ce.y*1.4),1)}return He(),v&&!e.drive&&(l.shadowMap.needsUpdate=!0),T&&I(),We(),ve}function Ye(T){T in oc&&(pe=void 0,u.up.set(0,0,1),Me(kn(...oc[T]).normalize()))}function nt(T,v){let L=a[T],$=L.geo.boundingBox.getCenter(kn()).applyMatrix4(L.world),J=kn(0,$.y,$.z).normalize(),q=v?.layers[5],ve=-.56,se=1;if(q&&v.type!=="\xC7ark a\xE7\u0131n\u0131m\u0131"){let[_e,ie]=q.points[0],[oe,Re]=q.points[q.edge];ve=(Re-ie)/q.chord,se=(oe-_e)/q.chord}let ce=kn(ve,-J.z*se,J.y*se).addScaledVector(J,.2).normalize();pe=T,u.up.copy(J),Me(ce),n()}function Me(T){u.position.copy(T).multiplyScalar(1e4).add(h.target),h.update(),Ee.copy(T),I()}function st(){X=o.clientWidth,re=o.clientHeight,!(!X||!re)&&(l.setSize(X,re,!1),Object.assign(u,{left:-X/2,right:X/2,top:re/2,bottom:-re/2}),u.updateProjectionMatrix(),(K||ge!==void 0&&ge===e.picked)&&I(!K),We())}h.addEventListener("start",()=>{K=!1,ge=void 0}),h.addEventListener("change",()=>{let T=u.position.clone().sub(h.target).normalize();T.distanceToSquared(Ee)>1e-8&&(Ee.copy(T),n()),We()}),o.addEventListener("pointerdown",ee.down),o.addEventListener("pointermove",ee.move),o.addEventListener("pointercancel",ee.cancel),o.addEventListener("pointerup",T=>{if(!ee.up(T)||document.body.dataset.ready!=="yes")return;let v=o.getBoundingClientRect();if(!v.width||!v.height||T.clientX<v.left||T.clientX>v.right||T.clientY<v.top||T.clientY>v.bottom)return;R.set(2*(T.clientX-v.left)/v.width-1,1-2*(T.clientY-v.top)/v.height),u.updateMatrixWorld(),y.setFromCamera(R,u);let L;if(e.mode==="oil"){if(L=Id(y,R,u,ne,v.width,v.height),ue.active())return ue.take(L?.point)}else{let $=y.intersectObjects(ne,!1),J=e.mode==="cut"?f[0]:null;if(ue.active())return ue.take(Ud($,y.ray,J));L=$.find(q=>!J||J.distanceToPoint(q.point)>=-1e-4)}t(L?L.object.userData.visibleIds[L.instanceId]:null)}),o.addEventListener("dblclick",()=>{ue.active()||I(e.picked!==null)}),o.addEventListener("webglcontextlost",T=>{T.preventDefault(),Gn("loading").hidden=!1,Gn("loading").textContent="Grafik ba\u011Flant\u0131s\u0131 kesildi. Sayfay\u0131 yenileyerek tekrar dene."}),o.addEventListener("webglcontextrestored",()=>window.location.reload()),new ResizeObserver(st).observe(o),st();function Te(T){return Ld(u,h,T)?(K=!1,ge=pe=void 0,We(),!0):!1}let ke={toggle(){return ee.cancel(),ue.toggle()},cancel(){ee.cancel(),ue.cancel()},active:ue.active};return{update:Xe,fit:I,align:Ye,bladeView:nt,addLoaded:w,motion:Ve,markers:()=>{He(),We()},measure:ke,snapshot:()=>Dd(u,h),restore:Te}}function lc(i){return{...i,hidden:new Set(i.hidden),groupsOff:new Set(i.groupsOff),only:i.only?new Set(i.only):null}}function cc(i){return JSON.stringify([i.mode,i.drive||"",i.returnDrive||"",i.picked,i.amount,i.mode==="cut"?[i.axis,i.pos]:null,i.mode==="oil"?[i.kind,i.context,i.circuit]:null,[...i.groupsOff],[...i.hidden],i.only?[...i.only]:null])}function qd(i=32){if(!Number.isInteger(i)||i<2)throw new RangeError("history size");let e=[],t=-1;function n(o,l=!1){if(!l&&t>=0&&e[t].key===o.key){e[t]=o;return}e.splice(t+1),e.push(o),e.length>i&&e.shift(),t=e.length-1}function r(o){t>=0&&o.key===e[t].key&&(e[t]=o)}function s(o){return(o===1||o===-1)&&t>=0&&t+o>=0&&t+o<e.length}function a(o){return s(o)?(t+=o,e[t]):null}return{save:n,update:r,can:s,move:a}}var Vx=[{id:"nf-ek",featured:!0,short:"Nf tahriki",title:"Takometre tahriki",text:"Nf milinin kare tahrik ekini ve iki sabitleme pimini bul.",spec:{subsystem:"nf-ek"}},{id:"fcu-baypas",featured:!0,short:"FCU baypas\u0131",title:"Yak\u0131t baypas valfi",text:"Diyafram\u0131, yay tablas\u0131n\u0131 ve bimetal diskleri incele.",spec:{subsystem:"fcu-baypas"}},{id:"donus-boru",featured:!0,short:"Ya\u011F d\xF6n\xFC\u015F\xFC",title:"Ya\u011F d\xF6n\xFC\u015F borular\u0131",text:"E04 ve E05 hatlar\u0131nda boru kesitlerini kar\u015F\u0131la\u015Ft\u0131r.",spec:{subsystem:"donus-boru"}},{id:"mil",short:"G\xFC\xE7 mili",title:"G\xFC\xE7 mili ve yataklar",text:"190,373 mm\u2019lik mili ve iki yatak yuvas\u0131n\u0131 birlikte incele.",spec:{subsystem:"mil"}},{id:"kanat",short:"K2 kanad\u0131",title:"Kompres\xF6r kanad\u0131",text:"Kanat kesitini a\xE7\u0131p k\xF6kten uca de\u011Fi\u015Fimi ve kord fark\u0131n\u0131 g\xF6r.",spec:{part:"05-050-001",isolate:!0}},{id:"konik",short:"Konik di\u015Fli",title:"\xD6n konik di\u015Fliler",text:"40 di\u015Fli \xE7ark\u0131n \xFC\xE7 pinyonu nas\u0131l d\xF6nd\xFCrd\xFC\u011F\xFCn\xFC izle.",spec:{drive:"bevel"}},{id:"planet",short:"Planetler",title:"Planet ya\u011Flamas\u0131",text:"K20 giri\u015Fini, K21 olu\u011Funu ve planet pimlerine giden kollar\u0131 bul.",spec:{mode:"oil",circuit:"K"}},{id:"yag",short:"Ya\u011F hatt\u0131",title:"Ana bas\u0131n\xE7 borusu",text:"E01 hatt\u0131n\u0131 filtreden \xF6n red\xFCkt\xF6re kadar tek ba\u015F\u0131na g\xF6r.",spec:{part:"OIL-E01",isolate:!0}},{id:"fcu",short:"Yak\u0131t kontrol\xFC",title:"Yak\u0131t dozaj valfi",text:"Enine kesitte i\u011Fneyi ve P1 ile P2 yak\u0131t ge\xE7i\u015Flerini incele.",spec:{mode:"cut",axis:"x",pos:1544.5,subsystem:"fcu-dozaj"}}];function Kd({starter:i,visit:e,pause:t}){let n=l=>document.getElementById(l);if(i)return n("explore-tip").hidden=!0,{open(){},sync(){}};let r=JSON.parse(n("inspect-previews").textContent),s=n("explore");function a(){s.open||document.body.dataset.ready!=="yes"||(t(),s.showModal(),n("explore-list").scrollTop=0)}function o(l,c){let d=document.createElement("button");d.type="button",d.dataset[c?"jump":"inspect"]=l.id;let u=document.createElement("img");u.alt="",u.draggable=!1,u.src=r[l.id];let h=document.createElement("strong");if(h.textContent=c?l.short:l.title,d.append(u,h),c)d.title=l.title;else{let f=document.createElement("span");f.textContent=l.text,d.append(f)}return d.addEventListener("click",()=>{s.close(),e(l.spec),n("engine").focus({preventScroll:!0})}),d}for(let l of Vx)n(l.featured?"explore-new":"explore-core").append(o(l,!1)),["mil","kanat","konik","yag"].includes(l.id)&&n("shortcut-list").append(o(l,!0));return n("explore-open").hidden=!1,n("explore-open").addEventListener("click",a),n("explore-all").addEventListener("click",a),n("explore-close").addEventListener("click",()=>s.close()),s.addEventListener("click",l=>{if(l.target!==s)return;let c=s.getBoundingClientRect();(l.clientX<c.left||l.clientX>c.right||l.clientY<c.top||l.clientY>c.bottom)&&s.close()}),{open:a,sync(l){n("shortcuts").hidden=!l}}}function Gx(i,e){let t=i?.attributes?.position,n=t?.array,r=i?.index?.array;if(!n?.length||n.length%3||t.itemSize!==3||e?.length!==16||!e.every(Number.isFinite))return null;let s=r?r.length:n.length/3;if(!s||s%3||i.index&&!r)return null;let a=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let l=0;l<s;l++){let c=r?r[l]:l;if(!Number.isInteger(c)||c<0||3*c>=n.length)return null;let d=3*c,u=n[d],h=n[d+1],f=n[d+2];for(let g=0;g<3;g++){let x=4*g,m=u*e[x]+h*e[x+1]+f*e[x+2]+e[x+3];if(!Number.isFinite(m))return null;m<a[g]&&(a[g]=m),m>o[g]&&(o[g]=m)}}return{low:a,high:o,size:o.map((l,c)=>l-a[c])}}var Zd=["X","Y","Z"],Hx=new Intl.NumberFormat("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2}),bo=i=>Hx.format(Math.abs(i)<.005?0:i),jd=i=>!i?.oil&&/^((?:SG)?0[1-8]-\d{3})-\d{3}$/.exec(i?.code)?.[1];function $d({host:i,model:e,parts:t}){let n=new Map;for(let C of t){let D=jd(C);D&&n.set(D,(n.get(D)||0)+1)}let r=i.ownerDocument;function s(C,D,_){let y=r.createElement(D);return _&&(y.textContent=_),C.append(y),y}i.hidden=!0;let a=s(i,"details"),o=s(a,"summary"),l=r.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("viewBox","0 0 24 24"),l.setAttribute("aria-hidden","true");let c=r.createElementNS(l.namespaceURI,"path");c.setAttribute("d","M2 15 15 2l7 7L9 22z M5 12l3 3 M8 9l2 2 M11 6l3 3 M14 3l2 2"),l.append(c),o.append(l),s(o,"span","\xD6l\xE7\xFCler");let d=s(o,"span"),u=s(a,"div"),h=s(u,"dl"),f=Zd.map(C=>{let D=s(h,"div");return s(D,"dt",C),s(D,"dd")}),g=s(u,"dl"),x=s(g,"div");s(x,"dt","X istasyonu");let m=s(x,"dd"),p=s(g,"div"),M=s(p,"dt"),b=s(p,"dd"),k=s(u,"p"),E=null;function w(C){let D=Number.isInteger(C)&&C>=0?t[C]:null,_=D&&e.geometries?.[D.m];if(_&&E?.id===C&&E.geometry===_)return;let y=_&&Gx(_,D.matrix);if(!y){E=null,i.hidden=!0;return}E={id:C,geometry:_};let{low:R,high:N,size:G}=y,W=G.indexOf(Math.max(...G));d.textContent=Zd[W]+" \u2248 "+bo(G[W])+" mm",f.forEach((Y,ne)=>{Y.textContent=bo(G[ne])+" mm"}),m.textContent=bo(R[0])+" \u2026 "+bo(N[0])+" mm";let H=jd(D);p.hidden=!H,H&&(M.textContent=H+" ailesi",b.textContent=n.get(H)+" adet"),k.textContent=D.oil||D.code?.startsWith("OIL-")?"Ya\u011F mastar\u0131n\u0131n montaj eksenlerindeki yakla\u015F\u0131k a\u011F \xF6l\xE7\xFCleri.":"Montaj eksenlerindeki yakla\u015F\u0131k a\u011F \xF6l\xE7\xFCleri.",i.hidden=!1}return{show:w}}async function Wx(i,{size:e,raw:t}){let n=new Uint8Array(t),r=0,a=i.pipeThrough(new TransformStream({transform(l,c){if(r+=l.byteLength,r>e)throw new Error("network");c.enqueue(l)}})).pipeThrough(new DecompressionStream("gzip")).getReader(),o=0;try{for(;;){let{value:l,done:c}=await a.read();if(c)break;if(l.byteLength>t-o)throw new Error("network");n.set(l,o),o+=l.byteLength}if(r!==e||o!==t)throw new Error("network");return n}catch(l){throw await a.cancel().catch(()=>{}),l}finally{a.releaseLock()}}async function Xx(i,e){for(let t=0;t<2&&!e.aborted;t++)try{let n={signal:e};t&&(n.cache="reload");let r=await fetch("./"+i.file,n);if(!r.ok){if(await r.body?.cancel().catch(()=>{}),r.status<500&&![408,425,429].includes(r.status))break;continue}return await Wx(r.body,i)}catch{}throw new Error("network")}async function Jd(i,e,t){let n=i.reduce((l,c)=>l+c.size,0),r=new AbortController,s=0,a=0;async function o(){for(;s<i.length&&!r.signal.aborted;){let l=i[s++],c=await Xx(l,r.signal);if(r.signal.aborted)return;t(l,c),a+=l.size,e(a,n)}}try{await Promise.all(Array.from({length:Math.min(4,i.length)},o))}catch(l){throw r.abort(),l}}function Yx(i,e){if(!(i instanceof Uint8Array)||!Array.isArray(e))throw new TypeError("Invalid geometry input");let t=0;for(let n of e){if(!Array.isArray(n)||n.length!==3)throw new TypeError("Invalid mesh span");let[r,s,a]=n;if(r!==t||!Number.isSafeInteger(s)||!Number.isSafeInteger(a)||s<0||a<0||s%3||a%3)throw new RangeError("Invalid geometry layout");if(t+=8*s+4*a,t>i.byteLength)throw new RangeError("Truncated geometry data")}if(t!==i.byteLength)throw new RangeError("Geometry size mismatch")}function qx(i,e,t,n,r){let s=n/3;for(let a=0;a<3;a++){let o=r===2&&a===0?1:r,l=0;for(let c=0,d=t+4*a,u=t+4*s*a;c<s;c++,d+=12,u++){let h=i.getUint32(d,!0),f=h;if(o!==0){let g=o===1?l:i.getUint32(d-4*a,!0),x=h-g|0;f=x<<1^x>>31,l=h}e[u]=f,e[u+s]=f>>>8,e[u+2*s]=f>>>16,e[u+3*s]=f>>>24}}}function uc(i,e,t){return i[e]|i[e+t]<<8|i[e+2*t]<<16|i[e+3*t]<<24}function dc(i){return i>>>1^-(i&1)}function Kx(i,e,t,n,r){let s=n/3,a=0,o=0,l=0;for(let c=0,d=t;c<s;c++,d+=12){let u=uc(i,t+c,s),h=uc(i,t+c+4*s,s),f=uc(i,t+c+8*s,s);r===0?(a=u,o=h,l=f):(a=a+dc(u)|0,o=(r===2?a:o)+dc(h)|0,l=(r===2?a:l)+dc(f)|0),e.setUint32(d,a,!0),e.setUint32(d+4,o,!0),e.setUint32(d+8,l,!0)}}function Zx(i,e,t){Yx(i,e);let n=new Uint8Array(i.byteLength),r=t?i:new DataView(i.buffer,i.byteOffset,i.byteLength),s=t?new DataView(n.buffer):n,a=t?Kx:qx;for(let[o,l,c]of e)a(r,s,o,l,1),a(r,s,o+4*l,l,0),a(r,s,o+8*l,c,2);return n}function Qd(i,e){return Zx(i,e,!0)}var yr=i=>document.getElementById(i),jx=i=>(i/1e6).toLocaleString("tr-TR",{maximumFractionDigits:2});async function $x(i,e,t){let n=i.reduce((s,a)=>s+a.size,0),r=0;for(let s of i){let a=yr(s.file),o=Uint8Array.from(atob(a.textContent),d=>d.charCodeAt(0)),l=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),c=await new Response(l).arrayBuffer();if(c.byteLength!==s.raw||o.length!==s.size)throw new Error("Geometri boyutu");t(s,new Uint8Array(c)),a.remove(),r+=s.size,e(r,n)}}function eh(){let i=JSON.parse(yr("metadata").textContent);if(yr("metadata").remove(),!window.DecompressionStream||!window.TransformStream)throw new Error("G\xFCncel bir taray\u0131c\u0131 gerekli.");let e=new Array(i.meshes.length),t=!!yr(i.blocks[0].file);function n({ids:a},o){let l=0,c=a.map(u=>{let[,h,f]=i.meshes[u],g=[l,h,f];return l+=8*h+4*f,g}),d=Qd(o,c);for(let u=0;u<c.length;u++){let[h,f,g]=c[u],x=new Jt,m=d.byteOffset+h;x.setAttribute("position",new Et(new Float32Array(d.buffer,m,f),3)),x.setAttribute("normal",new Et(new Float32Array(d.buffer,m+4*f,f),3));let p=new Uint32Array(d.buffer,m+8*f,g);x.setIndex(new Et(f/3<=65535?new Uint16Array(p):p,1)),x.computeBoundingBox(),x.computeBoundingSphere(),e[a[u]]=x}}function r(a,o){let l=new Set,c=a.mode==="oil"&&a.context!=="bare";return o.forEach((d,u)=>{!e[d.m]&&(c&&!d.oil||ui(a,d,u))&&l.add(d.m)}),l.size?i.blocks.filter(d=>d.ids.some(u=>l.has(u))):[]}async function s(a){let o=yr("load-label"),l=yr("load-bar"),c=(d,u)=>{let h=Math.floor(d*100/u);l.value=h,o.textContent=(t?"Model a\xE7\u0131l\u0131yor":"Model y\xFCkleniyor")+" \xB7 %"+h+" \xB7 "+jx(u)+" MB"};c(0,a.reduce((d,u)=>d+u.size,0)),await(t?$x:Jd)(a,c,n),o.textContent="Par\xE7alar birle\u015Ftiriliyor\u2026"}return{...i,geometries:e,missing:r,load:s}}var hc=new Map(En.map(i=>[i.key,i])),Jx=37468,Qx=33235;function ey(i,e){let t=hc.get(i);if(!t||!Number.isFinite(e)||e<0||e>100)throw new RangeError("\xD6rnek aral\u0131\u011F\u0131");let n=i==="ng"||i==="agb"||i==="pumps"?"Ng":"Nf",r=n==="Ng"?Jx:Qx,s=i==="planet2"?hc.get("planet1").ratio:i==="bevel"?hc.get("pt").ratio:1,a=r*e/100,o=a*s;return{source:n,shaft:a,reference:r,input:o,output:Math.abs(o*t.ratio),inputName:t.inputLabel,outputName:t.outputLabel}}var fc=i=>i.toLocaleString("tr-TR",{maximumFractionDigits:2});function th(i,e){let t=e("rpm-percent");function n(){let r=Number(t.value),s=ey(i,r);e("rpm-percent-label").textContent=s.source+" %"+r,t.setAttribute("aria-valuetext",s.source+" y\xFCzde "+r),e("rpm-reference").textContent="%100 "+s.source+" = "+fc(s.reference)+" dev/dak",e("rpm-input-name").textContent=s.inputName,e("rpm-output-name").textContent=s.outputName,e("rpm-input").textContent=fc(s.input),e("rpm-output").textContent=fc(s.output);let a=s.source==="Ng"?"Ng gaz \xFCreticisinin devridir. Serbest t\xFCrbinin h\u0131z\u0131 bu de\u011Ferden \xE7\u0131kar\u0131lamaz.":"Nf serbest t\xFCrbinin devridir. %100 Nf ile model yakla\u015F\u0131k 2.205 dev/dak pervane h\u0131z\u0131 verir. Sertifikadaki 2.200 ayr\u0131 bir referanst\u0131r.";e("rpm-note").textContent=a}t.value="100",t.oninput=n,n()}var ty=[.25,.5,1,2],ny=360/15;function nh(){let i=0,e=0,t=0,n=()=>i+e/360;function r(s){if(!s)return n();let a=e===360,o=a?0:e,l=i+(a?1:0)+Math.floor(s/360),c=s%360-t,d=o+c,u=d-o-c;if(Math.abs(d-360)<=2*Number.EPSILON*360&&(d=360,u=0),d>=360&&(d-=360,l++),!Number.isSafeInteger(l))throw new RangeError("Tur say\u0131s\u0131 say\u0131sal s\u0131n\u0131r\u0131 a\u015Ft\u0131.");return i=l,e=d,t=u,n()}return{advance(s,a=1){if(!Number.isFinite(s)||s<0||!ty.includes(a))throw new RangeError("S\xFCre negatif olamaz. H\u0131z 0,25, 0,5, 1 veya 2 olmal\u0131.");return r(s*ny*a)},step(s){if(!Number.isSafeInteger(s)||s<1)throw new RangeError("Di\u015F say\u0131s\u0131 pozitif bir tam say\u0131 olmal\u0131.");return r(360/s)},seek(s){if(!Number.isFinite(s)||s<0||s>360)throw new RangeError("A\xE7\u0131 0\xB0 ile 360\xB0 aras\u0131nda olmal\u0131.");return e=s||0,t=0,n()},reset(){return i=e=t=0,0},get turns(){return n()},get degrees(){return e}}}var Qe=i=>document.getElementById(i),pc=(i,e=4)=>i.toLocaleString("tr-TR",{maximumFractionDigits:e}),Mo=(i,e=4)=>i===0?"Sabit":(i<0?"\u2212":"+")+pc(Math.abs(i),e),iy={planet1:["27 di\u015Fli g\xFCne\u015F, 45 di\u015Fli \xFC\xE7 planeti d\xF6nd\xFCr\xFCr. Planetlerin merkezleri g\xFCne\u015Fle ayn\u0131 y\xF6nde dolan\u0131r.","27 / (27 + 117)","\xC7emberin 117 di\u015Fi, 27 + 2 \xD7 45 hesab\u0131ndan gelir. \xC7ember sabit kabul edildi. Torkmetrenin y\xFCk alt\u0131ndaki k\xFC\xE7\xFCk hareketi g\xF6sterilmez.","disliler"],planet2:["\u0130lk ta\u015F\u0131y\u0131c\u0131 ara kaplinle 46 di\u015Fli ikinci g\xFCne\u015Fi d\xF6nd\xFCr\xFCr. Be\u015F planetin her birinde 19 di\u015F vard\u0131r.","46 / (46 + 84)","\xC7ember sabit kabul edildi. \u0130ki kademeyi birlikte g\xF6rmek i\xE7in Serbest t\xFCrbin grubunu a\xE7. \xC7\u0131k\u0131\u015F / giri\u015F oran\u0131 yakla\u015F\u0131k 0,066346 olur.","reduktor"],pumps:["Aksesuar kutusunun mar\u015F ve yak\u0131t di\u015Flileri \xFCzerinden i\xE7 ve d\u0131\u015F ya\u011F pompalar\u0131na giden aktarmay\u0131 izleyebilirsin.","(17 / 58) \xD7 (49 / 86) \xD7 (49 / 73) \xD7 (50 / 55)","Be\u015F ya\u011F pompas\u0131 eleman\u0131n\u0131n her birinde e\u015F di\u015Fli iki \xE7ark ters y\xF6nde d\xF6ner. Yak\u0131t pompas\u0131n\u0131n 18 + 18 di\u015Fli \xE7ifti model kabul\xFCd\xFCr. Bu hesap d\u0131\u015F ya\u011F pompas\u0131n\u0131n s\xFCr\xFCc\xFC mili i\xE7indir.","tahrik"],agb:["Gaz jenerat\xF6r\xFCn\xFCn giri\u015F \xE7ark\u0131, mar\u015F jenerat\xF6r\xFCn\xFC ve y\xFCksek devir B milini iki ayr\u0131 koldan s\xFCrer.","\u221217 / 58","Burada mar\u015F milinin oran\u0131 g\xF6sterilir. Eksi i\u015Fareti, paralel millerin z\u0131t y\xF6nlerde d\xF6nd\xFC\u011F\xFCn\xFC belirtir. Giri\u015Fteki 17 di\u015F, devir ve kavrama verilerinden hesapland\u0131.","tahrik"],bevel:["Pervane miline arkadan, takometre ve iki reg\xFClat\xF6r\xFCn tahrik tablalar\u0131na d\u0131\u015Far\u0131dan bak. Bu bak\u0131\u015Flarda ana \xE7ark ve \xFC\xE7 pinyon saat y\xF6n\xFCnde d\xF6ner.","40 / 21","Ana \xE7ark\u0131n geni\u015F ucu pervaneye (\u2212X) bakar. Eksenler tablalara y\xF6neldi\u011Fi i\xE7in oran pozitiftir. Ana \xE7ark 9\xB0 d\xF6nd\xFC\u011F\xFCnde pinyonlar 17,14\xB0 d\xF6ner. Nf milindeki kare ek ve iki pim pinyonla birlikte d\xF6ner. Ana \xE7ark\u0131n 40 di\u015Fi devir oranlar\u0131ndan hesapland\u0131.","disliler"],ng:["Kompres\xF6r t\xFCrbini ortak mil \xFCzerinden K1, K2 ve K3 rotorlar\u0131n\u0131 ve santrif\xFCj \xE7ark\u0131 s\xFCrer. Arkadan pervaneye do\u011Fru bak\u0131ld\u0131\u011F\u0131nda saat y\xF6n\xFCn\xFCn tersine d\xF6ner.","Ng / Ng","\u0130ki t\xFCrbin aras\u0131nda mekanik ba\u011Flant\u0131 yoktur. Gaz ak\u0131\u015F\u0131 serbest t\xFCrbine enerji aktar\u0131r. \u0130ki g\xF6r\xFCn\xFCmdeki oynatma h\u0131z\u0131 ger\xE7ek devirleri kar\u015F\u0131la\u015Ft\u0131rmaz. Bir ad\u0131m 360\xB0 / 58 olur.","kompresor"],pt:["Serbest t\xFCrbin arkadan pervaneye do\u011Fru bak\u0131ld\u0131\u011F\u0131nda saat y\xF6n\xFCnde d\xF6ner. \u0130lk ta\u015F\u0131y\u0131c\u0131n\u0131n d\xF6n\xFC\u015F\xFC ikinci g\xFCne\u015Fe, ikinci ta\u015F\u0131y\u0131c\u0131n\u0131n d\xF6n\xFC\u015F\xFC pervane miline aktar\u0131l\u0131r.","(27 / 144) \xD7 (46 / 130)","Oranlar serbest t\xFCrbin devrine g\xF6redir. \xC7emberler sabit kabul edildi. Pervane mili, t\xFCrbinin yakla\u015F\u0131k 15,07 turunda bir tur atar. Gaz \xFCreticisinin devri ba\u011F\u0131ms\u0131zd\u0131r. Bir ad\u0131m 360\xB0 / 41 olur.","reduktor"]};function ih(i,e,t,n){let r=nh(),s=matchMedia("(prefers-reduced-motion: reduce)"),a=Qe("run"),o=Qe("train"),l=null,c=0,d=0,u=!1,h=!1,f=!0;for(let _ of En)o.append(new Option(_.title,_.key));function g(_=!0){let y=r.degrees,R=Math.round(y),N=Qe("angle");N.value=y.toFixed(1),Qe("degrees").textContent=R+"\xB0",N.setAttribute("aria-valuetext",R+" derece"),i.turns=l.direction*r.turns,_&&t.motion()}function x(_){if(!h||!l)return;let y=d?Math.max(0,_-d)/1e3:0;d=_,y&&(r.advance(Math.min(.25,y),Number(Qe("speed").value)),g()),c=requestAnimationFrame(x)}function m(_){u=!1,h=!!(_&&l&&!document.hidden),cancelAnimationFrame(c),d=0;let y=h?"Duraklat":"Oynat";a.title=y+" (Bo\u015Fluk)",a.setAttribute("aria-label",y),a.querySelector("use").setAttribute("href",h?"#pause":"#play"),h&&(c=requestAnimationFrame(x))}function p(){m(!1)}function M(){m(!h)}function b(){p(),l=null,Object.assign(i,{drive:"",turns:0,markers:f})}function k(_,y){let R=En.find(X=>X.key===_);if(!R)return!1;b(),l=R,r.reset(),i.drive=_,i.only=new Set(Sd(_,e)),o.value=_;let N=_==="ng"||_==="pt"?"Bir kanat aral\u0131\u011F\u0131 ilerle":"Bir di\u015F ilerle";Qe("tooth").title=R.spool?N+" ("+pc(360/R.steps,2)+"\xB0)":"Giri\u015Fte bir di\u015F ilerle",Qe("tooth").setAttribute("aria-label",N),Qe("angle").value="0",Qe("angle").setAttribute("aria-valuetext","0 derece"),Qe("degrees").textContent="0\xB0";let G=R.outputLabel+" / "+R.inputLabel.toLocaleLowerCase("tr-TR");Qe("ratio").textContent=G,Qe("ratio-value").textContent=Mo(R.ratio,6),Qe("drive-caption").textContent=R.detail,Qe("rate-detail").textContent=R.outputLabel+" "+Mo(R.ratio)+"\xD7 \u2197";let[W,H,Y,ne]=iy[_];return Qe("calc-title").textContent=R.title,Qe("calc-text").textContent=W,Qe("calc-result").textContent=G+" = "+H+" \u2248 "+Mo(R.ratio,6),Qe("calc-note").textContent=Y,Qe("calc-link").setAttribute("href","Belge_rehberi.html#"+ne),th(_,Qe),u=y??!s.matches,!0}function E(){u&&m(!0)}function w(){return l?{key:l.key,lap:Math.round(r.turns-r.degrees/360),phase:r.degrees,speed:Qe("speed").value,traces:f}:null}function C(_){!_||!k(_.key,!1)||(_.lap>0&&r.advance(15*_.lap),r.seek(_.phase),Qe("speed").value=_.speed,i.markers=f=_.traces,Qe("traces").setAttribute("aria-pressed",String(f)),g(!1))}function D(_){let y=_t(i.drive,_);if(!y)return null;let R=Mo(y.ratio)+(y.ratio?"\xD7":""),N=y.teeth?y.teeth+" di\u015F":y.kind;return{title:y.role,teeth:N,speed:R,detail:N+" \xB7 "+(y.ratio?"Giri\u015Fe g\xF6re "+R:"G\xF6vdeye g\xF6re sabit")+(y.orbit?" \xB7 Y\xF6r\xFCnge "+pc(y.orbit)+"\xD7":"")}}return a.onclick=M,Qe("rewind").onclick=()=>{p(),r.reset(),g()},Qe("tooth").onclick=()=>{if(!l)return;p();let _=l.steps??[...i.only].map(y=>_t(i.drive,e[y])).find(y=>y?.ratio===1)?.teeth;_&&(r.step(_),g())},Qe("angle").oninput=_=>{p(),r.seek(Number(_.target.value)),g()},Qe("speed").onchange=()=>Qe("speed").blur(),o.onchange=()=>{n(o.value,h),o.blur()},Qe("traces").onclick=()=>{i.markers=f=!f,Qe("traces").setAttribute("aria-pressed",String(f)),t.markers()},Qe("ratio-help").onclick=Qe("rate-detail").onclick=()=>{p(),Qe("calculation").showModal(),Qe("calculation").scrollTop=0},Qe("close-calc").onclick=()=>Qe("calculation").close(),document.addEventListener("visibilitychange",()=>{document.hidden&&p()}),s.addEventListener("change",()=>{s.matches&&p()}),b(),{activate:k,leave:b,pause:p,toggle:M,ready:E,summarize:D,snapshot:w,restore:C}}var Li=i=>document.getElementById(i),ry=[[206,"2. planet kademesi"],[282,"1. planet kademesi"],[417.5,"4 numaral\u0131 yatak"],[555,"3 numaral\u0131 yatak"],[562,"38 yivli kaplin"],[625,"G\xFC\xE7 t\xFCrbini"],[694,"Kompres\xF6r t\xFCrbini"],[761,"Meme kovanlar\u0131"],[830.7,"So\u011Futma delikleri"],[1160,"1. kompres\xF6r rotoru"],[1449,"Aksesuar kutusu"]],rh={mil:[[417.5,"4 numaral\u0131 yatak"],[555,"3 numaral\u0131 yatak"],[562,"38 yivli kaplin"]],"planet-yag":[[245.2,"Kaymal\u0131 yatak olu\u011Fu"],[261.5,"Pim beslemesi"],[280,"Bur\xE7 beslemesi"]],"fcu-dozaj":[[1541,"P1 \xB7 Giri\u015F"],[1544.5,"Dozaj i\u011Fnesi"],[1547,"P2 \xB7 \xC7\u0131k\u0131\u015F"]]};function sh(i,e,t,n,r=[]){let s=e[0]?.code?.startsWith("SG"),a=Li("plane-axis"),o=Li("plane-position"),l=Li("plane-station"),c=r.filter(m=>Object.hasOwn(rh,m.key)),d=[];function u(m){let p=i.only&&c.find(b=>mn(i,b.ids)),M=p?rh[p.key]:ry;if(d!==M){l.replaceChildren(new Option("Konum se\xE7","")),d=M;for(let[b,k]of d)l.append(new Option(k,b))}l.hidden=s||!m||!!i.only&&!p||!!i.amount}function h(){let m=i.axis.toUpperCase()+" = "+i.pos.toLocaleString("tr-TR",{useGrouping:!1})+" mm";Li("plane-value").textContent=m,o.setAttribute("aria-valuetext",m),l.value=d.some(([p])=>p===i.pos)?String(i.pos):""}function f(){var C;let m=i.mode==="cut";if(Li("cutbar").hidden=!m,Li("cut-label").textContent=m&&i.axis==="x"?"Enine kesit":"Boyuna kesit",!m)return;let p=i.axis==="x",M=Object.create(null),b=1/0,k=-1/0;for(let D=0;D<e.length;D++){let _=e[D];if(!_.bounds||!ui(i,_,D))continue;let y=M[C=_.group]??(M[C]=vo(_.group,i.amount)[0]);b=Math.min(b,p?_.bounds.x0+y:_.bounds.y0),k=Math.max(k,p?_.bounds.x1+y:_.bounds.y1)}if(a.value=i.axis,u(p),o.disabled=!Number.isFinite(b),o.disabled)return;let E=Math.floor(b),w=Math.ceil(k)-1;i.pos===null&&(i.pos=!s&&p&&!i.only&&!i.amount?625:Math.round((b+k)/2)),i.pos=Math.max(E,Math.min(w,i.pos)),o.min=E,o.max=w,o.value=i.pos,h();for(let D of e)D.bounds&&Object.assign(D,_o(D.bounds,i.axis,i.pos,M[D.group]??0))}function g(m){i.axis=a.value,i.pos=m,t({fitAll:!0}),n(i.axis==="x"?"front":"side")}a.onchange=()=>{g(a.value==="x"?null:0),a.blur()},l.onchange=()=>{l.value&&g(Number(l.value)),l.blur()};let x=!1;return o.oninput=()=>{i.pos=Number(o.value),h(),!x&&(x=!0,requestAnimationFrame(()=>{x=!1,i.mode==="cut"&&t({shadow:!1})}))},o.onchange=()=>{i.mode==="cut"&&t({fitAll:!0})},Li("center-plane").onclick=()=>g(a.value==="x"?null:0),{sync:f}}var mc={all:"Hepsi",pressure:"Bas\u0131n\xE7",return:"D\xF6n\xFC\u015F",other:"Di\u011Fer"},vs={R:["Red\xFCkt\xF6r ve pervane","ref/yag.md"],K:["Ta\u015F\u0131y\u0131c\u0131lar ve oluklar","ref/yag.md"],P:["G\xFC\xE7 mili ve yataklar","ref/yag.md"],C:["Kompres\xF6r yataklar\u0131","ref/comp_oil.md"],AG:["Aksesuar kutusu","ref/agb_oil.md"],E:["D\u0131\u015F borular","ref/dis_yag.md"]};function oh(i=[]){return i.map(e=>({...e,oil:!0,circuit:/^OIL-(AG|[RKPCE])(?=-|\d)/.exec(e.code)?.[1],subset:e.kind==="pressure"||e.kind==="return"?e.kind:"other"}))}function lh(i,e){let t=[...new Set(i.filter(n=>n.subset===e).map(n=>n.color))];return t.length<=1?t[0]:"linear-gradient(135deg,"+t.join(",")+")"}var ah={"OIL-R03":"Bas\u0131n\xE7l\u0131 ya\u011F torkmetre valfinden \xF6nce K20 koluna ayr\u0131l\u0131r. Modelde ayr\u0131m noktas\u0131 X = 279,8 mm.","OIL-R33":"Merkez borusu ikinci kademeyi ve 4 numaral\u0131 yata\u011F\u0131n i\xE7 memesini besler. \u0130lk ta\u015F\u0131y\u0131c\u0131n\u0131n ayr\u0131 beslemesi R03 \u2192 K20 \u2192 K21 yolunu izler.","OIL-K20":"R03\u2019ten ayr\u0131lan ya\u011F, sabit arka g\xF6vdeden 01-126 g\xF6be\u011Fine ula\u015F\u0131r. K20 burada iki kaymal\u0131 yata\u011F\u0131n aras\u0131ndaki K21 olu\u011Funa a\xE7\u0131l\u0131r. Kanal g\xFCzerg\xE2h\u0131 temsil\xEE.","OIL-K21":"\u0130ki sabit 01-127 yata\u011F\u0131n\u0131n aras\u0131ndaki 360\xB0 oluk, d\xF6nen ta\u015F\u0131y\u0131c\u0131n\u0131n K01, K04 ve K07 giri\u015Flerini besler. Modelde X = 245,2 mm ve R = 28,5 mm se\xE7ildi.","OIL-AG-09":"Temiz ya\u011F AG-06 galerisinden E01\u2019in arka ba\u011Flant\u0131s\u0131na \xE7\u0131kar. Saat 4 y\xF6n\xFC MM 3013242, 79-00-00 \xA72.A\u2019ya dayan\u0131r. \u0130\xE7 dirse\u011Fin bi\xE7imi temsil\xEE.","OIL-E01":"AG-09 arka \xE7\u0131k\u0131\u015F\u0131 i\xE7in saat 4 se\xE7ildi. MM 3013242, 79-20-01 \xA71.A saat 5 verir. \xD6n R01 soketi modelde +150\xB0\u2019de. E02 kolu X = 846 mm\u2019de ayr\u0131l\u0131r.","OIL-E03":"2 numaral\u0131 yataktan d\xF6n\xFC\u015F C30 ile C31 aras\u0131ndad\u0131r. SB1153 sonras\u0131nda 3012236 yerine daha geni\u015F 3011357 gelir. \xC7ap ve dirsek konumlar\u0131 model se\xE7imidir.","OIL-E04":"3 ve 4 numaral\u0131 yataklardan ya\u011F\u0131 d\u0131\u015F pompan\u0131n \xF6n eleman\u0131na ta\u015F\u0131r. 08-093 orta b\xF6l\xFCm\xFCnde 3013217 \xF6rnek al\u0131nd\u0131. Mastar borunun i\xE7 \xE7ap\u0131n\u0131 g\xF6stermez.","OIL-E05":"Red\xFCkt\xF6rden ya\u011F\u0131 d\u0131\u015F pompan\u0131n arka eleman\u0131na ta\u015F\u0131r. SB1087 sonras\u0131 E04 ve E05 i\xE7in iki adet 3013217 listelenir. 08-095 \xFCzerindeki mastar t\xFCm d\xF6n\xFC\u015F yolunu izler."};function ch(i){let e=/^OIL-K2[01]$/.test(i.code)?"ref/r06-yag.md":vs[i.circuit]?.[1]||(i.group==="07"?"ref/agb_oil.md":i.group==="05"?"ref/comp_oil.md":"ref/yag.md"),t=Object.hasOwn(ah,i.code)?ah[i.code]:i.note;return/^OIL-P0[2-9]$/.test(i.code)?t="4 numaral\u0131 yata\u011F\u0131n modeldeki i\xE7 \xE7ap\u0131 30 mm. X = 417,5 mm kesitinde radyal mastar, mil ekseninden 19,96 mm uzakl\u0131kta sonlan\u0131r. Bu \xF6l\xE7\xFC mastara aittir. Ya\u011F filmi hesaplanmad\u0131.":/^OIL-P1[34]$/.test(i.code)&&(t="3 numaral\u0131 makaral\u0131 yata\u011F\u0131n modeldeki i\xE7 \xE7ap\u0131 40 mm, d\u0131\u015F oturma \xE7ap\u0131 68 mm. Mastar meme ge\xE7i\u015Fini g\xF6sterir. P\xFCsk\xFCrtme a\xE7\u0131s\u0131 ve debi do\u011Frulanmad\u0131."),{ref:"Ya\u011F yollar\u0131 \xB7 "+mc[i.subset],file:e,note:t}}var uh=[[1,1,1,1,1,8,8,24,1,12,12,12,12,1,1,1,1,18,1,1,20,1,3,1,3,3,1,1,1,5,1,5,5,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4,2,1,1,1,1,8,1,1,1,1,5,3,3,6,2,2,2,1,1,1,5,5,3,3,4,4,3,3,3,2,8,8,8,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,2,5,3,3,3,3,3,3,1,1,2,1,2,1],[1,1,7,36,36,29,1,32,32,2,2,1,1,1,1,1,1,1,13,1,1,1,18,1,4,4,4,4,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,1,1,12],[1,1,1,1,41,41,1,1,1,1,1,19,8,1,6,1,1,1,3,1,1,1,16],[1,1,1,1,1,58,58,16,1,1,1,29,1,16,1,16,1,1,1,1,1,1,1,1,1,1,1,1,14,14,14,14,2,2,1,55,55,1,1,2,2,3,3,1,14],[1,1,1,1,1,6,6,6,1,1,18,1,1,8,8,1,1,1,1,4,4,1,1,1,10,1,1,1,1,1,1,1,4,4,4,4,4,4,1,2,1,1,1,1,16,44,1,1,1,32,44,1,1,1,32,40,1,1,1,16,16,1,1,1,21,1,1,1,21,1,1,1,1,1,1,1,36,36,1,32,32,1,1,1,1,1,1,1,1,1,8,1,24,24,1],[1,1,1,1,1,1,1,1,8,1,1,144,13,8,16,2,2,2,4,1,24,24],[1,1,1,1,1,1,1,1,1,1,1,20,4,4,1,1,1,1,1,1,1,1,48,1,1,1,1,1,6,1,1,1,1,1,1,1,1,1,12,12,144,5,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,8,1,1,1,1,1,1,1,1,1,1,4,1,2,1,1,1,4,1,2,1,1,2,2,1,4,1,1,2,1,1,2,2,4,1,4,1,1,1,1,1,12,1,1,1,1,1,1,1,1,1,1,1,2,2,1,1,2,1,2,2,2,2,1,2,1,2,2,1,1,1,1,1,1,2,1,1,3,1,3,1,1,1,1,1,1,1,1,4,4,4,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,2,2,2,26,1,1,1,1,1,1,1,4,1,1,3,3,3,1,1,1,1,1,1,1,2,1,1,1],[14,14,14,14,14,14,10,10,3,3,1,2,14,56,14,2,2,2,2,6,1,8,8,8,1,8,1,1,1,1,1,1,1,1,1,2,2,2,1,8,8,8,8,16,4,4,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,2,2,1,1,1,1,1,1,1,4,1,1,1,1,1,1,2,2,2,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,2,2,2,4,1,1,1,2,14,13,10]],dh=[[1,8,8,1,1,1,1,1,1,1,1,1,14],[1,1,1,1,4,4,8,8,4,4,8,8,1,1,5,5,5,1,4],[1,1,24,24,1,1,1,24,4,4,4,4,8,1,4],[1,1,14,1,1,6,1,1,1,13,1,1,26]];var sy=new Set(["nf-ek","fcu-baypas","donus-boru","planet","planet-1","planet-2","konik","tork","planet-yag","hatve","yatak6","yatak5","kaplin","mil","yatak4","yatak3","yag","guc","pt-rotor","pt-stator","kt","kt-rotor","kt-stator","yanma","yatak2","yatak1","eksenel","k1","k1s","k2","k2s","k3","k3s","cark","ci","cs","aksesuar","agb","mars","yag-disli","yag-basinc","yag-ic","yag-dis","dis-yag","yakit-disli","pompa","manifold","flans","planet-filtre","kaplin-38","d-flans","perde","sogutma","braket","yag-filtre","fcu","fcu-dozaj"]),ay=new Set(["planet1","planet2","agb","bevel","ng","pt","pumps"]),oy=new Set(["iso","front","side","top","hero"]),gc=["part","mode","subsystem","axis","pos","circuit","drive","isolate","view","explode"],ly=new Set(["x","y"]),cy={R:37,K:21,P:15,C:34,E:5,AG:25};function uy(i){if(typeof i!="string"||i.length>12)return!1;let e=/^SG0([1-4])-(\d{3})-(\d{3})$/.exec(i);if(e)return Number(e[3])>0&&Number(e[3])<=dh[e[1]-1][e[2]-1];let t=/^0([1-8])-(\d{3})-(\d{3})$/.exec(i);if(t){let[,r,s,a]=t;return Number(a)>0&&Number(a)<=uh[r-1][s-1]}if(/^OIL-AG-(?:R[02456][01]|E[01][ab])$/.test(i))return!0;let n=/^OIL-(R|K|P|C|E|AG-)(\d{2})$/.exec(i);return!!n&&Number(n[2])>0&&Number(n[2])<=cy[n[1]==="AG-"?"AG":n[1]]}function hh(i){if(!i||typeof i!="object"||Array.isArray(i))return{};let e=Object.create(null);for(let g of gc){if(!Object.hasOwn(i,g))continue;let x=i[g];x!=null&&x!==""&&(e[g]=x)}let{part:t,mode:n,subsystem:r,axis:s,pos:a,circuit:o,drive:l,isolate:c,view:d,explode:u}=e;if(t!==void 0&&!uy(t)||n!==void 0&&!yo.includes(n)||r!==void 0&&!sy.has(r)||o!==void 0&&(typeof o!="string"||!Object.hasOwn(vs,o))||l!==void 0&&!ay.has(l)||c!==void 0&&typeof c!="boolean"||d!==void 0&&!oy.has(d)||u!==void 0&&(!Number.isInteger(u)||u<0||u>100))return{};let h=s!==void 0||a!==void 0;if(h&&(n!=="cut"||t||o||l||c!==void 0||!ly.has(s)||!Number.isFinite(a)||!Number.isInteger(10*a)||a<-2e3||a>4e3))return{};let f={};return l?f.drive=l:t?(f.part=t,t.startsWith("OIL-")?f.mode="oil":n&&n!=="oil"&&(f.mode=n),c!==void 0&&(f.isolate=c)):r?(f.subsystem=r,n&&n!=="oil"&&(f.mode=n)):o?(f.circuit=o,f.mode="oil"):n&&(f.mode=n),h&&(f.axis=s,f.pos=a),d&&(f.view=d),!l&&f.mode!=="oil"&&u!==void 0&&(f.explode=u),f}function fh(i){let e=hh(i),t=[];for(let n of gc){if(!Object.hasOwn(e,n)||n==="mode"&&e.mode==="oil"&&(e.circuit||e.part))continue;let r=n==="isolate"?Number(e[n]):e[n];t.push(n+"="+r)}return t.length?"#"+t.join("&"):""}function So(i){if(typeof i!="string"||!i.startsWith("#")||i.length>192)return{};let e=Object.create(null);for(let t of i.slice(1).split("&")){let n=/^([a-z]+)=([A-Za-z0-9.-]+)$/.exec(t);if(!n)return{};let[,r,s]=n;if(!gc.includes(r)||Object.hasOwn(e,r))return{};if(r==="isolate"){if(!["1","0","true","false"].includes(s))return{};e[r]=s==="1"||s==="true"}else if(r==="explode"){if(!/^(?:0|[1-9]\d?|100)$/.test(s))return{};e[r]=Number(s)}else if(r==="pos"){if(!/^-?(?:0|[1-9]\d{0,3})(?:\.[1-9])?$/.test(s)||s==="-0")return{};e[r]=Number(s)}else e[r]=s}return hh(e)}var dy="https://aniledali07.github.io/pt6/";function ph({getSpec:i,openLink:e}){let t=window,n=d=>t.document.getElementById(d),r=n("share-status"),s=n("share-dialog"),a=n("share-url");a.readOnly=!0;let o,l=0;n("share").addEventListener("click",async()=>{let d=t.document.body?.hasAttribute?.("data-starter")?"Ek_Donanim/Mars_23048.html":"",u=dy+d+fh(i()),h=++l;t.clearTimeout(o),r.hidden=!0;try{await t.navigator.clipboard.writeText(u)}catch{if(h!==l)return;a.value=u,s.open||s.showModal(),a.focus(),a.select();return}h===l&&(r.textContent="Ba\u011Flant\u0131 kopyaland\u0131.",r.hidden=!1,o=t.setTimeout(()=>{r.hidden=!0},2600))}),s.addEventListener("keydown",d=>d.stopPropagation()),n("close-share").addEventListener("click",()=>s.close()),t.addEventListener("hashchange",()=>{e(So(t.location.hash))});function c(){if(t.location.hash)try{t.history.replaceState(t.history.state,"",t.location.href.split("#")[0])}catch{}}return{clearHash:c}}function mh({toggle:i,catalog:e,stage:t,veil:n,shouldTrap:r,close:s}){let a=e.ownerDocument,o=e.querySelector("#close-catalog"),l=e.querySelector("#search-input"),c=x=>x&&!x.matches(":disabled")&&!x.closest("[inert]")&&x.getClientRects().length>0&&getComputedStyle(x).visibility==="visible",d=()=>a.querySelector("dialog[open]"),u=!1,h=!1,f,g;return i.addEventListener("click",x=>{h=x.pointerType==="touch"||x.pointerType==="pen"||!!x.sourceCapabilities?.firesTouchEvents||!x.pointerType&&x.detail>0&&matchMedia("(pointer:coarse)").matches},!0),o.addEventListener("click",()=>s()),a.addEventListener("keydown",x=>{if(!u||x.defaultPrevented||x.isComposing||d())return;if(x.key==="Escape"){x.stopPropagation(),x.preventDefault(),s();return}if(x.key!=="Tab"||x.altKey||x.ctrlKey||x.metaKey)return;let m=[...e.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")],p=E=>E.tabIndex>=0&&c(E),M=m.find(p),b=m.reverse().find(p),k=a.activeElement;(!e.contains(k)||k===(x.shiftKey?M:b))&&(x.preventDefault(),M&&(x.shiftKey?b:M).focus())},!0),function(m){let p=m&&r(),M=h;if(h=!1,u!==p)if(u=p,p){let b=a.activeElement;f=b===a.body||e.contains(b)||b===n?i:b,g=t.inert,t.inert=!0,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),d()||(!M&&c(l)?l:o).focus()}else{t.inert=g,e.removeAttribute("aria-modal"),e.removeAttribute("role");let b=a.activeElement,k=b===a.body||b===n||!c(b);!d()&&(k||!m&&e.contains(b))&&(c(f)?f:i).focus({preventScroll:!0}),f=null}}}var hy=[["planet","Planet di\u015Fli kademeleri",[["01",22,38],["01",88,88],["01",118,124]]],["flans","Pervane flan\u015F\u0131 ve konum pimleri",[["01",1,1],["01",117,117]]],["planet-filtre","Planet pimleri ve ya\u011F s\xFCzge\xE7leri",[["01",26,27],["01",76,76],["01",87,88],["01",119,124]]],["planet-1","\u0130lk kademe \xB7 27 / 45 / 117",[["01",22,24]]],["planet-2","\u0130kinci kademe \xB7 46 / 19 / 84",[["01",29,31]]],["konik","\xD6n konik di\u015Fli ve \xFC\xE7 pinyon",[["01",45,47],["01",51,52],["01",56,57],["01",125,125],["01",128,130]]],["nf-ek","Nf takometresi \xB7 kare tahrik ve pimler",[["01",46,47],["01",128,130]]],["tork","Torkmetre ve \xF6l\xE7\xFCm hatlar\u0131",[["01",24,24],["01",66,74],["01",79,81],["01",100,101]]],["planet-yag","Planet ta\u015F\u0131y\u0131c\u0131lar\u0131 ve ya\u011Flama",[["01",25,28],["01",32,35],["01",75,76],["01",85,88],["01",112,114],["01",118,124],["01",126,127]]],["hatve","Hatve ve motor ya\u011F\u0131 aktar\u0131m\u0131",[["01",1,2],["01",104,111]]],["yatak6","6 numaral\u0131 bilyal\u0131 yatak",[["01",16,18],["01",115,115]]],["yatak5","5 numaral\u0131 makaral\u0131 yatak",[["01",19,21],["01",89,90],["01",116,116]]],["kaplin","G\xFCne\u015F mili ve 41 yivli kaplin",[["01",22,22],["01",36,36],["02",15,15],["02",29,32],["02",50,51]]],["mil","G\xFC\xE7 mili ve yataklar",[["02",15,47],["02",49,51]]],["kaplin-38","G\xFC\xE7 t\xFCrbini \xB7 38 yivli ba\u011Flant\u0131",[["02",15,15],["03",1,3]]],["d-flans","D flan\u015F\u0131 ve tespit \xE7emberi",[["02",10,10],["02",54,57],["03",8,8]]],["yatak4","4 numaral\u0131 bilyal\u0131 yatak",[["02",16,20],["02",25,26]]],["yatak3","3 numaral\u0131 makaral\u0131 yatak",[["02",21,24],["02",27,28]]],["yag","Yatak ya\u011F besleme ve d\xF6n\xFC\u015F\xFC",[["01",2,2],["02",33,43]]],["guc","Serbest t\xFCrbin ve ara stator",[["03",1,6],["03",8,13]]],["perde","T\xFCrbinler aras\u0131 \u0131s\u0131 perdesi",[["03",10,10],["03",14,15],["03",19,23]]],["pt-rotor","G\xFC\xE7 t\xFCrbini rotoru",[["03",4,6]]],["pt-stator","G\xFC\xE7 t\xFCrbini statoru",[["03",10,12]]],["kt","Kompres\xF6r t\xFCrbini",[["04",1,12]]],["kt-rotor","Kompres\xF6r t\xFCrbini rotoru",[["04",5,7]]],["kt-stator","Kompres\xF6r t\xFCrbini statoru",[["04",10,12]]],["yanma","Yanma g\xF6mle\u011Fi ve memeler",[["04",13,34],["04",45,45]]],["sogutma","D\u0131\u015F halka \xB7 180 so\u011Futma deli\u011Fi",[["04",20,20]]],["braket","Meme ask\u0131lar\u0131 ve kovanlar\u0131",[["04",18,18],["04",29,32],["04",45,45]]],["yatak2","2 numaral\u0131 makaral\u0131 yatak",[["05",9,12],["05",17,21],["05",71,72]]],["yatak1","1 numaral\u0131 bilyal\u0131 yatak",[["05",22,31],["05",39,42]]],["eksenel","Eksenel kompres\xF6r",[["05",44,58]]],["k1","K1 \xB7 Birinci kademe rotoru",[["05",44,45],["05",48,48]]],["k1s","K1 \xB7 Birinci kademe statoru",[["05",46,47]]],["k2","K2 \xB7 \u0130kinci kademe rotoru",[["05",49,50],["05",53,53]]],["k2s","K2 \xB7 \u0130kinci kademe statoru",[["05",51,52]]],["k3","K3 \xB7 \xDC\xE7\xFCnc\xFC kademe rotoru",[["05",54,55],["05",58,58]]],["k3s","K3 \xB7 \xDC\xE7\xFCnc\xFC kademe statoru",[["05",56,57]]],["cark","Santrif\xFCj \xE7ark ve dif\xFCz\xF6r",[["05",59,69]]],["ci","\xC7ark \xB7 Ana kanatlar",[["05",59,60]]],["cs","\xC7ark \xB7 Ara kanatlar",[["05",59,59],["05",61,61]]],["aksesuar","Aksesuar di\u015Flileri",[["07",30,56]]],["agb","Alt\u0131 aksesuar di\u015Fli \xE7ifti",[["07",46,56]]],["mars","Mar\u015F mili ve kavrama man\u015Fonu",[["07",33,33],["07",47,47],["07",49,49],["07",58,58]]],["yag-disli","Ya\u011F pompas\u0131 di\u015Flileri",[["07",74,75],["07",81,82],["07",90,91]]],["yag-basinc","Bas\u0131n\xE7 pompas\u0131 di\u015Flileri",[["07",74,75]]],["yag-ic","\u0130\xE7 toplama pompas\u0131 di\u015Flileri",[["07",81,82]]],["yag-dis","D\u0131\u015F toplama pompas\u0131 di\u015Flileri",[["07",90,91]]],["dis-yag","D\u0131\u015F ya\u011F borular\u0131 ve rakorlar",[["08",36,38],["08",48,48],["08",88,104]]],["donus-boru","Ya\u011F d\xF6n\xFC\u015F\xFC \xB7 E04 ve E05 borular\u0131",[["08",93,96]]],["yakit-disli","Yak\u0131t pompas\u0131 di\u015Flileri",[["07",114,115]]],["yag-filtre","Ya\u011F filtresi ve baypas",[["07",158,168]]],["pompa","Yak\u0131t pompas\u0131 ve FCU i\xE7 yap\u0131s\u0131",[["07",107,157],["07",183,199]],!0],["fcu","Yak\u0131t pompas\u0131 ve FCU ba\u011Flant\u0131s\u0131",[["07",107,108],["07",129,129],["07",147,149],["07",183,188]]],["fcu-dozaj","FCU dozaj valfi ve P1\u2013P2 ge\xE7i\u015Fleri",[["07",136,138,1],["07",145,145,1],["07",154,157,1]]],["fcu-baypas","FCU \xB7 baypas ve bas\u0131n\xE7 tahliyesi",[["07",136,136,2],["07",136,136,3],["07",138,138,2],["07",138,138,3],["07",139,140],["07",195,199]]],["manifold","Yak\u0131t manifoldu ve memeler",[["04",29,32],["04",45,45],["08",1,15],["08",105,107]]]],Ao={"pt-rotor":["03-005","PT_R"],"pt-stator":["03-012","PT_V"],"kt-rotor":["04-006","CT_R"],"kt-stator":["04-012","CT_V"],k1:["05-045","K1R"],k1s:["05-046","K1S"],k2:["05-050","K2R"],k2s:["05-051","K2S"],k3:["05-055","K3R"],k3s:["05-056","K3S"],ci:["05-060","CI"],cs:["05-061","CS"]},gh=Object.freeze(Object.fromEntries(Object.values(Ao))),xh={planet:"Red\xFCkt\xF6r",yatak6:"Yataklar ve g\xFC\xE7 mili",guc:"T\xFCrbinler ve yanma odas\u0131",yatak2:"Kompres\xF6r",aksesuar:"Aksesuar kutusu","yag-disli":"Pompalar ve hatlar"};function Cn(i){let e=i?.split("-").slice(0,2).join("-");return Object.hasOwn(gh,e)?gh[e]:void 0}function wo(i){return["agb","aksesuar","yag-basinc","yakit-disli"].includes(i)?"drive":["yag-ic","yag-dis","yag-disli"].includes(i)?"stack":["planet-1","planet-2","konik","nf-ek"].includes(i)?"gear":Ao[i]||i.startsWith("yatak")?"rotor":"hero"}function To(i,e,t){if(!t)return null;for(let n of i){if(!Ao[n.key])continue;let[r,s]=Ao[n.key],a=r+"-",o=s.endsWith("R")?"Rotora d\xF6n":s==="CI"||s==="CS"?"\xC7arka d\xF6n":"Statora d\xF6n";if(t.size===1){let l=[...t][0];if(e[l]?.code?.startsWith(a))return{row:n,id:l,single:!0,back:o}}if(t.size===n.ids.length&&n.ids.every(l=>t.has(l))){let l=n.ids.find(c=>e[c].code?.startsWith(a));if(l!==void 0)return{row:n,id:l,single:!1}}}return null}function xc(i){return i==="08-045-003"?"front":i==="08-046-003"?"rear":/^08-(?:04[0-3]-005|044-0(?:09|10))$/.test(i)?"clampFront":/^08-(?:04[0-3]-006|044-01[12])$/.test(i)?"clampRear":null}function yh(i){let e=[],t,n=i.map(({code:r,role:s})=>{let a=/^(0[1-8])-(\d{3})-(\d{3})$/.exec(r);return a&&{g:a[1],n:Number(a[2]),instance:Number(a[3]),mount:xc(r),core:s==="core"}});for(let[r,s,a,o]of hy){xh[r]&&(t=xh[r]);let l=n.flatMap((c,d)=>c&&(!o||c.core)&&(r==="dis-yag"&&c.mount||a.some(([u,h,f,g])=>u===c.g&&c.n>=h&&c.n<=f&&(g===void 0||g===c.instance)))?[d]:[]);l.length&&e.push({key:r,title:s,ids:l,chapter:t})}return e}var fy={K1R:"K1 rotoru",K1S:"K1 statoru",K2R:"K2 rotoru",K2S:"K2 statoru",K3R:"K3 rotoru",K3S:"K3 statoru",CI:"\xC7ark ana kanad\u0131",CS:"\xC7ark ara kanad\u0131",CT_V:"Kompres\xF6r t\xFCrbini statoru",CT_R:"Kompres\xF6r t\xFCrbini rotoru",PT_V:"G\xFC\xE7 t\xFCrbini statoru",PT_R:"G\xFC\xE7 t\xFCrbini rotoru"};function vh(i,e){if(!e||!Array.isArray(i))return[];let t=new Map;i.forEach((r,s)=>{let a=r?.code;if(typeof a!="string"||!/^\d{2}-\d{3}-(?!000)\d{3}$/.test(a))return;let o=Cn(a);if(!o)return;let l=t.get(o);(!l||a<l.code)&&t.set(o,{id:s,code:a,family:o})});let n=[];for(let[r,s]of Object.entries(fy)){let a=t.get(r),o=e[r];!a||o?.code!==r||!Array.isArray(o.layers)||o.layers.length!==11||[...o.layers].some(l=>!l?.points?.length)||n.push({...a,label:s})}return n}var _h={R:"Red\xFCkt\xF6r\xFCn ya\u011F yollar\u0131, pervane hatve kanallar\u0131 ve torkmetre ba\u011Flant\u0131lar\u0131 g\xF6sterilir.",K:"R03\u2019ten gelen ya\u011F K20 ve K21 \xFCzerinden ilk ta\u015F\u0131y\u0131c\u0131n\u0131n \xFC\xE7 pimine ula\u015F\u0131r. \u0130kinci kademede be\u015F meme ge\xE7i\u015Fi vard\u0131r.",P:"4 numaral\u0131 bilyal\u0131 yatakta sekiz radyal ge\xE7i\u015F, 3 numaral\u0131 makaral\u0131 yatakta iki ya\u011F jeti bulunur.",C:"1 numaral\u0131 yata\u011F\u0131n sekiz olu\u011Fundan yedisi i\u015Faretli. 2 numaral\u0131 yata\u011F\u0131 iki meme besler.",AG:"AG-04 filtrenin kirli taraf\u0131n\u0131, AG-05 temiz merkezini, AG-18 ise hava yolunu g\xF6sterir.",E:"E01\u2019in arka \xE7\u0131k\u0131\u015F\u0131 saat 4 y\xF6n\xFCnde. E02 bu hattan ayr\u0131l\u0131r. E03, E04 ve E05 toplama borular\u0131d\u0131r."};var py={K1R:["IPC 3013244 \xB7 72-30-05, \u015Eekil 3, CAT 0699 ve Pickering, 2014 \xB7 s. 24, 65","\u0130lk s\u0131ra 16 titanyum kanatl\u0131d\u0131r. Ala\u015F\u0131m ve 3012801 profil koordinatlar\u0131 do\u011Frulanmad\u0131. K1 orta kesit a\xE7\u0131lar\u0131 PT6A-28 verisinden yakla\u015F\u0131k al\u0131nd\u0131. \u221258\xB0 ayr\u0131 u\xE7 kar\u015F\u0131la\u015Ft\u0131rmas\u0131na aittir."],K1S:["Blida \xB7 s. 41 ve Pickering, 2014 \xB7 s. 65","K1 statorunda 44 kanat bulunur. Deney hesab\u0131ndaki 21,9\xB0 hava a\xE7\u0131s\u0131, orta kesitin giri\u015F a\xE7\u0131s\u0131 i\xE7in tahmin olarak kullan\u0131ld\u0131."],K2R:["IPC 3013244 \xB7 72-30-05, \u015Eekil 3 ve Bayona-Roa vd. \xB7 Tablo 1","\u0130kinci rotor 32 kanatl\u0131d\u0131r. 3013602 kayd\u0131 profil koordinat\u0131 vermiyor. Orta kesit a\xE7\u0131lar\u0131 PT6A-65 esasl\u0131 modelin ikinci kademesinden yakla\u015F\u0131k al\u0131nd\u0131."],K2S:["Blida \xB7 s. 41","K2 statorunda 44 kanat bulunur. Orta kesitin +29,5\xB0 giri\u015F ve +3,0\xB0 \xE7\u0131k\u0131\u015F metal a\xE7\u0131lar\u0131 model kabulleridir."],K3R:["IPC 3013244 \xB7 72-30-05, \u015Eekil 3 ve Bayona-Roa vd. \xB7 Tablo 1","\xDC\xE7\xFCnc\xFC rotor 32 kanatl\u0131d\u0131r. 3013603 kayd\u0131 profil koordinat\u0131 vermiyor. Orta kesit a\xE7\u0131lar\u0131 PT6A-65 esasl\u0131 modelin \xFC\xE7\xFCnc\xFC kademesinden yakla\u015F\u0131k al\u0131nd\u0131."],K3S:["Blida \xB7 s. 41","K3 statorunda 40 kanat bulunur. Orta kesitin +34,0\xB0 giri\u015F ve +4,0\xB0 \xE7\u0131k\u0131\u015F metal a\xE7\u0131lar\u0131 model kabulleridir."],CI:["CAT 0699, \xE7ark foto\u011Fraf\u0131 ve NASA HECC \xB7 Ek C.2","Santrif\xFCj \xE7ark titanyum olarak tarif edilir. 16 ana kanat foto\u011Fraftan tahmin edildi. X = 1.008 mm ba\u015Flang\u0131c\u0131, kanat sar\u0131lmas\u0131 ve meridyen e\u011Frisi model se\xE7imidir."],CS:["CAT 0699, \xE7ark foto\u011Fraf\u0131 ve NASA HECC \xB7 Ek C.2","Titanyum \xE7arkta her iki ana kanat aras\u0131na bir ara kanat yerle\u015Ftirildi. X = 977,4 mm ba\u015Flang\u0131c\u0131 ve 11,25\xB0 faz model kabulleridir."],CT_V:["MM 3013242 \xB7 72-50-01","Kompres\xF6r t\xFCrbini statorunda 29 y\xF6nlendirme kanad\u0131 vard\u0131r. Profil yakla\u015F\u0131k. US10480335B2 yaln\u0131z boyut kar\u015F\u0131la\u015Ft\u0131rmas\u0131nda kullan\u0131ld\u0131."],CT_R:["MM 3013242 \xB7 72-50-01, \xD6rnek 3 ve SB1346 R6 / SB1521 R1","58 kanat var. 108,3564 mm u\xE7 yar\u0131\xE7ap\u0131 \xF6rnek hesaptan gelir. Inconel 100 bilgisi 3102401-01 i\xE7indir. 3045741-01 i\xE7in CPW486 veya CPW550 kaplama tarif edilir. Modelin profili yakla\u015F\u0131k."],PT_V:["MM 3013242 \xB7 72-50-03","19 sabit kanat i\xE7 ve d\u0131\u015F \xE7emberle birlikte d\xF6k\xFCl\xFCr. Modelde inceleme i\xE7in ayr\u0131ld\u0131lar. US10487661B2 farkl\u0131 bir t\xFCrbinle boyut kar\u015F\u0131la\u015Ft\u0131rmas\u0131 sa\u011Flar. Profil yakla\u015F\u0131k."],PT_R:["MM 3013242 \xB7 72-50-04, IPC \u015Eekil 2 ve NTSB 12-103 \xB7 s. 3","41 bantl\u0131 kanat, 3013102 ve \xE7am a\u011Fac\u0131 k\xF6k belgeli. US10329915B2 ba\u015Fka bir t\xFCrbinde kord de\u011Fi\u015Fimini g\xF6sterir. Kesit ve u\xE7 band\u0131 ayr\u0131nt\u0131lar\u0131 temsili."]},bh={"01":[[1,"ANAC EM-8005-13 \xB7 s. 3 ve 3003435 par\xE7a kayd\u0131","Sekiz \xD815,08 mm ba\u011Flant\u0131 deli\u011Fi ve iki konumlama pimi ortak \xD8107,95 mm dairede. Yuva derinli\u011Fi, d\u0131\u015F \xE7ap ve merkez deli\u011Fi model kabulleridir."],[2,"MM 3013242 \xB7 79-00-00, \xA72.A","R33 merkez borusu ikinci kademeyi ve 4 numaral\u0131 yata\u011F\u0131n i\xE7 memesini besler. \u0130lk kademe ya\u011F\u0131n\u0131 ayr\u0131 R03 kolundan al\u0131r. Borunun \xD812,4 mm d\u0131\u015F \xE7ap\u0131 model se\xE7imidir."],[5,"IPC 3013244 \xB7 72-10-00, \u015Eekil 2","\xD6n ke\xE7e, kapak ve g\xF6vde yerle\u015Fimi \xF6rnek al\u0131nd\u0131. \u0130tme yata\u011F\u0131 kapa\u011F\u0131n\u0131n besleme ve s\xFCz\xFClme yollar\u0131 a\xE7\u0131ld\u0131. D\xF6k\xFCm ve ge\xE7i\u015F \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[7,"IPC 3013244 \xB7 72-10-00, \u015Eekil 2, s. 4\u20136","\u0130tme yata\u011F\u0131 kapa\u011F\u0131nda sekiz saplama, \xE7ift alt\u0131gen somun ve pul bulunur. A\xE7\u0131sal konum ve di\u015F ayr\u0131nt\u0131lar\u0131 temsil\xEE."],[9,"IPC 3013244 \xB7 72-10-00","\xD6n red\xFCkt\xF6r g\xF6vdesi referans al\u0131nd\u0131. D\xF6k\xFCm duvarlar\u0131, nerv\xFCrler ve takviye kesiti yakla\u015F\u0131k."],[13,"OHM 3013243 \xB7 72-01-00, \u015Eekil 501","B birle\u015Fiminde 12 ba\u011Flant\u0131 konumu kullan\u0131ld\u0131. Ba\u015F, somun, pul ve saplama ayr\u0131 kat\u0131lard\u0131r. Boyutlar ve a\xE7\u0131sal s\u0131ra model kabul\xFC."],[15,"OHM 3013243 \xB7 72-01-00, \u015Eekil 501","Arka karter egzoz i\xE7ine uzan\u0131r. A birle\u015Fimi X = 245 mm konumunda se\xE7ildi. D\xF6k\xFCm ve ba\u011Flant\u0131 \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[18,"MM 3013242 \xB7 72-10-00, C3866C ve OHM 3013243 \xB7 Tablo 302","Pervane ucundaki 6 numaral\u0131 itme yata\u011F\u0131n\u0131n delik ve oturma \xE7aplar\u0131 yakla\u015F\u0131k \xD875 ve \xD8130 mm. 18 bilya, yuvarlanma yollar\u0131 ve i\xE7 bo\u015Fluklar model se\xE7imidir."],[21,"OHM 3013243 \xB7 Tablo 302 ve 3028007 foto\u011Fraf\u0131","Konik \xE7ark\u0131n arkas\u0131ndaki 5 numaral\u0131 yata\u011F\u0131n nominal \xE7aplar\u0131 \xD880 ve \xD8111 mm. Foto\u011Fraf 20 makaray\u0131 ve d\xFCz kenarl\u0131 flan\u015F\u0131 destekliyor. Kafes ile iki ya\u011F \xE7\u0131k\u0131\u015F\u0131n\u0131n \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[24,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4 ve 72-50-04, \u015Eekil 1","\u0130lk kademede 27 di\u015Fli g\xFCne\u015F ve 45 di\u015Fli \xFC\xE7 planet se\xE7ildi. \xC7emberin 117 di\u015Fi geometriden hesapland\u0131. Mod\xFCl 1,27 mm ve bas\u0131n\xE7 a\xE7\u0131s\u0131 20\xB0 model kabul\xFC."],[26,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, s. 17\u201318","\xDC\xE7 planetin her birinde pim, s\xFCzge\xE7, delikli i\xE7 mil ve bur\xE7 ayr\u0131. Modelde pim \xD820,32 mm ve i\xE7 mil d\u0131\u015F \xE7ap\u0131 \xD834,90 mm. Yuvalar ve \xE7al\u0131\u015Fma bo\u015Fluklar\u0131 temsili."],[28,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4","K21 halkas\u0131ndan d\xF6nen ta\u015F\u0131y\u0131c\u0131ya ge\xE7en ya\u011F, K01\u2013K09 yollar\u0131yla \xFC\xE7 pime ula\u015F\u0131r. Her konumda k\u0131s\u0131c\u0131, tapa ve pim i\xE7i s\xFCzge\xE7 var. Delik ve kama kanal\u0131 konumlar\u0131 temsili."],[31,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3\u20134 ve 3007338 par\xE7a kayd\u0131","\u0130kinci kademede 46 di\u015Fli g\xFCne\u015F, be\u015F adet 19 di\u015Fli planet ve 84 di\u015Fli \xE7ember var. \xD8213,36 mm b\xF6l\xFCm \xE7ap\u0131ndan mod\xFCl 2,54 mm bulunur. Bas\u0131n\xE7 a\xE7\u0131s\u0131 25\xB0. Di\u015F ba\u015F\u0131 ve bo\u015Fluklar yakla\u015F\u0131k."],[33,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3, 520\u2013530B","Be\u015F ikinci kademe planetinde pim, i\xE7 mil ve bur\xE7 ayr\u0131ld\u0131. Modelde \xD816 mm pim ile i\xE7 mil aras\u0131nda 0,02 mm, mil ile bur\xE7 aras\u0131nda 0,05 mm radyal pay var."],[35,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3","\u0130kinci ta\u015F\u0131y\u0131c\u0131da be\u015F planet ve be\u015F ya\u011F memesi bulunur. K10\u2013K14 ge\xE7i\u015Flerinin konumu ve pim yuvalar\u0131 model kabulleridir."],[36,"MM 3013242 \xB7 72-10-00 ve NSN 2840-01-067-3618","\u0130lk g\xFCne\u015Fin 27 \xE7al\u0131\u015Fma di\u015Fi ile arka ucundaki 41 ba\u011Flant\u0131 yivi farkl\u0131 g\xF6revler ta\u015F\u0131r. G\xFCne\u015F ve mil g\xF6rselle\u015Ftirme i\xE7in iki kat\u0131 olarak \xE7izildi."],[38,"P&WC k\xFC\xE7\xFCk seri \xB7 Gearboxes","Ara kaplin ilk ta\u015F\u0131y\u0131c\u0131 ile ikinci g\xFCne\u015Fi ba\u011Flar. K18 ya\u011F aktar\u0131m olu\u011Fu, kaplin boyutlar\u0131 ve ge\xE7me bo\u015Fluklar\u0131 model kabulleridir."],[44,"P&WC k\xFC\xE7\xFCk seri \xB7 Propeller","Reg\xFClat\xF6r\xFCn merkezka\xE7 a\u011F\u0131rl\u0131klar\u0131 ve pilot valfi i\u015Flevi anlat\u0131r. Yay katsay\u0131s\u0131 ve kumanda geometrisi belirlenmedi."],[45,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3 ve MM 3013242 \xB7 Tablo 7","Ana konik \xE7ark\u0131n 40 \xE7al\u0131\u015Fma di\u015Fi, pervane miline ba\u011Flant\u0131s\u0131nda 30 yiv var. \xDC\xE7 pinyonun her birinde 21 \xE7al\u0131\u015Fma di\u015Fi se\xE7ildi. Y\xFCzeyler ve ge\xE7me bo\u015Fluklar\u0131 temsil\xEE."],[46,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3 ve SB1447 R4","Nf takometresinin 21 di\u015Fli pinyonunu 40 di\u015Fli konik \xE7ark s\xFCrer. \xC7\u0131k\u0131\u015F oran\u0131 modelde 0,12637. 3008179 yerine 3037733 se\xE7ene\u011Fi g\xF6sterildi."],[47,"P&WC SB1447 R4 \xB7 s. 5\u20137","Kare tahrik ekinin yuvas\u0131 \xD810,248\u201310,274 mm. A \xE7ap\u0131na g\xF6re 0,0508 mm toplam g\xF6sterge okumas\u0131 bu yuvaya aittir. Di\u015F yanak bo\u015Flu\u011Fu do\u011Frulanmad\u0131."],[50,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3","Nf takometresinin pinyonu ile takojenerat\xF6r aras\u0131nda yer al\u0131r. Bur\xE7 ve ba\u011Flant\u0131 \xF6l\xE7\xFCleri temsil\xEE."],[60,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3 ve 3005664 par\xE7a kayd\u0131","\u0130ki reg\xFClat\xF6r pinyonunda 21 \xE7al\u0131\u015Fma di\u015Fi ve mil ba\u011Flant\u0131s\u0131nda 20 yiv kullan\u0131ld\u0131. Ge\xE7me ve di\u015F y\xFCzeyi \xF6l\xE7\xFCleri temsil\xEE."],[65,"MM 3013242 \xB7 72-00-00, Tablo 7","Nf takometresi pervane taraf\u0131ndaki tahrike ba\u011Fl\u0131d\u0131r. Soket, muhafaza ve ba\u011Flant\u0131 boyutlar\u0131 yakla\u015F\u0131k."],[74,"P&WC k\xFC\xE7\xFCk seri \xB7 \xA7\xA74.2 ve 7.8","Torkmetrede halka piston, iki ke\xE7e, \xF6l\xE7me s\xFCrg\xFCs\xFC ve R05\u2013R09 ya\u011F yollar\u0131 g\xF6sterildi. \u0130lk \xE7emberin d\u0131\u015F helisi yakla\u015F\u0131k. Bas\u0131n\xE7 ve tork ili\u015Fkisi kalibre edilmedi."],[75,"IPC 3013244 \xB7 72-10-00 \u015Eekil 3, 410\u2013430","SB1124 sonras\u0131 \xF6rnekte ikinci kademe ta\u015F\u0131y\u0131c\u0131s\u0131nda be\u015F ya\u011F memesi var. Ba\u011Flama kula\u011F\u0131n\u0131n \u015Fekli, konumlar ve ya\u011F ge\xE7i\u015Fleri bu model i\xE7in se\xE7ildi."],[76,"IPC 3013244 \xB7 72-10-00 \u015Eekil 4, 140\u2013150A","Birinci kademe ta\u015F\u0131y\u0131c\u0131s\u0131nda \xFC\xE7 ya\u011F k\u0131s\u0131c\u0131s\u0131 ve \xFC\xE7 k\xF6r tapa g\xF6sterildi. Kademeli delikler ve pime a\xE7\u0131lan ba\u011Flant\u0131 kanal\u0131 yakla\u015F\u0131k."],[77,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, s. 10","Birinci \xE7emberi \xFC\xE7 plaka ve alt\u0131 c\u0131vata tutar. \xD86,63 mm delikler, 4,04 mm plaka kal\u0131nl\u0131\u011F\u0131 ve 94 mm merkez yar\u0131\xE7ap\u0131 model se\xE7imidir."],[78,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4 ve MS9519-08","Alt\u0131 c\u0131vatan\u0131n nominal g\xF6vde \xE7ap\u0131 6,35 mm, ba\u015F alt\u0131 boyu 15,875 mm. Ba\u015F y\xFCksekli\u011Fi 3,9624 mm. Yuva pay\u0131 ve di\u015F g\xF6sterimi temsili."],[81,"MM 3013242 \xB7 79-00-00","Torkmetre oda bas\u0131nc\u0131 ve g\xF6vde referans\u0131 iki ayr\u0131 rakora ta\u015F\u0131n\u0131r. R08 ve R09 u\xE7 geometrileri model kabul\xFC."],[84,"Red\xFCkt\xF6r \xB7 Proje yerle\u015Fimi","Metal par\xE7ac\u0131k alg\u0131lay\u0131c\u0131s\u0131 ile ba\u011Flant\u0131 rakoru ayr\u0131 g\xF6sterildi. Port ve alg\u0131lay\u0131c\u0131 \u015Fekli yakla\u015F\u0131k."],[86,"IPC 3013244 \xB7 72-10-00 \u015Eekil 3, 420\u2013430","SB1124 sonras\u0131 be\u015F ba\u011Flant\u0131 c\u0131vatas\u0131 ve be\u015F kilit pulu ayr\u0131 kat\u0131lar. Di\u015F helisi, pul k\u0131vr\u0131m\u0131 ve ba\u011Flant\u0131 \xF6l\xE7\xFCleri sadele\u015Ftirildi."],[87,"IPC 3013244 \xB7 72-10-00 \u015Eekil 4, 140","Birinci kademe planet ta\u015F\u0131y\u0131c\u0131s\u0131ndaki \xFC\xE7 k\xF6r tapa, \xE7apraz delinmi\u015F kanallar\u0131n \xE7\u0131k\u0131\u015Flar\u0131n\u0131 kapat\u0131r. Konum ve bi\xE7im temsil\xEE."],[88,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4","Birinci planetin delikli i\xE7 mili modelde \xD834,90 \xD7 35,55 mm. Yar\u0131m ay kama, milin ve arka ta\u015F\u0131y\u0131c\u0131 yana\u011F\u0131n\u0131n kar\u015F\u0131l\u0131kl\u0131 kanallar\u0131na girer. Delik ve yuva konumlar\u0131 yakla\u015F\u0131k."],[90,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3, s. 12\u201313","5 numaral\u0131 yatak flan\u015F\u0131nda d\xF6rt c\u0131vata ve d\xF6rt kilit pulu yer al\u0131r. Pul k\u0131vr\u0131m\u0131 ve ba\u011Flant\u0131 boyutlar\u0131 temsil\xEE."],[93,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3, s. 19","\u0130kinci \xE7emberi \xFC\xE7 ayr\u0131 kilit plakas\u0131 tutar. Her plaka i\xE7in bir c\u0131vata ve bir kilit pulu se\xE7ildi. A\xE7\u0131sal konumlar ve bo\u015Fluklar yakla\u015F\u0131k."],[97,"IPC 3013244 \xB7 72-10-00, \u015Eekil 2, s. 4\u20136","\xD6n ke\xE7eyi iki yar\u0131m halka ve sekiz pullu c\u0131vata tutar. \u0130tme yata\u011F\u0131 kapa\u011F\u0131n\u0131n sekiz somunu ve pulu ayr\u0131d\u0131r. Ba\u011Flant\u0131 \xF6l\xE7\xFCleri temsil\xEE."],[103,"MM 3013242 \xB7 79-00-00","\xD6n karterin bas\u0131n\xE7, toplama ve torkmetre ge\xE7i\u015Fleri ayr\u0131 i\u015Flendi. K\xF6pr\xFCler ile aktarma y\xFCks\xFC\u011F\xFC bu modelde kanallar\u0131 ba\u011Flar. D\xF6k\xFCm ayr\u0131nt\u0131lar\u0131 yakla\u015F\u0131k."],[109,"MM 3013242 \xB7 79-00-00","\xC7ift devreli aktar\u0131m kovan\u0131nda pervane hatvesi ve motor ya\u011F\u0131 ayr\u0131 oluklardan ge\xE7er. \xDC\xE7 s\u0131zd\u0131rmazl\u0131k halkas\u0131 ve boru geometrileri temsil\xEE."],[111,"MM 3013242 \xB7 79-00-00","\u0130tme yata\u011F\u0131 kapa\u011F\u0131n\u0131n beslemesi R34 ve s\xFCz\xFClme yolu R35 ayr\u0131 y\xFCks\xFCklerle g\xF6sterildi. Delik \xE7aplar\u0131 ve konumlar\u0131 model kabul\xFC."],[112,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4","\u0130\xE7 kovan ilk ta\u015F\u0131y\u0131c\u0131yla d\xF6ner. R33 merkez borusunu K21\u2019den beslenen ta\u015F\u0131y\u0131c\u0131 deliklerinden ay\u0131r\u0131r. Boyu ve ge\xE7me bo\u015Fluklar\u0131 model se\xE7imidir."],[114,"MM 3013242 \xB7 79-00-00","Ara kaplin ve ikinci ta\u015F\u0131y\u0131c\u0131 i\xE7in K18 ve K19 ya\u011F da\u011F\u0131t\u0131m oluklar\u0131 \xE7izildi. Bur\xE7 boyutlar\u0131 ve aktar\u0131m bo\u015Fluklar\u0131 temsil\xEE."],[115,"MM 3013242 \xB7 72-10-00, C3866C ve OHM Tablo 302","6 numaral\u0131 itme yata\u011F\u0131n\u0131n ayr\u0131 kafesi, modeldeki 18 bilyaya g\xF6re yerle\u015Ftirildi. Cep say\u0131s\u0131, kesitleri ve a\xE7\u0131kl\u0131klar\u0131 temsili."],[116,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3 ve 3028007 foto\u011Fraf\u0131","5 numaral\u0131 yata\u011F\u0131n kafesinde 20 makara cebi var. Say\u0131 foto\u011Frafa, cep kesiti ve \xE7al\u0131\u015Fma bo\u015Flu\u011Fu model se\xE7imine dayan\u0131r."],[117,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3 ve NSN 5315-00-841-0913","\u0130ki adet 3003435 pimi katalogda yer al\u0131r. \xD812,70 \xD7 17,4498 mm kay\u0131t aral\u0131\u011F\u0131ndan se\xE7ildi. \xC7\u0131k\u0131nt\u0131 8,89 mm ve a\xE7\u0131sal konumlar model kabul\xFC.","ref/r06-planet.md"],[118,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3, s. 18","Be\u015F i\xE7 mil, be\u015F pimden ayr\u0131d\u0131r. 3031568 bir SB1332 sonras\u0131 se\xE7enektir. \xD823,90 / \xD816,04 \xD7 34,80 mm mil, mevcut burca ve pime g\xF6re boyutland\u0131r\u0131ld\u0131.","ref/r06-planet.md"],[119,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 522\u2013522A","SB1397 sonras\u0131 \xF6rnekte \xFC\xE7 planet piminin i\xE7inde birer ya\u011F s\xFCzgeci bulunur. 3031581 ve 3032995 kay\u0131tl\u0131 se\xE7eneklerdir. Delikler s\xFCzgeci temsil eder.","ref/r06-yag.md"],[120,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 526A ve AS3209-011","\xDC\xE7 O halkas\u0131n\u0131n serbest kesiti \xD81,778 mm, i\xE7 \xE7ap\u0131 7,6454 mm se\xE7ildi. De\u011Ferler katalog aral\u0131klar\u0131n\u0131n ortas\u0131d\u0131r. S\u0131k\u0131\u015Fma modellenmedi.","ref/r06-yag.md"],[121,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 523","3100143-01 ya\u011F ke\xE7esi pimin c\u0131vata deli\u011Fine oturur. S\xFCzge\xE7 O halkas\u0131 ayr\u0131 par\xE7ad\u0131r. Ke\xE7e profili ve X = 258,1 mm konumu temsili.","ref/r06-yag.md"],[122,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 524 ve MS9841-09","Yar\u0131m ay kama arka ta\u015F\u0131y\u0131c\u0131 ile i\xE7 milin yuvalar\u0131na ge\xE7er. \xD89,525 \xD7 4,3688 \xD7 3,175 mm ayn\u0131 par\xE7a kayd\u0131ndan al\u0131nd\u0131. Eksenel yerle\u015Fim yakla\u015F\u0131k.","ref/r06-yag.md"],[123,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 530C","\xDC\xE7 adet 3100142-01 pim c\u0131vatas\u0131 g\xF6sterildi. Ba\u015F \xF6n ta\u015F\u0131y\u0131c\u0131daki yuvaya oturur. Ya\u011F ke\xE7esini alan kademeli delik ve ba\u015F \xF6l\xE7\xFCleri temsili.","ref/r06-yag.md"],[124,"IPC 3013244 \xB7 72-10-00, \u015Eekil 4, 540A ve 3028453 par\xE7a kayd\u0131","\xDC\xE7 \xF6zel kilit pulunun i\xE7 \xE7ap\u0131 ayn\u0131 par\xE7a numaras\u0131n\u0131n kayd\u0131ndan 14,478 mm al\u0131nd\u0131. Be\u015F t\u0131rna\u011F\u0131n bi\xE7imi ve k\u0131vr\u0131m a\xE7\u0131s\u0131 model se\xE7imidir.","ref/r06-yag.md"],[125,"IPC 3013244 \xB7 72-10-00, \u015Eekil 3, s. 11, 200/200A ve FAA PMA 3109949-01CP","Konik di\u015Fli kilit pulunda 3009181 kayd\u0131ndan \xD891,44 / \xD875,438 \xD7 1,016 mm se\xE7ildi. D\xF6rt k\u0131vr\u0131k t\u0131rna\u011F\u0131n eni ve b\xFCk\xFCm yar\u0131\xE7ap\u0131 temsili.","ref/r06-yatak.md"],[126,"MM 3013242 \xB7 79-00-00, \xA72.A, s. 1\u20132","Arka g\xF6vdeye ba\u011Fl\u0131 sabit g\xF6bek, R03 kolundan gelen ya\u011F\u0131 K20 \xFCzerinden iki kaymal\u0131 yatak aras\u0131ndaki K21 olu\u011Funa iletir. \xDC\xE7 kollu destek ve delik konumlar\u0131 model se\xE7imidir.","ref/r06-yag.md"],[127,"IPC 3013244 \xB7 72-10-00, \u015Eekil 6, s. 3, kalem 30","3029277 setindeki iki flan\u015Fl\u0131 kaymal\u0131 yatak sabit g\xF6be\u011Fe oturur. Aralar\u0131ndaki K21 olu\u011Fu d\xF6nen 01-027 ta\u015F\u0131y\u0131c\u0131s\u0131n\u0131 besler. \xD854 mm delik ve \xD853,90 mm muylu model se\xE7imidir.","ref/r06-yag.md"],[128,"P&WC SB1447 R4 \xB7 \u015Eekil 1, s. 7","3102469-02 kare tahrik eki, 3037733 takometre milinin ucunda yer al\u0131r. B\xFClten \xD810,248\u201310,274 mm yuva tarif eder. Modelde \xE7ap 10,2616 mm, kare i\xE7 geni\u015Flik 4,80 mm se\xE7ildi.","ref/r07.md"],[129,"P&WC SB1447 R4 \xB7 \u015Eekil 1, s. 7","\u0130ki MS9486-04 pim, 3102469-02 ekini Nf takometre miline ba\u011Flar. Pimlerin \xE7evresel konumu ve ge\xE7meleri temsil\xEE.","ref/r07.md"],[130,"Nf takojenerat\xF6r\xFC \xB7 Model kabul\xFC","Takojenerat\xF6r\xFCn kare giri\u015F ucu, 3102469-02 tahrik ekiyle ba\u011Flant\u0131y\u0131 g\xF6sterir. Modelde 4,76 mm kare u\xE7 ile 4,80 mm yuva aras\u0131nda y\xFCz ba\u015F\u0131na 0,02 mm bo\u015Fluk var.","ref/r07.md"]],"02":[[6,"IPC 3013244 \xB7 72-10-00, \u015Eekil 1","A flan\u015F\u0131nda 29 k\u0131sa ve 7 uzun c\u0131vata, 36 pul ve 36 somun var. Ba\u015Flar arkaya bakar. Uzun c\u0131vatalar\u0131n s\u0131ras\u0131 ile delik dairesi yakla\u015F\u0131k."],[11,"Blida \xB7 B\xF6l\xFCm II, \u015Eekil II.4","Yanlara a\xE7\u0131lan \xE7ift egzozun a\u011F\u0131z profilleri, flan\u015F kal\u0131nl\u0131\u011F\u0131 ve ba\u011Flant\u0131 delikleri yakla\u015F\u0131k. U\xE7ak taraf\u0131ndaki nozulun yerle\u015Fimi do\u011Frulanmad\u0131."],[12,"MM 3013242 \xB7 72-50-05, \u015Eekil 1","\u0130ki \xE7\u0131k\u0131\u015Fl\u0131 kolekt\xF6rde D i\xE7 flan\u015F\u0131 statoru, C d\u0131\u015F flan\u015F\u0131 gaz jenerat\xF6r\xFCn\xFC ba\u011Flar. D i\xE7in 12 delik ve iki yar\u0131m halka yuvas\u0131 i\u015Flendi. A\xE7\u0131sal kayma temsili."],[13,"MM 3013242 \xB7 72-50-05, \u015Eekil 1","\u0130\xE7 koni ile g\xFC\xE7 mili ta\u015F\u0131y\u0131c\u0131s\u0131 aras\u0131nda yal\u0131t\u0131m bulunur. Koni a\xE7\u0131s\u0131, malzeme kal\u0131nl\u0131\u011F\u0131 ve birle\u015Fim y\xFCzeyleri kesitlerden yorumland\u0131."],[14,"MM 3013242 \xB7 72-50-04","Serbest t\xFCrbin milinin iki yatakl\u0131 ta\u015F\u0131y\u0131c\u0131s\u0131 ve mil i\xE7i ya\u011F yolu g\xF6sterildi. \xC7aplar ve kanal konumlar\u0131 yakla\u015F\u0131k."],[15,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2 ve CAT 0699","D\xF6vme \xE7elik g\xFC\xE7 milinde alt\u0131 yuva kaplin t\u0131rnaklar\u0131yla e\u015Fle\u015Fir. 3011095 i\xE7in model boyu 190,373 mm. Yataklar\u0131n 137,5 mm merkez aral\u0131\u011F\u0131 ve 0,090 mm yan bo\u015Fluk model se\xE7imidir."],[20,"OHM 3013243 \xB7 Tablo 302, NSN 3110-00-838-5638 ve SIL PT6A-268","4 numaral\u0131 yata\u011F\u0131n i\xE7 bilezi\u011Fi iki par\xE7al\u0131 ve \xF6nde s\xF6kme oluklu. Nominal \xE7aplar \xD830 ve \xD872 mm, temas a\xE7\u0131s\u0131 18\xB0. 13 bilya ve kafes temsili. SIL par\xE7a kimli\u011Fini destekler."],[24,"OHM 3013243 \xB7 Tablo 302 ve NSN 3130-00-838-5639","3 numaral\u0131 makaral\u0131 yatak, 2 numarayla ayn\u0131 \xF6l\xE7\xFC grubunda. \xC7aplar \xD840 ve \xD868 mm, flan\u015Fta d\xF6rt delik \xD878,74 mm dairede. 18 makara ve kafes temsili."],[28,"IPC 3013244 \xB7 72-50-04 \u015Eekil 1, 170 ve 180","Sekiz c\u0131vata ve sekiz kilit pulu g\xF6sterildi. Yataklar aras\u0131nda e\u015Fit da\u011F\u0131l\u0131m ve k\u0131vr\u0131m bi\xE7imi model kabul\xFC."],[29,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2 ve NSN 5310-00-841-1188","3005698 somunun sekiz yar\u0131\u011F\u0131 var. \xD840,26 \xD7 4,70 mm g\xF6vde g\xF6sterildi. Vida profili ve s\u0131kma \xF6n y\xFCk\xFC hesaplanmad\u0131."],[30,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2 ve NSN 5310-00-841-1190","3005699 pulun \xFC\xE7 i\xE7 t\u0131rna\u011F\u0131 kaplin kanallar\u0131na oturur. Stok kayd\u0131nda 321 \xE7eli\u011Fi (AMS 5510) ve 0,9652\u20131,0922 mm sac kal\u0131nl\u0131\u011F\u0131 var. Modelde cidar 1 mm, d\u0131\u015F \xE7ap 43 mm."],[31,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2 ve NSN 2840-01-067-3618","3018834 kaplininde alt\u0131 t\u0131rnak, \xFC\xE7 kanal ve kar\u015F\u0131 u\xE7ta \xD852,07 mm b\xF6l\xFCm \xE7apl\u0131 41 i\xE7 yiv var. Modelde \xFC\xE7 kanala 3005699 pulun t\u0131rnaklar\u0131 girer. Omuzlar aras\u0131 13,26 mm se\xE7ildi."],[32,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2","3006368 konum halkas\u0131 4 numaral\u0131 yatak ile kaplin aras\u0131nda g\xF6sterildi. Konum ve bo\u015Fluklar model i\xE7in se\xE7ildi."],[33,"MM 3013242 \xB7 79-00","Mil i\xE7i meme ve 4 numaral\u0131 yata\u011F\u0131n b\xF6l\xFCnm\xFC\u015F i\xE7 bilezi\u011Fine uzanan ge\xE7i\u015F \xE7izildi. Sekiz radyal kanal bu modelin kabul\xFC."],[36,"IPC 3013244 \xB7 72-50-04 \u015Eekil 1, 40\u201360","Aktarma borusu, iki O halkas\u0131 ve s\xFCzge\xE7 g\xF6sterildi. S\xFCzge\xE7 delikleri temsil\xEE."],[41,"MM 3013242 \xB7 72-50-04 ve 79-00","\xDC\xE7 yatak jeti ve bir kaplin jeti se\xE7ildi. Mil i\xE7i meme ayr\u0131ca g\xF6sterilir. Boru bi\xE7imi ve jetlerin varl\u0131\u011F\u0131 seri ve revizyona g\xF6re de\u011Fi\u015Febilir."],[43,"IPC 3013244 \xB7 72-50-04 \u015Eekil 1, 90\u2013100","Ta\u015F\u0131y\u0131c\u0131n\u0131n alt\u0131ndaki ya\u011F toplama a\u011Fz\u0131 ile geri d\xF6n\xFC\u015F borusu ayr\u0131. Yerle\u015Fim ve \xE7aplar yakla\u015F\u0131k."],[46,"OHM 3013243 \xB7 Tablo 601, ref. 383 ve IPC 72-50-04, \u015Eekil 1\u20132","Modelde radyal a\xE7\u0131kl\u0131k 0,380 mm. SB1111 \xF6ncesi ve sonras\u0131 s\u0131n\u0131rlar\u0131n \xFCzerinde. SB1474 sonras\u0131 3104402-01 stator ve 3104403-01 rotor \xE7iftinde \xF6l\xE7\xFCm y\xFCzeyleri do\u011Frulanmad\u0131."],[49,"IPC 3013244 \xB7 72-50-04 \u015Eekil 1, 130\u2013150","Arka kapak ve tutucular hava ke\xE7esinin \xE7evresinde g\xF6sterildi. Kapak ile g\xF6vde aras\u0131ndaki bo\u015Fluk yatak merkezlerini belirlemez."],[51,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2, SB1179 sonras\u0131","G\xFCne\u015F milini iki a\xE7\u0131k segman eksen boyunca s\u0131n\u0131rlar. 3021721 ve 3021720 bu d\xFCzeni destekler. Segmanlar\u0131n boyutlar\u0131 ve a\xE7\u0131k sekt\xF6rleri yakla\u015F\u0131k."],[53,"P&WC k\xFC\xE7\xFCk seri \xB7 G\xFC\xE7 b\xF6l\xFCm\xFC","Egzoz i\xE7 konisi i\xE7in yal\u0131t\u0131m ve \u0131s\u0131 kalkan\u0131 basitle\u015Ftirildi. Ger\xE7ek duvar kal\u0131nl\u0131klar\u0131 do\u011Frulanmad\u0131."],[55,"MM 3013242 \xB7 72-50-03, s. 204 ve OHM 3013243 \xB7 \u015Eekil 508\u2013509","D i\xE7 flan\u015F\u0131n\u0131n \xF6n\xFCnde iki yar\u0131m halka bulunur. \u0130ndeksli deli\u011Fin 92\xB0 konumu, \xD8344 mm c\u0131vata dairesi ve halkalar aras\u0131 pay projede se\xE7ildi.","ref/r06-turbin.md"],[56,"OHM 3013243 \xB7 72-01-00, \u015Eekil 508\u2013509","On c\u0131vata tutucu \xE7embere, saat 1 ve 7 y\xF6n\xFCndeki iki c\u0131vata do\u011Frudan g\xF6vdeye oturur. T5 ge\xE7i\u015Fi ve ba\u015F oyuklar\u0131 yakla\u015F\u0131k \xE7izildi.","ref/r06-turbin.md"],[57,"IPC 3013244 \xB7 72-50-03, \u015Eekil 1, 20 ve MS9574-06","D flan\u015F\u0131nda 12 c\u0131vata var. G\xF6vde \xD84,826 mm, ba\u015F alt\u0131 12,70 mm. Sekiz ba\u015F deli\u011Fi \xD81,1938 mm. Delik yerleri temsili. Emniyet teli ve di\u015F helisi \xE7izilmedi.","ref/r06-turbin.md"]],"03":[[3,"MM 3013242 \xB7 72-50-04 ve NTSB ENG11IA032, s. 3","G\xFC\xE7 t\xFCrbini diski mile tek c\u0131vata ve kilit puluyla ba\u011Flan\u0131r. Ana hizalama di\u015Fi belgeli. Milin u\xE7 profili ve ge\xE7me y\xFCzeyleri sadele\u015Ftirildi."],[4,"NTSB 12-103 \xB7 s. 3 ve IPC 3013244 \xB7 72-50-04, \u015Eekil 2","Disk \xFCzerinde 41 \xE7am a\u011Fac\u0131 yuva bulunur. 3022412 ve 3026812 farkl\u0131 b\xFClten durumlar\u0131yla listelenir. Ge\xE7me ve ortak per\xE7in kanal\u0131 \xF6l\xE7\xFCleri model kabul\xFC."],[6,"IPC 3013244 \xB7 72-50-04, \u015Eekil 2, 100A ve NSN 5320-00-150-4214","SB1150 sonras\u0131 41 hav\u015Fa ba\u015Fl\u0131 t\xFCp per\xE7in, 3018344. Serbest boy 22,352\u201322,606 mm. Diskle k\xF6k\xFCn ortak kanal\u0131ndaki bi\xE7im, hacmi koruyan bir modeldir."],[7,"Blida \xB7 \u015Eekil II.12 ve MM 3013242 \xB7 72-50-05","Egzoz konisinin giri\u015Fi tek kademeli g\xFC\xE7 t\xFCrbinine bakar. Koni \xF6l\xE7\xFCleri ve \xE7evre y\xFCzeyleri temsili."],[8,"MM 3013242 \xB7 72-50-03 ve OHM 3013243 \xB7 \u015Eekil 508\u2013509","Emniyet halkas\u0131 kolekt\xF6r\xFCn D flan\u015F\u0131na ba\u011Flan\u0131r. On iki c\u0131vata ekseni iki par\xE7ada ortakt\u0131r. Delik dairesi ve \xE7ember kesiti temsili."],[9,"OHM 3013243 \xB7 72-01-00 s. 507","\u0130ki farkl\u0131 seviyede iki\u015Fer b\u0131\xE7ak a\u011Fz\u0131 var. 41 kanad\u0131n u\xE7 band\u0131na radyal a\xE7\u0131kl\u0131k modelde 0,48 ve 0,47 mm. Aral\u0131klar ile y\xFCz geni\u015Flikleri yakla\u015F\u0131k."],[10,"MM 3013242 \xB7 72-50-03, \u015Eekil 204 ve Blida IV.25","\u0130\xE7 \xE7ember 19 sabit kanad\u0131 ta\u015F\u0131r. Perde arka flan\u015Fa dayan\u0131r. \xD6n levha ve arka tutucularda se\xE7ilen 0,60 ve 0,30 mm paylar \xE7izimdeki \xFCst s\u0131n\u0131rlar\u0131n alt\u0131ndad\u0131r."],[13,"MM 3013242 \xB7 72-50-03, s. 1","Ara statorda 19 sabit kanat ve saat 1\u20134 ile 8\u201311 y\xF6nlerinde sekiz T5 probu bulunur. Kanat kesitleri ve prob boylar\u0131 yakla\u015F\u0131k."],[14,"MM 3013242 \xB7 72-50-03, \u015Eekil 204 ve Blida IV.25","V kesitli perde ve \xF6n levha iki disk y\xFCz\xFCn\xFC s\u0131cak gazdan ay\u0131r\u0131r. Merkezdeki hava ge\xE7idi ya\u011F hatlar\u0131ndan ayr\u0131d\u0131r. Sac kal\u0131nl\u0131\u011F\u0131 ve koni a\xE7\u0131lar\u0131 temsili."],[15,"MM 3013242 \xB7 72-50-03, s. 209\u2013210, \u015Eekil 204","\xDC\xE7 tutucu levhaya iki\u015Fer e\u011Fik per\xE7in d\xFC\u015Fer. Alt\u0131 per\xE7inin say\u0131s\u0131 belgeli. Delik dairesi, ba\u015F bi\xE7imi ve yerle\u015Fim a\xE7\u0131lar\u0131 yakla\u015F\u0131k."],[18,"Blida \xB7 B\xF6l\xFCm II, \u015Eekil II.4","Kolekt\xF6r ve t\xFCrbin d\u0131\u015F muhafazas\u0131 modelin birle\u015Fim d\xFCzlemlerine g\xF6re \xE7izildi. Et kal\u0131nl\u0131klar\u0131 yakla\u015F\u0131k."],[19,"MM 3013242 \xB7 72-50-03, \u015Eekil 204 ve Blida IV.25","\xDC\xE7 levha ara statorun i\xE7 flan\u015F\u0131n\u0131 tutar. Her levha iki e\u011Fik per\xE7inle ba\u011Flan\u0131r. 21\xB0 sekt\xF6r ve 0,30 mm arka a\xE7\u0131kl\u0131k model se\xE7imidir.","ref/r06-turbin.md"],[20,"MM 3013242 \xB7 72-50-03, \u015Eekil 204 ve Blida IV.25","\xD6n s\u0131zd\u0131rmazl\u0131k levhas\u0131 perdeyle V kesit olu\u015Fturur. \u0130ki hava halkas\u0131 16 per\xE7inle ayn\u0131 s\u0131raya ba\u011Flan\u0131r. 0,60 mm \xF6n a\xE7\u0131kl\u0131k temsili.","ref/r06-turbin.md"],[21,"MM 3013242 \xB7 72-50-03, s. 1 ve \u015Eekil 204","\xD6n hava halkas\u0131n\u0131n duda\u011F\u0131 g\xFC\xE7 t\xFCrbini diskine bakar. X = 638,5 mm kesitinde modelin radyal a\xE7\u0131kl\u0131\u011F\u0131 1,30 mm. S\u0131cak \xE7al\u0131\u015Fma a\xE7\u0131kl\u0131\u011F\u0131 do\u011Frulanmad\u0131.","ref/r06-turbin.md"],[22,"MM 3013242 \xB7 72-50-03, s. 1 ve \u015Eekil 204","Arka hava halkas\u0131n\u0131n duda\u011F\u0131 kompres\xF6r t\xFCrbini diskine bakar. X = 677,5 mm kesitinde modelin radyal a\xE7\u0131kl\u0131\u011F\u0131 0,60 mm. Hava debisi hesaplanmad\u0131.","ref/r06-turbin.md"],[23,"MM 3013242 \xB7 72-50-03, s. 209\u2013210, \u015Eekil 204","\xD6n levha, perde ve iki hava halkas\u0131ndan 16 eksenel per\xE7in ge\xE7er. Adet \xE7izimden gelir. \xD884 mm merkez dairesi, ba\u015F bi\xE7imi ve delik pay\u0131 temsili.","ref/r06-turbin.md"]],"04":[[2,"MM 3013242 \xB7 72-50-02 ve Blida II.10","58 kanatl\u0131 kompres\xF6r t\xFCrbini mile tek merkez c\u0131vatas\u0131 ve kilit puluyla ba\u011Flan\u0131r. Mil ve pul \xF6l\xE7\xFCleri temsili."],[3,"MM 3013242 \xB7 72-50-02, s. 207 ve 217\u2013218","SB1439 sonras\u0131 merkez c\u0131vatas\u0131nda eksenel servis deli\u011Fi ve di\u015Flerde iki yar\u0131k belgeli. \xD83,2 mm delik, iki yar\u0131\u011F\u0131n kar\u015F\u0131l\u0131kl\u0131 konumu ve di\u015F g\xF6r\xFCn\xFCm\xFC temsili. Bas\u0131n\xE7l\u0131 ya\u011F hatt\u0131na ba\u011Flanmaz."],[5,"Blida \xB7 II.10 ve MM 3013242 \xB7 72-50","58 kanatl\u0131 kompres\xF6r t\xFCrbininin diskinde per\xE7in kanal\u0131 kanat k\xF6k\xFCyle ortak a\xE7\u0131ld\u0131. Disk ve ta\u015F\u0131y\u0131c\u0131 geometrisi yakla\u015F\u0131k."],[7,"3018240 \xB7 NSN 5320-00-150-4107 ve Blida II.10","58 hav\u015Fa ba\u015Fl\u0131 t\xFCp per\xE7inin serbest boyu 18,415\u201318,669 mm. Montajdaki u\xE7 bi\xE7imi hacim korunarak modellendi. K\xF6k ve diskle ortak ge\xE7me pay\u0131 temsili."],[9,"MM 3013242 \xB7 72-50-01, \xD6rnek 3","16 segment ve \xF6rnekteki 0,3556 mm radyal fark kullan\u0131ld\u0131. S\u0131cak \xE7al\u0131\u015Fma bo\u015Flu\u011Fu do\u011Frulanmad\u0131."],[16,"MM 3013242 \xB7 72-50-00 ve 01","29 y\xF6nlendirme kanad\u0131 ile 16 ba\u011Flant\u0131 c\u0131vatas\u0131 g\xF6sterildi. Profil, a\xE7\u0131kl\u0131k ve ba\u011Flant\u0131 geometrisi yakla\u015F\u0131k."],[19,"MM 3013242 \xB7 72-50-01, Blida II.9 ve CAT 0699 \xA73.4","Halkasal yanma g\xF6mle\u011Fi i\xE7in Inco 625 belirtiliyor. Kubbe, delik \xE7aplar\u0131, s\u0131ralar\u0131 ve et kal\u0131nl\u0131klar\u0131 yakla\u015F\u0131k."],[20,"P&WC SB1434 Rev. 4 \xB7 \u015Eekil 1, C36136 ve CAT 0699 \xA73.4","Inco 625 g\xF6mle\u011Fin d\u0131\u015F so\u011Futma halkas\u0131nda ince s\u0131radaki 180 deli\u011Fin say\u0131s\u0131 ve d\xFCzeni b\xFCltenden al\u0131nd\u0131. \xD82,78 mm delik \xE7ap\u0131 ve X = 830,7 mm konumu temsili."],[23,"MM 3013242 \xB7 72-50-01, Blida II.9 ve CAT 0699 \xA73.4","Inco 625 g\xF6mle\u011Fin i\xE7 halkalar\u0131 yanma b\xF6lgesine hava da\u011F\u0131t\u0131r. Delik s\u0131ralar\u0131 ve et kal\u0131nl\u0131klar\u0131 yakla\u015F\u0131k."],[28,"MM 3013242 \xB7 72-50-01 ve Blida II.9","Halkasal g\xF6mlek ve iki d\xF6n\xFC\u015F kanal\u0131 ters ak\u0131\u015F d\xFCzenini g\xF6sterir. \u0130\xE7 delik ku\u015Faklar\u0131, et kal\u0131nl\u0131klar\u0131 ve ge\xE7i\u015F e\u011Frileri yakla\u015F\u0131k."],[32,"MM 3013242 \xB7 73-10-05","14 meme, so\u011Futma kovanlar\u0131 ve s\xFCzge\xE7 ta\u015F\u0131y\u0131c\u0131lar\u0131 var. Her meme tek halkaya ba\u011Fl\u0131. Delik \xF6l\xE7\xFCleri ve p\xFCsk\xFCrtme a\xE7\u0131s\u0131 do\u011Frulanmad\u0131."],[34,"P&WC k\xFC\xE7\xFCk seri \xB7 Ate\u015Fleme","Saat 4 ve 9 y\xF6n\xFCndeki ate\u015Fleyicilerin ba\u011Flant\u0131 ve elektrot \xF6l\xE7\xFCleri model i\xE7in se\xE7ildi."],[37,"IPC 3013244 \xB7 72-30-04, \u015Eekil 1","C flan\u015F\u0131nda 55 D ba\u015Fl\u0131 c\u0131vata ve 55 on iki k\xF6\u015Feli somun g\xF6sterildi. Delik dairesi yakla\u015F\u0131k. Vida di\u015Fleri \xE7izilmedi."],[38,"MM 3013242 \xB7 72-30-04 ve 79-00-00","2 numaral\u0131 yatak i\xE7in bas\u0131n\xE7 g\xF6vdesinde ayr\u0131 besleme ve d\xF6n\xFC\u015F yollar\u0131 a\xE7\u0131ld\u0131. C16\u2013C17 ve C29\u2013C30 delikleri yakla\u015F\u0131k."],[41,"MM 3013242 \xB7 72-30-04","Bas\u0131n\xE7 g\xF6vdesinde alt drenaj ba\u011Flant\u0131lar\u0131 g\xF6sterildi. Sac bi\xE7imi ve ge\xE7i\u015F ayr\u0131nt\u0131lar\u0131 basitle\u015Ftirildi."],[43,"OHM 3013243 \xB7 72-00-00, \u015Eekil 901","\xDC\xE7 ask\u0131 noktas\u0131 saat 12, 4 ve 8 y\xF6n\xFCnde. Merkezler, delik \xE7aplar\u0131 ve bur\xE7lar ger\xE7ek montaj i\xE7in do\u011Frulanmad\u0131."],[44,"Blida \xB7 B\xF6l\xFCm II, \u015Eekil II.4","Gaz jenerat\xF6r\xFCn\xFCn arka birle\u015Fimi proje kesitine g\xF6re d\xFCzenlendi. \u0130stasyon \xF6l\xE7\xFCs\xFC ve kal\u0131nl\u0131k yakla\u015F\u0131k."],[45,"IPC 3013244 \xB7 72-40-01, \u015Eekil 1, 3023337","14 ask\u0131 braketi meme kovanlar\u0131n\u0131n \xE7evresinde g\xF6mle\u011Fe oturur. Braket say\u0131s\u0131 katalogdan al\u0131nd\u0131. Eyer kesiti, kulaklar ve konumlar model kabul\xFC.","ref/r06-yanma.md"]],"05":[[8,"IPC 3013244 \xB7 72-30-05, \u015Eekil 3","\u0130\xE7i bo\u015F mil ve g\xF6bek ile alt\u0131 gergi \xE7ubu\u011Fu g\xF6sterildi. Kesitler ve ba\u011Flant\u0131 ayr\u0131nt\u0131lar\u0131 yakla\u015F\u0131k."],[12,"OHM 3013243 \xB7 Tablo 302 ve NSN 3130-00-838-5639","2 numaral\u0131 makaral\u0131 yata\u011F\u0131n nominal delik ve oturma \xE7aplar\u0131 \xD840 ve \xD868 mm. 3 numaral\u0131 yatakla ayn\u0131 kesit kullan\u0131ld\u0131. 18 makara ve kafes cepleri model kabul\xFC."],[21,"MM 3013242 \xB7 72-30-04 ve 72-30-05","2 numaral\u0131 makaral\u0131 yata\u011F\u0131n ayr\u0131 meme g\xF6vdesi iki y\xF6ne p\xFCsk\xFCrt\xFCr. Besleme ve d\xF6n\xFC\u015F iki kom\u015Fu dif\xFCz\xF6r aral\u0131\u011F\u0131ndan ge\xE7er. Delik \xF6l\xE7\xFCleri ve konumlar temsili."],[26,"OHM 3013243 \xB7 Tablo 302 ve ATSB 200600563 \xB7 s. 46\u201348","1 numaral\u0131 yata\u011F\u0131n nominal \xE7aplar\u0131 \xD830 ve \xD872 mm. B\xF6l\xFCnm\xFC\u015F i\xE7 bilezik, on bilya ve sekiz ya\u011F ge\xE7i\u015Fi, 3101864-01 i\xE7in \u2212114 foto\u011Fraf\u0131yla kar\u015F\u0131la\u015Ft\u0131r\u0131ld\u0131. Bilya \xE7ap\u0131 ve kanal \xF6l\xE7\xFCleri temsili."],[28,"MM 3013242 \xB7 72-20-00 ve IPC 3013244 \xB7 72-30-05","\xC7anak pulun iki yan\u0131ndaki oluklar somuna (C33) ve arka i\xE7 bilezi\u011Fe (C34) a\xE7\u0131l\u0131r. C08\u2013C14 yedi ge\xE7i\u015Fi g\xF6sterir. Sekizinci ge\xE7i\u015F kat\u0131da bulunur. \xC7ap ve fazlar temsili."],[38,"MM 3013242 \xB7 72-20-00 ve 72-30-05","1 numaral\u0131 bilyal\u0131 yatakta tutucu halka, yatak man\u015Fonu ve sabit labirent ayr\u0131 g\xF6sterildi. Kilit elemanlar\u0131n\u0131n \xF6l\xE7\xFCleri temsil\xEE."],[43,"MM 3013242 \xB7 72-20-00 ve 79-00-00","1 numaral\u0131 yata\u011F\u0131n sabit memesi, yerel s\xFCzgeci ve d\xF6nen toplay\u0131c\u0131ya a\xE7\u0131lan beslemesi C01\u2013C07 yollar\u0131nda izlenebilir. A\xE7\u0131kl\u0131k ve delik \xE7aplar\u0131 yakla\u015F\u0131k."],[58,"IPC 3013244 \xB7 72-30-05, \u015Eekil 3","SB1113 sonras\u0131 \xF6rnekte rotorlar 16 / 32 / 32, Blida verisinde statorlar 44 / 44 / 40 kanatl\u0131. Kanat e\u011Frileri ve metal a\xE7\u0131lar\u0131 yakla\u015F\u0131k."],[59,"IPC 3013244 \xB7 72-30-05, \u015Eekil 3 ve CAT 0699","3013176 ve 3033292 \xE7ark se\xE7enekleri kay\u0131tlarda var. Titanyum \xE7ark\u0131n kesin ala\u015F\u0131m\u0131 ve \xF6l\xE7\xFCleri do\u011Frulanmad\u0131."],[64,"IPC 3013244 \xB7 72-30-05, \u015Eekil 3 ve Blida II.7","3013176 ve 3033292 \xE7ark se\xE7enekleri kay\u0131tlarda var. 16 ana ve 16 ara kanat g\xF6rselden tahmin edildi. \xDC\xE7 boyutlu profil, \xE7ap ve tutucu \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[65,"Blida II.7, United Turbine s. 15 ve US3333762A \xB7 \u015Eekil 1\u20133","21 boru \xE7ark \xE7evresinden eksenel \xE7\u0131k\u0131\u015Fa k\u0131vr\u0131l\u0131r. \u0130lk iki kesitin YZ izd\xFC\u015F\xFCm\xFC modelde R162 mm daireye te\u011Fet. Kesitler, geni\u015Fleme ve et kal\u0131nl\u0131\u011F\u0131 yakla\u015F\u0131k."],[69,"Blida \xB7 II.7 ve United Turbine s. 15","21 dif\xFCz\xF6r borusunun yass\u0131 u\xE7lar\u0131 plakadaki ge\xE7i\u015Flere a\xE7\u0131l\u0131r. \xC7\u0131k\u0131\u015F do\u011Frultucular\u0131n\u0131n say\u0131s\u0131, kesitleri ve \xE7ember \xF6l\xE7\xFCleri model se\xE7imidir."],[73,"MM 3013242 \xB7 72-30-04 ve 79-00-00","2 numaral\u0131 yata\u011F\u0131n s\xFCzgeci ve da\u011F\u0131t\u0131m borusu \xE7ift jete ba\u011Flan\u0131r. C16\u2013C24 besleme ve C25\u2013C31 toplama yollar\u0131n\u0131n delik \xF6l\xE7\xFCleri model kabul\xFC."],[83,"MM 3013242 \xB7 72-30-04 ve 05","Stator kovanlar\u0131, tahliye ku\u015Fa\u011F\u0131 ve kompres\xF6r d\u0131\u015F g\xF6vdesi birlikte g\xF6sterildi. Flan\u015F \xF6l\xE7\xFCleri ve ge\xE7i\u015Fler temsil\xEE."],[91,"MM 3013242 \xB7 72-30-04","P3 \xE7\u0131k\u0131\u015F\u0131 saat 5, tahliye valfi saat 7 y\xF6n\xFCnde. Piston ve ba\u011Flant\u0131 \xF6l\xE7\xFCleri yakla\u015F\u0131k. Valf hareketi do\u011Frulanmad\u0131."],[95,"MM 3013242 \xB7 72-20-00","Giri\u015F birle\u015Fimi projedeki flan\u015F d\xFCzlemine g\xF6re \xE7izildi. Delik d\xFCzeni ve merkezleme boyutlar\u0131 yakla\u015F\u0131k."]],"06":[[4,"MM 3013242 \xB7 72-20-00","Arka giri\u015F havay\u0131 kompres\xF6re \xE7evirir. Aksesuar tahrik mili merkezde. Kanal kesiti ve dikmeler temsil\xEE."],[6,"MM 3013242 \xB7 72-20-00 ve 79-00-00","Giri\u015F merkezinde 1 numaral\u0131 yatak i\xE7in besleme, d\xF6n\xFC\u015F ve havaland\u0131rma yollar\u0131 bulunur. C32 hava yolu i\xE7in mil \xE7evresindeki a\xE7\u0131k hacim se\xE7ildi."],[9,"MM 3013242 \xB7 72-20-00","Aktarma muhafazas\u0131, depo i\xE7 ke\xE7esi ve emi\u015F dikmeleri merkez \xE7evresindedir. Boyutlar model kabul\xFC."],[19,"MM 3013242 \xB7 72-20-00","SB1242 sonras\u0131 dar ek yeri ve saat 3 y\xF6n\xFCndeki iki ba\u011Flant\u0131 \xF6rnek al\u0131nd\u0131. Elek tel say\u0131s\u0131 ve kesitleri yakla\u015F\u0131k."],[22,"MM 3013242 \xB7 72-20-00","Hava giri\u015Fi ve depo birle\u015Fimi ayr\u0131 elemanlarla g\xF6sterildi. C\u0131vata da\u011F\u0131l\u0131m\u0131 ve \xE7aplar proje kabul\xFC."]],"07":[[10,"MM 3013242 \xB7 72-60 ve 79-20","\xC7evresel ya\u011F deposu, dolum a\u011Fz\u0131, seviye \xE7ubu\u011Fu ve filtre g\xF6sterildi. Hacim ve i\xE7 kanallar ger\xE7ek ya\u011F kapasitesini vermez."],[21,"MM 3013242 \xB7 72-60-00","Karterin i\xE7 y\xFCz\xFCnde yak\u0131t \xE7ark\u0131na yer a\xE7\u0131ld\u0131. Diyafram ve karterdeki besleme, toplama ve havaland\u0131rma kanallar\u0131n\u0131n \xF6l\xE7\xFCleri model kabul\xFC."],[29,"P&WC k\xFC\xE7\xFCk seri \xB7 Gearboxes 4.4\u20134.5","Alt\u0131 tahrik tablas\u0131 ilgili millere ortaland\u0131. Mar\u015F ekseni i\xE7in R = 76,50 mm ve \u03B8 = 104\xB0 se\xE7ildi. G\xF6vde ve tabla \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[30,"MM 3013242 \xB7 72-60-00","Giri\u015F mili merkez eksenindedir. Mar\u015F ve y\xFCksek devir B \xE7arklar\u0131na ayr\u0131 temas noktalar\u0131ndan g\xFC\xE7 aktar\u0131r. Yatak \xF6l\xE7\xFCleri model kabul\xFC."],[31,"MM 3013242 \xB7 79-00-00","1 numaral\u0131 yatak haznesinin C32 hava yolu, mil \xE7evresindeki a\xE7\u0131k hacimden k\u0131lavuz burcunun \xFCst deli\u011Fine uzan\u0131r. Kesit temsil\xEE."],[38,"P&WC k\xFC\xE7\xFCk seri \xB7 Gearboxes 4.4\u20134.5","Alt\u0131 yard\u0131mc\u0131 milin g\xF6revleri e\u011Fitim tablosuna dayan\u0131r. Merkezleri modelde di\u015Flilere ve \xE7evre par\xE7alar\u0131na g\xF6re ayarland\u0131. \u0130malat \xF6l\xE7\xFCleri do\u011Frulanmad\u0131."],[41,"IPC 3013244 \xB7 72-60-00, \u015Eekil 3\u20135 ve NSN 3130-00-838-5641","Alt\u0131 milde iki\u015Fer flan\u015Fl\u0131 rulman var. Ortak kay\u0131ttan \xD823,876 / \xD841,910 \xD7 11,938 mm se\xE7ildi. Rulman ba\u015F\u0131na 12 makara, \xFC\xE7 kulak ve AG besleme delikleri temsili."],[45,"MM 3013242 \xB7 72-60-00, 79-00-00 ve IPC \u015Eekil 5","\u0130\xE7 ya\u011F pompas\u0131n\u0131n kaymal\u0131 deste\u011Fi makaral\u0131 yard\u0131mc\u0131 mil yataklar\u0131ndan ayr\u0131d\u0131r. Bur\xE7, ke\xE7e ve AG besleme kanallar\u0131n\u0131n \xF6l\xE7\xFCleri model se\xE7imi."],[47,"P&WC k\xFC\xE7\xFCk seri \xB7 Gearboxes 4.4 ve MORE STC SE00002EN","Giri\u015Fte 17 di\u015F devirlerden \xE7\u0131kar\u0131ld\u0131. Mar\u015F\u0131n 58 di\u015Fi par\xE7a kay\u0131tlar\u0131yla kar\u015F\u0131la\u015Ft\u0131r\u0131ld\u0131. Merkez aral\u0131\u011F\u0131 76,50 mm ve mod\xFCl 2,04 mm model kabul\xFC."],[48,"IPC 3013244 \xB7 72-60-00, \u015Eekil 4","B milindeki 53 ve 35 di\u015F katalogda belirtiliyor. Merkez mesafesi, mod\xFCl ve di\u015F bo\u015Flu\u011Fu projede se\xE7ildi."],[50,"P&WC k\xFC\xE7\xFCk seri \xB7 Gearboxes 4.4 ve MORE STC SE00002EN","Mar\u015F milindeki 49 di\u015F devirlerden \xE7\u0131kar\u0131ld\u0131. Yak\u0131t tahriki i\xE7in 86 di\u015F se\xE7ildi. Modelde merkez aral\u0131\u011F\u0131 118,493 mm. Ger\xE7ek mil konumlar\u0131 do\u011Frulanmad\u0131."],[52,"IPC 3079584 \xB7 72-60-00, \u015Eekil 6 ve MORE STC SE00002EN","Yak\u0131t milindeki 49 di\u015Fli \xE7ark, i\xE7 ya\u011F pompas\u0131n\u0131n 73 di\u015Fli \xE7ark\u0131n\u0131 s\xFCrer. \xC7eli\u015Fen 70 di\u015F kayd\u0131 yerine e\u011Fitim devirleriyle uyumlu 73 se\xE7ildi."],[54,"IPC 3079584 \xB7 72-60-00, \u015Eekil 6","3008127 ve 3008769 kay\u0131tlar\u0131 i\xE7 pompan\u0131n 50, d\u0131\u015F pompan\u0131n 55 di\u015Fini destekler. Seri numaras\u0131na \xF6zg\xFC uygulanabilirlik do\u011Frulanmad\u0131."],[55,"IPC 3013244 \xB7 72-60-00, \u015Eekil 4","B milindeki 35 ve 53 di\u015F katalogda belirtiliyor. Merkez mesafesi, mod\xFCl ve di\u015F bo\u015Flu\u011Fu projede se\xE7ildi."],[56,"IPC 3013244 ve 3040874 \xB7 72-60-00","Hidrolik C \xE7\u0131k\u0131\u015F\u0131nda B milinin 35 di\u015Fi 55 di\u015Fli \xE7ark\u0131 s\xFCrer. 55 di\u015F kar\u015F\u0131la\u015Ft\u0131rmal\u0131 par\xE7a kayd\u0131na dayan\u0131r. Profil ve bo\u015Fluklar yakla\u015F\u0131k."],[59,"Safran 24-30-74 ve LAPEC \xB7 DHC-6, s. 24","23048-004 \xF6rne\u011Fi 12 yivle ba\u011Flan\u0131r. \xD884 mm dairede sekiz saplama e\u011Fitim adapt\xF6r\xFC i\xE7in se\xE7ildi. 23046-511 h\u0131zl\u0131 ba\u011Flant\u0131 tak\u0131m\u0131n\u0131n \xF6l\xE7\xFCleri do\u011Frulanmad\u0131."],[70,"MM 3013242 \xB7 72-00-00, Tablo 7","Mar\u015F, yak\u0131t pompas\u0131 ve ek \xE7\u0131k\u0131\u015Flar aksesuar kutusu ile birlikte yerle\u015Ftirildi. Tabla, saplama ve kapak \xF6l\xE7\xFCleri yakla\u015F\u0131k."],[96,"MM 3013242 \xB7 72-60-00, \u015Eekil 1","Ana bas\u0131n\xE7 pompas\u0131, iki\u015Fer kademeli i\xE7 ve d\u0131\u015F toplama pompalar\u0131 g\xF6sterildi. Emi\u015F ve basma kanallar\u0131n\u0131n kesitleri temsil\xEE."],[106,"MM 3013242 \xB7 72-60-00","Ya\u011F ay\u0131r\u0131c\u0131 ve bas\u0131n\xE7 s\u0131n\u0131rlay\u0131c\u0131 ayr\u0131 g\xF6sterildi. Kanat say\u0131s\u0131, yay ve valf geometrileri yakla\u015F\u0131k."],[108,"IPC 3013244 \xB7 73-10-02, \u015Eekil 1 ve NSN 4320-01-151-5214","3031709 pompas\u0131n\u0131n d\u0131\u015F yivli tahrik ucu 26,9494 mm ta\u015Far. Modelde 14 yiv, 1,10 mm mod\xFCl ve AG-12 devam\u0131nda \xD81,10 mm ya\u011F ge\xE7i\u015Fi se\xE7ildi."],[115,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","Di\u015Fli yak\u0131t pompas\u0131nda s\xFCr\xFCc\xFC ve avare mil ayr\u0131 bur\xE7lar i\xE7indedir. Mil ve bur\xE7 boyutlar\u0131 ile 18 \xE7al\u0131\u015Fma di\u015Fi model se\xE7imidir."],[118,"MM 3013242 \xB7 73-10-02 ve IPC \u015Eekil 1, s. 5","3031709 di\u015Fli pompan\u0131n giri\u015Finde 74 \xB5m 32-2053 s\xFCzgeci, \xE7\u0131k\u0131\u015F\u0131nda 10 \xB5m filtre g\xF6sterildi. Sepet delikleri ve pileler temsili. G\xF6zenekler modellenmedi."],[121,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","Pompa \xE7\u0131k\u0131\u015F\u0131ndaki iki rakor ve s\u0131zd\u0131rmazl\u0131k halkalar\u0131 hatlarla e\u015Fle\u015Fir. Ara y\xFCz ve kanal boyutlar\u0131 temsili."],[122,"MM 3013242 \xB7 73-10-02 ve NSN 4330-00-203-3593","3033355 \xE7\u0131k\u0131\u015F kartu\u015Funda 10 \xB5m s\xFCzme de\u011Feri, \xD841,275 / \xD822,6314 \xD7 87,3252 mm \xF6l\xE7\xFCler esas al\u0131nd\u0131. 48 pile ve destek delikleri \xF6rnek olarak g\xF6sterildi."],[123,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","Pompa d\xF6n\xFC\u015F reg\xFClat\xF6r\xFC ve filtre baypas valfi ayr\u0131 yuvalardad\u0131r. Ge\xE7itler ve piston konumlar\u0131 yakla\u015F\u0131k."],[124,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","Baypas d\xF6n\xFC\u015F reg\xFClat\xF6r\xFC pompa yataklar\u0131na bas\u0131n\xE7 sa\u011Flar. Fazla yak\u0131t 74 \xB5m giri\u015F s\xFCzgecinden sonra emi\u015Fe d\xF6ner. Yataklara giden i\xE7 yollar\u0131n tamam\u0131 do\u011Frulanmad\u0131."],[127,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","Bas\u0131n\xE7 reg\xFClat\xF6r\xFC ve filtre baypas valfi ayr\u0131 yuvalara oturur. Ge\xE7it kesitleri, yaylar ve piston konumlar\u0131 \xF6rnektir. A\xE7ma bas\u0131n\xE7lar\u0131 hesaplanmad\u0131."],[128,"IPC 3013244 \xB7 73-10-02, \u015Eekil 1, 10D ve BG Aerospace \xB7 PCE-52303","SB1321 sonras\u0131 025323-101-03 pompa (P&WC 3031709) ile 2524440-9 FCU ayn\u0131 sat\u0131\u015F kayd\u0131nda yer al\u0131yor. Bu kay\u0131t g\xF6vde kesitini veya i\xE7 kanal \xE7aplar\u0131n\u0131 do\u011Frulam\u0131yor."],[129,"IPC 3013244 \xB7 73-20-00, 150 ve NSN 5330-00-411-2914","Pompa ile FCU aras\u0131ndaki baypas d\xF6n\xFC\u015F\xFCnde 3014222 halka \xF6rnek al\u0131nd\u0131. \u0130\xE7 \xE7ap 9,2456 mm ve kesit \xD81,778 mm. S\u0131k\u0131\u015Fma modellenmedi."],[135,"IPC 3013244 \xB7 73-20-00, \u015Eekil 1, 10F ve MM \u015Eekil 202","Ng reg\xFClat\xF6r\xFC pompadan devrald\u0131\u011F\u0131 hareketle \xE7al\u0131\u015F\u0131r. 2524440-9 \xF6rne\u011Findeki mil ve a\u011F\u0131rl\u0131k geometrileri yakla\u015F\u0131k."],[138,"MM 3013242 \xB7 73-20-00, \xA72.A","\xDC\xE7 kartu\u015F s\u0131ras\u0131yla dozaj, baypas ve y\xFCksek bas\u0131n\xE7 tahliyesi i\xE7indir. Kovan ve yay \xF6l\xE7\xFCleri model se\xE7imidir."],[139,"MM 3013242 \xB7 73-20-00, \xA72.A","Baypas s\xFCrg\xFCs\xFC, diyafram ve yay ile birlikte dozaj valfinin iki yan\u0131 aras\u0131ndaki P1 \u2212 P2 fark\u0131n\u0131 d\xFCzenler. Modelde statik bir konum g\xF6sterilir."],[140,"MM 3013242 \xB7 73-20-00, \xA72.A","Y\xFCksek bas\u0131n\xE7 tahliyesi baypasa paralel \xE7al\u0131\u015F\u0131r. Modelde yay konik eleman\u0131 otura\u011Fa bast\u0131r\u0131r. A\xE7ma bas\u0131nc\u0131 ve ger\xE7ek delik eksenleri do\u011Frulanmad\u0131."],[146,"IPC 3013244 \xB7 73-20-00, \u015Eekil 1, 10F ve MM \u015Eekil 202","SB1578 sonras\u0131 \xF6rnekte Honeywell 2524440-9, P&WC 3049625-02 yak\u0131t kontrol \xFCnitesi se\xE7ildi. Dozaj, baypas, reg\xFClat\xF6r ve k\xF6r\xFCk geometrileri yakla\u015F\u0131k. Ayarlar modellenmedi."],[149,"MM 3013242 \xB7 73-20-00 ve yak\u0131t pompas\u0131 ba\u011Flant\u0131s\u0131","Yak\u0131t kontrol \xFCnitesini d\xF6rt saplama, pul ve kilitli somun ba\u011Flar. Eski listede vida ad\u0131yla ge\xE7en par\xE7a saplaman\u0131n di\u015Fli ucunu g\xF6sterir. Di\u015Fler sadele\u015Ftirildi."],[157,"MM 3013242 \xB7 73-20-00, \u015Eekil 202","Pompan\u0131n ard\u0131nda yak\u0131t kontrol \xFCnitesi bulunur. Dozaj, baypas, k\xF6r\xFCk ve reg\xFClat\xF6r geometrileri yakla\u015F\u0131k. \xC7al\u0131\u015Fma ayarlar\u0131 modellenmedi."],[160,"MM 3013242 \xB7 79-20-02, s. 1 ve 203","Ya\u011F filtresinin yayl\u0131 giri\u015F \xE7ekvalfi konik yuvas\u0131na oturur. Yay dayamas\u0131 deliklidir. Kapal\u0131 konum g\xF6sterildi. Bas\u0131n\xE7 ve oturma kuvveti hesaplanmad\u0131."],[164,"MM 3013242 \xB7 79-20-02, s. 1","AG-04 ya\u011F\u0131 pileli eleman\u0131n d\u0131\u015F\u0131na getirir. AG-05 s\xFCz\xFClen ya\u011F\u0131 delikli kovan\u0131n merkezinden al\u0131r. Eleman boyu, delik ve pile d\xFCzeni temsili."],[166,"MM 3013242 \xB7 79-20-02, s. 1 ve 203","Ya\u011F baypas pistonu \xE7ekvalf ile eleman\u0131n pompa taraf\u0131 aras\u0131ndad\u0131r. Kapal\u0131 konumdaki piston k\u0131lavuzun alt\u0131 \xF6rnek giri\u015Fini \xF6rter. A\xE7ma bas\u0131nc\u0131 modellenmedi."],[167,"MM 3013242 \xB7 79-20-02, s. 205\u2013207 ve IPC \u015Eekil 1","3012928 kademeli PTFE ara par\xE7a kapak kulaklar\u0131na oturur. G\xF6vde orta olu\u011Fundaki ayr\u0131 plastik destek halkas\u0131 ve contas\u0131 modellenmedi."],[168,"MM 3013242 \xB7 79-20-02, s. 203, 210","\xC7ekvalf ve baypas yaylar\u0131 ayr\u0131 g\xF6sterildi. Sar\u0131m geometrisi temsili. Yay katsay\u0131lar\u0131 ve \xE7al\u0131\u015Fma bas\u0131n\xE7lar\u0131 do\u011Frulanmad\u0131."],[182,"MM 3013242 \xB7 73-10-01","Ya\u011F-yak\u0131t \u0131s\u0131t\u0131c\u0131s\u0131, termostatik eleman ve valfler g\xF6sterildi. Boru say\u0131s\u0131 ve kesitler \xF6rnek al\u0131nd\u0131. Is\u0131 ge\xE7i\u015Fi hesaplanmad\u0131."],[183,"IPC 3013244 \xB7 73-20-00 ve Giri\u015F, Tablo 9, s. 27","FCU ba\u011Flant\u0131s\u0131nda d\xF6rt kilitli somun bulunur. 3012680 se\xE7ene\u011Fi i\xE7in 3012679 kayd\u0131n\u0131n d\u0131\u015F \xF6l\xE7\xFCleri kullan\u0131ld\u0131. \xD86,35 mm ve in\xE7te 28 di\u015F. Kilitleme geometrisi temsili.","ref/r06-yakit.md"],[184,"IPC 3013244 \xB7 73-20-00, 130/130A ve ATSB AO-2025-075 \xB7 \u015Eekil 3, 5\u20138","Pompa ile FCU milleri plastik i\xE7 yivli kaplinle birle\u015Fir. SB1194 sonras\u0131 3024973 se\xE7ene\u011Fi var. Olay motoru \u2212114A, rapor \u221227\u2019yi de kapsar. 14 yiv ve 0,40 mm mod\xFCl temsili.","ref/r06-yakit.md"],[185,"IPC 3013244 \xB7 73-10-02, \u015Eekil 1, 80A ve NSN 5330-00-841-0755","SB1478 sonras\u0131 3039937 pompa contas\u0131 \xF6rnek al\u0131nd\u0131. \xDC\xE7 \xD87,1374 mm ge\xE7i\u015F \xD878,74 mm dairede. Kal\u0131nl\u0131k 0,4064 mm se\xE7ildi. Kulak bi\xE7imi ve faz\u0131 temsili.","ref/r06-yakit.md"],[188,"IPC 3013244 \xB7 73-10-02, \u015Eekil 1","Aksesuar kutusu taraf\u0131nda \xFC\xE7, FCU taraf\u0131nda d\xF6rt ba\u011Flant\u0131 var. \xD6n tak\u0131mda arka somun ve pul \xF6l\xE7\xFCleri kullan\u0131ld\u0131. Ayn\u0131 par\xE7a numaralar\u0131n\u0131n ge\xE7erli oldu\u011Fu do\u011Frulanmad\u0131.","ref/r06-yakit.md"],[190,"MM 3013242 \xB7 73-10-02 ve 3033355 par\xE7a kayd\u0131","10 \xB5m \xE7\u0131k\u0131\u015F filtresinin dip kapa\u011F\u0131 ile \xFCst s\u0131zd\u0131rmazl\u0131k halkas\u0131 ayr\u0131 g\xF6sterildi. Filtre d\u0131\u015F\u0131 besleme ve temiz merkez ayr\u0131d\u0131r. Kapak ve halka profili yakla\u015F\u0131k.","ref/r06-yakit.md"],[193,"MM 3013242 \xB7 73-10-02 ve 3033355 par\xE7a kayd\u0131","Hazne dikey \xE7\u0131k\u0131\u015F filtresini \xE7evreler. Hazne contas\u0131 ve alttaki anahtar a\u011Fz\u0131 ayr\u0131 par\xE7alar. Et kal\u0131nl\u0131\u011F\u0131 ve yuva \xF6l\xE7\xFCleri temsili.","ref/r06-yakit.md"],[194,"MM 3013242 \xB7 73-10-02, \u015Eekil 1","74 \xB5m giri\u015F s\xFCzgecinin baypas yay\u0131 ayr\u0131 \xE7izildi. Sar\u0131m say\u0131s\u0131 ve tel kesiti temsili. Yay katsay\u0131s\u0131 ve a\xE7ma bas\u0131nc\u0131 hesaplanmad\u0131.","ref/r06-yakit.md"],[195,"MM 3013242 \xB7 73-20-00, \xA72.A","Baypas diyafram\u0131nda P1 \u2212 P2 bas\u0131n\xE7 fark\u0131n\u0131n olu\u015Fturdu\u011Fu kuvveti yay dengeler. Diyafram k\u0131vr\u0131m\u0131 ve et kal\u0131nl\u0131\u011F\u0131 yakla\u015F\u0131k. Esneme hesab\u0131 yap\u0131lmad\u0131.","ref/r07.md"],[196,"MM 3013242 \xB7 73-20-00, \xA72.A","Baypas yay\u0131 alt\u0131ndaki bimetal diskler, s\u0131cakl\u0131kla de\u011Fi\u015Fen yak\u0131t yo\u011Funlu\u011Funu telafi eder. \u0130ki disk ve e\u011Fimleri model se\xE7imidir. Is\u0131l tepki hesaplanmad\u0131.","ref/r07.md"],[197,"FCU baypas\u0131 \xB7 Model kabul\xFC","Tablan\u0131n konumu diyafram ile bimetal diskler aras\u0131nda y\xFCk aktar\u0131m\u0131n\u0131 g\xF6stermek i\xE7in se\xE7ildi. \xDCreticinin par\xE7a \xF6l\xE7\xFCleri do\u011Frulanmad\u0131.","ref/r07.md"],[198,"MM 3013242 \xB7 73-20-00, \xA72.A","Yay kapa\u011F\u0131ndaki d\u0131\u015F ayar ivmelenme tepkisini etkiler. Dayana\u011F\u0131n bi\xE7imi ve konumu \xF6rnektir. Ayar de\u011Feri hesaplanmad\u0131.","ref/r07.md"],[199,"MM 3013242 \xB7 73-20-00, \xA72.A","Normalde kapal\u0131 tahliye valfinin konik eleman\u0131 bu yuvaya oturur. Ge\xE7i\u015F \xE7ap\u0131 ve oturma a\xE7\u0131s\u0131 model se\xE7imidir.","ref/r07.md"]],"08":[[4,"IPC 3013244 \xB7 73-10-05, \u015Eekil 1, 10 ve 20A","14 enjekt\xF6r g\xF6vdeye kovan, conta ve iki\u015Fer c\u0131vatayla ba\u011Flan\u0131r. Her istasyonda 3011158 kilit plakas\u0131 \xF6rnek al\u0131nd\u0131. Yuva derinlikleri temsili."],[6,"IPC 3013244 \xB7 73-10-05 ve MS9574-04","Her enjekt\xF6rde iki adet MS9574-04 c\u0131vata var. Anma \xE7ap\u0131 4,826 mm, ba\u015F alt\u0131 boyu 9,525 mm. Delik dairesi ve di\u015F g\xF6sterimi temsili."],[15,"MM 3013242 \xB7 73-10-05, SB1372 sonras\u0131","\u0130ki halkada 10 birincil, 3 ikincil ve 1 ikincil giri\u015F adapt\xF6r\xFC var. Her meme tek bir halkadan beslenir. Delik \xF6l\xE7\xFCleri ve a\xE7\u0131sal s\u0131ra temsil\xEE."],[20,"P&WC k\xFC\xE7\xFCk seri \xB7 Ate\u015Fleme","\u0130ki ate\u015Fleyici saat 4 ve 9 y\xF6n\xFCnde. Adapt\xF6r ve izolat\xF6r bi\xE7imi yakla\u015F\u0131k. Kablo u\xE7lar\u0131 tam modellenmedi."],[24,"MM 3013242 \xB7 72-50-03","Sekiz T5 probunun d\u0131\u015F ba\u011Flant\u0131lar\u0131 bir kablo demetiyle g\xF6sterildi. Kablo ve rakor boyutlar\u0131 temsil\xEE."],[35,"MM 3013242 \xB7 72-00-00, Tablo 7","\u0130ki \xF6n reg\xFClat\xF6r\xFCn tahrikleri g\xF6sterildi. D\u0131\u015F g\xF6vdeler, beta kolu ve mafsal boyutlar\u0131 yakla\u015F\u0131k."],[38,"MM 3013242 \xB7 79-20-01","G\xFC\xE7 mili yataklar\u0131ndan ve red\xFCkt\xF6rden gelen ya\u011F, iki ayr\u0131 toplama borusuyla d\u0131\u015F pompaya d\xF6ner. \xD6n emi\u015F pabu\xE7lar\u0131 ayr\u0131 \xE7izildi. Ba\u011Flant\u0131 \u015Fekli temsil\xEE."],[47,"Motor kesitleri \xB7 Proje yerle\u015Fimi","Kumanda, alg\u0131lama ve ya\u011F borular\u0131n\u0131n g\xFCzerg\xE2hlar\u0131 ile kelep\xE7e \xF6l\xE7\xFCleri model i\xE7in se\xE7ildi."],[48,"MM 3013242 \xB7 79-00-00 \xA72.A ve 79-20-01 \xA71.A","E01 arka \xE7\u0131k\u0131\u015F\u0131 i\xE7in saat 4 se\xE7ildi. Di\u011Fer tarif saat 5 verir. \xD6n R01 soketi modelde +150\xB0\u2019de. \xD88,60 / \xD86,60 mm ana hattan T ba\u011Flant\u0131s\u0131yla 2 numaral\u0131 yatak kolu ayr\u0131l\u0131r."],[49,"Motor kesitleri \xB7 Proje yerle\u015Fimi","\xDCst elektrik demetinin g\xFCzerg\xE2h\u0131 ve kesiti model i\xE7in se\xE7ildi. T\xFCm u\xE7 ba\u011Flant\u0131lar\u0131 ayr\u0131nt\u0131land\u0131r\u0131lmad\u0131."],[56,"MM 3013242 \xB7 73-10 ve 73-20","Hat u\xE7lar\u0131 modelde rakorlara ula\u015F\u0131yor. G\xFCzerg\xE2hlar yakla\u015F\u0131k. T\xFCm sistemin i\xE7 ak\u0131\u015F ve s\u0131zd\u0131rmazl\u0131k kontrol\xFC yap\u0131lmad\u0131."],[81,"MM 3013242 \xB7 73-10-04, \u015Eekil 3","\xC7al\u0131\u015Ft\u0131rma kontrol\xFCnde asgari bas\u0131n\xE7 ve aktarma valfleri, pinyon ve kremayer g\xF6sterildi. \xD6l\xE7\xFCler ve valf hareketleri temsil\xEE."],[87,"MM 3013242 \xB7 73-10-04 ve 73-20","FCU ile \xE7al\u0131\u015Ft\u0131rma kontrol\xFC mafsall\u0131 \xE7ubukla ba\u011Fland\u0131. Boy, mafsal u\xE7lar\u0131 ve pimler projede se\xE7ildi. Kopilyalar g\xF6sterilmedi."],[92,"MM 3013242 \xB7 72-30-04 ve 79-00-00","2 numaral\u0131 yatak E02 ile C16 giri\u015Finden beslenir. E03 d\xF6n\xFC\u015F\xFC C30 ve C31 aras\u0131ndad\u0131r. \xC7eli\u015Fen saat 5 ve 7 konumlar\u0131ndan saat 5 \xE7evresi se\xE7ildi."],[93,"IPC 3013244 \xB7 79-20-01, \u015Eekil 3 ve NSN 4710-00-104-6776","E04, 3 ve 4 numaral\u0131 yataklardan ya\u011F\u0131 toplar. Modelin orta kesiti 3013217 kayd\u0131ndan \xD818,71345 mm ve 0,508 mm cidarla \xE7izildi. K\u0131vr\u0131mlar ve u\xE7lar temsil\xEE."],[94,"MM 3013242 \xB7 79-20-01","E04, d\u0131\u015F pompan\u0131n \xF6n eleman\u0131na ula\u015F\u0131r. Daraltan dirsek ve rakor \xF6l\xE7\xFCleri model se\xE7imidir."],[95,"IPC 3013244 \xB7 79-20-01, \u015Eekil 3 ve NSN 4710-00-104-6776","E05 red\xFCkt\xF6rden ya\u011F\u0131 toplar. E04 ile ayn\u0131 \xD818,71345 mm orta kesit ve 0,508 mm cidar kullan\u0131ld\u0131. 3013217 d\xFCz boru tak\u0131m\u0131n\u0131n boyu t\xFCm g\xFCzerg\xE2h\u0131 kapsamaz."],[96,"MM 3013242 \xB7 79-20-01","E05, d\u0131\u015F pompan\u0131n arka eleman\u0131na ula\u015F\u0131r. Daraltan dirsek ve rakor \xF6l\xE7\xFCleri model se\xE7imidir."],[100,"MM 3013242 \xB7 79-20-01, \u015Eekil 203","C flan\u015F\u0131nda iki toplama borusu ayr\u0131 kelep\xE7elerle tutulur. Ortak iki a\u011F\u0131zl\u0131 g\xF6vde ile yang\u0131n b\xF6lmesi ke\xE7eleri ayr\u0131nt\u0131land\u0131r\u0131lmad\u0131."],[104,"D\u0131\u015F ya\u011F borular\u0131 \xB7 Proje yerle\u015Fimi","E02 bas\u0131n\xE7 kolundaki kavisli boru i\xE7in ta\u015F\u0131y\u0131c\u0131 ayak, \xFCst \xE7ene, bur\xE7 ve iki vida \xE7izildi. Ba\u011Flant\u0131 \xF6l\xE7\xFCleri model kabul\xFC."],[105,"IPC 3013244 \xB7 73-10-05, \u015Eekil 1, 220A ve FAA PMA Ek 81, s. 7","SB1276 sonras\u0131 \xF6rnekte 14 meme kovan\u0131na birer 3029566 conta yerle\u015Ftirildi. Kal\u0131nl\u0131k 0,20 mm se\xE7ildi. S\u0131k\u0131\u015Fma ve s\u0131zd\u0131rmazl\u0131k do\u011Frulanmad\u0131.","ref/r06-yakit.md"],[106,"P&WC SB1558 Rev. 1 \xB7 \u015Eekil 2, Tablo 1","3106347-01 i\xE7in on ve 3106346-01 i\xE7in \xFC\xE7 dirsek izi \xE7izildi. 13 iz adapt\xF6r tipini ay\u0131rt eder. B\xFCltenin seri kapsam\u0131 s\u0131n\u0131rl\u0131d\u0131r. Kabartma bi\xE7imi temsili.","ref/r06-yakit.md"],[107,"P&WC SB1558 Rev. 1 \xB7 \u015Eekil 2, Tablo 1","On birincil adapt\xF6rde dirsek izine ek olarak flan\u015F yan\u0131nda bir kaynak izi var. Bu izler tan\u0131t\u0131m ama\xE7l\u0131 ayr\u0131 kat\u0131lard\u0131r. Konum ve boyut yakla\u015F\u0131k.","ref/r06-yakit.md"]]},Mh={SG01:"DHC-6 i\xE7in 23048-004 se\xE7ildi. Mil ucunda 12 yiv ve \xD815,24 mm b\xF6l\xFCm \xE7ap\u0131 belgeli. \xD884 mm dairede sekiz saplama model adapt\xF6r\xFCne ait. QAD montaj \xF6l\xE7\xFCs\xFC do\u011Frulanmad\u0131.",SG02:"23048-004 i\xE7in anma de\u011Ferleri 30 V, 200 A. Kelep\xE7e \xFCzerinden \xE7ap \xD8157,988 mm. D\xF6rt ana ve d\xF6rt yard\u0131mc\u0131 kutup ile be\u015F eksenel ba\u011Flant\u0131 ucu temsili. Elektrik ba\u011Flant\u0131 s\u0131ras\u0131 modellenmedi.",SG03:"End\xFCvi, kolekt\xF6r ve f\u0131r\xE7a gruplar\u0131 g\xF6sterildi. 23048-004 i\xE7in yiv uzant\u0131s\u0131 hari\xE7 boy 260,604 mm. Dilim say\u0131s\u0131 ve f\u0131r\xE7a \xF6l\xE7\xFCleri yakla\u015F\u0131k.",SG04:"23048-004 kendi fan\u0131yla so\u011Fur. Giri\u015F \xE7ap\u0131 \xD8132,08 mm. 23048-1490 fan\u0131 ve koruyucu \u0131zgara kay\u0131tlarda var. 13 burulmu\u015F palan\u0131n say\u0131s\u0131 ve bi\xE7imi temsili."},Sh={"ref/r07.md":"r07","ref/r07-malzeme.md":"r07-malzeme","ref/r07-kece.md":"r07-kece","ref/r07-mil.md":"r07-mil","ref/r07-kanatlar.md":"r07-kanatlar","Kaynaklar.md":"dayanak","ref/reducer.md":"reduktor","ref/power.md":"mil","ref/hot.md":"sicak","ref/compressor.md":"kompresor","ref/accessory.md":"aksesuar","ref/fuelcontrol.md":"yakit","ref/starter.md":"mars","ref/disliler.md":"disliler","ref/yag.md":"yag","ref/agb_oil.md":"agir","ref/comp_oil.md":"kompyag","ref/drive_sources.md":"tahrik","ref/kanatlar.md":"kanatlar","ref/gear_audit.md":"kavrama","ref/kaplin.md":"kaplin","ref/dis_yag.md":"disyag","ref/agb_pose.md":"agbyer","ref/r06-rotor.md":"r06-rotor","ref/r06-yatak.md":"r06-yatak","ref/r06-yanma.md":"r06-yanma","ref/r06-yakit.md":"r06-yakit","ref/r06-planet.md":"r06-planet","ref/r06-turbin.md":"r06-turbin","ref/r06-agb.md":"r06-agb","ref/r06-yag.md":"r06-yag","ref/r06-kompresor.md":"r06-kompresor"};function Hn(i,e){return Object.hasOwn(Sh,i)?(e?.startsWith("SG")?"../":"")+"Belge_rehberi.html#"+Sh[i]:null}var my={"01":[[1,1,"planet"],[2,2,"yag"],[14,14,"planet"],[16,21,"yatak"],[25,28,"yag"],[32,35,"planet"],[77,78,"planet"],[88,88,"yag"],[89,90,"yatak"],[112,112,"yag"],[115,116,"yatak"]],"02":[[12,13,"turbin"],[14,28,"yatak"],[32,33,"yatak"],[44,44,"yatak"]],"03":[[1,6,"rotor"],[8,15,"turbin"]],"04":[[1,7,"rotor"],[17,32,"yanma"]],"05":[[1,5,"yatak"],[9,43,"yatak"],[44,69,"kompresor"],[70,73,"yatak"]],"07":[[1,10,"yag"],[11,56,"agb"],[57,59,"agb"],[107,157,"yakit"],[158,168,"yag"]],"08":[[1,15,"yakit"],[50,56,"yakit"]]},gy={rotor:"T\xFCrbin diskleri ve k\xF6k ba\u011Flant\u0131lar\u0131",yatak:"Alt\u0131 ana yata\u011F\u0131n \xF6l\xE7\xFCleri",yanma:"Yanma g\xF6mle\u011Fi ve meme ask\u0131lar\u0131",yakit:"Yak\u0131t devresinin ayr\u0131nt\u0131lar\u0131",planet:"Red\xFCkt\xF6r ve pervane mili",turbin:"G\xFC\xE7 t\xFCrbini ve egzoz",agb:"Aksesuar kutusu ve tahrikleri",yag:"Ya\u011F devresi ve s\xFCzge\xE7ler",kompresor:"\xC7ark ve dif\xFCz\xF6r geometrisi"},Ah={"07-136-002":"Baypas kovan\u0131nda s\xFCrg\xFCy\xFC \xE7evreleyen delikler ve d\xF6n\xFC\u015F ge\xE7i\u015Fi g\xF6sterildi. Portlar\u0131n ger\xE7ek yerle\u015Fimi ve kesitleri do\u011Frulanmad\u0131.","07-136-003":"Tahliye kovan\u0131 konik eleman\u0131 ve yay\u0131 y\xF6nlendirir. Modelde valf kapal\u0131d\u0131r. G\xF6vde kanallar\u0131n\u0131n bi\xE7imi ve konumu temsil\xEE.","07-138-002":"Baypas yay\u0131 diyafram\u0131n kar\u015F\u0131s\u0131nda yer al\u0131r. Yay alt\u0131nda s\u0131cakl\u0131k etkisini kar\u015F\u0131layan bimetal diskler g\xF6sterildi. Yay katsay\u0131s\u0131 modelden \xE7\u0131kar\u0131lamaz.","07-138-003":"Tahliye yay\u0131 konik valfi normalde kapal\u0131 tutar. Modeldeki tel \xE7ap\u0131 ve sar\u0131m say\u0131s\u0131 \xF6rnektir. A\xE7ma bas\u0131nc\u0131 hesaplanmad\u0131.","07-136-001":"Dozaj kovan\u0131ndaki iki pencereyi X = 1541 mm (P1) ve X = 1547 mm (P2) kesitlerinde inceleyin. Ara bo\u011Faz\u0131n \xF6l\xE7\xFCleri temsil\xEE.","07-137-001":"\u0130\u011Fnenin konik y\xFCzeyi ile kovan aras\u0131ndaki dar ge\xE7it P1 giri\u015Fini P2 \xE7\u0131k\u0131\u015F\u0131na ba\u011Flar. X = 1544,5 mm kesiti \xF6rnek a\xE7\u0131kl\u0131\u011F\u0131 g\xF6sterir. Strok ve debi hesaplanmad\u0131.","07-138-001":"Dozaj valfinin geri d\xF6n\xFC\u015F yay\u0131 i\u011Fnenin arkas\u0131nda yer al\u0131r. Modelde k\u0131lavuz y\xFCzeyi yay bo\u015Flu\u011Funu P2 kanal\u0131ndan ay\u0131r\u0131r. Yay kuvveti do\u011Frulanmad\u0131.","07-145-001":"SB1578 sonras\u0131 2524440-9 \xF6rne\u011Finde P1 tahliye kovan\u0131n\u0131n \xE7evresinden ge\xE7er. P2 \xE7\u0131k\u0131\u015F\u0131 X = 1547 mm kesitinde g\xF6r\xFCn\xFCr. G\xF6vde kanallar\u0131 temsili. Baypas ve tahliye kollar\u0131 tamamlanmad\u0131.","07-154-001":"P2 dozaj \xE7\u0131k\u0131\u015F\u0131n\u0131n yuvas\u0131. Kovan\u0131n ikinci penceresinden \xE7\u0131kan yak\u0131t X = 1547 mm kesitinde bu yuvaya ula\u015F\u0131r. Ge\xE7i\u015F \xF6l\xE7\xFCleri temsil\xEE.","07-155-001":"P2 dozaj \xE7\u0131k\u0131\u015F rakoru 08-054 hatt\u0131na ba\u011Flan\u0131r. Bu modelde i\u011Fne a\xE7\u0131kl\u0131\u011F\u0131 sabittir. Yak\u0131t debisi hesaplanmad\u0131.","07-156-001":"P1 bas\u0131n\xE7 giri\u015Finin yuvas\u0131. Ge\xE7i\u015F X = 1547 mm\u2019den X = 1541 mm\u2019ye d\xF6ner ve kovan\u0131n ilk penceresine ula\u015F\u0131r. G\xFCzerg\xE2h temsil\xEE.","07-157-001":"P1 giri\u015F rakoru 08-053 y\xFCksek bas\u0131n\xE7 hatt\u0131ndan yak\u0131t al\u0131r. Rakor ve i\xE7 kanal boyutlar\u0131 model se\xE7imidir."};function Th(i,e){if(i.blade)return[i.blade+" \xB7 DXF kesitlerini a\xE7","Kanatlar/"+i.blade+".dxf"];if(e==="OIL-AG-09")return["E01 d\u0131\u015F bas\u0131n\xE7 hatt\u0131",Hn("ref/dis_yag.md",e)];let t=e?.slice(0,6);if(/^07-(04[6-9]|05[0-6])$/.test(t))return["Di\u015F say\u0131lar\u0131n\u0131n dayanaklar\u0131",Hn("ref/drive_sources.md",e)];if(/^(01-(02[2-4]|029|03[01])|07-(07[45]|08[12]|09[01]|11[45]))$/.test(t))return["STEP kavrama denetimi",Hn("ref/gear_audit.md",e)];let[n,r]=(t||"").split("-"),s=my[n]?.find(([a,o])=>Number(r)>=a&&Number(r)<=o)?.[2];return s?[gy[s],Hn("ref/r06-"+s+".md",e)]:/^02-0(29|30|31)$/.test(t)?["R07 \xB7 Milin \xF6l\xE7\xFC zinciri",Hn("ref/r07-mil.md",e)]:/^02-04[56]$/.test(t)?["R07 \xB7 Labirent a\xE7\u0131kl\u0131klar\u0131",Hn("ref/r07-kece.md",e)]:/^(01-04[6-9]|08-09[1-6])$/.test(t)?["R07 \xB7 Kaynak kar\u015F\u0131la\u015Ft\u0131rmas\u0131",Hn("ref/r07.md",e)]:null}function wh(i,e){if(i==="01"){if(e===36)return"ref/kaplin.md";if([2,27,28,34,35,37,38,75,76,79,80,81,85,86,87].includes(e)||e>=71&&e<=74||e>=98&&e<=114)return"ref/yag.md";if(e>=6&&e<=26||e>=29&&e<=33||e>=45&&e<=70||e>=88&&e<=97||e===115||e===116)return"ref/disliler.md"}if(i==="02"){if(e<=6)return"ref/disliler.md";if([15,29,30,31,32,50,51].includes(e))return"ref/kaplin.md";if(e>=33&&e<=43)return"ref/yag.md"}if(i==="07"){if(e===31)return"ref/comp_oil.md";if(e<=10||e>=15&&e<=17||e>=39&&e<=45||e>=71&&e<=106||e>=158&&e<=168)return"ref/agb_oil.md";if(e>=46&&e<=56)return"ref/gear_audit.md";if(e<=66)return"ref/agb_pose.md"}return i==="04"&&e===38||i==="05"&&[17,22,23,27,28,39,40,41,42,43,70,71,72,73].includes(e)||i==="06"&&[3,5,6].includes(e)?"ref/comp_oil.md":i==="08"&&([36,37,38,48].includes(e)||e>=88)?"ref/dis_yag.md":null}function Eh(i){let[e,t]=(i||"").split("-"),n=Number(t);if(!Number.isInteger(n)||n<1)return null;if(Object.hasOwn(Mh,e))return n>{SG01:13,SG02:19,SG03:15,SG04:13}[e]?null:{ref:"Safran 23048-004 \xB7 24-30-74 ve LAPEC s. 24",note:e==="SG01"&&n>=11||e==="SG04"&&n<=3?"23048-004 MOD B i\xE7in iki u\xE7ta 03-6010-18 rulman\u0131 se\xE7ildi. \xC7aplar \xD820 ve \xD847 mm. 20,574 mm geni\u015Flik ve yuvarlanma yollar\u0131 model kabulleridir.":Mh[e],file:"ref/starter.md"};if(!Object.hasOwn(bh,e))return null;let r=Cn(i);if(r){let[l,c]=py[r];return{ref:l,note:c,file:"ref/kanatlar.md",blade:r}}let s=bh[e].find(([l])=>n<=l);if(!s)return null;if(s[3])return{ref:s[1],note:s[2],file:s[3]};if(Object.hasOwn(Ah,i))return{ref:"MM 3013242 \xB7 73-20-00 \xA72.A, s. 1 ve CAT 0699 \xB7 10.10",note:Ah[i],file:"ref/fuelcontrol.md"};if(e==="07"&&[2,15].includes(n))return{ref:"MM 3013242 \xB7 79-00-00, \xA72.A, s. 1",note:(n===2?"\xC7evresel ya\u011F deposunun arka ba\u011Flant\u0131s\u0131":"Depo diyafram\u0131ndaki AG-09 ge\xE7i\u015Fi")+" modelde saat 4 y\xF6n\xFCnde. Temiz ya\u011F AG-06 galerisinden E01 bas\u0131n\xE7 borusuna ge\xE7er. Dirsek ve kanal \xF6l\xE7\xFCleri temsili.",file:"ref/agb_oil.md"};if(e==="08"&&i.length===6&&n>=40&&n<=46)return{ref:"E01 d\u0131\u015F ya\u011F hatt\u0131 \xB7 Proje yerle\u015Fimi",note:"E01 \xFCzerinde "+(n<44?"005 ve 006 numaral\u0131 par\xE7alar iki kelep\xE7eye":n===44?"009\u2013012 numaral\u0131 d\xF6rt ba\u015F iki kelep\xE7eye":n===45?"003 numaral\u0131 \xF6n destek R01 soketine":"003 numaral\u0131 arka destek saat 4 y\xF6n\xFCndeki AG-09 \xE7\u0131k\u0131\u015F\u0131na")+" aittir. Di\u011Fer \xF6rnekler farkl\u0131 hatlar\u0131 ta\u015F\u0131r. Boyutlar ve ge\xE7meler temsil\xEE.",file:"ref/dis_yag.md"};let a=xc(i);if(a==="front"||a==="rear")return{ref:"MM 3013242 \xB7 79-00-00 \xA72.A ve 79-20-01 \xA71.A",note:a==="front"?"E01\u2019in \xF6n dirse\u011Fi red\xFCkt\xF6r\xFCn R01 soketine ba\u011Flan\u0131r. Soketin +150\xB0 konumu model se\xE7imidir.":"E01\u2019in arka dirse\u011Fi AG-09 \xE7\u0131k\u0131\u015F\u0131na ba\u011Flan\u0131r. Saat 4 se\xE7imi 79-00-00\u2019a dayan\u0131r. 79-20-01 saat 5 verir.",file:"ref/dis_yag.md"};if(a==="clampFront"||a==="clampRear")return{ref:"E01 d\u0131\u015F ya\u011F hatt\u0131 \xB7 Proje yerle\u015Fimi",note:a==="clampFront"?"E01\u2019in \xF6n kelep\xE7esi X = 642 mm kesitinde. Modelde +23\xB0 y\xF6n\xFC se\xE7ildi. Kelep\xE7e boyutlar\u0131 temsil\xEE.":"E01\u2019in arka kelep\xE7esi X = 974 mm kesitinde. Modelde E02 ayr\u0131m\u0131yla ayn\u0131 \u221213\xB0 y\xF6n\xFC se\xE7ildi. Kelep\xE7e boyutlar\u0131 temsil\xEE.",file:"ref/dis_yag.md"};if(e==="07"&&n>=67&&n<=70)return{ref:"ANAC EM-8005-13 \xB7 Not 4, MM 3013242 \xB7 Tablo 7",note:"Ng takometresi, ba\u011Flant\u0131 tablas\u0131na bak\u0131ld\u0131\u011F\u0131nda saat y\xF6n\xFCn\xFCn tersine d\xF6ner. Oran 0,112. \u0130\xE7 pompan\u0131n kar\u015F\u0131 miliyle ba\u011Flant\u0131 bir model varsay\u0131m\u0131d\u0131r.",file:"ref/drive_sources.md"};if(e==="07"&&n===58)return{ref:"Safran 23048-004 \xB7 24-30-74, s. 3",note:"23048-004 i\xE7in 12 kamal\u0131 ba\u011Flant\u0131 ve \xD815,24 mm b\xF6l\xFCm \xE7ap\u0131 esas al\u0131nd\u0131. Modelde di\u015F yanaklar\u0131 ve ge\xE7me bo\u015Fluklar\u0131 yakla\u015F\u0131k.",file:"ref/drive_sources.md"};if(e==="07"&&[114,115].includes(n))return{ref:"IPC 3013244 \xB7 73-10-02, \u015Eekil 1",note:"Yak\u0131t pompas\u0131n\u0131n i\xE7 di\u015Flisinde 18 di\u015F model varsay\u0131m\u0131d\u0131r. Pompay\u0131 s\xFCren aksesuar kutusunun oran\u0131, bu di\u015F say\u0131s\u0131n\u0131 belirlemez.",file:"ref/drive_sources.md"};let o=e==="02"&&n>=14?"ref/power.md":e==="01"||e==="08"&&n>=25&&n<=35?"ref/reducer.md":e==="03"||e==="04"&&n<=34||e==="08"&&n>=16&&n<=24?"ref/hot.md":e==="05"&&n<=83?"ref/compressor.md":e==="07"&&n>=107&&n<=157||e==="08"&&(n<=15||n>=50)?"ref/fuelcontrol.md":e==="07"?"ref/accessory.md":"Kaynaklar.md";return e==="07"&&[74,75,81,82,90,91].includes(n)?{ref:"IPC 3013244 \xB7 72-60-00, \u015Eekil 5 ve par\xE7a kay\u0131tlar\u0131",note:"Pompan\u0131n 7 \xE7al\u0131\u015Fma di\u015Fi ile mil ba\u011Flant\u0131s\u0131ndaki 16 kama ayr\u0131 i\u015Flevler ta\u015F\u0131r. Modelde merkez aral\u0131\u011F\u0131 29,634 mm ve bas\u0131n\xE7 a\xE7\u0131s\u0131 28\xB0. Profil ile bo\u015Fluklar yakla\u015F\u0131k.",file:"ref/drive_sources.md"}:e==="07"&&n>=46&&n<=56?{ref:s[1]+" ve CAT 0699 \xA74",note:s[2]+" Aksesuar di\u015Flileri sertle\u015Ftirilmi\u015F karbon \xE7eli\u011Fi olarak tarif edilir. Sertlik de\u011Feri bilinmiyor.",file:wh(e,n)}:{ref:s[1],note:s[2],file:wh(e,n)||o}}function xy(i,e,t){let n=[],r=1/0,s=-1/0,a=1/0,o=-1/0,l=1/0,c=-1/0;for(let E of new Set(e)){let w=E*3,C=i[w],D=i[w+1],_=i[w+2],y=t[0]*C+t[1]*D+t[2]*_+t[3],R=t[4]*C+t[5]*D+t[6]*_+t[7],N=t[8]*C+t[9]*D+t[10]*_+t[11];r=Math.min(C,r),s=Math.max(C,s),a=Math.min(D,a),o=Math.max(D,o),l=Math.min(_,l),c=Math.max(_,c),n[E]=[y,R,N]}let d=t[4]*(r+s)+t[5]*(a+o)+t[6]*(l+c)+2*t[7],u=t[8]*(r+s)+t[9]*(a+o)+t[10]*(l+c)+2*t[11],h=Math.hypot(d,u);if(h<1e-9)return null;let f=d/h,g=u/h,x=1/0,m=-1/0,p=1/0,M=-1/0,b=1/0,k=-1/0;return n.forEach(([E,w,C],D)=>{let _=f*C-g*w,y=f*w+g*C;x=Math.min(E,x),m=Math.max(E,m),p=Math.min(_,p),M=Math.max(_,M),b=Math.min(y,b),k=Math.max(y,k),n[D]=[E,_,y]}),{points:n,indices:e,x0:x,x1:m,t0:p,t1:M,h0:b,h1:k}}function yy(i,e){if(!i||!(e>0&&e<1))return null;let{points:t,indices:n,h0:r,h1:s}=i,a=r+(s-r)*e,o=1/0,l=-1/0,c=1/0,d=-1/0,u=[];for(let h=0;h<n.length;h+=3){let f=[];for(let m=0;m<3;m++){let p=t[n[h+m]],M=t[n[h+(m+1)%3]];if(p[2]<=a==M[2]<=a)continue;let b=(a-p[2])/(M[2]-p[2]),k=p[0]+(M[0]-p[0])*b,E=p[1]+(M[1]-p[1])*b;f.push([k,E])}if(f.length!==2)continue;let[g,x]=f;Math.hypot(g[0]-x[0],g[1]-x[1])<1e-9||(o=Math.min(o,g[0],x[0]),l=Math.max(l,g[0],x[0]),c=Math.min(c,g[1],x[1]),d=Math.max(d,g[1],x[1]),u.push(f))}return u.length?{lines:u,height:a,axial:l-o,tangential:d-c}:null}function kh(i){let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let{points:s}of i)for(let[a,o]of s)e=Math.min(e,a),t=Math.max(t,a),n=Math.min(n,o),r=Math.max(r,o);return{x0:e,x1:t,t0:n,t1:r}}function Ch({x0:i,x1:e,t0:t,t1:n}){let r=Math.min(535/Math.max(.001,e-i),258/Math.max(.001,n-t)),s=([d,u])=>[340+(d-(i+e)/2)*r,151-(u-(t+n)/2)*r],a=d=>s(d).map(u=>u.toFixed(3)).join(" "),o=90/r,l=10**Math.floor(Math.log10(o)),c=[5,2,1].find(d=>d*l<=o)*l;return{xy:s,convert:a,length:c,px:c*r}}function Rh(i,e,t){let n=E=>document.getElementById(E),r=n("profile"),s=n("station"),a=n("compare"),o=(E,w)=>E.toLocaleString("tr-TR",{minimumFractionDigits:w,maximumFractionDigits:w}),l=E=>o(E,1)+" mm",c=xy(e.attributes.position.array,e.index.array,i.matrix);if(!c&&!t)return;let d={dxf:{position:50,compare:!1,marks:[0,50,100]},mesh:{position:60,compare:!1,marks:[45,null,80]}},u=["inner","mid","outer"],h=t&&JSON.parse(n("chord-data").textContent)[t.code];n("chord-mode").hidden=!h,n("profile-id").textContent=i.code+" \xB7 "+i.name,n("profile-sources").hidden=!(t&&c);let f,g,x;function m(E){return f?t.layers[E/10]:yy(c,E/100)}function p(E){return E?f?"M"+E.points.map(x.convert).join("L")+"Z":E.lines.map(([w,C])=>"M"+x.convert(w)+"L"+x.convert(C)).join(""):""}function M(E,w){let[C,D]=x.xy(w);n(E).setAttribute("cx",C),n(E).setAttribute("cy",D)}function b(){g.position=Number(s.value),g.compare=a.checked;let E=m(g.position);if(n("curve").setAttribute("d",p(E)),n("curve").setAttribute("fill",f&&!g.compare?"#00646b12":"none"),n("station-label").textContent=(f?"\u03B7 ":"")+"%"+s.value,f){let{chord:w,area:C,inlet:D,outlet:_,points:y,edge:R}=E;n("layer-id").textContent=t.code+" \xB7 "+t.type+" \xB7 ETA_"+s.value.padStart(3,"0"),n("profile-note").textContent=(g.compare?"Koyu ye\u015Fil e\u011Fri se\xE7ili \u03B7 konumunu g\xF6sterir. Di\u011Fer renkler sabit kesitlere aittir. ":"\u03B7, ailenin kesit aral\u0131\u011F\u0131ndaki konumdur. Kesikli kord h\xFCcumdan (\u25CB) firara (\u25CF) uzan\u0131r. ")+"\u03B2 de\u011Ferleri orta \xE7izginin u\xE7lar\u0131ndaki metal a\xE7\u0131lar\u0131d\u0131r. Bunlar e\u011Fitim modelinin verileridir.",n("dxf-chord").textContent=o(w,3)+" mm",n("dxf-in").textContent=o(D,2)+"\xB0",n("dxf-out").textContent=o(_,2)+"\xB0",n("dxf-area").textContent=o(C,3)+" mm\xB2",n("chord-line").setAttribute("d","M"+x.convert(y[0])+"L"+x.convert(y[R])),M("leading",y[0]),M("trailing",y[R])}else n("layer-id").textContent="\xDC\xE7gen a\u011F \xB7 D\xFCzlem kesiti",n("station-distance").textContent=E?l(E.height):"\u2014",n("station-x").textContent=E?l(E.axial):"\u2014",n("station-t").textContent=E?l(E.tangential):"\u2014";n("profile-empty").hidden=!!E,n("references").style.display=g.compare?"":"none",n("profile-markers").style.display=f&&!g.compare?"":"none",g.marks.forEach((w,C)=>{let D=g.compare&&w===g.position;n("curve-"+u[C]).style.display=w===null||D?"none":"",n(u[C]+"-label").classList.toggle("current",D)})}function k(E){let w=E==="chord"&&!!h;if(n("chord-scenario").setAttribute("d",""),n("chord-mode").setAttribute("aria-pressed",String(w)),n("chord-readings").hidden=!w,s.parentElement.hidden=w,a.parentElement.hidden=w,n("profile-guide").href="Belge_rehberi.html#"+(w?"kord":"kanatlar"),w){n("dxf-mode").setAttribute("aria-pressed","false"),n("mesh-mode").setAttribute("aria-pressed","false"),n("dxf-readings").hidden=!0,n("mesh-readings").hidden=!0,n("references").style.display="none",n("profile-markers").style.display="none",n("profile-empty").hidden=!0;let _=h.R06,y=h.Kosullu,R=100*(_.chord/y.chord-1);x=Ch(kh([_,y]));let N=H=>"M"+H.points.map(x.convert).join("L")+"Z";n("curve").setAttribute("d",N(_)),n("curve").setAttribute("fill","#00646b0c"),n("chord-scenario").setAttribute("d",N(y));let{px:G,length:W}=x;n("profile-grid").setAttribute("width",G/2),n("profile-grid").setAttribute("height",G/2),n("profile-scale").setAttribute("d","M"+(654-G)+" 313v7h"+G+"v-7"),n("scale-value").textContent=W.toLocaleString("tr-TR")+" mm",n("axis-s").textContent="\u2212\u0394X",n("axis-t").textContent="\u0394Z",n("profile-svg").setAttribute("aria-label","STEP kesiti ve yay\u0131n kordu i\xE7in \xF6l\xE7eklenmi\u015F ayn\u0131 kesit"),n("layer-id").textContent=t.code+" \xB7 Tabandan "+o(h.height,3)+" mm",n("chord-model").textContent=o(_.chord,3)+" mm",n("chord-ohm").textContent=o(y.chord,3)+" mm",n("chord-delta").textContent=(R>0?"+":"")+o(R,1)+" %",n("profile-note").textContent="Ye\u015Fil \xE7izgi, STEP kat\u0131s\u0131n\u0131n d\xFCzlem kesiti. Turuncu kesik \xE7izgi ayn\u0131 kesitin P&WC 3021243, \u015Eekil 423\u2019teki korda \xF6l\xE7eklenmi\u015F \xF6rne\u011Fi. H\xFCcum kenarlar\u0131 \xE7ak\u0131\u015Ft\u0131r\u0131ld\u0131. Kitaptaki taban y\xFCz\xFC ve bu \xF6l\xE7\xFCn\xFCn \u221227\u2019ye uygunlu\u011Fu kesinle\u015Fmedi. \xD6zg\xFCn kanat koordinatlar\u0131 bilinmiyor.";return}g=d[E],f=E==="dxf",x=Ch(f?kh(t.layers):c);let{px:C,length:D}=x;n("profile-grid").setAttribute("width",C/2),n("profile-grid").setAttribute("height",C/2),n("profile-scale").setAttribute("d","M"+(654-C)+" 313v7h"+C+"v-7"),n("scale-value").textContent=D.toLocaleString("tr-TR")+" mm",n("axis-s").textContent=f?"s":"X",n("axis-t").textContent=f?"t":"T",n("profile-svg").setAttribute("aria-label",f?"DXF profili, s ve t koordinatlar\u0131":"\xDC\xE7gen a\u011F kesiti, X ve T koordinatlar\u0131"),n("dxf-mode").setAttribute("aria-pressed",String(f)),n("mesh-mode").setAttribute("aria-pressed",String(!f)),n("dxf-readings").hidden=!f,n("mesh-readings").hidden=f,n("station-start").textContent=f?"%0":"\u0130\xE7",n("station-end").textContent=f?"%100":"D\u0131\u015F",f||(n("profile-note").textContent="Y\xFCzde, k\xF6k ve varsa u\xE7 band\u0131 dahil toplam y\xFCksekli\u011Fi kullan\u0131r. D\xFCzlem sabit bir radyal do\u011Frultuya diktir. Boylar \xFC\xE7gen a\u011Fdan hesaplanan yakla\u015F\u0131k izd\xFC\u015F\xFCmlerdir. \xDCretici profilleri do\u011Frulanmad\u0131."),Object.assign(s,{min:f?0:1,max:f?100:99,step:f?10:1,value:g.position}),a.checked=g.compare,g.marks.forEach((_,y)=>{let R=n(u[y]+"-label");R.hidden=_===null,R.hidden||(R.textContent="%"+_,n("curve-"+u[y]).setAttribute("d",p(m(_))))}),b()}n("dxf-mode").onclick=()=>k("dxf"),n("mesh-mode").onclick=()=>k("mesh"),n("chord-mode").onclick=()=>k("chord"),s.oninput=b,a.onchange=b,k(t?"dxf":"mesh"),r.showModal(),r.scrollTop=0}var te=i=>document.getElementById(i),Rn=(i,e,t)=>te(i).addEventListener(e,t),dt=(i,e)=>Rn(i,"click",e),gn=i=>i.toLocaleString("tr-TR"),vr=(i,e)=>i.setAttribute("aria-pressed",String(e)),_s=(i,e)=>document.querySelectorAll("[data-"+i+"]").forEach(t=>{vr(t,t.dataset[i]===e)});function Eo(i){let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS(e.namespaceURI,"use");return e.setAttribute("aria-hidden","true"),t.setAttribute("href","#"+i),e.append(t),e}function bt(i,e,t){let n=document.createElement(i);return n.className=e,t!==void 0&&(n.textContent=t),n}async function vy(){let i=await eh(),{parts:e,groups:t}=i,n=e[0]?.code?.startsWith("SG"),r=oh(i.oil),s=e.concat(r),a=xs(),o=new Set,l=Object.keys(t).sort().filter(A=>e.some(z=>z.group===A)),c=new Map(l.map(A=>[A,e.flatMap((z,V)=>z.group===A?[V]:[])])),d=new Map(Object.keys(t).sort().map(A=>[A,r.flatMap((z,V)=>z.group===A?[e.length+V]:[])]).filter(([,A])=>A.length)),u=()=>a.mode==="oil",h=()=>u()?d:c,f=s.map(A=>gs(A.name+" "+A.group+" "+t[A.group]+" "+(A.code||""))),g=matchMedia("(max-width: 879px)"),x=te("tree"),m=te("search-input"),p=160,M=[],b=0,k=[];function E(A=!1){let z=te("result-nav");if(z.hidden=!M.length||a.drive||!m.value,x.querySelector(".next-choice")?.classList.remove("next-choice"),z.hidden)return;te("hit-pos").textContent=gn(b+1)+" / "+gn(M.length),te("prev-hit").disabled=te("next-hit").disabled=M.length<2;let V=x.querySelector('[data-part="'+M[b]+'"]');V?.classList.add("next-choice"),A&&V?.scrollIntoView({block:"nearest"})}function w(A){!M.length||Y||(b=(b+A+M.length)%M.length,b>=p&&(p=b+1,ve()),E(!0))}function C(A){Y||A==null||(Ve(),ke({part:s[A].code,isolate:!0}))}dt("prev-hit",()=>w(-1)),dt("next-hit",()=>w(1)),dt("open-hit",()=>C(M[b]));function D(A){if(!k.length||Y)return;let z=k[(k.indexOf(a.picked)+A+k.length)%k.length];a.only?.size===1?C(z):(ce(z),Y||P())}dt("sibling-prev",()=>D(-1)),dt("sibling-next",()=>D(1));let _=te("subsystem"),y=yh(e),R=te("oil-system"),N;for(let{key:A,title:z,chapter:V}of y)N?.label!==V&&(N=document.createElement("optgroup"),N.label=V,_.append(N)),N.append(new Option(z,A));if(_.hidden=te("subsystem-tip").hidden=!y.length,r.length){document.body.classList.add("oil-ready"),te("oil-mode").dataset.mode="oil",te("oil-mode").hidden=te("oil-tip").hidden=!1;for(let[A,[z]]of Object.entries(vs)){let V=r.filter(U=>U.circuit===A).length;V&&R.append(new Option(A+" \xB7 "+z+" ("+V+")",A)),V&&te("quick-circuit").append(new Option(z+" ("+V+")",A))}for(let[A,z]of Object.entries(mc)){let V=lh(r,A);if(!V&&A!=="all")continue;let U=bt("button","");if(U.dataset.kind=A,V){let le=bt("i","");le.style.background=V,U.append(le)}U.append(z),te("oil-kinds").append(U)}}let G=mh({toggle:te("toggle"),catalog:te("catalog"),stage:te("stage"),veil:te("veil"),shouldTrap:()=>g.matches,close:()=>W(!1)});function W(A){document.body.classList.toggle("closed",!A),te("toggle").setAttribute("aria-expanded",String(A)),te(A?"catalog":"stage").append(te("selection")),G(A)}W(!g.matches),g.addEventListener("change",()=>W(!g.matches)),dt("toggle",()=>W(document.body.classList.contains("closed"))),dt("veil",()=>W(!1));let H=Yd({...i,parts:s},a,A=>ce(A,!0),()=>_s("view",""),A=>{Ee.clearHash(),ke(A)},()=>J("hero")),Y=!1,ne=null,X=null,re=0,K=ih(a,s,H,Te),he=n?null:Cd({solids:e,motor:K,enter:Te,busy:()=>Y,loadAll:()=>ke({mode:"all"})}),pe=sh(a,e,se,J,y);function ge(){if(a.picked!==null&&a.returnDrive&&_t(a.returnDrive,s[a.picked]))return a.returnDrive;if(a.picked!==null)return En.find(z=>_t(z.key,s[a.picked]))?.key;let A=y.find(z=>mn(a,z.ids))?.key;return{"planet-1":"planet1","planet-2":"planet2",konik:"bevel","nf-ek":"bevel",agb:"agb",planet:"planet1","yag-disli":"pumps",pompa:"pumps",guc:"pt","pt-rotor":"pt",mil:"pt",kt:"ng","kt-rotor":"ng",eksenel:"ng",k1:"ng",k2:"ng",k3:"ng",ci:"ng",cs:"ng"}[A]}dt("switch-gear",()=>{a.drive&&a.picked!==null?(ke({part:s[a.picked].code,isolate:!0,returnDrive:a.drive}),Ee.clearHash()):ge()&&Te(ge())});let Ee=ph({getSpec:Me,openLink:ke}),ze=$d({host:te("part-info"),model:i,parts:s}),Q=Kd({starter:n,visit:A=>{Ee.clearHash(),ke(A)},pause:K.pause}),ee=qd(),ue=!1,De="",ye=!1,He=()=>({key:cc(a),state:lc(a),camera:H.snapshot(),drive:K.snapshot(),view:document.querySelector("[data-view][aria-pressed=true]")?.dataset.view||"",search:m.value,expanded:[...o],scroll:x.scrollTop,searchLimit:p});function gt(){te("view-back").disabled=!ee.can(-1),te("view-next").disabled=!ee.can(1)}function Ve(){!Y&&!ue&&!ye&&De&&ee.update(He())}function We(A=!1){if(ue||Y||ye)return;let z=He();De=z.key,ee.save(z,A),gt()}function I(A){if(Y||ue)return;Ve();let z=ee.move(A);if(z){ue=!0;try{Ee.clearHash(),st(),Object.assign(a,lc(z.state)),z.drive&&K.restore(z.drive),m.value=z.search,p=z.searchLimit;for(let V of z.expanded)o.add(V);te("amount").value=String(Math.round(100*a.amount)),te("percent").textContent="%"+te("amount").value,se(),x.scrollTop=z.scroll,H.restore(z.camera)||H.fit(),_s("view",z.view),De=z.key}finally{ue=!1,gt()}}}for(let A of["pointerdown","click","keydown","change"])document.addEventListener(A,z=>{ye&&z.target.type!=="range"&&(ye=!1,We()),Ve()},!0);document.addEventListener("input",A=>{A.target.type==="range"&&!a.drive&&!A.target.closest("dialog")&&(ye=!0)},!0),document.addEventListener("change",A=>{ye&&A.target.type==="range"&&(ye=!1,requestAnimationFrame(()=>We()))}),dt("view-back",()=>I(-1)),dt("view-next",()=>I(1));function Xe(){let A=!a.drive&&!a.amount;A||H.measure.cancel(),te("measure-toggle").hidden=!A}dt("measure-toggle",()=>{!Y&&!a.amount&&!a.drive&&H.measure.toggle()});let Ye=te("oil-note").textContent,nt=vh(s,i.profiles);for(let A of nt)te("profile-family").append(new Option(A.label,A.family));te("profile-family").hidden=!nt.length;function Me(){let A={};if(a.drive)A.drive=a.drive;else if(a.picked!==null||a.only?.size===1){let V=a.picked??[...a.only][0];A.part=s[V].code,A.isolate=!0}else if(a.circuit)A.circuit=a.circuit;else{let V=y.find(U=>mn(a,U.ids));V&&(A.subsystem=V.key),(!V||a.mode!=="all")&&(A.mode=a.mode)}A.mode==="cut"&&Object.assign(A,{axis:a.axis,pos:a.pos});let z=document.querySelector("[data-view][aria-pressed=true]");return z&&z.dataset.view!=="hero"&&(A.view=z.dataset.view),a.amount&&!A.isolate&&(A.explode=Math.round(100*a.amount)),A}function st(){H.measure.cancel(),ye=!1,K.leave(),X=null,Object.assign(a,xs()),o.clear(),x.scrollTop=0,m.value="",te("amount").value="0",te("percent").textContent="%0",g.matches&&W(!1)}function Te(A,z){ke({drive:A},z),Ee.clearHash()}function ke(A={},z){if(Y){ne=A;return}Ve(),n&&(A.drive||A.mode==="oil"||A.circuit||A.subsystem)&&(A={}),document.querySelectorAll("dialog[open]").forEach(U=>U.close()),st(),a.returnDrive=A.returnDrive||null,a.mode=A.mode||"all",a.axis=A.axis||"y",a.pos=A.pos??0,a.amount=(A.explode||0)/100,te("amount").value=String(A.explode||0),te("percent").textContent="%"+te("amount").value;let V=a.mode==="cut"?a.axis==="x"?"front":"side":"hero";if(!n&&A.drive&&K.activate(A.drive,z))V=A.drive==="pumps"?"iso":A.drive==="agb"?"drive":A.drive==="bevel"?"iso":["pt","ng"].includes(A.drive)?"hero":"gear";else if(A.part){let U=s.findIndex(le=>le.code===A.part);U>=0&&(s[U].oil&&(a.mode="oil"),A.isolate&&(di(a,[U]),s[U].oil?a.context="bare":a.mode="all"),a.mode==="cut"&&(a.mode="all"),ac(a,s[U],U),g.matches||o.add(s[U].group),A.isolate&&!A.view&&Cn(s[U].code)&&(X=U))}else if(A.subsystem){let U=y.find(le=>le.key===A.subsystem);U&&(di(a,U.ids),a.mode!=="cut"&&(V=wo(U.key)))}else A.circuit&&r.some(U=>U.circuit===A.circuit)&&(a.mode="oil",a.circuit=A.circuit,a.context="bare");J(A.view||V),se({fitAll:!0})}function T(){if(Y)return!0;let A=i.missing(a,s);return A.length?(Y=!0,document.body.dataset.ready="loading",te("loading").hidden=!1,te("loading").setAttribute("aria-busy","true"),i.load(A).then(()=>{if(H.addLoaded(),Y=!1,ne){let z=ne;ne=null,ke(z)}else se({fitAll:!0})}).catch(Ph),!0):!1}function v(){if(he?.ready(),X!==null&&(H.bladeView(X,i.profiles?.[Cn(s[X].code)]),X=null),document.body.dataset.ready==="yes"){K.ready();return}let A=++re;requestAnimationFrame(()=>{Y||A!==re||(document.body.dataset.ready="yes",te("loading").hidden=!0,te("loading").removeAttribute("aria-busy"),a.picked!==null&&x.querySelector(".leaf[aria-pressed=true]")?.scrollIntoView({block:"nearest"}),K.ready())})}let L=A=>ui(a,s[A],A)&&(a.mode!=="cut"||s[A].retained),$=()=>a.hidden.size||a.groupsOff.size||a.only||a.kind!=="all"||a.circuit;function J(A){H.align(A),_s("view",A)}function q(A){let z=s[A],V=L(A),U=bt("button","leaf"+(V?"":" off"));U.dataset.part=A,U.title=(z.code?z.code+" \xB7 ":"")+t[z.group]+" \xB7 "+z.name,vr(U,a.picked===A);let le=bt("span","swatch");le.style.background=z.color;let be=bt("span","",z.name);return z.code&&be.append(bt("small","part-code",z.code)),U.append(le,be),V||U.append(Eo("eyeoff")),U}function ve(){let A=document.createDocumentFragment(),z=x.scrollTop;if(M=[],a.drive){let V=[...a.only];te("list-label").textContent=["ng","pt","pumps"].includes(a.drive)?"Par\xE7alar":"Di\u015Fliler",te("count").textContent=gn(V.length)+" par\xE7a";for(let U of V){let le=q(U),be=K.summarize(s[U]),qe=bt("span","gear-label",be.title);qe.append(bt("small","part-code",[be.teeth,s[U].code].filter(Boolean).join(" \xB7 "))),le.replaceChildren(le.firstChild,qe,bt("span","rate",be.speed)),A.append(le)}}else if(gs(m.value)){let V=Vd(m.value,f).filter(U=>!!s[U].oil===u());if(M=V,b>=M.length&&(b=0),te("list-label").textContent="Arama",te("count").textContent=gn(V.length)+" sonu\xE7",V.slice(0,p).forEach(U=>A.append(q(U))),V.length||A.append(bt("div","empty",u()?"E\u015Fle\u015Fen kanal yok.":"Bu adla e\u015Fle\u015Fen par\xE7a yok.")),p<V.length){let U=bt("button","link","Daha fazla g\xF6ster");U.dataset.more="true",A.append(U)}}else{te("list-label").textContent="Mod\xFCller",te("count").textContent=gn(s.filter((V,U)=>L(U)).length)+" / "+gn(u()?r.length:e.length)+(u()?" kanal":" a\xE7\u0131k");for(let[V,U]of h()){let le=o.has(V),be=U.filter(L).length,qe=bt("div","branch"+(be?"":" off")),Ie=bt("button","module");Ie.dataset.branch=V,Ie.setAttribute("aria-expanded",String(le)),Ie.append(Eo("chevron"),bt("b","",V),bt("span","",t[V]));let it=bt("span","quantity",gn(U.length));it.title=gn(be)+" a\xE7\u0131k \xB7 "+gn(U.length)+(u()?" kanal":" par\xE7a");let et=bt("button","icon solo");et.dataset.solo=V,et.title=mn(a,U)?"\u0130zolasyondan \xE7\u0131k":t[V]+" \xB7 \u0130zole et",et.setAttribute("aria-label",et.title),vr(et,mn(a,U)),et.append(Eo("isolate-icon"));let Ct=bt("button","icon"+(be&&be!==U.length?" partial":""));if(Ct.dataset.visibility=V,Ct.title=t[V]+(be?" \xB7 Gizle":" \xB7 G\xF6ster"),Ct.setAttribute("aria-label",Ct.title),vr(Ct,!!be),Ct.append(Eo(be?"eye":"eyeoff")),qe.append(Ie,it,et,Ct),A.append(qe),le){let en=bt("div","leaves");U.forEach(Wn=>en.append(q(Wn))),A.append(en)}}}x.replaceChildren(A),x.scrollTop=z,E(),Q.sync(a.mode==="all"&&!a.drive&&!a.only&&a.picked===null&&!o.size&&!m.value&&!a.hidden.size&&!a.groupsOff.size)}function se({fitAll:A=!1,shadow:z=!0}={}){H.measure.active()&&De!==cc(a)&&H.measure.cancel(),Xe(),document.body.classList.toggle("oil-view",u()),document.body.classList.toggle("drive-view",!!a.drive),te("catalog-title").textContent=a.drive?"G\xFC\xE7 aktar\u0131m\u0131":u()?"Ya\u011F yollar\u0131":"Par\xE7alar",te("oil-controls").hidden=te("oil-note").hidden=!u(),te("oil-note").textContent=_h[a.circuit]||Ye,te("explode-controls").hidden=u()||!!a.drive||a.only?.size===1,te("drive-overview").hidden=te("drive-controls").hidden=!a.drive,te("gear-detail").hidden=!a.drive||a.picked===null,te("show-all").textContent=a.drive?"Montaja d\xF6n":"T\xFCm\xFCn\xFC g\xF6ster",_s("mode",a.drive?"drive":a.mode),vr(te("drive-mode"),!!a.drive),te("oil-context").value=a.context,R.hidden=!u()||R.options.length<3,R.value=a.circuit,te("quick-circuit").hidden=!u()||!!a.only,te("quick-circuit").value=a.circuit;for(let Ie of te("oil-kinds").children)Ie.disabled=!!a.circuit&&Ie.dataset.kind!=="all"&&!r.some(it=>it.circuit===a.circuit&&it.subset===Ie.dataset.kind);if(m.placeholder=u()?"Kanal ad\u0131 veya OIL kodu":"Par\xE7a ya da mod\xFCl ara",m.setAttribute("aria-label",m.placeholder),_.hidden=!y.length||u()||!!a.drive,te("cutbar").hidden=a.mode!=="cut",T())return;pe.sync(),a.picked!==null&&!L(a.picked)&&(a.picked=null),_s("kind",a.kind);let V=H.update({fitAll:A,shadow:z}),U=To(y,s,a.only),le=U&&!U.single?U.row:y.find(Ie=>mn(a,Ie.ids));_.value=le?.key||"",_.options[0].textContent=le?"T\xFCm\xFCn\xFC g\xF6ster":"Alt sistem se\xE7",ve(),te("notice").hidden=!!V,V||(te("notice").textContent=(u()?"G\xF6r\xFCn\xFCr kanal yok. ":"G\xF6r\xFCn\xFCr par\xE7a yok. ")+"\u201CT\xFCm\xFCn\xFC g\xF6ster\u201D ile geri d\xF6n."),te("undo").hidden=!!a.drive||!!V&&!a.only,te("undo").querySelector("span").textContent=a.only?"\u0130zolasyondan \xE7\u0131k":"T\xFCm\xFCn\xFC g\xF6ster",te("undo").setAttribute("aria-label",te("undo").querySelector("span").textContent),te("switch-gear").hidden=a.drive?a.picked===null:!ge(),te("switch-gear").querySelector("span").textContent=a.drive?["ng","pt","pumps"].includes(a.drive)||a.drive==="bevel"&&a.picked!==null&&!_t("bevel",s[a.picked])?.teeth?"Tek par\xE7a":"Tek di\u015Fli":"Hareketi incele",te("inspect-blade").hidden=!U,te("inspect-blade").textContent=U?.back||"Tek kanat",te("blade-tip").hidden=!U?.single,te("show-all").disabled=!$()&&(a.mode==="all"||u()),te("selection").hidden=a.picked===null,ze.show(a.picked);let be=s[a.picked];if(k=[],be&&!be.oil&&!a.drive&&be.code){let Ie=be.code.slice(0,-3);k=e.flatMap((it,et)=>it.code.slice(0,-3)===Ie&&(a.only?.size===1||L(et))?[et]:[])}if(te("sibling-nav").hidden=k.length<2,k.length>1&&(te("sibling-label").textContent="\xD6rnek "+(k.indexOf(a.picked)+1)+" / "+k.length),a.picked!==null){let Ie=s[a.picked];te("selected-group").textContent=(Ie.code||Ie.group)+" \xB7 "+t[Ie.group],te("selected-name").textContent=Ie.name,a.drive&&(te("gear-detail").textContent=K.summarize(Ie).detail);let it=Ie.oil?ch(Ie):Eh(Ie.code);if(te("evidence").hidden=!it,it){te("evidence-ref").textContent=it.ref,te("evidence-note").textContent=it.note,te("evidence-file").textContent="Ayr\u0131nt\u0131  \xB7  "+it.file;let Ct=Hn(it.file,Ie.code);te("evidence-link").hidden=!Ct,Ct&&te("evidence-link").setAttribute("href",Ct);let en=it.blade&&!document.body.hasAttribute("data-local")?null:Th(it,Ie.code),Wn=te("evidence-extra");Wn.hidden=!en,en&&(Wn.textContent=en[0]+" \u2197",Wn.setAttribute("href",en[1]))}let et=mn(a,[a.picked]);te("isolate").querySelector("span").textContent=et?"Geri d\xF6n":"\u0130zole et",te("isolate").title=et?"\u0130zolasyondan \xE7\u0131k (I)":"Yaln\u0131z se\xE7ileni g\xF6ster (I)",vr(te("isolate"),et)}let qe=a.drive?"Mekanizman\u0131n":a.picked!==null?"Tek par\xE7an\u0131n":a.circuit?"Ya\u011F devresinin":"G\xF6r\xFCn\xFCm\xFCn";te("share").title=qe+" ba\u011Flant\u0131s\u0131n\u0131 kopyala",v(),We()}function ce(A,z=!1){if(Y||a.drive&&A!==null&&!a.only.has(A))return;if(Ve(),A===null){a.picked=null,se({shadow:!1});return}let V=s[A],U=!L(A),le=a.only&&!a.only.has(A);a.mode==="cut"&&!V.retained&&(a.mode="all"),ac(a,V,A),z?((!g.matches||!document.body.classList.contains("closed"))&&o.add(V.group),m.value=""):g.matches&&W(!1),se({shadow:U,fitAll:!!le||U}),z&&!Y&&x.querySelector(".leaf[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}function _e(A){if(A==="oil"&&!r.length)return;if(a.drive){ke({mode:A}),Ee.clearHash();return}if(a.mode!==A&&Ee.clearHash(),a.only&&a.only.size===1&&A==="all"){fe();return}let z=a.mode==="cut"&&A!=="cut";A==="cut"&&(a.axis="y",a.pos=0),u()!==(A==="oil")&&(ys(a),a.picked=null,a.amount=0,o.clear(),x.scrollTop=0,m.value="",te("amount").value="0",te("percent").textContent="%0"),a.mode=A,a.only&&a.mode!=="cut"&&![...a.only].some(L)&&(a.only=null),se({fitAll:!0}),A==="cut"?J("side"):z&&J("hero"),g.matches&&W(!1)}function ie(){if(a.drive||a.picked===null)return;let A=!!a.only;a.hidden.add(a.picked),a.picked=null,a.only=null,se({fitAll:A})}function oe(){if(a.drive){fe();return}a.only=null,se({fitAll:!0})}function Re(){if(a.drive)return;if(a.picked===null){a.only&&oe();return}di(a,[a.picked]),se({fitAll:!0});let A=Cn(s[a.picked]?.code);a.only&&A&&H.bladeView(a.picked,i.profiles?.[A])}function Ae(){if(a.drive){fe();return}ys(a),u()||(a.mode="all"),a.picked=null,m.value="",se({fitAll:!0}),g.matches&&W(!1)}function fe(){Ee.clearHash(),ke({})}dt("drive-mode",()=>Te(a.drive||ge()||"planet1")),Rn("subsystem","change",()=>{let A=y.find(z=>z.key===_.value);if(!A){Ae();return}Object.assign(a,xs()),o.clear(),m.value="",x.scrollTop=0,te("amount").value="0",te("percent").textContent="%0",di(a,A.ids),se({fitAll:!0}),J(wo(A.key)),g.matches&&W(!1),_.blur()}),Rn("quick-circuit","change",A=>{R.value=A.target.value,A.target.blur(),R.dispatchEvent(new Event("change"))}),Rn("oil-system","change",()=>{ys(a),a.circuit=R.value,a.picked=null,o.clear(),x.scrollTop=0,m.value="",se({fitAll:!0}),g.matches&&W(!1),R.blur()}),Rn("tree","click",A=>{let z=A.target.closest("button");if(!z)return;let{part:V,visibility:U,branch:le,more:be,solo:qe}=z.dataset,Ie=A.detail===0;if(V!==void 0&&ce(Number(V)),U||qe){let it=U||qe,et=h().get(it),Ct=!!qe||!et.some(L),en=qe&&mn(a,et);Gd(a,it,et,Ct),Ct&&!et.some(L)&&(u()?(a.kind="all",a.circuit=""):a.mode="all"),qe&&!en&&di(a,et),se({fitAll:!0}),qe&&g.matches&&W(!1)}if(le&&(o.has(le)?o.delete(le):o.add(le),ve()),be&&(p+=160,ve()),Ie){let[it,et]=Object.entries(z.dataset)[0];x.querySelector("[data-"+it+'="'+et+'"]')?.focus({preventScroll:!0})}}),Rn("search-input","input",()=>{b=0,x.scrollTop=0,p=160,ve()}),Rn("search-input","keydown",A=>{A.isComposing||!M.length||(A.key==="ArrowDown"||A.key==="ArrowUp"?(A.preventDefault(),w(A.key==="ArrowDown"?1:-1)):A.key==="Enter"&&(A.preventDefault(),A.shiftKey?C(M[b]):ce(M[b])))}),document.querySelectorAll("[data-mode]").forEach(A=>A.addEventListener("click",()=>_e(A.dataset.mode))),document.querySelectorAll("[data-kind]").forEach(A=>A.addEventListener("click",()=>{let z=a.circuit;ys(a),a.circuit=z,a.kind=A.dataset.kind,m.value="",se({fitAll:!0,shadow:!1})})),Rn("oil-context","change",()=>{a.context=te("oil-context").value,se({fitAll:!0}),te("oil-context").blur()}),document.querySelectorAll("[data-view]").forEach(A=>A.addEventListener("click",()=>{let z=A.getAttribute("aria-pressed")!=="true";J(A.dataset.view),We(z)}));let Pe=!1;Rn("amount","input",()=>{a.amount=Number(te("amount").value)/100,Xe(),te("percent").textContent="%"+te("amount").value,!Pe&&(Pe=!0,requestAnimationFrame(()=>{Pe=!1,a.mode==="cut"?se({fitAll:!0}):(H.update({fitAll:!0}),We())}))});function P(){a.drive&&K.pause(),H.fit(!0),We(!0)}dt("focus",P),dt("inspect-blade",()=>{let A=To(y,s,a.only);if(!A)return;let{row:z,id:V,single:U}=A;Object.assign(a,xs()),o.clear(),x.scrollTop=0,m.value="",te("amount").value="0",te("percent").textContent="%0",di(a,U?z.ids:[V]),U||(a.picked=V),se({fitAll:!0}),U?J(wo(z.key)):H.bladeView(V,i.profiles?.[Cn(s[V].code)])});function ae(A){let z=s[A],V=Cn(z.code);te("profile-family").value=V;let U=te("chord-mode").getAttribute("aria-pressed")==="true";Rh(z,i.geometries[z.m],i.profiles?.[V]),U&&!te("chord-mode").hidden&&te("chord-mode").click()}dt("blade-tip",()=>{let A=To(y,s,a.only);A?.single&&ae(A.id)}),Rn("profile-family","change",()=>{let A=nt.find(z=>z.family===te("profile-family").value);!A||!i.geometries[s[A.id].m]||(di(a,[A.id]),a.only||(a.only=new Set([A.id])),a.picked=A.id,o.clear(),m.value="",X=A.id,se({fitAll:!0}),ae(A.id),te("profile-family").focus())}),dt("close-profile",()=>te("profile").close()),dt("fit-view",()=>{H.fit(),We(!0)}),dt("unselect",()=>ce(null)),dt("hide",ie),dt("isolate",Re),dt("undo",()=>a.only?oe():Ae()),dt("show-all",Ae),dt("default",fe),dt("help",()=>{K.pause(),te("guide").showModal()}),dt("close-guide",()=>te("guide").close()),document.fullscreenEnabled||(te("fullscreen").hidden=!0),dt("fullscreen",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{te("fullscreen").hidden=!0}}),document.addEventListener("keydown",A=>{if((A.ctrlKey||A.metaKey)&&!A.altKey&&!A.defaultPrevented&&!Y&&A.code==="KeyZ"&&!A.target.closest("textarea,input,select,[contenteditable]")&&!document.querySelector("dialog[open]")){A.preventDefault(),I(A.shiftKey?1:-1);return}if(!(A.defaultPrevented||A.ctrlKey||A.altKey||A.metaKey||Y||document.querySelector("dialog[open]"))&&A.target.tagName!=="SELECT"){if(a.drive&&A.code==="Space"&&!A.target.closest("button,a,input,summary")){K.toggle(),A.preventDefault();return}if(!(A.target.type==="range"&&["Home","End"].includes(A.key))){if(A.target===m){A.key==="Escape"&&!m.value&&m.blur();return}if(A.key==="Escape"&&H.measure.active())H.measure.cancel();else if(A.code==="KeyM"&&!a.amount&&!a.drive)H.measure.toggle();else if(A.code==="KeyK"&&!n)Q.open();else if(A.key==="/"&&!a.drive)W(!0),m.focus(),m.select();else if(A.key==="Escape")g.matches&&!document.body.classList.contains("closed")?W(!1):a.drive&&a.picked!==null?ce(null):a.only?oe():ce(null);else if(A.key==="Home")fe();else if(A.code==="KeyF")a.picked!==null?P():H.fit();else if(!n&&A.key==="5")Te(a.drive||ge()||"planet1");else if(A.code==="KeyI")Re();else if(A.code==="KeyH")ie();else if(["1","2","3","4"].includes(A.key))_e(yo[Number(A.key)-1]);else return;A.preventDefault()}}}),te("totals").textContent=gn(l.length)+" mod\xFCl \xB7 "+gn(e.length)+" par\xE7a",ke(So(location.hash))}function Ph(i){console.error(i),te("loading").textContent="Model a\xE7\u0131lamad\u0131. WebGL 2 ve donan\u0131m h\u0131zland\u0131rma a\xE7\u0131k, g\xFCncel bir taray\u0131c\u0131 kullan.",(i.message==="network"||i.message.includes("fetch"))&&(te("loading").textContent="Model verisi indirilemedi. \u0130nternet ba\u011Flant\u0131n\u0131 kontrol et.");let e=bt("button","link","Tekrar dene");e.onclick=()=>location.reload(),te("loading").append(e),document.body.dataset.ready="error"}vy().catch(Ph);})();
