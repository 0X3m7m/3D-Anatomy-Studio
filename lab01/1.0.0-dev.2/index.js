var wn=Object.freeze({id:"LAB-01",version:"1.0.0-dev.2",core:"0.1.0",specification:"1.1",schemas:Object.freeze({manifest:"vbl-lab01/1",knee:"vbl-knee-package/1.0",replay:"vbl-fe/1"}),capabilities:Object.freeze(["anatomical","no-model","literature","legacy","fe-replay","stress","wrapping","damage","recoil","vectors","ghosts","comparison","offline"])}),Kt=Object.freeze({pcl:"ligaments",mcl:"ligaments",lcl:"ligaments",meniscus_medial:"menisci",meniscus_lateral:"menisci",cartilage_femoral:"cartilage",cartilage_patellar:"cartilage",cartilage_tibial_medial:"cartilage",cartilage_tibial_lateral:"cartilage",patella:"extensor",fibula:"extensor",patellar_ligament:"extensor",quadriceps_tendon:"extensor"}),Oe=class extends Error{constructor(t,n,r,s,a="restore"){super(`${t} · ${n} [${r}] — ${s}`);this.file=t;this.field=n;this.expected=r;this.actual=s;this.recovery=a;this.name="LabError"}toJSON(){return{file:this.file,field:this.field,expected:this.expected,actual:this.actual,recovery:this.recovery}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zh=0,Yl=1,Vh=2;var Zl=1,Hh=2,Nn=3,cn=0,qt=1,yn=2,Zn=0,Yn=1,jl=2,Kl=3,Jl=4,Gh=5,ci=100,Wh=101,$h=102,Xh=103,qh=104,Yh=200,Zh=201,jh=202,Kh=203,xa=204,ya=205,Jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,ru=212,su=213,au=214,Ha=0,Ga=1,Wa=2,Pi=3,$a=4,Xa=5,qa=6,Ya=7,Ql=0,ou=1,lu=2,jn=0,cu=1,hu=2,uu=3,du=4,pu=5,fu=6,mu=7;var ec=300,ki=301,Bi=302,Za=303,ja=304,ws=306,yr=1e3,li=1001,va=1002,kt=1003,gu=1004;var Ts=1005;var Qt=1006,Ka=1007;var Un=1008;var Ln=1009,tc=1010,nc=1011,Cr=1012,Ja=1013,xi=1014,vn=1015,yi=1016,Qa=1017,eo=1018,Lr=1020,ic=35902,rc=35899,sc=1021,ac=1022,Ht=1023,vr=1026,Pr=1027,Ir=1028,to=1029,oc=1030,no=1031;var io=1033,Es=33776,As=33777,Rs=33778,Cs=33779,ro=35840,so=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37808,po=37809,fo=37810,mo=37811,go=37812,xo=37813,yo=37814,vo=37815,_o=37816,bo=37817,Mo=37818,So=37819,wo=37820,To=37821,Eo=36492,Ao=36494,Ro=36495,Co=36283,Lo=36284,Po=36285,Io=36286;var ns=2300,_a=2301,ga=2302,Bl=2400,zl=2401,Vl=2402;var xu=3200,yu=3201;var lc=0,vu=1,Kn="",ln="srgb",Ii="srgb-linear",is="linear",it="srgb";var Li=7680;var Hl=519,_u=512,bu=513,Mu=514,cc=515,Su=516,wu=517,Tu=518,Eu=519,Gl=35044,hc=35048;var uc="300 es",Rn=2e3,rs=2001;var Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,es=Math.PI/180,_r=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function dc(i,e){return(i%e+e)%e}function hp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function up(i,e,t){return i!==e?(t-i)/(e-i):0}function ts(i,e,t){return(1-t)*i+t*e}function dp(i,e,t,n){return ts(i,e,1-Math.exp(-t*n))}function pp(i,e=1){return e-Math.abs(dc(i,e*2)-e)}function fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xp(i,e){return i+Math.random()*(e-i)}function yp(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(i){return i*es}function bp(i){return i*_r}function Mp(i){return(i&i-1)===0&&i!==0}function Sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft={DEG2RAD:es,RAD2DEG:_r,generateUUID:Dr,clamp:Ye,euclideanModulo:dc,mapLinear:hp,inverseLerp:up,lerp:ts,damp:dp,pingpong:pp,smoothstep:fp,smootherstep:mp,randInt:gp,randFloat:xp,randFloatSpread:yp,seededRandom:vp,degToRad:_p,radToDeg:bp,isPowerOfTwo:Mp,ceilPowerOfTwo:Sp,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Tp,normalize:$t,denormalize:gr},Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),A=Math.atan2(T,p*M);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let b=o*M;if(l=l*m+u*b,c=c*m+f*b,h=h*m+g*b,d=d*m+x*b,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new F,mh=new Rt,Fe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],M=r[1],S=r[4],b=r[7],T=r[2],A=r[5],L=r[8];return s[0]=a*x+o*M+l*T,s[3]=a*m+o*S+l*A,s[6]=a*p+o*b+l*L,s[1]=c*x+h*M+d*T,s[4]=c*m+h*S+d*A,s[7]=c*p+h*b+d*L,s[2]=u*x+f*M+g*T,s[5]=u*m+f*S+g*A,s[8]=u*p+f*b+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=t*d+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Fe;function pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=ss("canvas");return i.style.display="block",i}var gh={};function br(i){i in gh||(gh[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var xh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:e,whitePoint:n,transfer:is,toXYZ:xh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:it,toXYZ:xh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Qe=Ep();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=ss("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yl(r[a].image)):s.push(yl(r[a]))}else s=yl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,vl=new F,en=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,r=li,s=Qt,a=Un,o=Ht,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Dr(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ec;en.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(f+1)/2,T=(p+1)/2,A=(h+u)/4,L=(d+x)/4,P=(g+m)/4;return S>b&&S>T?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=A/n,s=L/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=A/r,s=P/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=L/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new en(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},as=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sr=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Zs.subVectors(this.max,Zr),sr.subVectors(e.a,Zr),ar.subVectors(e.b,Zr),or.subVectors(e.c,Zr),ti.subVectors(ar,sr),ni.subVectors(or,ar),Ei.subVectors(sr,or);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-Ei.z,Ei.y,ti.z,0,-ti.x,ni.z,0,-ni.x,Ei.z,0,-Ei.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-Ei.y,Ei.x,0];return!_l(t,sr,ar,or,Zs)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,sr,ar,or,Zs))?!1:(js.crossVectors(ti,ni),t=[js.x,js.y,js.z],_l(t,sr,ar,or,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,Ys=new hi,sr=new F,ar=new F,or=new F,ti=new F,ni=new F,Ei=new F,Zr=new F,Zs=new F,js=new F,Ai=new F;function _l(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ai.fromArray(i,s);let o=r.x*Math.abs(Ai.x)+r.y*Math.abs(Ai.y)+r.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cp=new hi,jr=new F,bl=new F,ui=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(jr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(bl)),this.expandByPoint(jr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new F,Ml=new F,Ks=new F,ii=new F,Sl=new F,Js=new F,wl=new F,di=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ml.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(Ml);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=ii.dot(this.direction),l=-ii.dot(Ks),c=ii.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ml).addScaledVector(Ks,u),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),r=Hn.dot(Hn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,r,s){Sl.subVectors(t,e),Js.subVectors(n,e),wl.crossVectors(Sl,Js);let a=this.direction.dot(wl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);let l=o*this.direction.dot(Js.crossVectors(ii,Js));if(l<0)return null;let c=o*this.direction.dot(Sl.cross(ii));if(c<0||l+c>a)return null;let h=-o*ii.dot(wl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,r,s,a,o,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,x,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Pp)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ri.crossVectors(n,an),ri.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ri.crossVectors(n,an)),ri.normalize(),Qs.crossVectors(an,ri),r[0]=ri.x,r[4]=Qs.x,r[8]=an.x,r[1]=ri.y,r[5]=Qs.y,r[9]=an.y,r[2]=ri.z,r[6]=Qs.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],S=n[7],b=n[11],T=n[15],A=r[0],L=r[4],P=r[8],v=r[12],y=r[1],E=r[5],I=r[9],N=r[13],O=r[2],V=r[6],H=r[10],D=r[14],B=r[3],J=r[7],ae=r[11],le=r[15];return s[0]=a*A+o*y+l*O+c*B,s[4]=a*L+o*E+l*V+c*J,s[8]=a*P+o*I+l*H+c*ae,s[12]=a*v+o*N+l*D+c*le,s[1]=h*A+d*y+u*O+f*B,s[5]=h*L+d*E+u*V+f*J,s[9]=h*P+d*I+u*H+f*ae,s[13]=h*v+d*N+u*D+f*le,s[2]=g*A+x*y+m*O+p*B,s[6]=g*L+x*E+m*V+p*J,s[10]=g*P+x*I+m*H+p*ae,s[14]=g*v+x*N+m*D+p*le,s[3]=M*A+S*y+b*O+T*B,s[7]=M*L+S*E+b*V+T*J,s[11]=M*P+S*I+b*H+T*ae,s[15]=M*v+S*N+b*D+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*o*u+n*c*u+r*o*f-n*l*f)+x*(+t*l*f-t*c*u+s*a*u-r*a*f+r*c*h-s*l*h)+m*(+t*c*d-t*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-t*l*d+t*o*u+r*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=d*m*c-x*u*c+x*l*f-o*m*f-d*l*p+o*u*p,S=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,b=h*x*c-g*d*c+g*o*f-a*x*f-h*o*p+a*d*p,T=g*d*l-h*x*l-g*o*u+a*x*u+h*o*m-a*d*m,A=t*M+n*S+r*b+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=M*L,e[1]=(x*u*s-d*m*s-x*r*f+n*m*f+d*r*p-n*u*p)*L,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*L,e[3]=(d*l*s-o*u*s-d*r*c+n*u*c+o*r*f-n*l*f)*L,e[4]=S*L,e[5]=(h*m*s-g*u*s+g*r*f-t*m*f-h*r*p+t*u*p)*L,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*L,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*f+t*l*f)*L,e[8]=b*L,e[9]=(g*d*s-h*x*s-g*n*f+t*x*f+h*n*p-t*d*p)*L,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*L,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*f-t*o*f)*L,e[12]=T*L,e[13]=(h*x*r-g*d*r+g*n*u-t*x*u-h*n*m+t*d*m)*L,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*L,e[15]=(a*d*r-h*o*r+h*n*l-t*d*l-a*n*u+t*o*u)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,x=a*h,m=a*d,p=o*d,M=l*c,S=l*h,b=l*d,T=n.x,A=n.y,L=n.z;return r[0]=(1-(x+p))*T,r[1]=(f+b)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(f-b)*A,r[5]=(1-(u+p))*A,r[6]=(m+M)*A,r[7]=0,r[8]=(g+S)*L,r[9]=(m-M)*L,r[10]=(1-(u+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),o=lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);let c=1/s,h=1/a,d=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Rn,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Rn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===rs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Rn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Rn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===rs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new F,En=new st,Lp=new F(0,0,0),Pp=new F(1,1,1),ri=new F,Qs=new F,an=new F,vh=new st,_h=new Rt,Cn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,bh=new F,cr=new Rt,Gn=new st,ea=new F,Kr=new F,Dp=new F,Fp=new Rt,Mh=new F(1,0,0),Sh=new F(0,1,0),wh=new F(0,0,1),Th={type:"added"},Np={type:"removed"},hr={type:"childadded",child:null},Tl={type:"childremoved",child:null},Nt=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Cn,n=new Rt,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Fe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Kr,ea,this.up):Gn.lookAt(ea,Kr,this.up),this.quaternion.setFromRotationMatrix(Gn),r&&(Gn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(Gn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Np),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new F(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new F,Wn=new F,El=new F,$n=new F,ur=new F,dr=new F,Eh=new F,Al=new F,Rl=new F,Cl=new F,Ll=new yt,Pl=new yt,Il=new yt,oi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),An.subVectors(e,t),r.cross(An);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){An.subVectors(r,t),Wn.subVectors(n,t),El.subVectors(e,t);let a=An.dot(An),o=An.dot(Wn),l=An.dot(El),c=Wn.dot(Wn),h=Wn.dot(El),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ll.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Ll.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ll,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Il,s.z),a}static isFrontFacing(e,t,n,r){return An.subVectors(n,t),Wn.subVectors(e,t),An.cross(Wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),An.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ur.subVectors(r,n),dr.subVectors(s,n),Al.subVectors(e,n);let l=ur.dot(Al),c=dr.dot(Al);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,r);let h=ur.dot(Rl),d=dr.dot(Rl);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ur,a);Cl.subVectors(e,s);let f=ur.dot(Cl),g=dr.dot(Cl);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(dr,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Eh.subVectors(s,r),o=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(Eh,o);let p=1/(m+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=dc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Dl(a,s,e+1/3),this.g=Dl(a,s,e),this.b=Dl(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Qe.workingToColorSpace(Vt.copy(this),e),Math.round(Ye(Vt.r*255,0,255))*65536+Math.round(Ye(Vt.g*255,0,255))*256+Math.round(Ye(Vt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=ln){Qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,r=Vt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ta);let n=ts(si.h,ta.h,t),r=ts(si.s,ta.s,t),s=ts(si.l,ta.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ge;Ge.NAMES=Cu;var Up=0,Fn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Yn,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=ya,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yn&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pi=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xn=Op();function Op(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function kp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),Xn.floatView[0]=i;let e=Xn.uint32View[0],t=e>>23&511;return Xn.baseTable[t]+((e&8388607)>>Xn.shiftTable[t])}function Bp(i){let e=i>>10;return Xn.uint32View[0]=Xn.mantissaTable[Xn.offsetTable[e]+(i&1023)]+Xn.exponentTable[e],Xn.floatView[0]}var ls=class{static toHalfFloat(e){return kp(e)}static fromHalfFloat(e){return Bp(e)}},wt=new F,na=new Ne,zp=0,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var cs=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hs=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=0,pn=new st,Fl=new Nt,pr=new F,on=new hi,Jr=new hi,Ft=new F,Tt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pc(e)?hs:cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(on.min,Jr.min),on.expandByPoint(Ft),Ft.addVectors(on.max,Jr.max),on.expandByPoint(Ft)):(on.expandByPoint(Jr.min),on.expandByPoint(Jr.max))}on.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ft.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Ft.add(pr)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let c=new F,h=new F,d=new F,u=new Ne,f=new Ne,g=new Ne,x=new F,m=new F;function p(P,v,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),o[P].add(x),o[v].add(x),o[y].add(x),l[P].add(m),l[v].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,v=M.length;P<v;++P){let y=M[P],E=y.start,I=y.count;for(let N=E,O=E+I;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new F,b=new F,T=new F,A=new F;function L(P){T.fromBufferAttribute(r,P),A.copy(T);let v=o[P];S.copy(v),S.sub(T.multiplyScalar(T.dot(v))).normalize(),b.crossVectors(A,v);let E=b.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,E)}for(let P=0,v=M.length;P<v;++P){let y=M[P],E=y.start,I=y.count;for(let N=E,O=E+I;N<O;N+=3)L(e.getX(N+0)),L(e.getX(N+1)),L(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ct(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new st,Ri=new di,ia=new ui,Rh=new F,ra=new F,sa=new F,aa=new F,Nl=new F,oa=new F,Ch=new F,la=new F,_t=class extends Nt{constructor(e=new Tt,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Nl.fromBufferAttribute(d,e),a?oa.addScaledVector(Nl,h):oa.addScaledVector(Nl.sub(t),h))}t.add(oa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),Ri.copy(e.ray).recast(e.near),!(ia.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(ia,Rh)===null||Ri.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ah.copy(s).invert(),Ri.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,T=S;b<T;b+=3){let A=o.getX(b),L=o.getX(b+1),P=o.getX(b+2);r=ca(this,p,e,n,c,h,d,A,L,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);r=ca(this,a,e,n,c,h,d,M,S,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,T=S;b<T;b+=3){let A=b,L=b+1,P=b+2;r=ca(this,p,e,n,c,h,d,A,L,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,S=m+1,b=m+2;r=ca(this,a,e,n,c,h,d,M,S,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hp(i,e,t,n,r,s,a,o){let l;if(e.side===qt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===cn,o),l===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ra),i.getVertexPosition(l,sa),i.getVertexPosition(c,aa);let h=Hp(i,e,t,n,ra,sa,aa,Ch);if(h){let d=new F;oi.getBarycoord(Ch,ra,sa,aa,d),r&&(h.uv=oi.getInterpolatedAttribute(r,o,l,c,d,new Ne)),s&&(h.uv1=oi.getInterpolatedAttribute(s,o,l,c,d,new Ne)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};oi.getNormal(ra,sa,aa,u.normal),h.face=u,h.barycoord=d}return h}var wr=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2));function g(x,m,p,M,S,b,T,A,L,P,v){let y=b/L,E=T/P,I=b/2,N=T/2,O=A/2,V=L+1,H=P+1,D=0,B=0,J=new F;for(let ae=0;ae<H;ae++){let le=ae*E-N;for(let Me=0;Me<V;Me++){let Ve=Me*y-I;J[x]=Ve*M,J[m]=le*S,J[p]=O,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),d.push(Me/L),d.push(1-ae/P),D+=1}}for(let ae=0;ae<P;ae++)for(let le=0;le<L;le++){let Me=u+le+V*ae,Ve=u+le+V*(ae+1),je=u+(le+1)+V*(ae+1),qe=u+(le+1)+V*ae;l.push(Me,Ve,qe),l.push(Ve,je,qe),B+=6}o.addGroup(f,B,v),f+=B,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=zi(i[t]);for(let r in n)e[r]=n[r]}return e}function Gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Lu={clone:zi,merge:Gt},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Di=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new F,Lh=new Ne,Ph=new Ne,Jt=class extends Di{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Ph),t.subVectors(Ph,Lh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(es*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,mr=1,Sa=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(fr,mr,e,t);r.layers=this.layers,this.add(r);let s=new Jt(fr,mr,e,t);s.layers=this.layers,this.add(s);let a=new Jt(fr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(fr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Jt(fr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(fr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},us=class extends en{constructor(e=[],t=ki,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wr(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Zn});s.uniforms.tEquirect.value=t;let a=new _t(r,s),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=Qt),new Sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},mn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ds=class extends en{constructor(e=null,t=1,n=1,r,s,a,o,l,c=kt,h=kt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ul=new F,qp=new F,Yp=new Fe,fn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ul.subVectors(n,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yp.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new ui,Zp=new Ne(.5,.5),ha=new F,Er=class{constructor(e=new fn,t=new fn,n=new fn,r=new fn,s=new fn,a=new fn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],S=s[13],b=s[14],T=s[15];if(r[0].setComponents(c-a,f-h,p-g,T-M).normalize(),r[1].setComponents(c+a,f+h,p+g,T+M).normalize(),r[2].setComponents(c+o,f+d,p+x,T+S).normalize(),r[3].setComponents(c-o,f-d,p-x,T-S).normalize(),n)r[4].setComponents(l,u,m,b).normalize(),r[5].setComponents(c-l,f-u,p-m,T-b).normalize();else if(r[4].setComponents(c-l,f-u,p-m,T-b).normalize(),t===Rn)r[5].setComponents(c+l,f+u,p+m,T+b).normalize();else if(t===rs)r[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=Zp.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ha.x=r.normal.x>0?e.max.x:e.min.x,ha.y=r.normal.y>0?e.max.y:e.min.y,ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ta=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ea=new F,Aa=new F,Ih=new st,Qr=new di,ua=new ui,Ol=new F,Dh=new F,Ra=class extends Nt{constructor(e=new Tt,t=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ea.fromBufferAttribute(t,r-1),Aa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ea.distanceTo(Aa);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ua.radius+=s,e.ray.intersectsSphere(ua)===!1)return;Ih.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(Ih);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),S=da(this,e,Qr,l,p,M,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=da(this,e,Qr,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=da(this,e,Qr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=da(this,e,Qr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function da(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Ea.fromBufferAttribute(o,r),Aa.fromBufferAttribute(o,s),t.distanceSqToSegment(Ea,Aa,Ol,Dh)>n)return;Ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:Dh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new F,Nh=new F,ps=class extends Ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fh.fromBufferAttribute(t,r),Nh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fh.distanceTo(Nh);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new st,Wl=new di,pa=new ui,fa=new F,fs=class extends Nt{constructor(e=new Tt,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Uh.copy(r).invert(),Wl.copy(e.ray).applyMatrix4(Uh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);fa.fromBufferAttribute(d,m),Oh(fa,m,l,r,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)fa.fromBufferAttribute(d,g),Oh(fa,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Oh(i,e,t,n,r,s,a){let o=Wl.distanceSqToPoint(i);if(o<t){let l=new F;Wl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ms=class extends en{constructor(e,t,n=xi,r,s,a,o=kt,l=kt,c,h=vr,d=1){if(h!==vr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gs=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ar=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(f,2));function M(){let b=new F,T=new F,A=0,L=(t-e)/n;for(let P=0;P<=s;P++){let v=[],y=P/s,E=y*(t-e)+e;for(let I=0;I<=r;I++){let N=I/r,O=N*l+o,V=Math.sin(O),H=Math.cos(O);T.x=E*V,T.y=-y*n+m,T.z=E*H,d.push(T.x,T.y,T.z),b.set(V,L,H).normalize(),u.push(b.x,b.y,b.z),f.push(N,1-y),v.push(g++)}x.push(v)}for(let P=0;P<r;P++)for(let v=0;v<s;v++){let y=x[v][P],E=x[v+1][P],I=x[v+1][P+1],N=x[v][P+1];(e>0||v!==0)&&(h.push(y,E,N),A+=3),(t>0||v!==s-1)&&(h.push(E,I,N),A+=3)}c.addGroup(p,A,0),p+=A}function S(b){let T=g,A=new Ne,L=new F,P=0,v=b===!0?e:t,y=b===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;let E=g;for(let I=0;I<=r;I++){let O=I/r*l+o,V=Math.cos(O),H=Math.sin(O);L.x=v*H,L.y=m*y,L.z=v*V,d.push(L.x,L.y,L.z),u.push(0,y,0),A.x=V*.5+.5,A.y=H*.5*y+.5,f.push(A.x,A.y),g++}for(let I=0;I<r;I++){let N=T+I,O=E+I;b===!0?h.push(O,O+1,N):h.push(O+1,O,N),P+=3}c.addGroup(p,P,b===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends Ar{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ys=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let S=0;S<c;S++){let b=S*d-s;g.push(b,-M,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+c*p,b=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;f.push(S,b,A),f.push(b,T,A)}this.setIndex(f),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vs=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var La=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ma(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends Ni{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:s=e,o=2*t-n;break;case Vl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,l=2*n-t;break;case Vl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+M*a[c+T]+S*a[l+T]+b*a[d+T];return s}},Da=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Fa=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&jp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ga,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=_a;var fi=class extends hn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=ns;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName="color";var Ua=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="number";var Oa=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rt.slerpFlat(s,0,a,c-o,a,c,l);return s}},_s=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};_s.prototype.ValueTypeName="quaternion";_s.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends hn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=ns;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pu=new Ba,za=class{constructor(e){this.manager=e!==void 0?e:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ms=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new st,kh=new F,Bh=new F,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ui=class extends Di{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends $l{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Va=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mc="\\[\\]\\.:\\/",Kp=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Jp="[^"+mc.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",gc),ef=/(WCOD+)?/.source.replace("WCOD",Jp),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),rf=new RegExp("^"+Qp+ef+tf+nf+"$"),sf=["material","materials","bones","map"],ql=class{constructor(e,t,n){let r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);sf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=ql;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);var Rr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ss=class extends Dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function xc(i,e,t,n){let r=af(n);switch(t){case sc:return i*e;case Ir:return i*e/r.components*r.byteLength;case to:return i*e/r.components*r.byteLength;case oc:return i*e*2/r.components*r.byteLength;case no:return i*e*2/r.components*r.byteLength;case ac:return i*e*3/r.components*r.byteLength;case Ht:return i*e*4/r.components*r.byteLength;case io:return i*e*4/r.components*r.byteLength;case Es:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:case oo:return Math.max(i,16)*Math.max(e,8)/4;case ro:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eo:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(i){switch(i){case Ln:case tc:return{byteLength:1,components:1};case Cr:case nc:case yi:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case xi:case Ja:case vn:return{byteLength:4,components:1};case ic:case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function td(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function lf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,If=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,om=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:cf,alphahash_pars_fragment:hf,alphamap_fragment:uf,alphamap_pars_fragment:df,alphatest_fragment:pf,alphatest_pars_fragment:ff,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:xf,batching_vertex:yf,begin_vertex:vf,beginnormal_vertex:_f,bsdfs:bf,iridescence_fragment:Mf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Tf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Af,color_fragment:Rf,color_pars_fragment:Cf,color_pars_vertex:Lf,color_vertex:Pf,common:If,cube_uv_reflection_fragment:Df,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Nf,displacementmap_vertex:Uf,emissivemap_fragment:Of,emissivemap_pars_fragment:kf,colorspace_fragment:Bf,colorspace_pars_fragment:zf,envmap_fragment:Vf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Gf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:tm,envmap_vertex:$f,fog_vertex:Xf,fog_pars_vertex:qf,fog_fragment:Yf,fog_pars_fragment:Zf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:Qf,lights_pars_begin:em,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:rm,lights_phong_pars_fragment:sm,lights_physical_fragment:am,lights_physical_pars_fragment:om,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:fm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:_m,morphinstance_vertex:bm,morphcolor_vertex:Mm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Tm,normal_fragment_begin:Em,normal_fragment_maps:Am,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Lm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Nm,opaque_fragment:Um,packing:Om,premultiplied_alpha_fragment:km,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:Vm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:$m,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:jm,skinnormal_vertex:Km,specularmap_fragment:Jm,specularmap_pars_fragment:Qm,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:rg,uv_pars_vertex:sg,uv_vertex:ag,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:pg,depth_vert:fg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:yg,equirect_frag:vg,linedashed_vert:_g,linedashed_frag:bg,meshbasic_vert:Mg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Eg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Lg,meshphong_frag:Pg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Fg,meshtoon_frag:Ng,points_vert:Ug,points_frag:Og,shadow_vert:kg,shadow_frag:Bg,sprite_vert:zg,sprite_frag:Vg},he={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},On={basic:{uniforms:Gt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Gt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ge(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Gt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Gt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Gt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ge(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Gt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Gt([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Gt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Gt([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Gt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Gt([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Gt([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Gt([he.lights,he.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};On.physical={uniforms:Gt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Do={r:0,b:0,g:0},Vi=new Cn,Hg=new st;function Gg(i,e,t,n,r,s,a){let o=new Ge(0),l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function x(S){let b=!1,T=g(S);T===null?p(o,l):T&&T.isColor&&(p(T,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){let T=g(b);T&&(T.isCubeTexture||T.mapping===ws)?(h===void 0&&(h=new _t(new wr(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:zi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Vi.copy(b.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Vi)),h.material.toneMapped=Qe.getTransfer(T.colorSpace)!==it,(d!==T||u!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new _t(new ys(2,2),new Xt({name:"BackgroundMaterial",uniforms:zi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(T.colorSpace)!==it,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,b){S.getRGB(Do,fc(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,b,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m,dispose:M}}function Wg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(y,E,I,N,O){let V=!1,H=d(N,I,E);s!==H&&(s=H,c(s.object)),V=f(y,N,I,O),V&&g(y,N,I,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(y,E,I,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,E,I){let N=I.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let V=O[E.id];V===void 0&&(V={},O[E.id]=V);let H=V[N];return H===void 0&&(H=u(l()),V[N]=H),H}function u(y){let E=[],I=[],N=[];for(let O=0;O<t;O++)E[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,E,I,N){let O=s.attributes,V=E.attributes,H=0,D=I.getAttributes();for(let B in D)if(D[B].location>=0){let ae=O[B],le=V[B];if(le===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),ae===void 0||ae.attribute!==le||le&&ae.data!==le.data)return!0;H++}return s.attributesNum!==H||s.index!==N}function g(y,E,I,N){let O={},V=E.attributes,H=0,D=I.getAttributes();for(let B in D)if(D[B].location>=0){let ae=V[B];ae===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor));let le={};le.attribute=ae,ae&&ae.data&&(le.data=ae.data),O[B]=le,H++}s.attributes=O,s.attributesNum=H,s.index=N}function x(){let y=s.newAttributes;for(let E=0,I=y.length;E<I;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){let I=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;I[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),O[y]!==E&&(i.vertexAttribDivisor(y,E),O[y]=E)}function M(){let y=s.newAttributes,E=s.enabledAttributes;for(let I=0,N=E.length;I<N;I++)E[I]!==y[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function S(y,E,I,N,O,V,H){H===!0?i.vertexAttribIPointer(y,E,I,O,V):i.vertexAttribPointer(y,E,I,N,O,V)}function b(y,E,I,N){x();let O=N.attributes,V=I.getAttributes(),H=E.defaultAttributeValues;for(let D in V){let B=V[D];if(B.location>=0){let J=O[D];if(J===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let ae=J.normalized,le=J.itemSize,Me=e.get(J);if(Me===void 0)continue;let Ve=Me.buffer,je=Me.type,qe=Me.bytesPerElement,G=je===i.INT||je===i.UNSIGNED_INT||J.gpuType===Ja;if(J.isInterleavedBufferAttribute){let Y=J.data,$=Y.stride,ee=J.offset;if(Y.isInstancedInterleavedBuffer){for(let te=0;te<B.locationSize;te++)p(B.location+te,Y.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<B.locationSize;te++)m(B.location+te);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let te=0;te<B.locationSize;te++)S(B.location+te,le/B.locationSize,je,ae,$*qe,(ee+le/B.locationSize*te)*qe,G)}else{if(J.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)p(B.location+Y,J.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<B.locationSize;Y++)m(B.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Y=0;Y<B.locationSize;Y++)S(B.location+Y,le/B.locationSize,je,ae,le*qe,le/B.locationSize*Y*qe,G)}}else if(H!==void 0){let ae=H[D];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(B.location,ae);break;case 3:i.vertexAttrib3fv(B.location,ae);break;case 4:i.vertexAttrib4fv(B.location,ae);break;default:i.vertexAttrib1fv(B.location,ae)}}}}M()}function T(){P();for(let y in n){let E=n[y];for(let I in E){let N=E[I];for(let O in N)h(N[O].object),delete N[O];delete E[I]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let I in E){let N=E[I];for(let O in N)h(N[O].object),delete N[O];delete E[I]}delete n[y.id]}function L(y){for(let E in n){let I=n[E];if(I[y.id]===void 0)continue;let N=I[y.id];for(let O in N)h(N[O].object),delete N[O];delete I[y.id]}}function P(){v(),a=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function $g(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==Ht&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let P=L===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ln&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==vn&&!P)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:T,maxSamples:A}}function qg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new fn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||r;return r=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,S=M*4,b=p.clippingState||null;l.value=b,b=h(g,u,S,f);for(let T=0;T!==S;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,b=f;S!==x;++S,b+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Yg(i){let e=new WeakMap;function t(a,o){return o===Za?a.mapping=ki:o===ja&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===ja)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Nr=4,Iu=[.125,.215,.35,.446,.526,.582],Wi=20,yc=new Ui,Du=new Ge,vc=null,_c=0,bc=0,Mc=!1,Gi=(1+Math.sqrt(5))/2,Fr=1/Gi,Fu=[new F(-Gi,Fr,0),new F(Gi,Fr,0),new F(-Fr,0,Gi),new F(Fr,0,Gi),new F(0,Gi,-Fr),new F(0,Gi,Fr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Zg=new F,Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Zg}=s;vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,_c,bc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:yi,format:Ht,colorSpace:Ii,depthBuffer:!1},r=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(s)),this._blurMaterial=Kg(s,e,t)}return r}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,yc)}_sceneToCubeUV(e,t,n,r,s){let l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Du),d.toneMapping=jn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let x=new pi({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),m=new _t(new wr,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Du),p=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));let T=this._cubeSize;Fo(r,b*T,S>2?T:0,T,T),d.setRenderTarget(r),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ki||e.mapping===Bi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Fo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fu[(r-s-1)%Fu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new _t(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Wi;m>Wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let p=[],M=0;for(let L=0;L<Wi;++L){let P=L/x,v=Math.exp(-P*P/2);p.push(v),L===0?M+=v:L<m&&(M+=2*v)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let b=this._sizeLods[r],T=3*b*(r>S-Nr?r-S+Nr:0),A=4*(this._cubeSize-b);Fo(t,T,A,3*b,2*b),l.setRenderTarget(t),l.render(d,yc)}};function jg(i){let e=[],t=[],n=[],r=i,s=i-Nr+1+Iu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Nr?l=Iu[a-i+Nr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),S=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let L=A%3*2/3-1,P=A>2?0:-1,v=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];M.set(v,x*g*A),S.set(u,m*g*A);let y=[A,A,A,A,A,A];b.set(y,p*g*A)}let T=new Tt;T.setAttribute("position",new ct(M,x)),T.setAttribute("uv",new ct(S,m)),T.setAttribute("faceIndex",new ct(b,p)),e.push(T),r>Nr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nu(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kg(i,e,t){let n=new Float32Array(Wi),r=new F(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Uu(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ou(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function Jg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Za||l===ja,h=l===ki||l===Bi;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Uo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Uo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Qg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ex(i,e,t,n){let r={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let S=0,b=M.length;S<b;S+=3){let T=M[S+0],A=M[S+1],L=M[S+2];u.push(T,A,A,L,L,T)}}else if(g!==void 0){let M=g.array;x=g.version;for(let S=0,b=M.length/3-1;S<b;S+=3){let T=S+0,A=S+1,L=S+2;u.push(T,A,A,L,L,T)}}else return;let m=new(pc(u)?hs:cs)(u,1);m.version=x;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function tx(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ix(i,e,t){let n=new WeakMap,r=new yt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let v=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*T*4*d),L=new as(A,b,T,d);L.type=vn,L.needsUpdate=!0;let P=S*4;for(let y=0;y<d;y++){let E=m[y],I=p[y],N=M[y],O=b*T*4*y;for(let V=0;V<E.count;V++){let H=V*P;f===!0&&(r.fromBufferAttribute(E,V),A[O+H+0]=r.x,A[O+H+1]=r.y,A[O+H+2]=r.z,A[O+H+3]=0),g===!0&&(r.fromBufferAttribute(I,V),A[O+H+4]=r.x,A[O+H+5]=r.y,A[O+H+6]=r.z,A[O+H+7]=0),x===!0&&(r.fromBufferAttribute(N,V),A[O+H+8]=r.x,A[O+H+9]=r.y,A[O+H+10]=r.z,A[O+H+11]=N.itemSize===4?r.w:1)}}u={count:d,texture:L,size:new Ne(b,T)},n.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function rx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var nd=new en,ku=new ms(1,1),id=new as,rd=new Sr,sd=new us,Bu=[],zu=[],Vu=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);function Or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Bu[r];if(s===void 0&&(s=new Float32Array(r),Bu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Gu.set(n),i.uniformMatrix2fv(this.addr,!1,Gu),Lt(t,n)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Lt(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),Lt(t,n)}}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function _x(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=cc,s=ku):s=nd,t.setTexture2D(e||s,r)}function bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||rd,r)}function Mx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||sd,r)}function Sx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||id,r)}function wx(i){switch(i){case 5126:return sx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return fx;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return yx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function Ex(i,e){let t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function Rx(i,e){let t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function Cx(i,e){let t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lx(i,e){let t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Px(i,e){let t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ix(i,e){i.uniform1iv(this.addr,e)}function Dx(i,e){i.uniform2iv(this.addr,e)}function Fx(i,e){i.uniform3iv(this.addr,e)}function Nx(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Ox(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function zx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||nd,s[a])}function Vx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rd,s[a])}function Hx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||sd,s[a])}function Gx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||id,s[a])}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ex;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Lx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Fx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Ox;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}},Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function $x(i,e,t){let n=i.name,r=n.length;for(Sc.lastIndex=0;;){let s=Sc.exec(n),a=Sc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Wu(t,c===void 0?new wc(o,i,e):new Tc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ec(o),Wu(t,d)),t=d}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);$x(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xx=37297,qx=0;function Yx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xu=new Fe;function Zx(i){Qe._getMatrix(Xu,Qe.workingColorSpace,i);let e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case is:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Yx(i.getShaderSource(e),o)}else return s}function jx(i,e){let t=Zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kx(i,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case du:t="ACESFilmic";break;case fu:t="AgX";break;case mu:t="Neutral";break;case pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new F;function Jx(){Qe.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function e0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ls(i){return i!==""}function Yu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(n0,r0)}var i0=new Map;function r0(i,e){let t=We[e];if(t===void 0){let n=i0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(s0,a0)}function a0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function o0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function l0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Bi:e="ENVMAP_TYPE_CUBE";break;case ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function h0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function u0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=o0(t),c=l0(t),h=c0(t),d=h0(t),u=u0(t),f=Qx(t),g=e0(s),x=r.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?We.tonemapping_pars_fragment:"",t.toneMapping!==jn?Kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Ac(a),a=Yu(a,t),a=Zu(a,t),o=Ac(o),o=Yu(o,t),o=Zu(o,t),a=ju(a),o=ju(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+a,b=M+p+o,T=$u(r,r.VERTEX_SHADER,S),A=$u(r,r.FRAGMENT_SHADER,b);r.attachShader(x,T),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(E){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(T)||"",O=r.getShaderInfoLog(A)||"",V=I.trim(),H=N.trim(),D=O.trim(),B=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,A);else{let ae=qu(r,T,"vertex"),le=qu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+ae+`
`+le)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||D==="")&&(J=!1);J&&(E.diagnostics={runnable:B,programLog:V,vertexShader:{log:H,prefix:m},fragmentShader:{log:D,prefix:p}})}r.deleteShader(T),r.deleteShader(A),P=new Ur(r,x),v=t0(r,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Xx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var p0=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=p0++,this.code=e,this.usedTimes=0}};function f0(i,e,t,n,r,s,a){let o=new os,l=new Rc,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,E,I,N){let O=I.fog,V=N.geometry,H=v.isMeshStandardMaterial?I.environment:null,D=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),B=D&&D.mapping===ws?D.image.height:null,J=g[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,le=ae!==void 0?ae.length:0,Me=0;V.morphAttributes.position!==void 0&&(Me=1),V.morphAttributes.normal!==void 0&&(Me=2),V.morphAttributes.color!==void 0&&(Me=3);let Ve,je,qe,G;if(J){let nt=On[J];Ve=nt.vertexShader,je=nt.fragmentShader}else Ve=v.vertexShader,je=v.fragmentShader,l.update(v),qe=l.getVertexShaderID(v),G=l.getFragmentShaderID(v);let Y=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ee=N.isInstancedMesh===!0,te=N.isBatchedMesh===!0,ve=!!v.map,Ze=!!v.matcap,C=!!D,et=!!v.aoMap,Pe=!!v.lightMap,Ee=!!v.bumpMap,me=!!v.normalMap,pt=!!v.displacementMap,_e=!!v.emissiveMap,He=!!v.metalnessMap,Dt=!!v.roughnessMap,bt=v.anisotropy>0,R=v.clearcoat>0,_=v.dispersion>0,W=v.iridescence>0,j=v.sheen>0,Q=v.transmission>0,Z=bt&&!!v.anisotropyMap,Te=R&&!!v.clearcoatMap,oe=R&&!!v.clearcoatNormalMap,be=R&&!!v.clearcoatRoughnessMap,Se=W&&!!v.iridescenceMap,re=W&&!!v.iridescenceThicknessMap,pe=j&&!!v.sheenColorMap,Ie=j&&!!v.sheenRoughnessMap,we=!!v.specularMap,ue=!!v.specularColorMap,ze=!!v.specularIntensityMap,U=Q&&!!v.transmissionMap,se=Q&&!!v.thicknessMap,ce=!!v.gradientMap,ge=!!v.alphaMap,ne=v.alphaTest>0,K=!!v.alphaHash,ye=!!v.extensions,Ue=jn;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let lt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:je,defines:v.defines,customVertexShaderID:qe,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:te,batchingColor:te&&N._colorsTexture!==null,instancing:ee,instancingColor:ee&&N.instanceColor!==null,instancingMorph:ee&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ii,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:Ze,envMap:C,envMapMode:C&&D.mapping,envMapCubeUVHeight:B,aoMap:et,lightMap:Pe,bumpMap:Ee,normalMap:me,displacementMap:u&&pt,emissiveMap:_e,normalMapObjectSpace:me&&v.normalMapType===vu,normalMapTangentSpace:me&&v.normalMapType===lc,metalnessMap:He,roughnessMap:Dt,anisotropy:bt,anisotropyMap:Z,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:_,iridescence:W,iridescenceMap:Se,iridescenceThicknessMap:re,sheen:j,sheenColorMap:pe,sheenRoughnessMap:Ie,specularMap:we,specularColorMap:ue,specularIntensityMap:ze,transmission:Q,transmissionMap:U,thicknessMap:se,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Yn&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:ne,alphaHash:K,combine:v.combine,mapUv:ve&&x(v.map.channel),aoMapUv:et&&x(v.aoMap.channel),lightMapUv:Pe&&x(v.lightMap.channel),bumpMapUv:Ee&&x(v.bumpMap.channel),normalMapUv:me&&x(v.normalMap.channel),displacementMapUv:pt&&x(v.displacementMap.channel),emissiveMapUv:_e&&x(v.emissiveMap.channel),metalnessMapUv:He&&x(v.metalnessMap.channel),roughnessMapUv:Dt&&x(v.roughnessMap.channel),anisotropyMapUv:Z&&x(v.anisotropyMap.channel),clearcoatMapUv:Te&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(v.sheenRoughnessMap.channel),specularMapUv:we&&x(v.specularMap.channel),specularColorMapUv:ue&&x(v.specularColorMap.channel),specularIntensityMapUv:ze&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:se&&x(v.thicknessMap.channel),alphaMapUv:ge&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ve||ge),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yn,flipSided:v.side===qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)y.push(E),y.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(M(y,v),S(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function b(v){let y=g[v.type],E;if(y){let I=On[y];E=Lu.clone(I.uniforms)}else E=v.uniforms;return E}function T(v,y){let E;for(let I=0,N=h.length;I<N;I++){let O=h[I];if(O.cacheKey===y){E=O,++E.usedTimes;break}}return E===void 0&&(E=new d0(i,y,v,s),h.push(E)),E}function A(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function L(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:P}}function m0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,u,f,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||g0),n.length>1&&n.sort(u||Ju),r.length>1&&r.sort(u||Ju)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function x0(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Qu,i.set(n,[a])):r>=s.length?(a=new Qu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ge};break;case"SpotLight":t={position:new F,direction:new F,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _0=0;function b0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M0(i){let e=new y0,t=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new st,a=new st;function o(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,S=0,b=0,T=0,A=0,L=0;c.sort(b0);for(let v=0,y=c.length;v<y;v++){let E=c[v],I=E.color,N=E.intensity,O=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*N,d+=I.g*N,u+=I.b*N;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],N);L++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,B=t.get(E);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=E.shadow.matrix,M++}n.directional[f]=H,f++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(I).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[x]=H;let D=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,D.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[x]=D.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=V,b++}x++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(I).multiplyScalar(N),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=H,m++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let D=E.shadow,B=t.get(E);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=E.shadow.matrix,S++}n.point[g]=H,g++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(N),H.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==b||P.numSpotMaps!==T||P.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=b,P.numSpotMaps=T,P.numLightProbes=L,n.version=_0++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let S=c[p];if(S.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(S.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ed(i){let e=new M0(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function S0(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ed(i),e.set(r,[o])):s>=a.length?(o=new ed(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function E0(i,e,t){let n=new Er,r=new Ne,s=new Ne,a=new yt,o=new La({depthPacking:yu}),l=new Pa,c={},h=t.maxTextureSize,d={[cn]:qt,[qt]:cn,[yn]:yn},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(A,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Zn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==Nn&&this.type===Nn,O=p===Nn&&this.type!==Nn;for(let V=0,H=A.length;V<H;V++){let D=A[V],B=D.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let J=B.getFrameExtents();if(r.multiply(J),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,B.mapSize.y=s.y)),B.map===null||N===!0||O===!0){let le=this.type!==Nn?{minFilter:kt,magFilter:kt}:{};B.map!==null&&B.map.dispose(),B.map=new gn(r.x,r.y,le),B.map.texture.name=D.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ae=B.getViewportCount();for(let le=0;le<ae;le++){let Me=B.getViewport(le);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),I.viewport(a),B.updateMatrices(D,le),n=B.getFrustum(),b(L,P,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===Nn&&M(B,P),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,E)};function M(A,L){let P=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(L,null,P,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(L,null,P,f,x,null)}function S(A,L,P,v){let y=null,E=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)y=E;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let I=y.uuid,N=L.uuid,O=c[I];O===void 0&&(O={},c[I]=O);let V=O[N];V===void 0&&(V=y.clone(),O[N]=V,L.addEventListener("dispose",T)),y=V}if(y.visible=L.visible,y.wireframe=L.wireframe,v===Nn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:d[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=P}return y}function b(A,L,P,v,y){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let N=e.update(A),O=A.material;if(Array.isArray(O)){let V=N.groups;for(let H=0,D=V.length;H<D;H++){let B=V[H],J=O[B.materialIndex];if(J&&J.visible){let ae=S(A,J,v,y);A.onBeforeShadow(i,A,L,P,N,ae,B),i.renderBufferDirect(P,null,N,ae,A,B),A.onAfterShadow(i,A,L,P,N,ae,B)}}}else if(O.visible){let V=S(A,O,v,y);A.onBeforeShadow(i,A,L,P,N,V,null),i.renderBufferDirect(P,null,N,V,A,null),A.onAfterShadow(i,A,L,P,N,V,null)}}let I=A.children;for(let N=0,O=I.length;N<O;N++)b(I[N],L,P,v,y)}function T(A){A.target.removeEventListener("dispose",T);for(let P in c){let v=c[P],y=A.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var A0={[Ha]:Ga,[Wa]:qa,[$a]:Ya,[Pi]:Xa,[Ga]:Ha,[qa]:Wa,[Ya]:$a,[Xa]:Pi};function R0(i,e){function t(){let U=!1,se=new yt,ce=null,ge=new yt(0,0,0,0);return{setMask:function(ne){ce!==ne&&!U&&(i.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){U=ne},setClear:function(ne,K,ye,Ue,lt){lt===!0&&(ne*=Ue,K*=Ue,ye*=Ue),se.set(ne,K,ye,Ue),ge.equals(se)===!1&&(i.clearColor(ne,K,ye,Ue),ge.copy(se))},reset:function(){U=!1,ce=null,ge.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,ce=null,ge=null,ne=null;return{setReversed:function(K){if(se!==K){let ye=e.get("EXT_clip_control");K?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=K;let Ue=ne;ne=null,this.setClear(Ue)}},getReversed:function(){return se},setTest:function(K){K?Y(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(K){ce!==K&&!U&&(i.depthMask(K),ce=K)},setFunc:function(K){if(se&&(K=A0[K]),ge!==K){switch(K){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=K}},setLocked:function(K){U=K},setClear:function(K){ne!==K&&(se&&(K=1-K),i.clearDepth(K),ne=K)},reset:function(){U=!1,ce=null,ge=null,ne=null,se=!1}}}function r(){let U=!1,se=null,ce=null,ge=null,ne=null,K=null,ye=null,Ue=null,lt=null;return{setTest:function(nt){U||(nt?Y(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(nt){se!==nt&&!U&&(i.stencilMask(nt),se=nt)},setFunc:function(nt,zn,In){(ce!==nt||ge!==zn||ne!==In)&&(i.stencilFunc(nt,zn,In),ce=nt,ge=zn,ne=In)},setOp:function(nt,zn,In){(K!==nt||ye!==zn||Ue!==In)&&(i.stencilOp(nt,zn,In),K=nt,ye=zn,Ue=In)},setLocked:function(nt){U=nt},setClear:function(nt){lt!==nt&&(i.clearStencil(nt),lt=nt)},reset:function(){U=!1,se=null,ce=null,ge=null,ne=null,K=null,ye=null,Ue=null,lt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,b=null,T=null,A=null,L=new Ge(0,0,0),P=0,v=!1,y=null,E=null,I=null,N=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,D=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=D>=2);let J=null,ae={},le=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Ve=new yt().fromArray(le),je=new yt().fromArray(Me);function qe(U,se,ce,ge){let ne=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<ce;ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(se+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return K}let G={};G[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Pi),Ee(!1),me(Yl),Y(i.CULL_FACE),et(Zn);function Y(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function $(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ee(U,se){return d[U]!==se?(i.bindFramebuffer(U,se),d[U]=se,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function te(U,se){let ce=f,ge=!1;if(U){ce=u.get(se),ce===void 0&&(ce=[],u.set(se,ce));let ne=U.textures;if(ce.length!==ne.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let K=0,ye=ne.length;K<ye;K++)ce[K]=i.COLOR_ATTACHMENT0+K;ce.length=ne.length,ge=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ce)}function ve(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Ze={[ci]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ze[Xh]=i.MIN,Ze[qh]=i.MAX;let C={[Yh]:i.ZERO,[Zh]:i.ONE,[jh]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[ru]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,se,ce,ge,ne,K,ye,Ue,lt,nt){if(U===Zn){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),U!==Gh){if(U!==m||nt!==v){if((p!==ci||b!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,b=ci),nt)switch(U){case Yn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,T=null,A=null,L.set(0,0,0),P=0,m=U,v=nt}return}ne=ne||se,K=K||ce,ye=ye||ge,(se!==p||ne!==b)&&(i.blendEquationSeparate(Ze[se],Ze[ne]),p=se,b=ne),(ce!==M||ge!==S||K!==T||ye!==A)&&(i.blendFuncSeparate(C[ce],C[ge],C[K],C[ye]),M=ce,S=ge,T=K,A=ye),(Ue.equals(L)===!1||lt!==P)&&(i.blendColor(Ue.r,Ue.g,Ue.b,lt),L.copy(Ue),P=lt),m=U,v=!1}function Pe(U,se){U.side===yn?$(i.CULL_FACE):Y(i.CULL_FACE);let ce=U.side===qt;se&&(ce=!ce),Ee(ce),U.blending===Yn&&U.transparent===!1?et(Zn):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function me(U){U!==zh?(Y(i.CULL_FACE),U!==E&&(U===Yl?i.cullFace(i.BACK):U===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),E=U}function pt(U){U!==I&&(H&&i.lineWidth(U),I=U)}function _e(U,se,ce){U?(Y(i.POLYGON_OFFSET_FILL),(N!==se||O!==ce)&&(i.polygonOffset(se,ce),N=se,O=ce)):$(i.POLYGON_OFFSET_FILL)}function He(U){U?Y(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Dt(U){U===void 0&&(U=i.TEXTURE0+V-1),J!==U&&(i.activeTexture(U),J=U)}function bt(U,se,ce){ce===void 0&&(J===null?ce=i.TEXTURE0+V-1:ce=J);let ge=ae[ce];ge===void 0&&(ge={type:void 0,texture:void 0},ae[ce]=ge),(ge.type!==U||ge.texture!==se)&&(J!==ce&&(i.activeTexture(ce),J=ce),i.bindTexture(U,se||G[U]),ge.type=U,ge.texture=se)}function R(){let U=ae[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(U){Ve.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ve.copy(U))}function Ie(U){je.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),je.copy(U))}function we(U,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let ge=ce.get(U);ge===void 0&&(ge=i.getUniformBlockIndex(se,U.name),ce.set(U,ge))}function ue(U,se){let ge=c.get(se).get(U);l.get(se)!==ge&&(i.uniformBlockBinding(se,ge,U.__bindingPointIndex),l.set(se,ge))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ae={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,b=null,T=null,A=null,L=new Ge(0,0,0),P=0,v=!1,y=null,E=null,I=null,N=null,O=null,Ve.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Y,disable:$,bindFramebuffer:ee,drawBuffers:te,useProgram:ve,setBlending:et,setMaterial:Pe,setFlipSided:Ee,setCullFace:me,setLineWidth:pt,setPolygonOffset:_e,setScissorTest:He,activeTexture:Dt,bindTexture:bt,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:W,texImage2D:Se,texImage3D:re,updateUBOMapping:we,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:be,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Te,scissor:pe,viewport:Ie,reset:ze}}function C0(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return f?new OffscreenCanvas(R,_):ss("canvas")}function x(R,_,W){let j=1,Q=bt(R);if((Q.width>W||Q.height>W)&&(j=W/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(j*Q.width),Te=Math.floor(j*Q.height);d===void 0&&(d=g(Z,Te));let oe=_?g(Z,Te):d;return oe.width=Z,oe.height=Te,oe.getContext("2d").drawImage(R,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Te+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,_,W,j,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=_;if(_===i.RED&&(W===i.FLOAT&&(Z=i.R32F),W===i.HALF_FLOAT&&(Z=i.R16F),W===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.R8UI),W===i.UNSIGNED_SHORT&&(Z=i.R16UI),W===i.UNSIGNED_INT&&(Z=i.R32UI),W===i.BYTE&&(Z=i.R8I),W===i.SHORT&&(Z=i.R16I),W===i.INT&&(Z=i.R32I)),_===i.RG&&(W===i.FLOAT&&(Z=i.RG32F),W===i.HALF_FLOAT&&(Z=i.RG16F),W===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RG8UI),W===i.UNSIGNED_SHORT&&(Z=i.RG16UI),W===i.UNSIGNED_INT&&(Z=i.RG32UI),W===i.BYTE&&(Z=i.RG8I),W===i.SHORT&&(Z=i.RG16I),W===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),W===i.UNSIGNED_INT&&(Z=i.RGB32UI),W===i.BYTE&&(Z=i.RGB8I),W===i.SHORT&&(Z=i.RGB16I),W===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),W===i.UNSIGNED_INT&&(Z=i.RGBA32UI),W===i.BYTE&&(Z=i.RGBA8I),W===i.SHORT&&(Z=i.RGBA16I),W===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),_===i.RGBA){let Te=Q?is:Qe.getTransfer(j);W===i.FLOAT&&(Z=i.RGBA32F),W===i.HALF_FLOAT&&(Z=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Z=Te===it?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(R,_){let W;return R?_===null||_===xi||_===Lr?W=i.DEPTH24_STENCIL8:_===vn?W=i.DEPTH32F_STENCIL8:_===Cr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xi||_===Lr?W=i.DEPTH_COMPONENT24:_===vn?W=i.DEPTH_COMPONENT32F:_===Cr&&(W=i.DEPTH_COMPONENT16),W}function T(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==kt&&R.minFilter!==Qt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function A(R){let _=R.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function L(R){let _=R.target;_.removeEventListener("dispose",L),y(_)}function P(R){let _=n.get(R);if(_.__webglInit===void 0)return;let W=R.source,j=u.get(W);if(j){let Q=j[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&v(R),Object.keys(j).length===0&&u.delete(W)}n.remove(R)}function v(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let W=R.source,j=u.get(W);delete j[_.__cacheKey],a.memory.textures--}function y(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let Q=0;Q<_.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let W=R.textures;for(let j=0,Q=W.length;j<Q;j++){let Z=n.get(W[j]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(W[j])}n.remove(R)}let E=0;function I(){E=0}function N(){let R=E;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),E+=1,R}function O(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function V(R,_){let W=n.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,R,_);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function H(R,_){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){G(W,R,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function D(R,_){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){G(W,R,_);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function B(R,_){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Y(W,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let J={[yr]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},ae={[kt]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},le={[_u]:i.NEVER,[Eu]:i.ALWAYS,[bu]:i.LESS,[cc]:i.LEQUAL,[Mu]:i.EQUAL,[Tu]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function Me(R,_){if(_.type===vn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Qt||_.magFilter===Ka||_.magFilter===Ts||_.magFilter===Un||_.minFilter===Qt||_.minFilter===Ka||_.minFilter===Ts||_.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ae[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ae[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===kt||_.minFilter!==Ts&&_.minFilter!==Un||_.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(R,_){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",A));let j=_.source,Q=u.get(j);Q===void 0&&(Q={},u.set(j,Q));let Z=O(_);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[Z].usedTimes++;let Te=Q[R.__cacheKey];Te!==void 0&&(Q[R.__cacheKey].usedTimes--,Te.usedTimes===0&&v(_)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return W}function je(R,_,W){return Math.floor(Math.floor(R/W)/_)}function qe(R,_,W,j){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,W,j,_.data);else{Z.sort((re,pe)=>re.start-pe.start);let Te=0;for(let re=1;re<Z.length;re++){let pe=Z[Te],Ie=Z[re],we=pe.start+pe.count,ue=je(Ie.start,_.width,4),ze=je(pe.start,_.width,4);Ie.start<=we+1&&ue===ze&&je(Ie.start+Ie.count-1,_.width,4)===ue?pe.count=Math.max(pe.count,Ie.start+Ie.count-pe.start):(++Te,Z[Te]=Ie)}Z.length=Te+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let re=0,pe=Z.length;re<pe;re++){let Ie=Z[re],we=Math.floor(Ie.start/4),ue=Math.ceil(Ie.count/4),ze=we%_.width,U=Math.floor(we/_.width),se=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,ze,U,se,ce,W,j,_.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function G(R,_,W){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let Q=Ve(R,_),Z=_.source;t.bindTexture(j,R.__webglTexture,i.TEXTURE0+W);let Te=n.get(Z);if(Z.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+W);let oe=Qe.getPrimaries(Qe.workingColorSpace),be=_.colorSpace===Kn?null:Qe.getPrimaries(_.colorSpace),Se=_.colorSpace===Kn||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let re=x(_.image,!1,r.maxTextureSize);re=Dt(_,re);let pe=s.convert(_.format,_.colorSpace),Ie=s.convert(_.type),we=S(_.internalFormat,pe,Ie,_.colorSpace,_.isVideoTexture);Me(j,_);let ue,ze=_.mipmaps,U=_.isVideoTexture!==!0,se=Te.__version===void 0||Q===!0,ce=Z.dataReady,ge=T(_,re);if(_.isDepthTexture)we=b(_.format===Pr,_.type),se&&(U?t.texStorage2D(i.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,pe,Ie,null));else if(_.isDataTexture)if(ze.length>0){U&&se&&t.texStorage2D(i.TEXTURE_2D,ge,we,ze[0].width,ze[0].height);for(let ne=0,K=ze.length;ne<K;ne++)ue=ze[ne],U?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,Ie,ue.data):t.texImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,pe,Ie,ue.data);_.generateMipmaps=!1}else U?(se&&t.texStorage2D(i.TEXTURE_2D,ge,we,re.width,re.height),ce&&qe(_,re,pe,Ie)):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,pe,Ie,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,we,ze[0].width,ze[0].height,re.depth);for(let ne=0,K=ze.length;ne<K;ne++)if(ue=ze[ne],_.format!==Ht)if(pe!==null)if(U){if(ce)if(_.layerUpdates.size>0){let ye=xc(ue.width,ue.height,_.format,_.type);for(let Ue of _.layerUpdates){let lt=ue.data.subarray(Ue*ye/ue.data.BYTES_PER_ELEMENT,(Ue+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ue,ue.width,ue.height,1,pe,lt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,re.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,we,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,re.depth,pe,Ie,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,we,ue.width,ue.height,re.depth,0,pe,Ie,ue.data)}else{U&&se&&t.texStorage2D(i.TEXTURE_2D,ge,we,ze[0].width,ze[0].height);for(let ne=0,K=ze.length;ne<K;ne++)ue=ze[ne],_.format!==Ht?pe!==null?U?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,pe,Ie,ue.data):t.texImage2D(i.TEXTURE_2D,ne,we,ue.width,ue.height,0,pe,Ie,ue.data)}else if(_.isDataArrayTexture)if(U){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,we,re.width,re.height,re.depth),ce)if(_.layerUpdates.size>0){let ne=xc(re.width,re.height,_.format,_.type);for(let K of _.layerUpdates){let ye=re.data.subarray(K*ne/re.data.BYTES_PER_ELEMENT,(K+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,pe,Ie,ye)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Ie,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,pe,Ie,re.data);else if(_.isData3DTexture)U?(se&&t.texStorage3D(i.TEXTURE_3D,ge,we,re.width,re.height,re.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Ie,re.data)):t.texImage3D(i.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,pe,Ie,re.data);else if(_.isFramebufferTexture){if(se)if(U)t.texStorage2D(i.TEXTURE_2D,ge,we,re.width,re.height);else{let ne=re.width,K=re.height;for(let ye=0;ye<ge;ye++)t.texImage2D(i.TEXTURE_2D,ye,we,ne,K,0,pe,Ie,null),ne>>=1,K>>=1}}else if(ze.length>0){if(U&&se){let ne=bt(ze[0]);t.texStorage2D(i.TEXTURE_2D,ge,we,ne.width,ne.height)}for(let ne=0,K=ze.length;ne<K;ne++)ue=ze[ne],U?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe,Ie,ue):t.texImage2D(i.TEXTURE_2D,ne,we,pe,Ie,ue);_.generateMipmaps=!1}else if(U){if(se){let ne=bt(re);t.texStorage2D(i.TEXTURE_2D,ge,we,ne.width,ne.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ie,re)}else t.texImage2D(i.TEXTURE_2D,0,we,pe,Ie,re);m(_)&&p(j),Te.__version=Z.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Y(R,_,W){if(_.image.length!==6)return;let j=Ve(R,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let Z=n.get(Q);if(Q.version!==Z.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let Te=Qe.getPrimaries(Qe.workingColorSpace),oe=_.colorSpace===Kn?null:Qe.getPrimaries(_.colorSpace),be=_.colorSpace===Kn||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let K=0;K<6;K++)!Se&&!re?pe[K]=x(_.image[K],!0,r.maxCubemapSize):pe[K]=re?_.image[K].image:_.image[K],pe[K]=Dt(_,pe[K]);let Ie=pe[0],we=s.convert(_.format,_.colorSpace),ue=s.convert(_.type),ze=S(_.internalFormat,we,ue,_.colorSpace),U=_.isVideoTexture!==!0,se=Z.__version===void 0||j===!0,ce=Q.dataReady,ge=T(_,Ie);Me(i.TEXTURE_CUBE_MAP,_);let ne;if(Se){U&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ze,Ie.width,Ie.height);for(let K=0;K<6;K++){ne=pe[K].mipmaps;for(let ye=0;ye<ne.length;ye++){let Ue=ne[ye];_.format!==Ht?we!==null?U?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,Ue.width,Ue.height,we,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,Ue.width,Ue.height,we,ue,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ze,Ue.width,Ue.height,0,we,ue,Ue.data)}}}else{if(ne=_.mipmaps,U&&se){ne.length>0&&ge++;let K=bt(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ze,K.width,K.height)}for(let K=0;K<6;K++)if(re){U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pe[K].width,pe[K].height,we,ue,pe[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,pe[K].width,pe[K].height,0,we,ue,pe[K].data);for(let ye=0;ye<ne.length;ye++){let lt=ne[ye].image[K].image;U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,lt.width,lt.height,we,ue,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ze,lt.width,lt.height,0,we,ue,lt.data)}}else{U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we,ue,pe[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,we,ue,pe[K]);for(let ye=0;ye<ne.length;ye++){let Ue=ne[ye];U?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,we,ue,Ue.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ze,we,ue,Ue.image[K])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function $(R,_,W,j,Q,Z){let Te=s.convert(W.format,W.colorSpace),oe=s.convert(W.type),be=S(W.internalFormat,Te,oe,W.colorSpace),Se=n.get(_),re=n.get(W);if(re.__renderTarget=_,!Se.__hasExternalTextures){let pe=Math.max(1,_.width>>Z),Ie=Math.max(1,_.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,be,pe,Ie,_.depth,0,Te,oe,null):t.texImage2D(Q,Z,be,pe,Ie,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,re.__webglTexture,0,pt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let j=_.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Z=b(_.stencilBuffer,Q),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=pt(_);_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Z,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let j=_.textures;for(let Q=0;Q<j.length;Q++){let Z=j[Q],Te=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),be=S(Z.internalFormat,Te,oe,Z.colorSpace),Se=pt(_);W&&_e(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,be,_.width,_.height):_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let Q=j.__webglTexture,Z=pt(_);if(_.depthTexture.format===vr)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Pr)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ve(R){let _=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=j}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?te(_.__webglFramebuffer[0],R):te(_.__webglFramebuffer,R)}else if(W){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),ee(_.__webglDepthbuffer[j],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ee(_.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(R,_,W){let j=n.get(R);_!==void 0&&$(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ve(R)}function C(R){let _=R.texture,W=n.get(R),j=n.get(_);R.addEventListener("dispose",L);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[oe]=[];for(let be=0;be<_.mipmaps.length;be++)W.__webglFramebuffer[oe][be]=i.createFramebuffer()}else W.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)W.__webglFramebuffer[oe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,be=Q.length;oe<be;oe++){let Se=n.get(Q[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let be=Q[oe];W.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[oe]);let Se=s.convert(be.format,be.colorSpace),re=s.convert(be.type),pe=S(be.internalFormat,Se,re,be.colorSpace,R.isXRRenderTarget===!0),Ie=pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,pe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,W.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Me(i.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)$(W.__webglFramebuffer[oe][be],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else $(W.__webglFramebuffer[oe],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let oe=0,be=Q.length;oe<be;oe++){let Se=Q[oe],re=n.get(Se),pe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),Me(pe,Se),$(W.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+oe,pe,0),m(Se)&&p(pe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),Me(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)$(W.__webglFramebuffer[be],R,_,i.COLOR_ATTACHMENT0,oe,be);else $(W.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,oe,0);m(_)&&p(oe),t.unbindTexture()}R.depthBuffer&&ve(R)}function et(R){let _=R.textures;for(let W=0,j=_.length;W<j;W++){let Q=_[W];if(m(Q)){let Z=M(R),Te=n.get(Q).__webglTexture;t.bindTexture(Z,Te),p(Z),t.unbindTexture()}}}let Pe=[],Ee=[];function me(R){if(R.samples>0){if(_e(R)===!1){let _=R.textures,W=R.width,j=R.height,Q=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),oe=_.length>1;if(oe)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let re=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,Q,i.NEAREST),l===!0&&(Pe.length=0,Ee.length=0,Pe.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Pe.push(Z),Ee.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let re=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function pt(R){return Math.min(r.maxSamples,R.samples)}function _e(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function He(R){let _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Dt(R,_){let W=R.colorSpace,j=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ii&&W!==Kn&&(Qe.getTransfer(W)===it?(j!==Ht||Q!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=D,this.setTextureCube=B,this.rebindTextures=Ze,this.setupRenderTarget=C,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=$,this.useMultisampledRTT=_e}function L0(i,e){function t(n,r=Kn){let s,a=Qe.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===nc)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Ht)return i.RGBA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===to)return i.RED_INTEGER;if(n===oc)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Es||n===As||n===Rs||n===Cs)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Es)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Es)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===so||n===ao||n===oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ro)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lo||n===co)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ho)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uo||n===po||n===fo||n===mo||n===go||n===xo||n===yo||n===vo||n===_o||n===bo||n===Mo||n===So||n===wo||n===To)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Ao||n===Ro)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Eo)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Lo||n===Po||n===Io)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Co)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:P0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends Dn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Lc,p={},M=t.getContextAttributes(),S=null,b=null,T=[],A=[],L=new Ne,P=null,v=new Jt;v.viewport=new yt;let y=new Jt;y.viewport=new yt;let E=[v,y],I=new Va,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=T[G];return Y===void 0&&(Y=new Tr,T[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=T[G];return Y===void 0&&(Y=new Tr,T[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=T[G];return Y===void 0&&(Y=new Tr,T[G]=Y),Y.getHandSpace()};function V(G){let Y=A.indexOf(G.inputSource);if(Y===-1)return;let $=T[Y];$!==void 0&&($.update(G.inputSource,G.frame,c||a),$.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",D);for(let G=0;G<T.length;G++){let Y=A[G];Y!==null&&(A[G]=null,T[G].disconnect(Y))}N=null,O=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(S),f=null,u=null,d=null,r=null,b=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",H),r.addEventListener("inputsourceschange",D),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ee=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?Pr:vr,ee=M.stencil?Lr:xi);let ve={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(ve),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new gn(u.textureWidth,u.textureHeight,{format:Ht,type:Ln,depthTexture:new ms(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gn(f.framebufferWidth,f.framebufferHeight,{format:Ht,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(G){for(let Y=0;Y<G.removed.length;Y++){let $=G.removed[Y],ee=A.indexOf($);ee>=0&&(A[ee]=null,T[ee].disconnect($))}for(let Y=0;Y<G.added.length;Y++){let $=G.added[Y],ee=A.indexOf($);if(ee===-1){for(let ve=0;ve<T.length;ve++)if(ve>=A.length){A.push($),ee=ve;break}else if(A[ve]===null){A[ve]=$,ee=ve;break}if(ee===-1)break}let te=T[ee];te&&te.connect($)}}let B=new F,J=new F;function ae(G,Y,$){B.setFromMatrixPosition(Y.matrixWorld),J.setFromMatrixPosition($.matrixWorld);let ee=B.distanceTo(J),te=Y.projectionMatrix.elements,ve=$.projectionMatrix.elements,Ze=te[14]/(te[10]-1),C=te[14]/(te[10]+1),et=(te[9]+1)/te[5],Pe=(te[9]-1)/te[5],Ee=(te[8]-1)/te[0],me=(ve[8]+1)/ve[0],pt=Ze*Ee,_e=Ze*me,He=ee/(-Ee+me),Dt=He*-Ee;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Dt),G.translateZ(He),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),te[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let bt=Ze+He,R=C+He,_=pt-Dt,W=_e+(ee-Dt),j=et*C/R*bt,Q=Pe*C/R*bt;G.projectionMatrix.makePerspective(_,W,j,Q,bt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function le(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Y=G.near,$=G.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&($=m.depthFar)),I.near=y.near=v.near=Y,I.far=y.far=v.far=$,(N!==I.near||O!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=G.layers.mask|6,v.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let ee=G.parent,te=I.cameras;le(I,ee);for(let ve=0;ve<te.length;ve++)le(te[ve],ee);te.length===2?ae(I,v,y):I.projectionMatrix.copy(v.projectionMatrix),Me(G,I,ee)};function Me(G,Y,$){$===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy($.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=_r*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(G){return p[G]};let Ve=null;function je(G,Y){if(h=Y.getViewerPose(c||a),g=Y,h!==null){let $=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ee=!1;$.length!==I.cameras.length&&(I.cameras.length=0,ee=!0);for(let C=0;C<$.length;C++){let et=$[C],Pe=null;if(f!==null)Pe=f.getViewport(et);else{let me=d.getViewSubImage(u,et);Pe=me.viewport,C===0&&(e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b))}let Ee=E[C];Ee===void 0&&(Ee=new Jt,Ee.layers.enable(C),Ee.viewport=new yt,E[C]=Ee),Ee.matrix.fromArray(et.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(et.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),C===0&&(I.matrix.copy(Ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ee===!0&&I.cameras.push(Ee)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let C=d.getDepthInformation($[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let C=0;C<$.length;C++){let et=$[C].camera;if(et){let Pe=p[et];Pe||(Pe=new gs,p[et]=Pe);let Ee=d.getCameraImage(et);Pe.sourceTexture=Ee}}}}for(let $=0;$<T.length;$++){let ee=A[$],te=T[$];ee!==null&&te!==void 0&&te.update(ee,Y,c||a)}Ve&&Ve(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let qe=new td;qe.setAnimationLoop(je),this.setAnimationLoop=function(G){Ve=G},this.dispose=function(){}}},Hi=new Cn,D0=new st;function F0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,S,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,b=M.envMapRotation;S&&(m.envMap.value=S,Hi.copy(b),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(Hi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function N0(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=r[M.id];b===void 0&&(g(M),b=h(M),r[M.id]=b,M.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(M,T);let A=e.render.frame;s[M.id]!==A&&(u(M),s[M.id]=A)}function h(M){let S=d();M.__bindingPointIndex=S;let b=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let S=r[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,L=b.length;A<L;A++){let P=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,y=P.length;v<y;v++){let E=P[v];if(f(E,A,v,T)===!0){let I=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],O=0;for(let V=0;V<N.length;V++){let H=N[V],D=x(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+O,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,O),O+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,b,T){let A=M.value,L=S+"_"+b;if(T[L]===void 0)return typeof A=="number"||typeof A=="boolean"?T[L]=A:T[L]=A.clone(),!0;{let P=T[L];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[L]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(M){let S=M.uniforms,b=0,T=16;for(let L=0,P=S.length;L<P;L++){let v=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,E=v.length;y<E;y++){let I=v[y],N=Array.isArray(I.value)?I.value:[I.value];for(let O=0,V=N.length;O<V;O++){let H=N[O],D=x(H),B=b%T,J=B%D.boundary,ae=B+J;b+=J,ae!==0&&T-ae<D.storage&&(b+=T-ae),I.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=D.storage}}}let A=b%T;return A>0&&(b+=T-A),M.__size=b,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Oo=class{constructor(e={}){let{canvas:t=Au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=ln;let A=0,L=0,P=null,v=-1,y=null,E=new yt,I=new yt,N=null,O=new Ge(0),V=0,H=t.width,D=t.height,B=1,J=null,ae=null,le=new yt(0,0,H,D),Me=new yt(0,0,H,D),Ve=!1,je=new Er,qe=!1,G=!1,Y=new st,$=new F,ee=new yt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ze(){return P===null?B:1}let C=n;function et(w,k){return t.getContext(w,k)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ne,!1),C===null){let k="webgl2";if(C=et(k,w),C===null)throw et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Pe,Ee,me,pt,_e,He,Dt,bt,R,_,W,j,Q,Z,Te,oe,be,Se,re,pe,Ie,we,ue,ze;function U(){Pe=new Qg(C),Pe.init(),we=new L0(C,Pe),Ee=new Xg(C,Pe,e,we),me=new R0(C,Pe),Ee.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),pt=new nx(C),_e=new m0,He=new C0(C,Pe,me,_e,Ee,we,pt),Dt=new Yg(b),bt=new Jg(b),R=new lf(C),ue=new Wg(C,R),_=new ex(C,R,pt,ue),W=new rx(C,_,R,pt),re=new ix(C,Ee,He),oe=new qg(_e),j=new f0(b,Dt,bt,Pe,Ee,ue,oe),Q=new F0(b,_e),Z=new x0,Te=new S0(Pe),Se=new Gg(b,Dt,bt,me,W,f,l),be=new E0(b,W,Ee),ze=new N0(C,pt,Ee,me),pe=new $g(C,Pe,pt),Ie=new tx(C,Pe,pt),pt.programs=j.programs,b.capabilities=Ee,b.extensions=Pe,b.properties=_e,b.renderLists=Z,b.shadowMap=be,b.state=me,b.info=pt}U();let se=new Pc(b,C);this.xr=se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=Pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(H,D,!1))},this.getSize=function(w){return w.set(H,D)},this.setSize=function(w,k,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,D=k,t.width=Math.floor(w*B),t.height=Math.floor(k*B),X===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(H*B,D*B).floor()},this.setDrawingBufferSize=function(w,k,X){H=w,D=k,B=X,t.width=Math.floor(w*X),t.height=Math.floor(k*X),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,k,X,q){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,k,X,q),me.viewport(E.copy(le).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(Me)},this.setScissor=function(w,k,X,q){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,k,X,q),me.scissor(I.copy(Me).multiplyScalar(B).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){me.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,X=!0){let q=0;if(w){let z=!1;if(P!==null){let ie=P.texture.format;z=ie===io||ie===no||ie===to}if(z){let ie=P.texture.type,de=ie===Ln||ie===xi||ie===Cr||ie===Lr||ie===Qa||ie===eo,xe=Se.getClearColor(),fe=Se.getClearAlpha(),Le=xe.r,De=xe.g,Ae=xe.b;de?(g[0]=Le,g[1]=De,g[2]=Ae,g[3]=fe,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Le,x[1]=De,x[2]=Ae,x[3]=fe,C.clearBufferiv(C.COLOR,0,x))}else q|=C.COLOR_BUFFER_BIT}k&&(q|=C.DEPTH_BUFFER_BIT),X&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Se.dispose(),Z.dispose(),Te.dispose(),_e.dispose(),Dt.dispose(),bt.dispose(),W.dispose(),ue.dispose(),ze.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",In),se.removeEventListener("sessionend",lh),wi.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=pt.autoReset,k=be.enabled,X=be.autoUpdate,q=be.needsUpdate,z=be.type;U(),pt.autoReset=w,be.enabled=k,be.autoUpdate=X,be.needsUpdate=q,be.type=z}function ne(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let k=w.target;k.removeEventListener("dispose",K),ye(k)}function ye(w){Ue(w),_e.remove(w)}function Ue(w){let k=_e.get(w).programs;k!==void 0&&(k.forEach(function(X){j.releaseProgram(X)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,X,q,z,ie){k===null&&(k=te);let de=z.isMesh&&z.matrixWorld.determinant()<0,xe=rp(w,k,X,q,z);me.setMaterial(q,de);let fe=X.index,Le=1;if(q.wireframe===!0){if(fe=_.getWireframeAttribute(X),fe===void 0)return;Le=2}let De=X.drawRange,Ae=X.attributes.position,Ke=De.start*Le,rt=(De.start+De.count)*Le;ie!==null&&(Ke=Math.max(Ke,ie.start*Le),rt=Math.min(rt,(ie.start+ie.count)*Le)),fe!==null?(Ke=Math.max(Ke,0),rt=Math.min(rt,fe.count)):Ae!=null&&(Ke=Math.max(Ke,0),rt=Math.min(rt,Ae.count));let vt=rt-Ke;if(vt<0||vt===1/0)return;ue.setup(z,q,xe,X,fe);let ht,ot=pe;if(fe!==null&&(ht=R.get(fe),ot=Ie,ot.setIndex(ht)),z.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*Ze()),ot.setMode(C.LINES)):ot.setMode(C.TRIANGLES);else if(z.isLine){let Ce=q.linewidth;Ce===void 0&&(Ce=1),me.setLineWidth(Ce*Ze()),z.isLineSegments?ot.setMode(C.LINES):z.isLineLoop?ot.setMode(C.LINE_LOOP):ot.setMode(C.LINE_STRIP)}else z.isPoints?ot.setMode(C.POINTS):z.isSprite&&ot.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ce=z._multiDrawStarts,gt=z._multiDrawCounts,tt=z._multiDrawCount,rn=fe?R.get(fe).bytesPerElement:1,ir=_e.get(q).currentProgram.getUniforms();for(let sn=0;sn<tt;sn++)ir.setValue(C,"_gl_DrawID",sn),ot.render(Ce[sn]/rn,gt[sn])}else if(z.isInstancedMesh)ot.renderInstances(Ke,vt,z.count);else if(X.isInstancedBufferGeometry){let Ce=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,gt=Math.min(X.instanceCount,Ce);ot.renderInstances(Ke,vt,gt)}else ot.render(Ke,vt)};function lt(w,k,X){w.transparent===!0&&w.side===yn&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,qs(w,k,X),w.side=cn,w.needsUpdate=!0,qs(w,k,X),w.side=yn):qs(w,k,X)}this.compile=function(w,k,X=null){X===null&&(X=w),p=Te.get(X),p.init(k),S.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==X&&w.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let xe=ie[de];lt(xe,X,z),q.add(xe)}else lt(ie,X,z),q.add(ie)}),p=S.pop(),q},this.compileAsync=function(w,k,X=null){let q=this.compile(w,k,X);return new Promise(z=>{function ie(){if(q.forEach(function(de){_e.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){z(w);return}setTimeout(ie,10)}Pe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let nt=null;function zn(w){nt&&nt(w)}function In(){wi.stop()}function lh(){wi.start()}let wi=new td;wi.setAnimationLoop(zn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(w){nt=w,se.setAnimationLoop(w),w===null?wi.stop():wi.start()},se.addEventListener("sessionstart",In),se.addEventListener("sessionend",lh),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,k,P),p=Te.get(w,S.length),p.init(k),S.push(p),Y.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),je.setFromProjectionMatrix(Y,Rn,k.reversedDepth),G=this.localClippingEnabled,qe=oe.init(this.clippingPlanes,G),m=Z.get(w,M.length),m.init(),M.push(m),se.enabled===!0&&se.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&fl(ie,k,-1/0,b.sortObjects)}fl(w,k,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(J,ae),ve=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ve&&Se.addToRenderList(m,w),this.info.render.frame++,qe===!0&&oe.beginShadows();let X=p.state.shadowsArray;be.render(X,w,k),qe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){let ie=k.cameras;if(z.length>0)for(let de=0,xe=ie.length;de<xe;de++){let fe=ie[de];hh(q,z,w,fe)}ve&&Se.render(w);for(let de=0,xe=ie.length;de<xe;de++){let fe=ie[de];ch(m,w,fe,fe.viewport)}}else z.length>0&&hh(q,z,w,k),ve&&Se.render(w),ch(m,w,k);P!==null&&L===0&&(He.updateMultisampleRenderTarget(P),He.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(b,w,k),ue.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],qe===!0&&oe.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function fl(w,k,X,q){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||je.intersectsSprite(w)){q&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);let de=W.update(w),xe=w.material;xe.visible&&m.push(w,de,xe,X,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||je.intersectsObject(w))){let de=W.update(w),xe=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ee.copy(de.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(xe)){let fe=de.groups;for(let Le=0,De=fe.length;Le<De;Le++){let Ae=fe[Le],Ke=xe[Ae.materialIndex];Ke&&Ke.visible&&m.push(w,de,Ke,X,ee.z,Ae)}}else xe.visible&&m.push(w,de,xe,X,ee.z,null)}}let ie=w.children;for(let de=0,xe=ie.length;de<xe;de++)fl(ie[de],k,X,q)}function ch(w,k,X,q){let z=w.opaque,ie=w.transmissive,de=w.transparent;p.setupLightsView(X),qe===!0&&oe.setGlobalState(b.clippingPlanes,X),q&&me.viewport(E.copy(q)),z.length>0&&Xs(z,k,X),ie.length>0&&Xs(ie,k,X),de.length>0&&Xs(de,k,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function hh(w,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?yi:Ln,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ie=p.state.transmissionRenderTarget[q.id],de=q.viewport||E;ie.setSize(de.z*b.transmissionResolutionScale,de.w*b.transmissionResolutionScale);let xe=b.getRenderTarget(),fe=b.getActiveCubeFace(),Le=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(O),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),ve&&Se.render(X);let De=b.toneMapping;b.toneMapping=jn;let Ae=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),qe===!0&&oe.setGlobalState(b.clippingPlanes,q),Xs(w,X,q),He.updateMultisampleRenderTarget(ie),He.updateRenderTargetMipmap(ie),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let rt=0,vt=k.length;rt<vt;rt++){let ht=k[rt],ot=ht.object,Ce=ht.geometry,gt=ht.material,tt=ht.group;if(gt.side===yn&&ot.layers.test(q.layers)){let rn=gt.side;gt.side=qt,gt.needsUpdate=!0,uh(ot,X,q,Ce,gt,tt),gt.side=rn,gt.needsUpdate=!0,Ke=!0}}Ke===!0&&(He.updateMultisampleRenderTarget(ie),He.updateRenderTargetMipmap(ie))}b.setRenderTarget(xe,fe,Le),b.setClearColor(O,V),Ae!==void 0&&(q.viewport=Ae),b.toneMapping=De}function Xs(w,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ie=w.length;z<ie;z++){let de=w[z],xe=de.object,fe=de.geometry,Le=de.group,De=de.material;De.allowOverride===!0&&q!==null&&(De=q),xe.layers.test(X.layers)&&uh(xe,k,X,fe,De,Le)}}function uh(w,k,X,q,z,ie){w.onBeforeRender(b,k,X,q,z,ie),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(b,k,X,q,w,ie),z.transparent===!0&&z.side===yn&&z.forceSinglePass===!1?(z.side=qt,z.needsUpdate=!0,b.renderBufferDirect(X,k,q,z,w,ie),z.side=cn,z.needsUpdate=!0,b.renderBufferDirect(X,k,q,z,w,ie),z.side=yn):b.renderBufferDirect(X,k,q,z,w,ie),w.onAfterRender(b,k,X,q,z,ie)}function qs(w,k,X){k.isScene!==!0&&(k=te);let q=_e.get(w),z=p.state.lights,ie=p.state.shadowsArray,de=z.state.version,xe=j.getParameters(w,z.state,ie,k,X),fe=j.getProgramCacheKey(xe),Le=q.programs;q.environment=w.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(w.isMeshStandardMaterial?bt:Dt).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",K),Le=new Map,q.programs=Le);let De=Le.get(fe);if(De!==void 0){if(q.currentProgram===De&&q.lightsStateVersion===de)return ph(w,xe),De}else xe.uniforms=j.getUniforms(w),w.onBeforeCompile(xe,b),De=j.acquireProgram(xe,fe),Le.set(fe,De),q.uniforms=xe.uniforms;let Ae=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=oe.uniform),ph(w,xe),q.needsLights=ap(w),q.lightsStateVersion=de,q.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.lightProbe.value=z.state.probe,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.directionalShadowMap.value=z.state.directionalShadowMap,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotShadowMap.value=z.state.spotShadowMap,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMap.value=z.state.pointShadowMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=De,q.uniformsList=null,De}function dh(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ph(w,k){let X=_e.get(w);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function rp(w,k,X,q,z){k.isScene!==!0&&(k=te),He.resetTextureUnits();let ie=k.fog,de=q.isMeshStandardMaterial?k.environment:null,xe=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ii,fe=(q.isMeshStandardMaterial?bt:Dt).get(q.envMap||de),Le=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,De=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ae=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,rt=!!X.morphAttributes.color,vt=jn;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(vt=b.toneMapping);let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ot=ht!==void 0?ht.length:0,Ce=_e.get(q),gt=p.state.lights;if(qe===!0&&(G===!0||w!==y)){let Wt=w===y&&q.id===v;oe.setState(q,w,Wt)}let tt=!1;q.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==gt.state.version||Ce.outputColorSpace!==xe||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==fe||q.fog===!0&&Ce.fog!==ie||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==oe.numPlanes||Ce.numIntersection!==oe.numIntersection)||Ce.vertexAlphas!==Le||Ce.vertexTangents!==De||Ce.morphTargets!==Ae||Ce.morphNormals!==Ke||Ce.morphColors!==rt||Ce.toneMapping!==vt||Ce.morphTargetsCount!==ot)&&(tt=!0):(tt=!0,Ce.__version=q.version);let rn=Ce.currentProgram;tt===!0&&(rn=qs(q,k,z));let ir=!1,sn=!1,Yr=!1,xt=rn.getUniforms(),un=Ce.uniforms;if(me.useProgram(rn.program)&&(ir=!0,sn=!0,Yr=!0),q.id!==v&&(v=q.id,sn=!0),ir||y!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",w.projectionMatrix),xt.setValue(C,"viewMatrix",w.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(C,$.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,sn=!0,Yr=!0)}if(z.isSkinnedMesh){xt.setOptional(C,z,"bindMatrix"),xt.setOptional(C,z,"bindMatrixInverse");let Wt=z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),xt.setValue(C,"boneTexture",Wt.boneTexture,He))}z.isBatchedMesh&&(xt.setOptional(C,z,"batchingTexture"),xt.setValue(C,"batchingTexture",z._matricesTexture,He),xt.setOptional(C,z,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",z._indirectTexture,He),xt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",z._colorsTexture,He));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&re.update(z,X,rn),(sn||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,xt.setValue(C,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(un.envMap.value=fe,un.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),sn&&(xt.setValue(C,"toneMappingExposure",b.toneMappingExposure),Ce.needsLights&&sp(un,Yr),ie&&q.fog===!0&&Q.refreshFogUniforms(un,ie),Q.refreshMaterialUniforms(un,q,B,D,p.state.transmissionRenderTarget[w.id]),Ur.upload(C,dh(Ce),un,He)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ur.upload(C,dh(Ce),un,He),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(C,"center",z.center),xt.setValue(C,"modelViewMatrix",z.modelViewMatrix),xt.setValue(C,"normalMatrix",z.normalMatrix),xt.setValue(C,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Wt=q.uniformsGroups;for(let jt=0,ml=Wt.length;jt<ml;jt++){let Ti=Wt[jt];ze.update(Ti,rn),ze.bind(Ti,rn)}}return rn}function sp(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function ap(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,k,X){let q=_e.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_e.get(w.texture).__webglTexture=k,_e.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let X=_e.get(w);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let op=C.createFramebuffer();this.setRenderTarget=function(w,k=0,X=0){P=w,A=k,L=X;let q=!0,z=null,ie=!1,de=!1;if(w){let fe=_e.get(w);if(fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(fe.__hasExternalTextures)He.rebindTextures(w,_e.get(w.texture).__webglTexture,_e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ae=w.depthTexture;if(fe.__boundDepthTexture!==Ae){if(Ae!==null&&_e.has(Ae)&&(w.width!==Ae.image.width||w.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let De=_e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[k])?z=De[k][X]:z=De[k],ie=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?z=_e.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[X]:z=De,E.copy(w.viewport),I.copy(w.scissor),N=w.scissorTest}else E.copy(le).multiplyScalar(B).floor(),I.copy(Me).multiplyScalar(B).floor(),N=Ve;if(X!==0&&(z=op),me.bindFramebuffer(C.FRAMEBUFFER,z)&&q&&me.drawBuffers(w,z),me.viewport(E),me.scissor(I),me.setScissorTest(N),ie){let fe=_e.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,X)}else if(de){let fe=k;for(let Le=0;Le<w.textures.length;Le++){let De=_e.get(w.textures[Le]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Le,De.__webglTexture,X,fe)}}else if(w!==null&&X!==0){let fe=_e.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(w,k,X,q,z,ie,de,xe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe){me.bindFramebuffer(C.FRAMEBUFFER,fe);try{let Le=w.textures[xe],De=Le.format,Ae=Le.type;if(!Ee.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-q&&X>=0&&X<=w.height-z&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xe),C.readPixels(k,X,q,z,we.convert(De),we.convert(Ae),ie))}finally{let Le=P!==null?_e.get(P).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,k,X,q,z,ie,de,xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=_e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe)if(k>=0&&k<=w.width-q&&X>=0&&X<=w.height-z){me.bindFramebuffer(C.FRAMEBUFFER,fe);let Le=w.textures[xe],De=Le.format,Ae=Le.type;if(!Ee.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.bufferData(C.PIXEL_PACK_BUFFER,ie.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xe),C.readPixels(k,X,q,z,we.convert(De),we.convert(Ae),0);let rt=P!==null?_e.get(P).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,rt);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ru(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ie),C.deleteBuffer(Ke),C.deleteSync(vt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,X=0){let q=Math.pow(2,-X),z=Math.floor(w.image.width*q),ie=Math.floor(w.image.height*q),de=k!==null?k.x:0,xe=k!==null?k.y:0;He.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,de,xe,z,ie),me.unbindTexture()};let lp=C.createFramebuffer(),cp=C.createFramebuffer();this.copyTextureToTexture=function(w,k,X=null,q=null,z=0,ie=null){ie===null&&(z!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let de,xe,fe,Le,De,Ae,Ke,rt,vt,ht=w.isCompressedTexture?w.mipmaps[ie]:w.image;if(X!==null)de=X.max.x-X.min.x,xe=X.max.y-X.min.y,fe=X.isBox3?X.max.z-X.min.z:1,Le=X.min.x,De=X.min.y,Ae=X.isBox3?X.min.z:0;else{let dn=Math.pow(2,-z);de=Math.floor(ht.width*dn),xe=Math.floor(ht.height*dn),w.isDataArrayTexture?fe=ht.depth:w.isData3DTexture?fe=Math.floor(ht.depth*dn):fe=1,Le=0,De=0,Ae=0}q!==null?(Ke=q.x,rt=q.y,vt=q.z):(Ke=0,rt=0,vt=0);let ot=we.convert(k.format),Ce=we.convert(k.type),gt;k.isData3DTexture?(He.setTexture3D(k,0),gt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(He.setTexture2DArray(k,0),gt=C.TEXTURE_2D_ARRAY):(He.setTexture2D(k,0),gt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let tt=C.getParameter(C.UNPACK_ROW_LENGTH),rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ir=C.getParameter(C.UNPACK_SKIP_PIXELS),sn=C.getParameter(C.UNPACK_SKIP_ROWS),Yr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Le),C.pixelStorei(C.UNPACK_SKIP_ROWS,De),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ae);let xt=w.isDataArrayTexture||w.isData3DTexture,un=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let dn=_e.get(w),Wt=_e.get(k),jt=_e.get(dn.__renderTarget),ml=_e.get(Wt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let Ti=0;Ti<fe;Ti++)xt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(w).__webglTexture,z,Ae+Ti),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(k).__webglTexture,ie,vt+Ti)),C.blitFramebuffer(Le,De,de,xe,Ke,rt,de,xe,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||_e.has(w)){let dn=_e.get(w),Wt=_e.get(k);me.bindFramebuffer(C.READ_FRAMEBUFFER,lp),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,cp);for(let jt=0;jt<fe;jt++)xt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dn.__webglTexture,z,Ae+jt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,dn.__webglTexture,z),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,ie,vt+jt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,ie),z!==0?C.blitFramebuffer(Le,De,de,xe,Ke,rt,de,xe,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(gt,ie,Ke,rt,vt+jt,Le,De,de,xe):C.copyTexSubImage2D(gt,ie,Ke,rt,Le,De,de,xe);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(gt,ie,Ke,rt,vt,de,xe,fe,ot,Ce,ht.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(gt,ie,Ke,rt,vt,de,xe,fe,ot,ht.data):C.texSubImage3D(gt,ie,Ke,rt,vt,de,xe,fe,ot,Ce,ht):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ie,Ke,rt,de,xe,ot,Ce,ht.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ie,Ke,rt,ht.width,ht.height,ot,ht.data):C.texSubImage2D(C.TEXTURE_2D,ie,Ke,rt,de,xe,ot,Ce,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ir),C.pixelStorei(C.UNPACK_SKIP_ROWS,sn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yr),ie===0&&k.generateMipmaps&&C.generateMipmap(gt),me.unbindTexture()},this.initRenderTarget=function(w){_e.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){A=0,L=0,P=null,me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};function ad(i,e,t,n){let r=(l,c,h)=>{throw new Oe(t,l,c,String(h))};function s(l,c,h){c!==h&&r(l,String(h),c)}try{let p=function(D,B,J,ae){let le=u.accessors[D],Me=u.bufferViews[le?.bufferView];s(B+".componentType",le?.componentType,ae),s(B+".type",le.type,J===1?"SCALAR":"VEC"+J),s(B+".buffer",Me?.buffer,0),s(B+".stride",Me.byteStride,void 0),s(B+".sparse",le.sparse,void 0),s(B+".offset",le.byteOffset??0,0);let Ve=J*le.count*4,je=Me.byteOffset??0;return(!Number.isSafeInteger(le.count)||le.count<3||!Number.isSafeInteger(je)||je<0||je%4||je+d+Ve>l.length||Me.byteLength!==Ve)&&r(B,"BIN",je+" + "+Ve),{offset:l.byteOffset+d+je,count:J*le.count}},M=function(D,B){let J=p(x.attributes[D],D,B,5126);return new Float32Array(l.buffer,J.offset,J.count).slice()};var a=p,o=M;let l=i.byteOffset%4?new Uint8Array(i):i,c=new DataView(l.buffer,l.byteOffset,l.length),h=D=>c.getUint32(D,!0);s("magic",h(0),1179937895),s("version",h(4),2),s("length",h(8),l.length),s("JSON",h(16),1313821514);let d=28+h(12);s("BIN",h(d-4),5130562),s("BIN.length",h(d-8),l.length-d);let u=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(l.subarray(20,d-8)));s("asset.version",u.asset?.version,"2.0"),s("buffers.length",u.buffers?.length,1),s("buffers.uri",u.buffers[0].uri,void 0),s("buffers.byteLength",u.buffers[0].byteLength,l.length-d);for(let D of["images","textures","animations","skins","extensionsUsed","extensionsRequired"])s(D,u[D],void 0);s("extras.length",u.extras?.length,"m"),s("extras.glb_to_canonical_mm",u.extras.glb_to_canonical_mm,1e3),s("extras.runtime_load",u.extras.runtime_load,!0),s("extras.qa_showcase_only",u.extras.qa_showcase_only,!1),s("nodes.length",u.nodes?.length,1),s("scene",u.scenes?.[u.scene]?.nodes?.join(","),"0");let f=u.nodes[0],g=u.meshes[f.mesh];s("node.name",f.name,e),s("mesh.name",g.name,e),s("primitives.length",g.primitives?.length,1);let x=g.primitives[0],m=u.materials[x.material]?.pbrMetallicRoughness;s("mode",x.mode,4);let S=M("POSITION",3),b=M("NORMAL",3),T=S.length/3;s("NORMAL.length",b.length,S.length);let A=new st;f.matrix?A.fromArray(f.matrix):A.compose(new F().fromArray(f.translation??[0,0,0]),new Rt().fromArray(f.rotation??[0,0,0,1]),new F().fromArray(f.scale??[1,1,1])),(!A.elements.every(Number.isFinite)||Math.abs(A.determinant()-1)>1e-6)&&r("node.det","+1",A.determinant());for(let D=0;D<3;D++)Math.abs(new F().setFromMatrixColumn(A,D).length()-1)>1e-6&&r("node.scale","1",A.elements);let L=new Fe().getNormalMatrix(A);A.premultiply(new st().makeScale(1e3,1e3,1e3));let P=new F,v=new F(1/0,1/0,1/0),y=new F(-1/0,-1/0,-1/0);for(let D=0;D<S.length;D+=3)P.fromArray(S,D).applyMatrix4(A),P.lengthSq()<1e6||r("POSITION["+D/3+"]","mm",P.toArray()),P.toArray(S,D),v.min(P),y.max(P),P.fromArray(b,D),Math.abs(P.lengthSq()-1)<.001||r("NORMAL["+D/3+"]","‖n‖ = 1",P.toArray()),P.applyNormalMatrix(L).toArray(b,D);let E=p(x.indices,"indices",1,5125),I=new Uint32Array(l.buffer,E.offset,E.count).slice();s("triangle remainder",I.length%3,0);for(let D=0;D<I.length;D++)(I[D]>=T||I[D]===I[D-D%3+(D+1)%3])&&r("indices["+D+"]","0…"+(T-1),I[D]);let N=e.startsWith("acl"),O=N?M("_S",1):null,V=N?M("TEXCOORD_0",2):null;if(O&&V){s("_S.length",O.length,T),s("TEXCOORD_0.length",V.length,2*T);for(let D=0;D<T;D++)O[D]>=0&&O[D]<=1&&Number.isFinite(V[2*D]+V[2*D+1])||r("_S["+D+"]","[0, 1]",O[D])}let H=m?.baseColorFactor;return(H?.length!==4||![...H,m.roughnessFactor].every(D=>Number.isFinite(D)&&D>=0&&D<=1))&&r("PBR","[0, 1]",H),{role:e,hash:n,positions:S,normals:b,index:I,s:O,uv:V,color:[H[0],H[1],H[2]],roughness:m.roughnessFactor,bounds:{min:v.toArray(),max:y.toArray()},caps:g.extras?.cap_faces??0}}catch(l){throw l instanceof Oe?l:new Oe(t,"GLB","glTF 2.0 · VBL Atlas 1",String(l))}}function od(i,e,t,n){let r=(o,l,c)=>{throw new Oe(i,o,l,String(c))};for(let[o,l]of Object.entries({schema:wn.schemas.replay,meshDigest:t,loading:"isolated-ACL",direction:"+X",stress:"MPa",stretch:"1",force:"N",displacement:"mm",vertexCount:n}))e?.[o]!==l&&r(o,String(l),e?.[o]);(!Number.isInteger(e.stepCount)||e.stepCount<2||e.stepCount!==e.steps?.length||!Array.isArray(e.steps))&&r("stepCount",`steps.length = ${e.steps?.length} ≥ 2`,e.stepCount),(typeof e.source!="string"||!e.source.trim())&&r("source","ID",e.source);let s=0,a=e.steps.map((o,l)=>{let c=`steps[${l}].`;(!Number.isFinite(o?.d)||(l===0?o.d!==0:o.d<=e.steps[l-1].d))&&r(c+"d",l?"dᵢ > dᵢ₋₁":"0",o?.d),(!Number.isFinite(o.force)||o.force<0)&&r(c+"force","≥ 0 N",o.force);function h(d){let u=o[d];(!Array.isArray(u)||u.length!==n)&&r(c+d+".length",String(n),u?.length);let f=0;for(let g=0;g<n;g++){let x=u[g];(!Number.isFinite(x)||x<0||d==="stretch"&&x===0)&&r(c+d+"["+g+"]",d==="stretch"?"> 0":"≥ 0 MPa",x),d==="stress"&&(s=Math.max(s,x)),f+=x}return f/n}return{steps:e.stepCount,index:l,d:o.d,force:o.force,meanStretch:h("stretch"),meanStress:h("stress"),source:e.source}});return s||r("stress","max > 0 MPa",0),{steps:e.steps,ceiling:s,source:e.source,summary:a.map(o=>({...o,ceiling:s}))}}var U0=Object.freeze({Toe:"Toe",Linear:"Linear",ProgressiveFailure:"Progressive fibre failure (damage)",Softening:"Softening",Ruptured:"Ruptured"}),Ut=Object.freeze({tau:Object.freeze({min:0,max:.05}),f:Object.freeze({min:.1,max:1}),ry:Object.freeze({min:.7,max:1}),deltaEpsS:Object.freeze({min:0,max:.15}),splitS:Object.freeze({min:.25,max:.75})}),ke=Object.freeze({kref:242,FultRef:2160,Lref:30,Aref:40,A:40,L0:30,tau:.03,f:1,ry:.9,deltaEpsS:.05,zeta:.5,omegaN:6*Math.PI,snapTime:.6,defaultSplitS:.5,splitBounds:Object.freeze([.25,.75]),frayingSigma:.1,brentToleranceMm:1e-6,sliderMaxMultiplier:1.2}),ld=new Set(Object.keys(ke));function $i(i){if(i!==void 0){for(let r of Object.keys(i))if(!ld.has(r))throw new RangeError(`Unknown parameter key "${r}" is not allowed (Rule 4: reject undocumented fields).`)}let e=i?.splitBounds??ke.splitBounds;if(!Array.isArray(e)||e.length!==2)throw new RangeError('Parameter "splitBounds" must be a 2-element tuple [0.25, 0.75].');let t=Object.freeze([e[0],e[1]]),n={...ke,...i,splitBounds:t};return zo(n),Object.freeze(n)}function zo(i){for(let a of Object.keys(i))if(!ld.has(a))throw new RangeError(`Unknown parameter key "${a}" is not allowed (Rule 4: reject undocumented fields).`);let e=[["kref",i.kref],["FultRef",i.FultRef],["Lref",i.Lref],["Aref",i.Aref],["A",i.A],["L0",i.L0]];for(let[a,o]of e)if(!Number.isFinite(o)||o<=0)throw new RangeError(`Parameter "${a}" must be a finite number > 0 (received ${o}).`);let t=(a,o,l,c)=>{if(!Number.isFinite(o)||o<l||o>c)throw new RangeError(`Parameter "${a}" must be within [${l}, ${c}] (received ${o}).`)};t("tau",i.tau,Ut.tau.min,Ut.tau.max),t("f",i.f,Ut.f.min,Ut.f.max),t("ry",i.ry,Ut.ry.min,Ut.ry.max),t("deltaEpsS",i.deltaEpsS,Ut.deltaEpsS.min,Ut.deltaEpsS.max);let n=(a,o,l,c=1e-12)=>{if(!Number.isFinite(o)||Math.abs(o-l)>c)throw new RangeError(`Spec-fixed parameter "${a}" must equal ${l} (received ${o}).`)};if(n("zeta",i.zeta,ke.zeta),n("omegaN",i.omegaN,ke.omegaN),n("snapTime",i.snapTime,ke.snapTime),n("defaultSplitS",i.defaultSplitS,ke.defaultSplitS),n("frayingSigma",i.frayingSigma,ke.frayingSigma),n("sliderMaxMultiplier",i.sliderMaxMultiplier,ke.sliderMaxMultiplier),!Number.isFinite(i.brentToleranceMm)||i.brentToleranceMm<=0||i.brentToleranceMm>ke.brentToleranceMm)throw new RangeError(`Parameter "brentToleranceMm" must lie in (0, ${ke.brentToleranceMm}] mm (received ${i.brentToleranceMm}).`);if(!Array.isArray(i.splitBounds)||i.splitBounds.length!==2)throw new RangeError('Parameter "splitBounds" must be a 2-element tuple [0.25, 0.75].');let[r,s]=i.splitBounds;if(!Number.isFinite(r)||!Number.isFinite(s)||Math.abs(r-Ut.splitS.min)>1e-12||Math.abs(s-Ut.splitS.max)>1e-12)throw new RangeError(`Spec-fixed parameter "splitBounds" must equal [${Ut.splitS.min}, ${Ut.splitS.max}] (received [${r}, ${s}]).`)}var cd=new WeakMap;function kn(i,e){if(e===void 0)return Xi(i);let t=cd.get(e);if(t!==void 0){if(t.ref===i)return e;if(t.kref!==i.kref||t.FultRef!==i.FultRef||t.Lref!==i.Lref||t.Aref!==i.Aref||t.A!==i.A||t.L0!==i.L0||t.tau!==i.tau||t.f!==i.f||t.ry!==i.ry||t.deltaEpsS!==i.deltaEpsS)throw new RangeError("Landmarks mismatch: supplied landmarks were computed from different parameters than params.");return e}let n=Xi(i),r=1e-9;if(Math.abs(e.E-n.E)>r||Math.abs(e.k-n.k)>r||Math.abs(e.Fult-n.Fult)>r||Math.abs(e.epsY-n.epsY)>r||Math.abs(e.epsP-n.epsP)>r||Math.abs(e.epsR-n.epsR)>r)throw new RangeError("Landmarks mismatch: supplied landmarks do not match values derived from params.");return e}function Xi(i=ke){zo(i);let e=i.kref*i.Lref/i.Aref,t=i.FultRef/i.Aref,n=i.f*e*i.A/i.L0,r=i.f*t*i.A,s=i.tau*i.L0,a=i.ry*t,o=a/e+i.tau/2,l=2*(1-i.ry)*t/e,c=o+l,h=c+i.deltaEpsS,d=o*i.L0,u=c*i.L0,f=h*i.L0,g=i.f*a*i.A,x=Object.freeze({E:e,Eapp:e,sigmaUlt:t,k:n,Fult:r,Fpeak:r,deltaToe:s,sigmaY:a,epsY:o,deltaEpsC:l,epsP:c,epsR:h,deltaLy:d,deltaLp:u,deltaLr:f,Fy:g});return cd.set(x,{ref:i,kref:i.kref,FultRef:i.FultRef,Lref:i.Lref,Aref:i.Aref,A:i.A,L0:i.L0,tau:i.tau,f:i.f,ry:i.ry,deltaEpsS:i.deltaEpsS}),x}function Vo(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Strain eps must be a finite number (received ${i}).`);if(i<=0)return 0;let n=kn(e,t);return e.tau>0&&i<e.tau?n.E*i*i/(2*e.tau):n.E*(i-e.tau/2)}function Ho(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Strain eps must be a finite number (received ${i}).`);if(i<=0)return 0;let n=kn(e,t);if(i>=n.epsR)return 0;if(e.tau>0&&i<e.tau)return n.E*i*i/(2*e.tau);if(i<n.epsY)return n.E*(i-e.tau/2);if(n.deltaEpsC>0&&i<n.epsP){let s=1-(i-n.epsY)/n.deltaEpsC;return n.sigmaUlt-(1-e.ry)*n.sigmaUlt*s*s}if(e.deltaEpsS>0&&i<n.epsR){let r=(i-n.epsP)/e.deltaEpsS,s=1-r,a=n.sigmaUlt*s*s*(1+2*r);return a>0?a:0}return 0}function Dc(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Strain eps must be a finite number (received ${i}).`);let n=kn(e,t);if(i<n.epsY)return 0;if(i>=n.epsR)return 1;let r=Vo(i,e,n);if(r<=0)return 0;let a=1-Ho(i,e,n)/r;return a<=0?0:a>=1?1:a}function Fc(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Strain eps must be a finite number (received ${i}).`);let n=kn(e,t);return i>=n.epsR?"Ruptured":e.tau>0&&i<e.tau?"Toe":i<n.epsY?"Linear":n.deltaEpsC>0&&i<n.epsP?"ProgressiveFailure":e.deltaEpsS>0&&i<n.epsR?"Softening":"Ruptured"}function hd(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Strain eps must be a finite number (received ${i}).`);if(i<=0)return 0;let n=kn(e,t);if(i>=n.epsR)return 0;if(e.tau>0&&i<e.tau)return n.k*(i/e.tau);if(i<n.epsY)return n.k;if(n.deltaEpsC>0&&i<n.epsP){let r=(i-n.epsY)/n.deltaEpsC;return n.k*(1-r)}if(e.deltaEpsS>0&&i<n.epsR){let r=(i-n.epsP)/e.deltaEpsS;return-(6*e.f*e.A*n.sigmaUlt/(e.L0*e.deltaEpsS))*r*(1-r)}return 0}function Nc(i,e,t,n,r=ke,s){if(!Number.isFinite(i)||!Number.isFinite(t))throw new RangeError(`tangentStiffness requires finite eps and D (received eps=${i}, D=${t}).`);if(n||i<=0)return 0;let a=kn(r,s);return e?hd(i,r,a):r.tau>0&&i<r.tau?(1-t)*a.k*(i/r.tau):(1-t)*a.k}function _n(i,e){return[i[0]-e[0],i[1]-e[1],i[2]-e[2]]}function bn(i,e){return[i[0]+e[0],i[1]+e[1],i[2]+e[2]]}function Yt(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function kr(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Pn(i){return Math.hypot(i[0],i[1],i[2])}function vi(i){let e=Pn(i);if(!Number.isFinite(e)||e<=0)throw new RangeError("Cannot normalize a zero-length or non-finite vector.");return[i[0]/e,i[1]/e,i[2]/e]}function qi(i){let e=_n(i.pT,i.pF),t=Pn(e);if(!Number.isFinite(t)||t<=0)throw new RangeError(`Ligament rest length L0 must be > 0 (received ${t} mm).`);let n=vi(i.u),r=kr(e,n);return{r0:e,L0:t,uHat:n,b:r}}function Ps(i,e,t=ke.brentToleranceMm){if(!Number.isFinite(t)||t<0)throw new RangeError(`Consistency tolerance must be >= 0 mm (received ${t}).`);let n=qi(e),r=Math.abs(i.L0-n.L0);if(!Number.isFinite(r)||r>t)throw new RangeError(`L0 mismatch between params.L0 (${i.L0} mm) and geometry ||pT - pF|| (${n.L0} mm): |${r} mm| > tolerance ${t} mm.`);return n}function Is(i,e){let t=qi(i);return e?.L0!==void 0&&Ps({L0:e.L0},i,e.brentToleranceMm??ke.brentToleranceMm),$i({...e,L0:t.L0})}function Uc(i,e){if(!Number.isFinite(i)||i<=0)throw new RangeError(`Rest length L0 must be > 0 (received ${i} mm).`);let t=e*Math.PI/180;return{pF:[0,0,0],pT:[i,0,0],u:[Math.cos(t),Math.sin(t),0]}}function Ds(i,e){if(!Number.isFinite(i))throw new RangeError(`Displacement d must be finite (received ${i}).`);let{r0:t,L0:n,uHat:r}=qi(e),s=Pn(bn(t,Yt(r,i))),a=s-n,o=a/n;return{L:s,deltaL:a,eps:o}}function Br(i,e){if(!Number.isFinite(i))throw new RangeError(`Elongation deltaL must be finite (received ${i}).`);if(i===0)return 0;let{L0:t,b:n}=qi(e);if(t+i<0)throw new RangeError(`Target length L0 + deltaL = ${t+i} mm cannot be negative.`);let r=i*(2*t+i),s=n*n+r;if(s<0)throw new RangeError(`Elongation deltaL = ${i} mm is geometrically unreachable (discriminant = ${s}).`);let a=Math.sqrt(s);return n>=0&&r>=0?r/(n+a):-n+a}function Fs(i,e,t=ke){Ps(t,e);let n=Br(i.deltaLr,e);return{dFail:n,dMax:t.sliderMaxMultiplier*n}}function Go(){return Object.freeze({epsMax:0,ruptured:!1})}function Wo(i,e,t=ke,n){if(!Number.isFinite(e))throw new RangeError(`Strain eps must be a finite number (received ${e}).`);if(!Number.isFinite(i.epsMax)||i.epsMax<0)throw new RangeError(`DamageState.epsMax must be a finite number >= 0 (received ${i.epsMax}).`);let r=kn(t,n),s=e>i.epsMax?e:i.epsMax,a=i.ruptured||s>r.epsR,o=a?1:Dc(s,t,r),l=!a&&e===s,c=!a&&s>0&&e<s,h;a?h=0:l?h=Ho(e,t,r):h=e>0?(1-o)*Vo(e,t,r):0;let d=t.f*t.A,u=d*h,f=u/d,g=u/r.Fult*100,x=(1-o)*r.k,m=Nc(e,l,o,a,t,r),p=a?"Ruptured":Fc(e,t,r);return{state:Object.freeze({epsMax:s,ruptured:a}),sigma:h,D:o,zone:p,force:u,sigmaDisplay:f,loadRatioPct:g,residualStiffness:x,tangentStiffness:m,isUnloading:c}}function Oc(i,e,t,n=ke,r){Ps(n,t);let{L:s,deltaL:a,eps:o}=Ds(e,t);return{...Wo(i,o,n,r),L:s,deltaL:a,eps:o}}function zr(i,e,t){return i<e?e:i>t?t:i}var ud=new WeakMap;function dd(i){for(let n=0;n<i.length;n++){let r=i[n];if(!Number.isFinite(r.s)||r.s<0||r.s>1)throw new RangeError(`Cross-section sample coordinate s must lie in [0, 1] (received ${r.s}).`);if(!Number.isFinite(r.area)||r.area<=0)throw new RangeError(`Cross-section sample area must be > 0 mm^2 (received ${r.area} at s=${r.s}).`)}let e=[...i].sort((n,r)=>n.s-r.s),t=[];for(let n=0;n<e.length;n++){let r=e[n],s=t[t.length-1];s!==void 0&&s.s===r.s?r.area<s.area&&(t[t.length-1]={s:r.s,area:r.area}):t.push({s:r.s,area:r.area})}return t}function O0(i,e){if(!Number.isFinite(e))throw new RangeError(`Normalized coordinate s must be finite (received ${e}).`);let t=zr(e,0,1),n=i[0],r=i[i.length-1];if(t<=n.s)return n.area;if(t>=r.s)return r.area;for(let s=0;s<i.length-1;s++){let a=i[s],o=i[s+1];if(t>=a.s&&t<=o.s){let l=(t-a.s)/(o.s-a.s);return a.area+l*(o.area-a.area)}}return r.area}function $o(i){if(typeof i=="object"&&i!==null&&!Array.isArray(i))return ud.get(i)}function _i(i){if(!Array.isArray(i)||i.length===0)throw new RangeError("Cross-section sample profile must contain at least one sample.");let e=dd(i),t=e.length,n=new Float64Array(t),r=new Float64Array(t);for(let u=0;u<t;u++){let f=e[u];n[u]=f.s,r[u]=f.area}let s=t-1,a=n[0],o=r[0],l=n[s],c=r[s],d=Object.freeze({kind:"prepared-cross-section-profile",get sValues(){return new Float64Array(n)},get areaValues(){return new Float64Array(r)},evaluate:u=>{if(!Number.isFinite(u))throw new RangeError(`Normalized coordinate s must be finite (received ${u}).`);let f=zr(u,0,1);if(f<=a)return o;if(f>=l)return c;let g=0,x=s;for(;x-g>1;){let T=g+x>>>1;n[T]<=f?g=T:x=T}let m=n[g],p=n[x],M=r[g],S=r[x],b=(f-m)/(p-m);return M+b*(S-M)}});return ud.set(d,{sValues:n,areaValues:r}),d}function Yi(i,e=ke,t){if(!Number.isFinite(i))throw new RangeError(`Normalized coordinate s must be finite (received ${i}).`);let n=zr(i,0,1);if(t===void 0)return e.A;if(typeof t=="function"){let r=t(n);if(!Number.isFinite(r)||r<=0)throw new RangeError(`Cross-section profile A(${n}) must return a finite value > 0 mm^2 (received ${r}).`);return r}if(Array.isArray(t)){if(t.length===0)return e.A;let r=dd(t);return O0(r,n)}if($o(t)!==void 0)return t.evaluate(n);throw new RangeError("Invalid CrossSectionProfile: unrecognized or forged profile object. Use prepareCrossSectionProfile(), CrossSectionSample[], or a function.")}function k0(i,e,t,n=1e-9){let r=(Math.sqrt(5)-1)/2,s=e,a=t,o=a-r*(a-s),l=s+r*(a-s),c=i(o),h=i(l);for(let d=0;d<80&&a-s>n;d++)c<h?(a=l,l=o,h=c,o=a-r*(a-s),c=i(o)):(s=o,o=l,c=h,l=s+r*(a-s),h=i(l));return .5*(s+a)}function Vr(i,e=ke,t=1e3){let[n,r]=e.splitBounds,s=e.defaultSplitS;if(i===void 0)return s;if(typeof i!="function"){let m,p;if(Array.isArray(i)){if(i.length===0)return s;m=_i(i),p=$o(m)}else{if(p=$o(i),p===void 0)throw new RangeError("Invalid CrossSectionProfile: unrecognized or forged profile object. Use prepareCrossSectionProfile(), CrossSectionSample[], or a function.");m=i}let M=[n,r],{sValues:S}=p;for(let v=0;v<S.length;v++){let y=S[v];y>n&&y<r&&M.push(y)}let b=1/0,T=-1/0,A=M.map(v=>{let y=m.evaluate(v);return y<b&&(b=y),y>T&&(T=y),{s:v,area:y}});if(T-b<=1e-12)return s;let L=A[0].s,P=1/0;for(let v of A)if(v.area<=b+1e-12){let y=Math.abs(v.s-s);y<P&&(P=y,L=v.s)}return zr(L,n,r)}let a=Math.max(20,t),o=(r-n)/a,l=m=>{let p=i(m);if(!Number.isFinite(p)||p<=0)throw new RangeError(`Cross-section profile A(${m}) must return a finite value > 0 mm^2 (received ${p}).`);return p},c=1/0,h=-1/0,d=0;for(let m=0;m<=a;m++){let p=n+m*o,M=l(p);M<c&&(c=M,d=m),M>h&&(h=M)}if(h-c<=1e-12)return s;let u=n+Math.max(0,d-1)*o,f=n+Math.min(a,d+1)*o,g=k0(l,u,f),x=[{s:g,area:l(g)},{s:n,area:l(n)},{s:r,area:l(r)}];return x.sort((m,p)=>m.area-p.area),zr(x[0].s,n,r)}function Hr(i=ke,e){if(e===void 0||Array.isArray(e)&&e.length===0)return i.A;let t=Vr(e,i);return Yi(t,i,e)}function kc(i,e,t=ke,n){if(!Number.isFinite(i))throw new RangeError(`Force must be a finite number (received ${i}).`);if(!Number.isFinite(e))throw new RangeError(`Normalized coordinate s must be finite (received ${e}).`);let r=Yi(e,t,n);return i===0?0:i/(t.f*r)}function Bc(i,e=ke,t,n){let r=i.length,s=n??new Float64Array(r);if(s.length<r)throw new RangeError(`Output Float64Array length (${s.length}) must be >= vertex count (${r}).`);if(t===void 0||Array.isArray(t)&&t.length===0){let o=e.A;for(let l=0;l<r;l++){let c=i[l];if(!Number.isFinite(c))throw new RangeError(`sCoords[${l}] must be finite (received ${c}).`);s[l]=o}return s}if(typeof t=="function"){for(let o=0;o<r;o++){let l=i[o];if(!Number.isFinite(l))throw new RangeError(`sCoords[${o}] must be finite (received ${l}).`);let c=zr(l,0,1),h=t(c);if(!Number.isFinite(h)||h<=0)throw new RangeError(`Cross-section profile A(${c}) must return a finite value > 0 mm^2 (received ${h}).`);s[o]=h}return s}let a;if(Array.isArray(t))a=_i(t);else if($o(t)!==void 0)a=t;else throw new RangeError("Invalid CrossSectionProfile: unrecognized or forged profile object. Use prepareCrossSectionProfile(), CrossSectionSample[], or a function.");for(let o=0;o<r;o++)s[o]=a.evaluate(i[o]);return s}function zc(i,e,t=ke,n){if(!Number.isFinite(i))throw new RangeError(`Force must be a finite number (received ${i}).`);if(!Number.isFinite(t.f)||t.f<=0)throw new RangeError(`Parameter "f" must be a finite number > 0 (received ${t.f}).`);let r=e.length,s=n??new Float64Array(r);if(s.length<r)throw new RangeError(`Output Float64Array length (${s.length}) must be >= vertex count (${r}).`);let a=i/t.f;for(let o=0;o<r;o++){let l=e[o];if(!Number.isFinite(l)||l<=0)throw new RangeError(`vertexAreas[${o}] must be a finite number > 0 mm^2 (received ${l}).`);s[o]=i===0?0:a/l}return s}function Vc(i=ke,e,t){let n=kn(i,t),r=Hr(i,e);return n.sigmaUlt*(i.A/r)}function Xo(i,e,t,n=ke){if(!Number.isFinite(i)||!Number.isFinite(e)||!Number.isFinite(t))throw new RangeError(`computeFrayingWeight arguments must be finite (received s=${i}, sStar=${e}, D=${t}).`);if(t<=0)return 0;let r=(i-e)/n.frayingSigma;return t*Math.exp(-r*r)}function Hc(i,e){if(!Number.isFinite(i[0])||!Number.isFinite(i[1])||!Number.isFinite(i[2]))throw new RangeError(`Vector "${e}" must contain only finite coordinates (received [${i[0]}, ${i[1]}, ${i[2]}]).`)}function pd(i){if(!Number.isFinite(i.zeta)||i.zeta<=0||i.zeta>=1)throw new RangeError(`Damping ratio zeta must be in (0, 1) (received ${i.zeta}).`);if(!Number.isFinite(i.omegaN)||i.omegaN<=0)throw new RangeError(`Natural frequency omegaN must be > 0 (received ${i.omegaN}).`)}function fd(i,e=ke){if(!Number.isFinite(i))throw new RangeError(`Recoil time t must be finite (received ${i}).`);if(pd(e),i<=0)return 0;let{zeta:t,omegaN:n}=e,r=Math.sqrt(1-t*t),s=n*r;return 1-Math.exp(-t*n*i)*(Math.cos(s*i)+t/r*Math.sin(s*i))}function md(i,e=ke){if(!Number.isFinite(i))throw new RangeError(`Recoil time t must be finite (received ${i}).`);if(pd(e),!Number.isFinite(e.snapTime)||e.snapTime<=0)throw new RangeError(`Recoil snapTime must be a finite number > 0 (received ${e.snapTime}).`);return i<=0?0:i>=e.snapTime?1:fd(i,e)}function gd(i){let{pF:e,pT:t,u:n,dAtRupture:r,sStar:s}=i;if(Hc(e,"pF"),Hc(t,"pT"),Hc(n,"u"),!Number.isFinite(r)||r<0)throw new RangeError(`Rupture displacement dAtRupture must be a finite number >= 0 mm (received ${r}).`);if(!Number.isFinite(s)||s<Ut.splitS.min||s>Ut.splitS.max)throw new RangeError(`Split coordinate sStar must lie within [${Ut.splitS.min}, ${Ut.splitS.max}] (received ${s}).`);let a=_n(t,e),o=Pn(a);if(!Number.isFinite(o)||o<=0)throw new RangeError(`Ligament rest length L0 must be > 0 (received ${o} mm).`);let l=vi(n),c=bn(t,Yt(l,r)),h=_n(c,e),d=Pn(h);if(!Number.isFinite(d)||d<=0)throw new RangeError(`Stretched ligament length L must be > 0 (received ${d} mm).`);let u=Yt(h,1/d),f=bn(e,Yt(u,s*d)),g=bn(e,Yt(u,s*o)),x=_n(c,Yt(u,(1-s)*o));return{L0:o,L:d,eHat:u,pStart:f,femoralEnd:g,tibialEnd:x}}function Gc(i,e,t=ke){let{pStart:n,femoralEnd:r,tibialEnd:s}=gd(e),a=md(i,t),o=bn(n,Yt(_n(r,n),a)),l=bn(n,Yt(_n(s,n),a));return{u:a,femoralTip:o,tibialTip:l,snappedToRest:i>=t.snapTime}}var tn={kref:{min:50,max:600,unit:"N/mm",band:[214,270]},FultRef:{min:400,max:5e3,unit:"N",band:[2003,2317]},A:{min:10,max:120,unit:"mm²",band:[38.7,43.9]},L0:{min:15,max:50,unit:"mm"},tau:{min:0,max:.05,unit:"1"},f:{min:.1,max:1,unit:"1"},ry:{min:.7,max:1,unit:"1"},deltaEpsS:{min:0,max:.15,unit:"1"}},Jn=Object.keys(tn);function Qn(i){if(i&&typeof i=="object"&&!Object.isFrozen(i)){for(let e of Object.values(i))Qn(e);Object.freeze(i)}return i}var Mt=(i,e,t)=>{throw new Oe("input",i,e,String(t),"edit")};function Zi(i,e,t,n){return(!Number.isFinite(e)||e<t||e>n)&&Mt(i,`[${t}, ${n}]`,e),e}function vd(i,e,t){(!i||typeof i!="object"||Array.isArray(i)||!Object.keys(i).length)&&Mt("parameters",Jn.join(", "),i),e!==void 0&&(!e||typeof e!="object"||Array.isArray(e))&&Mt("units","SI",e);for(let n of Object.keys(e??{}))(!Object.hasOwn(i,n)||!Object.hasOwn(tn,n)||e[n]!==tn[n].unit)&&Mt(n+".unit",tn[n]?.unit??"SI",e[n]);for(let n of Object.keys(i))Object.hasOwn(tn,n)||Mt("parameter",Jn.join(", "),n),n==="L0"&&t.geometryMode==="anatomical"&&Mt(n,"‖pT − pF‖",i[n]),(n==="ry"||n==="deltaEpsS")&&t.legacy&&Mt(n,"Legacy = 0",i[n]),Zi(n,i[n],tn[n].min,tn[n].max)}function yd(i){let e=1n,t=0;for(let n of i){let[r,s="0"]=n.toString().split("e"),[a,o=""]=r.split(".");e*=BigInt(a+o),t+=Number(s)-o.length}return[e,t]}function Wc(i,e=!1){for(let o of Jn){if(o==="L0"&&e)continue;let{min:l,max:c}=tn[o];Zi(o,i[o],l,c)}let[t,n]=yd([2,i.ry,i.FultRef]),[r,s]=yd([i.tau,i.kref,i.Lref]),a=Math.min(n,s);return t*10n**BigInt(n-a)<r*10n**BigInt(s-a)&&Mt("epsY","2 ry FultRef ≥ τ kref Lref",`${2*i.ry*i.FultRef} < ${i.tau*i.kref*i.Lref}`),Jn.filter(o=>{let l=tn[o].band;return!!l&&(i[o]<l[0]||i[o]>l[1])})}function $c(i){if(!i.anatomy)return i.defaults;let{geometry:e,area:t}=i.anatomy;return Is(e,{...i.defaults,A:t,L0:Pn(_n(e.pT,e.pF))})}var _d=new WeakMap,Ns=i=>_d.get(i);function Gr(i,e={},t=!1){let n=$c(i),r=i.anatomy;r&&Object.hasOwn(e,"L0")&&Mt("L0","‖pT − pF‖",e.L0);let s={...n,...e,...t?{ry:1,deltaEpsS:0}:{}},a=Wc(s,!!r),o=$i(s),l=r?.geometry??Uc(o.L0,i.angle),c=Xi(o),{dFail:h,dMax:d}=Fs(c,l,o),u=m=>Br(m,l),f=r?.samples?.map(({s:m,area:p})=>({s:m,area:p*(o.A/r.area)})),g=f?_i(f):void 0,x=Qn({specimen:r?.specimen??"numerical",version:r?.version??"1",digest:r?.digest??"",geometryMode:r?"anatomical":"no-model",geometry:l,params:o,landmarks:c,dFail:h,dMax:d,dToe:u(c.deltaToe),dYield:u(c.deltaLy),dPeak:u(c.deltaLp),pullAngleDeg:r?.pullAngleDeg??i.angle,samples:f,areaSource:r?.areaSource??"assumed",sStar:Vr(g,o),areaMin:Hr(o,g),ceiling:Vc(o,g,c),warnings:a,legacy:t,sensitivity:Jn.some(m=>o[m]!==n[m])});return g&&_d.set(x,g),x}function ji(i,e,t){Zi("d",e,0,i.dMax);let{geometry:n,params:r,landmarks:s,sStar:a}=i,o=Oc(t?.state??Go(),e,n,r,s),l=t?o.eps===t.eps?t.direction:o.eps<t.eps?"unloading":o.eps<t.state.epsMax?"reloading":"loading":"rest",c=l==="unloading"&&o.D>0&&e>0&&!o.state.ruptured,h=t?.rupture??(o.state.ruptured?{...n,dAtRupture:e,sStar:a}:null);return Qn({...o,d:e,direction:l,remaining:r.f*(1-o.D),status:c?"damaged":o.zone,rupture:h,reachedPeak:o.state.epsMax>=s.epsP,largestObservedForce:Math.max(t?.largestObservedForce??0,o.force)})}function Ki(i,e,t,n=!0){let r=Math.min(t,i.params.snapTime);return Qn({time:r,running:!!e.rupture&&n&&r<i.params.snapTime,tips:e.rupture?Gc(r,e.rupture,i.params):null})}function B0(i,e){let t=Yt(e,-i);return{axis:e,force:t,anteriorBalance:-t[0],transverseMagnitude:Math.hypot(t[1],t[2])}}function qo(i,e,t){let{pF:n,pT:r,u:s}=i.geometry;return B0(t,vi(_n(bn(r,Yt(s,e)),n)))}function Xc(i,e,t){return Wo(t??Go(),e,i.params,i.landmarks)}function Us(i,e,t){return kc(e,t,i.params,Ns(i))}function Mn(i){function e(o,l,c){throw new Oe(i,o,l,typeof c=="object"?JSON.stringify(c)?.slice(0,180):String(c))}function t(o,l,c){l!==c&&e(o,String(c),l)}function n(o,l,c=!1){return(!Number.isFinite(l)||c&&l<=0)&&e(o,c?"> 0":"ℝ",l),l}function r(o,l,c,h=1e-7){Math.abs(n(o,l)-c)<=h||e(o,`${c} ± ${h}`,l)}function s(o,l,c){return(!Array.isArray(l)||l.length!==3)&&e(o,"[x, y, z]",l),l.forEach((h,d)=>{n(o+"["+d+"]",h),c&&r(o+"["+d+"]",h,c[d],1e-10)}),[l[0],l[1],l[2]]}function a(o,l,c){for(let[h,d]of Object.entries(c))t(o+"."+h,l?.[h],d)}return{bad:e,eq:t,num:n,near:r,vec:s,record:a}}function bd(i,e){let{record:t,eq:n,num:r,bad:s}=Mn(i);n("schema",e?.schema,wn.schemas.manifest),n("spec",e.spec,wn.specification),n("core",e.core,wn.core),t("units",e.units,{length:"mm",area:"mm²",time:"s",stiffness:"N/mm",force:"N",stress:"MPa",strain:"1",angle:"deg",frequency:"rad/s"}),t("signs",e.signs,{pull:"+X",strain:"tensile-positive",force:"tensile-magnitude"}),n("strainSource",e.strainSource,"straight-attachment-distance"),n("wrappedLength",e.wrappedLength,"visual-only");let a=r("noModel.pullAngleDeg",e.noModel?.pullAngleDeg);(a<0||a>90)&&s("noModel.pullAngleDeg","0…90°",a);let o=e.reference;for(let l of Object.keys(ke))l!=="splitBounds"&&r("reference."+l,o?.[l]);Array.isArray(o.splitBounds)||s("reference.splitBounds","[0.25, 0.75]",o.splitBounds),t("reference",o,{Lref:30,Aref:40,L0:30,A:40});try{return Wc(o),{angle:a,defaults:$i(o)}}catch(l){if(l instanceof Oe)throw new Oe(i,"reference."+l.field,l.expected,l.actual);return s("reference","Table 3",String(l))}}function qc(i,e){let{eq:t,near:n,record:r,vec:s}=Mn(i),a="coordinate_frame";r(a,e,{handedness:"right_handed",side:"left",mirrored:!1}),r(a+".axes",e.axes,{"+X":"anterior","+Y":"proximal","+Z":"medial (subject right)"}),n(a+".det",e.det,1);let o=e.T_source_to_vbl;t(a+".T.length",o?.length,4);let l=[];for(let u=0;u<3;u++){t(a+".T.row",o[u]?.length,4);let f=s(a+".T["+u+"]",o[u].slice(0,3));n(a+".T.r",Pn(f),1);for(let g of l)n(a+".T.orth",kr(f,g),0);l.push(f),Mn(i).num(a+".T.t",o[u][3])}t(a+".T[3]",o[3]?.join(","),"0,0,0,1");let[c,h,d]=l;n(a+".T.det",c[0]*(h[1]*d[2]-h[2]*d[1])-c[1]*(h[0]*d[2]-h[2]*d[0])+c[2]*(h[0]*d[1]-h[1]*d[0]),1)}var Yc=["femur","tibia","acl","acl_stump_femoral","acl_stump_tibial",...Object.keys(Kt)],Md={length:"mm",glb_length:"m",glb_to_canonical_mm:1e3,science_length:"mm",time:"s",volume:"mm³",area:"mm²",force:"N",stress:"MPa"};function Sd(i,e,t){let{eq:n,record:r,bad:s}=Mn(i);n("schema_version",e?.schema_version,wn.schemas.knee),n("specimen_id",e.specimen_id,t.id),n("package_version",e.package_version,t.version),n("frozen",e.frozen,!0),n("default_tier",e.default_tier,t.tier),n("glb_to_canonical_mm",e.glb_to_canonical_mm,1e3),r("units",e.units,Md),qc(i,e.coordinate_frame),n("license.spdx",e.license?.spdx,"CC-BY-4.0"),n("bio_f7_model_mode_enabled",e.bio_f7_model_mode_enabled,!1),(!Array.isArray(e.assets)||!Array.isArray(e.documents))&&s("assets / documents","[]",null),(!Array.isArray(e.license.grants)||typeof e.license.authors!="string"||!e.license.authors.trim()||!e.license.dois||Object.keys(e.license.dois).length<3||!Object.values(e.license.dois).every(o=>o?.value&&o?.role))&&s("license","credit and identifiers",e.license);let a={};for(let o of Yc){let l=e.roles?.[o],c=o in Kt?"layers":t.tier;n(o+".optional",l?.optional,o in Kt),n(o+".load_bearing",l.load_bearing,o==="acl");let h=l.tiers?.[c]?.glb;h?.path||s(o+".glb","path",h);let d=e.assets.filter(u=>u?.path===h.path);n(o+".inventory",d.length,1),r(o,d[0],{role:o,format:"glb",tier:c,runtime_load:!0,length:"m",sha256:h.sha256,size_bytes:h.size_bytes}),a[o]=h}return a}function z0(i,e,t,n){let{num:r,near:s,bad:a}=Mn(i);if(t!==void 0&&r("A_mid_mm2",t,!0),e===void 0)return{area:t??n,areaSource:t===void 0?"assumed":"midpoint",samples:void 0};if(!Array.isArray(e)||e.length<2)return a("profile.samples","[s, A(s)]",e);let o=e.map((c,h)=>{let d="profile.samples["+h+"]",u=r(d+".s",c?.s);return(u<0||u>1||h>0&&u<=e[h-1].s)&&a(d+".s","0 ≤ sᵢ₋₁ < sᵢ ≤ 1",u),{s:u,area:r(d+".area",c?.area,!0)}});s("profile.s0",o[0].s,0),s("profile.s1",o.at(-1).s,1);let l=Yi(.5,ke,_i(o));return t!==void 0&&s("A_mid_mm2",t,l),{area:t??l,areaSource:"profile",samples:o}}function wd(i,e,t,n,r){let{num:s,near:a,vec:o,eq:l,bad:c}=Mn(i);qc(i,e?.coordinate_frame);let h=e.metrics,d=e.insertions?.feb_surface_area_weighted,u=o("metrics.pF_mm",h?.pF_mm),f=o("metrics.pT_mm",h.pT_mm),g=o("metrics.u_hat",h.u_hat,[1,0,0]);o("u_hat.source_tibial_jcs_mri.vector",e.u_hat?.source_tibial_jcs_mri?.vector,g);let x={pF:u,pT:f,u:g};for(let[T,A]of[u,f].entries()){o("canonical_mm["+T+"]",d?.canonical_mm?.[T],A);let L=o("source_mm["+T+"]",d.source_mm?.[T]);for(let P=0;P<3;P++){let v=e.coordinate_frame.T_source_to_vbl[P];a("T_source_to_vbl["+P+"]",kr(L,v)+v[3],A[P],1e-6)}}let m=qi(x),p=180/Math.PI*Math.acos(m.b/m.L0);a("metrics.L0_mm",s("L0_mm",h.L0_mm,!0),m.L0),a("insertions.L0_mm",d.L0_mm,m.L0),a("metrics.b_mm",h.b_mm,m.b),a("metrics.theta_deg",h.theta_deg,p);for(let T of["L0_mm","pF_mm","pT_mm","u_hat","A_mid_mm2","A_min_mm2","s_star","theta_deg","d_fail_mm"])l("manifest."+T,JSON.stringify(h[T]),JSON.stringify(t.landmarks_summary?.[T]));Array.isArray(e.profile?.samples)||c("profile.samples","A(s)",e.profile?.samples);let M=z0(i,e.profile.samples,h.A_mid_mm2,r.defaults.A),S=Is(x,{...r.defaults,L0:m.L0,A:M.area}),b=_i(M.samples);return a("metrics.A_min_mm2",h.A_min_mm2,Hr(S,b)),a("metrics.s_star",h.s_star,Vr(b,S)),a("metrics.d_fail_mm",h.d_fail_mm,Fs(Xi(S),x,S).dFail),o("rupture_split.plane_normal",e.rupture_split?.plane_normal,vi(m.r0)),o("rupture_split.plane_point",e.rupture_split?.plane_point,bn(u,Yt(m.r0,h.s_star))),Qn({specimen:n.id,version:n.version,digest:n.sha256,geometry:x,pullAngleDeg:p,...M})}function Td(i,e,t){let{record:n,eq:r,bad:s}=Mn(i);n("identity",e,{specimen_id:t.specimen_id,package_version:t.package_version,primary:"feb_surface_area_weighted"}),n("units",e.units,Md),qc(i,e.coordinate_frame);let a=e.demographics;for(let[o,l]of Object.entries({height:"m",age:"year",weight:"kg"}))r("demographics."+o+".unit",a?.[o]?.unit,l),Number(a[o].value)>0&&Number.isFinite(Number(a[o].value))||s("demographics."+o,"> 0",a[o].value);return r("demographics.side",a.side?.value,"left"),a.sex?.value||s("demographics.sex","value",a.sex),{demographics:a,credit:t.license}}var Ed={caption:"Isolated-ACL tensile experiment — displacements are not clinical Lachman values.",title:"Biosolid Mechanics",damaged:"Unloading - damaged",damagedTip:"Permanent fibre damage has occurred. Unloading follows a weaker, less stiff elastic path than the intact ligament.",locked:"Rest length comes from the two attachment points. Editing it would distort the loaded knee.",loading:"Preparing LAB-01",restore:"Restore the listed resource from the original package, then retry.",edit:"Check the value and its unit. The previous experiment is unchanged.",update:"Enable hardware-accelerated WebGL 2 and reopen the lab.",retry:"Retry",failed:"Unable to open the experiment",expected:"Expected",actual:"Received",diagnostic:"Diagnostic",orbitTip:"Drag to orbit, right or middle drag to pan, and scroll to zoom. Use the view menu for standard anatomical views.",pF:"Femoral attachment",pT:"Tibial attachment",sStar:"Minimum-area split",uHat:"Anterior pull axis",compass:"A anterior (+X) · P proximal (+Y) · Me medial (+Z) · Left knee",aclVector:"ACL on tibia",pullVector:"Anterior balance",aclVectorShort:"ACL",pullVectorShort:"Pull +X",fxShort:"X",fyShort:"Y",fzShort:"Z",transverseShort:"YZ",forcesShort:"Forces",fx:"Anterior X",fy:"Proximal Y",fz:"Medial Z",transverse:"Transverse YZ",unitN:"N",axisA:"A",axisP:"P",axisMe:"Me",labelF:"pF",labelT:"pT",labelS:"s*",labelU:"û",axisHint:"Camera orientation",knee:"Left knee",anatomy:"Measured anatomy",numerical:"No model",sensitivity:"Sensitivity mode",legend:"Local stress",scaleTip:"Stress along the ACL in MPa. The upper limit uses the smallest area in the middle half of the ligament. End colours saturate without changing the values.",vectorTip:"Arrows use one scale. The ACL pulls toward the femur. The balancing pull acts on the anterior axis only. The YZ magnitude combines two transverse components. No joint contact force is calculated.",forceLegend:"Force vectors",neutral:"No tension",pulling:"Elastic loading",tearing:"Progressive tear",recoiling:"Recoil",rupture:"Ruptured",approx:"visual approximation",slow:"slow motion – visual approximation",assumption:"teaching assumption",teaching:"teaching interpretation",showModel:"Show anatomy",hideModel:"Hide anatomy",noModelFE:"Replay requires a compatible knee and isolated anterior-loading dataset.",passive:"No eligible FE dataset. Passive flexion cannot represent isolated anterior loading.",unavailable:"Contact not modelled",visualFailure:"Wrapping unavailable. Restore the matching surface map before inspecting the model.",brand:"VBL",id:"LAB-01",home:"Home",overview:"Lab overview",help:"Help",settings:"Settings",about:"About",close:"Close",view:"View",camera:"Camera",oblique:"Anterolateral ¾",anterior:"Anterior",posterior:"Posterior",medial:"Medial",lateral:"Lateral",proximal:"Proximal",focus:"ACL close-up",femoralShort:"Femoral",tibialShort:"Tibial",bothShort:"Both",femoralCap:"Femoral tear face",tibialCap:"Tibial tear face",resetView:"Reset view",layers:"Layers",compare:"Compare",landmarks:"Landmarks",vectors:"Force vectors",components:"Signed components",opacity:"Bone opacity",opacityTip:"Fade the femur and tibia to see the ACL. The measured attachments stay fixed to their bones.",measured:"Measured",mri:"MRI pose",literature:"Literature",fe:"FE replay",feTitle:"Finite element replay",feTip:"Replay displays only supplied steps from compatible isolated anterior loading. Analytical failure and recoil are disabled.",feBadge:"demonstration model output",mode:"Experiment mode",specimen:"Specimen",quality:"Quality",study:"Isolated ACL tension",live:"Live response",unitsInfo:"Units and quantities",toeShort:"Toe",linearShort:"Linear",damageShort:"Damage",softShort:"Softening",rupturedShort:"Ruptured",Toe:"Toe",Linear:"Linear",ProgressiveFailure:"Progressive fibre failure (damage)",Softening:"Softening",Ruptured:"Ruptured",ToeTip:"Wavy (crimped) collagen fibres are straightening – little force is needed.",LinearTip:"Fibres are straight and stretch elastically. Let go now and the ligament returns to its length.",ProgressiveFailureTip:"Yield passed – individual fibres are tearing. This damage is permanent: move back and you will see a weaker ligament.",SofteningTip:"Peak load passed – fibres fail faster than load is carried; force falls.",RupturedTip:"Complete rupture at the thinnest (highest-stress) section. The stumps spring back as stored elastic energy is released (slow motion).",ruptureMessage:"Complete rupture at d = {dfail} mm. Peak load {Fult} N (σ = {sigma} MPa) was reached at d = {dp} mm.",noLatch:"Failure boundary. Complete loss of load, with separation only above the threshold.",atLimit:"At threshold",joined:"Zero load · tear faces still joined",atRest:"At rest",retained:"Damage retained",loadingStatus:"Loading",reloading:"Reloading",unloading:"Unloading",paused:"Paused",reset:"Reset",resetTip:"Return to zero displacement and clear this loading history. Keep the parameters and saved results.",startOver:"Reset to start a new experiment.",cleared:"History reset for the new settings.",resetDone:"Displacement and damage reset.",historyReset:"Applying a change starts a fresh history.",newExperiment:"Fresh specimen loaded",play:"Play",pause:"Pause",recoil:"Recoil",resume:"Resume",speed:"Pull speed",speedTip:"Anterior displacement per second. Playback speed does not affect the force law.",recoilRate:"Recoil speed",rateTip:"Fraction of model speed. A setting of 0.25× displays 0.60 s of recoil in 2.40 s.",slider:"Tibial displacement",sliderTip:"The tibia moves anteriorly along the fixed X axis. The range ends at 1.2 times the predicted failure displacement.",step:"FE step",stepTip:"Choose a recorded step. Values between recorded displacements are unavailable.",zone:"Mechanical zone",phase:"Visual stage",history:"Damage history",predict:"Predicted peak",peakReached:"Peak reached",peakTip:"The predicted peak is the maximum tensile force for this configuration. Peak reached means the loading history crossed the peak strain, even if the slider skipped it.",observed:"Largest sampled load",previous:"Previous",previousTip:"Previous parameter envelope. This curve is separate from saved 3D overlays.",envelope:"Envelope",path:"Damaged path",plot:"Response curves",yield:"Yield",peak:"Peak",failure:"Rupture",chartForce:"Force",chartStress:"Stress",chartLocal:"Along ACL",forcePlot:"Force vs. elongation",stressPlot:"Stress vs. strain",localPlot:"Stress along the ligament",xForce:"Elongation ΔL (mm)",yForce:"Force F (N)",xStress:"Strain ε (%)",yStress:"Stress σ (MPa)",xLocal:"Position sL₀ (mm)",yLocal:"Local σ (MPa)",xFE:"Displacement d (mm)",yFE:"Recorded force (N)",stretchFE:"Mean stretch",stressFE:"Mean stress",stretchFETip:"Mean of the supplied per-vertex stretch ratios, dimensionless.",stressFETip:"Arithmetic mean of recorded vertex stresses. No analytical stress calculation is mixed into replay.",fePlot:"Recorded force vs. displacement",invariance:"With fixed reference calibration, f, A and L₀ change structural force. The σ–ε curve and Eapp stay fixed. Tissue settings τ, rᵧ and Δεs change its shape.",localHint:"Position runs from the femoral to the tibial attachment. The vertical line marks the split in the middle half.",splitLabel:"Split",actualStep:"Current",valueF:"Force",valueSigma:"Stress",valueEps:"Strain",valueD:"Damage",valueL:"Length",valueDelta:"Elongation",valueR:"Load ratio",valueRemaining:"Fibres left",valueKt:"Tangent kₜ",valueKres:"Residual kᵣₑₛ",valueE:"Eapp",valueDmm:"Displacement",valueUlt:"Ultimate stress",valueK:"Stiffness",valueFail:"Failure at",valueFpeak:"Peak load",valueFpeakD:"Peak at",valueFtip:"Total resisting force along the ACL in newtons (N). At the same strain and damage, force scales with cross-sectional area and initial intact fibre fraction.",valueSigmatip:"Nominal stress σ = F / (f·A) is tensile force per unit intact load-bearing area in MPa. It equals F / A when f = 100%. The colour map uses each section’s local area.",valueEpstip:"Engineering strain is relative stretch, ε = ΔL / L₀. The card displays it as a percentage of resting length.",valueDtip:"Permanent loss of structural stiffness as fibres fail. Damage follows the largest strain reached and cannot decrease when you unload.",valueLtip:"Current straight distance between the femoral and tibial ACL attachments as the tibia moves forward. Visual wrapping does not change this length.",valueDeltatip:"Increase in ligament length beyond its resting length, ΔL = L − L₀, measured in mm.",valueRtip:"Current tensile force as a percentage of this configuration’s ultimate load, R = F / Fult × 100%.",valueRemainingtip:"Estimated share of load-bearing fibres left, f(1 − D). It reaches zero at rupture. This is a teaching interpretation of damage, not a measured fibre count.",valueKttip:"Instantaneous slope of the force–elongation curve, dF / dΔL, in N/mm. A negative slope means force falls as stretch increases.",valueKrestip:"Remaining elastic stiffness during damaged unloading and reloading, (1 − D)k. More damage leaves a weaker elastic response.",valueEtip:"Slope of the linear stress–strain region in MPa. Eapp = kref Lref / Aref stays constant when area, length or intact fibre fraction changes.",valueDmmTip:"Forward translation of the tibia relative to the fixed femur along the anterior pull axis, measured in millimetres (mm).",valueUlttip:"Ultimate nominal tissue stress from reference force divided by reference area.",valueKtip:"Structural stiffness of the active specimen, including its intact fibre fraction.",valueFailtip:"A strict exceedance of the failure strain permanently separates the ACL.",valueFpeaktip:"Maximum tensile force this specimen configuration can sustain before losing load capacity.",valueFpeakDtip:"Displacement that corresponds to the peak strain.",mm:"mm",perSecond:"mm/s",mpa:"MPa",perLength:"N/mm",areaUnit:"mm²",one:"ratio",percent:"%",metre:"m",kg:"kg",year:"years",before:"Saved",now:"Current",info:"Information",stressLine:"Nominal stress",referenceBand:"Reference band",belowBand:"below reference",aboveBand:"above reference",parameters:"Parameters",changes:"Edited",sensitivityTip:"A copy of the specimen or reference settings has been changed. The measured anatomy and original cross sections are preserved.",pinResult:"Save result",clearResult:"Clear result",compareHint:"Save the current numerical result, then change a parameter or switch to a no-model experiment. The saved result stays fixed.",pinDone:"Result saved for comparison.",emptyResult:"No saved result",results:"Numerical results",ghosts:"Ghost overlays",ghost:"Ghost",ghostTip:"Tinted copies show the saved tibia and ACL in the same anatomical frame. The fixed femur is shared. Up to three snapshots can be compared.",saveGhost:"Save overlay",clearGhosts:"Clear overlays",savedGhost:"3D overlay saved",remove:"Remove",hide:"Hide",show:"Show",settingsHint:"Settings apply to this instance. A new mount restores the startup defaults.",newMode:"Changing specimens starts a new history and clears 3D overlays. Saved numbers stay available.",noModelTip:"Use the 45° reference specimen to explore length without deforming the measured knee.",noModelTitle:"Numerical specimen",noModelDetails:"Numerical geometry only. All charts and history controls remain active.",noGeometry:"3D controls require the measured specimen.",numericalMode:"No-model experiment",restoreAnatomy:"Load measured knee",goNumerical:"Use no-model experiment",assumptionTip:"A teaching parameter represents a modelling choice. It was not measured in this specimen.",assumedArea:"Default area",stumps:"Stump inspection",bothStumps:"Both stumps",showAll:"Show all",hideAll:"Hide all",startLayers:"Optional anatomy",layersTip:"These structures provide context at rest and do not carry load. Selections are restored at zero displacement.",layersHidden:"Optional layers are hidden while d > 0.",ligaments:"Other ligaments",menisci:"Menisci",cartilage:"Articular cartilage",extensor:"Adjacent bones & extensor",pcl:"Posterior cruciate ligament",mcl:"Medial collateral ligament",lcl:"Lateral collateral ligament",meniscus_medial:"Medial meniscus",meniscus_lateral:"Lateral meniscus",cartilage_femoral:"Femoral cartilage",cartilage_patellar:"Patellar cartilage",cartilage_tibial_medial:"Medial tibial cartilage",cartilage_tibial_lateral:"Lateral tibial cartilage",patella:"Patella",fibula:"Fibula",patellar_ligament:"Patellar ligament",quadriceps_tendon:"Quadriceps tendon",kref:"Reference stiffness",FultRef:"Reference ultimate force",A:"Structural area",L0:"Rest length",tau:"Toe strain",f:"Intact fibres",ry:"Yield ratio",deltaEpsS:"Softening span",defaultValue:"Default",range:"Allowed range",apply:"Apply changes",defaults:"Restore defaults",legacy:"Legacy mode",legacyTip:"Compare the five-zone response with three stages of loading in Legacy mode. Toe and linear loading lead to sudden rupture, without progressive damage or post-peak softening.",tissue:"Tissue response",structure:"Specimen geometry",reference:"Calibration",derived:"Derived properties",Woo:"Woo et al. (1991)",Siebold:"Siebold & Fujimaki",fileSource:"Loaded specimen",krefTip:"Linear stiffness of the intact reference ACL. Woo et al. (1991) reported 242 ± 28 N/mm for ages 22–35 at 30° flexion. This calibrates the apparent material modulus.",FultRefTip:"Peak failure force of the intact reference ACL. Woo et al. (1991) reported 2160 ± 157 N. Dividing by the reference area sets the material stress limit.",ATip:"Mid-substance cross-sectional area. The published band is 38.7–43.9 mm². An edit scales a copy of all sections, changing force at a given strain while preserving the stress–strain relation.",L0Tip:"Initial slack-free length of the numerical ligament. Without a 3D model, enter 15–50 mm. The default and calibration length are both 30 mm. Only the specimen length changes.",tauTip:"Teaching assumption based on a Blankevoort-type law. The nonlinear toe region ends at this strain.",fTip:"Initial share of intact load-bearing fibres. At 100% all fibres start intact. Lower values model a partial tear by uniform scaling, without changing intrinsic tissue stress.",ryTip:"Yield force divided by ultimate force. The 0.90 teaching value comes from an older donor cohort in Biercevicz et al. (2015).",deltaEpsSTip:"Dimensionless strain between peak and complete failure. The assumed width is qualitatively supported by Kennedy et al. (1976).",validOutside:"Accepted outside the reference band",validInside:"Within the reference band",feasible:"Yield strain would be below the end of the toe region. Reduce toe strain or reference stiffness, or increase the yield ratio or reference ultimate force.",invalid:"Enter a finite value within the supported range. The previous experiment is unchanged.",referenceTip:"An edit outside the published reference band is accepted with a warning. You can continue the experiment to explore sensitivity.",optIn:"Show ghost controls",currentData:"Current result",switchModel:"Change specimen",warning:"Reference check",fixed:"Read-only",restMarker:"Fixed anatomical length",loadMode:"Loading mode",direction:"Direction",controlGuide:"Drag to orbit · Right-drag to pan · Scroll to zoom",fieldGuide:"Hover or focus any information symbol for a definition. Use the arrow keys on the displacement slider for fine steps, or enter a value in millimetres. Play pulls at the chosen speed. Pause holds the current state.",scope:"What this lab represents",scopeBody:"The MRI pose is near full extension. Clinical Lachman testing uses 20–30° of knee flexion. Only the ACL carries load as the tibia moves along +X relative to the fixed femur. Pivoting, valgus, rotation and bone avulsion are outside this experiment.",bundleLine:"Anatomically, the ACL comprises anteromedial and posterolateral bundles; LAB-01 represents it as a single band.",safety:"Educational and research use · not a medical device / not for clinical diagnosis or surgical planning",visuals:"What the animation shows",visualBody:"Wrapping, narrowing, fraying and jagged tear relief are visual approximations. No contact forces are solved. Engineering strain uses the straight attachment distance. Both torn faces share a complementary pattern. Displayed tips follow a clearance correction where the analytical trajectory would enter bone.",recoilHelp:"The recoil is a teaching assumption. Damping ratio 0.5 and natural frequency 6π rad/s produce overshoot before settling at 0.60 s of model time. The mechanical law remains independent of playback speed.",stages:"Five animation stages",animation:"Rest, elastic loading, progressive tearing, rupture and recoil describe the drawing. The five mechanical zones below describe the material.",guidance:"Explore the response",tips:"Mechanical zones",insertionInfo:"Measured attachment offsets are preserved. No additional source prestrain is applied. The split uses the minimum area from 25% to 75% of the rest length.",unitsTitle:"Measured data and units",licenseTitle:"Data and attribution",credits:"Contributors",funding:"NIH support",versions:"Component versions",geometry:"Geometry",author:"Open Knee(s)",age:"Age",sex:"Sex",height:"Height",mass:"Mass",female:"Female",male:"Male",licensed:"Creative Commons Attribution 4.0 International (CC BY 4.0)",creditChanges:"LAB-01 uses rigid registration, a 5 µm cartilage repair, surface reduction, planar cuts, materials and format conversion. Wrapping and torn surfaces are applied at display time. The archive contains the licence, contributor acknowledgements and source digests.",creditExtra:"Craig Bennetts, Jason Halloran, Ceylan Colak, Robb Colbrunn, Tara Nagle, Steve Maas, Erica Neumann, Neda Abdollahi Nohouji, Joy Ku and Henry Kwong contributed to the source project.",identifiers:"Registered resources",revisionCaveat:"The dataset identifiers do not identify a specific archive revision. The loaded release and source snapshot are identified by their SHA-256 digests.",calibrationTip:"Reference length and area calibrate the material only. They are independent of the measured rest length and active structural area.",noMeasured:"No anatomical package is active. Reference constants come from the LAB-01 numerical configuration.",diameterTip:"All GLB positions were converted from metres to millimetres once. The unmirrored left knee uses +X anterior, +Y proximal and +Z medial.",creditsLogo:"Virtual Biomechanics Laboratory",system:"Settings apply to this lab only.",version:"Version",core:"Core",specification:"Specification",calibrationLength:"Calibration length",calibrationArea:"Calibration area",cameraHint:"To inspect a torn face, choose its close-up after rupture. Reset view returns to both stumps.",dismiss:"Dismiss",display:"Display",legible:"Show the force legend",reading:"Current status",source:"Source",angle:"Pull angle",rotate:"Rotate",hiddenBones:"Bones hidden",splitTip:"Material coordinate of the narrowest eligible section, measured from the femur.",sTime:"Model time",position:"Position",trace:"Path length",approach:"Approach",alpha:"Opacity",parameterTip:"Changes to specimen or tissue parameters reset the loading history. Invalid edits leave the active state unchanged.",changed:"Settings applied. Previous envelope retained.",resetSettings:"Default parameters restored.",recorded:"Recorded",exp:"Experiment",specimenTip:"The unmirrored left knee uses anterior X, proximal Y and medial Z. The specimen remains in the measured MRI reference pose.",assumedL0:"No-model rest length defaults to 30 mm and can be edited without moving any anatomical landmarks.",snapshot:"Saved pose",unitsHash:"Manifest SHA-256",vblSuite:"Virtual Biomechanics Laboratory · 01",hiddenModel:"Anatomy is hidden. The measured attachment points still determine L₀.",displacement:"Displacement",plate:"Loading protocol",resultsMode:"Numerical comparison",unitsFE:"Recorded steps",rest:"Rest",max:"Maximum",disableControls:"These controls belong to Literature mode.",attach:"Attachment positions",pinGroup:"Save a 3D overlay or pin numerical results",pull:"Anterior pull",ramps:"Engineering stress scale",ruptureTip:"Inspect either torn surface or return to the intact camera framing. The two faces share a complementary tear pattern.",visibleOverlays:"Saved overlays",showAllStumps:"Show both stumps",compareHeading:"Saved vs. current",tensionLine:"Straight ACL length",newModeTitle:"Change experiment",hold:"Hold",noFE:"No eligible replay dataset is loaded.",modePending:"Wait for the specimen to finish loading.",disposed:"This experiment has been closed.",busy:"Preparing specimen",abort:"Loading cancelled",noticeSuccess:"Experiment updated",recordedHint:"Recorded steps only. Analytical damage and rupture are disabled.",inc:"Use the arrow keys for 0.1 mm steps. Hold Shift for 1 mm or Alt for 0.01 mm.",design:"Controlled anterior loading",patient:"Specimen data",fallback:"Reopen the lab after correcting this resource.",exact:"Recorded load",scaleMax:"Scale ceiling",jointError:"The chosen settings would place yield before the toe ends. Reduce toe strain or stiffness, or increase reference force or yield ratio.",showCompare:"Inspect saved results",stressBar:"Local stress along the ACL",editTip:"Edit one or several numbers, then apply them together. Moving a slider applies the changes when released.",pinCompact:"Save pose",clearTip:"Remove this plot comparison.",stageEnd:"Recoil settled",hostBusy:"An experiment is already mounted here.",total:"Total",horizontal:"Horizontal",legendKeys:"Landmark key",geometryInfo:"Length is measured along the straight attachment line. The visible path wraps around the bone.",reload:"Reload",defaultsTip:"Restore the measured parameters and clear damage history.",frameFail:"The anatomical display has stopped. Restart the lab to recover.",reviewConflict:"The visual recoil follows a corrected path near bone. Readouts retain the analytical trajectory.",axisUnits:"Anatomical axes",geometricScale:"Schematic • lengths in mm",sourceKnee:"Open Knee(s)",specimenLoaded:"Measured left knee",noMesh:"No 3D mesh",compareToModel:"Return to measured knee",warnings:"Reference warnings",replayRecoil:"Replay recoil",replayRecoilTip:"Replay the same tear from 0.00 s. The displacement, damage and original rupture stay fixed.",helpQuick:"Quick Lab Guide",helpConcepts:"Core Biomechanics Concepts",helpZones:"The 5-Zone ACL Damage Model",helpScope:"Scope & Clinical Limitations",quickStart:"Run the tensile test",quickStartText:"Drag Tibial displacement to the right or press Play. The tibia moves forward while the femur stays fixed. Watch the ACL change colour and compare the live force and stress with the moving chart marker.",quickMemory:"Test damage memory",quickMemoryText:"Move past Yield into progressive fibre failure or softening, then pull back toward zero. Look for Unloading - damaged. The weaker unloading path shows how much stiffness the tissue has lost.",quickReset:"Start with a fresh specimen",quickResetText:"Moving back to zero preserves damage and rupture. Reset clears the history. After the stumps settle, Replay recoil shows the same separation again without healing the ACL.",quickSize:"Compare specimen sizes",quickSizeText:"Change cross-sectional area A or intact fibre fraction f in Parameters. Repeat the same loading history. The force–elongation curve changes scale while the stress–strain curve stays the same.",quickLegacy:"Compare Standard and Legacy modes",quickLegacyText:"Use the standard five zones to see progressive tearing, fraying and softening. Turn on Legacy in Parameters to compare a three-zone curve with sudden rupture.",quickControls:"Controls and inspection",forceConcept:"Force and stress",forceConceptText:"Force measures the total load carried by the ligament in newtons. A larger intact cross-section carries more force at the same stress.",stressFormula:"σ = F / (f·A)",stressDefinition:"Nominal stress is force per unit intact load-bearing area. Use f as a fraction in the equation. When f = 100%, it equals F / A. One MPa equals one N/mm².",strainConcept:"Elongation and strain",strainConceptText:"Elongation ΔL is the change in length in millimetres. Engineering strain ε = ΔL / L₀ expresses that change relative to resting length. Multiply by 100 to compare percentage stretch across different lengths.",modulusConcept:"Stiffness and apparent modulus",modulusConceptText:"Structural stiffness is the slope of force against elongation in N/mm. Apparent modulus is the slope of the linear stress–strain region in MPa. In this model, changing specimen size leaves that material property unchanged.",conceptExample:"Why size matters",conceptExampleText:"Two ligaments with the same material properties can fail at different loads if one has a smaller cross-section or fewer intact fibres.",badgeHeading:"How to read the evidence",badgeLiterature:"Literature Reference",badgeLiteratureText:"A parameter derived from published cadaveric biomechanical tests of the human ACL.",badgeOutput:"Computed (Model Output)",badgeOutputText:"A value calculated in real time by the continuous damage mechanics model.",badgeTeaching:"Teaching Interpretation",badgeTeachingText:"A simplified concept for physical therapy education. It cannot capture separate bundle recruitment or local stress concentrations.",badgeGeometry:"3D Specimen Geometry",badgeGeometryText:"A geometric property measured from the Open Knee(s) oks003 anatomical dataset.",modelBadges:"Labels used in the lab",feMeaning:"The replay label identifies a supplied finite element result. It appears only with eligible data.",zoneToe:"Toe region",zoneToeText:"At rest, microscopic waves called crimp run along the collagen fibres. The first stretch straightens them with little resistance, so force rises gently and nonlinearly.",zoneLinear:"Linear elastic region",zoneLinearText:"Straightened fibres carry load in proportion to stretch. Unloading before any damage has occurred allows full elastic recovery.",zoneDamage:"Progressive fibre failure",zoneDamageText:"Beyond yield, weaker collagen fibrils begin to tear. Tangent stiffness falls as irreversible damage D accumulates. The ligament can still carry more force up to the peak.",zoneSoft:"Softening after peak load",zoneSoftText:"Once force reaches its maximum, widespread fibre failure reduces load capacity. Resisting force falls even as the ligament continues to lengthen.",zoneTear:"Complete rupture and recoil",zoneTearText:"Force reaches zero at the failure threshold. Exceeding it separates the ACL at the narrowest section within the middle 50% of its length, including the 25% and 75% boundaries. The stumps recoil and the rupture persists until Reset.",scopePurpose:"Educational use",scopePurposeText:"This laboratory supports offline instruction in physical therapy and biomechanics. It cannot predict a patient’s injury or guide clinical decisions.",scopeLoading:"Loading and knee position",scopeTissue:"A single equivalent band",scopeTissueText:"A partial tear is represented by uniform scaling of the initial intact fibre fraction. Separate bundle recruitment and local stress concentrations are outside this idealisation.",scopeRate:"Quasi-static loading",scopeRateText:"Playback speed changes the display only. The model excludes viscoelastic strain-rate effects and cyclic fatigue.",aboutApplication:"Virtual Biomechanics Laboratory (VBL) — Version 1.1",aboutModule:"LAB-01: ACL Tensile & Continuous Damage Mechanics",aboutInstitution:"Faculty of Physical Therapy, Kafrelsheikh University, Egypt",aboutResearch:"Astrolabe Biomechanics Research Group (Scientific Framing & Verification)",aboutResearchLead:"Lead Researcher: Muhammad Mansour El-Husseini",aboutEngineering:"Software Engineering & 3D Implementation Team",aboutEngineeringLead:"Technical Lead: Mohamed Emam",aboutTeam:"Project team",aboutData:"Anatomical model and dataset",aboutSDK:"LAB-01 SDK",aboutEngine:"Three.js",aboutOrigin:"Adapted from the Open Knee(s) project on SimTK."};var ks=Ed;function Ji(i,e){let t=()=>{throw new Oe(i||"manifest","path","relative/path.ext",String(e))};(typeof e!="string"||!e||e.length>500)&&t();for(let n of e.split("/"))(!/^[\p{L}\p{N} _.()-]+$/u.test(n)||n.trim()!==n||n.endsWith(".")||/^(CON|PRN|AUX|NUL|COM\d|LPT\d)(\.|$)/i.test(n))&&t();return i.slice(0,i.lastIndexOf("/")+1)+e}async function H0(i){if(!globalThis.crypto?.subtle)throw new Oe("host","crypto.subtle","SHA-256","secure context","update");let e=await globalThis.crypto.subtle.digest("SHA-256",i);return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}function Os(i,e){try{return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e))}catch(t){throw new Oe(i,"JSON","UTF-8",String(t))}}async function Ad(i,e,t,n,r){let s=Ji("",i.manifest),a=e==="no-model";if(!a&&e!=="anatomical")throw new Oe(s,"geometryMode","anatomical | no-model",String(e));let o=a?2:27,l=0,c=$=>{t.aborted||n($,l/o)},h=async $=>{t.throwIfAborted(),c($);let ee;try{ee=await i.resolveAsset($,t)}catch(te){throw t.throwIfAborted(),new Oe($,"resolveAsset","Uint8Array",String(te))}if(t.throwIfAborted(),!(ee instanceof Uint8Array)||!ee.byteLength)throw new Oe($,"resolveAsset","Uint8Array",String(ee?.byteLength));return new Uint8Array(ee)};async function d($,ee,te){let{eq:ve}=Mn($);te.size_bytes!==void 0&&ve("size_bytes",ee.length,te.size_bytes),ve("sha256",await H0(ee),te.sha256),t.throwIfAborted(),l++,c($)}let u=Os(s,await h(s)),f=bd(s,u);!a&&u.replay&&o++,l++,c(s);let{eq:g,num:x,bad:m,vec:p}=Mn(s),M=i.locale??"en";g("locale",M,"en");let S=Ji(s,u.locale?.[M]),b=Os(S,await h(S));for(let $ of new Set([...Object.keys(ks),...Object.keys(b??{})]))if(typeof b?.[$]!="string"||!b[$]||/[<"]/.test(b[$])||$==="__proto__")throw new Oe(S,$,"plain text",String(b?.[$]));for(let $ of["caption","damaged","damagedTip"])Mn(S).eq($,b[$],ks[$]);if(r?.(b),l++,c(S),a)return{inputs:f,text:b,reason:"noModelFE"};let T=u.knee,A=u.graphics;(!T?.id||!T?.version||!T?.sha256)&&m("knee","id, version, sha256",T),g("knee.tier",T.tier,"quality"),(!Number.isInteger(T.nodes)||T.nodes<20||T.nodes>30)&&m("knee.nodes","[20, 30]",T.nodes);let L=Ji(s,T.path),P=await h(L),v=Os(L,P),y=Sd(L,v,T);await d(L,P,T);let E=async($,ee)=>{let te=Ji(L,$),ve=v.documents.find(C=>C?.path===$);if(!ve)throw new Oe(L,"documents",$,"—");let Ze=await h(te);try{let C=ee(te,Os(te,Ze));return await d(te,Ze,ve),C}catch(C){throw t.throwIfAborted(),C instanceof Oe?C:new Oe(te,"schema","valid document",String(C))}},[I,N]=await Promise.all([E(T.landmarks,($,ee)=>wd($,ee,v,T,f)),E(T.metadata,($,ee)=>Td($,ee,v))]),O={},V=A?.notch;g("notch.source",V?.source,y.femur.sha256),g("notch.units",V.units,"mm"),x("notch.step",V.step,!0),p("notch.origin",V.origin),p("notch.size",V.size).every($=>Number.isInteger($)&&$>1)||m("notch.size","ℕ³",V.size);let H=async($,ee)=>{$?.path||m("graphics","map descriptor",$);let te=Ji(s,$?.path),ve=await h(te);return Mn(te).eq("byteLength",ve.length,ee),await d(te,ve,$),ve},D=A.plateau;g("plateau.source",D?.source,y.tibia.sha256),g("plateau.units",A.plateau.units,"mm"),x("plateau.step",D.step,!0),p("plateau.origin",D.origin),p("plateau.size",D.size).every($=>Number.isInteger($)&&$>1)||m("plateau.size","ℕ³",D.size);let[B,J,ae,le]=await Promise.all([H(V,2*V.size.reduce(($,ee)=>$*ee)),H(A.collagen,256*256),H(A.plasma,256*4),H(D,2*D.size.reduce(($,ee)=>$*ee)),...Yc.map(async $=>{let ee=y[$],te=Ji(L,ee.path),ve=await h(te);await d(te,ve,ee),O[$]=ad(ve,$,te,ee.sha256)})]),Me=new Uint16Array(B.buffer,B.byteOffset,B.byteLength/2);for(let $=0;$<Me.length;$++)(Me[$]&31744)===31744&&m("notch["+$+"]","ℝ",Me[$]);let{pF:Ve,pT:je}=I.geometry;for(let[$,ee]of[[Ve,"femur"],[je,"tibia"],[Ve,"acl"],[je,"acl"]]){let{min:te,max:ve}=O[ee].bounds;$.some((Ze,C)=>Ze<te[C]-1||Ze>ve[C]+1)&&m(ee+".bounds",String($),[te,ve])}for(let $ of["acl_stump_femoral","acl_stump_tibial"])g($+".caps",O[$].caps,v.acl_rupture_mesh_strategy?.cut?.tiers?.[T.tier]?.cap_faces_each);let qe=new Uint16Array(le.buffer,le.byteOffset,le.byteLength/2);for(let $=0;$<qe.length;$++)(qe[$]&31744)===31744&&m("plateau["+$+"]","ℝ",qe[$]);let G={meshes:O,plateau:{info:D,values:qe},grid:{info:V,values:Me},collagen:J,plasma:ae,info:N,nodes:T.nodes},Y={inputs:{...f,anatomy:I},text:b,data:G,reason:"passive"};if(u.replay){let $=Ji(s,u.replay.path);try{let ee=await h($),te=od($,Os($,ee),y.acl.sha256,O.acl.positions.length/3);await d($,ee,u.replay),Y.dataset=te,Y.reason=null}catch(ee){if(t.throwIfAborted(),!(ee instanceof Oe))throw ee;Y.reason=ee.message,i.onError?.(ee),l++,c($)}}return Y}var bi=["Toe","Linear","ProgressiveFailure","Softening","Ruptured"],Cd=["#56B4E9","#009E73","#E69F00","#D55E00","#999999"],Rd={home:"M3 10 12 3 21 10V21H15V14H9V21H3Z",help:"M22 12A10 10 0 1 1 2 12 10 10 0 0 1 22 12M9 9A3 3 0 1 1 13 12Q12 12.5 12 14M12 17H12.1",settings:"M3 7H8M12 7H21M3 17H13M17 17H21M8 5V9H12V5ZM13 15V19H17V15Z",about:"M22 12A10 10 0 1 1 2 12 10 10 0 0 1 22 12M11 11H12V17M10 17H14M12 7H12.1",play:"M6 4V20L20 12Z",pause:"M7 5V19M17 5V19",reset:"M3 4V10H9M3 10A9 9 0 1 1 4 17",close:"M6 6L18 18M6 18L18 6",down:"M6 9L12 15 18 9",layers:"M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17",camera:"M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",resetView:"M12 2V7M12 17V22M2 12H7M17 12H22M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 12H12.1",compare:"M10 5H3V19H10M14 5H21V19H14M12 2V22M7 9 4 12 7 15M17 9 20 12 17 15",ghost:"M10 20A8 8 0 1 1 10 4 8 8 0 0 1 10 20M14 4A8 8 0 1 1 14 20M10 9V15M7 12H13",parameters:"M3 5H7M11 5H21M3 12H14M18 12H21M3 19H8M12 19H21M7 3V7H11V3ZM14 10V14H18V10ZM8 17V21H12V17Z",warning:"M12 3 22 20H2ZM12 9V13M12 16H12.01",pulse:"M2 12H6L9 4 14 20 17 12H22",vectors:"M4 20 20 4M10 4H20V14M4 8V20H16",landmarks:"M12 21Q4 13 4 10A8 8 0 0 1 20 10Q20 13 12 21M15 10A3 3 0 1 1 9 10 3 3 0 0 1 15 10",chart:"M3 3V21H22M5 18C11 17 12 5 17 5Q19 5 21 16",lock:"M5 10H19V21H5ZM8 10V7A4 4 0 1 1 16 7V10",plus:"M5 12H19M12 5V19",remove:"M4 6H20M10 3H14M6 6L7 21H17L18 6M10 10V17M14 10V17",check:"M4 12 9 17 20 6",save:"M6 3H18V21L12 17 6 21Z",show:"M2 12Q12 -3 22 12 12 27 2 12M15 12A3 3 0 1 1 9 12 3 3 0 0 1 15 12",hide:"M3 3 21 21M3 11Q6 6 10 6M14 6Q18 7 21 12L18 16M4 14Q7 19 15 18",model:"M12 2 21 7V17L12 22 3 17V7ZM3 7 12 12 21 7M12 12V22",slow:"M21 13A9 9 0 1 1 3 13 9 9 0 1 1 21 13M9 2H15M12 8V13L15 15",speed:"M3 18A10 10 0 1 1 21 18ZM12 14L17 8M12 14H12.1",fullscreen:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"},Pt=i=>`<svg class="icon i-${i}" aria-hidden="true" viewBox="0 0 24 24"><path d="${Rd[i]??Rd.about}"/></svg>`,$e=i=>String(i).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Be=(i,e,t="",n="",r="",s=!1,a="")=>`<button type="button" data-act="${i}" class="${n}" aria-label="${$e(e)}" ${r?'data-tip="'+$e(r)+'"':""}>${t?Pt(t):""}${s?"":"<span>"+$e(e)+"</span>"}${a?'<span class="brief" aria-hidden="true">'+$e(a)+"</span>":""}</button>`,Zt=(i,e)=>`<button type="button" class="hint" aria-label="${$e(i)}" data-tip="${$e(e)}">i</button>`,Ld=(i,e,t="")=>`<button type="button" class="chip ${t}" data-tip="${$e(e)}">${$e(i)}</button>`,Je=(i,e=2)=>Number.isFinite(i)?(Math.abs(i)<.5*10**-e?0:i).toFixed(e):"—",dt=(i,e=3)=>String(Number(Je(i,e))),Bn=i=>dt(i*100,2)+"%",Bt=i=>Je(i,2)+" mm";function Wr(i,e,t){let n=i.status,r=i.state.ruptured,s=t.ruptureMessage.replace("{dfail}",Je(e.dFail,3)).replace("{dp}",Je(e.dPeak,3)).replace("{Fult}",Je(e.landmarks.Fpeak,2)).replace("{sigma}",Je(e.landmarks.sigmaUlt)),a=i.zone==="Ruptured"&&!r?t.noLatch:t[n+"Tip"];return{label:t[n],key:n,tip:a,latched:r,message:s}}var Qi=i=>i.frame.D>0&&i.frame.isUnloading&&!i.frame.state.ruptured;function Xe(i,e){i.textContent!==e&&(i.textContent=e)}function Pd(i,e){!i.matches(":focus")&&i.value!==e&&(i.value=e)}function ei(i,e){i.dataset.tip!==e&&(i.dataset.tip=e,i.setAttribute("aria-description",e))}function er(i,e){i.getAttribute("aria-pressed")!==String(e)&&i.setAttribute("aria-pressed",String(e))}var Re=(i,e)=>i.querySelector(e);function St(i,e,t,n){e.addEventListener(t,n,{signal:i.signal})}function Id(i,e,t,n){e.hidden=!1;let r=i.getBoundingClientRect(),s=e.offsetWidth,a=e.offsetHeight;e.style.left=Math.max(6,Math.min(t-r.left-s/2,r.width-s-6))+"px";let o=n-r.top-a-12;e.style.top=Math.min(r.height-a-8,Math.max(6,o>=0?o:n-r.top+20))+"px"}function Fd(i){return`<section class="plots" aria-label="${i.plot}">
    <div class="tabbar" role="group" aria-label="${i.plot}">
    ${["force","stress","local"].map((e,t)=>`<button data-act="chart:${e}" data-key="${e}" aria-label="${[i.forcePlot,i.stressPlot,i.localPlot][t]}">${[i.forcePlot,i.stressPlot,i.chartLocal][t]}</button>`).join("")}
    </div>
    <div class="fe-head" hidden>${i.fePlot}</div>
    <div class="graph"><svg class="plot" role="img" xmlns="http://www.w3.org/2000/svg"></svg>
      <button class="cursor hint-target" data-test="cursor"></button></div>
    <div class="graph-key">
      <span class="markers">○ ${i.yield}　▲ ${i.peak}　× ${i.failure}</span>
      <span class="damaged-key">${i.path}</span>
      <button class="previous-key" data-tip="${$e(i.previousTip)}" data-act="clearPrevious">${i.previous} ×</button>
      <span class="chart-note"></span>
    </div>
    <div class="invariance" hidden>${Zt(i.chartStress,i.invariance)}${i.invariance}</div>
  </section>`}var Dd=(i,e=4)=>{let t=i/e,n=Math.pow(10,Math.floor(Math.log10(t)));return([1,1.25,1.5,2,2.5,3,4,5,6,7.5,8,10].find(r=>r*n>=t)??10)*n},Sn=i=>i.toFixed(2),$r=(i,e,t)=>e*(t?100:i.params.L0);function Yo(i){return Ds(i.dMax,i.geometry).eps}var Zo=class{constructor(e,t,n){this.root=e;this.t=t;this.holder=Re(e,".graph"),this.canvas=this.holder.querySelector("svg"),this.cursor=Re(this.holder,".cursor"),this.observer=new ResizeObserver(()=>{(this.width!==this.holder.clientWidth||this.height!==this.holder.clientHeight)&&n()}),this.observer.observe(this.holder)}canvas;holder;cursor;cached="";last=NaN;current;history;width=0;height=0;observer;envelopes=new WeakMap;xx=e=>e;yy=e=>e;trail;guide;area;limit=0;left=0;span=0;dispose(){this.observer.disconnect()}read(e,t){let n=this.holder.getBoundingClientRect(),r=t.experiment,s=t.visual.chart,a=Math.max(0,Math.min(1,(e-n.left-this.left)/this.span))*this.limit;if(s==="local"){let c=a/r.params.L0;return`${this.t.position} ${Je(a)} mm · ${this.t.legend} ${Je(Us(r,t.frame.force,c))} MPa`}let o=a/(s==="stress"?100:r.params.L0);if(o>Yo(r))return"";let l=Xc(r,o,t.frame.state);return`${Je(a)} ${s==="stress"?"%":"mm"} · ${Je(s==="stress"?l.sigma:l.force)} ${s==="stress"?"MPa":"N"} · ${this.t[l.zone]}`}path(e,t,n){let{xx:r,yy:s}=this,a=e.landmarks,o=n?n.frame.state.epsMax:Yo(e),l=[0,e.params.tau,a.epsY,a.epsP,a.epsR].filter(u=>u<o);!n&&e.params.deltaEpsS===0&&l.push(Math.max(0,a.epsR-1e-10)),l.push(o);let c=[],h=n?void 0:this.envelopes.get(e);if(!h)for(let u=0;u<l.length-1;u++){let f=l[u],g=l[u+1],x=g-f<1e-8?1:36;for(let m=0;m<=x;m++){let p=f+(g-f)*m/x,M=Xc(e,p,n?.frame.state);c.push([p,M.force,M.sigma])}}!h&&!n&&this.envelopes.set(e,c);let d="";for(let[u,f,g]of h??c)d+=(d?"L":"M")+Sn(r($r(e,u,t)))+" "+Sn(s(t?g:f));return d}drawStatic(e,t,n,r){let{t:s}=this,{experiment:a,previous:o,replay:l}=e,c=a.landmarks,h=e.visual.chart==="stress"&&!l,d=e.visual.chart==="local"&&!l,u=D=>h?D.landmarks.sigmaUlt:D.landmarks.Fpeak,f=D=>$r(D,Yo(D),h),g=Math.max(u(a),o?u(o):0),x=Math.max(f(a),o?f(o):0);d&&(x=a.params.L0,g=a.ceiling),l&&r&&(g=Math.max(1,...r.summary.map(D=>D.force)),x=r.steps.at(-1).d);let m=Math.max(48,n-59),p=m+12,M=this.left=g>=1e4?82:g>1e3?70:61,S=this.span=t-M-19,b=Dd(x,t>600?6:5),T=Dd(g,n>218?4:3),A=d&&!l?g:Math.ceil(g/T)*T,L=this.xx=D=>M+D/x*S,P=this.yy=D=>p-D/A*m;this.limit=x;let v=[0,a.params.tau,c.epsY,c.epsP,c.epsR,Yo(a)].map(D=>L($r(a,D,h))),y="",E="",I="",N="",O=l?s.xFE:d?s.xLocal:h?s.xStress:s.xForce,V=l?s.yFE:d?s.yLocal:h?s.yStress:s.yForce;if(!l&&!d){for(let D=0;D<5;D++){let B=v[D+1]-v[D];B<=0||(y+=`<rect x="${Sn(v[D])}" y="12" width="${Sn(B)}" height="${m}" fill="${Cd[D]}" opacity=".113"/>`,(D===2||D===3)&&(y+=`<rect x="${Sn(v[D])}" y="12" width="${Sn(B)}" height="${m}" fill="url(#shading${D})"/>`))}o&&(I+=`<path class="previous" d="${this.path(o,h)}"/>`),I+=`<path class="envelope" d="${this.path(a,h)}"/>`;for(let[D,B]of[c.epsY,c.epsP,c.epsR].entries()){let J=v[D+2],ae=P(D===0?h?c.sigmaY:c.Fy:D===1?u(a):0),le=D===0?'<circle r="4.3" fill="white" stroke="currentColor" stroke-width="2"/>':D===1?'<path d="M0 -6L6 4H-6Z" fill="currentColor"/>':'<path d="M-4 -4L4 4M4 -4L-4 4" stroke="currentColor" stroke-width="2.5"/>';N+=`<g transform="translate(${Sn(J)} ${Sn(ae)})"><title>${[s.yield,s.peak,s.failure][D]} · ${Je($r(a,B,h))} ${h?"%":"mm"}</title>${le}</g>`}}else if(l&&r)I+=`<path class="filled-line" d="${r.steps.map((D,B)=>`${B?"L":"M"}${L(D.d)} ${P(D.force)}`).join("")}"/>`,N+=r.steps.map(D=>`<circle cx="${L(D.d)}" cy="${P(D.force)}" r="3" fill="currentColor"/>`).join("");else{let D=L(a.sStar*a.params.L0);y+=`<rect x="${L(x/4)}" y="12" width="${S/2}" height="${m}" fill="#eaf4f5"/>`,I+=`<path stroke-dasharray="3 4" stroke="#48627c" d="M${D} 12V${p}"/><text x="${D+7}" y="27">${s.labelS} ${dt(a.sStar)}</text>`;let B=a.samples??[{s:0,area:1},{s:1,area:1}];I+=`<path class="envelope" d="${B.map((J,ae)=>`${ae?"L":"M"}${Sn(L(J.s*x))} ${Sn(P(Math.min(A,Us(a,a.landmarks.Fpeak,J.s))))}`).join("")}"/>`}let H=(D,B,J,ae)=>{let le=J?`x="${M-9}" y="${B+5}" text-anchor="end"`:`x="${D}" y="${p+19}" text-anchor="middle"`;E+=`<path d="${J?`M${M} ${B}h${S}`:`M${D} 12V${p}`}" class="grid"/>
        <text ${le}>${ae}</text>`};for(let D=0;D<=x+1e-9;D+=b)H(L(D),0,!1,dt(D,2));for(let D=0;D<=A+1e-9;D+=T)(D===0||!d||l||A-D>T*.65)&&H(0,P(D),!0,dt(D,2));d&&!l&&H(0,12,!0,Je(A,2)),this.canvas.setAttribute("viewBox",`0 0 ${t} ${n}`),this.canvas.setAttribute("aria-label",V+" / "+O),this.canvas.innerHTML=`<defs>
      <pattern id="shading2" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#d59926" opacity=".21"/></pattern>
      <pattern id="shading3" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0M0 0L8 8" stroke="#c56736" opacity=".21"/></pattern>
      <clipPath id="past"><rect id="window" x="${M-2}" y="0" width="0" height="${p+3}"/></clipPath>
      </defs>${y}${E}
      <path d="M${M} 12V${p}h${S}" stroke="#8c9ca9" fill="none"/>
      <text x="${M+S/2}" y="${n-5}" text-anchor="middle" class="axis">${O}</text>
      <text transform="translate(15 ${12+m/2}) rotate(-90)" text-anchor="middle" class="axis">${V}</text>
      ${I}
      <path class="filled-line" ${d?"":'clip-path="url(#past)"'} d="${l||d?"":this.path(a,h)}"/>
      <path class="track"/><path class="guide"/>${N}`,this.trail=this.canvas.querySelector(".track"),this.guide=this.canvas.querySelector(".guide"),this.area=this.canvas.querySelector(".filled-line"),this.last=NaN}draw(e,t,n=!1){let{experiment:r,frame:s,replay:a}=e,{root:o,t:l}=this,c=e.visual.chart,h=c==="local"&&!a,d=c==="stress"&&!a,u=c+(a?"-fe":"");if(n||this.cached!==u||this.current!==r||this.history!==e.previous){this.current=r,this.history=e.previous,this.cached=u,Re(o,".tabbar").hidden=!!a,Re(o,".fe-head").hidden=!a;for(let T of o.querySelectorAll(".tabbar button"))er(T,T.dataset.key===c);Re(o,".invariance").hidden=!d,Re(o,".previous-key").hidden=!e.previous||h||!!a,Re(o,".markers").hidden=h||!!a,Re(o,".damaged-key").hidden=!Qi(e)||h||!!a,Xe(Re(o,".chart-note"),h?l.localHint:""),this.width=this.holder.clientWidth,this.height=this.holder.clientHeight,this.drawStatic(e,this.width,this.height,t)}let{xx:f,yy:g}=this,x=f(a?.d??$r(r,s.eps,d)),m=g(a?.force??(d?s.sigma:s.force)),p="";if(h){let A=(r.samples??[{s:0},{s:.5},{s:1}]).map(L=>[f(L.s*r.params.L0),g(Math.min(r.ceiling,Us(r,s.force,L.s)))]);this.area.setAttribute("d",A.map(([L,P],v)=>`${v?"L":"M"}${Sn(L)} ${Sn(P)}`).join("")),x=f(r.sStar*r.params.L0),m=g(Us(r,s.force,r.sStar)),p=l.localHint}else if(!a){let T=f($r(r,s.state.epsMax,d));this.canvas.querySelector("#window").setAttribute("width",String(Math.max(0,T-this.left+2)))}!h&&!a&&s.D>0&&!s.state.ruptured&&s.isUnloading?s.state.epsMax!==this.last&&(this.trail.setAttribute("d",this.path(r,d,e)),this.last=s.state.epsMax):Number.isFinite(this.last)&&(this.trail.setAttribute("d",""),this.last=NaN),this.guide.setAttribute("d",`M${x} ${g(0)}V${m}H${this.left}`),this.cursor.style.left=x+"px",this.cursor.style.top=m+"px";let M=Wr(s,r,l),S=a?l.feBadge:M.label,b=a?l.feTip:M.tip;this.cursor.setAttribute("aria-label",S),this.cursor.dataset.status=S,ei(this.cursor,b),this.cursor.classList.toggle("dashed",Qi(e)),Re(o,".damaged-key").hidden=!Qi(e)||h||!!a,Xe(Re(o,".chart-note"),p)}};var Ko=["parameters","help","about","settings","compare","layers","overview"];function Ud(i,e,t,n){return`<div class="range-row"><label for="level-${i}">${e}</label>${Zt(e,t)}<output>${Bn(n)}</output>
    <input id="level-${i}" type="range" min="0" max="100" step="1" value="${Math.round(n*100)}" data-opacity="${i}"></div>`}function Mi(i,e,t,n="",r=!1){return`<div class="switch-row"><label><input type="checkbox" role="switch" data-check="${i}" ${t?"checked":""} ${r?"disabled":""}>
    <span class="switch-knob"></span>${e}</label>${n?Zt(e,n):""}</div>`}var Od={kref:"kref",FultRef:"Fult,ref",A:"A",L0:"L₀",tau:"τ",f:"f",ry:"rᵧ",deltaEpsS:"Δεs"},Kc=i=>i==="tau"||i==="f"?100:1,Bs=(i,e)=>Kc(i)===100?"%":tn[i].unit==="1"?e.one:tn[i].unit;function Jo(i,e,t){let[n,r]=tn[i].band;return`${Od[i]} ${dt(e.params[i])} ${Bs(i,t)} · ${e.params[i]<n?t.belowBand:t.aboveBand} (${n}–${r} ${Bs(i,t)})`}function kd(i,e){return i.warnings.map(t=>Jo(t,i,e)).join(" · ")}function Zc(i,e,t,n){let{params:r}=e,s=Kc(i),a=tn[i],o=i==="L0"&&e.geometryMode==="anatomical",l=e.legacy&&(i==="ry"||i==="deltaEpsS"),c=$c(t.inputs)[i],h=c!==r[i],d=o?n.locked:n[i+"Tip"],u=i==="kref"||i==="FultRef"?n.Woo:i==="A"?e.areaSource==="profile"?n.fileSource:n.Siebold:o?n.fileSource:n.assumption,f=e.warnings.includes(i),g=i==="tau"?".1":i==="ry"||i==="deltaEpsS"?".001":i==="A"||i==="L0"?".01":"1",x=`min="${dt(a.min*s,6)}" max="${dt(a.max*s,6)}"`,m=dt(r[i]*s,6);return`<div class="parameter ${f?"out":""} ${o?"locked":""}" data-field="${i}">
    <div class="row"><label for="v-${i}">${n[i]} <small>${Od[i]}</small></label>${Zt(n[i],d)}
      ${h?`<small class="edited">${n.changes}</small>`:""}
      <span class="input-unit">${o?Pt("lock"):""}<input type="number" id="v-${i}" data-param="${i}" ${x} step="any"
       value="${m}" data-base="${m}" ${o?'readonly aria-readonly="true" data-tip="'+$e(n.locked)+'"':""} ${l?"disabled":""} aria-label="${n[i]}"><span>${Bs(i,n)}</span></span></div>
    ${o?"":`<input type="range" data-slider="${i}" ${x} value="${m}" step="${g}" aria-label="${n[i]} (${Bs(i,n)})" ${l?"disabled":""}>`}
    <div class="subrow">${Ld(u,i==="L0"&&!o?n.assumedL0:d)}<small>${o?n.fixed:n.defaultValue+" "+dt(c*s)+" · "+n.range+" "+dt(a.min*s)+"–"+dt(a.max*s)} ${Bs(i,n)}</small></div>
    ${f?`<div class="warn-copy">${Pt("warning")}${Jo(i,e,n)}${Zt(n.referenceBand,n.referenceTip)}</div>`:""}
  </div>`}function G0(i,e,t){let n=e.experiment;return`<p>${t.historyReset} ${t.editTip}</p>
    ${Mi("legacy",t.legacy,n.legacy,t.legacyTip)}
    <div class="subhead">${t.reference} ${Zt(t.reference,t.calibrationTip)}</div>
    ${["kref","FultRef"].map(r=>Zc(r,n,i,t)).join("")}
    <div class="subhead">${t.structure}</div>
    ${["A","L0","f"].map(r=>Zc(r,n,i,t)).join("")}
    <div class="subhead">${t.tissue}</div>
    ${["tau","ry","deltaEpsS"].map(r=>Zc(r,n,i,t)).join("")}
    <div class="subhead">${t.derived} · ${t.fixed}</div>
    <div class="spec-list"><span>${t.valueE} ${Zt(t.valueE,t.valueEtip)}</span><b>${Je(n.landmarks.Eapp)} MPa</b>
    <span>${t.valueUlt} ${Zt(t.valueUlt,t.valueUlttip)}</span><b>${Je(n.landmarks.sigmaUlt)} MPa</b>
    <span>${t.calibrationLength}</span><b>${n.params.Lref} mm</b><span>${t.calibrationArea}</span><b>${n.params.Aref} mm²</b></div>
    <p>${t.invariance}</p>
    <div class="drawer-actions">${Be("defaults",t.defaults,"reset","secondary")}${Be("apply",t.apply,"check","primary")}</div>`}function W0(i,e){let t=i.visual,n=[...new Set(Object.values(Kt))];return`${Ud("bones",e.opacity,e.opacityTip,t.bones)}
    <div class="seg">${[0,35,100].map(r=>Be("bones:"+r,r+"%")).join("")}</div>
    ${Mi("showModel",e.showModel,t.showModel,e.specimenTip)}
    ${Mi("landmarks",e.landmarks,t.landmarks,e.insertionInfo)}
    ${Mi("vectors",e.vectors,t.vectors,e.vectorTip,!!i.replay)}
    ${Mi("components",e.components,t.components,e.vectorTip,!t.vectors||!!i.replay)}
    <div class="landmark-key"><b>${e.legendKeys}</b>
    <div class="spec-list"><b>${e.labelF}</b><span>${e.pF}</span><b>${e.labelT}</b><span>${e.pT}</span>
    <b>${e.labelS}</b><span>${e.sStar} · ${dt(i.experiment.sStar)}</span><b>${e.labelU}</b><span>${e.uHat}</span></div></div>
    <h3>${e.startLayers}</h3><p>${e.layersTip}</p>
    <p class="layer-warning notice" hidden>${e.layersHidden}</p>
    <div class="row">${Be("all",e.showAll,"","secondary")}${Be("none",e.hideAll,"","secondary")}</div>
    ${n.map(r=>{let s=Object.keys(Kt).filter(a=>Kt[a]===r);return`<div class="layer-group"><div class="subhead"><label><input type="checkbox" data-check="group:${r}" ${s.every(a=>t.selected.includes(a))?"checked":""}>${e[r]} (${s.length})</label></div>
        ${s.map(a=>`<div class="layer-item">
        <label><input type="checkbox" data-check="layer:${a}" ${t.selected.includes(a)?"checked":""}>${e[a]}</label>
        <input type="range" min="0" max="100" step="1" aria-label="${e[a]} · ${e.alpha}" data-opacity="${a}" value="${Math.round(t.opacity[a]*100)}">
        <output>${Bn(t.opacity[a])}</output></div>`).join("")}</div>`}).join("")}`}function $0(i,e){let t=i.experiment.params;return`<div class="ghost-card" style="--tint:${i.tint}">
    <div class="row"><strong>${e.ghost} ${i.id} · ${Bt(i.frame.d)}</strong>
    ${Be("toggleGhost:"+i.id,i.visible?e.hide:e.show,i.visible?"show":"hide","square",i.visible?e.hide:e.show,!0)}
    ${Be("removeGhost:"+i.id,e.remove,"remove","square",e.remove,!0)}</div>
    <small>${e[i.frame.status]} · F ${Je(i.frame.force,1)} N · D ${Bn(i.frame.D)} · ${e.sTime} ${Je(i.recoil.time)} s</small>
    <small>kref ${t.kref} N/mm · Fult,ref ${t.FultRef} N · L₀ ${dt(t.L0)} mm</small>
    <small>A ${dt(t.A)} mm² · f ${Bn(t.f)} · τ ${Bn(t.tau)} · rᵧ ${t.ry} · Δεs ${t.deltaEpsS}</small>
    <small>Eapp ${dt(i.experiment.landmarks.Eapp)} MPa ${Zt(e.ghost,e.ghostTip)}</small></div>`}function X0(i,e){return`<h3>${e.results}</h3><p>${e.compareHint}</p>
    <div class="row">${Be("saveResult",e.pinResult,"save","primary")}${i.comparison?Be("clearResult",e.clearResult,"remove","secondary"):""}</div>
    <div class="compare-grid"></div>
    <h3>${e.ghosts}</h3><p>${e.ghostTip}</p>
    ${i.experiment.geometryMode==="anatomical"?`<div class="row">${i.ghosts.length<3?Be("saveGhost",e.saveGhost,"plus","secondary"):""}
      ${i.ghosts.length?Be("clearGhosts",e.clearGhosts,"remove","secondary"):""}</div>
    ${i.ghosts.map(t=>$0(t,e)).join("")}`:`<p class="notice">${e.noGeometry}</p>`}
    ${Jc(i,e)}`}function Nd(i,e){let{frame:t,experiment:n}=i;return[n.specimen==="numerical"?e.numerical:n.specimen,Bt(n.params.L0),dt(n.params.A)+" mm²",Bn(n.params.f),Bt(t.d),Bt(t.deltaL),Bn(t.eps),Je(t.force)+" N",Je(t.sigma)+" MPa",Bn(t.D),Je(t.residualStiffness,1)+" N/mm",Je(n.landmarks.Eapp,1)+" MPa",Bt(n.dFail)]}function q0(i,e,t){let n=Re(i,".compare-grid");if(!e.comparison){Xe(n,t.emptyResult);return}if(n.childElementCount===0){let r=Nd(e.comparison,t);n.innerHTML=`<b></b><b>${t.before}</b><b>${t.now}</b>${["specimen","L0","A","f","valueDmm","valueDelta","valueEps","valueF","valueSigma","valueD","valueKres","valueE","valueFail"].map((s,a)=>`<label>${t[s]}</label><span>${$e(r[a])}</span><span data-now="${a}"></span>`).join("")}`}Nd(e,t).forEach((r,s)=>Xe(Re(n,'[data-now="'+s+'"]'),r))}function Jc(i,e){let t=i.experiment.geometryMode==="anatomical";return`<h3>${e.switchModel}</h3><p>${e.newMode} ${e.noModelTip}</p>
    ${Be(t?"mode:no-model":"mode:anatomical",t?e.goNumerical:e.restoreAnatomy,"model","secondary")}`}function zs(i,e,t){let n=t==="recoilRate",r=i.playback[t];return`<label class="rate">${n?Pt("slow"):Pt("speed")}<span>${e[t]}</span>
    <select data-rate="${t}" aria-label="${e[t]}">
      ${[...new Set([...n?[.05,.1,.25,.5,1]:[.25,.5,1,2,4,8,12,20],r])].sort((s,a)=>s-a).map(s=>`<option value="${s}" ${r===s?"selected":""}>${s}${n?"×":" mm/s"}</option>`).join("")}
    </select></label>${Zt(e[t],n?e.rateTip:e.speedTip)}`}function Y0(i,e){let t=e.text,n=i.visual,r=i.experiment.geometryMode==="anatomical";return`<p>${t.settingsHint}</p>${i.replay?"":`<div class="row">${zs(i,t,"speed")}</div><div class="row">${zs(i,t,"recoilRate")}</div>`}
    <h3>${t.display}</h3>${r?Ud("bones",t.opacity,t.opacityTip,n.bones)+Mi("landmarks",t.landmarks,n.landmarks,t.insertionInfo)+Mi("vectors",t.vectors,n.vectors,t.vectorTip,!!i.replay):`<p>${t.noGeometry}</p>`}
    <h3>${t.feTitle}</h3>${Mi("replay",t.fe,!!i.replay,t.feTip,!i.replayAvailable)}
    <p>${Qc(i,t)}</p>${Jc(i,t)}`}function Qc(i,e){return i.replayReason?$e(e[i.replayReason]??i.replayReason):e.feTip}var jc=["helpQuick","helpConcepts","helpZones","helpScope"];function Bd(i,e=!0){return`${e?`<p class="notice">${i.safety}</p>`:""}
    <h3>${i.scopePurpose}</h3><p>${i.scopePurposeText}</p>
    <h3>${i.scopeLoading}</h3><p>${i.scopeBody}</p>
    <h3>${i.scopeTissue}</h3><p>${i.bundleLine}</p><p>${i.scopeTissueText}</p>
    <h3>${i.visuals}</h3><p>${i.visualBody}</p><p>${i.recoilHelp}</p>
    <h3>${i.scopeRate}</h3><p>${i.scopeRateText}</p>`}function Z0(i,e){let t=e.text,n=i.experiment,r=a=>{let o=Object.keys(t).filter(l=>l.startsWith(a+"Member")).sort();return`<section><h3>${$e(t[a])}</h3><p>${$e(t[a+"Lead"])}</p>
      ${o.map(l=>`<p>${$e(t[l])}</p>`).join("")}</section>`},s=`<p>${t.noMeasured}</p>`;if(e.data){let{demographics:a,credit:o}=e.data.info,l=[[t.age,$e(a.age.value)+" "+t.year],[t.sex,$e(t[a.sex.value]??a.sex.value)],[t.height,$e(a.height.value)+" m"],[t.mass,$e(a.weight.value)+" kg"]];s=`<h3>${t.author} · ${$e(n.specimen)} · ${t.knee}</h3><p>${t.aboutOrigin}</p>
      <dl class="donor-grid">${l.map(([c,h])=>`<div><dt>${c}</dt><dd>${h}</dd></div>`).join("")}</dl>
      <p>${t.diameterTip} ${t.insertionInfo}</p>
      <h3>${t.licenseTitle}</h3><p>${t.licensed} · https://creativecommons.org/licenses/by/4.0/</p>
      <p>${$e(o.authors)}</p><p>${t.funding} · ${$e(o.grants.join(", "))}</p>
      <p>${t.creditChanges}</p><p>${t.creditExtra}</p>
      <h3>${t.identifiers}</h3>
      ${Object.values(o.dois).map(c=>`<p><b>${$e(c.value)}</b><br>${$e(c.role)}</p>`).join("")}
      <p>${t.revisionCaveat}</p><p class="digest">${$e(o.source_version)}</p><p class="digest">${t.unitsHash} · ${$e(n.digest)}</p>`}return`<div class="about-sheet">
    <div class="about-heading"><div>${t.aboutApplication}</div>
      <strong>${t.aboutModule}</strong><p>${t.aboutInstitution}</p></div>
    <div class="team-grid">${r("aboutResearch")}${r("aboutEngineering")}</div>
    <div class="component-versions">${t.aboutSDK} ${wn.version} · ${t.core} ${wn.core} · ${t.specification} ${wn.specification} · ${t.aboutEngine} 0.180.0</div>
    <p class="notice">${t.safety}</p>
    <h3 class="about-section">${t.aboutData}</h3>${s}
    <h3 class="about-section">${t.helpScope}</h3>${Bd(t,!1)}
  </div>`}function j0(i){let e=s=>`<h3>${i[s]}</h3><p>${i[s+"Text"]}</p>`,t=["quickStart","quickMemory","quickReset","quickSize","quickLegacy"],n=["zoneToe","zoneLinear","zoneDamage","zoneSoft","zoneTear"],r=[`<ol class="guide-steps">${t.map(s=>`<li>${e(s)}</li>`).join("")}</ol>
      <h3>${i.quickControls}</h3><p>${i.fieldGuide} ${i.inc}</p><p>${i.controlGuide}</p><p>${i.cameraHint}</p>
      <p>${i.vectorTip}</p><p>${i.ghostTip}</p><p>${i.invariance}</p>`,`${e("forceConcept")}<div class="formula"><strong>${i.stressFormula}</strong><p>${i.stressDefinition}</p></div>
      ${e("strainConcept")}${e("modulusConcept")}${e("conceptExample")}
      <h3>${i.badgeHeading}</h3>
      <dl class="badge-key">${["badgeLiterature","badgeOutput","badgeTeaching","badgeGeometry"].map(s=>`<div><dt>${i[s]}</dt><dd>${i[s+"Text"]}</dd></div>`).join("")}</dl>
      <h3>${i.modelBadges}</h3>
      <div class="badge-list">${["assumption","teaching","approx","slow","feBadge"].map(s=>`<span>${i[s]}</span>`).join("")}</div>
      <p>${i.feMeaning}</p>`,`<ol class="guide-steps zone-guide">${n.map((s,a)=>`<li class="${bi[a]}">${e(s)}</li>`).join("")}</ol>
      <h3>${i.damaged}</h3><p>${i.damagedTip}</p>
      <h3>${i.stages}</h3><p>${i.animation}</p><p>${i.recoilHelp}</p>`,Bd(i)];return`<div class="guide-nav" role="tablist" aria-label="${$e(i.help)}" aria-orientation="vertical">
    ${jc.map((s,a)=>`<button type="button" role="tab" id="guide-tab-${a}" aria-selected="${a===0}"
      aria-controls="guide-panel-${a}" tabindex="${a===0?0:-1}" data-guide="${a}">${Pt(["play","chart","pulse","about"][a])}<span>${i[s]}</span></button>`).join("")}
    </div>${jc.map((s,a)=>`<section role="tabpanel" class="guide-page" id="guide-panel-${a}" aria-labelledby="guide-tab-${a}"
      tabindex="0" ${a?"hidden":""}><div class="guide-title">${i[s]}</div>${r[a]}</section>`).join("")}`}var jo=class{constructor(e,t,n,r,s,a){this.host=e;this.store=t;this.bundle=n;this.apply=s;this.mode=a;this.root=Re(e,".drawer"),this.inner=Re(this.root,".drawer-body"),St(r,this.root,"click",o=>{let l=o.target.closest("[data-guide]");l&&this.showGuide(Number(l.dataset.guide))}),St(r,this.root,"keydown",o=>{let l=o.target;if(this.current==="help"&&l.dataset.guide!==void 0){let c=Number(l.dataset.guide),h=jc.length,d={Home:0,End:h-1,ArrowLeft:c-1,ArrowUp:c-1,ArrowRight:c+1,ArrowDown:c+1};if(Object.hasOwn(d,o.key)){o.preventDefault(),o.stopPropagation(),this.showGuide((d[o.key]+h)%h);return}}if(o.key==="Tab"&&this.current==="help"){let c=Re(this.root,"[data-act=close]"),h=Re(this.root,"[role=tabpanel]:not([hidden])");o.shiftKey&&l===c?(o.preventDefault(),h.focus()):!o.shiftKey&&l===h&&(o.preventDefault(),c.focus())}o.key==="Enter"&&l.dataset.param&&(o.preventDefault(),this.submit())})}current=null;returnTo=null;root;inner;lastState=null;showGuide(e){this.inner.querySelectorAll("[data-guide]").forEach((t,n)=>{let r=n===e;t.tabIndex=r?0:-1,t.setAttribute("aria-selected",String(r));let s=Re(this.inner,"#guide-panel-"+n);s.hidden=!r,r&&(s.scrollTop=0,t.focus({preventScroll:!0}))})}presentation(e){let t=e==="help";this.root.dataset.page=e??"";for(let n of this.host.querySelectorAll(".workspace,.topbar"))n.inert=t;t?(this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true")):(this.root.removeAttribute("role"),this.root.removeAttribute("aria-modal"))}toggle(e){if(this.current===e)return this.close();this.current||(this.returnTo=this.host.getRootNode()instanceof ShadowRoot?this.host.getRootNode().activeElement:null),this.current=e,this.presentation(e),this.root.hidden=!1,this.fill(!1),Re(this.root,"[data-act=close]").focus({preventScroll:!0})}close(){this.current&&(this.current=null,this.presentation(null),this.root.hidden=!0,this.inner.replaceChildren(),this.returnTo?.focus({preventScroll:!0}),this.returnTo=null)}fill(e=!0){let t=this.current;if(!t)return;let n=this.store.get(),r=this.bundle.text,s=e?this.inner.scrollTop:0,a=this.inner.querySelector(":focus"),o=a?.dataset.param??a?.dataset.slider,l=a?.dataset.check;Xe(Re(this.root,"h2"),r[t]),this.inner.innerHTML=t==="parameters"?G0(this.store,n,r):t==="layers"?W0(n,r):t==="settings"?Y0(n,this.bundle):t==="compare"?X0(n,r):t==="about"?Z0(n,this.bundle):t==="help"?j0(r):`<h3>${r.title}</h3><p>${r.study}</p><p>${r.scopeBody}</p>${Jc(n,r)}
      ${Be("help",r.help,"help","secondary")} ${Be("about",r.about,"about","secondary")}`,this.inner.scrollTop=s,o&&this.inner.querySelector("["+(a?.dataset.slider?"data-slider":"data-param")+'="'+o+'"]')?.focus({preventScroll:!0}),l&&this.inner.querySelector('[data-check="'+l+'"]')?.focus({preventScroll:!0}),this.lastState=n,this.update(n)}update(e){if(!this.current)return;let t=this.lastState;if(t&&(this.current==="parameters"&&e.experiment!==t.experiment||this.current==="compare"&&(e.ghosts!==t.ghosts||e.comparison!==t.comparison)||this.current==="layers"&&(e.visual.selected!==t.visual.selected||e.visual.vectors!==t.visual.vectors)||this.current==="settings"&&!!e.replay!=!!t.replay)){this.fill();return}if(this.current==="layers"&&(Re(this.inner,".layer-warning").hidden=(e.replay?.d??e.frame.d)===0),this.current==="compare"&&q0(this.inner,e,this.bundle.text),this.current==="layers"||this.current==="settings"){for(let n of this.inner.querySelectorAll("[data-opacity]")){let r=n.dataset.opacity,s=r==="bones"?e.visual.bones:e.visual.opacity[r];Pd(n,String(100*s)),Xe(Re(n.parentElement,"output"),Bn(s))}for(let n of this.inner.querySelectorAll("[data-check]")){let r=n.dataset.check;["landmarks","showModel","vectors","components"].includes(r)&&(n.checked=e.visual[r])}}this.lastState=e}submit(){if(this.current!=="parameters")return;let e={},t=this.inner.querySelectorAll("input[data-param]");for(let n of t){let r=n.dataset.param;(n.value!==n.dataset.base||n.validity.badInput)&&(e[r]=n.valueAsNumber/Kc(r))}if(Object.keys(e).length)if(this.apply(e))this.fill();else for(let n of t){let r=n.dataset.param;if(!Jn.includes(r))continue;n.value=n.dataset.base;let s=this.inner.querySelector('[data-slider="'+r+'"]');s&&(s.value=n.value)}}};var zd={type:"change"},th={type:"start"},Hd={type:"end"},Qo=new di,Vd=new fn,K0=Math.cos(70*ft.DEG2RAD),It=new F,nn=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6,el=class extends Ss{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xn.ROTATE,MIDDLE:xn.DOLLY,RIGHT:xn.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Rt,this._lastTargetPosition=new F,this._quat=new Rt().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new F,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new F,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q0.bind(this),this._onPointerDown=J0.bind(this),this._onPointerUp=ey.bind(this),this._onContextMenu=oy.bind(this),this._onMouseWheel=iy.bind(this),this._onKeyDown=ry.bind(this),this._onTouchStart=sy.bind(this),this._onTouchMove=ay.bind(this),this._onMouseDown=ty.bind(this),this._onMouseMove=ny.bind(this),this._interceptControlDown=ly.bind(this),this._interceptControlUp=cy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zd),this.update(),this.state=at.NONE}update(e=null){let t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),r<-Math.PI?r+=nn:r>Math.PI&&(r-=nn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=It.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qo.origin.copy(this.object.position),Qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qo.direction))<K0?this.object.lookAt(this.target):(Vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qo.intersectPlane(Vd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?nn/60*this.autoRotateSpeed*e:nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;It.copy(r).sub(this.target);let s=It.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function J0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Q0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ey(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=at.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ty(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case xn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case xn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(th)}function ny(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function iy(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hd))}function ry(i){this.enabled!==!1&&this._handleKeyDown(i)}function sy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(th)}function ay(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function oy(i){this.enabled!==!1&&i.preventDefault()}function ly(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Vs=(i,e)=>Math.min(i,e)*1e6+Math.max(i,e),tl=(i,e,t)=>i+","+e+","+t;function Gd(i,e,t,n){let r=t.x-e.x,s=t.y-e.y,a=t.z-e.z,o=Math.min(1,Math.max(0,((i.x-e.x)*r+(i.y-e.y)*s+(i.z-e.z)*a)/(r*r+s*s+a*a)));return n.lerpVectors(e,t,o).distanceTo(i)}function Si(i,e){let t=Math.imul(i,2146121005)^Math.imul(e,2221713035);return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/2147483648-1}function tr(i,e){let t=Math.floor(i),n=Math.floor(e),r=ft.smoothstep(i-t,0,1),s=ft.smoothstep(e-n,0,1);return(1-s)*((1-r)*Si(t,n)+r*Si(t+1,n))+s*((1-r)*Si(t,n+1)+r*Si(t+1,n+1))}var Wd=i=>ft.smoothstep(i,.125,1.35),Hs=class{field=new Map;height(e,t){let n=tl(e.x,e.y,e.z),r=this.field.get(n);if(r!==void 0)return r;let s=e.x*.807+e.y*.59,a=e.z*.982+(e.y*.807-e.x*.59)*.183,o=s+.26*tr(s*.74,a*.56),l=a+.28*tr(2.1+a*.83,7.4-s*.72),c=tr(1.01*o-.28*l,.72*l+.38*o),h=tr(2.44*o+.58*l,1.86*l-.68*o),d=tr(4.47*o-.73*l,3.15*l+.74*o),u=c+.29*h+.074*d+.21*tr(.45*o+4.23,.52*l),f=Math.tanh(1.58*u)*(.963+.037*tr(1.31*o-5.52,1.28*l-7.13)),g=2.495*f*(1+.49*(1-f*f));return r=Wd(t)*g,this.field.set(n,r),r}};function hy(i,e,t,n,r,s){let a=i.caps,o=i.index,l=o.length-3*a,c=[],h=new Set,d=new Map,u=[];for(let y=l;y<o.length;y+=3){let E=[o[y],o[y+1],o[y+2]];if(E.some(I=>Math.abs(n[I]-r)>1e-6))throw Error("cap._S");u.push(E);for(let I=0;I<3;I++){let N=E[I],O=E[(I+1)%3],V=Vs(N,O);d.has(V)||d.set(V,[]),d.get(V).push(E),h.add(N)}}for(let y of u)for(let E=0;E<3;E++){let I=y[E],N=y[(E+1)%3];d.get(Vs(I,N))?.length===1&&c.push(I,N)}let f=new Set;for(let y=0;y<l;y++){let E=e[o[y]];f.add(tl(E.x,E.y,E.z))}for(let y of h){let E=e[y];if(!f.has(tl(E.x,E.y,E.z)))throw Error("cap.rim")}if(c.length!==2*(a+2))throw Error("cap.boundary");let g=new Set;for(let y=0;y<c.length;y+=2)g.add(Vs(c[y],c[y+1]));let x=new Map,m=[],p=new F,M=new F,S=new Map,b=(y,E)=>{let I=Vs(y,E),N=S.get(I);if(N!==void 0)return N;let O=g.has(I)?0:e[y].distanceToSquared(e[E]);if(O>.24**2){p.lerpVectors(e[y],e[E],.5);for(let V=0;V<c.length;V+=2)if(Gd(p,e[c[V]],e[c[V+1]],M)<.095){O=0;break}}return S.set(I,O),O},T=(y,E,I,N)=>{let O=b(y,E),V=b(E,I),H=b(I,y);if(N>40)throw Error("cap.resolution");if(Math.max(O,V,H)<=.24**2){m.push(y,E,I);return}V>O&&V>=H?[y,E,I]=[E,I,y]:H>O&&H>V&&([y,E,I]=[I,y,E]);let D=Vs(y,E);x.has(D)||(x.set(D,e.length),e.push(new F().lerpVectors(e[y],e[E],.5)),n.push(r),t.push((t[2*y]+t[2*E])/2,(t[2*y+1]+t[2*E+1])/2));let B=x.get(D);T(y,B,I,N+1),T(B,E,I,N+1)};for(let[y,E,I]of u)T(y,E,I,0);let A=new Float32Array(e.length),L=new Float32Array(e.length),P=new F,v=i.role==="acl_stump_femoral"?1:-1;for(let y=i.s.length;y<e.length;y++){let E=e[y],I=1/0;for(let N=0;N<c.length;N+=2)I=Math.min(I,Gd(E,e[c[N]],e[c[N+1]],P));L[y]=Wd(I),A[y]=v*s.height(E,I)}return{rim:c,triangles:m,heights:A,tapers:L,side:v}}function nl(i,e,t=new Hs){let n=i.s.length,r=i.positions,s=Array.from({length:n},(P,v)=>new F().fromArray(r,3*v)),a=Array.from(i.s),o=Array.from(i.uv),l=i.index.length-3*i.caps,{rim:c,triangles:h,heights:d,tapers:u,side:f}=i.caps?hy(i,s,o,a,e.sStar,t):{rim:[],triangles:[],heights:new Float32Array(n),tapers:new Float32Array(n),side:0},g=new Float32Array(a),x=g.length,m=new Tt,p=new Float32Array(x*3),M=new Float32Array(x*4),S=new F,b=new F().fromArray(e.geometry.pF),T=new F().fromArray(e.geometry.pT);for(let P=0;P<x;P++)S.lerpVectors(b,T,g[P]),s[P].sub(S).toArray(p,P*3),M[4*P]=g[P],M[4*P+1]=Xo(g[P],e.sStar,1,e.params),M[4*P+2]=d[P],M[4*P+3]=u[P];let A=new Float32Array(x);if(f){let P=new Tt,v=new Float32Array(x*3),y=T.clone().sub(b).normalize();for(let I=0;I<x;I++)S.fromArray(p,3*I).multiplyScalar(.85).addScaledVector(y,f*d[I]).toArray(v,I*3);let E=new Uint16Array(x);for(let I=0;I<h.length;I+=3)for(let N=0;N<3;N++){let O=h[I+N],V=h[I+(N+1)%3],H=Math.hypot(v[3*V]-v[3*O],v[3*V+1]-v[3*O+1],v[3*V+2]-v[3*O+2]),D=(d[V]-d[O])/Math.max(.001,H);A[O]+=D,A[V]-=D,E[O]++,E[V]++}for(let I=n;I<x;I++)A[I]=ft.smoothstep(A[I]/Math.max(1,E[I]),.01,.52);P.setAttribute("position",new ct(v,3)),P.setIndex(h),P.computeVertexNormals(),m.setAttribute("normal",P.getAttribute("normal"))}else m.setAttribute("normal",new ct(i.normals,3));m.setAttribute("position",new ct(p,3)),m.setAttribute("pocket",new ct(A,1)),m.setAttribute("fibre",new ct(M,4)),m.setAttribute("uv",new ct(new Float32Array(o),2)),m.setAttribute("stress",new ct(new Float32Array(x),1).setUsage(hc)),m.setIndex(new ct(new Uint32Array([...i.index.subarray(0,l),...h]),1));let L=f?new Tt:null;if(L){for(let[P,v]of Object.entries(m.attributes))L.setAttribute(P,v);L.setIndex(c)}return{geometry:m,outline:L,rim:c,originalCount:n,wallCount:l,heights:d,s:g,side:f}}function $d(i,e){let t=()=>{throw new Oe("acl_stump_femoral.glb + acl_stump_tibial.glb","cap","hF = −hT, matching triangle interiors","unpaired")};(i.side!==1||e.side!==-1)&&t();let n=new Map,r=new Set,s=new Int32Array(e.s.length).fill(-1);for(let a of[i,e]){let o=a.geometry.getAttribute("position"),l=a.geometry.index.array,c=a===e?s:new Int32Array(o.count).fill(-1);for(let h=a.wallCount;h<l.length;h+=3){for(let M=h;M<h+3;M++){let S=l[M];if(c[S]>=0)continue;let b=tl(o.getX(S),o.getY(S),o.getZ(S));if(a===i)n.set(b,S),c[S]=S;else{let T=n.get(b)??t();i.heights[T]!==-e.heights[S]&&t(),c[S]=T}}let d=c[l[h]],u=c[l[h+1]],f=c[l[h+2]],g=d,x=u,m=f;u<d&&u<f?(g=u,x=f,m=d):f<d&&f<u&&(g=f,x=d,m=u),a===e&&([x,m]=[m,x]);let p=g*4294967296+x*65536+m;a===i?r.add(p):r.delete(p)||t()}a.rim.some(h=>a.heights[h]!==0)&&t()}return r.size&&t(),s}var Xd=(i,e)=>Bc(i.s,e.params,Ns(e));function qd(i,e){let t=i.geometry.getAttribute("position"),n=[],r=[],s=[],a=[],o=new F().fromArray(e.geometry.pT).sub(new F().fromArray(e.geometry.pF)).normalize(),l=new F,c=new F,h=new F,d=new F,u=6;for(let g=0;g<i.s.length;g+=4){let x=i.s[g];if(Math.abs(x-e.sStar)>.145)continue;let m=x<e.sStar?1:-1,p=Xo(x,e.sStar,1,e.params);l.fromBufferAttribute(t,g),c.crossVectors(o,l).normalize(),h.crossVectors(c,o).normalize();let M=.5+.5*Si(g,3),S=Si(g,7),b=Si(g,11),T=.021+.042*M,A=.099+.099*(.5+.5*Si(g,29));for(let L=0;L<=u;L++){let P=L/u,v=ft.smoothstep(P,0,1),y=A*(1-.975*v*v),E=S*(.59+.96*P),I=b*(.13*P+.34*P*P)+.08*S*Math.sin(P*Math.PI),N=n.length/3;for(let O of[-1,1])d.copy(l).addScaledVector(c,I+O*y*Math.cos(E)).addScaledVector(h,O*y*Math.sin(E)),n.push(d.x,d.y,d.z),r.push(x+m*P*T,p,P,M),s.push(P,O);L&&a.push(N-2,N-1,N,N,N-1,N+1)}}let f=new Tt;return f.setAttribute("position",new At(n,3)),f.setAttribute("uv",new At(s,2)),f.setAttribute("fibre",new At(r,4)),f.setIndex(a),f}var Xr=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Ws=class{constructor(e){this.grid=e;let{origin:t,size:n,step:r}=e.info;[this.ox,this.oy,this.oz]=t,[this.nx,this.ny,this.nz]=n,this.inv=1/r;let s=this.values=new Float32Array(e.values.length),a=this.nx,o=this.nx*this.ny,l=0;for(let c=0;c<s.length;c++){let h=s[c]=ls.fromHalfFloat(e.values[c]);c%a&&(l=Math.max(l,Math.abs(s[c-1]-h))),c%o>=a&&(l=Math.max(l,Math.abs(s[c-a]-h))),c>=o&&(l=Math.max(l,Math.abs(s[c-o]-h)))}this.bound=Math.max(1,Math.sqrt(3)*l/r+1e-8),this.cellDrop=3*l+1e-8}values;bound;cellDrop;ox;oy;oz;nx;ny;nz;inv;contains(e,t,n){let r=e.x-this.ox-t,s=e.y-this.oy,a=e.z-this.oz;return r>n&&r+n<(this.nx-1)/this.inv&&s>n&&s+n<(this.ny-1)/this.inv&&a>n&&a+n<(this.nz-1)/this.inv}at(e,t,n,r=1/0){e=(e-this.ox)*this.inv,t=(t-this.oy)*this.inv,n=(n-this.oz)*this.inv;let s=this.nx,a=s*this.ny;if(e<0||t<0||n<0||e>=s-1||t>=this.ny-1||n>=this.nz-1)return 1e3;let o=this.values,l=e|0,c=t|0,h=n|0,d=l+s*c+a*h,u=o[d],f=u-this.cellDrop;if(f>=r)return f;e-=l,t-=c,n-=h;let g=o[d+s],x=o[d+a],m=o[d+a+s],p=u+(o[d+1]-u)*e,M=g+(o[d+s+1]-g)*e,S=x+(o[d+a+1]-x)*e,b=m+(o[d+a+s+1]-m)*e,T=p+(M-p)*t,A=S+(b-S)*t;return T+(A-T)*n}project(e,t,n=0){let r=e.x-n,s=e.y,a=e.z,o=t-this.at(r,s,a,t);if(o<=0)return 0;let l=.17,c=this.at(r+l,s,a)-this.at(r-l,s,a),h=this.at(r,s+l,a)-this.at(r,s-l,a),d=this.at(r,s,a+l)-this.at(r,s,a-l),u=o/Math.max(1e-5,Math.sqrt(c*c+h*h+d*d));return e.x+=c*u,e.y+=h*u,e.z+=d*u,o}};function uy(i){let e=0;for(let t=0;t<i.length-1;t++)e+=i[t].distanceTo(i[t+1]);return e}var Gs=()=>new F,il=class{constructor(e,t,n,r=26){this.bone=e;this.plateau=t;if(r<2||r>30||!Number.isInteger(r))throw Error("2 ≤ N ≤ 30");this.n=r,this.nodes=Array.from({length:r},Gs),this.tangent=Array.from({length:r},Gs),this.rotations=Array.from({length:r},()=>new Rt),this.q=new Float32Array(r*16),this.radius=new Float64Array(r),this.F=Gs().fromArray(n.geometry.pF),this.T=Gs().fromArray(n.geometry.pT),this.axis=this.T.clone().sub(this.F).normalize();for(let s=0;s<r;s++){let a=s/(r-1);this.radius[s]=Math.sqrt(Yi(a,n.params,Ns(n))/Math.PI)*Xr(a/.22)*Xr((1-a)/.17)}}nodes;tangent;rotations;q;radius;F;T;axis;n;tmp=Gs();dq=new Rt;length=0;d=-1;fit(e,t=!1){let n=this.n,r=n-1,s=this.nodes;this.d=e;let a=Xr(e/10),o=Math.min(23,e),l=e-o,c=51/(51+l);for(let h=0;h<n;h++){let d=h/r,u=t?d:Math.min(1,d/c),f=s[h].lerpVectors(this.F,this.T,u);if(t){f.x+=d*e;continue}let g=u*(1-u)*o;f.x+=u*o-.62*g+Math.max(0,d-c)*(51+l),f.y-=g*(1.12-.38*Xr((u-.52)/.27)),f.z+=.54*g,l>0&&(f.y+=11*Xr((f.x-25)/25)*Xr((this.T.x+e-f.x)/22))}if(s[0].copy(this.F),s[r].copy(this.T),s[r].x+=e,!t&&e>0)for(let h=0;h<5;h++)for(let d=1;d<r;d++){let u=s[d],f=this.radius[d]*a;if(h<4){let g=s[d-1],x=s[d+1];u.x+=(g.x+(x.x-g.x)*.5-u.x)*.44,u.y+=(g.y+(x.y-g.y)*.5-u.y)*.44,u.z+=(g.z+(x.z-g.z)*.5-u.z)*.44}this.plateau.project(u,Math.min(f,1.9),e),this.bone.project(u,f)}this.length=uy(s);for(let h=0;h<n;h++){let d=this.tangent[h].subVectors(s[Math.min(r,h+1)],s[Math.max(0,h-1)]).normalize(),u=this.rotations[h];h===0?u.setFromUnitVectors(this.axis,d):u.multiplyQuaternions(this.dq.setFromUnitVectors(this.tangent[h-1],d),this.rotations[h-1]).normalize();let f=h*16,{x:g,y:x,z:m,w:p}=u,M=this.q,S=2*g*g,b=2*x*x,T=2*m*m,A=2*g*x,L=2*g*m,P=2*x*m,v=2*p*g,y=2*p*x,E=2*p*m;M[f]=1-b-T,M[f+1]=E+A,M[f+2]=L-y,M[f+4]=A-E,M[f+5]=1-T-S,M[f+6]=v+P,M[f+8]=y+L,M[f+9]=P-v,M[f+10]=1-S-b,s[h].toArray(M,f+12),M[f+15]=1}return this}point(e,t=new F){let n=Math.min(1,Math.max(0,e))*(this.n-1),r=Math.min(this.n-2,Math.floor(n));return t.lerpVectors(this.nodes[r],this.nodes[r+1],n-r)}visual(e,t=e.frame.d){let r=e.frame.rupture?.dAtRupture??t;t!==this.d&&this.fit(t);let s=e.recoil.tips?.u??0,a=this.tmp.copy(this.T);a.x+=r;let o=e.experiment.params.L0,l=a.distanceTo(this.F)-o;a.x=this.T.x+t;let c=a.distanceTo(this.F),h=Math.min(l,Math.max(6.4,c-o));return{fraction:s*h/c,split:e.experiment.sStar}}};function Yd(i){let e=new Sr(i.values,...i.info.size);return e.type=yi,e.format=Ir,e.minFilter=e.magFilter=Qt,e.needsUpdate=!0,e}var dy=`
  uniform mat4 joints[30];
  uniform float lastNode, split, damage, fraction, balance, d, sideId;
  uniform vec3 attachment, restAxis, restUnit, seamF, seamT;
  uniform mat3 tearFrame;
  uniform highp sampler3D notch, plateau;
  uniform vec3 notchBase, plateauBase;
  uniform float hF,hT;
  attribute vec4 fibre;
  attribute float stress, pocket;
  varying vec2 tex;
  varying float mpa, fuzz, relief, taper, occlusion;
  varying vec3 viewP,capNormal;
  varying vec2 section;
  float distanceToBone(highp sampler3D map3,vec3 x,vec3 base,float h) {
    vec3 st=((x-base)/h+.5)/vec3(textureSize(map3,0));
    if(any(lessThan(st,vec3(0.)))||any(greaterThan(st,vec3(1.))))return 1000.;
    return texture(map3,st).r;
  }
  void outside(inout vec3 p,highp sampler3D map3,vec3 base,float h,float margin){
    float v=distanceToBone(map3,p,base,h);
    if(v<margin){
      vec3 x=vec3(.17,0.,0.);
      vec3 grad=vec3(distanceToBone(map3,p+x,base,h)-distanceToBone(map3,p-x,base,h),
        distanceToBone(map3,p+x.yxz,base,h)-distanceToBone(map3,p-x.yxz,base,h),
        distanceToBone(map3,p+x.zyx,base,h)-distanceToBone(map3,p-x.zyx,base,h));
      p+=grad*((margin-v)/max(0.01,length(grad)));
    }
  }
  vec3 skin(){
    float s=fibre.x;
    float w=damage*fibre.y;
    fuzz=w;
    float t=s+fraction*(sideId>0.?-s:sideId<0.?1.-s:0.);
    float u=clamp(t,0.,1.)*lastNode;
    int i=min(int(lastNode)-1,int(u));
    mat4 a=joints[i],b=joints[i+1];
    float f=u-float(i);
    mat4 m=a*(1.-f)+b*f;
    vec3 offset=position*(1.-.15*w);
    #ifdef STRANDS
      // Smooth lift from the attached end into the freed bundle.
      offset*=1.+smoothstep(0.,1.,fibre.z)*(.11+.33*fibre.w)*w;
    #endif
    vec3 p=(m*vec4(offset,1.)).xyz;
    bool atCut=false;
    relief=0.;taper=0.;
    #ifndef STRANDS
      // Opposite signed depths in opposing outward frames register to the
      // SAME material surface at latch, even for the deepest recesses.
      if(sideId!=0.){
        relief=fibre.z;taper=fibre.w;
        vec3 raw=attachment+t*restAxis;
        p+=(raw-m[3].xyz)*balance;
        // The mating faces separate along a single normal with no shear.
        // A smooth collar carries both matching rims into their stump walls.
        vec3 seam=sideId>0.?seamF:seamT;
        vec3 face=seam+tearFrame*(offset+restUnit*(sideId*relief));
        atCut=abs(s-split)<.000001;
        if(atCut){p=face;}
        else{
          float travel=s-split;
          face+=tearFrame*restUnit*(travel*length(restAxis)*(1.-fraction));
          float collar=smoothstep(0.,.018,abs(travel))*smoothstep(0.,7.,fraction*length(restAxis));
          face+=tearFrame*offset*.14*collar;
          p=mix(face,p,smoothstep(.04,.20,abs(travel)));
        }
      }
    #endif
    // Check the actual external skin at every vertex after all artistic
    // displacement. Preserve the measured tie points in the CPU centreline.
    if(!atCut){
    vec3 tibBase=plateauBase+vec3(d,0.,0.);
    // Match the small seam clearance at the rim. A large, discontinuous
    // margin on the adjoining wall can otherwise push it across the cap.
    float away=sideId==0.?1.:smoothstep(.016,.073,abs(s-split));
    float extreme=smoothstep(43.,166.,d)*away;
    float lower=.16+.28*away*smoothstep(9.,17.,d)+2.1*extreme*smoothstep(2.,12.,restAxis.x+attachment.x-p.x);
    float upper=.15+1.12*extreme*smoothstep(0.,9.,p.x-attachment.x);
    // On the plateau, nearest-point projection can jump between ridges
    // under deep loading. Move up the local height field before the final
    // distance check. This keeps adjacent triangles on the same branch.
    if(sideId<0. && s<.88){
      for(int j=0;j<6;j++){
        float depth=lower-distanceToBone(plateau,p,tibBase,hT);
        if(depth<=.01)break;
        p.y+=min(4.,depth);
      }
    }
    outside(p,plateau,tibBase,hT,lower);
    if(distanceToBone(plateau,p,tibBase,hT)<lower-.04)outside(p,plateau,tibBase,hT,lower);
    outside(p,notch,notchBase,hF,upper);
    if(distanceToBone(notch,p,notchBase,hF)<upper-.03)outside(p,notch,notchBase,hF,upper);
    }
    return p;
  }
  void main(){
    tex=uv;mpa=stress;occlusion=pocket;
    vec3 p=skin();
    #ifdef CAPTURE
      int id=gl_VertexID;
      vec2 coord=vec2(float(id%256),float(id/256))+.5;
      gl_Position=vec4(coord/128.-1.,0.,1.);
      gl_PointSize=1.;viewP=p;
    #else
      capNormal=normalMatrix*tearFrame*normal;
      section=vec2(dot(position,vec3(.754,.315,-.577)),dot(position,vec3(.428,.43,.795)));
      vec4 view=modelViewMatrix*vec4(p,1.);
      viewP=view.xyz;gl_Position=projectionMatrix*view;
    #endif
  }
`,py=`
  uniform sampler2D collagen, plasma;
  uniform float load, ceiling;
  varying vec2 tex;
  varying vec3 viewP,capNormal;
  varying vec2 section;
  varying float mpa, fuzz, relief, taper, occlusion;
  void main(){
    #ifdef CAPTURE
      gl_FragColor=vec4(viewP,mpa);return;
    #elif defined(OUTLINE)
      // The geometric rim is fixed. Feather its tone in material space.
      float fringe=texture2D(collagen,vec2(.30*section.x+.19*section.y,.17*section.y)).r;
      float broken=smoothstep(.30,.70,fringe+.10*sin(8.*section.y+4.*section.x));
      gl_FragColor=vec4(vec3(.34+.18*fringe),.055+.30*broken);return;
    #elif defined(STRANDS)
      if(fuzz<.02)discard;
      // A soft cylindrical cross-section with a narrow, off-centre sheen.
      // The tapered edges are transparent from either side of the strip.
      float across=abs(tex.y);
      float roundness=sqrt(max(0.,1.-across*across));
      float sheen=1.-smoothstep(.0,.48,abs(tex.y+.24));
      float tip=1.-smoothstep(.48,1.,tex.x);
      float root=mix(.62,1.,smoothstep(.0,.12,tex.x));
      vec3 tint=mix(vec3(.48,.29,.19),vec3(1.,.92,.76),roundness*.72+sheen*.28);
      gl_FragColor=vec4(tint,root*tip*smoothstep(.015,.70,fuzz)*(1.-smoothstep(.69,1.,across)));return;
    #else
    vec3 N=normalize(cross(dFdx(viewP),dFdy(viewP)));
    vec2 uv2=vec2(tex.x*1.45,tex.y);
    float fibreShade=texture2D(collagen,uv2).r;
    vec3 light=normalize(vec3(-.55,.73,.65));
    // Compile tear-only texture reads, varyings and discard out of intact draws.
    #ifdef TORN
      if(taper>0. && !gl_FrontFacing)discard;
      // Local strands extend along the displaced depth. A second family
      // breaks up straight streaks. The cut pattern travels with both faces.
      float fibreU=section.x+.26*section.y+.022*sin(4.*section.y+.32*relief);
      float tuft=texture2D(collagen,vec2(.31*fibreU,.09*relief+.11*section.y)).r;
      float grain=texture2D(collagen,vec2(.36*section.y-.2*section.x,.14*relief)).r;
      float face=smoothstep(.002,.56,taper);
      float depth=clamp(relief/2.5,-1.,1.);
      float hollow=smoothstep(-.20,.92,-depth);
      float crest=smoothstep(.04,.94,depth);
      vec3 soft=normalize(mix(N,capNormal,.88*face));
      // Broad recess darkness plus local concavity from the displaced fan.
      float ao=mix(1.,(.91+.24*crest-.48*hollow)*(1.-.36*occlusion),face);
      float rim=pow(1.-min(abs(soft.z),1.),2.);
      // Material-space projection avoids a pinched cylindrical UV seam
      // on the highly curved stump wall. Follow the same bundles into the cut.
      float shaft=texture2D(collagen,vec2(.24*fibreU,.40*tex.y)).r;
      float strand=texture2D(collagen,vec2(.27*section.y-.15*section.x,.32*tex.y)).r;
      float diffuse=.76+.34*max(0.,dot(soft,light))+.08*fibreShade;
      float fine=texture2D(collagen,vec2(.56*fibreU+.10*grain,.14*relief+.002*section.y)).r;
      float breakup=mix(.89+.12*shaft+.08*strand,.685+.31*tuft+.18*grain+.14*fine,face);
      float sheen=(.08+.07*crest)*face*pow(max(0.,dot(soft,normalize(light+vec3(0.,0.,1.)))),4.);
      gl_FragColor=vec4(vec3(.6)*ao*(diffuse*(1.-.22*rim)*breakup+sheen),1.);
    #else
      // Tangent-space perturbation derived from the local collagen height texture.
      float slope=texture2D(collagen,uv2+vec2(1./256.,0.)).r-fibreShade;
      vec3 tangent=normalize(cross(N,vec3(.15,1.,.05)));
      vec3 normalMap=normalize(N+.8*slope*tangent);
      float diff=.68+.36*max(0.,dot(normalMap,light))+.14*pow(1.-abs(normalMap.z),2.);
      vec3 rest=vec3(.92,.79,.58)*diff*(.85+.23*fibreShade);
      // Unlit sRGB Plasma. The original (unclipped) local stress remains in mpa.
      vec3 color=texture2D(plasma,vec2((.5+255.*clamp(mpa/ceiling,0.,1.))/256.,.5)).rgb;
      color*=1.+.13*(fibreShade-.54);
      float tear=fuzz*smoothstep(.65,.87,fibreShade);
      gl_FragColor=vec4(mix(mix(rest,color,load),vec3(1.,.96,.85),tear*.84),1.);
    #endif
    #endif
  }
`;function Zd(i,e,t,n=!1){let r=new ds(i,e,t,n?Ir:Ht);return r.magFilter=r.minFilter=Qt,n&&(r.wrapS=r.wrapT=yr,r.generateMipmaps=!0,r.minFilter=Un),r.needsUpdate=!0,r}var mt=i=>({value:i}),rl=class{seamF=new F;seamT=new F;tearFrame=new Fe;matrix=new st;rotation=new Rt;normal=new F;vec=new F;probes=[];rotated=[];rotationAt=NaN;freeF={center:new F,radius:0};freeT={center:new F,radius:0};radius=0;mates;path;bands;group=new mn;meshes=[];lines=[];materials=[];fibrils;textures=[];lastExperiment;area=new Float64Array(0);output=new Float64Array(0);uniforms;wrapMs=0;constructor(e,t){let{meshes:n,grid:r,plateau:s}=e;this.path=new il(new Ws(r),new Ws(s),t,e.nodes);let a=new Hs,[o,l,c]=this.bands=[nl(n.acl,t),nl(n.acl_stump_femoral,t,a),nl(n.acl_stump_tibial,t,a)];this.mates=$d(l,c),this.textures=[Yd(r),Yd(s),Zd(e.collagen,256,256,!0),Zd(e.plasma,256,1)];let{pF:h}=t.geometry;this.uniforms={notch:mt(this.textures[0]),plateau:mt(this.textures[1]),collagen:mt(this.textures[2]),plasma:mt(this.textures[3]),notchBase:mt(r.info.origin),plateauBase:mt(s.info.origin),hF:mt(r.info.step),hT:mt(s.info.step),tearFrame:mt(this.tearFrame),seamF:mt(this.seamF),seamT:mt(this.seamT),attachment:mt(h),restAxis:mt(new F),restUnit:mt(this.path.axis),joints:mt(new Float32Array(480)),lastNode:mt(e.nodes-1),split:mt(t.sStar),fraction:mt(0),balance:mt(0),d:mt(0),damage:mt(0),load:mt(0),ceiling:mt(t.ceiling)};for(let m of[o,l,c]){let p=new _t(m.geometry,this.material(m.side,m.side?{TORN:1}:{}));if(p.frustumCulled=!1,this.group.add(p),this.meshes.push(p),m.outline){let M=new ps(m.outline,this.material(m.side,{OUTLINE:1}));M.material.transparent=!0,M.material.depthWrite=!1,M.frustumCulled=!1,M.renderOrder=4,this.lines.push(M),this.group.add(M)}}let d=this.material(0,{STRANDS:1});d.transparent=!0,d.depthWrite=!1,d.blending=Yn,d.forceSinglePass=!0,this.fibrils=new _t(qd(o,t),d),this.fibrils.frustumCulled=!1,this.fibrils.renderOrder=1,this.group.add(this.fibrils),this.output=new Float64Array(o.s.length);let u=new Map,f=new Set(l.geometry.index.array.subarray(l.wallCount)),g=new F().crossVectors(this.path.axis,new F(0,0,1)).normalize(),x=new F().crossVectors(g,this.path.axis);for(let m of f){let p=new F().fromBufferAttribute(l.geometry.getAttribute("position"),m).multiplyScalar(.85),M=Math.floor(p.dot(g)*1.5)+","+Math.floor(p.dot(x)*1.5);p.addScaledVector(this.path.axis,l.heights[m]);for(let S of[-1,1]){let b=M+","+S,T=S*l.heights[m];(!u.has(b)||u.get(b).z<T)&&u.set(b,{v:p,z:T})}}this.probes.push(...[...u.values()].map(m=>m.v));for(let m of new Set(l.rim))this.probes.push(new F().fromBufferAttribute(l.geometry.getAttribute("position"),m).multiplyScalar(.85));for(let m of this.probes)this.rotated.push(m.clone()),this.radius=Math.max(this.radius,m.length())}material(e,t={}){let n=new Xt({uniforms:{...this.uniforms,sideId:mt(e)},defines:t,side:yn,vertexShader:dy,fragmentShader:py,toneMapped:!1});return this.materials.push(n),n}pose(e,t="both",n,r){let{frame:s,experiment:a,recoil:o}=e,l=n?.d??s.d,c=performance.now(),{fraction:h}=this.path.visual(e,l),d=h*(1-.285*ft.smoothstep(l,42,150)),u=this.uniforms;if(u.joints.value.set(this.path.q),u.fraction.value=d,u.d.value=l,u.balance.value=.19*ft.smoothstep(o.time,0,a.params.snapTime),u.restAxis.value.copy(this.path.T).sub(this.path.F),u.restAxis.value.x+=l,o.tips){let x=a.sStar;if(this.rotationAt!==l){let E=x*(this.path.n-1),I=Math.floor(E),N=this.path.rotations;this.rotation.slerpQuaternions(N[I],N[I+1],E-I),this.tearFrame.setFromMatrix4(this.matrix.makeRotationFromQuaternion(this.rotation)),this.normal.copy(this.path.axis).applyQuaternion(this.rotation).normalize();for(let O=0;O<this.probes.length;O++)this.rotated[O].copy(this.probes[O]).applyMatrix3(this.tearFrame);this.rotationAt=l,this.freeF.radius=this.freeT.radius=0}this.path.point(x,this.seamF),this.seamT.copy(this.seamF);let m=d*u.restAxis.value.length(),p=35e-5+Math.max(0,Math.abs(this.seamF.x)-12)*25e-6,M=m+(m>0?p*(1-ft.smoothstep(m,0,4*p)):0);this.seamF.addScaledVector(this.normal,-x*M),this.seamT.addScaledVector(this.normal,(1-x)*M);let S=ft.smoothstep(M,5.2,8)*ft.smoothstep(l,23,38);S>0&&(this.seamF.lerp(this.path.point(x*(1-d),this.vec),S),this.seamT.lerp(this.path.point(x+(1-x)*d,this.vec),S));let b=ft.smoothstep(l,12,22)*ft.smoothstep(M,5,12),T=ft.smoothstep(l,11,17)*(1-ft.smoothstep(l,20,25)),A=ft.smoothstep(M,9.9,15.6)*T;if(A>0){let E=this.normal,I=this.vec.set(E.x+.06*A,E.y+.075*A,E.z+.083*A).normalize();this.seamT.addScaledVector(I.sub(E),(1-x)*M)}this.seamT.addScaledVector(this.normal,-2.35*b*(1-S)*(1-T)),S>0&&(this.seamT.y+=S*3*ft.smoothstep(M,8,22),this.seamF.y-=S*1.9*ft.smoothstep(l,78,130));let L=M<5.15,P=this.seamT.x,v=this.seamT.y,y=this.seamT.z;this.clearCap(this.seamT,l),L?(this.seamF.x+=this.seamT.x-P,this.seamF.y+=this.seamT.y-v,this.seamF.z+=this.seamT.z-y):this.clearCap(this.seamF,l)}this.wrapMs=performance.now()-c;let f=!!s.rupture;u.damage.value=s.D,u.load.value=n?1:Math.min(1,l/.16),u.ceiling.value=r??a.ceiling;let g=this.bands[0];if(!f){let x=g.geometry.getAttribute("stress");n?x.array.set(n.stress):(a!==this.lastExperiment&&(this.area=Xd(g,a),this.lastExperiment=a),zc(s.force,this.area,a.params,this.output),x.array.set(this.output)),x.needsUpdate=!0}this.meshes[0].visible=!f,this.fibrils.visible=!f&&s.D>0,this.meshes[1].visible=this.lines[0].visible=f&&t!=="tibial",this.meshes[2].visible=this.lines[1].visible=f&&t!=="femoral"}clearCap(e,t){let n=e===this.seamF?this.freeF:this.freeT;if(n.radius>0&&e.distanceToSquared(n.center)<n.radius*n.radius)return;let{bone:r,plateau:s}=this.path;for(let a=0;a<4;a++){let o=.42,l=null,c=!1,h=1/0;for(let x=0;x<this.rotated.length;x++){let m=this.rotated[x],p=m.x+e.x,M=m.y+e.y,S=m.z+e.z,b=r.at(p,M,S,.42),T=s.at(p-t,M,S,.42);b<o&&(o=b,l=m,c=!1),T<o&&(o=T,l=m,c=!0),h=Math.min(h,b,T)}if(!l){let x=Math.min(.5,(h-.42)/Math.max(r.bound,s.bound));n.center.copy(e),n.radius=h<1e3&&x>0&&r.contains(e,0,this.radius+x)&&s.contains(e,t,this.radius+x)?x:0;break}let d=this.vec.copy(l).add(e),{x:u,y:f,z:g}=d;c?this.path.plateau.project(d,.43,t):this.path.bone.project(d,.43),e.x+=d.x-u,e.y+=d.y-f,e.z+=d.z-g}}dispose(){for(let e of this.materials)e.dispose();for(let e of this.bands)e.geometry.dispose(),e.outline?.dispose();this.fibrils.geometry.dispose();for(let e of this.textures)e.dispose();this.group.clear()}};var sl=class{constructor(e,t){this.renderer=e;this.skin=t}target=null;materials=new Map;scene=new Fi;camera=new Di;allocate(e){if(e>256)throw Error("capture.vertexCount");let t=new gn(256,e,{type:vn,format:Ht,depthBuffer:!1,minFilter:kt,magFilter:kt});return t.viewport.set(0,0,256,256),t}draw(e,t,n){let{renderer:r,skin:s}=this;if(!r.extensions.has("EXT_color_buffer_float"))throw Error("EXT_color_buffer_float");let a=t?3:e,o=this.materials.get(a);o||(o=s.material(s.bands[e].side,t?{STRANDS:1,CAPTURE:1}:{CAPTURE:1}),this.materials.set(a,o));let l=t?s.fibrils.geometry:s.bands[e].geometry,c=new Tt;for(let[f,g]of Object.entries(l.attributes))c.setAttribute(f,g);let h=c.getAttribute("position").count;if(h>256*n.height)throw Error("capture.vertexCount");let d=new fs(c,o);d.frustumCulled=!1;let u=r.getRenderTarget();this.scene.add(d);try{r.setRenderTarget(n),r.clear(),r.render(this.scene,this.camera)}finally{r.setRenderTarget(u),this.scene.remove(d);for(let f in c.attributes)c.deleteAttribute(f);c.dispose()}return h}freeze(e){let t=Math.ceil(this.skin.bands[e].geometry.getAttribute("position").count/256),n=this.allocate(t);try{return this.draw(e,!1,n),n}catch(r){throw n.dispose(),r}}read(e,t=!1){let n=this.target??=this.allocate(256),r=this.draw(e,t,n),s=Math.ceil(r/256),a=new Float32Array(256*s*4);this.renderer.readRenderTargetPixels(n,0,0,256,s,a);let o=new Float32Array(r*3),l=new Float32Array(r);for(let c=0;c<r;c++)o[3*c]=a[4*c],o[3*c+1]=a[4*c+1],o[3*c+2]=a[4*c+2],l[c]=a[4*c+3];return{pos:o,stress:l}}dispose(){this.target?.dispose(),this.materials.clear()}};function Ot(i,e,t={}){let n=document.createElementNS("http://www.w3.org/2000/svg",i);for(let[r,s]of Object.entries(t))n.setAttribute(r,s);return e.append(n),n}var nh=(i,e,t)=>i.setAttribute("transform",`translate(${e.toFixed(1)} ${t.toFixed(1)})`),al=class{svg;labels;compass;marks;axes;arrow;lastMatrix=new Float64Array(16).fill(NaN);lastHeight=0;lastWidth=0;lastZoom=0;last;constructor(e,t){this.svg=Ot("svg",e,{class:"mark-layer","aria-label":t.compass,role:"img"}),this.watch(e),this.labels=Ot("g",this.svg),this.compass=Ot("g",this.svg,{class:"compass"}),this.arrow=Ot("path",this.labels,{fill:"#87501d","stroke-width":"1.8",stroke:"#87501d"}),Ot("title",this.compass).textContent=t.compass,this.axes=[["#ac462e",t.axisA],["#126f5c",t.axisP],["#305a9c",t.axisMe]].map(([n,r],s)=>{let a=Ot("g",this.compass),o=new F().setComponent(s,1),l=Ot("path",a,{fill:"none",stroke:n,"stroke-opacity":".6","stroke-dasharray":"2 3"}),c=Ot("path",a,{fill:"none",stroke:n,"stroke-width":"2.2"}),h=Ot("g",a);return Ot("circle",h,{r:"12",fill:n,stroke:"white","stroke-width":"1.6"}),Ot("text",h,{x:"0",y:"5","text-anchor":"middle",fill:"white","font-weight":"600"}).textContent=r,{v:o,point:h,line:c,back:l,g:a}}),this.marks=[[t.labelF,t.pF],[t.labelT,t.pT],[t.labelS,t.sStar],[t.labelU,t.uHat]].map(([n,r],s)=>{let a=Ot("path",this.labels,{class:"leader"}),o=Ot("g",this.labels),l=Ot("circle",this.labels,{class:"target",r:"4"}),c=Ot("rect",o,{rx:"6",height:"27",y:"-14"}),h=Ot("text",o,{x:"9",y:"4",class:"key"});h.textContent=n;let d=Ot("text",o,{x:"35",y:"4",class:"label"});return d.textContent=r,Ot("title",o).textContent=n+" · "+r,{line:a,point:l,group:o,full:d,rect:c,width:[180,163,178,156][s]}})}draw(e,t,n,r,s){let a=t.matrixWorldInverse.elements,o=this.lastHeight!==s||this.lastWidth!==r||t.zoom!==this.lastZoom||a.some((y,E)=>y!==this.lastMatrix[E]),l=this.last;if(this.last=e,!o&&l&&l.visual===e.visual&&l.frame===e.frame&&l.replay===e.replay&&l.ghosts===e.ghosts)return;if(o){this.lastHeight=s,this.lastWidth=r,this.lastZoom=t.zoom,this.lastMatrix.set(a),nh(this.compass,53,s-61);let y=[];for(let E of this.axes){let I=E.v.clone().transformDirection(t.matrixWorldInverse),N=I.x*35,O=-I.y*35;E.line.setAttribute("d",`M0 0L${N} ${O}`),E.back.setAttribute("d",`M0 0L${-N*.8} ${-O*.8}`);let V=N,H=O;if(y.some(([D,B])=>Math.hypot(D-V,B-H)<26)){let D=1/0;for(let B=0;B<36;B++){let J=Math.cos(B*Math.PI/18)*37,ae=Math.sin(B*Math.PI/18)*37,le=(J-N)**2+(ae-O)**2;le<D&&y.every(([Me,Ve])=>Math.hypot(Me-J,Ve-ae)>26)&&(D=le,V=J,H=ae)}E.line.setAttribute("d",`M0 0L${N} ${O}L${V} ${H}`)}y.push([V,H]),nh(E.point,V,H)}}let{visual:c,frame:h,experiment:d}=e,u=!c.landmarks||!c.showModel||c.camera.endsWith("Cap");if(this.labels.style.display=u?"none":"",u)return;let f=new F().fromArray(d.geometry.pF),g=new F().fromArray(d.geometry.pT);g.x+=e.replay?.d??h.d;let x=n.point(d.sStar),m=g.clone().add(new F(18,0,0)),p=[f,g,x,m].map(y=>(y.project(t),[(y.x+1)*r/2,(1-y.y)*s/2])),M=r<570||s<395||c.vectors,[S,b]=p[3],[T,A]=p[1],L=S-T,P=b-A,v=Math.hypot(L,P);if(this.arrow.style.display=v<3||c.vectors?"none":"",v>=3){let y=L/v,E=P/v;this.arrow.setAttribute("d",`M${T} ${A}L${S} ${b}m0 0l${-6*y-2.3*E} ${-6*E+2.3*y}l${4.6*E} ${-4.6*y}Z`)}this.positions=p,this.compact=M,this.place()}positions=[];compact=!1;observer;cards=[];watch(e){let t=e.parentElement;if(!t)return;let n=Array.from(t.querySelectorAll(".scene-tools,.spec-tags,.vectors,.ghost-tags,.stump-views,.legend"));if(n.length){this.observer=new ResizeObserver(()=>{let r=this.svg.getBoundingClientRect();if(!r.width||!r.height)return;let s=this.lastWidth/r.width,a=this.lastHeight/r.height;this.cards=[];for(let o of n){let l=o.getBoundingClientRect();if(!l.width||!l.height)continue;let c=o.matches(".scene-tools,.spec-tags,.vectors");this.cards.push({left:(l.left-r.left)*s,right:(l.right-r.left)*s,top:c,edge:((c?l.bottom:l.top)-r.top)*a})}this.place()}),this.observer.observe(e);for(let r of n)this.observer.observe(r)}}place(){let{positions:e,lastWidth:t,lastHeight:n}=this;if(!(e.length!==4||this.labels.style.display==="none"))for(let r=0;r<4;r+=2){let s=r===0,a=this.compact,o=0,l=0,c=t<480?8:14;for(;;){let M=c+(a?35:Math.max(this.marks[r].width,this.marks[r+1].width))+5;o=21,l=n-(s?130:21);for(let S of this.cards)(s?S.left>=M:S.right<=t-M)||(S.top?o=Math.max(o,S.edge+21):l=Math.min(l,S.edge-21));if(l-o>=35||a)break;a=!0}let h=e[r],d=e[r+1],u=([M,S])=>M>=0&&M<=t&&S>=0&&S<=n,f=s?h[1]-40:h[1]-13,g=s?d[1]+30:d[1]+57,x=M=>Math.min(l,Math.max(o,M)),m=x(f),p=x(g);if(u(h)&&u(d)){let M=h[1]<=d[1]?1:-1;if((p-m)*M<35){let S=Math.max(o+17.5,Math.min(l-17.5,(f+g)/2));m=S-M*17.5,p=S+M*17.5}}for(let M=r;M<r+2;M++){let{line:S,point:b,group:T,full:A,rect:L,width:P}=this.marks[M],[v,y]=e[M],E=M===r?m:p,I=u(e[M]);if(S.style.display=T.style.display=I?"":"none",b.style.display=I&&M!==3?"":"none",!I)continue;let N=a?35:P;A.style.display=a?"none":"",L.setAttribute("width",String(N));let O=s?c+N:t-N-c;nh(T,s?c:O,E),b.setAttribute("cx",v.toFixed(2)),b.setAttribute("cy",y.toFixed(2));let V=O+(s?15:-15);for(let H of this.cards)!H.top||H.edge>=E||y>=H.edge+3||(s&&v>H.right+6&&H.left<V&&(V=Math.max(V,H.right+5)),!s&&v<H.left-6&&H.right>V&&(V=Math.min(V,H.left-5)));S.setAttribute("d",`M${O} ${E} H${V} L${v} ${y}`)}}}dispose(){this.observer?.disconnect(),this.svg.remove()}};var Et=(i=0,e=0,t=0)=>new F(i,e,t),fy={oblique:Et(1,.23,-.78),anterior:Et(1,0,0),posterior:Et(-1,0,0),medial:Et(0,0,1),lateral:Et(0,0,-1),proximal:Et(0,1,1e-5),focus:Et(1,.14,-.22),femoralCap:Et(.72,-.66,.11),tibialCap:Et(-.75,.58,-.2)};function my(i){let e=new Tt;e.setAttribute("position",new ct(i.positions,3)),e.setAttribute("normal",new ct(i.normals,3)),e.setIndex(new ct(i.index,1));let t=new vs({color:new Ge().fromArray(i.color),roughness:i.roughness,metalness:0,side:cn});["femur","tibia","fibula","patella"].includes(i.role)&&(t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
        float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.);
        outgoingLight=mix(outgoingLight*.93,vec3(.06,.115,.16),rim*.87);
        #include <opaque_fragment>
      `)});let n=new _t(e,t);return n.name=i.role,n}function gy(i,e,t){i.visible=e>0;let n=i.material,r=e<1;n.transparent!==r&&(n.transparent=r,n.depthWrite=!r,n.needsUpdate=!0),n.opacity=e,i.renderOrder=r?t:0}function xy(i){let e=new _t(new Ar(.38,.38,1,12),new pi({color:i,depthTest:!1,depthWrite:!1,transparent:!0})),t=new _t(new xs(1.14,1,16),e.material),n=new mn;n.add(e,t),e.renderOrder=t.renderOrder=60;let r=Et(0,1,0);function s(a,o){let l=o.length();if(n.visible=l>1e-7,!n.visible)return;n.position.copy(a),n.quaternion.setFromUnitVectors(r,o.normalize());let c=Math.min(3.4,l*.28);t.scale.set(Math.min(c/2,1),c,Math.min(c/2,1)),t.position.y=l-c/2,e.scale.set(Math.min(c/2,1),l-c,Math.min(c/2,1)),e.position.y=(l-c)/2}return{group:n,point:s,length:()=>n.visible?t.position.y+t.scale.y/2:0,dispose(){e.geometry.dispose(),t.geometry.dispose(),e.material.dispose()}}}var ih=["#123d70","#b34613","#8b3365","#007361","#584394"],ol=class{constructor(e,t,n,r,s,a){this.host=e;let o=document.createElement("canvas");o.tabIndex=0,o.setAttribute("aria-label",r.orbitTip),o.className="model";let l=o.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"default",premultipliedAlpha:!0});if(!l||!l.getExtension("EXT_color_buffer_float"))throw new Oe("WebGL","device","WebGL 2 + EXT_color_buffer_float","—","update");this.renderer=new Oo({canvas:o,context:l,alpha:!0,antialias:!0}),this.renderer.debug.onShaderError=(u,f,g,x)=>{this.glFailure=new Oe("WebGL","shader","GLSL ES 3.0",[u.getProgramInfoLog(f),u.getShaderInfoLog(g),u.getShaderInfoLog(x)].filter(Boolean).join(" "),"update")},this.renderer.setClearColor(0,0),this.skin=new rl(t,n),this.capture=new sl(this.renderer,this.skin),this.scene.add(this.skin.group),this.lost=u=>{u.preventDefault(),this.alive&&a(new Oe("WebGL","device","context","webglcontextlost","update"))},o.addEventListener("webglcontextlost",this.lost),o.addEventListener("contextmenu",this.suppress),e.append(o),this.controls=new el(this.camera,o),this.controls.mouseButtons={LEFT:xn.ROTATE,MIDDLE:xn.PAN,RIGHT:xn.PAN},this.controls.enableDamping=!1,this.controls.zoomSpeed=1.05,this.controls.rotateSpeed=.67,this.controls.minZoom=.22,this.controls.maxZoom=12,this.request=s,this.controls.addEventListener("change",s),this.overlay=new al(e,r);let c=new Oi(16774887,2.05),h=new Oi(13428735,.84),d=new Oi(14020351,1.56);c.position.set(-3,5,5),h.position.set(4,.6,1),d.position.set(1,3,-4),this.camera.add(c,h,d),this.scene.add(this.camera,new Ms(16317439,10135216,1.26));for(let u of[c,h,d])this.camera.add(u.target);for(let u of["femur","tibia",...Object.keys(Kt)]){let f=my(t.meshes[u]);this.parts.set(u,f),this.scene.add(f)}for(let u of this.arrows)this.scene.add(u.group);this.resize(),this.renderer.compile(this.skin.group,this.camera,this.scene),this.renderer.compile(new _t(this.skin.bands[0].geometry,this.savedSurface),this.camera,this.scene)}scene=new Fi;camera=new Ui(-70,70,56,-56,.1,1500);controls;renderer;overlay;skin;capture;parts=new Map;ghosts=new Map;arrows=ih.map(xy);savedSurface=new Xt({transparent:!0,depthWrite:!1,side:cn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,uniforms:{snapshot:{value:null},tint:{value:new Ge}},vertexShader:`uniform highp sampler2D snapshot;
      void main(){
        vec3 p=texelFetch(snapshot,ivec2(gl_VertexID%256,gl_VertexID/256),0).xyz;
        gl_Position=projectionMatrix*(modelViewMatrix*vec4(p,1.));
      }`,fragmentShader:`uniform vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,.285);
        #include <colorspace_fragment>
      }`});width=1;height=1;view=-1;latest=-1;alive=!0;span=114;glFailure=null;prepared=!1;request;lost;suppress=e=>e.preventDefault();checkMotion(e){let{skin:t}=this,n=t.path,r=Et(),s=(l,c)=>{throw new Oe("ACL","wrapping."+l,"mm","d = "+c)},a=Math.min(256,Math.ceil(e.dMax/.125));for(let l=0;l<=a;l++){let c=e.dMax*l/a;n.fit(c),r.copy(n.T),r.x+=c,(!n.nodes[0].equals(n.F)||!n.nodes[n.n-1].equals(r))&&s("anchors",c),(!Number.isFinite(n.length)||n.length+1e-6<n.F.distanceTo(r))&&s("span",c);for(let h=1;h<n.n;h++)n.nodes[h].distanceToSquared(n.nodes[h-1])<1e-14&&s("collapsedSegment",c)}let o=!1;for(let l of[0,e.dToe,e.dYield,e.dPeak,e.dFail,e.dFail+1e-6,e.dMax]){let c=ji(e,l);for(let h of c.rupture?[0,.03,.1,.19,e.params.snapTime]:[0]){t.pose({experiment:e,frame:c,recoil:Ki(e,c,h,!1)});let d=n.nodes[n.n-1];if((!n.nodes[0].equals(n.F)||!d.equals(r.copy(n.T).setX(n.T.x+l)))&&s("anchors",l),(!Number.isFinite(n.length)||n.length+1e-6<c.L)&&s("span",l),l===0){let f=this.capture.read(0);(!f.pos.every(Number.isFinite)||!f.pos.some(g=>Math.abs(g)>1)||!f.stress.every(g=>g===0))&&s("restCapture",l)}if(!c.rupture)continue;if(!o&&h===0){let f=this.capture.read(1).pos,g=this.capture.read(2).pos;(!f.every(Number.isFinite)||!g.every(Number.isFinite)||!f.some(x=>Math.abs(x)>1)||!g.some(x=>Math.abs(x)>1))&&s("faceCapture",l);for(let x=0;x<t.mates.length;x++){let m=t.mates[x];if(m<0)continue;Math.hypot(g[3*x]-f[3*m],g[3*x+1]-f[3*m+1],g[3*x+2]-f[3*m+2])>1e-4&&s("faceRegistration",l)}o=!0}let u=t.seamT.distanceTo(t.seamF);(!Number.isFinite(u)||(h===0?u>1e-6:u<=0))&&s("seam",l)}}o||s("missingRupture",e.dMax)}preset(e){let{visual:t,experiment:n}=e,r=t.camera,s=this.camera,a=fy[r].clone().normalize(),o=Et().fromArray(n.geometry.pF).lerp(Et().fromArray(n.geometry.pT),.54),l=r==="tibialCap"||r==="femoralCap";if(l&&e.frame.rupture){let h=r==="tibialCap"?2:1,{pos:d}=this.capture.read(h),u=this.skin.bands[h];o.set(0,0,0);for(let m of u.rim)o.add(Et().fromArray(d,m*3));o.multiplyScalar(1/u.rim.length);let f=Et(),g=Et(),x=Et();for(let m=0;m<u.rim.length;m+=2)g.fromArray(d,u.rim[m]*3).sub(o),x.fromArray(d,u.rim[m+1]*3).sub(o),f.add(g.cross(x));f.length()>1&&a.copy(f.normalize())}else r==="focus"||l?this.skin.path.point(e.experiment.sStar,o):(o.x+=1.4,o.y+=2);s.up.set(0,1,0),r==="proximal"&&s.up.set(1,0,0),s.position.copy(o).addScaledVector(a,480),s.lookAt(o);let c=ft.clamp((this.height/2-116)*this.span/(17*Math.min(this.width,this.height)),1,2.1);s.zoom=l?6.7:r==="focus"?c:1,r==="proximal"&&(s.zoom=.94),s.updateProjectionMatrix(),this.controls.target.copy(o),this.controls.update(),this.view=t.cameraRevision}ghost(e){let t=new mn,n=new pi({color:e.tint,transparent:!0,opacity:.125,depthWrite:!1,side:cn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),r=[n],s=()=>{t.removeFromParent();for(let o of r)o.dispose()};try{this.skin.pose(e);for(let o of e.frame.rupture?[1,2]:[0]){let l=this.capture.freeze(o);r.push(l);let c=this.savedSurface.clone();r.push(c),c.uniforms.snapshot.value=l.texture,c.uniforms.tint.value.set(e.tint);let h=new _t(this.skin.bands[o].geometry,c);h.frustumCulled=!1,h.renderOrder=15+e.id%3,t.add(h)}}catch(o){throw s(),o}let a=new _t(this.parts.get("tibia").geometry,n);return a.position.x=e.frame.d,a.renderOrder=13,t.add(a),this.scene.add(t),{group:t,dispose:s}}update(e,t){let{visual:n,frame:r,experiment:s,replay:a}=e,o=a?.d??r.d,l=Et().fromArray(s.geometry.pT);l.x+=o;let c=n.camera==="tibialCap"||n.camera==="femoralCap",h=n.showModel;this.parts.get("tibia").position.x=o;for(let[g,x]of this.parts){let m=g==="tibia"||g==="femur",p=g,M=h&&(m||!o&&n.selected.includes(p)),S=m?10:4;gy(x,M?m?n.bones:n.opacity[p]:0,S)}for(let[g,x]of this.ghosts)e.ghosts.some(m=>m.id===g)||(x.dispose(),this.ghosts.delete(g));for(let g of e.ghosts)this.ghosts.has(g.id)||this.ghosts.set(g.id,this.ghost(g)),this.ghosts.get(g.id).group.visible=h&&g.visible&&!c;this.skin.pose(e,n.stumps,a?t?.steps[a.index]:void 0,a?.ceiling),this.skin.group.visible=h,n.cameraRevision!==this.view&&this.preset(e);let d=qo(s,o,r.force),u=Et().fromArray(d.force),f=30/s.landmarks.Fpeak;for(let[g,x]of this.arrows.entries()){if(!(h&&n.vectors&&!a&&r.force>0&&(g<2||n.components))){x.group.visible=!1;continue}let p=Et();g===0?p.copy(u):g===1?p.x=d.anteriorBalance:p.setComponent(g-2,u.getComponent(g-2)),x.point(l,p.multiplyScalar(f))}}diagnostics(){let e=[];for(let[n,r]of this.parts)r.visible&&e.push(n);if(this.skin.group.visible){let n=["acl","acl_stump_femoral","acl_stump_tibial"];this.skin.meshes.forEach((r,s)=>{r.visible&&e.push(n[s])})}let t=this.skin.meshes[1].visible||this.skin.meshes[2].visible;return{visible:e,arrows:this.arrows.map(n=>n.length()),rendered:{tibiaX:this.parts.get("tibia").position.x,femurX:this.parts.get("femur").position.x,seamF:t?this.skin.seamF.toArray():null,seamT:t?this.skin.seamT.toArray():null}}}render(e,t){if(this.alive){if(this.skin.wrapMs=0,this.prepared||this.checkMotion(e.experiment),this.latest!==e.revision&&(this.update(e,t),this.latest=e.revision),!this.prepared){this.prepared=!0;let n=[...this.skin.group.children,...this.arrows.map(s=>s.group)],r=n.map(s=>s.visible);this.renderer.setScissor(0,0,1,1),this.renderer.setScissorTest(!0);try{for(let s of n)s.visible=!0;this.renderer.render(this.scene,this.camera)}finally{this.renderer.setScissorTest(!1),n.forEach((s,a)=>{s.visible=r[a]})}}if(this.renderer.render(this.scene,this.camera),this.glFailure)throw this.glFailure;this.overlay.draw(e,this.camera,this.skin.path,this.width,this.height)}}resize(){let e=this.width=Math.max(1,this.host.clientWidth),t=this.height=Math.max(1,this.host.clientHeight),n=this.span/2*Math.max(1,t/e),r=n*e/t;Object.assign(this.camera,{left:-r,right:r,top:n,bottom:-n}),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e,t,!1),this.controls.update()}dispose(){if(!this.alive)return;this.alive=!1,this.controls.removeEventListener("change",this.request),this.controls.dispose();for(let t of this.ghosts.values())t.dispose();this.ghosts.clear();for(let t of this.arrows)t.dispose();this.savedSurface.dispose(),this.capture.dispose(),this.skin.dispose(),this.overlay.dispose();for(let t of this.parts.values())t.geometry.dispose(),t.material.dispose();this.scene.clear();let e=this.renderer.domElement;e.removeEventListener("webglcontextlost",this.lost),e.removeEventListener("contextmenu",this.suppress),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}};var rh=`<svg aria-hidden="true" class="brand-mark" viewBox="0 0 36 36">
  <path fill="#134d73" d="M1 8Q1 1 8 1H28Q35 1 35 8V28Q35 35 28 35H8Q1 35 1 28Z"/>
  <path d="M4 12H9L16 27 25 8" fill="none" stroke="#69eee0" stroke-width="3.6" stroke-linejoin="round"/>
  <path d="M6 20H11L15 11 21 24 26 15H31" stroke="white" stroke-width="2.5" stroke-linejoin="round" fill="none"/>
</svg>`;function yy(i,e,t){return`<header class="topbar">
    <div class="brand">${rh}<b>${e.brand}</b></div>
    <div class="name"><b>${e.id}</b><span>${e.title}</span></div>
    <div class="seg modes" role="group" aria-label="${e.mode}">
      ${Be("literature",e.literature,"pulse")}<button data-act="fe" aria-disabled="${!i.replayAvailable}" data-tip="${Qc(i,e)}">${e.fe}</button>
    </div>
    <nav aria-label="${e.id}">${t?"":Be("home",e.home,"home","tool",e.home,!0)}
    ${Be("settings",e.settings,"settings","tool",e.settings,!0)}
    ${Be("help",e.help,"help","tool",e.help,!0)}
    ${Be("about",e.about,"about","tool",e.about,!0)}</nav>
  </header>`}function vy(i){let e=["oblique","anterior","posterior","medial","lateral","proximal","focus","femoralCap","tibialCap"];return`<div class="scene"><div class="viewport"></div>
    <div class="scene-tools">
      <div class="cluster">
        ${Be("layers",i.layers,"layers","tool",i.layersTip)}
        ${Be("compare",i.compare,"compare","tool",i.pinGroup)}
        ${Be("saveGhost",i.saveGhost,"ghost","tool",i.saveGhost,!0)}
      </div>
      <div class="cluster">
        ${Be("vectors",i.vectors,"vectors","tool",i.vectors,!0)}
        ${Be("landmarks",i.landmarks,"landmarks","tool",i.landmarks,!0)}
        <label class="view-select" data-tip="${$e(i.cameraHint)}">${Pt("camera")}
          <select data-camera aria-label="${i.view}">${e.map(t=>`<option value="${t}">${i[t]}</option>`).join("")}</select>${Pt("down")}
        </label>
        ${Be("resetView",i.resetView,"resetView","tool",i.resetView,!0)}
      </div>
    </div>
    <div class="spec-tags">
      <button class="specimen" data-act="about" data-tip="${$e(i.specimenTip)}"></button>
      <span class="sensitivity" data-tip="${$e(i.sensitivityTip)}" tabindex="0" hidden>${i.sensitivity}</span>
      <div class="stage" hidden></div>
    </div>
    <aside class="vectors" hidden>
      <div class="vector-title"><span class="long">${i.forceLegend} (N)</span><span class="brief">${i.forcesShort} (N)</span> ${Zt(i.forceLegend,i.vectorTip)}</div>
      ${["aclVector","pullVector","fx","fy","fz","transverse"].map((t,n)=>`<div class="v-row" data-vector="${n}" style="--vector:${ih[n]??"#456078"}"><i></i><span class="long">${i[t]}</span><span class="brief" aria-label="${$e(i[t])}">${i[t+"Short"]}</span><b></b></div>`).join("")}
    </aside>
    <div class="ghost-tags" role="group" aria-label="${i.visibleOverlays}"></div>
    <div class="hidden-model" hidden><p>${i.hiddenModel}</p>${Be("showModel",i.showModel,"show","primary")}</div>
    <div class="stump-views cluster" hidden>
      ${Be("camera:femoralCap",i.femoralCap,"","tool",i.ruptureTip,!1,i.femoralShort)}
      ${Be("camera:tibialCap",i.tibialCap,"","tool",i.ruptureTip,!1,i.tibialShort)}
      ${Be("camera:focus",i.bothStumps,"","tool",i.reviewConflict,!1,i.bothShort)}
    </div>
    <div class="legend" tabindex="0" data-tip="${$e(i.scaleTip)}">
      <span>${i.legend} (MPa)</span><b>0</b><i></i><b class="ceiling"></b>
    </div>
  </div>`}function _y(i){return`<div class="scene diagram">
    <div class="scene-tools">
      <b class="specimen">${Pt("pulse")} ${i.noModelTitle}</b>
      <div class="cluster">${Be("compare",i.compare,"compare","tool",i.pinGroup)}${Be("mode:anatomical",i.restoreAnatomy,"model","tool")}</div>
    </div>
    <div class="construction">
      <div class="diagram-title"><b>${i.tensionLine}</b><span class="sensitivity" hidden>${i.sensitivity}</span></div>
      <svg role="img" aria-label="${i.angle}" viewBox="0 0 450 215">
        <defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#b2c8d7"/></pattern></defs>
        <rect width="450" height="215" fill="url(#grid)"/>
        <g fill="none" stroke-linecap="round">
          <path class="at-rest" stroke="#657e94" stroke-dasharray="5 5" stroke-width="2"/>
          <path class="displaced" stroke="#006768" stroke-width="6"/>
          <path class="pull-axis" stroke="#b04b18" stroke-width="2.5"/>
        </g>
        <g fill="#173e57"><circle id="fixed" cx="45" cy="26" r="6"/><circle id="moving" r="6"/>
        <text x="24" y="19">${i.labelF}</text><text class="moving-label">${i.labelT}</text></g>
      </svg>
      <div class="dimensions"><span></span><span></span><span></span></div>
      <p>${i.noModelDetails}</p>
    </div>
  </div>`}var by=[["F","N","F"],["Sigma","MPa","σ"],["Eps","%","ε"],["D","%","D"],["L","mm","L"],["Delta","mm","ΔL"],["R","%","R"],["Remaining","%",""],["Kt","N/mm",""],["Kres","N/mm",""],["E","MPa",""],["Fail","mm",""]];function My(i){return`<div class="response">
    <section class="readings">
      <div class="section-title"><h2>${Pt("pulse")} ${i.live}</h2>
        <span class="direction"></span><button class="status" data-test="status"></button></div>
      <div class="values">
        ${by.map(([e,t,n],r)=>`<button class="metric ${r<4?"major":""}" data-tip="${$e(i["value"+e+"tip"])}" data-quantity="${e}">
          <span class="metric-name">${i["value"+e]} ${n?`<i>${n}</i>`:""}</span>
          <span class="metric-reading"><b></b> <small>${t}</small></span></button>`).join("")}
      </div>
      <div class="peak-summary">
        <span>${Pt("chart")}<strong></strong></span>
        <b class="highlight-peak"></b>
        <button class="observed" data-tip="${$e(i.peakTip)}"></button>
      </div>
      <div class="rupture-note" role="status" hidden></div>
      <div class="education"><span class="regime"></span><button class="teach-badge" data-tip="${$e(i.valueRemainingtip)}">${i.valueRemaining} ≈ f(1 − D) · ${i.teaching}</button></div>
      <div class="fe-summary" hidden>
        <div class="notice">${i.recordedHint}</div>
        <div class="values">${[i.valueDmm,i.valueF,i.stretchFE,i.stressFE].map((e,t)=>`<button class="metric major" data-tip="${$e([i.valueDmmTip,i.feTip,i.stretchFETip,i.stressFETip][t])}"><span class="metric-name">${e}</span>
        <span class="metric-reading"><b></b> ${["mm","N",i.one,"MPa"][t]}</span></button>`).join("")}</div>
        <p></p>
      </div>
    </section>
    ${Fd(i)}
  </div>`}function Sy(i,e){return`<section class="controls" aria-label="${e.plate}">
    <div class="transport">
      <div class="players">${Be("run",e.play,"play","primary")}${Be("reset",e.reset,"reset","secondary",e.resetTip)}</div>
      <div class="rate-group">${zs(i,e,"speed")}${zs(i,e,"recoilRate")}</div>
    </div>
    <div class="displacement">
      <div class="d-head">
        <label for="d-entry">${e.slider} <em>d</em></label>${Zt(e.slider,e.valueDmmTip+" "+e.sliderTip)}
        <span class="input-unit"><input id="d-entry" type="number" min="0" step="any" aria-label="${e.displacement}"><span>mm</span></span>
        <button class="bar-status" data-test="bar"></button>
      </div>
      <div class="track-row">
        <div class="strip">
          ${bi.map(t=>`<div class="segment ${t}"></div>`).join("")}
          <div class="history-trace"></div><div class="pointer"></div>
        </div>
        <input type="range" id="pull" aria-label="${e.slider}" min="0" step="any">
      </div>
      <div class="zone-key">
        ${bi.map((t,n)=>`<span tabindex="0" data-tip="${$e(e[t+"Tip"])}"><i class="${t}"></i>${[e.toeShort,e.linearShort,e.damageShort,e.softShort,e.rupturedShort][n]}</span>`).join("")}
      </div>
      <div class="steps" hidden></div>
    </div>
    <div class="param-tools">
      ${Be("parameters",e.parameters,"parameters","primary",e.parameterTip)}
      <button class="warning" data-act="parameters">${Pt("warning")}<span></span></button>
    </div>
  </section>`}function jd(i,e,t){return`${yy(i,e,t)}
    <div class="workspace">
      <main>${i.experiment.geometryMode==="anatomical"?vy(e):_y(e)}${My(e)}</main>
      ${Sy(i,e)}
    </div>
    <aside class="drawer" aria-labelledby="drawer-title" hidden>
      <div class="drawer-top"><h2 id="drawer-title"></h2>${Be("close",e.close,"close","square",e.close,!0)}</div>
      <div class="drawer-body"></div>
    </aside>
    <div class="tip" id="lab-tooltip" role="tooltip" hidden></div>`}var Kd=(i,e,t)=>{if(i.textContent===e)return;let n=i.textContent==="";Xe(i,e),!n&&!t.has(i)&&(i.classList.add("flash"),t.set(i,window.setTimeout(()=>{t.delete(i),i.classList.remove("flash")},220)))},sh=(i,e)=>{i.hidden===e&&(i.hidden=!e)},ll=class{constructor(e,t,n){this.root=e;this.t=t,this.anatomical=n,this.pull=Re(e,"#pull"),this.numeric=Re(e,"#d-entry"),this.strip=Re(e,".strip"),this.metrics=[...e.querySelectorAll("[data-quantity] b")],this.statusNodes=[Re(e,".status"),Re(e,".bar-status")]}flashing=new Map;dispose(){for(let e of this.flashing.values())window.clearTimeout(e);this.flashing.clear()}last;metrics;pull;numeric;strip;statusNodes;anatomical;t;lookup=new Map;find(e){return this.lookup.has(e)||this.lookup.set(e,Re(this.root,e)),this.lookup.get(e)}action(e){return this.find('[data-act="'+e+'"]')}settings(e){let{t,pull:n,numeric:r}=this,{experiment:s,replay:a}=e;this.root.classList.toggle("is-replay",!!a),this.root.classList.toggle("is-legacy",s.legacy);let o=!!a;if(er(this.action("fe"),o),er(this.action("literature"),!o),this.action("parameters").disabled=o,this.action("parameters").classList.toggle("legacy",s.legacy),this.action("run").disabled=o,this.find(".peak-summary").hidden=o,this.find(".education").hidden=o,Xe(this.find(".regime"),s.legacy?t.legacy:s.areaSource==="assumed"?t.assumedArea:""),this.find(".values").hidden=o,this.find(".fe-summary").hidden=!o,this.find(".zone-key").hidden=o,this.find(".steps").hidden=!o,this.find(".sensitivity").hidden=!s.sensitivity||o,this.anatomical){this.action("vectors").disabled=o,this.action("compare").disabled=o;let g=this.find(".specimen"),x=`${t.knee} · ${s.specimen}`;g.setAttribute("aria-label",x+" · "+t.mri);let m=document.createElement("span");m.textContent="· "+t.mri,g.replaceChildren(x,m),Xe(this.find(".ceiling"),Je(a?.ceiling??s.ceiling))}let l=this.find(".warning");l.hidden=o;let c=s.warnings.length,h=s.warnings[0];l.classList.toggle("clear",!c),l.innerHTML=Pt(c?"warning":"check")+"<span></span>";let d=c?Jo(h,s,t).split(" (")[0]+(c>1?` +${c-1}`:""):t.validInside;Xe(Re(l,"span"),d),ei(l,c?kd(s,t)+" "+t.referenceTip:t.validInside),n.max=String(a?a.steps-1:s.dMax),n.step=a?"1":"any",r.max=String(a?a.steps:s.dMax),r.min=a?"1":"0",r.step=a?"1":"any",r.setAttribute("aria-label",a?t.step:t.slider),n.setAttribute("aria-label",a?t.step:t.slider),n.setAttribute("aria-description",a?t.stepTip:t.sliderTip+" "+t.inc),this.find("label[for=d-entry]").textContent=a?t.step:t.slider+" d",ei(this.find(".d-head .hint"),a?t.stepTip:t.valueDmmTip+" "+t.sliderTip+" "+t.inc),Xe(this.find(".d-head .input-unit span"),a?"/ "+a.steps:"mm");let u=[0,s.dToe,s.dYield,s.dPeak,s.dFail,s.dMax],f=this.root.querySelectorAll(".zone-key span");this.strip.querySelectorAll(".segment").forEach((g,x)=>{let m=Math.max(0,u[x+1]-u[x]);g.style.width=100*m/s.dMax+"%",f[x].hidden=m===0,ei(f[x],`${t[bi[x]]} · ${Je(u[x])}–${Bt(u[x+1])}. ${t[bi[x]+"Tip"]}`)}),a&&Xe(this.find(".fe-summary p"),t.source+" · "+a.source)}readouts(e){let{frame:t,experiment:n,replay:r}=e,{t:s}=this,a=Wr(t,n,s),o=r?s.feBadge:a.label,l=r?s.feTip:a.tip;for(let f of this.statusNodes)Xe(f,o),ei(f,l),f.dataset.status=r?"replay":a.key,f.classList.toggle("latched",!r&&a.latched);this.root.classList.toggle("is-ruptured",a.latched&&!r);let c=this.find(".rupture-note");sh(c,a.latched&&!r),a.latched&&!r&&Xe(c,a.message);let h=this.find(".direction");if(r){let f=[r.d,r.force,r.meanStretch,r.meanStress];this.root.querySelectorAll(".fe-summary b").forEach((g,x)=>Kd(g,Je(f[x],x===2?4:2),this.flashing)),Xe(h,`${r.index+1}/${r.steps}`),Xe(this.find(".steps"),Bt(r.d)+" · "+Je(r.force)+" N");return}Xe(h,a.latched?"":t.zone==="Ruptured"?s.atLimit:t.d===0?t.D>0?s.retained:s.atRest:t.status==="damaged"?"":t.direction==="reloading"?s.reloading:t.direction==="unloading"?s.unloading:s.loadingStatus),[t.force,t.sigma,t.eps*100,t.D*100,t.L,t.deltaL,t.loadRatioPct,t.remaining*100,t.tangentStiffness,t.residualStiffness,n.landmarks.Eapp,n.dFail].forEach((f,g)=>Kd(this.metrics[g],Je(f,g===11?3:g>=8?1:2),this.flashing)),this.find(".peak-summary").hidden=a.latched,Xe(this.find(".peak-summary strong"),t.reachedPeak?s.peakReached:s.predict),Xe(this.find(".highlight-peak"),`${Je(n.landmarks.Fpeak)} N · ${Bt(n.dPeak)}`);let u=this.find(".observed");Xe(u,s.max+" "+Je(t.largestObservedForce,1)+" N"),ei(u,s.observed+" · "+s.peakTip),this.anatomical||this.diagram(n,t.d,t.L)}diagram(e,t,n){let{t:r}=this,s=e.pullAngleDeg*Math.PI/180,a=e.params.L0,o=Math.min(370/(e.dMax+a*Math.cos(s)),154/(a*Math.sin(s))),l=45+a*Math.cos(s)*o,c=26+a*Math.sin(s)*o,h=l+t*o,d=this.find(".construction"),u=(m,p)=>d.querySelector(m).setAttribute("d",p);u(".at-rest",`M45 26L${l} ${c}`),u(".displaced",`M45 26L${h} ${c}`),u(".pull-axis",`M${l} ${c}H${h+18}m-7 -4 7 4 -7 4`);let f=d.querySelector("#moving"),g=d.querySelector(".moving-label");f.setAttribute("cx",String(h)),f.setAttribute("cy",String(c)),g.setAttribute("x",String(h-9)),g.setAttribute("y",String(c+22));let x=[r.angle+" "+dt(e.pullAngleDeg,2)+"°","L₀ "+Bt(a),"L "+Bt(n)];d.querySelectorAll(".dimensions span").forEach((m,p)=>Xe(m,x[p]))}overlays(e){let{frame:t,experiment:n,visual:r,recoil:s,ghosts:a,replay:o}=e,{t:l}=this;if(!this.anatomical)return;if(this.last?.visual!==r||this.last?.frame.rupture!==t.rupture){let g=this.find("select[data-camera]");for(let x of g.options)x.hidden=x.disabled=x.value.endsWith("Cap")&&!t.rupture;g.value=r.camera;for(let x of["vectors","landmarks"])er(this.action(x),r[x]);this.find(".hidden-model").hidden=r.showModel,this.find(".stump-views").hidden=!t.rupture||!r.showModel;for(let x of["femoralCap","tibialCap","focus"])er(this.action("camera:"+x),x===r.camera)}let c=this.find(".stage"),h=!o&&t.D>0&&!t.state.ruptured,d=!!t.rupture;if(sh(c,!!o||h||d),o)Xe(c,l.feBadge);else if(h)Xe(c,t.zone==="Ruptured"?l.joined:l.tearing+" · "+l.approx);else if(d){let g=s.time<n.params.snapTime;(!this.last?.frame.rupture||this.last?.recoil.time===n.params.snapTime!=!g||this.last?.playback.recoilRate!==e.playback.recoilRate)&&(c.innerHTML=`<strong>× ${l.rupture}</strong> <b></b><span>${g&&e.playback.recoilRate<1?l.slow:l.approx}</span><span>${l.assumption}</span>`),Xe(Re(c,"b"),g?l.recoil+" "+Je(s.time,3)+" s":l.stageEnd)}let u=r.vectors&&r.showModel&&!o&&t.force>0;if(sh(this.find(".vectors"),u),u){let g=qo(n,t.d,t.force),x=[t.force,g.anteriorBalance,...g.force,g.transverseMagnitude];this.root.querySelectorAll(".v-row").forEach((m,p)=>{m.hidden=p>1&&!r.components,m.hidden||Xe(Re(m,"b"),(p>=1&&p<5&&x[p]>.005?"+":"")+Je(x[p],1))})}this.action("saveGhost").disabled=a.length===3||!!o;let f=this.find(".ghost-tags");a!==this.last?.ghosts&&(f.innerHTML=a.map(g=>`<div style="--tint:${g.tint}">
        ${Be("toggleGhost:"+g.id,`${l.ghost} ${g.id} · ${Bt(g.frame.d)}`,g.visible?"show":"hide","",l.ghostTip,!1,String(g.id))}
        ${Be("removeGhost:"+g.id,l.remove,"close","",l.remove,!0)}</div>`).join("")),f.hidden=!a.length||r.camera.endsWith("Cap")||!r.showModel}draw(e,t=!1){let{frame:n,experiment:r,replay:s,playback:a,recoil:o,visual:l}=e,{t:c,pull:h,numeric:d}=this,u=this.last;if((!u||r!==u.experiment||!!s!=!!u.replay)&&this.settings(e),!u||u.frame!==n||u.replay!==s||r!==u.experiment){this.readouts(e);let p=s?.index??n.d,M=s?s.steps-1:r.dMax;h.valueAsNumber!==p&&(h.value=String(p));let S=s?String(s.index+1):dt(p,4);if(!t&&d.value!==S&&(d.value=S),h.setAttribute("aria-valuetext",s?`${s.index+1} · ${Bt(s.d)}`:Bt(n.d)+" · "+c[n.status]+(n.zone==="Ruptured"&&!n.rupture?" · "+c.noLatch:"")),this.strip.style.setProperty("--pos",100*p/M+"%"),this.strip.classList.toggle("dashed",Qi(e)),Qi(e)){let b=Br(r.params.L0*n.state.epsMax,r.geometry);this.strip.style.setProperty("--maximum",100*b/r.dMax+"%")}}this.overlays(e);let f=a.playing||o.running,g=this.action("run"),x=!!n.rupture&&o.time===r.params.snapTime,m=f?c.pause:x?c.replayRecoil:n.rupture?c.resume:c.play;if(g.getAttribute("aria-label")!==m&&(g.innerHTML=Pt(f?"pause":"play")+"<span>"+m+"</span>",g.setAttribute("aria-label",m)),g.disabled=!!s,g.classList.toggle("replay-recoil",x),ei(g,x?c.replayRecoilTip:n.rupture?c.rateTip:c.speedTip),!u||u.playback.speed!==a.speed||u.playback.recoilRate!==a.recoilRate||!!s!=!!u.replay)for(let p of this.root.querySelectorAll("select[data-rate]")){let M=String(a[p.dataset.rate]);[...p.options].some(S=>S.value===M)||p.add(new Option(M+(p.dataset.rate==="speed"?" mm/s":"×"),M)),p.value=M,p.disabled=!!s}this.root.dataset.revision=String(e.revision),this.root.dataset.chart=s?"replay":l.chart,this.last=e}};var wy=["vectors","components","showModel","landmarks"],cl=class{constructor(e,t,n,r,s){this.root=e;this.store=t;this.bundle=n;this.options=r;this.events=s;let a=t.get(),o=n.text;if(e.innerHTML=jd(a,o,!!r.hideHome),this.display=new ll(e,o,!!n.data),this.chart=new Zo(e,o,()=>{this.renderDirty=!0,s.redraw()}),this.panels=new jo(e,t,n,this.ctrl,l=>s.apply({type:"parameters",values:l}),s.mode),this.tip=Re(e,".tip"),this.bind(),n.data)try{this.viewport=new ol(Re(e,".viewport"),n.data,a.experiment,o,s.redraw,s.fail)}catch(l){throw this.dispose(),l}}display;chart;panels;viewport;ctrl=new AbortController;tip;target;last;renderDirty=!0;uiMs=0;chartMs=0;numericDirty=!1;dragging=!1;action(e){let{store:t,panels:n,events:{apply:r,mode:s},bundle:{text:a}}=this,[o,l]=e.split(":"),c=t.get();if(Ko.includes(o)){n.toggle(o);return}switch(o){case"close":return n.close();case"apply":return n.submit();case"home":return this.options.onNavigateHome?this.options.onNavigateHome():n.toggle("overview");case"mode":return s(l);case"fe":case"literature":if(o==="fe"&&!c.replayAvailable){this.describe(Re(this.root,"[data-act=fe]"));return}return r({type:"replay",enabled:o==="fe"});case"run":return r({type:c.playback.playing||c.recoil.running?"pause":"play"});case"defaults":case"clearGhosts":case"clearResult":case"clearPrevious":case"saveGhost":case"reset":case"resetView":case"saveResult":return r({type:o});case"chart":return r({type:"chart",tab:l});case"camera":return r({type:"camera",view:l});case"vectors":case"landmarks":case"showModel":return r({type:"visual",option:o,enabled:!c.visual[o]});case"all":case"none":return r({type:"layer",target:"all",enabled:o==="all"});case"bones":return r({type:"opacity",target:"bones",value:Number(l)/100});case"removeGhost":return r({type:"removeGhost",id:Number(l)});case"toggleGhost":{let h=c.ghosts.find(d=>d.id===Number(l));return h?r({type:"showGhost",id:h.id,visible:!h.visible}):void 0}default:this.events.say(a.invalid)}}step(e){let{apply:t}=this.events,n=this.store.get(),r=n.replay;return t(r?{type:"step",index:Math.max(0,Math.min(r.steps-1,r.index+Math.sign(e)))}:{type:"displacement",mm:Math.max(0,Math.min(n.experiment.dMax,Number((n.frame.d+e).toFixed(9))))})}submit(){let{numeric:e}=this.display,{apply:t}=this.events;if(!this.numericDirty)return;this.numericDirty=!1;let n=e.valueAsNumber;this.store.get().replay?t({type:"step",index:n-1}):t({type:"displacement",mm:n});let r=this.store.get();e.value=r.replay?String(r.replay.index+1):dt(r.frame.d,4)}rangeInput(e){let{apply:t}=this.events,{pull:n,numeric:r}=this.display;if(e===r){this.numericDirty=!0;return}if(e===n){let{replay:s,experiment:a}=this.store.get(),o=e.valueAsNumber;t(s?{type:"step",index:o}:{type:"displacement",mm:Math.max(0,Math.min(o,a.dMax))});return}if(e.dataset.opacity){let s=e.dataset.opacity;t({type:"opacity",target:s,value:e.valueAsNumber/100})}e.dataset.slider&&(Re(this.root,"#v-"+e.dataset.slider).value=e.value)}change(e){let{apply:t}=this.events,{dataset:n}=e;if(e===this.display.numeric)return this.submit();if(n.slider)return this.panels.submit();if(n.camera!==void 0)return t({type:"camera",view:e.value});if(n.rate==="speed")return t({type:"speed",mmPerSecond:Number(e.value)});if(n.rate==="recoilRate")return t({type:"recoilRate",rate:Number(e.value)});if(n.check){let[r,s]=n.check.split(":"),a=e.checked,o=!0;(r==="legacy"||r==="replay")&&(o=t({type:r,enabled:a})),(r==="layer"||r==="group")&&(o=t({type:"layer",target:s,enabled:a})),wy.includes(r)&&(o=t({type:"visual",option:r,enabled:a})),o||(e.checked=!a)}}hide=()=>{this.tip.hidden=!0,this.target=void 0};at(e,t,n,r){this.target=e,Xe(this.tip,t),Id(this.root,this.tip,n,r)}describe(e){let t=e.dataset.tip;if(!t)return;let n=e.getBoundingClientRect();this.at(e,t,n.left+n.width/2,n.top)}hover(e){let t=e.target,n=t.closest("[data-tip]");if(n&&n!==this.display.pull){n!==this.target&&this.describe(n);return}let r=this.store.get();if(t===this.display.pull&&!r.replay){let s=Re(this.root,".strip").getBoundingClientRect(),a=(e.clientX-s.left)/s.width,o=r.experiment,l=Math.min(1,Math.max(0,a))*o.dMax,c=ji(o,l,r.frame),h=Wr(c,o,this.bundle.text).label;return this.at(t,`${Bt(l)} · ${Je(c.force)} N · ${h}`,e.clientX,s.y-5)}if(this.chart.holder.contains(t)&&!r.replay){let s=this.chart.read(e.clientX,r);if(s)return this.at(t,s,e.clientX,e.clientY-7)}this.hide()}bind(){let{ctrl:e,root:t,display:{pull:n,numeric:r}}=this;St(e,t,"click",s=>{let a=s.target,o=a.closest("[data-act]");if(o)this.hide(),this.action(o.dataset.act);else{let l=a.closest("[data-tip]");l&&this.describe(l)}}),St(e,t,"input",s=>this.rangeInput(s.target)),St(e,t,"change",s=>this.change(s.target)),St(e,t,"keydown",s=>{let a=s.target;if(s.key==="Escape")if(s.stopPropagation(),this.hide(),a===r){this.numericDirty=!1;let o=this.store.get();a.value=o.replay?String(o.replay.index+1):dt(o.frame.d,4)}else this.panels.close();if(s.key==="Enter"&&a===r&&(s.preventDefault(),this.submit()),!(a!==n&&a!==r)&&["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(s.key)){if(a===r&&["ArrowLeft","ArrowRight"].includes(s.key))return;s.preventDefault(),s.stopPropagation();let o=s.key==="ArrowRight"||s.key==="ArrowUp"?1:-1;if(this.step(o*(s.shiftKey?1:s.altKey?.01:.1)),a===r){let l=this.store.get();a.value=l.replay?String(l.replay.index+1):dt(l.frame.d,4),this.numericDirty=!1}}}),St(e,t,"pointerdown",s=>{this.hide(),this.dragging=s.target===n}),St(e,t,"pointerup",()=>{this.dragging=!1,this.hide()}),St(e,t,"pointercancel",()=>{this.dragging=!1,this.hide()}),St(e,t,"pointermove",s=>{s.pointerType!=="touch"&&(!s.buttons||this.dragging)&&this.hover(s)}),St(e,t,"pointerleave",this.hide),St(e,this.panels.inner,"scroll",this.hide),St(e,Re(t,".workspace"),"scroll",this.hide),St(e,t,"focusin",s=>{let a=s.target;a.matches(":focus-visible")&&(a===n?this.describe(Re(t,".bar-status")):this.describe(a))}),St(e,t,"focusout",this.hide)}render(){let e=this.store.get(),t=performance.now();if(this.uiMs=this.chartMs=0,this.last!==e||this.renderDirty){this.last?.experimentId!==e.experimentId&&(this.numericDirty=!1),this.display.draw(e,this.numericDirty),this.panels.update(e);let n=performance.now();this.uiMs=n-t,this.chart.draw(e,this.bundle.dataset,this.renderDirty),this.chartMs=performance.now()-n,this.target&&(!this.target.isConnected||this.target.closest("[hidden]"))&&this.hide(),this.target?.dataset.tip&&Xe(this.tip,this.target.dataset.tip),this.renderDirty=!1,this.last=e}return this.viewport?.render(e,this.bundle.dataset),e}resize(){this.renderDirty=!0,this.hide(),this.viewport?.resize()}dispose(){this.ctrl.abort(),this.chart.dispose(),this.display.dispose(),this.viewport?.dispose(),this.root.replaceChildren()}};var ul=Object.keys(Kt),Ty=["oblique","anterior","posterior","medial","lateral","proximal","focus","femoralCap","tibialCap"],Ey=["#007F91","#A053C6","#D5672B"];function Jd(){return{camera:"oblique",cameraRevision:0,selected:[],vectors:!1,components:!1,stumps:"both",bones:.35,showModel:!0,landmarks:!0,chart:"force",opacity:Object.fromEntries(ul.map(i=>[i,1]))}}function hl(i){return i.camera.endsWith("Cap")?{...i,stumps:"both",camera:"oblique",cameraRevision:i.cameraRevision+1}:{...i,stumps:"both"}}function $s(i){let e=ji(i,0);return{experiment:i,frame:e,recoil:Ki(i,e,0)}}function Qd(i){return{experiment:i.experiment,frame:i.frame,recoil:{...i.recoil,running:!1}}}function qr(i){return typeof i!="boolean"&&Mt("enabled","true | false",i),i}function nr(i,e,t){return t.includes(e)||Mt(i,t.join(" | "),e),e}function ep(i){i.experiment.geometryMode!=="anatomical"&&Mt("geometryMode","anatomical",i.experiment.geometryMode)}function tp(i){return Object.fromEntries(Jn.filter(e=>e!=="L0"||i.geometryMode==="no-model").map(e=>[e,i.params[e]]))}var dl=class{constructor(e,t,n=null,r){this.inputs=e;this.dataset=t;this.state=Qn({...$s(Gr(e)),revision:r?r.revision+1:0,experimentId:(r?.experimentId??0)+1,visual:Jd(),ghosts:[],previous:null,comparison:r?.comparison??null,playback:{playing:!1,speed:r?.playback.speed??2,recoilRate:r?.playback.recoilRate??.25},replay:null,replayAvailable:!!t,replayReason:n})}state;extended={};ghostId=0;listeners=new Set;pending=[];delivering=!1;get=()=>this.state;subscribe=e=>(this.listeners.add(e),()=>{this.listeners.delete(e)});clear(){this.listeners.clear(),this.pending=[]}commit(e){if(this.state=Qn({...this.state,...e,revision:this.state.revision+1}),this.pending.push(this.state),!this.delivering){this.delivering=!0;try{for(;this.pending.length;){let t=this.pending.shift();for(let n of this.listeners)n(t)}}finally{this.delivering=!1}}}replace(e,t,n){let r=$s(Gr(e));this.inputs=e,this.dataset=t,this.extended={},this.commit({...r,experimentId:this.state.experimentId+1,previous:null,ghosts:[],visual:Jd(),playback:{...this.state.playback,playing:!1},replay:null,replayAvailable:!!t,replayReason:n})}setExperiment(e,t=!0){let n=this.state;this.commit({...$s(e),previous:t?n.experiment:null,experimentId:n.experimentId+1,playback:{...n.playback,playing:!1},visual:hl(n.visual)})}step(e,t){let{frame:n,experiment:r,recoil:s,playback:a}=this.state,o=ji(r,e,n);this.commit({frame:o,recoil:!n.rupture&&o.rupture?Ki(r,o,0):s,playback:{...a,playing:t&&e<r.dMax&&!o.rupture}})}dispatch=e=>{let t=this.state,{experiment:n,visual:r,playback:s,recoil:a,replay:o}=t;if(!e||typeof e.type!="string")return Mt("action","LabAction",e);if(o&&!["reset","pause","replay","step","camera","visual","layer","opacity","resetView"].includes(e.type))return Mt("mode","Literature",e.type);let l=c=>{ep(t),this.commit({visual:{...r,...c}})};switch(e.type){case"displacement":return this.step(e.mm,!1);case"parameters":{vd(e.values,e.units,n);let c=Gr(this.inputs,{...tp(n),...e.values},n.legacy);Object.keys(e.values).some(h=>c.params[h]!==n.params[h])&&this.setExperiment(c);return}case"defaults":return this.setExperiment(Gr(this.inputs));case"legacy":{if(qr(e.enabled)===n.legacy)return;let c=Gr(this.inputs,{...tp(n),...e.enabled?{}:this.extended},e.enabled);return e.enabled&&(this.extended={ry:n.params.ry,deltaEpsS:n.params.deltaEpsS}),this.setExperiment(c)}case"play":return t.frame.rupture?this.commit({recoil:a.time===n.params.snapTime?Ki(n,t.frame,0):{...a,running:!0}}):t.frame.d>=n.dMax?void 0:this.commit({playback:{...s,playing:!0}});case"pause":return this.commit({playback:{...s,playing:!1},recoil:{...a,running:!1}});case"speed":return this.commit({playback:{...s,speed:Zi("mm/s",e.mmPerSecond,.1,20)}});case"recoilRate":return this.commit({playback:{...s,recoilRate:Zi("rate",e.rate,.05,1)}});case"recoil":t.frame.rupture&&a.time<n.params.snapTime&&this.commit({recoil:{...a,running:qr(e.running)}});return;case"reset":return o?this.commit({replay:this.dataset.summary[0]}):this.commit({...$s(n),experimentId:t.experimentId+1,playback:{...s,playing:!1},visual:hl(r)});case"resetView":return l({camera:"oblique",cameraRevision:r.cameraRevision+1,stumps:"both",showModel:!0});case"camera":return nr("camera",e.view,Ty),(e.view==="femoralCap"||e.view==="tibialCap")&&!t.frame.rupture?Mt("camera","rupture",e.view):l({camera:e.view,cameraRevision:r.cameraRevision+1,stumps:e.view==="femoralCap"?"femoral":e.view==="tibialCap"?"tibial":"both"});case"visual":return nr("visual",e.option,["vectors","components","landmarks","showModel"]),o&&(e.option==="vectors"||e.option==="components")?Mt("mode","Literature",e.option):l({[e.option]:qr(e.enabled)});case"opacity":{let c=Zi("opacity",e.value,0,1);return l(e.target==="bones"?{bones:c}:{opacity:{...r.opacity,[nr("target",e.target,ul)]:c}})}case"layer":{nr("layer",e.target,["all",...ul,...Object.values(Kt)]);let c=new Set(r.selected);for(let h of ul)(e.target==="all"||e.target===h||e.target===Kt[h])&&(qr(e.enabled)?c.add(h):c.delete(h));return l({selected:[...c]})}case"chart":return nr("chart",e.tab,["force","stress","local"]),this.commit({visual:{...r,chart:e.tab}});case"stumps":return nr("stumps",e.show,["both","femoral","tibial"]),l({...hl(r),stumps:e.show});case"saveGhost":{ep(t);let c=Ey.find(h=>!t.ghosts.some(d=>d.tint===h));return c?this.commit({ghosts:[...t.ghosts,{...Qd(t),visible:!0,tint:c,id:++this.ghostId}]}):Mt("ghosts","≤ 3",4)}case"removeGhost":case"showGhost":return nr("id",e.id,t.ghosts.map(c=>c.id)),this.commit({ghosts:e.type==="removeGhost"?t.ghosts.filter(c=>c.id!==e.id):t.ghosts.map(c=>c.id===e.id?{...c,visible:qr(e.visible)}:c)});case"clearGhosts":return this.commit({ghosts:[]});case"saveResult":return this.commit({comparison:Qd(t)});case"clearResult":return this.commit({comparison:null});case"clearPrevious":return this.commit({previous:null});case"replay":return qr(e.enabled)===!!o?void 0:this.dataset?this.commit({...$s(n),experimentId:t.experimentId+1,replay:e.enabled?this.dataset.summary[0]:null,playback:{...s,playing:!1},previous:null,ghosts:[],visual:{...hl(r),vectors:!1,components:!1}}):Mt("replay","vbl-fe/1",t.replayReason);case"step":return!o||!Number.isInteger(e.index)||!this.dataset?.summary[e.index]?Mt("step.index",`[0, ${(o?.steps??0)-1}]`,e.index):this.commit({replay:this.dataset.summary[e.index]});default:return Mt("action","LabAction",e.type)}};tick(e){if(!Number.isFinite(e)||e<=0)return;let{playback:t,frame:n,experiment:r,recoil:s}=this.state;s.running?this.commit({recoil:Ki(r,n,s.time+e*t.recoilRate)}):t.playing&&this.step(Math.min(r.dMax,n.d+t.speed*e),!0)}};var np=`/* Scoped to a single lab's shadow root. The host sets width and height. */
:host{display:block;contain:layout paint;color-scheme:light}
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
.lab{
  --ink:#153650;--muted:#496177;--blue:#1f4e79;--deep:#103854;--teal:#006967;--pale:#e6f5f3;--line:#d5e0e8;
  --panel:#f4f8fb;--card:0 2px 6px #24445b0a,0 8px 28px #16384d0d;
  --head:60px;--deck:122px;--gap:14px;--rad:14px;
  font:14px/1.35 "Segoe UI",system-ui,Arial,sans-serif;
  font-variant-numeric:tabular-nums lining-nums;letter-spacing:normal;
  color:var(--ink);background:#edf3f7;isolation:isolate;
  text-align:left;direction:ltr;
  display:grid;grid-template-rows:minmax(0,1fr) auto;width:100%;height:100%;position:relative;
  container:lab/size
}
.body,.studio{position:relative;min-height:0;min-width:0}
.studio{position:absolute;inset:0;display:grid;grid-template-rows:var(--head) minmax(0,1fr)}
h1,h2,h3,b,strong{color:inherit;font-weight:650;margin:0}
h1{font-size:22px}h2{display:flex;align-items:center;gap:8px;font-size:18px;letter-spacing:-.35px}h3{font-size:16px}
p{margin:0}small{font-size:14px;color:var(--muted)}
em,i{font-style:normal}svg{display:block}button,select,input,output{font:inherit;color:inherit;accent-color:var(--teal);margin:0}
button,select,input[type=checkbox],input[type=range]{cursor:pointer;-webkit-tap-highlight-color:transparent}
button{
  border:0;padding:0;background:none;line-height:1.24;display:inline-flex;align-items:center;
  text-align:inherit;justify-content:center;gap:7px;min-width:0;font-weight:600;
  border-radius:8px;transition:color .15s,background .15s,box-shadow .15s,border-color .15s
}
button:not(:disabled):hover{background-color:#e8f1f7;color:var(--blue)}
:focus-visible{outline:3px solid #176996;outline-offset:2px;z-index:4}
button[aria-disabled=true],:disabled{cursor:not-allowed!important;color:#58697a!important;background-color:#eef2f5!important}
button[aria-pressed=true]{background-color:var(--pale);color:var(--teal)}
button:active:not(:disabled){box-shadow:inset 0 1px 4px #15345622}
.icon{width:19px;height:19px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
button.primary,button.secondary{padding:0 14px;border:1px solid var(--line);height:38px;background:white}
button.primary{background:var(--blue);color:white;border-color:transparent;box-shadow:0 2px 4px #193e6215}
button.primary:not(:disabled):hover{color:white;background:#163f65}
.tool,.square,.view-select{min-width:34px;min-height:34px;padding:0 8px;border-radius:7px}
.tool:not(:has(span)),.square{padding:0;flex:none}
.hint{border:1.5px solid #6c899b;border-radius:100px;width:17px;height:17px;flex:none;color:#405c72;font:700 14px/1 Georgia,serif}
[data-tip]{cursor:help}button[data-act],[data-act] [data-tip]{cursor:pointer}
.seg{background:#edf3f7;display:flex;align-items:center;border:1px solid #d9e5ed;border-radius:10px;padding:3px;gap:3px}
.seg button{flex:auto;padding:7px 13px;white-space:nowrap}
.seg button[aria-pressed=true],.seg button:hover{background:white;box-shadow:0 1px 4px #16395724;color:var(--teal)}
.topbar{
  display:flex;align-items:center;gap:18px;padding:0 20px;background:white;border-bottom:1px solid var(--line);z-index:2
}
.brand,.name,nav,.row,.range-row,.subrow,.switch-row,.scene-tools,.cluster,.legend,.section-title,.peak-summary,.d-head,.players,.rate-group,.rate,footer,.drawer-top,.subhead,.drawer-actions,.compare-grid,.ghost-tags,.dimensions,.diagram-title,.vector-title{display:flex;align-items:center;gap:8px}
.brand{color:#163e61;letter-spacing:-1px;font-size:23px}
.brand b{font-weight:780}.brand-mark{width:34px;height:34px}
.name{border-left:1px solid #cddbe4;padding-left:18px;gap:11px}
.name b{font-size:14px;color:var(--teal);letter-spacing:.45px}
.name span{font-size:19px;font-weight:650;letter-spacing:-.4px}
.modes{margin-left:auto}
nav{padding-left:15px;border-left:1px solid var(--line);gap:5px}
.topbar .icon{width:20px;height:20px}
.workspace{display:grid;grid-template-rows:minmax(485px,1fr) auto;gap:var(--gap);overflow:auto;min-width:0;padding:var(--gap) var(--gap) 0;overscroll-behavior:contain}
main{display:grid;grid-template-columns:minmax(0,55fr) minmax(492px,45fr);gap:var(--gap);min-height:0}
.scene,.readings,.plots,.controls{background-color:white;border:1px solid #d6e1e8;border-radius:var(--rad);box-shadow:var(--card);min-width:0}
.scene{border-color:#cbd8df;isolation:isolate;container:scene/inline-size}
.viewport{position:absolute;inset:0}
.scene-tools{position:absolute;top:13px;left:13px;right:13px;justify-content:space-between;pointer-events:none}
.cluster,.specimen,.legend,.ghost-tags>div,.vectors,.stage,.sensitivity{
  box-shadow:0 2px 6px #143b580a,0 5px 14px #1936510d;border:1px solid #d7e1e7d9;
  background:rgba(255,255,255,.95);border-radius:10px;pointer-events:auto
}
.cluster{gap:3px;padding:3px;white-space:nowrap}
.cluster .tool+.tool:not(:has(span)){position:relative}
.view-select{position:relative;display:flex;align-items:center;padding:0 0 0 9px;border-left:1px solid var(--line);border-radius:0}
.view-select .i-down{pointer-events:none;position:absolute;right:6px;width:16px;height:16px;color:var(--muted)}
.view-select .i-camera{display:none}
.view-select select{height:32px;padding:0 24px 0 0;appearance:none;background:transparent;font-weight:600;border:none}
.spec-tags{position:absolute;left:14px;top:64px;display:flex;align-items:flex-start;flex-direction:column;gap:5px;pointer-events:none;max-width:75%}
.specimen{padding:5px 10px;background:#f8fbfdeb;display:inline-flex;gap:6px;align-items:center;color:#284861}
.sensitivity,.stage{display:flex;align-items:center;gap:5px;width:max-content;max-width:100%;padding:4px 9px;border-radius:8px;font-weight:600}
.stage{font-weight:500;flex-wrap:wrap;max-width:fit-content}
.stage strong{color:#853417}.stage span{padding-left:7px;border-left:1px solid #99afbe}
.sensitivity{background:#e5f6f4;color:#006463;border-color:#9fcfcd}
.ghost-tags{position:absolute;bottom:65px;left:115px;right:10px;justify-content:center;flex-wrap:wrap;gap:4px;pointer-events:none}
.ghost-tags>div{border-left:4px solid var(--tint);display:flex;align-items:center;border-radius:7px;pointer-events:auto}
.ghost-tags button{font-weight:600;font-size:14px;height:30px;padding:0 4px;gap:3px}
.ghost-tags .icon{width:16px;height:16px}
.legend{position:absolute;bottom:14px;right:14px;padding:8px 12px;gap:10px}
.legend span{font-weight:600}
.legend i{display:block;width:clamp(80px,23cqw,192px);height:11px;border-radius:12px;box-shadow:inset 0 0 0 1px #0001;
  background:linear-gradient(90deg,#0d0887,#41049d,#6a00a8,#8f0da4,#b12a90,#cc4778,#e16462,#f2844b,#fca636,#fcce25,#f0f921)}
.vectors{position:absolute;right:14px;top:64px;padding:7px 10px;pointer-events:auto}
.vector-title{margin-bottom:5px;font-weight:650;justify-content:space-between}
.vectors .v-row{display:grid;grid-template-columns:8px 1fr auto;gap:6px;align-items:center;color:var(--muted);line-height:1.36}
.v-row i{width:8px;height:8px;background:var(--vector);border-radius:50%}
.v-row b{color:var(--vector);margin-left:4px;text-align:right}
.stump-views{position:absolute;bottom:65px;left:50%;transform:translateX(-50%)}
.stump-views button{min-height:30px}
.is-ruptured .ghost-tags{bottom:108px}
.is-ruptured .stage{max-width:300px}
.is-ruptured .stage>span{border:none;padding-left:0}
.is-ruptured .stage>b{font-weight:600}
.is-ruptured .stage>span:first-of-type{flex-basis:100%}
@container scene (width < 620px){.is-ruptured .stage{width:min(205px,100%);line-height:1.1}}
.hidden-model{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;font-size:16px;width:70%}
.hidden-model p{margin-bottom:12px}
.diagram{display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#e5eef5,#f4f9fb)}
.construction{width:min(90%,520px);padding:16px 18px;border-radius:14px;background:white;box-shadow:var(--card);margin-top:40px}
.construction svg{width:100%;height:clamp(150px,28vh,240px);margin:10px auto;font-size:16px}
.diagram-title,.dimensions{justify-content:space-between;color:var(--teal);font-size:16px;font-weight:600}
.dimensions{padding:8px 0;border-top:1px solid var(--line);color:var(--blue)}
.construction p{color:var(--muted)}
.response{display:grid;grid-template-rows:auto minmax(0,1fr);min-height:0;gap:var(--gap);container:response/inline-size}
.readings{padding:14px 16px 11px}
.section-title{margin-bottom:11px;min-height:27px}
.section-title h2{flex:none}
.section-title .icon{color:var(--teal);width:21px;height:21px;stroke-width:2.1}
.direction{color:var(--muted);margin-left:auto;white-space:nowrap}
.status,.bar-status{font-weight:650;gap:6px;padding:5px 10px;color:#16476d;background:#eef5fa;border-radius:100px}
.status::before,.bar-status::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--dot,#28628c);flex:none}
[data-status=Toe]{--dot:#2977a0;background:#e8f5fc}
[data-status=Linear]{--dot:#008b66;color:#00674d;background:#def6ec}
[data-status=ProgressiveFailure],[data-status=damaged]{--dot:#b66b00;background:#fff0cf;color:#7a4800}
[data-status=damaged]{border:1px dashed #9c6200}
[data-status=Softening]{--dot:#c35411;background:#fff0e9;color:#933e0d}
[data-status=Ruptured]{--dot:#666;background:#e9ecee;color:#374353}
.latched::before{content:"×";width:auto;height:auto;font-size:17px;line-height:14px;background:none}
.values{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px 4px}
.metric{display:flex;flex-direction:column;border-radius:8px;gap:2px;text-align:left;align-items:start;padding:2px 8px;line-height:1.24;font-weight:500;white-space:nowrap}
.metric-name{color:var(--muted)}.metric i{font-weight:650;color:#466079}
.metric-reading{display:flex;align-items:baseline;gap:4px}
.metric-reading b.flash{animation:pulse-value .2s ease-out}
@keyframes pulse-value{from{color:#00615e;background-color:#d2f2ee}to{background-color:transparent}}
.metric-reading b{font-weight:650;font-size:16px;letter-spacing:-.28px}
.metric-reading small{font-weight:400}
.metric.major{padding:9px 8px;background:#f0f5f9}
.metric.major:first-child{background:var(--pale);color:var(--teal)}
.metric.major:first-child .metric-name,.metric.major:first-child small,.metric.major:first-child i{color:var(--teal)}
.metric.major:hover{background:#e3f0f8}
.metric.major b{font-size:clamp(20px,4.2cqw,27px);letter-spacing:-.65px;line-height:1.08}
.peak-summary{border-top:1px solid var(--line);padding:10px 4px 0;margin-top:9px;gap:8px;font-size:14px;white-space:nowrap}
.peak-summary span:first-child{display:flex;align-items:center;gap:6px;color:var(--teal)}
.peak-summary .icon{width:16px;height:16px}
.observed{margin-left:auto;color:var(--muted)}
.rupture-note{padding:5px 9px;border-radius:8px;margin:5px 0 0;background:#f2f2f3;color:#3b4554;font-weight:550}
.education{display:flex;align-items:center;justify-content:space-between;margin-top:5px;gap:3px;line-height:1.1}
.teach-badge,.regime{font-size:14px;font-weight:550;color:#30566d;background:#eef4f8;padding:3px 7px;border-radius:6px}
.regime{color:#00615d;background:#e7f5f3}.regime:empty{padding:0}
.observed{font-weight:500}
.observed:after{content:"i";border:1px solid #6c899b;border-radius:50%;width:17px;height:17px;display:inline-flex;align-items:center;justify-content:center;font:700 14px Georgia}
@container response (width < 440px){.education{flex-wrap:wrap}.teach-badge{text-align:left}}
.fe-summary p,.fe-summary .values{margin-top:10px}
.plots{display:flex;flex-direction:column;min-height:0;padding:12px 16px 10px}
.tabbar{display:flex;align-items:stretch;border-bottom:1px solid var(--line);flex:none}
.tabbar button{padding:3px 7px 10px;color:var(--muted);font-weight:550;position:relative;flex:auto;white-space:nowrap;border-radius:6px 6px 0 0}
.tabbar button[aria-pressed=true]{color:var(--teal);background:white;font-weight:650}
.tabbar button[aria-pressed=true]::after{content:"";position:absolute;bottom:-1px;left:3px;right:3px;height:3px;border-radius:4px;background:var(--teal)}
.fe-head{font-size:16px;font-weight:650}
.graph{flex:auto;position:relative;min-height:0;cursor:crosshair;margin:6px 0 0}
.plot{width:100%;height:100%;position:absolute;inset:0;overflow:visible;pointer-events:none}
.plot text{font:14px "Segoe UI",Arial,sans-serif;fill:#475f74}
.plot .axis{font-weight:600;fill:#2d4f67}
.plot path{stroke-linejoin:round;stroke-linecap:round}
.plot path:not([fill]){fill:none}
.plot .grid{stroke:#aabccc;opacity:.42;stroke-width:1;stroke-dasharray:2 3}
.plot .envelope{stroke-width:2;stroke:#6a8ca4;opacity:.63}
.plot .previous{stroke-width:2;stroke:#8a5793;stroke-dasharray:3 4}
.plot .filled-line,.plot .track{stroke:#005f68;stroke-width:2.9}
.plot .track{stroke-dasharray:6 5;stroke:#8f5614}
.plot .guide{stroke:#214e71;stroke-dasharray:5 4;stroke-width:1.2}
.cursor{position:absolute;background:var(--teal);border:2px solid white;box-shadow:0 0 0 1px var(--teal),0 0 0 5px #00786e1f;transform:translate(-50%,-50%);height:13px;width:13px;border-radius:50%}
.cursor.dashed{background:#8d4e00;border-style:dashed}
.graph-key{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:5px;min-height:19px;color:#425e76;white-space:nowrap}
.graph-key span:empty{display:none}
.markers{font-weight:550}
.previous-key,.damaged-key{display:inline-flex;align-items:center;gap:5px;color:#734780}
.previous-key::before,.damaged-key::before{content:"";width:18px;border-top:2px dashed}
.damaged-key{color:#874b0b}
.chart-note{white-space:normal;text-align:center}
.invariance{margin:6px 0 0;color:var(--muted);display:flex;align-items:center;gap:8px;line-height:1.25}
.controls{display:grid;grid-template-columns:auto minmax(0,1fr) 205px;gap:20px;align-items:center;min-height:var(--deck);padding:13px 20px}
.transport{display:flex;flex-direction:column;gap:10px;justify-content:center}
.players button{height:38px;flex:1}
button[data-act=run]{background:#006c69}
button[data-act=run]:not(:disabled):hover{background:#005956}
.players .i-play{fill:currentColor}
.players .i-pause{stroke-width:4}
.rate{font-weight:500;white-space:nowrap;color:var(--muted)}
.rate select{font-weight:600;color:var(--ink);height:32px;border-radius:7px;background:var(--panel);border:1px solid var(--line);padding:0 5px}
.rate-group{gap:4px}
.rate-group label:first-child{margin-right:4px}
.rate-group .rate span{display:none}
.rate-group .rate{gap:3px}
.rate-group .rate:nth-of-type(2){margin-left:6px}
.rate-group .icon{width:17px}
.displacement{min-width:0;padding:0 20px;border-left:1px solid var(--line);border-right:1px solid var(--line)}
.d-head{min-height:32px;gap:8px}
.d-head label{font-size:16px;font-weight:650}
.d-head em{font-style:italic}
.input-unit{display:flex;align-items:center;justify-content:flex-end;position:relative;width:max-content;gap:4px;border:1px solid #bdd0dc;border-radius:7px;padding:0 8px;background:white;font-weight:600;min-height:32px}
.input-unit input{border:none;background:none;appearance:textfield;font-weight:650;font-size:16px;color:var(--blue);text-align:right;min-width:0;width:76px;line-height:1.2;padding:3px 0;font-variant-numeric:tabular-nums}
.input-unit input:focus{outline:none}
.input-unit input::-webkit-inner-spin-button,.input-unit input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.input-unit:focus-within{outline:2px solid #23719b;outline-offset:1px}
.input-unit span{color:var(--muted);font-size:14px;font-weight:500}
.bar-status{margin-left:auto}
.track-row{position:relative;height:38px}
.strip{height:11px;display:flex;position:absolute;top:14px;left:10px;right:10px}
.strip::before,.strip::after{position:absolute;content:"";width:10px;top:0;bottom:0}
.strip::before{left:-1px}.strip::after{right:-1px}
.strip>.segment{height:100%}
.strip>.segment:first-child{border-radius:7px 0 0 7px}
.strip>.segment:nth-child(5){border-radius:0 7px 7px 0}
.strip>.segment:nth-child(5)::after{content:"×";display:block;line-height:10px;text-align:center;color:#172632;font-size:16px;font-weight:800}
.zone-key{display:flex;align-items:center;gap:15px;justify-content:space-between;line-height:1.2}
.zone-key span{color:#415c72;display:flex;align-items:center;gap:6px;font-weight:550}
.zone-key i{height:11px;width:14px;border-radius:3px}
.Toe{--zone:#56b4e9}.Linear{--zone:#009e73}.ProgressiveFailure{--zone:#e69f00}.Softening{--zone:#d55e00}.Ruptured{--zone:#999}.damaged{--zone:#985700}
.segment,.zone-key i{background-color:var(--zone)}
:is(.segment,i).ProgressiveFailure{background-image:repeating-linear-gradient(125deg,transparent 0 3px,#643b0059 3px 4.5px)}
:is(.segment,i).Softening{background-image:repeating-linear-gradient(45deg,#0004 0 1px,transparent 1px 5px),repeating-linear-gradient(-45deg,#0004 0 1px,transparent 1px 5px)}
#pull{width:100%;height:100%;position:relative;appearance:none;background:none;display:block;border:0;cursor:ew-resize;touch-action:none}
#pull::-webkit-slider-thumb{appearance:none;width:20px;height:20px;opacity:0}
#pull::-moz-range-thumb{opacity:0;width:20px;height:20px;border:0}
.pointer{position:absolute;top:50%;left:var(--pos,0%);height:24px;width:18px;background:var(--blue);border-radius:7px;transform:translate(-50%,-50%);border:2px solid white;box-shadow:0 1px 4px #102f5366,0 0 0 1px #1b496a}
.pointer:after{position:absolute;content:"";border-radius:4px;top:4px;bottom:4px;width:2px;left:6px;background:white}
.strip.dashed .history-trace{position:absolute;left:var(--pos);right:calc(100% - var(--maximum));top:-5px;border-top:2px dashed #81510c}
.is-replay .strip{background:#b6ccda;border-radius:12px}.is-replay .strip .segment{display:none}.steps{color:var(--muted)}
.param-tools{display:flex;flex-direction:column;align-items:stretch;gap:7px}
.param-tools .primary{background:white;border-color:#b2c9da;color:var(--blue)}
.warning,.warn-copy{display:flex;align-items:flex-start;gap:5px;font-weight:550;font-size:14px;line-height:1.2;color:#824600}
.warning span{max-width:190px;text-align:left}
.warning:hover,.warning:focus{background-color:#fff1d4!important;color:#663900!important}
.warning.clear{color:#006767}.warning .icon,.warn-copy .i-warning{width:17px;height:17px}
footer{font-weight:550;color:#435d73;padding:7px 14px 8px;justify-content:center;min-height:32px}
footer .icon{width:17px;height:17px}
.tip,.feedback{
  position:absolute;z-index:20;max-width:min(350px,calc(100% - 14px));font-size:14px;line-height:1.45;box-shadow:0 6px 24px #173c5936;
  color:white;background:#123954;border-radius:9px;padding:9px 13px;font-weight:500;overflow-wrap:anywhere
}
.tip{pointer-events:none}
.feedback{z-index:13;top:70px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:5px 6px 5px 15px;width:max-content;max-width:min(540px,94%);background:var(--teal)}
.feedback.error{background:#86342b}
.feedback:not(.error){pointer-events:none}.feedback:not(.error) button{pointer-events:auto}
.splash{inset:0;position:absolute;z-index:15;display:grid;place-items:center;background:#edf3f7}
.splash-inner{padding:32px;width:min(90%,460px);text-align:center;background:white;border-radius:var(--rad);box-shadow:var(--card);border:1px solid var(--line)}
.splash-inner .brand-mark{width:52px;height:52px;margin:0 auto 16px}
.splash progress{height:8px;display:block;width:100%;border:0;border-radius:99px;overflow:hidden;margin:22px 0 14px}
.splash progress::-webkit-progress-bar{background:#e2ebf2}.splash progress::-webkit-progress-value{background:#007872;transition:width .15s}
.splash .file{margin-top:15px;overflow-wrap:anywhere;color:var(--muted)}
.splash[role=alert] h1{color:#8d3923}
.drawer{position:absolute;top:var(--head);bottom:0;right:0;width:min(100%,465px);z-index:10;background:white;box-shadow:-10px 8px 44px #0f34452b;display:flex;flex-direction:column;animation:slide-in .18s ease-out}
@keyframes slide-in{from{transform:translateX(24px);opacity:.45}to{transform:translateX(0);opacity:1}}
.drawer-top{padding:10px 16px 10px 20px;border-bottom:1px solid var(--line);justify-content:space-between}
.drawer-top h2{font-size:20px}
.drawer-body{overflow:auto;min-height:0;flex:1;padding:14px 20px 20px;overscroll-behavior:contain;scrollbar-color:#b7cad6 transparent;scrollbar-width:thin}
.drawer-body h3,.subhead{font-weight:650;color:var(--blue);font-size:16px;margin:22px 0 8px}
.drawer-body h3:first-child{margin-top:0}
.drawer p{font-size:15px;line-height:1.5;margin:0 0 12px;color:#37546b;overflow-wrap:anywhere}
.drawer p b{color:var(--deep)}
.drawer .notice,.notice{padding:11px 14px;color:#744500;background:#fff3dc;border-radius:8px}
.drawer .row,.range-row,.switch-row,.drawer .subrow{flex-wrap:wrap;margin:8px 0}
.drawer .row label,.range-row label{font-weight:600}
.drawer .rate{flex:1}.drawer .rate select{margin-left:auto}
/* The reading view is confined to this instance, including its backdrop. */
.drawer[data-page=help]{
  inset:0;margin:auto;width:min(904px,calc(100% - 52px));height:min(718px,calc(100% - 48px));
  border:1px solid #ccdae5;border-radius:18px;overflow:hidden;animation:none;
  box-shadow:0 20px 65px #092f4754,0 0 0 100vmax #0b2f4857
}
.drawer[data-page=help] .drawer-top{padding:12px 18px 12px 22px}
.drawer[data-page=help] .drawer-top h2{gap:12px}
.drawer[data-page=help] .drawer-body{padding:0;display:grid;grid-template-columns:238px minmax(0,1fr);grid-template-rows:minmax(0,1fr);overflow:hidden}
.guide-nav{background:#f4f8fb;border-right:1px solid var(--line);padding:18px 12px;display:flex;flex-direction:column;gap:6px;overflow:auto}
.guide-nav button{flex:none;justify-content:flex-start;text-align:left;gap:12px;padding:13px 12px;line-height:1.42;color:#39586f}
.guide-nav button[aria-selected=true]{color:#005b59;background:#d8efeb;box-shadow:inset 3px 0 #007371}
.guide-page{padding:22px 28px 28px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#9db6c5 transparent}
.guide-page:focus-visible{outline-offset:-3px}
.guide-title{font-size:23px;font-weight:680;letter-spacing:-.45px;color:var(--deep);margin-bottom:19px}
.guide-page h3{color:var(--deep);margin:18px 0 5px}
.guide-page p{line-height:1.48;margin-bottom:8px}
.guide-steps{margin:0;list-style:none;padding:0;counter-reset:section}
.guide-steps li{position:relative;padding:0 0 15px 44px;counter-increment:section}
.guide-steps li+li{padding-top:15px;border-top:1px solid #e0e9ef}
.guide-steps li::before{
  content:counter(section);position:absolute;left:0;top:1px;display:grid;place-items:center;width:30px;height:30px;
  color:#00615c;font-size:15px;font-weight:700;background:#e3f5ef;border-radius:50%
}
.guide-steps li+li::before{top:16px}
.guide-steps h3{margin:0 0 5px}
.guide-steps p{margin:0}
.zone-guide li::before{border:3px solid var(--zone);background:white;color:var(--deep)}
.formula{margin:14px 0;padding:14px 16px;background:#e7f6f3;color:#005652;border-radius:10px}
.formula strong{font-size:19px}.formula p{margin:4px 0 0;color:#184f52}
.badge-key{margin:12px 0;display:grid;gap:16px}
.badge-key dd{margin:5px 0 0;font-size:15px;line-height:1.5;color:#37546b}
.badge-key dt,.badge-list span{display:inline-flex;align-items:center;gap:6px;background:#e4f4f1;color:#005b56;border-radius:6px;font-weight:620;padding:4px 8px}
.badge-key div:nth-child(even) dt{background:#e8f0fa;color:#204f78}
.badge-list{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.drawer[data-page=about]{width:min(100%,668px)}
.drawer[data-page=about] .drawer-body{padding:18px 22px}
.about-sheet{overflow-wrap:anywhere}
.about-heading{padding:16px 18px;background:#eaf6f4;border-left:4px solid var(--teal);border-radius:9px;font-weight:620;color:#005d59}
.about-heading strong{display:block;margin:6px 0;font-size:20px;letter-spacing:-.3px;color:var(--deep)}
.about-heading p,.team-grid p:last-child{margin:0}
.team-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.team-grid section{padding:14px;border:1px solid var(--line);border-radius:9px}
.team-grid h3{font-size:15px;color:var(--deep)}
.team-grid p{margin:6px 0 0;font-size:14px}
.component-versions{margin:6px 0 14px;color:var(--muted)}
.about-sheet .about-section{font-size:19px;color:var(--deep);padding:14px 0 0;border-top:1px solid var(--line)}
.about-section+h3{margin-top:12px}
.donor-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:8px 0 14px;gap:8px}
.donor-grid div{background:var(--panel);border-radius:7px;padding:8px 10px}
.donor-grid dt{color:var(--muted)}.donor-grid dd{margin:3px 0 0;font-weight:650}
.players button.replay-recoil{padding:0 7px;gap:4px;flex:1.35;white-space:nowrap}
@container lab (width < 1150px){
  .players button.replay-recoil .icon{display:none}
}
@container lab (width < 760px){
  .drawer[data-page=help]{width:calc(100% - 16px);height:calc(100% - 16px);border-radius:12px}
  .drawer[data-page=help] .drawer-top{padding:6px 12px}
  .drawer[data-page=help] .drawer-body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
  .guide-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:7px;gap:4px;border-bottom:1px solid var(--line);border-right:0;max-height:34cqh}
  .guide-nav button{padding:6px 9px;line-height:1.32}
  .guide-nav .icon{display:none}
  .guide-page{padding:15px 14px}
  .guide-title{font-size:20px;margin-bottom:14px}
  .guide-steps li{padding-left:36px}
  .guide-steps li::before{width:26px;height:26px}
}
@container lab (width < 560px){
  .drawer[data-page=about] .drawer-body{padding:10px 12px}
  .team-grid{grid-template-columns:1fr;gap:9px}.donor-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .players:has(.replay-recoil) button{padding-inline:5px}
  .players:has(.replay-recoil) .icon{display:none}
}
.drawer .digest{font-size:14px;color:var(--muted);overflow-wrap:anywhere}
.switch-row{justify-content:space-between;min-height:32px}
.switch-row label,.subhead label,.layer-item label{display:flex;align-items:center;gap:8px;cursor:pointer}
.switch-row label{position:relative;font-weight:600}
.switch-row input{position:absolute;opacity:0;width:36px;height:24px}
.switch-knob{height:21px;width:36px;border-radius:20px;background:#91a2b1;padding:3px;transition:background .18s ease}
.switch-knob::after{content:"";width:15px;height:15px;display:block;background:#fff;border-radius:50%;box-shadow:0 1px 2px #002a4544;transition:transform .15s ease}
input:focus-visible+.switch-knob{outline:3px solid var(--blue);outline-offset:2px}
input:checked+.switch-knob{background:var(--teal)}
input:checked+.switch-knob::after{transform:translateX(15px)}
input:disabled+.switch-knob{opacity:.45}
.spec-list,.compare-grid{display:grid;grid-template-columns:1fr auto;gap:6px 12px;background:var(--panel);padding:12px 14px;border-radius:10px;margin:8px 0 12px}
.spec-list b{text-align:right}
.landmark-key{margin:14px 0}.landmark-key .spec-list{grid-template-columns:auto 1fr}
.landmark-key .spec-list b{text-align:left;color:var(--teal)}
.parameter{border-bottom:1px solid var(--line);padding:7px 0 10px}
.parameter .row{gap:5px;margin-top:0}
.parameter .row label small{margin-left:3px;font-weight:500}
.parameter .input-unit{margin-left:auto}
.parameter .input-unit input{width:84px}
.parameter .subrow{justify-content:space-between;gap:3px;margin-bottom:0}
.parameter .input-unit .icon{width:15px}
.parameter.locked .input-unit{background:#eaf0f5}
.parameter .chip,.edited{font-weight:600;font-size:14px;color:#23577a;border-radius:6px;background:#edf4f9;padding:4px 6px}
.edited{background:var(--pale);color:var(--teal)}
.parameter .warn-copy{margin-top:8px}
.parameter.out .input-unit{border-color:#c18b36}
input[type=range]:not(#pull){display:block;margin:1px 0;flex:none;min-width:0;width:100%;height:20px}
.range-row output{margin-left:auto;font-weight:650}.range-row input{flex-basis:100%}
.drawer-actions{position:sticky;bottom:-20px;z-index:3;justify-content:space-between;background:#fff;margin:18px -20px -20px;padding:14px 18px;border-top:1px solid var(--line);box-shadow:0 -4px 12px #1833410d}
.drawer-body input[type=checkbox]{flex:none;width:17px;height:17px}
.layer-item{display:grid;grid-template-columns:minmax(0,1fr) 80px 42px;align-items:center;gap:8px;min-height:38px;border-bottom:1px solid #e5edf3}
.layer-item output{text-align:right}
.compare-grid{grid-template-columns:1.3fr 1fr 1fr;gap:7px}
.compare-grid:not(:has(*)){display:block;color:var(--muted);text-align:center}
.compare-grid>*{white-space:nowrap}.compare-grid>:nth-child(3n){color:var(--teal);text-align:right;font-weight:600}
.compare-grid>:nth-child(3n+2){text-align:right}
.ghost-card{margin:10px 0;border-radius:7px;border-left:4px solid var(--tint);padding:7px 12px;background:var(--panel)}
.ghost-card small{display:block;line-height:1.6}
.ghost-card strong{margin-right:auto}.ghost-card .row{margin:0 0 3px}
@container lab (height < 805px) or (width < 1320px){
  .body{--gap:10px;--deck:107px;--rad:12px;--head:54px}
  .readings{padding:10px 13px 8px}.section-title{margin-bottom:6px}.values{row-gap:4px}
  .metric{padding:1px 7px;gap:1px}.metric.major{padding:6px 7px}
  .peak-summary{padding-top:6px;margin-top:6px}.plots{padding:8px 12px}
  .tabbar button{padding:3px 6px 8px}.graph-key{margin-top:3px}.graph{margin-top:3px}
  .controls{padding:9px 15px;gap:13px;grid-template-columns:auto minmax(0,1fr) 187px}
  .displacement{padding:0 15px}.transport{gap:7px}
  .track-row{height:35px}.strip{top:12px}footer{padding:5px 10px;min-height:28px}
  .scene-tools{top:10px;left:10px;right:10px}.spec-tags,.vectors{top:59px}.spec-tags{left:11px}
  .legend,.vectors{right:11px}.legend{bottom:11px}.feedback{top:60px}
}
@container lab (height < 706px){.workspace{grid-template-rows:minmax(486px,1fr) auto}}
@container lab (width < 1150px){
  .controls{grid-template-columns:auto minmax(0,1fr) 170px;gap:9px;padding:9px 10px}
  .d-head{gap:5px}.d-head label{font-size:14px}.d-head .input-unit{padding:0 6px}.d-head .input-unit input{width:66px}
  .d-head .bar-status{font-size:14px;padding:4px 6px}.zone-key{gap:4px}.zone-key span{gap:3px}
  .rate-group .icon,.rate-group .hint{display:none}.displacement{padding:0 10px}
  .topbar{padding:0 12px;gap:12px}.name{padding-left:12px}
}
@container response (width < 525px){
  .metric-name i{display:none}.metric{padding:1px 3px}.metric.major{padding:6px 4px}
  .section-title{flex-wrap:wrap;gap:5px}.section-title h2{font-size:16px}
  .peak-summary,.graph-key{flex-wrap:wrap;gap:3px 7px}.observed{margin-left:auto}
  .tabbar button{white-space:normal}.invariance{line-height:1.16}
}
@container scene (width < 610px){
  .cluster .tool:has(.icon) span{display:none}.cluster .tool:has(.icon){padding:0}
  .scene-tools{gap:4px}.spec-tags{max-width:65%}.legend{gap:6px}.ghost-tags{left:88px}
  .vectors{max-width:47%}.v-row{line-height:1.22}.stage{max-width:350px}
}
@container lab (width < 960px){
  .body{--head:50px}
  .name span{display:none}
  .workspace{display:flex;flex-direction:column;padding:8px;gap:8px}
  main{grid-template-columns:1fr;grid-template-rows:clamp(415px,58cqh,620px) auto;flex:none;gap:8px}
  .response{grid-template-rows:auto 324px}
  .controls{order:0;position:sticky;bottom:0;box-shadow:0 0 20px #19385422;z-index:5;flex:none;grid-template-columns:1fr auto;padding:9px 12px;gap:9px}
  .transport{flex-direction:row;align-items:center;justify-content:start;gap:12px}
  .players{width:210px}.players button,.param-tools .primary{height:34px}
  .rate-group .icon,.rate-group .hint{display:block}
  .param-tools{flex-direction:row;align-items:center}
  .displacement{grid-column:1/-1;grid-row:1;padding:0;border:none}
  .zone-key{justify-content:center;gap:14px}.d-head{gap:9px}
  .drawer{max-height:100%}
}
@container lab (width < 740px){
  .topbar{gap:6px}.brand b,.name{display:none}.modes{margin-left:0}
  .seg.modes button{padding:5px 8px}.topbar nav{padding-left:3px;gap:1px;margin-left:auto}
  .rate-group .hint,.rate-group .icon{display:none}.players{width:auto}
  .players button{padding:0 9px}.param-tools{gap:3px}.transport{gap:4px}
  .controls{padding:8px;gap:7px}
  .param-tools .primary{padding:0 8px}.param-tools .warning span{max-width:114px}
}
@container lab (width < 590px){
  .body{--head:47px}
  .lab footer{padding:5px 7px;line-height:1.16}
  .brand-mark{width:27px;height:27px}.topbar{padding:0 6px}.topbar .icon{width:18px;height:18px}
  .seg.modes button{padding:5px}.modes .icon{display:none}.topbar .tool{min-width:29px}
  .view-select .i-camera{display:block}.view-select select{position:absolute;inset:0;width:100%;opacity:0}
  .view-select{width:35px}.view-select .i-down{display:none}.view-select:focus-within{outline:2px solid var(--blue)}
  .workspace{padding:5px;gap:6px}.controls{position:relative;grid-template-columns:1fr;bottom:auto}
  .transport,.param-tools{justify-content:space-between;flex-wrap:wrap}.param-tools .warning span{max-width:172px}
  .d-head{flex-wrap:wrap}.bar-status{margin-left:0}.zone-key{flex-wrap:wrap;gap:5px 9px}
  .legend{padding:6px;right:6px;bottom:6px;flex-wrap:wrap;max-width:60%}.legend span{flex:0 0 100%}
  .legend i{width:32cqw;flex:1}.spec-tags,.vectors{max-width:50%;left:7px}
  .vectors{left:auto;right:4px;padding:6px}.stump-views{white-space:normal;width:96%}
  .stump-views button{padding:3px 6px;text-align:center}
  .stage,.specimen{white-space:normal}.section-title h2{flex-basis:100%}
  .readings{padding:8px}.values{grid-template-columns:repeat(2,1fr);gap:7px}
  .metric{padding-left:6px}.drawer-body{padding:10px}
  .parameter .subrow{gap:4px}.drawer-actions{margin:10px -10px -10px;bottom:-10px;flex-wrap:wrap;padding:12px 8px}
  .compare-grid{grid-template-columns:1fr auto auto;padding:7px}.compare-grid>*{white-space:normal;overflow-wrap:anywhere}
  .drawer-actions button{padding:0 7px}.chart-note{line-height:1.16}
}
/* Reserve the same outcome row for the peak or the two-line failure notice.
   Keep the scientific axes stationary as the status changes. */
@container response (width >= 525px){
  .peak-summary,.rupture-note{min-height:40px;margin-top:5px;padding-top:3px;padding-bottom:3px}
  .rupture-note{display:flex;align-items:center;line-height:1.18}
}
/* Provide a separate horizontal lane for the compass. The abbreviated
   visible captions retain full accessible names and tooltips. */
.brief{display:none}
.scene .stage,.scene .specimen{max-width:min(280px,100%);white-space:normal}
.is-ruptured .scene .stage{max-width:min(248px,100%);line-height:1.16}
.is-ruptured .ghost-tags{justify-content:flex-end}
.is-ruptured .ghost-tags button span:not(.brief){display:none}
.is-ruptured .ghost-tags button .brief{display:inline}
@container scene (width < 660px){
  .ghost-tags{gap:5px;left:108px;right:8px}
  .ghost-tags button{min-width:28px;padding:0 5px}
  .ghost-tags button span:not(.brief){display:none}
  .ghost-tags button .brief{display:inline}
}
@container scene (width < 570px){
  .scene .spec-tags{max-width:calc(50% - 12px);left:7px}
  .scene .vectors{max-width:calc(50% - 10px);right:6px;padding:6px}
  .scene .v-row{gap:4px}
  .scene .v-row b{margin-left:0}
  .scene .stump-views{transform:none;left:106px;right:6px;width:auto;bottom:68px;gap:1px;padding:2px}
  .scene .stump-views button{flex:auto;padding:0 3px}
  .scene .stump-views button span:not(.brief){display:none}
  .scene .stump-views button .brief{display:inline}
  .scene .legend{left:106px;right:6px;bottom:6px;max-width:none;padding:6px;flex-wrap:wrap;gap:5px}
  .scene .legend span{flex-basis:100%}
  .scene .legend i{width:0;min-width:56px;flex:1}
  .scene .ghost-tags{bottom:68px}
  .is-ruptured .ghost-tags{bottom:109px}
}
/* Once the force goes to zero the vector card is absent. Keep sensitivity
   on that side so the stage never covers the medial attachment. */
@container scene (width < 570px){
  .is-ruptured .scene .spec-tags{right:7px;max-width:none;gap:3px}
  .is-ruptured .scene .sensitivity{position:absolute;right:0;top:0;padding:4px}
  .is-ruptured .scene .specimen{max-width:calc(100% - 124px);padding:4px 6px}
  .is-ruptured .scene .stage{width:min(204px,58cqw);gap:2px 4px;line-height:1.12;padding:4px 6px}
}
@container scene (width < 410px){
  .scene .ghost-tags{left:104px;right:5px;gap:2px}
  .ghost-tags button{padding:0 1px;min-width:22px;gap:1px}
  .scene .spec-tags{gap:4px}
  .scene .specimen span{display:none}
  .scene .specimen,.scene .stage,.scene .sensitivity{padding:4px 6px}
}
@container scene (width < 460px){
  .scene .vectors{padding:5px 4px}
  .v-row .long,.vector-title .long{display:none}
  .v-row .brief,.vector-title .brief{display:inline}
}
@container lab (width < 590px){
  main{grid-template-rows:clamp(500px,64cqh,620px) auto}
}
@media(prefers-reduced-motion:reduce){*,*::after,*::before{animation:none!important;transition:none!important}}
`;var ip=`.model,.mark-layer{display:block;position:absolute;inset:0;width:100%;height:100%}
.mark-layer{pointer-events:none;overflow:hidden;font:14px "Segoe UI",Arial,sans-serif}
.leader{fill:none;stroke:#455e73;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
.target{stroke:white;stroke-width:1.8;fill:#183f63}
.mark-layer rect{fill:#fff;fill-opacity:.94;stroke:#bccfdd}
.mark-layer .key{fill:#155175;font-weight:700}
.mark-layer .label{fill:#233d53;font-weight:500}
.scene{position:relative;overflow:hidden;background:radial-gradient(ellipse at 48% 39%,#f4f6f7 1%,#e1e7eb 56%,#ccd7df)}
.model{outline-offset:-3px;cursor:grab;touch-action:none}
.model:active{cursor:grabbing}
`;var ah=new WeakMap;function oh(i){return i instanceof Oe?i:new Oe("LAB-01","runtime","ready",String(i),"retry")}function pl(i,e){let t=i.file==="input"?i.field==="L0"&&i.expected.startsWith("‖")?e.locked:i.field==="epsY"?e.feasible:e.invalid:i.recovery==="update"?e.update:i.recovery==="restore"?e.restore:e.fallback;return`${i.file} · ${i.field} — ${e.expected} ${i.expected} · ${e.actual} ${i.actual}. ${t}`}async function KS(i,e,t){if(t?.throwIfAborted(),!(i instanceof HTMLElement))throw new Oe("host","container","HTMLElement",String(i),"retry");let n=ah.get(i);if(n)if(n.dataset.lab01==="error")n.remove();else throw new Oe("host","mount","one instance",ks.hostBusy,"retry");let r=document.createElement("div");r.dataset.lab01="loading",Object.assign(r.style,{display:"block",position:"relative",overflow:"hidden",width:"100%",height:"100%",minWidth:"0",minHeight:"0"});let s=r.attachShadow({mode:"open"}),a=ks;s.innerHTML=`<style>${ip}${np}</style><div class="lab" lang="en" role="region" aria-label="${a.title}">
    <div class="body"><div class="splash">
      <div class="splash-inner">${rh}<h1>${a.loading}</h1><progress max="1" value="0"></progress>
        <div class="file"></div></div>
    </div><div class="feedback" role="status" hidden><span></span>${Be("dismiss",a.dismiss,"close","square",a.dismiss,!0)}</div></div>
    <footer>${Pt("about")}<span>${a.caption}</span></footer>
  </div>`;let o=Re(s,".body"),l=Re(o,".splash"),c=Re(l,"progress"),h=Re(l,".file"),d=Re(l,"h1"),u=Re(o,".feedback");i.append(r),ah.set(i,r);let f=new AbortController,g,x,m=!1,p=!1,M=!1,S=0,b=0,T=0,A=!1,L=!0,P=!1,v=0,y,E=new Set,I=G=>e.onError?.(G),N=(G,Y=!1)=>{window.clearTimeout(v),Xe(Re(u,"span"),G),u.hidden=!1,u.classList.toggle("error",Y),u.setAttribute("role",Y?"alert":"status"),Y||(v=window.setTimeout(()=>{u.hidden=!0},2600))};St(f,Re(u,"button"),"click",()=>{u.hidden=!0});function O(G){M||m||(M=!0,S&&cancelAnimationFrame(S),S=0,x?.dispatch({type:"pause"}),Xe(d,a.frameFail),c.hidden=!0,Xe(h,pl(G,a)+" "+a.unavailable),l.hidden=!1,l.setAttribute("role","alert"),I(G))}function V(G){if(S=0,!x||!g||m||M||p||!P||!L||document.hidden){b=0;return}let Y=performance.now(),$=T;T=0;try{let ee=x.get(),te=ee.recoil.running||ee.playback.playing,ve=b&&G>b?(G-b)/1e3:0;if(te&&ve&&y?.frame.rupture===ee.frame.rupture){A=!0;try{x.tick(ve)}finally{A=!1}}if(m||p)return;let Ze=g.render(),C=g.viewport,et=C?.renderer.info;y=Ze,b=Ze.playback.playing||Ze.recoil.running?G:0,e.onFrame&&e.onFrame({time:G,submitted:performance.now(),revision:Ze.revision,inputTime:$||Y,cpuMs:performance.now()-Y,uiMs:g.uiMs,chartMs:g.chartMs,wrapMs:C?.skin.wrapMs??0,drawCalls:et?.render.calls??0,triangles:et?.render.triangles??0,geometries:et?.memory.geometries??0,textures:et?.memory.textures??0,pathLength:C?.skin.path.length??0,recoilTime:Ze.recoil.time,d:Ze.replay?.d??Ze.frame.d,ghosts:Ze.ghosts.filter(Pe=>Pe.visible).length,vectors:Ze.visual.vectors,...C?{...C.diagnostics(),camera:{position:C.camera.position.toArray(),target:C.controls.target.toArray(),zoom:C.camera.zoom}}:{}}),b&&H()}catch(ee){O(oh(ee))}}function H(){!S&&!m&&!p&&!M&&P&&L&&!document.hidden&&(S=requestAnimationFrame(V))}function D(G){A||(T||(T=performance.now()),!G.playback.playing&&!G.recoil.running&&(b=0),H());for(let Y of E)Y(G)}function B(){if(P=o.clientWidth>1&&o.clientHeight>1,!P||!L||document.hidden){b=0;return}g?.resize(),H()}let J=new ResizeObserver(B);J.observe(o);let ae=new IntersectionObserver(G=>{L=G.at(-1).isIntersecting,B()});ae.observe(r),St(f,document,"visibilitychange",B),St(f,window,"resize",B);function le(G=!1){m||(m=!0,f.abort(),S&&cancelAnimationFrame(S),window.clearTimeout(v),J.disconnect(),ae.disconnect(),E.clear(),x?.clear(),g?.dispose(),g=void 0,x=void 0,y=void 0,G||(r.remove(),ah.delete(i)))}t&&t.addEventListener("abort",()=>le(),{once:!0,signal:f.signal});let Me=()=>{if(m)throw new Oe("host","instance","mounted",a.disposed,"retry");if(p)throw new Oe("host","mode","ready",a.modePending,"retry");if(M)throw new Oe("host","display","ready",a.frameFail,"retry")};function Ve(G){try{Me();let Y=x.get();if(x.dispatch(G),x.get()===Y)return;u.classList.contains("error")&&(u.hidden=!0),(G.type==="parameters"||G.type==="legacy")&&N(a.changed),G.type==="defaults"&&N(a.resetSettings),G.type==="reset"&&N(a.resetDone),G.type==="saveResult"&&N(a.pinDone),G.type==="saveGhost"&&N(a.savedGhost)}catch(Y){let $=oh(Y);throw m||N(pl($,a),!0),I($),$}}function je(G){try{return Ve(G),!0}catch(Y){if(!(Y instanceof Oe))throw Y;return!1}}async function qe(G,Y){if(Me(),Y?.throwIfAborted(),G===x?.get().experiment.geometryMode)return;p=!0,b=0,T=0,u.hidden=!0,l.hidden=!1,c.value=0;let $=new AbortController,ee=AbortSignal.any([f.signal,$.signal,...Y?[Y]:[]]),te,ve;try{let Ze=Ad(e,G,ee,(Ee,me)=>{c.value=me,Xe(h,Ee),e.onProgress?.(Ee,me)},Ee=>{Xe(d,Ee.loading)}),C=await Promise.race([Ze,new Promise((Ee,me)=>{ee.addEventListener("abort",()=>me(ee.reason),{once:!0})})]);ee.throwIfAborted(),te=document.createElement("div"),te.className="studio",te.style.visibility="hidden",o.prepend(te);let et=new dl(C.inputs,C.dataset,C.reason,x?.get());ve=new cl(te,et,C,e,{mode:Ee=>{qe(Ee).catch(()=>{})},apply:je,redraw:H,fail:O,say:N}),ve.render(),ee.throwIfAborted();let Pe=g;Pe?.dispose(),Pe?.root.remove(),x?.clear(),x=et,g=ve,ve=void 0,te.style.visibility="",te=void 0,x.subscribe(D),a=C.text,r.dataset.lab01="ready",l.hidden=!0,Xe(Re(s,"footer span"),a.caption),p=!1,y=void 0,B(),D(x.get()),Pe&&(N(a.newExperiment),x.get().comparison&&g.panels.toggle("compare"))}catch(Ze){if(ve?.dispose(),te?.remove(),m||ee.aborted)throw x&&(l.hidden=!0),ee.reason??Ze;let C=oh(Ze);throw x?(l.hidden=!0,N(pl(C,a),!0)):(r.dataset.lab01="error",c.hidden=!0,l.setAttribute("role","alert"),Xe(d,a.failed),Xe(h,pl(C,a))),I(C),C}finally{$.abort(),p=!1,x&&!m&&H()}}try{await qe(e.geometryMode??"anatomical")}catch(G){throw le(r.dataset.lab01==="error"),G}return t?.throwIfAborted(),Object.freeze({getState(){return x||Me(),x.get()},subscribe(G){return Me(),E.add(G),()=>{E.delete(G)}},openPanel(G){Me();let Y=x.get();if(!Ko.includes(G)||G==="layers"&&!g.viewport||Y.replay&&(G==="parameters"||G==="compare"))throw new Oe("host","panel","supported in mode",String(G),"edit");g.panels.current!==G&&g.panels.toggle(G)},closePanel(){Me(),g.panels.close()},dispatch:Ve,setGeometryMode:qe,resize:()=>{Me(),B()},pause:()=>Ve({type:"pause"}),reset:()=>Ve({type:"reset"}),dispose:()=>le()})}export{Oe as LabError,wn as lab01,Kt as layers,KS as mountLab01};
