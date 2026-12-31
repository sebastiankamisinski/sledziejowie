import{c as lr,i as as,l as Ec,o as wl,r as i,s as a,u as o}from"./route-CWAnWcaA.js";var s=1e3,c=1001,l=1002,u=1003,d=1004,f=1005,p=1006,m=1007,h=1008,g=1009,_=1010,v=1011,y=1012,b=1013,x=1014,S=1015,C=1016,w=1017,T=1018,E=1020,D=35902,O=35899,k=1021,A=1022,j=1023,M=1026,N=1027,P=1028,F=1029,I=1030,L=1031,ee=1033,R=33776,z=33777,B=33778,te=33779,ne=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,V=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,H=36285,it=36286,at=2300,ot=2301,U=2302,st=2303,ct=2400,lt=2401,ut=2402,dt=3200,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,W(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:K,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},pn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new q,gn=new mn,_n=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new _n,yn=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=bt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new q,ir=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=c,i=c,a=p,o=h,s=j,l=g,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=an(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=l,this.offset=new pn(0,0),this.repeat=new pn(1,1),this.center=new pn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case s:e.x-=Math.floor(e.x);break;case c:e.x=e.x<0?0:1;break;case l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case s:e.y-=Math.floor(e.y);break;case c:e.y=e.y<0?0:1;break;case l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:p,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:p,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new q,fr=new ur,pr=new q(0,0,0),mr=new q(1,1,1),hr=new q,gr=new q,_r=new q,vr=new ur,yr=new mn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new q,wr=new mn,Tr=new ur,Er=new q,ei=new q,ti=new q,ni=new mn,ri=new q(1,0,0),ii=new q(0,1,0),ai=new q(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new br,r=new mn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new _n}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new q(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=on(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=gi[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return xn.workingToColorSpace(xi.copy(this),e),Math.round(K(xi.r*255,0,255))*65536+Math.round(K(xi.g*255,0,255))*256+Math.round(K(xi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=ft){xn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=sn(_i.h,vi.h,t),r=sn(_i.s,vi.s,t),i=sn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new bi;bi.NAMES=gi;var Si=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new bi(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ci=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new q,Ti=new q,Ei=new q,ea=new q,ta=new q,na=new q,ra=new q,ia=new q,aa=new q,oa=new q,sa=new ar,ca=new ar,la=new ar,ua=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new q,new q,new q,new q,new q,new q,new q,new q],pa=new q,ma=new da,ha=new q,ga=new q,_a=new q,va=new q,ya=new q,ba=new q,xa=new q,Sa=new q,Ca=new q,wa=new q,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new q,to=new pn,no=0,ro=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=S,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oo=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new da,co=new q,lo=new q,uo=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new ur,mo=new fi,ho=new q,go=new da,_o=new da,vo=new q,yo=new q,bo=new q,xo=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _n().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,go.min),bo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(go.min,_o.min),bo.addVectors(go.max,_o.max),go.expandByPoint(yo),go.expandByPoint(bo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new pn,p=new pn,m=new pn,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new q,Co=new q,wo=new _n,To=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new pn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new q,ns=new q,rs=new q,is=new q,t=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,R=O-P*A,z=k-F*A,B=j-P*N,te=M-F*N,ne=B*z-te*R,re=L*te-ee*B,ie=R*ee-z*L;if(r){if(ne<0||re<0||ie<0)return null}else if((ne<0||re<0||ie<0)&&(ne>0||re>0||ie>0))return null;let ae=ne+re+ie;if(ae===0)return null;let oe=I*(ne*D+re*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new ur,cs=new t,ls=new uo,us=new q,ds=new q,fs=new q,ps=new q,ms=new q,hs=new q,gs=new q,_s=new pn,vs=new pn,ys=new pn,bs=new ar,xs=new ar,Ss=new q,Cs=new q,ws=class extends fi{constructor(e=new xo,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bs.fromBufferAttribute(a[e],t),o?xs.addScaledVector(bs,r):xs.addScaledVector(bs.sub(n),r))}n.add(xs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ts(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ts(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ts(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ts(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ds),e.getVertexAttribute(`position`,c,fs),e.getVertexAttribute(`position`,l,ps);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cs.copy(s),Cs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cs);return c<n.near||c>n.far?null:{distance:c,point:Cs.clone(),object:e}}(e,t,n,r,ds,fs,ps,Ss);if(u){let t=new q;ua.getBarycoord(Ss,ds,fs,ps,t),i&&(e.getVertexAttribute(`uv`,s,_s),e.getVertexAttribute(`uv`,c,vs),e.getVertexAttribute(`uv`,l,ys),u.uv=new pn().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_s),e.getVertexAttribute(`uv1`,c,vs),e.getVertexAttribute(`uv1`,l,ys),u.uv1=new pn().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z)),o&&(e.getVertexAttribute(`normal`,s,ms),e.getVertexAttribute(`normal`,c,hs),e.getVertexAttribute(`normal`,l,gs),u.normal=new q().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};ua.getNormal(ds,fs,ps,n.normal),u.face=n,u.barycoord=t}return u}var Es=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=u,l=u,d,f){super(null,a,o,s,c,l,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tc=new ur,nc=new ur,rc=[],ic=new da,ac=new ur,oc=new ws,sc=new uo,cc=class extends ws{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ac)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),ic.copy(e.boundingBox).applyMatrix4(tc),this.boundingBox.union(ic)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tc),sc.copy(e.boundingSphere).applyMatrix4(tc),this.boundingSphere.union(sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oc.geometry=this.geometry,oc.material=this.material,oc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),e.ray.intersectsSphere(sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tc),nc.multiplyMatrices(n,tc),oc.matrixWorld=nc,oc.raycast(e,rc);for(let e=0,n=rc.length;e<n;e++){let n=rc[e];n.instanceId=i,n.object=this,t.push(n)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,P,S));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lc=new uo,uc=new pn(.5,.5),dc=new q,fc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lc)}intersectsSprite(e){return lc.center.set(0,0,0),lc.radius=.7071067811865476+uc.distanceTo(e.center),lc.applyMatrix4(e.matrixWorld),this.intersectsSphere(lc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new ur,mc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fc),n[e].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends ir{constructor(e,t,n=x,r,i,a,o=u,s=u,c,l=M,d=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=x,n=301,r,i,a=u,o=u,s,c=M){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new pn;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oo(a,3)),this.setAttribute(`normal`,new oo(o,3)),this.setAttribute(`uv`,new oo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sc=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function _(n){let i=p,a=new pn,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wc=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Tc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(el(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(el(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=Tc(e[n]);for(let e in r)t[e]=r[e]}return t}function el(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var nl={clone:Tc,merge:n},rl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,il=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,al=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rl,this.fragmentShader=il,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new pn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends al{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sl=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new bi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cl=class extends sl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pn(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bi(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bi(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bi(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return K(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ll=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ml=class extends pl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends pl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bl(n,t,g,y,r);i[p]=vl(x,o,_,b,m)}return i}};function vl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fl(e.settings)&&(n.settings={inTangents:dl(e.settings.inTangents,Array),outTangents:dl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case U:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return U;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fl(this.settings)&&(Sl(this.settings.inTangents,e),Sl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fl(this.settings)&&(Cl(this.settings.inTangents,e),Cl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===U,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xl.prototype.ValueTypeName=``,xl.prototype.TimeBufferType=Float32Array,xl.prototype.ValueBufferType=Float32Array,xl.prototype.DefaultInterpolation=ot;var r=class extends xl{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=at,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName=`color`;var El=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};El.prototype.ValueTypeName=`number`;var eu=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},tu=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};tu.prototype.ValueTypeName=`quaternion`,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends xl{constructor(e,t,n){super(e,t,n)}};nu.prototype.ValueTypeName=`string`,nu.prototype.ValueBufferType=Array,nu.prototype.DefaultInterpolation=at,nu.prototype.InterpolantFactoryMethodLinear=void 0,nu.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`vector`;var iu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(au(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!au(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function au(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ou=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},su=class{constructor(e){this.manager=e===void 0?ou:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};su.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cu=new WeakMap,lu=class extends su{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=iu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cu.get(a);e===void 0&&(e=[],cu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bt(`img`);function s(){l(),t&&t(this);let n=cu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),iu.remove(`image:${e}`);let n=cu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),iu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uu=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new bi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},du=new ur,fu=new q,pu=new q,mu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pn(512,512),this.mapType=g,this.map=null,this.mapPass=null,this.matrix=new ur,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new pn(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hu=new q,gu=new mn,_u=new q,vu=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yu=new q,bu=new pn,xu=new pn,Su=class extends vu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yu.x,yu.y).multiplyScalar(-e/yu.z),yu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yu.x,yu.y).multiplyScalar(-e/yu.z)}getViewSize(e,t){return this.getViewBounds(e,bu,xu),t.subVectors(xu,bu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends vu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends mu{constructor(){super(new Cu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tu=class extends uu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eu=class extends xo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ed=-90,td=1,nd=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Su(ed,td,e,t);r.layers=this.layers,this.add(r);let i=new Su(ed,td,e,t);i.layers=this.layers,this.add(i);let a=new Su(ed,td,e,t);a.layers=this.layers,this.add(a);let o=new Su(ed,td,e,t);o.layers=this.layers,this.add(o);let s=new Su(ed,td,e,t);s.layers=this.layers,this.add(s);let c=new Su(ed,td,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rd=class extends Su{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},id=RegExp(`[\\[\\]\\.:\\/]`,`g`),ad=`[^\\[\\]\\.:\\/]`,od=`((?:WC+[\\/:])*)`.replace(`WC`,ad),sd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ad),cd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ad),ld=RegExp(`^`+od+`([^\\[\\]:\\/]+)?`+sd+cd+`$`),ud=[`material`,`materials`,`bones`,`map`],dd=[`__proto__`,`constructor`,`prototype`],fd=class{constructor(e,t,n){let r=n||pd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(id,``)}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ud.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dd.includes(r)||dd.includes(n.objectIndex)||dd.includes(i)||dd.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function md(e,t,n,r){let i=function(e){switch(e){case g:case _:return{byteLength:1,components:1};case y:case v:case C:return{byteLength:2,components:1};case w:case T:return{byteLength:2,components:4};case x:case b:case S:return{byteLength:4,components:1};case D:case O:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case k:return e*t;case P:case F:return e*t/i.components*i.byteLength;case I:case L:return e*t*2/i.components*i.byteLength;case A:return e*t*3/i.components*i.byteLength;case j:case ee:return e*t*4/i.components*i.byteLength;case R:case z:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case B:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ne:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case V:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case H:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}pd.Composite=fd,pd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pd.prototype.GetterByBindingType=[pd.prototype._getValue_direct,pd.prototype._getValue_array,pd.prototype._getValue_arrayElement,pd.prototype._getValue_toArray],pd.prototype.SetterByBindingTypeAndVersioning=[[pd.prototype._setValue_direct,pd.prototype._setValue_direct_setNeedsUpdate,pd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_array,pd.prototype._setValue_array_setNeedsUpdate,pd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_arrayElement,pd.prototype._setValue_arrayElement_setNeedsUpdate,pd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pd.prototype._setValue_fromArray,pd.prototype._setValue_fromArray_setNeedsUpdate,pd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _d={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},vd=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new al({name:`CubemapFromEquirect`,uniforms:Tc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ws(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=p),new nd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nd(1,10,null),this._boxMesh=new ws(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bd(e,t,n){return new vd(e,{minFilter:h,generateMipmaps:t,type:C,colorSpace:pt,depthBuffer:n})}function xd(e,t,n){return new al({name:e,uniforms:t,vertexShader:_d.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sd(e){return xd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cd(e){return xd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wd=256,Td=256,Ed=512,ef=class{constructor(e){this._cubeMapGenerator=new yd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),wd),o=Math.min(2*a,Td),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bd(a,!1,!1),n.texture.minFilter=p);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),Td),Ed);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new pn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},center:{value:new pn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},tf={basic:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:_d.meshbasic_vert,fragmentShader:_d.meshbasic_frag},lambert:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new bi(0)},envMapIntensity:{value:1}}]),vertexShader:_d.meshlambert_vert,fragmentShader:_d.meshlambert_frag},phong:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new bi(0)},specular:{value:new bi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_d.meshphong_vert,fragmentShader:_d.meshphong_frag},standard:{uniforms:n([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new bi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_d.meshphysical_vert,fragmentShader:_d.meshphysical_frag},toon:{uniforms:n([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new bi(0)}}]),vertexShader:_d.meshtoon_vert,fragmentShader:_d.meshtoon_frag},matcap:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:_d.meshmatcap_vert,fragmentShader:_d.meshmatcap_frag},points:{uniforms:n([J.points,J.fog]),vertexShader:_d.points_vert,fragmentShader:_d.points_frag},dashed:{uniforms:n([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_d.linedashed_vert,fragmentShader:_d.linedashed_frag},depth:{uniforms:n([J.common,J.displacementmap]),vertexShader:_d.depth_vert,fragmentShader:_d.depth_frag},normal:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:_d.meshnormal_vert,fragmentShader:_d.meshnormal_frag},sprite:{uniforms:n([J.sprite,J.fog]),vertexShader:_d.sprite_vert,fragmentShader:_d.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_d.background_vert,fragmentShader:_d.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:_d.backgroundCube_vert,fragmentShader:_d.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_d.cube_vert,fragmentShader:_d.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_d.equirect_vert,fragmentShader:_d.equirect_frag},distance:{uniforms:n([J.common,J.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_d.distance_vert,fragmentShader:_d.distance_frag},shadow:{uniforms:n([J.lights,J.fog,{color:{value:new bi(0)},opacity:{value:1}}]),vertexShader:_d.shadow_vert,fragmentShader:_d.shadow_frag}};tf.physical={uniforms:n([tf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new pn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new bi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new pn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new bi(0)},specularColor:{value:new bi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new pn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:_d.meshphysical_vert,fragmentShader:_d.meshphysical_frag};var nf={r:0,b:0,g:0},rf=new ur,af=new _n;af.set(-1,0,0,0,1,0,0,0,1);function of(e,t,n,r,i,a){let o=new bi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ef(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(nf,tl(e)),n.buffers.color.setClear(nf.r,nf.g,nf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ws(new bc(1,1,1),new al({name:`BackgroundCubeMaterial`,uniforms:Tc(tf.backgroundCube.uniforms),vertexShader:tf.backgroundCube.vertexShader,fragmentShader:tf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(af),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ws(new Cc(2,2),new al({name:`BackgroundMaterial`,uniforms:Tc(tf.background.uniforms),vertexShader:tf.background.vertexShader,fragmentShader:tf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new _n,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var df=256,ff=3,pf=20,mf=256,hf=16,gf=3,_f=new q,vf=new bi,yf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_f}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vf));let h=new nd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(df,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bd(e,!1,!1),n=Math.log2(e)-ff;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`),this._integrationMaterial=xd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new yf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tf(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cr(h,p,m,u);g.type=S,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new pn(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ef(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ep={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tp(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oo([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ws(u,d),p=new Cu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sr(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=N,l.type=E)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ep[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var np=new ir,rp=new _c(1,1),ip=new vc(1),ap=new cr,op=new e,sp=new hc,cp=[],lp=[],up=new Float32Array(16),dp=new Float32Array(9),fp=new Float32Array(4);function pp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cp[i];if(a===void 0&&(a=new Float32Array(i),cp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gp(e,t){let n=lp[t];n===void 0&&(n=new Int32Array(t),lp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _p(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mp(n,t))return;e.uniform2fv(this.addr,t),hp(n,t)}}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mp(n,t))return;e.uniform3fv(this.addr,t),hp(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mp(n,t))return;e.uniform4fv(this.addr,t),hp(n,t)}}function xp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hp(n,t)}else{if(mp(n,r))return;fp.set(r),e.uniformMatrix2fv(this.addr,!1,fp),hp(n,r)}}function Sp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hp(n,t)}else{if(mp(n,r))return;dp.set(r),e.uniformMatrix3fv(this.addr,!1,dp),hp(n,r)}}function Cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hp(n,t)}else{if(mp(n,r))return;up.set(r),e.uniformMatrix4fv(this.addr,!1,up),hp(n,r)}}function wp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mp(n,t))return;e.uniform2iv(this.addr,t),hp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mp(n,t))return;e.uniform3iv(this.addr,t),hp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mp(n,t))return;e.uniform4iv(this.addr,t),hp(n,t)}}function tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mp(n,t))return;e.uniform2uiv(this.addr,t),hp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mp(n,t))return;e.uniform3uiv(this.addr,t),hp(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mp(n,t))return;e.uniform4uiv(this.addr,t),hp(n,t)}}function am(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function om(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?am(rp):np,n.setTexture2D(t||a,i)}function sm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||op,i)}function cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?am(ip):sp,n.setTextureCube(t||a,i)}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ap,i)}function um(e,t){e.uniform1fv(this.addr,t)}function dm(e,t){let n=pp(t,this.size,2);e.uniform2fv(this.addr,n)}function fm(e,t){let n=pp(t,this.size,3);e.uniform3fv(this.addr,n)}function pm(e,t){let n=pp(t,this.size,4);e.uniform4fv(this.addr,n)}function mm(e,t){let n=pp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hm(e,t){let n=pp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gm(e,t){let n=pp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _m(e,t){e.uniform1iv(this.addr,t)}function vm(e,t){e.uniform2iv(this.addr,t)}function ym(e,t){e.uniform3iv(this.addr,t)}function bm(e,t){e.uniform4iv(this.addr,t)}function xm(e,t){e.uniform1uiv(this.addr,t)}function Sm(e,t){e.uniform2uiv(this.addr,t)}function Cm(e,t){e.uniform3uiv(this.addr,t)}function wm(e,t){e.uniform4uiv(this.addr,t)}function Tm(e,t,n){let r=this.cache,i=t.length,a=gp(n,i),o;mp(r,a)||(e.uniform1iv(this.addr,a),hp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?am(rp):np;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Em(e,t,n){let r=this.cache,i=t.length,a=gp(n,i);mp(r,a)||(e.uniform1iv(this.addr,a),hp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||op,a[e])}function eh(e,t,n){let r=this.cache,i=t.length,a=gp(n,i),o;mp(r,a)||(e.uniform1iv(this.addr,a),hp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?am(ip):sp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function th(e,t,n){let r=this.cache,i=t.length,a=gp(n,i);mp(r,a)||(e.uniform1iv(this.addr,a),hp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ap,a[e])}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _p;case 35664:return vp;case 35665:return yp;case 35666:return bp;case 35674:return xp;case 35675:return Sp;case 35676:return Cp;case 5124:case 35670:return wp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ep;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return rm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return hm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return xm;case 36294:return Sm;case 36295:return Cm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return eh;case 36289:case 36303:case 36311:case 36292:return th}}(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function oh(e,t){e.seq.push(t),e.map[t.id]=t}function sh(e,t,n){let r=e.name,i=r.length;for(ah.lastIndex=0;;){let a=ah.exec(r),o=ah.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){oh(n,l===void 0?new nh(s,e,t):new rh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ih(s),oh(n,e)),n=e}}}var ch=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);sh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var uh=37297,dh=0,fh=new _n;function ph(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var mh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hh=new q;function gh(e){return e!==``}function _h(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yh=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(e){return e.replace(yh,xh)}function xh(e,t){let n=_d[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bh(n)}var Sh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(e){return e.replace(Sh,wh)}function wh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Th(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},eg={302:`ENVMAP_MODE_REFRACTION`},tg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ng(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Eh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:tg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gh).join(`
`)).length>0&&(g+=`
`)):(h=[Th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gh).join(`
`),g=[Th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_d.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mh[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_d.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(fh,xn.workingColorSpace,e);let t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(hh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hh.x.toFixed(4)}, ${hh.y.toFixed(4)}, ${hh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gh).join(`
`)),o=bh(o),o=_h(o,n),o=vh(o,n),s=bh(s),s=_h(s,n),s=vh(s,n),o=Ch(o),s=Ch(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lh(i,i.VERTEX_SHADER,v),x=lh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ph(i,b,`vertex`),n=ph(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ch(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,uh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rg=0,ig=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ag(e),t.set(e,n)),n}},ag=class{constructor(e){this.id=rg++,this.code=e,this.usedTimes=0}};function og(e,t,n,r,i,a){let o=new xr,s=new ig,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,ee=L&&x.isPMREMTexture===!0,R=!!i.aoMap,z=!!i.lightMap,B=!!i.bumpMap&&i.wireframe===!1,te=!!i.normalMap,ne=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,V=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=oe&&!!i.anisotropyMap,me=se&&!!i.clearcoatMap,he=se&&!!i.clearcoatNormalMap,ge=se&&!!i.clearcoatRoughnessMap,_e=ce&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,H=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?at.length-1:null,envMapSize:ee?at[0].width:null,aoMap:R,lightMap:z,bumpMap:B,normalMap:te,displacementMap:ne,emissiveMap:re,normalMapObjectSpace:te&&i.normalMapType===1,normalMapTangentSpace:te&&i.normalMapType===0,packedNormalMap:te&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:pe,clearcoat:se,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:ce,diffuseRoughnessMap:_e,dispersion:V,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:B&&p(i.bumpMap.channel),normalMapUv:te&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(te||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&te===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:H&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(H&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tf[t];n=nl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ng(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ug(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cg),r.length>1&&r.sort(t||lg),i.length>1&&i.sort(t||lg)}}}function dg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ug,e.set(t,[i])):n>=r.length?(i=new ug,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new bi};break;case`SpotLight`:n={position:new q,direction:new q,color:new bi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new bi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new bi,groundColor:new bi};break;case`RectAreaLight`:n={color:new bi,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var pg=0;function mg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hg(e){let t=new fg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(mg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gg(e){let t=new hg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _g(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gg(e),t.set(n,[a])):r>=i.length?(a=new gg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`,bg=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],xg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Sg=new ur,Cg=new q,wg=new q;function Tg(e,t,n){let r=new fc,i=new pn,a=new pn,o=new ar,s=new ll,c=new ul,l={},d=n.maxTextureSize,f={0:1,1:0,2:2},m=new al({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pn},radius:{value:4}},vertexShader:vg,fragmentShader:yg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new xo;g.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ws(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sr(i.x,i.y,{format:I,type:C,minFilter:p,magFilter:p,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new _c(i.x,i.y,S),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u}else l.isPointLight?(f.map=new vd(i.x),f.map.depthTexture=new vc(i.x,x)):(f.map=new sr(i.x,i.y),f.map.depthTexture=new _c(i.x,i.y,x)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cg.setFromMatrixPosition(l.matrixWorld),e.position.copy(Cg),wg.copy(e.position),wg.add(bg[t]),e.up.copy(xg[t]),e.lookAt(wg),e.updateMatrixWorld(),n.makeTranslation(-Cg.x,-Cg.y,-Cg.z),Sg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Sg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:I,type:C}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Eg(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):te(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):te(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new ar().fromArray(F),ee=new ar().fromArray(I);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),B(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),B(e.CULL_FACE),ie(0);function B(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function te(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(te(e.BLEND),p=!1);else if(p===!1&&(B(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?te(e.CULL_FACE):(B(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(B(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):te(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:B,disable:te,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?te(e.CULL_FACE):B(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):te(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?B(e.SCISSOR_TEST):te(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e_(e,t,n,r,i,a,o){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new pn,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function D(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){R(e.target)}function ee(e){z(e.target)}function R(e){e.removeEventListener(`dispose`,L),I(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&B(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function z(t){t.removeEventListener(`dispose`,ee),I(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&R(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function B(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let te=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xn.getPrimaries(xn.workingColorSpace),r=o.colorSpace===``?null:xn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h),C;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ie={[s]:e.REPEAT,[c]:e.CLAMP_TO_EDGE,[l]:e.MIRRORED_REPEAT},ae={[u]:e.NEAREST,[d]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[p]:e.LINEAR,[m]:e.LINEAR_MIPMAP_NEAREST,[h]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=u,s=s!==1003&&s!==1006&&a.mipmaps.length>0?d:u),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&B(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function V(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=o.colorSpace===``?null:xn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=_e(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=P(o,r);if(o.isDepthTexture)m=M(o.format===N,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=V(n.start,r.width,4),c=V(t.start,r.width,4);n.start<=i+1&&a===c&&V(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=md(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=md(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,he(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);ge(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),F(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?z(t):R(t))}C.clear(),b.clear()}}function t_(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,i_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new al({vertexShader:n_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ws(new Cc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a_=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new i_,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new pn,T=null,D=null,O=new Su;O.viewport=new ar;let k=new Su;k.viewport=new ar;let A=[O,k],P=new rd,F=null,I=null;function L(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,R);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}F=null,I=null,h.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function R(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function z(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,R),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?N:M,a=v.stencil?E:x);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new sr(d.textureWidth,d.textureHeight,{format:j,type:g,depthTexture:new _c(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new sr(f.framebufferWidth,f.framebufferHeight,{format:j,type:g,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;z(P,i);for(let e=0;e<a.length;e++)z(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let B=null,te=new hd;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Su,o.layers.enable(n),o.viewport=new ar,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new yc,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}B&&B(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},o_=new ur,s_=new _n;s_.set(-1,0,0,0,1,0,0,0,1);function c_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d_=null,f_=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=g}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let v=m,b=new Set([ee,L,F]),S=new Set([g,x,y,E,w,T]),D=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,te=null,ne=null,re=null;this._outputColorSpace=ft;let ie=0,ae=0,oe=null,se=-1,ce=null,V=new ar,le=new ar,ue=null,de=new bi(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new ar(0,0,pe,me),ye=new ar(0,0,pe,me),be=!1,xe=new fc,Se=new mc,Ce=!1,we=!1,Te=new ur,Ee=new q,et=new ar,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return oe===null?he:1}let H=n;function it(e,n){return t.getContext(e,n)}let at,ot,U,st,ct,lt,ut,dt,pt,mt,ht,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),H===null){let t=`webgl2`;if((H=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),G(`WebGLRenderer: `+e.message),e}function an(){at=new xf(H),at.init(),tn=new t_(H,at),ot=new lf(H,at,e,tn),U=new Eg(H,at),ot.reversedDepthBuffer&&f&&U.buffers.depth.setReversed(!0),te=H.createFramebuffer(),ne=H.createFramebuffer(),re=H.createFramebuffer(),st=new wf(H),ct=new sg,lt=new e_(H,at,U,ct,ot,tn,st),ut=new bf(R),dt=new gd(H),nn=new sf(H,dt),pt=new Sf(H,dt,st,nn),mt=new Ef(H,pt,dt,nn,st),Tt=new Tf(H,ot,lt),xt=new uf(ct),ht=new og(R,ut,at,ot,nn,xt),gt=new c_(R,ct),_t=new dg,vt=new _g(at),wt=new of(R,ut,U,mt,_,s),Ct=new Tg(R,mt,ot),rn=new l_(H,st,ot,U),Et=new cf(H,at,st),en=new Cf(H,at,st),st.programs=ht.programs,R.capabilities=ot,R.extensions=at,R.properties=ct,R.renderLists=_t,R.shadowMap=Ct,R.state=U,R.info=st}v!==1009&&(P=new tp(v,t.width,t.height,o,r,i));let K=new a_(R,H);function on(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),z=!0}function sn(){St(`WebGLRenderer: Context Restored.`),z=!1;let e=st.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),st.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function cn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),ct.remove(e)}(t)}function un(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),Ce===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=K,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){K.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(V)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),U.viewport(V.copy(ve).multiplyScalar(rt()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),U.scissor(le.copy(ye).multiplyScalar(rt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){U.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=b.has(t)}if(e){let e=oe.texture.type,t=S.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,H.clearBufferuiv(H.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,H.clearBufferiv(H.COLOR,0,O))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),P!==null&&P.dispose(),wt.dispose(),_t.dispose(),vt.dispose(),lt.dispose(),ct.dispose(),ut.dispose(),mt.dispose(),pt.dispose(),nn.dispose(),rn.dispose(),ht.dispose(),K.dispose(),K.removeEventListener(`sessionstart`,fn),K.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=tt),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ut.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_=R.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ct.get(r),x=j.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;xt.setState(r,e,t)}let S=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(w=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let T=b.currentProgram;(S===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=ct.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):Sn(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,T,b));let E=!1,D=!1,O=!1,A=T.getUniforms(),M=b.uniforms;if(U.useProgram(T.program)&&(O=D=E=!0),r.id!==se&&(se=r.id,D=!0),E||ce!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,Ee.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,x.state.sunShadowMap,lt),x.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,x.state.directionalShadowMap,lt),x.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,x.state.spotShadowMap,lt),x.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,x.state.pointShadowMap,lt)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,lt),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,lt),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,lt));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Tt.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(d_===null&&(d_=new Es(u_,16,16,I,C),d_.name=`DFG_LUT`,d_.minFilter=p,d_.magFilter=p,d_.wrapS=c,d_.wrapT=c,d_.generateMipmaps=!1,d_.needsUpdate=!0),d_)),D){if(A.setValue(H,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,O),a&&r.fog===!0&&gt.refreshFogUniforms(M,a),gt.refreshMaterialUniforms(M,r,he,me,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}ch.upload(H,Cn(b),M,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ch.upload(H,Cn(b),M,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,T),rn.bind(n,T)}}return T}(e,t,n,r,i);U.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=pt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?f!=null&&(m=Math.max(m,0),h=Math.min(h,f.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;nn.setup(i,r,s,n,l);let _,v=Et;if(l!==null&&(_=dt.get(l),(v=en).setIndex(_)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*rt()),v.setMode(H.LINES)):v.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*rt()),i.isLineSegments?v.setMode(H.LINES):i.isLineLoop?v.setMode(H.LINE_LOOP):v.setMode(H.LINE_STRIP)}else i.isPoints?v.setMode(H.POINTS):i.isSprite&&v.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?dt.get(l).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),j=vt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),B!==null&&B.updateLights(j.state.lightsArray),we=this.localClippingEnabled,(Ce=xt.init(this.clippingPlanes,we))===!0&&xt.setGlobalState(this.clippingPlanes,t),B!==null&&Ct.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),j=N.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new hd;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=mt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,et.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,et.z,s,t)}}else a.visible&&A.push(e,i,a,n,et.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&xt.setGlobalState(R.clippingPlanes,n),r&&U.viewport(V.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?C:g,minFilter:h,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||V;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),l=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(de),(fe=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),nt&&wt.render(n);let u=R.toneMapping;R.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&xt.setGlobalState(R.clippingPlanes,r),vn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,l),R.setClearColor(de,fe),d!==void 0&&(r.viewport=d),R.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=tt);let r=ct.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ht.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ch.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,K.setAnimationLoop(e),e===null?mn.stop():mn.start()},K.addEventListener(`sessionstart`,fn),K.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=K.enabled===!0&&K.isPresenting===!0,r=P!==null&&(oe===null||n)&&P.begin(R,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(t),t=K.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,oe),j=vt.get(e,N.length),j.init(t),j.state.textureUnits=lt.getTextureUnits(),N.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,yt,t.reversedDepth),we=this.localClippingEnabled,Ce=xt.init(this.clippingPlanes,we),A=_t.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,R.sortObjects)}hn(e,t,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(j.state.lightsArray),R.sortObjects===!0&&A.sort(ge,_e),(nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1)&&wt.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&xt.beginShadows();let i=j.state.shadowsArray;if(Ct.render(i,e,t),Ce===!0&&xt.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);nt&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(A,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),nt&&wt.render(e),gn(A,e,t)}oe!==null&&ae===0&&(lt.updateMultisampleRenderTarget(oe),lt.updateRenderTargetMipmap(oe)),r&&P.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),nn.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(j=N[N.length-1],lt.setTextureUnits(j.state.textureUnits),Ce===!0&&xt.setGlobalState(R.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),V.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,U.viewport(V),U.scissor(le),U.setScissorTest(ue),se=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,V.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else V.copy(ve).multiplyScalar(he).round(),le.copy(ye).multiplyScalar(he).round(),ue=be;if(n!==0&&(r=te),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(V),U.scissor(le),U.setScissorTest(ue),i){let r=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ct.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,ne),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,U.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},p_={min:1.8,max:600},m_=class{H;dach;x=0;y=0;h=40;v=12;kurs=0;wznos=0;przechyl=0;dist=0;macha=0;constructor(e,t=()=>0){this.H=e,this.dach=t}dno(){let e=-1e9;for(let t=0;t<=1.4;t+=.2){let n=this.x+Math.sin(this.kurs)*this.v*t,r=this.y+Math.cos(this.kurs)*this.v*t;e=Math.max(e,this.H(n,r)+this.dach(n,r)+p_.min)}return e}start(e,t,n,r=28){this.x=e,this.y=t,this.kurs=n,this.h=this.H(e,t)+r,this.v=12,this.wznos=this.przechyl=0}krok(e,t){let n=t=>1-Math.exp(-e*t),r=Math.max(0,this.h-this.H(this.x,this.y)),i=(t.gaz>0?28:t.gaz<0?4:13)*(1+r/500);this.v+=(i-this.v)*n(.9),this.przechyl+=(t.skret*.75-this.przechyl)*n(3.2),this.kurs+=this.przechyl*e*(1.15-this.v*.012),this.wznos+=(t.gora*(6+this.v*.25)*Math.min(4,1+r/90)-this.wznos)*n(2.6),this.x+=Math.sin(this.kurs)*this.v*e,this.y+=Math.cos(this.kurs)*this.v*e,this.dist+=this.v*e;let a=this.H(this.x,this.y);this.h+=this.wznos*e;let o=this.dno();this.wznos<0&&(this.wznos=Math.max(this.wznos,-Math.max(0,this.h-o)*2.2)),this.h<o&&(this.h+=(o-this.h)*n(5),this.wznos=Math.max(0,this.wznos)),this.h>a+p_.max&&(this.h=a+p_.max,this.wznos=Math.min(0,this.wznos)),this.macha+=e*(this.wznos>.8||t.gaz>0?9:2.2)}},h_=class{root=new pi;skrz=[];mats=[];constructor(){let e=(e,t=0)=>{let n=new sl({color:e,roughness:.85,side:t});return this.mats.push(n),n},t=e(`#f1efe8`),n=e(`#f1efe8`,2),r=e(`#1d1e20`,2),i=e(`#c4401f`),a=(e,t,n,r,i,a,o)=>{let s=new ws(new wc(1,18,12),e);return s.position.set(t,n,r),s.scale.set(i,a,o),s.castShadow=!0,this.root.add(s),s},o=(e,t,n,r,i)=>{let a=new q(...t),o=new q(...n),s=new ws(new Sc(i,r,a.distanceTo(o),10),e);s.position.copy(a).lerp(o,.5),s.quaternion.setFromUnitVectors(new q(0,1,0),o.clone().sub(a).normalize()),this.root.add(s)};a(t,0,0,0,.12,.115,.3),o(t,[0,.03,-.22],[0,.07,-.56],.065,.034),a(t,0,.075,-.6,.043,.043,.065),o(i,[0,.07,-.64],[0,.045,-.86],.017,.004);for(let e of[-1,1])o(i,[e*.035,-.05,.2],[e*.03,-.03,.78],.011,.009),a(r,e*.03,.085,-.625,.008,.008,.008);let s=(e,t,n)=>{let r=new xo,i=[];for(let e=0;e<n.length-1;e++){let[r,a,o]=n[e],[s,c,l]=n[e+1],u=(e,n,r,i)=>[t*e,.035*Math.sin(i*Math.PI)-.02*i,n+(r-n)*i];for(let e=0;e<4;e++){let n=e/4,d=(e+1)/4,f=[u(r,a,o,n),u(s,c,l,n),u(s,c,l,d),u(r,a,o,d)];for(let e of t>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])i.push(...f[e])}}r.setAttribute(`position`,new oo(i,3)),r.computeVertexNormals();let a=new ws(r,e);return a.castShadow=!0,a},c=s(n,1,[[-.09,.2,.44],[0,.2,.49],[.09,.2,.44]]);this.root.add(c);for(let e of[-1,1]){let t=new pi,i=new pi;t.position.set(e*.08,.05,-.06),i.position.x=e*.45,t.add(s(n,e,[[0,-.13,.09],[.45,-.19,.05]]),s(r,e,[[0,.09,.22],[.45,.05,.2]]),i),i.add(s(n,e,[[0,-.19,.05],[.3,-.14,-.05]])),i.add(s(r,e,[[0,.05,.2],[.3,-.05,.19]]));for(let t=0;t<6;t++){let n=s(r,e,[[0,-.028,.028],[.36-t*.012,-.012,.012]]);n.position.set(e*.27,.005*t,-.115+t*.05),n.rotation.y=-e*(.05+t*.13),i.add(n)}this.root.add(t),this.skrz.push([t,i,e])}this.root.visible=!1,this.root.scale.setScalar(1.15)}update(e,t){if(this.root.visible=t,!t)return;let n=Math.sin(e.macha),r=e.wznos>.8||e.v>15?.5:.07;for(let[t,i,a]of this.skrz)t.rotation.z=a*(.1+n*r),i.rotation.z=a*(-.06+Math.sin(e.macha-.9)*r*.7);this.root.position.set(e.x,e.h,-e.y),this.root.rotation.set(Math.atan2(e.wznos,e.v)*.6,-e.kurs,-e.przechyl*.9,`YXZ`)}},g_=[{c:[-266.5,258],L:18,W:6.8,n:4,mury:[[[-277.3,273.6],[-277.3,242]],[[-255.8,273.6],[-255.8,242]]],tuje:[[[-276.2,272.5],[-276.2,243.5]],[[-257,272.5],[-257,243.5]]]}],__=e=>g_.some(t=>Math.abs(e[0]-t.c[0])<t.W/2+1.5&&Math.abs(e[1]-t.c[1])<t.L/2+1.5),v_=[`MYJNIA`,`24h`,`WJAZD`],y_={bg:`#1f5fae`,fg:`#ffffff`,px:44,pad:16};function b_(e){let t=typeof e==`number`?e>>>0:[...e].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619)>>>0,0x811c9dc5);return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var x_=(e,t,n)=>e<t?t:e>n?n:e,S_=(e,t,n)=>e+(t-e)*n,C_=(e,t,n)=>{let r=x_((n-e)/(t-e),0,1);return r*r*(3-2*r)};function w_(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o[1]>t!=s[1]>t&&e<(s[0]-o[0])*(t-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r}var T_={bg:`#1d3f8f`,fg:`#ffffff`,px:26,pad:13},E_=new ur,e1=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new q,new q,new q,new q],far:[new q,new q,new q,new q]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return E_.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(E_)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(E_);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},t1={lights_fragment_begin:`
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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

	#endif

#endif

#if defined( RE_IndirectSpecular )

	// Same lookups as the environment map in lights_fragment_maps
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

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+_d.lights_pars_begin},n1=new ur,r1=new e1({webGL:!0}),i1=new q,a1=new q,o1=new da,s1=[],c1=[],l1=new ur,u1=new ur,d1=new q(0,1,0),f1=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new q(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new e1({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new Tu(0xffffff,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.min(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:n(this.cascades,e.near,t,this.breaks);break;case`logarithmic`:r(this.cascades,e.near,t,this.breaks);break;case`practical`:i(this.cascades,e.near,t,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,e.near,t,this.breaks)}function n(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function i(e,t,i,a,o){s1.length=0,c1.length=0,r(e,t,i,c1),n(e,t,i,s1);for(let t=1;t<e;t++)o.push(fn.lerp(s1[t-1],c1[t-1],a));o.push(1)}}update(){let e=this.camera,t=this.frustums;l1.lookAt(a1,this.lightDirection,d1),u1.copy(l1).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;n1.multiplyMatrices(u1,e.matrixWorld),t[n].toSpace(n1,r1);let s=r1.vertices.near,c=r1.vertices.far;o1.makeEmpty();for(let e=0;e<4;e++)o1.expandByPoint(s[e]),o1.expandByPoint(c[e]);o1.getCenter(i1),i1.z=o1.max.z+this.lightMargin,i1.x=Math.floor(i1.x/a)*a,i1.y=Math.floor(i1.y/o)*o,i1.applyMatrix4(l1),r.position.copy(i1),r.target.position.copy(i1),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){_d.lights_fragment_begin=t1.lights_fragment_begin,_d.lights_pars_begin=t1.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new pn);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},p1=2.12,m1=[`skrytki|0`,`skrytki|1`,...[`inpost`,`orlen`,`dhl`,`allegro`,`dpd`].flatMap(e=>[`ekran|${e}`,`pas|${e}`])],h1={inpost:{bok:`#eceded`,pas:`#2f3336`,napis:`#ffffff`,ekran:`#f2c61f`,tekst:`Paczkomat 24h`},orlen:{bok:`#eeeeec`,pas:`#c8202a`,napis:`#ffffff`,ekran:`#c8202a`,tekst:`Automat paczkowy`},dhl:{bok:`#f2c318`,pas:`#f2c318`,napis:`#b8161c`,ekran:`#b8161c`,tekst:`Automat paczkowy 24/7`},allegro:{bok:`#e9e7e2`,pas:`#e4602a`,napis:`#ffffff`,ekran:`#e4602a`,tekst:`Automat paczkowy`},dpd:{bok:`#8f9294`,pas:`#5c6062`,napis:`#ffffff`,ekran:`#b3202c`,tekst:`Automat paczkowy`}},Y=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=[(t[0]-e[0])/n,(t[1]-e[1])/n];return{L:n,d:r,P:(t,n,i=0)=>[e[0]+r[0]*t+r[1]*i,n,-(e[1]+r[1]*t-r[0]*i)],r:[r[0],0,-r[1]]}};function X(e,t,n,r,i,a,o,s,c,l){let{P:u}=t,d=(t,r,i,a)=>e.quad(n,t,r,i,a,l);e.fine?e.listwa(n,u,r,i,a,o,s,c,l):(d(u(r,a,c),u(i,a,c),u(i,o,c),u(r,o,c)),d(u(r,o,c),u(i,o,c),u(i,o,s),u(r,o,s)),d(u(i,a,c),u(i,a,s),u(i,o,s),u(i,o,c)),d(u(r,a,s),u(r,a,c),u(r,o,c),u(r,o,s)),d(u(r,a,s),u(i,a,s),u(i,a,c),u(r,a,c)))}var g1=class{n;m;cv=document.createElement(`canvas`);g;x=4;y=4;row=0;cache=new Map;mat;tex;constructor(e=2048,t=e){this.n=e,this.m=t,this.cv.width=e,this.cv.height=t,this.g=this.cv.getContext(`2d`),this.tex=new gc(this.cv),this.tex.colorSpace=ft,this.tex.anisotropy=8,this.mat=new sl({map:this.tex,roughness:.45,vertexColors:!0,alphaTest:.5})}cell(e,t,n,r){let i=this.cache.get(e);if(i)return i;if(this.x+t+4>this.n&&(this.x=4,this.y+=this.row+6,this.row=0),this.y+n>this.m)throw Error(`Atlas napisów jest pełny`);this.g.save(),this.g.translate(this.x,this.y),r(this.g),this.g.restore();let a=[this.x/this.n,1-(this.y+n)/this.m,(this.x+t)/this.n,1-this.y/this.m];return this.x+=t+6,this.row=Math.max(this.row,n),this.cache.set(e,a),this.tex.needsUpdate=!0,a}panel(e,t,n,r,i,a){let o=(e,t)=>[n[0]+r[0]*i*e,n[1]+a*t,n[2]+r[2]*i*e],[s,c,l,u]=t,d=o(-.5,-.5),f=o(.5,-.5),p=o(.5,.5),m=o(-.5,.5);e.tri(`napisy`,d,f,p,[s,c],[l,c],[l,u]),e.tri(`napisy`,d,p,m,[s,c],[l,u],[s,u])}text(e,t){let n=t.px??64,r=t.pad??n*.35,i=`${t.weight??700} ${n}px "Segoe UI",Arial,sans-serif`;this.g.font=i;let a=Math.ceil(this.g.measureText(e).width+r*2),o=Math.ceil(n*1.35+r*.4);return{uv:this.cell(`t|${e}|${JSON.stringify(t)}`,a,o,r=>{r.fillStyle=t.bg,r.fillRect(0,0,a,o),t.border&&(r.strokeStyle=t.border,r.lineWidth=n*.07,r.strokeRect(n*.1,n*.1,a-n*.2,o-n*.2)),r.font=i,r.fillStyle=t.fg,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,a/2,o/2+n*.04)}),ratio:a/o}}plate(e,t,n,r){let i=t.lastIndexOf(` `),a=t.slice(0,i),o=t.slice(i+1).slice(0,7),s=[-r[2],0,r[0]],c=(e,t,i)=>[n[0]+r[0]*e+s[0]*i,n[1]+t,n[2]+r[2]*e+s[2]*i],l=this.glyphs;if(!l)return;this.panel(e,l.bg,c(0,0,0),r,.42,.273);let u=l.names[a];u&&this.panel(e,u,c(0,.075,.003),r,.378,.056);let d=Math.min(.088,.36/o.length);[...o].forEach((t,n)=>{let i=l.dig[t.toLowerCase()];i&&this.panel(e,i,c((n-(o.length-1)/2)*d,-.036,.003),r,d,.14)})}glyphs;makeGlyphsOnce(e){this.glyphs||this.makeGlyphs([...new Set(e.buildings.filter(e=>e.tags[`addr:housenumber`]).map(e=>e.tags[`addr:street`]??e.tags[`addr:place`]??``))].filter(Boolean))}info(e,t,n,r){return{glyphs:this.glyphs,signs:Object.fromEntries(e.map(e=>[e,this.sign(e)])),texts:Object.fromEntries([...t.map(e=>[e,this.text(e,{bg:`#f4f3ec`,fg:`#1d2a33`,px:30,pad:70})]),...n.map(e=>[e,this.text(e,r(e))])])}}makeGlyphs(e){let t=`"Segoe UI",Arial`,n=this.cell(`nr|tlo`,200,130,e=>{e.fillStyle=`#1d3f8f`,e.fillRect(0,0,200,130),e.strokeStyle=`#fff`,e.lineWidth=4,e.strokeRect(6,6,188,118)}),r=(e,t,n,r,i)=>this.cell(e,n,r,e=>{e.fillStyle=`#fff`,e.font=i,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n/2,r*.54,n-2)});return this.glyphs={bg:n,dig:Object.fromEntries([...`0123456789abcdefghijklmnop/-.`].map(e=>[e,r(`nr|${e}`,e,42,67,`700 58px ${t}`)])),names:Object.fromEntries(e.map(e=>[e,r(`nm|${e}`,e,180,27,`600 23px ${t}`)]))}}address(e){let t=e.lastIndexOf(` `),n=e.slice(0,t),r=e.slice(t+1);return this.cell(`a|${e}`,200,130,e=>{e.fillStyle=`#1d3f8f`,e.fillRect(0,0,200,130),e.strokeStyle=`#fff`,e.lineWidth=4,e.strokeRect(6,6,188,118),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 24px "Segoe UI",Arial`,e.fillText(n,100,28,176),e.font=`700 66px "Segoe UI",Arial`,e.fillText(r,100,82,176)})}banner(e,t,n,r){let i=Math.min(900,Math.round(150*r));return this.cell(`b|${e.join(`|`)}|${t}|${i}`,i,150,r=>{r.fillStyle=t,r.fillRect(0,0,i,150);for(let e=0;e<9;e++){let t=e*137%i,n=r.createLinearGradient(t,0,t+60,0);n.addColorStop(0,`#0000`),n.addColorStop(.5,e%2?`#0000001c`:`#ffffff1c`),n.addColorStop(1,`#0000`),r.fillStyle=n,r.fillRect(t,0,60,150)}r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=n;let a=Math.min(74,126/e.length);e.forEach((t,n)=>{r.font=`800 ${a*(n?.72:.92)}px "Segoe UI",Arial,sans-serif`,r.fillText(t,i/2,75+(n-(e.length-1)/2)*a*.98,i*.92)})})}sign(e){let t=e=>{e.fillStyle=e.strokeStyle=`#111`,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.arc(134,92,9,0,7),e.fill(),e.lineWidth=15,e.beginPath(),e.moveTo(131,112),e.lineTo(126,142),e.stroke(),e.lineWidth=9,e.beginPath(),e.moveTo(126,142),e.lineTo(143,164),e.lineTo(148,188),e.moveTo(126,142),e.lineTo(116,166),e.lineTo(100,184),e.stroke(),e.lineWidth=6,e.beginPath(),e.moveTo(132,112),e.lineTo(150,130),e.lineTo(160,128),e.moveTo(129,112),e.lineTo(110,126),e.lineTo(108,140),e.stroke()},n=e=>{e.beginPath(),e.roundRect(0,0,256,256,16),e.fillStyle=`#fff`,e.fill(),e.beginPath(),e.roundRect(7,7,242,242,12),e.fillStyle=`#0b4ea2`,e.fill()};if(/^(skrytki|ekran|pas)\|/.test(e)){let t=e.startsWith(`pas`),n=t?520:96,r=t?50:440;return{w:1,h:1,uv:this.cell(e,n,r,t=>function(e,t,n,r){let[i,a]=t.split(`|`);if(i===`pas`){let t=h1[a];e.fillStyle=t.pas,e.fillRect(0,0,n,r),e.fillStyle=t.napis,e.font=`700 ${r*.62}px "Segoe UI",Arial,sans-serif`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillText(t.tekst,n/2,r*.54,n*.94);return}if(e.fillStyle=`#ffffff`,e.fillRect(0,0,n,r),e.fillStyle=`#5b5f61`,e.fillRect(0,0,2,r),i===`skrytki`){let t=a===`0`?[3,1,1,2,1,1,2,3]:[2,2,1,1,1,1,3,1,2],i=t.reduce((e,t)=>e+t,0),o=0;for(let a of t){let t=r*a/i,s=e.createLinearGradient(0,o,0,o+t);s.addColorStop(0,`#ffffff`),s.addColorStop(1,`#eceded`),e.fillStyle=s,e.fillRect(3,o+2,n-5,t-3),e.strokeStyle=`#6d7173`,e.lineWidth=1.6,e.strokeRect(2.5,o+1.5,n-4,t-2),e.fillStyle=`#a9adaf`,e.fillRect(n-13,o+t/2-4,5,8),o+=t}return}let o=h1[a];e.fillStyle=`#34383b`,e.fillRect(3,0,n-5,r),e.fillStyle=o.ekran,e.fillRect(3,0,n-5,r*.2);let s=e.createLinearGradient(0,r*.27,n,r*.42);s.addColorStop(0,`#dcebf3`),s.addColorStop(1,`#7fa9c2`),e.fillStyle=`#0f1214`,e.fillRect(n*.12,r*.255,n*.76,r*.185),e.fillStyle=s,e.fillRect(n*.17,r*.268,n*.66,r*.158),e.fillStyle=`#ffffff`,e.fillRect(n*.24,r*.3,n*.4,r*.018),e.fillRect(n*.24,r*.335,n*.52,r*.014),e.fillStyle=o.ekran,e.fillRect(n*.24,r*.372,n*.3,r*.03),e.fillStyle=`#0f1214`,e.fillRect(n*.2,r*.475,n*.28,r*.05),e.fillStyle=`#8f9497`,e.fillRect(n*.58,r*.475,n*.24,r*.05),e.fillStyle=`#e9eaea`,e.fillRect(6,r*.58,n-11,r*.4),e.strokeStyle=`#6d7173`,e.lineWidth=1.6,e.strokeRect(6,r*.58,n-11,r*.4)}(t,e,n,r))}}if(e===`U-3`)return{w:.62,h:.62,uv:this.cell(e,256,256,e=>{e.fillStyle=`#c21d1a`,e.fillRect(0,0,256,256),e.fillStyle=`#f4f3ef`;for(let t of[-30,130])e.beginPath(),e.moveTo(t,0),e.lineTo(t+62,0),e.lineTo(t+146,128),e.lineTo(t+62,256),e.lineTo(t,256),e.lineTo(t+84,128),e.fill()})};if(e===`D-6`)return{w:.6,h:.6,uv:this.cell(e,256,256,e=>{n(e),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(128,34),e.lineTo(226,206),e.lineTo(30,206),e.fill(),e.fillStyle=`#111`;for(let t=0;t<5;t++)e.fillRect(62+t*28,190,15,8);t(e)}),under:this.sign(`T-27`)};if(e===`D-6s`){let e=this.sign(`D-6`);return{w:e.w,h:e.h,uv:e.uv}}if(e===`A-7`)return{w:.75,h:.66,uv:this.cell(e,256,224,e=>{let t=(t,n)=>{e.beginPath(),e.moveTo(t*1.75,t),e.lineTo(256-t*1.75,t),e.lineTo(128,222-t*2),e.closePath(),e.fillStyle=n,e.fill()};t(0,`#fff`),t(5,`#b8141b`),t(28,`#f2c21a`)})};if(e===`T-27`)return{w:.6,h:.6,uv:this.cell(e,256,256,e=>{e.beginPath(),e.roundRect(0,0,256,256,16),e.fillStyle=`#111`,e.fill(),e.beginPath(),e.roundRect(7,7,242,242,12),e.fillStyle=`#f0a31a`,e.fill(),e.fillStyle=e.strokeStyle=`#111`,e.lineCap=`round`,e.beginPath(),e.arc(140,72,24,0,7),e.fill(),e.lineWidth=9,e.beginPath(),e.moveTo(160,62),e.lineTo(184,54),e.moveTo(160,78),e.lineTo(184,88),e.stroke(),e.beginPath(),e.moveTo(138,98),e.lineTo(176,168),e.lineTo(104,168),e.fill(),e.lineWidth=11,e.beginPath(),e.moveTo(128,168),e.lineTo(112,222),e.moveTo(154,168),e.lineTo(180,216),e.moveTo(134,112),e.lineTo(86,104),e.moveTo(144,112),e.lineTo(190,136),e.stroke(),e.lineWidth=6,e.beginPath(),e.moveTo(86,118),e.lineTo(74,62),e.stroke(),e.fillStyle=`#c8161d`,e.beginPath(),e.arc(70,46,24,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(70,46,12,0,7),e.fill()})};if(e===`D-15`)return{w:.6,h:.6,uv:this.cell(e,256,256,e=>{n(e),e.fillStyle=`#fff`,e.fillRect(40,56,176,144),e.fillStyle=`#111`,e.beginPath(),e.roundRect(56,92,144,62,8),e.fill(),e.fillStyle=`#fff`;for(let t=0;t<5;t++)e.fillRect(64+t*27,100,21,22);e.fillStyle=`#111`;for(let t of[84,170])e.beginPath(),e.arc(t,156,13,0,7),e.fill()})};let r=(e,t,n,r,i,a,o=999,s=700)=>{e.font=`${s} ${i}px "Segoe UI",Arial,sans-serif`,e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,o)};if(e===`B-20`)return{w:.75,h:.75,uv:this.cell(e,256,256,e=>{let t=(t,n)=>{e.beginPath();for(let n=0;n<8;n++){let r=(n+.5)/8*6.2832;e.lineTo(128+Math.cos(r)*t,128+Math.sin(r)*t)}e.closePath(),e.fillStyle=n,e.fill()};t(137,`#fff`),t(129,`#b8141b`),r(e,`STOP`,128,133,82,`#fff`,210)})};if(e===`B-33-40`)return{w:.7,h:.7,uv:this.cell(e,256,256,e=>{for(let[t,n]of[[127,`#fff`],[122,`#b8141b`],[90,`#fff`]])e.beginPath(),e.arc(128,128,t,0,7),e.fillStyle=n,e.fill();r(e,`40`,128,135,112,`#111`)})};if(e===`D-18`)return{w:.6,h:.6,uv:this.cell(e,256,256,e=>{n(e),r(e,`P`,128,138,190,`#fff`)})};if(e===`F-14`)return{w:.9,h:1.3,uv:this.cell(e,180,260,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,180,260),e.fillStyle=`#0b4ea2`,e.fillRect(5,5,170,250),e.strokeStyle=`#fff`,e.lineWidth=12,e.beginPath(),e.moveTo(90,208),e.lineTo(90,20),e.stroke();for(let[t,n]of[[78,`3,5m`],[160,`3,5t`]]){for(let[n,r]of[[40,`#b8141b`],[29,`#fff`]])e.beginPath(),e.arc(90,t,n,0,7),e.fillStyle=r,e.fill();r(e,n,90,t+2,25,`#111`,54)}r(e,`650 m`,90,233,27,`#fff`,110)})};if(e===`zwolnij`)return{w:.9,h:1.2,uv:this.cell(e,210,280,e=>{e.fillStyle=`#111`,e.fillRect(0,0,210,280),e.fillStyle=`#d6e21c`,e.fillRect(4,4,202,272),r(e,`Kierowco`,105,34,40,`#111`,190),r(e,`zwolnij!`,105,244,40,`#111`,190),e.beginPath(),e.moveTo(105,64),e.lineTo(190,212),e.lineTo(20,212),e.closePath(),e.fillStyle=`#e88a1a`,e.fill(),e.lineWidth=7,e.strokeStyle=`#a3331a`,e.stroke(),e.save(),e.translate(26,74),e.scale(.52,.62),t(e),e.translate(56,12),e.scale(.9,.9),t(e),e.restore()})};if(e.startsWith(`E-17a|`)){let t=e.slice(6);return{w:1.9,h:1.05,uv:this.cell(e,380,210,e=>{e.fillStyle=`#fff`,e.beginPath(),e.roundRect(0,0,380,104,10),e.fill(),e.fillStyle=`#0f7a45`,e.beginPath(),e.roundRect(5,5,370,94,7),e.fill(),r(e,t,190,54,50,`#fff`,350,600),e.fillStyle=`#111`,e.beginPath(),e.roundRect(46,108,288,102,8),e.fill(),e.fillStyle=`#fff`,e.fillRect(51,113,278,92),e.fillStyle=`#111`,e.beginPath(),e.moveTo(64,196);for(let[t,n]of[[64,172],[80,160],[96,172],[96,164],[122,164],[122,150],[130,126],[138,150],[138,168],[158,168],[158,152],[184,152],[184,170],[206,158],[228,170],[228,146],[250,146],[250,166],[278,166],[278,176],[316,176],[316,196]])e.lineTo(t,n);e.fill()})}}return null}},_1=100,v1=new bi;function y1(e){let t=new xo;return t.setAttribute(`position`,new ro(e.p,3)),t.setAttribute(`normal`,new ro(e.n,4,!0)),t.setAttribute(`uv`,new ro(e.uv,2)),t.setAttribute(`color`,new ro(e.c,4,!0)),t}var b1=class{one;bufs=new Map;cur=null;constructor(e=!1){this.one=e}fine=!1;firanki=!1;min=0;at(e,t){return this.cur=[Math.floor(e/_1),Math.floor(t/_1)],this}buf(e,t){let[n,r]=this.one?[0,0]:this.cur??[Math.floor(t[0]/_1),Math.floor(t[2]/_1)],i=`${e}|${n}|${r}`,a=this.bufs.get(i);return a||this.bufs.set(i,a={mat:e,k:[n,r],p:[],n:[],uv:[],c:[]}),a}tri(e,t,n,r,i,a,o,s=`#ffffff`,c){if(this.min&&(e===`siatka`||e===`panel`||e===`napisy`))return;let l=this.buf(e,t),u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],d=[r[0]-t[0],r[1]-t[1],r[2]-t[2]],f=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],p=Math.hypot(...f);if(!(p<1e-9)){f=[f[0]/p,f[1]/p,f[2]/p],l.p.push(...t,...n,...r),l.uv.push(...i,...a,...o);for(let e=0;e<3;e++)l.n.push(...c?c[e]:f);v1.set(s);for(let e=0;e<3;e++)l.c.push(v1.r,v1.g,v1.b)}}quad(e,t,n,r,i,a=`#ffffff`,o=[0,0]){let s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=Math.hypot(s[0],s[1],s[2])||1,l=s.map(e=>e/c),u=e=>{let n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r=n[0]*l[0]+n[1]*l[1]+n[2]*l[2];return[o[0]+r,o[1]+Math.sqrt(Math.max(0,n[0]**2+n[1]**2+n[2]**2-r*r))]},[d,f,p,m]=[u(t),u(n),u(r),u(i)];if(e===`szyba`&&a===`#ffffff`){if([d,f,p,m]=[[0,0],[1,0],[1,1],[0,1]],!this.firanki)a=`#dbe3e8`;else{let e=Math.sin(Math.floor(t[0]/2.4)*12.9+Math.floor(t[1]/1.6)*78.2+Math.floor(t[2]/2.4)*37.7)*43758.5,n=(191+Math.floor((e-Math.floor(e))*64)).toString(16);a=`#${n}${n}${n}`}}this.tri(e,t,n,r,d,f,p,a),this.tri(e,t,r,i,d,p,m,a)}box(e,t,n,r,i,a,o,s=0,c=`#ffffff`,l=!1){if(this.min&&i+a+o-Math.max(i,a,o)-Math.min(i,a,o)<this.min)return;if(this.fine&&Math.min(i,a,o)>.02)return this.obla(e,t,n,r,i,a,o,s,c,l);let u=Math.cos(s),d=Math.sin(s),f=(e,s,c)=>{let l=(e-.5)*i,f=(c-.5)*o;return[t+l*u+f*d,n+s*a,r-l*d+f*u]};this.quad(e,f(0,0,1),f(1,0,1),f(1,1,1),f(0,1,1),c),this.quad(e,f(1,0,0),f(0,0,0),f(0,1,0),f(1,1,0),c),this.quad(e,f(1,0,1),f(1,0,0),f(1,1,0),f(1,1,1),c),this.quad(e,f(0,0,0),f(0,0,1),f(0,1,1),f(0,1,0),c),this.quad(e,f(0,1,1),f(1,1,1),f(1,1,0),f(0,1,0),c),l&&this.quad(e,f(0,0,0),f(1,0,0),f(1,0,1),f(0,0,1),c)}obla(e,t,n,r,i,a,o,s,c,l){let u=Math.min(.02,Math.min(i,a,o)*.24),d=Math.cos(s),f=Math.sin(s),p=i/2,m=o/2,h=e=>[t+e[0]*d+e[2]*f,n+e[1],r-e[0]*f+e[2]*d],g=e=>[e[0]*d+e[2]*f,e[1],-e[0]*f+e[2]*d],_=(t,...n)=>{let r=e=>t===0?[e[2],e[1]]:t===1?[e[0],e[2]]:[e[0],e[1]];for(let t=2;t<n.length;t++){let i=n[0],a=n[t-1],o=n[t],s=a[0].map((e,t)=>e-i[0][t]),l=o[0].map((e,t)=>e-i[0][t]),u=[s[1]*l[2]-s[2]*l[1],s[2]*l[0]-s[0]*l[2],s[0]*l[1]-s[1]*l[0]];u[0]*(i[1][0]+a[1][0]+o[1][0])+u[1]*(i[1][1]+a[1][1]+o[1][1])+u[2]*(i[1][2]+a[1][2]+o[1][2])<0&&([a,o]=[o,a]),this.tri(e,h(i[0]),h(a[0]),h(o[0]),r(i[0]),r(a[0]),r(o[0]),c,[g(i[1]),g(a[1]),g(o[1])])}},v=a-u,y=[0,1,0];_(1,[[-p+u,a,-m+u],y],[[p-u,a,-m+u],y],[[p-u,a,m-u],y],[[-p+u,a,m-u],y]),l&&_(1,[[-p,0,-m],[0,-1,0]],[[p,0,-m],[0,-1,0]],[[p,0,m],[0,-1,0]],[[-p,0,m],[0,-1,0]]);for(let e of[-1,1]){let t=[0,0,e],n=[e,0,0];_(2,[[-p+u,0,e*m],t],[[p-u,0,e*m],t],[[p-u,v,e*m],t],[[-p+u,v,e*m],t]),_(0,[[e*p,0,-m+u],n],[[e*p,0,m-u],n],[[e*p,v,m-u],n],[[e*p,v,-m+u],n]),_(2,[[-p+u,v,e*m],t],[[p-u,v,e*m],t],[[p-u,a,e*(m-u)],y],[[-p+u,a,e*(m-u)],y]),_(0,[[e*p,v,-m+u],n],[[e*p,v,m-u],n],[[e*(p-u),a,m-u],y],[[e*(p-u),a,-m+u],y]);for(let t of[-1,1]){let r=[0,0,t];_(2,[[e*p,0,t*(m-u)],n],[[e*(p-u),0,t*m],r],[[e*(p-u),v,t*m],r],[[e*p,v,t*(m-u)],n]),_(2,[[e*p,v,t*(m-u)],n],[[e*(p-u),v,t*m],r],[[e*(p-u),a,t*(m-u)],y])}}}listwa(e,t,n,r,i,a,o,s,c){let l=Math.min(.012,(r-n)*.25,(a-i)*.25,(s-o)*.6),u=(e,o)=>[t(n+e,i+e,o),t(r-e,i+e,o),t(r-e,a-e,o),t(n+e,a-e,o)],d=u(0,o),f=u(0,s-l),p=u(l,s);this.quad(e,p[0],p[1],p[2],p[3],c);for(let t=0;t<4;t++){let n=(t+1)%4;this.quad(e,d[t],d[n],f[n],f[t],c),this.quad(e,f[t],f[n],p[n],p[t],c)}}kula(e,t,n,r,i=14,a=9){let o=(e,r)=>{let o=e/i*6.28319,s=r/a*Math.PI,c=[Math.sin(s)*Math.cos(o),Math.cos(s),Math.sin(s)*Math.sin(o)],l=[c[0]/n[0],c[1]/n[1],c[2]/n[2]],u=Math.hypot(...l);return[[t[0]+c[0]*n[0],t[1]+c[1]*n[1],t[2]+c[2]*n[2]],[l[0]/u,l[1]/u,l[2]/u]]};for(let t=0;t<i;t++)for(let n=0;n<a;n++){let i=o(t,n),a=o(t+1,n),s=o(t+1,n+1),c=o(t,n+1);this.tri(e,i[0],a[0],s[0],[0,0],[1,0],[1,1],r,[i[1],a[1],s[1]]),this.tri(e,i[0],s[0],c[0],[0,0],[1,1],[0,1],r,[i[1],s[1],c[1]])}}tube(e,t,n,r,i=r,a=8,o=`#ffffff`,s=!0){let c=new q(n[0]-t[0],n[1]-t[1],n[2]-t[2]),l=c.length();if(l<1e-6||this.min&&Math.max(r,i)*2<this.min)return;this.fine&&e!==`kabel`&&(a=Math.max(a,r>.1?22:r>.025?14:r>.013?9:a)),this.min&&(a=Math.min(a,6)),c.divideScalar(l);let u=new q(+(Math.abs(c.y)>.9),Math.abs(c.y)>.9?0:1,0).cross(c).normalize(),d=c.clone().cross(u),f=e=>{let t=e/a*Math.PI*2,n=Math.cos(t),r=Math.sin(t);return[u.x*n+d.x*r,u.y*n+d.y*r,u.z*n+d.z*r]},p=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n];for(let c=0;c<a;c++){let u=f(c),d=f(c+1),m=p(t,u,r),h=p(t,d,r),g=p(n,d,i),_=p(n,u,i),v=c/a,y=(c+1)/a;this.tri(e,m,h,g,[v,0],[y,0],[y,l],o,[u,d,d]),this.tri(e,m,g,_,[v,0],[y,l],[v,l],o,[u,d,u]),s&&(this.tri(e,n,_,g,[0,0],[1,0],[1,1],o),this.tri(e,t,h,m,[0,0],[1,0],[1,1],o))}}build(e,t,n={}){let r=0;for(let i of this.bufs.values()){let a=e[i.mat];if(!a)throw Error(`Brak materiału: ${i.mat}`);let o=new ws(this.geo(i),a);o.castShadow=!n.noCast?.has(i.mat),o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.name=i.mat,o.userData.k=i.k,t.add(o),r+=i.p.length/9}return this.bufs.clear(),r}pack(e){let t=new Map;for(let n of this.bufs.values()){let r=e?e(n.mat,1,1,1)[0]:n.mat,i=t.get(r)??{mat:r,n:0,src:[],from:[]};i.n+=n.p.length/3,i.src.push(n),i.from.push(n.mat),t.set(r,i)}return this.bufs.clear(),[...t.values()].map(t=>{let n={mat:t.mat,p:new Float32Array(t.n*3),n:new Int8Array(t.n*4),uv:new Float32Array(t.n*2),c:new Uint16Array(t.n*4)},r=0;return t.src.forEach((i,a)=>{n.p.set(i.p,r*3),n.uv.set(i.uv,r*2);let[,o,s,c]=e?e(t.from[a],1,1,1):[``,1,1,1];for(let e=0;e<i.p.length/3;e++,r++){for(let t=0;t<3;t++)n.n[r*4+t]=Math.round(i.n[e*3+t]*127);n.c[r*4]=Math.min(65535,i.c[e*3]*o*65535),n.c[r*4+1]=Math.min(65535,i.c[e*3+1]*s*65535),n.c[r*4+2]=Math.min(65535,i.c[e*3+2]*c*65535),n.c[r*4+3]=65535}}),n})}geo(e){let t=new xo;return t.setAttribute(`position`,new oo(e.p,3)),t.setAttribute(`normal`,new oo(e.n,3)),t.setAttribute(`uv`,new oo(e.uv,2)),t.setAttribute(`color`,new oo(e.c,3)),t}},x1={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new pn(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},S1=new Cu(-1,1,1,-1,0,1),C1=new class extends xo{constructor(){super(),this.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new oo([0,2,0,0,2,0],2))}},w1=class{constructor(e){this._mesh=new ws(C1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,S1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},T1=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,E1=(e,t,n={})=>new al({vertexShader:T1,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),e0=class{gl;cap;rt;ao;aoB;b0;b1;quad=new w1;mAo;mBlur;mBright;mGauss;mOut;ldr;mFx;size=new pn;constructor(e,t,n,r){this.gl=e,this.cap=r;let i=new _c(1,1,x),a={depthBuffer:!1,minFilter:p,magFilter:p};this.rt=new sr(1,1,{type:O,format:A,samples:t,depthTexture:i}),this.ao=new sr(1,1,{...a,format:I,type:C}),this.aoB=this.ao.clone(),this.b0=new sr(1,1,{...a,type:C}),this.b1=this.b0.clone(),this.mAo=E1(`
      varying vec2 vUv; uniform sampler2D tD; uniform vec4 uP; uniform vec2 uPx; uniform float uNear,uFar;
      float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
      vec3 pos(vec2 uv){float z=lin(textureLod(tD,uv,0.).r);return vec3((uv*2.-1.)*uP.xy*z,-z);}
      void main(){
        vec3 p=pos(vUv); float z=-p.z; if(z>110.){gl_FragColor=vec4(1.,z,0.,1.);return;}
        // Normalna z głębi: po mniejszej różnicy, żeby krawędzie nie świeciły.
        vec3 l=p-pos(vUv-vec2(uPx.x,0.)),r=pos(vUv+vec2(uPx.x,0.))-p,b=p-pos(vUv-vec2(0.,uPx.y)),t=pos(vUv+vec2(0.,uPx.y))-p;
        vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
        float a0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,occ=0.,wide=0.; const int N=${n};
        for(int i=0;i<N;i++){
          float k=(float(i)+.5)/float(N),a=a0+float(i)*2.39996; bool big=i%2==1; float R=big?1.9:.42;
          vec2 o=vec2(cos(a),sin(a))*sqrt(k)*min(R/(uP.y*z)*.5,.16); o.x*=uP.y/uP.x;
          vec3 v=pos(vUv+o)-p; float d2=dot(v,v),c=max(dot(v,n)/sqrt(d2+1e-5)-.09-.0025*z,0.),f=max(0.,1.-d2/(R*R*1.6));
          if(big)wide+=c*f;else occ+=c*f;
        }
        float s=2.*(occ*1.25+wide*1.05)/float(N); s=clamp(1.-s*1.35,0.,1.); s=mix(s,1.,smoothstep(50.,110.,z));
        gl_FragColor=vec4(s,z,0.,1.);
      }`,{tD:i,uP:new ar,uPx:new pn,uNear:.06,uFar:1400}),this.mBlur=E1(`varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main(){vec2 c=texture2D(tA,vUv).rg;float s=0.,w=0.;for(int j=-2;j<=1;j++)for(int i=-2;i<=1;i++){vec2 q=texture2D(tA,vUv+(vec2(float(i),float(j))+.5)*uPx).rg;float k=exp(-abs(q.g-c.g)/(.03*c.g+.02));s+=q.r*k;w+=k;}gl_FragColor=vec4(w>.01?s/w:c.r,c.g,0.,1.);}`,{tA:this.ao.texture,uPx:new pn}),this.mBright=E1(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){vec3 c=vec3(0.);for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec3 q=min(texture2D(tC,vUv+(vec2(float(i),float(j))-.5)*2.*uPx).rgb,vec3(12.));c+=q*smoothstep(1.15,2.6,max(q.r,max(q.g,q.b)));}gl_FragColor=vec4(c*.25,1.);}`,{tC:this.rt.texture,uPx:new pn}),this.mGauss=E1(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uD; void main(){vec3 c=texture2D(tC,vUv).rgb*.1964;c+=(texture2D(tC,vUv+uD*1.4117).rgb+texture2D(tC,vUv-uD*1.4117).rgb)*.2969;c+=(texture2D(tC,vUv+uD*3.2941).rgb+texture2D(tC,vUv-uD*3.2941).rgb)*.0944;c+=(texture2D(tC,vUv+uD*5.6).rgb+texture2D(tC,vUv-uD*5.6).rgb)*.0105;gl_FragColor=vec4(c,1.);}`,{tC:null,uD:new pn}),this.ldr=new sr(1,1,a),this.mFx=new al({vertexShader:x1.vertexShader,fragmentShader:x1.fragmentShader,uniforms:{tDiffuse:{value:this.ldr.texture},resolution:{value:new pn}},depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mOut=E1(`
      varying vec2 vUv; uniform sampler2D tC,tA,tB; uniform vec2 uPx; uniform float uSh;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      // ACES jak w three.js; liczone tutaj, bo obraz idzie najpierw do bufora wygładzania.
      vec3 aces(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=I*(c*1.8);vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(O*(a/b),0.,1.);}
      void main(){
        vec3 c=texture2D(tC,vUv).rgb;
        if(uSh>0.){ vec3 n0=texture2D(tC,vUv+vec2(uPx.x,0.)).rgb,n1=texture2D(tC,vUv-vec2(uPx.x,0.)).rgb,n2=texture2D(tC,vUv+vec2(0.,uPx.y)).rgb,n3=texture2D(tC,vUv-vec2(0.,uPx.y)).rgb; vec3 lo=min(c,min(min(n0,n1),min(n2,n3))),hi=max(c,max(max(n0,n1),max(n2,n3))); c=clamp(c+(c*4.-n0-n1-n2-n3)*uSh,lo,hi); }
        float a=texture2D(tA,vUv).r;
        // Okluzja mocniej działa w cieniu niż w pełnym słońcu.
        float lum=dot(c,vec3(.2126,.7152,.0722)); a=mix(a,1.,smoothstep(.35,1.6,lum)*.45); c*=mix(vec3(a),vec3(1.),vec3(.0,.02,.05)*(1.-a));
        c+=texture2D(tB,vUv).rgb*.085;
        vec3 o=aces(c); o=mix(1.055*pow(o,vec3(1./2.4))-.055,o*12.92,step(o,vec3(.0031308))); float g=dot(o,vec3(.299,.587,.114));
        o=mix(vec3(g),o,.98); o=mix(o,o*o*(3.-2.*o),.2); o*=mix(vec3(1.02,1.,.965),vec3(1.012,1.,.985),smoothstep(.2,.8,g));
        vec2 q=vUv-.5; o*=1.-dot(q,q)*.24; o+=(h(gl_FragCoord.xy)-.5)/255.;
        gl_FragColor=vec4(o,1.);
      }`,{tC:this.rt.texture,tA:this.aoB.texture,tB:this.b0.texture,uPx:new pn,uSh:0})}scale=1;resize(){let e=this.gl.getDrawingBufferSize(this.size),t=this.scale*Math.min(1,Math.sqrt(this.cap/(e.x*e.y))),n=Math.round(e.x*t),r=Math.round(e.y*t);this.mOut.uniforms.uSh.value=t<.99?.22:.08,this.ldr.setSize(n,r),this.mFx.uniforms.resolution.value.set(1/n,1/r),this.mOut.uniforms.uPx.value.set(1/n,1/r),this.rt.setSize(n,r);let i=Math.ceil(n/2),a=Math.ceil(r/2),o=Math.ceil(n/4),s=Math.ceil(r/4);this.ao.setSize(i,a),this.aoB.setSize(i,a),this.b0.setSize(o,s),this.b1.setSize(o,s),this.mAo.uniforms.uPx.value.set(1/n,1/r),this.mBlur.uniforms.uPx.value.set(1/i,1/a),this.mBright.uniforms.uPx.value.set(1/n,1/r)}pass(e,t){this.quad.material=e,this.gl.setRenderTarget(t),this.quad.render(this.gl)}render(e,t){let n=this.gl;n.setRenderTarget(this.rt),n.render(e,t);let r=Math.tan(t.fov*Math.PI/360),i=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,this.mAo.uniforms.uP.value.set(r*t.aspect,r,0,0),this.pass(this.mAo,this.ao),this.pass(this.mBlur,this.aoB),this.pass(this.mBright,this.b0);for(let[e,t,n,r]of[[this.b0,this.b1,1/this.b0.width,0],[this.b1,this.b0,0,1/this.b0.height],[this.b0,this.b1,2/this.b0.width,0],[this.b1,this.b0,0,2/this.b0.height]])this.mGauss.uniforms.tC.value=e.texture,this.mGauss.uniforms.uD.value.set(n,r),this.pass(this.mGauss,t);this.pass(this.mOut,this.ldr),this.pass(this.mFx,null),n.shadowMap.autoUpdate=i}};_d.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogV;
#endif`,_d.fog_vertex=`#ifdef USE_FOG
 vFogV=mvPosition.xyz;
#endif`,_d.fog_pars_fragment=_d.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying vec3 vFogV;`),_d.fog_fragment=`#ifdef USE_FOG
  float fogD=length(vFogV)*fogDensity, fogFactor=1.-exp(-fogD*fogD-fogD*.12); vec3 fogC=fogColor;
  #if defined(STANDARD) && NUM_DIR_LIGHTS > 0
  { float s=max(dot(normalize(vFogV),directionalLights[0].direction),0.); fogC+=vec3(.42,.31,.17)*(s*s*s*.55+pow(s,16.)*.5); }
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogC,fogFactor);
#endif`;var t0=new bi(.47,.63,.83),n0=class{pos=[];edges=[];id=new Map;grid=new Map;roads;constructor(e){this.roads=e.roads.filter(e=>!/motorway|construction|proposed/.test(e.tags.highway)&&e.tags.access!==`private`);let t=(e,t)=>{let n=this.id.get(e);return n===void 0&&(n=this.pos.length,this.id.set(e,n),this.pos.push(t),this.edges.push([])),n};for(let e of this.roads)for(let n=0;n<e.pts.length;n++){let r=t(e.nodes[n],e.pts[n]);if(!n)continue;let i=t(e.nodes[n-1],e.pts[n-1]),o=a(e.pts[n-1],e.pts[n])*(e.tags.highway===`service`?1.6:e.tags.highway===`track`?1.5:e.tags.highway===`primary`?1.4:1);this.edges[i].push({to:r,w:o,r:e}),this.edges[r].push({to:i,w:o,r:e});let s=e.pts[n-1],c=e.pts[n];for(let t=Math.floor(Math.min(s[0],c[0])/32);t<=Math.floor(Math.max(s[0],c[0])/32);t++)for(let r=Math.floor(Math.min(s[1],c[1])/32);r<=Math.floor(Math.max(s[1],c[1])/32);r++){let i=(t+4096)*8192+r+4096,a=this.grid.get(i);a?a.push([e,n]):this.grid.set(i,[[e,n]])}}}near(e,t=400,n=()=>!0){let r=null,i=Math.floor(e[0]/32),s=Math.floor(e[1]/32);for(let c=0;c*32<=t+32;c++){for(let l=-c;l<=c;l++)for(let u=-c;u<=c;u++)if(Math.max(Math.abs(l),Math.abs(u))===c)for(let[c,d]of this.grid.get((i+l+4096)*8192+s+u+4096)??[]){if(!n(c))continue;let i=o(e,c.pts[d-1],c.pts[d]),s=a(e,i);s<(r?.d??t)&&(r={p:i,d:s,r:c,i:d})}if(r&&r.d<c*32)break}return r}street(e){let t=this.near(e,9),n=this.near(e,7.5,e=>!!e.tags.name),r=n&&(!t||n.d<t.d+1.5)?n.r:t?.r;if(!r)return`poza drogą`;let i=r.tags;return i.name?`ul. ${i.name}`:i.unsigned_ref?`droga ${i.unsigned_ref}`:i.ref?`droga ${i.ref}`:i.service===`parking_aisle`?`parking`:i.service===`driveway`?`dojazd do posesji`:i.highway===`track`?`droga polna`:`droga bez nazwy`}path(e,t){let n=this.near(e),r=this.near(t);if(!n||!r)return null;if(n.r===r.r&&n.i===r.i)return[n.p,r.p];let i=e=>[e.i-1,e.i].map(t=>[this.id.get(e.r.nodes[t]),a(e.p,e.r.pts[t])]),o=new Float64Array(this.pos.length).fill(1/0),s=new Int32Array(this.pos.length).fill(-1),c=[],l=(e,t)=>{let n=c.push([e,t])-1;for(;n;){let e=n-1>>1;if(c[e][0]<=c[n][0])break;[c[e],c[n]]=[c[n],c[e]],n=e}},u=()=>{let e=c[0],t=c.pop();if(c.length){c[0]=t;let e=0;for(;;){let t=e;for(let n of[2*e+1,2*e+2])n<c.length&&c[n][0]<c[t][0]&&(t=n);if(t===e)break;[c[t],c[e]]=[c[e],c[t]],e=t}}return e};for(let[e,t]of i(n))t<o[e]&&(o[e]=t,l(t,e));let d=new Map(i(r)),f=1/0,p=-1;for(;c.length;){let[e,t]=u();if(e>f)break;if(e>o[t])continue;let n=d.get(t);n!==void 0&&e+n<f&&(f=e+n,p=t);for(let n of this.edges[t])e+n.w<o[n.to]&&(o[n.to]=e+n.w,s[n.to]=t,l(e+n.w,n.to))}if(p<0)return null;let m=[r.p];for(let e=p;e>=0;e=s[e])m.unshift(this.pos[e]);return m.unshift(n.p),m.filter((e,t)=>!t||a(e,m[t-1])>.05)}},r0=class{pts;cum=[0];len;constructor(e){this.pts=e,e.forEach((t,n)=>{n&&this.cum.push(this.cum[n-1]+a(e[n-1],t))}),this.len=this.cum.at(-1)}at(e,t=0){let n=1/0,r=0,i=1,s=this.pts[0];for(let c=1;c<this.pts.length;c++){if(this.cum[c]<t-40)continue;let l=o(e,this.pts[c-1],this.pts[c]),u=a(l,e);u<n&&(n=u,r=this.cum[c-1]+a(this.pts[c-1],l),i=c,s=l)}return{s:r,d:n,i,at:s}}point(e){if(e>=this.len)return this.pts.at(-1);let t=1;for(;t<this.cum.length-1&&this.cum[t]<e;)t++;let n=Math.max(0,(e-this.cum[t-1])/(this.cum[t]-this.cum[t-1]||1)),r=this.pts[t-1],i=this.pts[t];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n]}},i0=9.81,a0=1.2,o0={mass:86,cda:.52,wheelbase:1.05,powerMax:330,forceMax:210,gripFront:.62,gripRear:.34,leanMax:.6},s0={asfalt:.007,kostka:.011,zwir:.02,trawa:.045},c0=class{w;x=0;y=0;heading=0;v=0;lean=0;steer=0;crank=0;wheel=0;dist=0;pitch=0;z=0;bump=0;bumpV=0;braking=0;pedalling=0;hit=0;slip=0;yaw=0;zs=NaN;constructor(e){this.w=e}reset(e,t,n){Object.assign(this,{x:e,y:t,heading:n,v:0,lean:0,steer:0,yaw:0,pitch:0,bump:0,bumpV:0,zs:NaN}),this.settle()}settle(){this.z=this.w.height(this.x,this.y)+this.w.surface(this.x,this.y).h}step(e,t){let n=this.w,r=Math.sin(this.heading),i=Math.cos(this.heading),a=n.surface(this.x,this.y),o=(n.height(this.x+r*.9,this.y+i*.9)-n.height(this.x-r*.9,this.y-i*.9))/1.8,s=1/Math.hypot(1,o),c=o*s,l=x_((11.4-this.v)/1.2,0,1),u=e.power*l*Math.min(o0.forceMax,o0.powerMax/Math.max(this.v,.8)),d=o0.mass*i0*s,f=a.kind===`trawa`?.7:1,p=Math.min(e.front*o0.gripFront+e.rear*o0.gripRear,.82)*d*f;this.slip=+(e.rear>.8&&e.front<.1&&this.v>4);let m=(s0[a.kind]??.01)*d,h=.5*a0*o0.cda*this.v*this.v,g=(u-o0.mass*i0*c-h)/(o0.mass+3),_=(m+p)/(o0.mass+3),v=this.v+g*t;e.back&&this.v<.15?this.v+=(-.9*e.back-this.v)*(1-Math.exp(-t*4)):this.v=v>0?Math.max(0,v-_*t):Math.abs(g)<_&&this.v>-.05?0:Math.max(-.9,v),!e.back&&this.v<0&&(this.v=Math.min(0,this.v+(_+1.5)*t));let y=Math.abs(this.v),b=x_(1-(y-3.4)/1.6,0,1),x=e.steer*S_(.88,.3,x_((y-.6)/4,0,1)),S=this.v*Math.tan(x)/o0.wheelbase,C=S_(e.steer*o0.leanMax*S_(1,.62,x_((y-5)/7,0,1)),Math.atan(this.v*S/i0),b);this.lean+=(C-this.lean)*(1-Math.exp(-t*S_(8,3.6,x_(y/11,0,1))));let w=i0*Math.tan(this.lean)/Math.max(y,2.5);this.yaw+=(S_(w,S,b)-this.yaw)*(1-Math.exp(-t*14));let T=this.yaw;this.heading+=T*t;let E=y>.5?Math.atan(T*o0.wheelbase/Math.max(y,.8)):e.steer*.45;this.steer+=(x_(E,-.85,.85)-this.steer)*(1-Math.exp(-t*10));let D=this.v*t;this.x+=Math.sin(this.heading)*D,this.y+=Math.cos(this.heading)*D,this.dist+=Math.abs(D),this.wheel+=D/.35,this.pedalling+=(+(e.power>.05)-this.pedalling)*(1-Math.exp(-t*6)),this.crank+=this.pedalling*t*x_(y*1.15,1.2,9.5),this.braking+=(Math.max(e.front,e.rear)-this.braking)*(1-Math.exp(-t*12)),this.hit=Math.max(0,this.hit-t*2);let O=n.collide(this.x,this.y,.34);if(O){this.x+=O.nx*O.d,this.y+=O.ny*O.d;let e=-(Math.sin(this.heading)*O.nx+Math.cos(this.heading)*O.ny)*Math.sign(this.v||1);if(e>0){e*y>1&&(this.hit=x_(e*y/5,this.hit,1)),this.v*=Math.max(0,1-e*1.3);let n=Math.sin(this.heading)*O.ny-Math.cos(this.heading)*O.nx;this.heading+=Math.sign(-n)*e*t*2.5}}let k=n.height(this.x,this.y)+n.surface(this.x,this.y).h,A=k-(Number.isNaN(this.zs)?k:this.zs);Math.abs(A)>.04&&y>.8&&(this.bumpV+=A*9,A>.06&&(this.v*=1-Math.min(.25,A*1.2))),this.zs=k,this.z+=(k-this.z)*(1-Math.exp(-t*22));let j=a.kind===`trawa`?1:a.kind===`zwir`?.7:a.kind===`kostka`?.3:.12;this.bumpV+=(Math.random()-.5)*j*x_(y/6,0,1.4)*t*14,this.bumpV+=(-this.bump*420-this.bumpV*24)*t,this.bump=x_(this.bump+this.bumpV*t,-.06,.06),this.pitch+=(Math.atan(o)-this.pitch)*(1-Math.exp(-t*10))}},l0=(e,t,n,r=18,i=1.6)=>{let o=e.len,s=3.5+n.v*.5,c=e.point(t+s),l=e.point(t+s+1),u=a(c,l)||1,d=t>34&&o-t>60?i:t>34?.6:0,f=c[0]+(l[1]-c[1])/u*d,p=c[1]-(l[0]-c[0])/u*d,m=e=>Math.atan2(Math.sin(e),Math.cos(e)),h=m(Math.atan2(f-n.x,p-n.y)-n.heading),g=e.point(t+s+n.v*1.8),_=e.point(t+s+n.v*1.8-1),v=Math.abs(m(Math.atan2(g[0]-_[0],g[1]-_[1])-n.heading)),y=(o-t<4?0:Math.abs(h)>.35||v>.6?8:r)/3.6;return{steer:x_(h*2.6,-1,1),power:n.v<y?.8:0,rear:n.v>y+.6?.5:0,front:o-t<3?.6:0}},u0=[0,.35,.5],d0=[0,.35,-.56],f0=[0,.29,.06],p0=e=>new q(...e),m0=class{root=new pi;body=new pi;fork=new pi;wf=new pi;wr=new pi;crank=new pi;torso=new pi;head=new pi;limbs={};pedals=[];cv=document.createElement(`canvas`);tex;shown=``;mats;constructor(){let e=e=>new sl({vertexColors:!0,...e}),t={lak:new cl({vertexColors:!0,roughness:.35,metalness:.3,clearcoat:1,clearcoatRoughness:.08}),guma:e({roughness:.85}),metal:e({roughness:.3,metalness:.85}),mat:e({roughness:.8}),skora:e({roughness:.6})};this.cv.width=256,this.cv.height=160,this.tex=new gc(this.cv),this.tex.colorSpace=ft,this.tex.anisotropy=8;let n=new sl({map:this.tex,roughness:.25});this.mats=[...Object.values(t),n];let r=(e,n)=>{let r=new b1().at(0,0);r.fine=!0,n(r),r.build(t,e),e.traverse(e=>{e.isMesh&&(e.matrixAutoUpdate=!0)})},i=`#1f4e63`,a=`#17181a`,o=`#c9cdd0`;r(this.body,e=>{let t=[0,.93,-.37],n=[0,.74,-.425],r=[0,.8,.2];e.tube(`lak`,f0,r,.017,.017,14,i),e.tube(`lak`,[0,.77,.19],[0,.89,-.375],.016,.016,14,i),e.tube(`lak`,f0,[0,.76,-.415],.021,.021,14,i),e.tube(`lak`,n,t,.023,.023,14,i);for(let t of[-1,1])e.tube(`lak`,[t*.03,.29,.09],[t*.065,.35,.5],.01,.008,9,i),e.tube(`lak`,[t*.016,.78,.2],[t*.065,.36,.5],.009,.008,9,i),e.tube(`metal`,[t*.065,.4,.5],[t*.065,.74,.62],.004,.004,6,o);e.tube(`metal`,r,[0,.95,.245],.0135,.0135,12,o);for(let t=0;t<8;t++){let n=t/7,r=.12+n*.26,i=.016+.06*Math.max(0,(n-.3)/.7)**1.1;e.box(`mat`,0,.955+Math.sin(n*2)*.008,r,i*2,.035,.042,0,a)}e.box(`metal`,0,.745,.6,.13,.012,.34,0,`#2a2c2e`),e.tube(`skora`,[0,.7,.775],[0,.7,.785],.03,.03,14,`#b01712`),((t,n,r)=>{let i=null;for(let r=0;r<=16;r++){let o=n+2.45*r/16,s=[0,.35+Math.sin(o)*.39,t+Math.cos(o)*.39];if(i)for(let t of[-.018,0,.018])e.tube(`mat`,[t,i[1],i[2]],[t,s[1],s[2]],.011,.011,6,a);i=s}})(.5,.05,2.5);for(let t of[.1,-.045])e.tube(`metal`,[.045,.29+t,.06],[.045,.35+t*.45,.5],.004,.004,5,`#55585a`);e.tube(`metal`,[.03,.35,.5],[.055,.35,.5],.045,.035,18,`#8a8d90`),e.tube(`lak`,[.05,.42,-.16],[.05,.62,-.26],.034,.034,16,`#dfe5e8`)});let s=e=>r(e,e=>{for(let t=0;t<40;t++){let n=t/40*6.2832,r=(t+1)/40*6.2832,i=(e,t)=>[0,Math.sin(e)*t,Math.cos(e)*t];e.tube(`guma`,i(n,.32999999999999996),i(r,.32999999999999996),.02,.02,9,`#1c1c1d`,!1),e.tube(`metal`,i(n,.305),i(r,.305),.011,.011,6,`#3a3c3e`,!1)}for(let t=0;t<28;t++){let n=t/28*6.2832,r=t%2?.03:-.03,i=n+(t%4<2?.18:-.18);e.tube(`metal`,[r,Math.sin(i)*.025,Math.cos(i)*.025],[0,Math.sin(n)*.3,Math.cos(n)*.3],.0011,.0011,4,`#d8dadb`,!1)}e.tube(`metal`,[-.05,0,0],[.05,0,0],.018,.018,12,`#6a6d70`),e.tube(`metal`,[-.034,0,0],[-.032,0,0],.08,.08,24,`#a4a7a9`)});s(this.wr),s(this.wf),this.wr.position.set(...u0),this.body.add(this.wr);let c=[0,.74,-.425];this.fork.position.set(...c),this.fork.rotation.x=0;let l=e=>[e[0],e[1]-c[1],e[2]-c[2]];r(this.fork,e=>{for(let t of[-1,1])e.tube(`lak`,l([t*.055,.73,-.43]),l([t*.055,.35,-.56]),.016,.01,10,i),e.tube(`metal`,l([t*.02,1.095,-.475]),l([t*.19,1.115,-.47]),.0145,.0135,14,a),e.tube(`metal`,l([t*.19,1.115,-.47]),l([t*.31,1.12,-.425]),.0135,.0135,14,a),e.tube(`guma`,l([t*.2,1.116,-.467]),l([t*.325,1.121,-.42]),.019,.019,14,`#2a2b2d`),e.tube(`metal`,l([t*.17,1.1,-.49]),l([t*.29,1.085,-.515]),.006,.0055,8,`#a7abad`),e.tube(`mat`,l([t*.15,1.112,-.472]),l([t*.182,1.114,-.471]),.021,.021,20,a),e.tube(`mat`,l([t*.163,1.106,-.478]),l([t*.169,1.1,-.503]),.01,.007,12,a),e.tube(`mat`,l([t*.16,1.1,-.5]),l([t*.08,1.03,-.56]),.0035,.0035,6,`#111`),e.tube(`mat`,l([t*.08,1.03,-.56]),l([t*.02,.84,-.47]),.0035,.0035,6,`#111`);e.tube(`lak`,l([-.06,.735,-.43]),l([.06,.735,-.43]),.018,.018,10,i),e.tube(`metal`,l([0,.93,-.37]),l([0,1.05,-.37]),.018,.018,12,a),e.tube(`metal`,l([0,1.045,-.36]),l([0,1.092,-.475]),.019,.017,12,a),e.tube(`metal`,l([-.025,1.094,-.475]),l([.025,1.094,-.475]),.022,.022,14,a),e.tube(`mat`,l([0,.98,-.45]),l([0,.98,-.52]),.026,.034,16,a),e.tube(`metal`,l([0,.98,-.52]),l([0,.98,-.524]),.03,.03,16,`#f4f6f6`),e.tube(`metal`,l([-.115,1.12,-.473]),l([-.115,1.142,-.476]),.024,.021,24,o),e.kula(`metal`,l([-.115,1.14,-.4757]),[.0212,.013,.0212],o,24,12);let t=null;for(let n=0;n<=14;n++){let r=-.3+2.5*n/14,i=l([0,.35+Math.sin(r)*.39,-.56+Math.cos(r)*.39]);if(t)for(let n of[-.018,0,.018])e.tube(`mat`,[n,t[1],t[2]],[n,i[1],i[2]],.011,.011,6,a);t=i}e.box(`mat`,0,1.106-c[1],-.452-c[2],.066,.016,.05,0,`#101112`)});let u=new ws(new Cc(.058,.037),n);u.position.set(0,1.1235-c[1],-.452-c[2]),u.rotation.x=-Math.PI/2+0,this.fork.add(u),this.wf.position.set(...l(d0)),this.fork.add(this.wf),this.body.add(this.fork),r(this.crank,e=>{e.tube(`metal`,[.045,0,0],[.052,0,0],.09,.09,32,`#8d9092`),e.tube(`metal`,[.052,0,0],[.054,0,0],.07,.07,32,`#2b2d2f`);for(let t of[-1,1])e.tube(`metal`,[t*.07,0,0],[t*.078,t*.17,0],.013,.011,10,`#3a3c3f`);e.tube(`metal`,[-.07,0,0],[.07,0,0],.015,.015,10,`#555`)}),this.crank.position.set(...f0),this.body.add(this.crank);for(let e of[1,-1]){let t=new pi;r(t,t=>t.box(`mat`,e*.125,-.012,0,.09,.022,.08,0,a)),this.body.add(t),this.pedals.push(t)}r(this.torso,e=>{let t=[[.93,.27,.145,.11],[.99,.245,.168,.13],[1.06,.2,.158,.12],[1.15,.13,.142,.108],[1.25,.055,.152,.114],[1.34,-.01,.172,.118],[1.41,-.058,.18,.105],[1.455,-.088,.145,.082],[1.485,-.108,.088,.066],[1.52,-.122,.062,.06]],n=[];for(let e=0;e<t.length-1;e++)for(let r=0;r<5;r++){let i=r/5,a=e=>t[Math.max(0,Math.min(t.length-1,e))];n.push([0,1,2,3].map(t=>{let n=a(e-1)[t],r=a(e)[t],o=a(e+1)[t],s=a(e+2)[t];return r+.5*i*(o-n+i*(2*n-5*r+4*o-s+i*(3*(r-o)+s-n)))}))}n.push(t[t.length-1]);let r=(e,t)=>{let n=1+(Math.sin(e[0]*70+Math.cos(t)*5)*.012+Math.sin(e[0]*33-Math.sin(t*2)*3)*.016)*Math.max(0,1-Math.abs(e[0]-1.13)/.24)-.05*Math.exp(-(((t-Math.PI/2)/.22)**2))*(e[0]>1.05);return[Math.cos(t)*e[2]*n,e[0]+Math.sin(t)*e[3]*.45*n,e[1]+Math.sin(t)*e[3]*n]};for(let t=0;t<n.length-1;t++)for(let i=0;i<40;i++){let a=i/40*6.2832,o=(i+1)/40*6.2832,s=r(n[t],a),c=r(n[t],o),l=r(n[t+1],o),u=r(n[t+1],a),d=(e,t)=>{let i=n[Math.min(n.length-1,Math.max(0,t))],a=p0(r(i,e+.05)).sub(p0(r(i,e-.05))),o=n[Math.min(n.length-1,t+1)],s=n[Math.max(0,t-1)],c=p0(r(o,e)).sub(p0(r(s,e))).cross(a).normalize();return[c.x,c.y,c.z]},f=n[t][0],p=Math.abs(Math.cos(a))>.9,m=Math.sin(a)>.25,h=f<1||f>1.49?`#23262b`:p&&f<1.38?`#2c3036`:m&&f>1.335&&f<1.365?`#e4e1d8`:m&&f>1.13&&f<1.14?`#7c3424`:`#c2563c`;e.tri(`mat`,s,l,c,[0,0],[0,0],[0,0],h,[d(a,t),d(o,t+1),d(o,t)]),e.tri(`mat`,s,u,l,[0,0],[0,0],[0,0],h,[d(a,t),d(a,t+1),d(o,t+1)])}}),r(this.head,e=>e.tube(`skora`,[0,1.48,-.115],[0,1.6,-.15],.055,.052,14,`#d3a283`,!1));let d=(e,t,n,r,i,a,o,s,c=Math.PI)=>{let l=new wc(e,28,20,0,6.2832,0,c),u=new Float32Array(l.attributes.position.count*3),d=new bi(s);for(let e=0;e<u.length;e+=3)u.set([d.r,d.g,d.b],e);l.setAttribute(`color`,new ro(u,3));let f=new ws(l,o);return f.scale.set(t,n,r),f.position.set(0,i,a),f.castShadow=!0,this.head.add(f),f};d(.1,.8,1.15,.98,1.665,-.17,t.skora,`#d3a283`);for(let e of[-.08,.08])d(.024,.5,1.2,.8,1.66,-.155,t.skora,`#cf9b7b`).position.x=e;d(.022,.75,1.3,1.1,1.65,-.272,t.skora,`#d3a283`);for(let e of[-.034,.034])d(.031,1,.72,.5,1.683,-.253,t.lak,`#15181c`).position.x=e;d(.104,.84,1.02,.95,1.672,-.145,t.mat,`#3b2a1f`,1.9);let f=d(.125,.86,.86,1.2,1.695,-.16,t.lak,`#e9ebea`,1.62);f.rotation.x=-.12;for(let e of[-.045,0,.045]){let n=d(.126,.1,.862,1.12,1.697,-.16,t.mat,`#26282a`,1.2);n.position.x=e,n.rotation.x=-.12}let p=(e,t,n,r,i)=>{let a=new Sc(n,t,1,28,1),o=new Float32Array(a.attributes.position.count*3),s=new bi(r);for(let e=0;e<o.length;e+=3)o.set([s.r,s.g,s.b],e);a.setAttribute(`color`,new ro(o,3));let c=new ws(a,i);c.castShadow=!0,this.limbs[e]=c,this.body.add(c);let l=new wc(1,14,10);l.setAttribute(`color`,new ro(new Float32Array(l.attributes.position.count*3).map((e,t)=>[s.r,s.g,s.b][t%3]),3));let u=new ws(l,i);u.scale.setScalar(n),u.castShadow=!0,this.limbs[`${e}k`]=u,this.body.add(u)},m=`#d3a283`;for(let e of[`L`,`P`])p(`udo${e}`,.082,.058,`#2b3542`,t.mat),p(`lydka${e}`,.056,.038,m,t.skora),p(`but${e}`,.045,.036,`#e6e6e3`,t.mat),p(`ramie${e}`,.06,.047,`#c2563c`,t.mat),p(`przed${e}`,.04,.028,m,t.skora),p(`mank${e}`,.0325,.034,`#20242a`,t.mat);for(let e of[-1,1])r(this.fork,t=>{let n=(t,n,r)=>l([e*t,n,r]),r=`#20242a`;t.kula(`mat`,n(.262,1.141,-.41),[.045,.021,.045],r,22,14),t.kula(`mat`,n(.262,1.139,-.375),[.033,.024,.04],r,20,12),t.tube(`mat`,n(.262,1.139,-.352),n(.262,1.139,-.33),.031,.033,20,`#2f343b`);for(let e=0;e<4;e++){let i=.228+e*.0225,a=(e-1.5)*.007,o=n(i,1.146,-.44+a),s=n(i,1.136,-.472+a),c=n(i,1.112,-.48+a),l=n(i,1.098,-.458+a);t.kula(`mat`,o,[.0125,.0115,.0125],r),t.tube(`mat`,o,s,.0115,.011,14,r,!1),t.kula(`mat`,s,[.0112,.0112,.0112],r),t.tube(`skora`,s,c,.0098,.0092,14,m,!1),t.kula(`skora`,c,[.0094,.0094,.0094],m),t.tube(`skora`,c,l,.0092,.008,14,m,!1),t.kula(`skora`,l,[.0082,.0082,.0082],m)}t.tube(`skora`,n(.225,1.13,-.41),n(.198,1.106,-.452),.0135,.0115,14,r,!1),t.kula(`mat`,n(.225,1.13,-.41),[.0145,.0145,.0145],r),t.kula(`skora`,n(.198,1.106,-.452),[.0116,.0116,.0116],m)});for(let e of[-.168,.168]){let n=d(.064,1.05,.95,1,1.418,-.066,t.mat,`#c2563c`);n.position.x=e}this.body.add(this.torso,this.head),this.root.add(this.body),this.lcd(`0`,`0,00`)}lcd(e,t){let n=`${e}|${t}`;if(n===this.shown)return;this.shown=n;let r=this.cv.getContext(`2d`);r.fillStyle=`#b9c4ae`,r.fillRect(0,0,256,160),r.fillStyle=`#10150f`,r.textBaseline=`alphabetic`,r.textAlign=`right`,r.font=`700 104px "Segoe UI",Arial`,r.fillText(e,178,100),r.font=`600 26px "Segoe UI",Arial`,r.fillText(`km/h`,246,98),r.fillText(`${t} km`,246,146),r.fillRect(8,112,240,3),this.tex.needsUpdate=!0}seg(e,t,n){let r=this.limbs[e],i=n.clone().sub(t),a=i.length();r.position.copy(t).addScaledVector(i,.5),r.scale.set(1,a,1),r.quaternion.setFromUnitVectors(new q(0,1,0),i.divideScalar(a)),this.limbs[`${e}k`].position.copy(n)}ik(e,t,n,r,i){let a=t.clone().sub(e),o=Math.min(a.length(),(n+r)*.999);a.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-s*s)),l=i.clone().addScaledVector(a,-i.dot(a)).normalize();return e.clone().addScaledVector(a,s).addScaledVector(l,c)}update(e,t,n){this.root.position.set(e.x,e.z+e.bump*.25,-e.y),this.root.rotation.set(0,0,0),this.root.rotation.order=`YXZ`,this.root.rotation.y=-e.heading,this.root.rotation.x=e.pitch,this.root.rotation.z=-e.lean,this.fork.quaternion.setFromAxisAngle(new q(0,.96,.28).normalize(),-e.steer),this.wr.rotation.x=this.wf.rotation.x=-e.wheel,this.crank.rotation.x=-e.crank,this.pedals.forEach((t,n)=>{let r=e.crank+(n?Math.PI:0);t.position.set(0,f0[1]+Math.cos(r)*.17,f0[2]-Math.sin(r)*.17)});let r=Math.sin(e.crank*2)*.006*e.pedalling;this.torso.position.y=this.head.position.y=r,this.torso.visible=this.head.visible=!t,this.fork.updateMatrix(),[1,-1].forEach((e,n)=>{let i=e>0?`P`:`L`,a=new q(e*.085,.97+r,.22),o=this.pedals[n].position,s=new q(e*.12,o.y+.075,o.z+.05),c=this.ik(a,s,.42,.44,new q(e*.12,.3,-1));this.seg(`udo${i}`,a,c),this.seg(`lydka${i}`,c,s),this.seg(`but${i}`,s.clone().add(new q(0,-.03,.03)),new q(e*.125,o.y+.035,o.z-.13));let l=new q(e*.262,.403,-.37+.425).applyMatrix4(this.fork.matrix),u=new q(e*.172,1.415+r,-.07),d=this.ik(u,l,.29,.27,new q(e*.9,-.5,.25));this.seg(`ramie${i}`,u,d),this.seg(`przed${i}`,d,l),this.seg(`mank${i}`,l.clone().lerp(d,.2),l),this.limbs[`ramie${i}`].visible=!t}),this.lcd(String(Math.round(Math.abs(e.v)*3.6)),(n/1e3).toFixed(2).replace(`.`,`,`))}},h0=new Set([`way/328490813`,`way/835850428`]),g0=(e,t,n)=>[e.c[0]+Math.sin(e.a)*t+Math.cos(e.a)*n,e.c[1]+Math.cos(e.a)*t-Math.sin(e.a)*n],_0=(e,t,n,r,i,a,o=32)=>Array.from({length:o+1},(s,c)=>{let l=i+(a-i)*c/o;return g0(e,t+Math.cos(l)*r,n+Math.sin(l)*r)}),v0=6.3,y0=new Set([`way/120510752`,`way/233663248`,`way/1075715919`,`way/1205402867`,`way/174265586`]),b0=[`way/120510752`,`way/430625435`],x0={},S0=e=>{x0=e},C0=e=>{let t=w0(e),n=x0[e.id]??0;return n<0&&!T0.includes(e.id)&&!b0.includes(e.id)?Math.min(t,-n):t},w0=e=>{let t=e.tags.highway??``,n=parseFloat(e.tags.width??``);if(b0.includes(e.id))return v0;if(T0.includes(e.id))return t===`tertiary`?7:4.2;if(n>1.5&&n<16)return n;let r=Math.max(0,x0[e.id]??0),i=(e,t,n)=>r?Math.max(e,Math.min(t,r)):n;return t===`motorway`?11:t===`motorway_link`?5.5:t===`primary`?e.tags.oneway===`yes`?8.5:e.tags.lanes===`3`?13:10:t===`tertiary`?i(5.4,7.2,6.2):t===`service`?e.tags.service===`parking_aisle`?5:e.tags.service===`driveway`?3:3.4:t===`track`?2.6:i(3.6,6.2,4.6)},T0=[],E0=e=>{T0.splice(0,T0.length,...e)},ev=(e,t)=>t>-45&&(t<262&&Math.abs(e+37+Math.max(0,t-150)*.12)<13||t<175&&e>-85&&e<22||Math.hypot(e+55,t-287)<34||e>-56&&e<4&&t>286&&t<342),tv=e=>{let t=e.tags.surface;return t===`unpaved`||t===`dirt`||t===`ground`||e.tags.highway===`track`||t===`gravel`||t===`fine_gravel`||t===`compacted`?`zwir`:t===`asphalt`?`asfalt`:t===`paving_stones`||t===`sett`||t===`concrete:plates`||t===`grass_paver`||e.tags.highway===`service`&&(e.tags.service===`driveway`||e.tags.service===`parking_aisle`&&ev(e.pts[0][0],e.pts[0][1]))?`kostka`:`asfalt`};function nv(e,t=1){let n=[];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)],c=Math.hypot(o[0]-a[0],o[1]-a[1]),l=Math.max(1,Math.round(c/t)),u=Math.max(.5,Math.hypot(a[0]-i[0],a[1]-i[1])),d=Math.max(.5,Math.hypot(s[0]-o[0],s[1]-o[1]));for(let t=0;t<l;t++){let f=t/l,p=(t,n,i,a)=>{let o=c*((n-t)/u*c+(i-n)/c*u)/(u+c),s=c*((i-n)/c*d+(a-i)/d*c)/(c+d),l=r===0?i-n:o,p=r===e.length-2?i-n:s,m=f*f,h=m*f;return(2*h-3*m+1)*n+(h-2*m+f)*l+(-2*h+3*m)*i+(h-m)*p};n.push([p(i[0],a[0],o[0],s[0]),p(i[1],a[1],o[1],s[1])])}}return n.push(e.at(-1)),n}function rv(e,t=1,n=.8){let r=[],i=e=>{let n=r.at(-1);if(!n){r.push(e);return}let i=Math.hypot(e[0]-n[0],e[1]-n[1]),a=Math.round(i/t);for(let t=1;t<a;t++)r.push([n[0]+(e[0]-n[0])*t/a,n[1]+(e[1]-n[1])*t/a]);i>.01&&r.push(e)};return e.forEach((a,o)=>{let s=e[o-1],c=e[o+1];if(!s||!c){i(a);return}let l=Math.hypot(s[0]-a[0],s[1]-a[1])||1,u=Math.hypot(c[0]-a[0],c[1]-a[1])||1,d=[(s[0]-a[0])/l,(s[1]-a[1])/l],f=[(c[0]-a[0])/u,(c[1]-a[1])/u],p=Math.hypot(d[0]+f[0],d[1]+f[1])/2,m=Math.min(l/2,u/2,2*n/Math.max(p,.02),30);if(p<.01){i(a);return}let h=[a[0]+d[0]*m,a[1]+d[1]*m],g=[a[0]+f[0]*m,a[1]+f[1]*m];i(h);for(let e of cv([h,a,g],Math.max(2,Math.round(2*m/t))).slice(1))r.push(e)}),r}var iv=new Set([`way/174265550`]),av=(e,t)=>{let n=0;return ov(e,t).filter((e,t,r)=>(t&&(n+=Math.hypot(e[0]-r[t-1][0],e[1]-r[t-1][1])),n>=40))},ov=(e,t=1)=>T0.includes(e.id)||b0.includes(e.id)?nv(e.pts,t):rv(e.pts,t);function sv(e,t){return e.map((n,r)=>{let i=e[Math.max(0,r-1)],a=e[Math.min(e.length-1,r+1)],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1,s=typeof t==`number`?t:t(r);return[n[0]+(a[1]-i[1])/o*s,n[1]-(a[0]-i[0])/o*s]})}var cv=([e,t,n],r=16)=>Array.from({length:r+1},(i,a)=>{let o=a/r,s=1-o;return[s*s*e[0]+2*s*o*t[0]+o*o*n[0],s*s*e[1]+2*s*o*t[1]+o*o*n[1]]});function lv(e){let t=new Map,n=[];for(let n of e)/construction|motorway/.test(n.tags.highway)||n.pts.forEach((e,r)=>{for(let i of[r-1,r+1]){let a=n.pts[i];if(!a)continue;let o=n.nodes[r],s=t.get(o),c={p:e,q:a,w:C0(n)/2,r:n};s?s.push(c):t.set(o,[c])}});for(let r of t.values()){if(r.length<3||new Set(r.map(e=>e.r.id)).size<2)continue;let t=r[0].p;if(ev(t[0],t[1]))continue;let i=r.map(e=>({...e,a:Math.atan2(e.q[1]-t[1],e.q[0]-t[0])})).sort((e,t)=>e.a-t.a);i.forEach((r,a)=>{let o=i[(a+1)%i.length],s=o.a-r.a;if(s<=0&&(s+=Math.PI*2),s>2.75||s<.35)return;let c=[Math.cos(r.a),Math.sin(r.a)],l=[Math.cos(o.a),Math.sin(o.a)],u=(o.w+r.w*Math.cos(s))/Math.sin(s),d=(r.w+o.w*Math.cos(s))/Math.sin(s),f=[t[0]+c[0]*u-c[1]*r.w,t[1]+c[1]*u+c[0]*r.w],p=e=>Math.hypot(e.q[0]-t[0],e.q[1]-t[1])+6,m=[r,o].some(e=>e.r.tags.highway===`service`||e.r.tags.highway===`track`),h=!m&&[r,o].some(e=>e.r.tags.highway===`primary`),g=(m?1.8:h?11:5)/Math.tan(s/2),_=Math.min(g,h?16:9,p(r)-u,p(o)-d);if(!(_>.4))return;let[v,y]=e.indexOf(r.r)<=e.indexOf(o.r)?[r.r,o.r]:[o.r,r.r];n.push({kind:tv(v),over:y,poly:[...cv([[f[0]+c[0]*_,f[1]+c[1]*_],f,[f[0]+l[0]*_,f[1]+l[1]*_]],8),t]})})}return n}function uv(e,t,n=null){let r=(e,t)=>{if(!n)return 0;let r=Math.floor(e-n.x0),i=Math.floor(t-n.y0);if(r<0||i<0||r>=n.w||i>=n.h||ev(e,t))return 0;let a=i*n.w+r;return n.a[a>>2]>>(a&3)*2&3},i=[];for(let t of e.areas){let e=t.tags,n=t.rings[0];e.amenity===`parking`?i.push({kind:/ground|gravel|unpaved|compacted/.test(e.surface??``)?`zwir`:/paving|sett|concrete/.test(e.surface??``)||!e.surface&&ev(n[0][0],n[0][1])?`kostka`:`asfalt`,poly:n}):e.landuse===`construction`&&i.push({kind:`zwir`,poly:n})}let a=e.areas.filter(e=>e.tags.leisure===`pitch`).map(e=>{let t=e.rings[0],n=0,r=0;t.forEach((e,i)=>{let a=t[(i+1)%t.length],o=Math.hypot(a[0]-e[0],a[1]-e[1]);o>n&&(n=o,r=Math.atan2(a[0]-e[0],a[1]-e[1]))});let i=t.map(e=>e[0]*Math.sin(r)+e[1]*Math.cos(r)),a=t.map(e=>e[0]*Math.cos(r)-e[1]*Math.sin(r)),o=Math.min(...i),s=Math.max(...i),c=Math.min(...a),l=Math.max(...a),u=(o+s)/2,d=(c+l)/2,f=e.tags.sport===`basketball`,p=f||h0.has(e.id)?1.2:.6;return{id:e.id,nazwa:e.tags.name??``,ring:t,c:[u*Math.sin(r)+d*Math.cos(r),u*Math.cos(r)-d*Math.sin(r)],a:r,L:s-o-2*p,W:l-c-2*p,typ:f?`kosz`:h0.has(e.id)?`sztuczna`:`trawa`,duze:s-o>80}}).filter(e=>e.L>14&&e.W>9);for(let e of a)e.typ!==`trawa`&&i.push({kind:`asfalt`,poly:e.ring,red:e.typ===`kosz`?1:2});let s=[];for(let t of e.paths){let e=t.tags.highway,n=t.tags.surface??``,r=/ground|dirt|unpaved|gravel|grass|compacted/.test(n)||e===`path`&&!n,a=e===`path`?1.3:e===`cycleway`?2.4:e===`pedestrian`?3.5:parseFloat(t.tags.width??``)||1.7,o=[],c=()=>{o.length>2&&(!r&&e!==`steps`&&!t.tags.zatoka&&s.push({l:o,w:a,czerw:y0.has(t.id.replace(`/chodnik`,``))}),i.push({kind:r?`zwir`:n===`asphalt`?`asfalt`:`kostka`,line:o,w:a,red:+(t.tags.zatoka===`1`)})),o=[]};for(let e of rv(t.pts,1.5))ev(e[0],e[1])?c():o.push(e);c()}for(let e of t.nawierzchnie)i.push({kind:e.typ,poly:e.obrys,line:e.linia,w:e.szer,red:+!!e.czerwona});let c=[...e.roads].sort((e,t)=>C0(e)-C0(t)),l=new Map;for(let{over:e,...t}of lv(c)){let n=l.get(e);n?n.push(t):l.set(e,[t])}for(let e of c)if(e.tags.highway!==`construction`){i.push(...l.get(e)??[]);let t=e.tags.highway,n=T0.includes(e.id)||b0.includes(e.id);i.push({kind:tv(e),line:ov(e,n?1:t===`motorway`?4:2),w:C0(e)})}for(let e of t.narozniki)i.push({kind:`asfalt`,poly:[...cv(e.luk),e.srodek]});let u=t=>nv(e.roads.find(e=>e.id===t).pts,1),[d,f]=b0.map(t=>e.roads.find(e=>e.id===t)),p=nv([...d.pts,...f.pts.slice(1)],1),m=t.chodniki.map(t=>{let n=t.bok??(t.strona===`wschod`?1:-1),r=t.droga?C0(e.roads.find(e=>e.id===t.droga))/2:t.luk?0:v0/2+(t.odsun??0),i=t.luk?cv(t.luk):t.droga?function(e,t,n){let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let i=r.at(-1);return t<0&&(t+=i),n<=0&&(n+=i),e.filter((e,i)=>r[i]>=t-.01&&r[i]<=n+.01)}(u(t.droga),t.od,t.do):p.filter(e=>e[1]>=t.od&&e[1]<=t.do),a=[0];i.forEach((e,t)=>{t&&a.push(a[t-1]+Math.hypot(e[0]-i[t-1][0],e[1]-i[t-1][1]))});let o=e=>t.strona?i[e][1]:a[e],s=i.map((e,n)=>.035+.085*(e=>t.obnizenia.reduce((t,[n,r])=>Math.min(t,1-C_(n-1,n,e)*C_(r+1,r,e)),1))(o(n)));return{left:sv(i,n*r),right:sv(i,n*(r+t.szer)),h:s,s:a,side:n,red:i.map((e,n)=>+!!t.czerwone.some(([e,t])=>o(n)>e&&o(n)<t))}}),h=m.length,g=(e,t)=>{let n=1/0,r=0;for(let i=1;i<t.length;i++){let a=o(e,t[i-1],t[i]),s=Math.hypot(a[0]-e[0],a[1]-e[1]);s<n&&(n=s,r=i)}return{d:n,i:r}},_=(e,t)=>[Math.min(...e.map(e=>e[0]))-t,Math.min(...e.map(e=>e[1]))-t,Math.max(...e.map(e=>e[0]))+t,Math.max(...e.map(e=>e[1]))+t],v=i.map(e=>_(e.poly??e.line,(e.w??0)/2)),y=new Map,b=(e,t)=>(e+4096)*8192+t+4096;i.forEach((e,t)=>{let n=(e,n)=>{for(let r=Math.floor(e[0]/16);r<=Math.floor(e[2]/16);r++)for(let i=Math.floor(e[1]/16);i<=Math.floor(e[3]/16);i++){let e=b(r,i),a=y.get(e);a?a.push(t,n):y.set(e,[t,n])}};if(e.poly)n(v[t],0);else for(let t=1;t<e.line.length;t++)n(_([e.line[t-1],e.line[t]],e.w/2),t)});let x=(e,t)=>{let n=y.get(b(Math.floor(e/16),Math.floor(t/16)));if(!n)return`trawa`;for(let r=n.length-2;r>=0;r-=2){let a=i[n[r]],o=n[r+1];if(a.poly){if(w_(e,t,a.poly))return a.kind}else{let n=a.line[o-1],r=a.line[o],i=r[0]-n[0],s=r[1]-n[1],c=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*s)/(i*i+s*s||1))),l=n[0]+c*i-e,u=n[1]+c*s-t;if(l*l+u*u<a.w*a.w/4)return a.kind}}return`trawa`},S=c.filter(e=>e.tags.highway!==`construction`).map(e=>({l:ov(e,4),w:C0(e)/2,m:!/service|track/.test(e.tags.highway)})),C=new Map;S.forEach((e,t)=>{for(let n=1;n<e.l.length;n++){let r=_([e.l[n-1],e.l[n]],e.w+3);for(let e=Math.floor(r[0]/16);e<=Math.floor(r[2]/16);e++)for(let i=Math.floor(r[1]/16);i<=Math.floor(r[3]/16);i++){let r=b(e,i),a=C.get(r);a?a.push(t,n):C.set(r,[t,n])}}});let w=(e,t,n)=>{let r=9,i=C.get(b(Math.floor(e/16),Math.floor(t/16)))??[];for(let a=0;a<i.length;a+=2){let s=S[i[a]];if(s.m!==n)continue;let c=o([e,t],s.l[i[a+1]-1],s.l[i[a+1]]);r=Math.min(r,Math.hypot(c[0]-e,c[1]-t)-s.w)}return r},T=(e,t)=>w(e,t,!0),E=(e,t)=>w(e,t,!0)<.9,D=(e,t)=>w(e,t,!1)<.4;for(let{l:e,w:t,czerw:n}of s){let i=[],a=0,o=e.length>3?e:[],s=()=>{let e=sv(i,a*(t/2+1.6)),o=i.map(()=>!1);if(n){let t=-1;for(let n=0;n<=i.length;n++){let a=n<i.length&&r(e[n][0],e[n][1])>0;if(a&&t<0&&(t=n),!a&&t>=0){let e=(n-t)*1.5;e>=3&&e<=12&&o.fill(!0,t,n),t=-1}}}if(i.length>5)for(let e=0;e<i.length-1;e+=30){let n=i.slice(Math.max(0,e),e+31);if(n.length<3)break;let r=sv(n,-a*t/2),s=sv(n,a*t/2),c=[0];n.forEach((e,t)=>{t&&c.push(c[t-1]+Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1]))});let l=n.map((t,n)=>u(t)||o[e+n]?.02:.12),d=l.map((e,t)=>(l[Math.max(0,t-1)]+l[t]*2+l[Math.min(l.length-1,t+1)])/4);m.push({left:r,right:s,h:d,s:c,side:a,red:n.map((t,n)=>D(t[0],t[1])||o[e+n]?1:0)})}i=[]},c=e=>m.slice(0,h).some(t=>{let n=g(e,t.left).d,r=g(e,t.right).d,i=Math.hypot(t.left[0][0]-t.right[0][0],t.left[0][1]-t.right[0][1]);return n+r<i+1.2}),l=e=>T(e[0],e[1])<0||c(e),u=e=>T(e[0],e[1])<.35||D(e[0],e[1]);o.forEach((e,n)=>{let r=o[Math.min(n+1,o.length-1)],c=o[Math.max(0,n-1)],u=Math.hypot(r[0]-c[0],r[1]-c[1])||1,d=[(r[1]-c[1])/u,-(r[0]-c[0])/u],f=t/2+.7,p=E(e[0]+d[0]*f,e[1]+d[1]*f),m=E(e[0]-d[0]*f,e[1]-d[1]*f),h=p&&!m?-1:m&&!p?1:0;(l(e)||!h||a&&h!==a)&&(s(),a=0,l(e)||!h)||(a=h,i.push(e))}),s()}let O=m.map(e=>{let t=e.left.map((t,n)=>[(t[0]+e.right[n][0])/2,(t[1]+e.right[n][1])/2]),n=[...e.left,...e.right];return{w:e,mid:t,x0:Math.min(...n.map(e=>e[0])),x1:Math.max(...n.map(e=>e[0])),y0:Math.min(...n.map(e=>e[1])),y1:Math.max(...n.map(e=>e[1]))}}),k=new Map;O.forEach((e,t)=>{for(let n=Math.floor(e.x0/16);n<=Math.floor(e.x1/16);n++)for(let r=Math.floor(e.y0/16);r<=Math.floor(e.y1/16);r++){let e=b(n,r);k.set(e,[...k.get(e)??[],t])}});let A=c.filter(e=>iv.has(e.id)).map(e=>av(e,2)),j=new Set(A.flatMap(e=>e.flatMap(e=>[-1,0,1].flatMap(t=>[-1,0,1].map(n=>b(Math.floor((e[0]+t*.26)/16),Math.floor((e[1]+n*.26)/16))))))),M=(e,t,n)=>{for(let r of k.get(b(Math.floor(e/16),Math.floor(t/16)))??[]){let{w:i,mid:a,x0:o,x1:s,y0:c,y1:l}=O[r];if(e<o||e>s||t<c||t>l)continue;let u=g([e,t],a),d=u.i,f=i.left[d],p=i.right[d],m=Math.hypot(p[0]-f[0],p[1]-f[1]);if(u.d>=m/2||!m)continue;let h=[(p[0]-f[0])/m,(p[1]-f[1])/m],_=m+n-((e-f[0])*h[0]+(t-f[1])*h[1]);return[e+h[0]*_,t+h[1]*_]}return null},N=new Map;for(let e of c)if(!/construction|motorway/.test(e.tags.highway))for(let t of e.nodes){let n=N.get(t);n?n.push(e):N.set(t,[e])}let P=e.roads.filter(e=>/^(tertiary|residential|unclassified|living_street|primary)$/.test(e.tags.highway)&&!b0.includes(e.id)&&tv(e)===`asfalt`).map(e=>{let t=ov(e,1);return{id:e.id,l:t,w:C0(e),cuts:/primary|tertiary/.test(e.tags.highway)?(e=>e.nodes.flatMap((t,n)=>(N.get(t)??[]).flatMap(r=>{if(r===e)return[];let i=e.pts[n],a=e.pts[Math.max(0,n-1)],o=e.pts[Math.min(e.pts.length-1,n+1)],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1,c=[(o[1]-a[1])/s,-(o[0]-a[0])/s],l=r.nodes.indexOf(t);return[r.pts[l-1],r.pts[l+1]].flatMap(e=>{if(!e)return[];let t=Math.hypot(e[0]-i[0],e[1]-i[1])||1,n=((e[0]-i[0])*c[0]+(e[1]-i[1])*c[1])/t;return Math.abs(n)<.4?[]:[{p:i,R:C0(r)/2/Math.abs(n)+1.2,side:Math.sign(n),os:!/service|track/.test(r.tags.highway)}]})})))(e):[],cls:e.tags.highway,trzy:e.tags.lanes===`3`&&e.tags.oneway!==`yes`,b:_(t,C0(e)),hand:T0.includes(e.id)}});return{shapes:i,boxes:v,walks:m,hand:h,axis:p,axisBox:_(p,4),at:function(e,t){for(let n of k.get(b(Math.floor(e/16),Math.floor(t/16)))??[]){let r=O[n],{w:i,mid:a}=r;if(e<r.x0||e>r.x1||t<r.y0||t>r.y1)continue;let o=g([e,t],a),s=o.i;if(o.d<Math.hypot(i.left[s][0]-i.right[s][0],i.left[s][1]-i.right[s][1])/2)return{kind:`kostka`,h:i.h[s]}}if(j.has(b(Math.floor(e/16),Math.floor(t/16))))for(let n of A){let r=g([e,t],n);if(r.d<.26)return{kind:`kostka`,h:-.025*(1-r.d/.26)}}return{kind:x(e,t),h:0}},zaChodnik:M,flat:x,major:P,line:u,grunt:r,zatoki:e.paths.filter(e=>e.tags.linia).map(e=>{let t=sv(e.pts,+e.tags.linia*parseFloat(e.tags.width)/2);return{l:t,b:_(t,1)}}),zebras:function(e){let t=new Map;for(let n of e.roads)/primary|secondary|tertiary|residential|unclassified/.test(n.tags.highway)&&n.pts.forEach((e,r)=>t.set(e.join(),{r:n,i:r}));return e.points.flatMap(e=>{let n=e.tags,r=t.get(e.p.join());if(n.highway!==`crossing`||!r||ev(e.p[0],e.p[1])||n[`crossing:markings`]===`no`||n.crossing===`unmarked`||!(n.crossing||n[`crossing:markings`]||n.crossing_ref||/primary|tertiary/.test(r.r.tags.highway)))return[];let i=r.r.pts[Math.max(0,r.i-1)],a=r.r.pts[Math.min(r.r.pts.length-1,r.i+1)];return[{id:e.id,p:e.p,a:Math.atan2(a[0]-i[0],a[1]-i[1]),w:C0(r.r)}]})}(e),stopy:function(e){let t=new Map;for(let n of e.roads)/primary|tertiary|residential/.test(n.tags.highway)&&n.pts.forEach((e,r)=>{t.has(e.join())&&n.tags.highway!==`primary`||t.set(e.join(),{r:n,i:r})});return e.points.flatMap(e=>{let n=t.get(e.p.join());if(e.tags.highway!==`traffic_signals`||!n||ev(e.p[0],e.p[1]))return[];let r=e.tags[`traffic_signals:direction`]===`backward`?-1:1,i=n.r.pts[Math.max(0,n.i-1)],a=n.r.pts[Math.min(n.r.pts.length-1,n.i+1)],o=Math.atan2((a[0]-i[0])*r,(a[1]-i[1])*r),s=C0(n.r)/2,c=n.r.tags.highway===`primary`,l=c&&n.r.tags.lanes===`3`&&n.r.tags.oneway!==`yes`,u=n.r.tags.oneway===`yes`;return[{id:e.id,p:e.p,a:o,w:s,main:c,three:l,x0:u?-s+.4:l?-1.7:.15,x1:c?s-1.35:s-.2}]})}(e),boiska:a.map(e=>({...e,l:function(e){let t=e.L/2,n=e.W/2,r=(t,n)=>g0(e,t,n),i=(e,t,n)=>[r(e,-n),r(t,-n),r(t,n),r(e,n)],a=[[r(-t,-n),r(t,-n),r(t,n),r(-t,n),r(-t,-n)],[r(0,-n),r(0,n)]],o=e.duze?1:Math.min(.62,e.W/45);if(e.typ===`kosz`){a.push(_0(e,0,0,1.8,0,6.2832));for(let o of[-1,1])a.push(i(o*t,o*(t-5.8),2.45),_0(e,o*(t-5.8),0,1.8,o>0?Math.PI/2:-Math.PI/2,o>0?Math.PI*1.5:Math.PI/2),[r(o*t,-Math.min(6.6,n-.9)),..._0(e,o*(t-1.6),0,Math.min(6.75,n-.8),o>0?Math.PI/2+.2:Math.PI/2-.2,o>0?Math.PI*1.5-.2:-Math.PI/2+.2).reverse(),r(o*t,Math.min(6.6,n-.9))]);return a}a.push(_0(e,0,0,9.15*o,0,6.2832));for(let r of[-1,1]){a.push(i(r*t,r*(t-16.5*o),Math.min(20.16*o,n-2)),i(r*t,r*(t-5.5*o),9.16*o));let s=Math.acos(5.5/9.15);a.push(_0(e,r*(t-11*o),0,9.15*o,r>0?Math.PI-s:-s,r>0?Math.PI+s:s,14))}return a}(e),b:_(e.ring,1)}))}}var dv=`float ls(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`,fv=`${dv}
  vec3 kostka(vec3 c,vec2 u,vec3 m1,vec3 m2,float d){ float r=floor(u.y*16.),x=u.x*8.+mod(r,2.)*.5; vec2 id=vec2(floor(x),r),f=vec2(fract(x),fract(u.y*16.)); float h=ls(id),z=smoothstep(28.,9.,d);
    c*=mix(1.,.86+.27*h,z)*mix(vec3(1.),mix(vec3(1.04,1.,.95),vec3(.96,1.,1.03),ls(id+31.)),z); float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)),fu=smoothstep(.10,.03,e)*smoothstep(20.,5.,d);
    c=mix(c,mix(vec3(.30,.27,.21),vec3(.10,.14,.045),smoothstep(.5,.68,m2.g)),fu*(.25+.35*m1.b)); return c*(1.-.22*smoothstep(.55,.8,m1.r*.6+m2.b*.4)); }`,pv={"":``,mur:`float sm=texture2D(uMac,vec2(hz/2.9+.02*sin(vWp.y*1.7+hz),vWp.y/12.)).b; diffuseColor.rgb*=1.-.06*smoothstep(.5,.9,sm);`,dach:`vec2 ti=floor(vMapUv*8.); float tz=smoothstep(70.,20.,length(vViewPosition)),th=ls(ti); diffuseColor.rgb*=mix(1.,.91+.17*th,tz); diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.91,.76),smoothstep(.56,.80,a.g*.6+b.r*.4));`,krawez:`float kx=vMapUv.x*ROZM,kd=length(vViewPosition),kf=min(fract(kx),1.-fract(kx)); diffuseColor.rgb*=mix(1.,.88+.20*ls(vec2(floor(kx),floor(hz/40.))),smoothstep(70.,25.,kd)); diffuseColor.rgb*=1.-.62*smoothstep(.012,.005,kf)*smoothstep(26.,8.,kd); vec3 kb=texture2D(uMac,vec2(hz,vWp.x-vWp.z)/2.3).rgb; diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.69,.62),smoothstep(.45,.8,kb.b*.6+kb.g*.4));`,kostka:`diffuseColor.rgb=kostka(diffuseColor.rgb,vMapUv,texture2D(uMac,vWp.xz/9.).rgb,texture2D(uMac,vWp.xz/2.7+.4).rgb,length(vViewPosition));`},mv={x0:-1700,y0:-2100,x1:1560,y1:850},hv={x0:-1792,y0:-2176,n:56};function gv(e,t,n,r){let i=new sl({roughness:1,metalness:0}),a=mv;return i.onBeforeCompile=i=>{Object.assign(i.uniforms,t,n,{uMacro:{value:e.macro.map},uA:{value:e.asphalt.map},uAn:{value:e.asphalt.normal},uP:{value:e.paving.map},uPn:{value:e.paving.normal},uG:{value:e.grass.map},uGn:{value:e.grass.normal},uZ:{value:e.gravel.map}}),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vW; uniform sampler2D uMask,uPaint,uMacro,uA,uAn,uP,uPn,uG,uGn,uZ,uLand,uAct; uniform vec4 uRect; vec4 gN; float gR;
      ${r?fv:``}
      // Gładkie (B-sklejane) próbkowanie masek z bliska: krawędzie jezdni i linie bez schodków.
      vec3 gladko(sampler2D t,vec2 uv){vec2 s=vec2(textureSize(t,0)),p=uv*s-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(p-.5+w1/g0)/s,b=(p+1.5+w3/g1)/s;return mix(mix(textureLod(t,b,0.).rgb,textureLod(t,vec2(a.x,b.y),0.).rgb,g0.x),mix(textureLod(t,vec2(b.x,a.y),0.).rgb,textureLod(t,a,0.).rgb,g0.x),g0.y);}`).replace(`#include <map_fragment>`,`
      vec2 w=vec2(vW.x,-vW.z);
      ${r?``:`if(texture2D(uAct,(w-vec2(${hv.x0}.,${hv.y0}.))/${hv.n*64}.).r>.5)discard;`}
      vec2 mu=(w-uRect.xy)/uRect.zw;
      bool inside=${r?`true`:`mu.x>0.&&mu.y>0.&&mu.x<1.&&mu.y<1.`};
      vec3 k=inside?texture2D(uMask,mu).rgb:vec3(0.), pt=${r?`texture2D(uPaint,mu).rgb`:`vec3(0.)`}, mac=texture2D(uMacro,w/60.).rgb, mac2=texture2D(uMacro,w/17.+.37).rgb;
      ${r?`if(length(vViewPosition)<16.){k=gladko(uMask,mu);pt=gladko(uPaint,mu);}`:``}
      vec3 ld=inside?texture2D(uLand,(w-vec2(${a.x0}.,${a.y0}.))/vec2(${a.x1-a.x0}.,${a.y1-a.y0}.)).rgb:vec3(0.);
      ${r?`float zd=(texture2D(uG,w/1.1+.4).g-.33)*.5*smoothstep(30.,8.,length(vViewPosition))*smoothstep(.95,.65,k.r+k.g+k.b); k.r=smoothstep(.42-(mac2.b-.5)*.3+zd,.58-(mac2.b-.5)*.3+zd,k.r);k.g=smoothstep(.44+zd,.56+zd,k.g);k.b=smoothstep(.35-(mac2.b-.5)*.5,.65,k.b);`:``}
      vec3 grass=texture2D(uG,w/2.5).rgb; vec3 g2=texture2D(uG,w/7.3+.21).rgb; grass=mix(grass,g2,.35);
      vec3 mac3=texture2D(uMacro,w/6.3+.61).rgb;
      grass*=mix(vec3(.74,.82,.74),vec3(1.24,1.10,1.02),smoothstep(.3,.7,mac.r)); grass*=.70+.56*mac2.g;
      grass=mix(grass,vec3(.30,.255,.13)*(.7+.6*mac3.b),smoothstep(.56,.80,mac2.b*.6+mac3.g*.4+mac.b*.12)*.62);
      grass*=.80+.40*mac3.b;
      // Uprawy: łan dojrzałego zboża (R), rośliny zielone i runo leśne (G), woda (B).
      float eg=(mac3.g-.5)*.35, wh=smoothstep(.4+eg,.6+eg,ld.r), gr=smoothstep(.3+eg,.6+eg,ld.g), wa=smoothstep(.45,.6,ld.b);
      float row=.5+.5*sin((w.x*.36+w.y*.93)*8.4+mac2.r*3.); row=mix(.5,row,smoothstep(70.,12.,length(vViewPosition)));
      grass=mix(grass,vec3(.50,.375,.155)*(.72+.34*mac2.g+.22*mac3.b)*(.86+.24*row),wh);
      grass=mix(grass,grass*vec3(.50,.66,.42)*(.8+.4*row),gr);
      vec4 aN=texture2D(uAn,w/3.), pN=texture2D(uPn,w/1.6), sN=texture2D(uGn,w/2.5);
      vec3 asf=texture2D(uA,w/3.).rgb; float vd=length(vViewPosition), nr=smoothstep(9.,1.5,vd); asf*=mix(1.,.80+.5*texture2D(uA,vec2(w.y,-w.x)/.87+.3).g,nr*.55); asf*=(.86+.24*mac.g)*(.90+.18*mac2.g)*vec3(.80,.835,.88);
      asf*=1.-pt.b*.75; asf=mix(asf,asf*vec3(1.10,1.08,1.04),smoothstep(.45,.7,mac.b)*.8);
      float worn=smoothstep(.20,.52,aN.a+mac2.b*.35);
      vec3 white=vec3(.80,.80,.77), red=vec3(.44,.13,.10);
      float wp=${r?`smoothstep(.35,.65,pt.r)`:`pt.r`}*worn, rp=${r?`smoothstep(.35,.65,pt.g)`:`pt.g`};
      // Farba: biała (R), czerwona (G); obie naraz oznaczają sztuczną murawę.
      asf=mix(asf,red,rp*(1.-wp)*mix(worn,1.,.5)*.92); asf=mix(asf,white*(.88+.12*mac2.g),wp*(1.-rp)*.94); asf=mix(asf,vec3(.10,.17,.085)*(.8+.4*mac2.g)*(.9+.2*aN.a),wp*rp);
      vec3 pav=texture2D(uP,w/1.6).rgb; pav*=mix(vec3(.86,.85,.82),vec3(.93,.50,.42),rp)*(.74+.42*mac2.g)*(.86+.28*texture2D(uMacro,w/5.1+.13).b);
      ${r?`if(k.g>.003) pav=kostka(pav,w/1.6,mac2.rgb,mac3.rgb,vd);`:``}
      vec3 zw=texture2D(uZ,w/1.5).rgb*(.8+.35*mac2.r);
      float ga=clamp(1.-k.r-k.g-k.b,0.,1.);
      ${r?`float edge=ga*smoothstep(.01,.4,texture2D(uMask,mu,3.).r); grass=mix(grass,zw*.86,edge*smoothstep(.25,.6,mac2.b+.25)*.8);`:``}
      ${r?`// Styk kostki z trawą: pas ziemi i przydeptanej darni po jednej stronie, zapiaszczone i omszałe brzegi po drugiej.
      { vec2 sm=texture2D(uMask,mu,2.5).rg; float sg=sm.g, bj=1.-smoothstep(.04,.25,sm.r), zi=ga*smoothstep(.03,.42,sg)*(.45+.75*mac3.g); grass=mix(grass,vec3(.17,.135,.085)*(.7+.7*texture2D(uZ,w/.9).g),clamp(zi,0.,1.)*.75*bj);
        float br=k.g*(1.-smoothstep(.45,.95,sg)); pav=mix(pav,pav*vec3(.62,.63,.50),br*.8*bj*(.5+.8*mac3.b)); }
      // Kwiatki białej koniczyny i mleczu w bliskiej darni.
      if(vd<16.&&ga>.6){ vec2 kc=w*3.4,ki=floor(kc),kp=vec2(ls(ki+3.),ls(ki+17.))*.8+.1; float kl=ls(ki+51.),kd=length(fract(kc)-kp); float jest=step(1.-.55*smoothstep(.42,.66,mac2.g),kl)*smoothstep(16.,9.,vd); grass=mix(grass,ls(ki+5.)<.82?vec3(.62,.62,.54):vec3(.70,.50,.04),jest*smoothstep(.05,.03,kd)); }`:``}
      ${r?`grass=mix(grass,vec3(.72,.73,.66),smoothstep(.35,.7,pt.r)*(1.-pt.g)*.72);`:``}
      grass=mix(grass,vec3(.045,.06,.05),wa);
      vec3 c=grass*ga+asf*k.r+pav*k.g+zw*k.b;
      gN=mix(sN,vec4(.5,.5,1.,.5),wa)*ga+aN*k.r+pN*k.g+vec4(.5,.5,1.,.5)*k.b;
      gR=mix(.97,.12,wa)*ga+(.90-wp*.25)*k.r+.88*k.g+.96*k.b;
      diffuseColor.rgb=c;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_maps>`,`
      { vec3 q=gN.xyz*2.-1.; float fd=smoothstep(45.,6.,length(vViewPosition)); q.xy*=fd*.9;
        vec3 wn=inverseTransformDirection(normal,viewMatrix); wn=normalize(wn+vec3(q.x,0.,-q.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`)},i.customProgramCacheKey=()=>`ground${r}`,i}function _v(e){let t=new xo;return t.setAttribute(`position`,new ro(e.p,3)),t.setAttribute(`normal`,new ro(e.n,3)),t.setIndex(new ro(e.ix,1)),t}var vv=.5,yv=class{mini;full;pick;base=document.createElement(`canvas`);g;big;view={x:-100,y:-700,k:.3};open=!1;constructor(e,t,n,r,i){this.mini=n,this.full=r,this.pick=i;let a=this.base,o=a.getContext(`2d`);a.width=(mv.x1-mv.x0)*vv,a.height=(mv.y1-mv.y0)*vv,o.setTransform(vv,0,0,-.5,-mv.x0*vv,mv.y1*vv);let s=e=>e.forEach((e,t)=>t?o.lineTo(e[0],e[1]):o.moveTo(e[0],e[1])),c=(e,t)=>{o.beginPath(),e.forEach(e=>{s(e),o.closePath()}),o.fillStyle=t,o.fill(`evenodd`)};o.fillStyle=`#dfe3d3`,o.fillRect(mv.x0,mv.y0,9999,9999);for(let t of e.areas)(t.tags.landuse===`forest`||t.tags.natural===`wood`)&&c(t.rings,`#b9cda4`);for(let t of e.areas)t.tags.natural===`water`&&c(t.rings,`#9cc3d9`);for(let t of e.lines)t.tags.waterway&&(o.beginPath(),s(t.pts),o.strokeStyle=`#9cc3d9`,o.lineWidth=4,o.stroke());o.beginPath(),s(t),o.closePath(),o.fillStyle=`#ffffff55`,o.fill(),o.strokeStyle=`#7b6f86`,o.lineWidth=7,o.setLineDash([26,16]),o.stroke(),o.setLineDash([]);for(let t of e.buildings)c(t.rings,`#a99f94`);o.lineCap=o.lineJoin=`round`;for(let[t,n]of[[4,`#8d8d86`],[0,`#ffffff`]])for(let r of e.roads){let e=r.tags.highway;if(/construction/.test(e))continue;let i=/service|track/.test(e);o.beginPath(),s(r.pts),o.strokeStyle=t?n:e===`tertiary`?`#f7dc8a`:/primary|motorway/.test(e)?`#eda56b`:i?`#f4f2ea`:`#fff`,o.lineWidth=Math.max(i?3.5:7,C0(r)*(i?1:1.5))+t,o.stroke()}let l=new Map;for(let t of e.roads){let e=t.tags.name;if(!e)continue;let n=Ec(t.pts),r=nv(t.pts,5),i=r.length>>1,a=r[Math.max(0,i-3)],o=r[Math.min(r.length-1,i+3)];n>60&&n>(l.get(e)?.l??0)&&l.set(e,{l:n,p:r[i],a:Math.atan2(o[1]-a[1],o[0]-a[0])})}o.font=`600 24px "Segoe UI",sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`;for(let[e,{p:t,a:n}]of l){o.save(),o.translate(t[0],t[1]),o.scale(1,-1);let r=-n;Math.cos(r)<0&&(r+=Math.PI),o.rotate(r),o.strokeStyle=`#ffffffd0`,o.lineWidth=6,o.strokeText(e,0,-15),o.fillStyle=`#2c3430`,o.fillText(e,0,-15),o.restore()}this.g=n.getContext(`2d`),this.big=r.getContext(`2d`);let u=null,d=0,f=e=>[(e.clientX-r.clientWidth/2)/this.view.k+this.view.x,-(e.clientY-r.clientHeight/2)/this.view.k+this.view.y],p=new Map,m=()=>{let[e,t]=[...p.values()];return e&&t?Math.hypot(e[0]-t[0],e[1]-t[1]):0},h=e=>{p.delete(e.pointerId)};r.addEventListener(`pointercancel`,e=>{h(e),u=null}),r.addEventListener(`pointerdown`,e=>{p.set(e.pointerId,[e.clientX,e.clientY]),p.size>1?(u=null,d=99):(u=[e.clientX,e.clientY],d=0,r.setPointerCapture(e.pointerId))}),r.addEventListener(`pointermove`,e=>{if(p.size>1&&p.has(e.pointerId)){let t=m();p.set(e.pointerId,[e.clientX,e.clientY]),t>0&&(this.view.k=Math.max(.15,Math.min(3,this.view.k*m()/t)))}else u&&=(this.view.x-=(e.clientX-u[0])/this.view.k,this.view.y+=(e.clientY-u[1])/this.view.k,d+=Math.abs(e.clientX-u[0])+Math.abs(e.clientY-u[1]),[e.clientX,e.clientY])}),r.addEventListener(`pointerup`,e=>{h(e);let t=u;u=null,t&&d<8&&this.pick(f(e))}),r.addEventListener(`wheel`,e=>{e.preventDefault(),this.view.k=Math.max(.15,Math.min(3,this.view.k*Math.exp(-e.deltaY*.0014)))},{passive:!1})}toggle(e=!this.open,t=0,n=0){this.open=e,this.full.hidden=!e,e&&(this.view={x:t,y:n,k:Math.max(.3,Math.min(this.full.clientWidth,this.full.clientHeight)/2300)})}draw(e,t,n,r,i){let a=Math.min(2,devicePixelRatio),o=(a,o)=>{a.imageSmoothingQuality=`high`,a.save(),a.scale(1/vv,-1/vv),a.drawImage(this.base,mv.x0*vv,-mv.y1*vv),a.restore(),r&&r.length>1&&(a.beginPath(),r.forEach((e,t)=>t?a.lineTo(e[0],e[1]):a.moveTo(e[0],e[1])),a.lineJoin=a.lineCap=`round`,a.strokeStyle=`#c8321f`,a.lineWidth=4.5/o,a.stroke()),i&&(a.beginPath(),a.arc(i[0],i[1],6/o,0,7),a.fillStyle=`#c8321f`,a.fill(),a.strokeStyle=`#fff`,a.lineWidth=2/o,a.stroke()),a.save(),a.translate(e,t),a.rotate(-n),a.scale(1/o,1/o),a.beginPath(),a.moveTo(0,11),a.lineTo(7,-8),a.lineTo(0,-4),a.lineTo(-7,-8),a.closePath(),a.fillStyle=`#13201b`,a.fill(),a.strokeStyle=`#fff`,a.lineWidth=2,a.stroke(),a.restore()};if(this.open){let e=this.full,t=this.big,n=e.clientWidth,r=e.clientHeight;(e.width!==Math.round(n*a)||e.height!==Math.round(r*a))&&(e.width=Math.round(n*a),e.height=Math.round(r*a)),t.setTransform(a,0,0,a,0,0),t.fillStyle=`#cfd5c6`,t.fillRect(0,0,n,r),t.translate(n/2,r/2),t.scale(this.view.k,-this.view.k),t.translate(-this.view.x,-this.view.y),o(t,this.view.k);return}let s=this.mini,c=s.clientWidth;if(!c)return;s.width!==Math.round(c*a)&&(s.width=s.height=Math.round(c*a));let l=this.g,u=c/330;l.setTransform(a,0,0,a,0,0),l.fillStyle=`#cfd5c6`,l.fillRect(0,0,c,c),l.translate(c/2,c*.64),l.scale(u,-u),l.rotate(n),l.translate(-e,-t),o(l,u)}},bv=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).replace(/ł/g,`l`).replace(/^(ul\.|ulica)\s*/,``).trim();function xv(e){let t=e.m?.[7];if(!t||e.o.dach||e.o.okap||e.o.jedna)return[e];let n=e.ring.length,r=e.ring.reduce((e,t)=>e+t[0],0)/n,i=e.ring.reduce((e,t)=>e+t[1],0)/n,a=Math.cos(e.theta),o=Math.sin(e.theta),s=e.ring.map(([e,t])=>[(e-r)*a+(t-i)*o,-(e-r)*o+(t-i)*a]),c=e=>e.map(([e,t])=>[r+e*a-t*o,i+e*o+t*a]),l=Tv(s),u=l.map((e,t)=>t?function(e,t){let n={...e};for(let e of t)if(!(e.u1<=n.u0+.05||e.u0>=n.u1-.05||e.v1<=n.v0+.05||e.v0>=n.v1-.05)){if(e.v0<=n.v0+.05&&e.v1>=n.v1-.05){if(e.u0<=n.u0+.05)n.u0=e.u1;else if(e.u1>=n.u1-.05)n.u1=e.u0;else return null}else if(e.u0<=n.u0+.05&&e.u1>=n.u1-.05){if(e.v0<=n.v0+.05)n.v0=e.v1;else if(e.v1>=n.v1-.05)n.v1=e.v0;else return null}else return null}return n.u1-n.u0>.5&&n.v1-n.v0>.5?n:null}(e,l.slice(0,t)):e),d=b_(`kol${e.id}`),f=e=>e[Math.floor(d()*e.length)],p={...e.o,kolor:e.o.kolor??f(Cv),cokol:e.o.cokol??`#8d8579`,pokrycie:(t=>e.o.pokrycie??t)(d()<.75?`dachowka`:`blacha`),rynna:(t=>e.o.rynna??t)(d()<.5?`#5b3a2c`:`#4a4a4a`),rama:(t=>e.o.rama??t)(d()<.55?`#efefec`:`#5a3c28`)},m=l.filter((e,n)=>!n||!t[n-1]||!u[n]),h=[{...e,ring:c(function(e){let t=e=>[...new Set(e.map(e=>Math.round(e*100)/100))].sort((e,t)=>e-t),n=t(e.flatMap(e=>[e.u0,e.u1])),r=t(e.flatMap(e=>[e.v0,e.v1])),i=(t,i)=>t>=0&&i>=0&&t<n.length-1&&i<r.length-1&&e.some(e=>{let a=(n[t]+n[t+1])/2,o=(r[i]+r[i+1])/2;return a>e.u0&&a<e.u1&&o>e.v0&&o<e.v1}),a=new Map;for(let e=0;e<n.length-1;e++)for(let t=0;t<r.length-1;t++)i(e,t)&&(i(e,t-1)||a.set(`${e},${t}`,`${e+1},${t}`),i(e+1,t)||a.set(`${e+1},${t}`,`${e+1},${t+1}`),i(e,t+1)||a.set(`${e+1},${t+1}`,`${e},${t+1}`),i(e-1,t)||a.set(`${e},${t+1}`,`${e},${t}`));let o=[],s=0;for(;a.size;){let e=[],t=a.keys().next().value;for(;a.has(t);){let[i,o]=t.split(`,`).map(Number);e.push([n[i],r[o]]);let s=a.get(t);a.delete(t),t=s}let i=e.reduce((t,n,r)=>t+n[0]*e[(r+1)%e.length][1]-e[(r+1)%e.length][0]*n[1],0)/2;i>s&&(s=i,o=e)}return o.filter((e,t)=>{let n=o[(t+o.length-1)%o.length],r=o[(t+1)%o.length];return Math.abs((e[0]-n[0])*(r[1]-e[1])-(e[1]-n[1])*(r[0]-e[0]))>1e-6})}(m)),o:p}];return l.forEach((n,r)=>{let i=r&&t[r-1],a=u[r];if(!i||!a)return;let o=(a.u1-a.u0)*(a.v1-a.v0);h.push({id:`${e.id}#${r}`,tags:{building:`yes`},theta:e.theta,ring:c([[a.u0,a.v0],[a.u1,a.v0],[a.u1,a.v1],[a.u0,a.v1]]),o:{...p,nazwa:void 0,numer:void 0,szyld:void 0,facjatka:!1,balkon:!1,front:void 0,ganek:!1,polaciowe:void 0,lukarny:void 0,podzial:void 0,szczyt:void 0,szczytem:void 0,podloga:void 0,kondygnacje:void 0,boki:void 0,balkonSzer:void 0,cyfry:void 0,zadaszenie:void 0,kominy:void 0,czesc:!0,pietra:1,garaz:i[0]<3.8&&o>13&&o<50&&d()<.6},m:[i[0],i[1],i[2],i[3],e.m[4],.5,0]})}),h}var Sv=e=>{let[t,n]=[[`#234f7d`,`#ffffff`],[`#8c2f2a`,`#ffffff`],[`#2f6246`,`#ffffff`],[`#f1ede2`,`#2a3238`],[`#e9b93a`,`#2a2418`],[`#4a4e52`,`#ffffff`]][Math.floor(b_(`szyld${e}`)()*6)];return{bg:t,fg:n,px:40,pad:22}},Cv=[`#e9dfc8`,`#efe9dc`,`#e6d3a8`,`#dcc9a4`,`#d9d5cc`,`#ead9c0`,`#d8c3b0`,`#e3e0d6`,`#cfd3cc`,`#e8cfa0`,`#c9bfae`,`#f0ebe2`],wv=[`#6b4034`,`#7d4a39`,`#4f3d38`,`#3d3c3d`,`#5b3a35`,`#8a5442`,`#434242`,`#35373a`,`#5d4a42`,`#46474a`];function Tv(e){let t=e=>{let t=[...e].sort((e,t)=>e-t),n=[];for(let e of t)(!n.length||e-n.at(-1)>.9)&&n.push(e);return t.at(-1)-n.at(-1)>.05&&(n[n.length-1]=t.at(-1)),n},n=t(e.map(e=>e[0])),r=t(e.map(e=>e[1])),i=n.length-1,a=r.length-1,o=(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o[1]>n!=s[1]>n&&t<(s[0]-o[0])*(n-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r},s=Array.from({length:i},(e,t)=>Array.from({length:a},(e,i)=>o((n[t]+n[t+1])/2,(r[i]+r[i+1])/2))),c=s.map(e=>e.map(()=>!1)),l=[];for(let e=0;e<8;e++){let e=0,t=[0,0,0,0];for(let o=0;o<i;o++)for(let l=0;l<a;l++)for(let u=o;u<i;u++)for(let i=l;i<a;i++){let a=!0,d=0;for(let e=o;e<=u&&a;e++)for(let t=l;t<=i;t++){if(!s[e][t]){a=!1;break}c[e][t]||(d+=(n[e+1]-n[e])*(r[t+1]-r[t]))}if(!a)break;d>e+.01&&(e=d,t=[o,l,u,i])}if(e<3)break;for(let e=t[0];e<=t[2];e++)for(let n=t[1];n<=t[3];n++)c[e][n]=!0;l.push({u0:n[t[0]],u1:n[t[2]+1],v0:r[t[1]],v1:r[t[3]+1]})}return l}function Ev(e,t,n,r,i,a,o=!1){let s=e.o.dach||e.o.okap?void 0:e.m,c=!!s&&s[0]>1.7&&s[5]<1.9,l=b_(e.id),u=e.o,d=e.tags,f=e=>e[Math.floor(l()*e.length)],p=e.ring.reduce((e,t)=>e+t[0],0)/e.ring.length,m=e.ring.reduce((e,t)=>e+t[1],0)/e.ring.length,h=Math.cos(e.theta),g=Math.sin(e.theta),_=e=>[(e[0]-p)*h+(e[1]-m)*g,-(e[0]-p)*g+(e[1]-m)*h],v=(e,t,n)=>[p+e*h-t*g,n,-(m+e*g+t*h)],y=e.ring.map(_),b=e.ring.map(e=>n(e[0],e[1])),x=Math.max(...b),S=Math.min(...b)-.6,C=y.map(e=>e[0]),w=y.map(e=>e[1]),T={u0:Math.min(...C),u1:Math.max(...C),v0:Math.min(...w),v1:Math.max(...w)},E=Math.abs(y.reduce((e,t,n)=>e+t[0]*y[(n+1)%y.length][1]-y[(n+1)%y.length][0]*t[1],0))/2,D=/garage|farm_auxiliary|outbuilding|shed|greenhouse/.test(d.building??``)||E<60&&!d[`addr:housenumber`]&&!u.pietra,O=/retail|school|commercial/.test(d.building??``),k=u.pietra??(d[`building:levels`]?Number(d[`building:levels`]):D?1:E>90&&l()<.4?2:1),A=x+.35+(u.okap??(c||O&&s&&s[0]>1.7?x_(s[0]+(O&&s[5]>.8?Math.tan(s[1]*Math.PI/180)*3:0),2,16):void 0)??(D?2.4+l()*.5:O?3.4*k:2.85*Math.min(k,3)+(k===1?.7:.1))),j=u.kolor??f(Cv),M=u.cokol??f([`#8d8579`,`#7c756c`,`#9a8f80`,`#6f6a64`]),N=f(wv),P=u.dach?.kolor??u.dachKolor??(s?.[4]?function(e){let t=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),n=(t[0]+t[1]+t[2])/3;return`#`+t.map((e,t)=>x_(n*.76+(e-n)*1.65-(t===2?4:0),24,205)).map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``)}(s[4]):N),F=(u.dach?.pokrycie??u.pokrycie??(D?`blacha`:l()<.75?`dachowka`:`blacha`))===`blacha`?`blacha`:`dachowka`,I=x+(u.podloga??.35),L=l()<.55?`#efefec`:l()<.6?`#3d4144`:`#5a3c28`,ee=u.rama??L,R=!D&&!O&&l()<.55?l()<.6?`#f3efe6`:`#a89a86`:null,z=u.front?null:R,B=u.balkon??(!u.pietra&&!D&&!O&&l()<.75),te=f([`#5b3a2c`,`#4a4a4a`,`#8a8d8f`,`#5b3a2c`]),ne=u.rynna??te;t.at(p,-m),t.firanki=!D&&!O;let re,ie=u.dach?.kat??(c&&s[1]>8?s[1]:void 0)??(D?18+l()*10:32+l()*12),ae=O&&!u.dach&&!!s&&s[0]>1.7&&s[5]>.8,oe=u.dach?.typ===`plaski`||ae||(c?s[2]===`p`:!u.dach&&(d.building===`greenhouse`||O&&!u.dach&&E>500)),se=(e,t,n)=>{let r=t.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,t[0]),i=t.filter(e=>Math.abs(e-r)<.4);return Math.abs(r-e)<1.3?n<0?Math.min(...i):Math.max(...i):e};if(u.dach?.bryly)re=u.dach.bryly.map(e=>({...e,u0:se(T.u0+e.u0*(T.u1-T.u0),C,-1),u1:se(T.u0+e.u1*(T.u1-T.u0),C,1),v0:se(T.v0+e.v0*(T.v1-T.v0),w,-1),v1:se(T.v0+e.v1*(T.v1-T.v0),w,1)}));else{let e=u.dach?.typ??(c?(l(),s[2]===`k`?`kopertowy`:`dwuspadowy`):D||l()<.68?`dwuspadowy`:`kopertowy`),t=u.bryla?[{...T}]:Tv(y),n=t[0]??T;if(u.przod!==void 0)for(let e=t.length-1;e>0;e--){let r=t[e];r.u0>n.u0-1.4&&r.u1<n.u1+1.4&&r.v0>n.v0-1.4&&r.v1<n.v1+1.4&&(n.u0=Math.min(n.u0,r.u0),n.u1=Math.max(n.u1,r.u1),n.v0=Math.min(n.v0,r.v0),n.v1=Math.max(n.v1,r.v1),t.splice(e,1))}re=t.map((t,r)=>{let i={...t},a=t.u1-t.u0,o=t.v1-t.v0;if(r){let r=(n.u1-n.u0)/2,o=(n.v1-n.v0)/2;Math.abs(t.u1-n.u0)<.5?i.u1+=r:Math.abs(t.u0-n.u1)<.5&&(i.u0-=r),Math.abs(t.v1-n.v0)<.5?i.v1+=o:Math.abs(t.v0-n.v1)<.5&&(i.v0-=o);let s=Math.abs(i.u1-i.u0-a)>.1;return{...i,typ:e,kalenica:s?`u`:`v`}}return{...i,typ:e,kalenica:u.dach?.kalenica??(u.szczytem!==void 0&&u.przod!==void 0?Math.abs(Math.sin(u.przod*Math.PI/180)*h+Math.cos(u.przod*Math.PI/180)*g)>.7===u.szczytem?`u`:`v`:void 0)??(c&&s[2]===`d`?s[3]:void 0)??(a>=o?`u`:`v`)}})}u.bryla&&!oe&&t.quad(`drewnoL`,v(T.u0,T.v1,A-.02),v(T.u1,T.v1,A-.02),v(T.u1,T.v0,A-.02),v(T.u0,T.v0,A-.02),u.podbitka??`#6e6052`);let ce=u.kondygnacje??Math.max(1,Math.round((A-I)/3.05)),V=(A-I)/ce,le=u.okno?.[0]??(u.duzeOkna?1.9:1.25),ue=u.okno?.[1]??(u.duzeOkna?1.75:1.35),de=u.okno?.[2]??.9,fe=-1,pe=1/0;y.forEach((t,n)=>{let r=y[(n+1)%y.length],a=Math.hypot(r[0]-t[0],r[1]-t[1]);if(a<3.4)return;let o=e.ring[n],s=e.ring[(n+1)%e.ring.length],c=lr([(o[0]+s[0])/2,(o[1]+s[1])/2],i)-Math.min(a,8)*.25;c<pe&&(pe=c,fe=n)});let me=u.mat??`tynk`,he=e=>{let t=e*Math.PI/180,n=Math.sin(t)*h+Math.cos(t)*g,r=-Math.sin(t)*g+Math.cos(t)*h,i=Math.abs(n)>Math.abs(r),a=i?Math.sign(n):0,o=i?0:Math.sign(r),s=e=>-o*e[0]+a*e[1],c=y.map(s);return{FU:a,FV:o,axisU:i,along:s,f0:Math.min(...c),f1:Math.max(...c),depth:e=>a*e[0]+o*e[1],jest:e=>{let t=y[e],n=y[(e+1)%y.length],r=Math.hypot(n[0]-t[0],n[1]-t[1])||1;return(n[1]-t[1])/r*a-(n[0]-t[0])/r*o>.8}}},{FU:ge,FV:_e,along:ve,f0:ye,f1:be,depth:xe,jest:Se}=he(u.przod??0),Ce=e=>u.przod!==void 0&&Se(e),we=[...u.front&&u.przod!==void 0?[{s:he(u.przod),l:u.front}]:[],...(u.boki??[]).map(([e,t])=>({s:he(e),l:t}))],Te=e=>we.some(t=>t.s.jest(e)),Ee=new Map;if(u.front&&!we.some(e=>e.l.some(e=>e[0]===`d`))){let e=-1/0;y.forEach((t,n)=>{let r=y[(n+1)%y.length],i=Math.hypot(r[0]-t[0],r[1]-t[1]);if(i<3||Te(n))return;let a=i-(xe(t)+xe(r))*.3;a>e&&(e=a,fe=n)})}for(let{s:{along:t,depth:n,jest:r,f0:i,f1:a,axisU:o},l:s}of we)for(let[c,l,d,f,p]of s){let s=d,m=!oe&&re[0]?.typ===`dwuspadowy`&&re[0].kalenica===`u`===o,h=i+l*(a-i),g=-1,_=-1/0;if(y.forEach((e,i)=>{if(!r(i))return;let a=y[(i+1)%y.length],o=t(e),s=t(a);if(h<o+.2||h>s-.2)return;let c=n(e);c>_&&(_=c,g=i)}),g<0){let e=1.5;y.forEach((n,i)=>{if(!r(i))return;let a=t(n),o=t(y[(i+1)%y.length]),s=Math.max(a-h,h-o,0);o-a>1.1&&s<e&&(e=s,g=i)})}if(g<0){ty.push([e.id,c,`ściana`]);continue}let v=y[g],b=t(y[(g+1)%y.length])-t(v);b>1.1&&(s=Math.min(s,b-.5));let x=x_(h-t(v),s/2+.12,Math.max(s/2+.12,b-s/2-.12)),S=Ee.get(g)??[];if(Ee.set(g,S),b<s+.2&&ty.push([e.id,c,`szerokość`]),b<s+.2||m&&c!==`d`&&c!==`g`&&I+f+p>A-.1)continue;let C=Math.min(I+f+p,c===`p`?I-.12:A-.12);C-I-f<.25?ty.push([e.id,c,`okap`]):(S.push({u0:x-s/2,u1:x+s/2,z0:I+f,z1:C,door:c===`d`||c===`g`,balkon:c===`b`,brama:c===`g`,rama:c===`r`,...c===`g`?{kol:u.bramaKol??iy(u.rama)}:{}}),c===`d`&&(fe=g))}let et=!!u.garaz||/garage/.test(d.building??``)||D&&l()<.5,tt=u.szyld===`DOM LUDOWY`;if(y.forEach((n,i)=>{let s=y[(i+1)%y.length],c=Math.hypot(s[0]-n[0],s[1]-n[1]);if(c<.05)return;let f=(s[0]-n[0])/c,p=(s[1]-n[1])/c,m=p,h=-f,g=(e,t,r=0)=>v(n[0]+f*e+m*r,n[1]+p*e+h*r,t);t.quad(`cokol`,g(0,S,.03),g(c,S,.03),g(c,I,.03),g(0,I,.03),M),t.quad(`cokol`,g(0,I,.03),g(c,I,.03),g(c,I,0),g(0,I,0),M);let _=Ee.get(i)?.filter(e=>e.z1>I).map(e=>({...e,z0:e.door?I-.3:Math.max(e.z0,I+.02)}))??[],b=Ee.get(i)?.filter(e=>e.z1<=I)??[];if(!Te(i)&&(a||o)&&u.okna!==!1&&d.building!==`greenhouse`){if(i===fe&&et&&c>2.8)_.push({u0:c/2-1.25,u1:c/2+1.25,z0:I-.3,z1:I+2.1,door:!0});else{let t=Math.floor((c-.9)/(le+(u.duzeOkna?1:1.75)));for(let n=0;n<ce;n++)for(let r=0;r<t;r++){let a=(r+.5)/t*c,o=n===0&&i===fe&&r===Math.floor(t/2),s=I+n*V;if(e.sklep&&n===0&&i===fe&&!o){let e=Math.min(2.6,c/t-.4);_.push({u0:a-e/2,u1:a+e/2,z0:s+.35,z1:Math.min(s+2.45,A-.9)})}else if(B&&n===1&&i===fe&&r===Math.floor(t/2)&&!tt)_.push({u0:a-.85,u1:a+.85,z0:s+.05,z1:Math.min(s+2.2,A-.2),balkon:!0});else if(o)_.push(tt?{u0:a-1.05,u1:a+1.05,z0:s-.3,z1:s+2.35,door:!0}:{u0:a-.5,u1:a+.5,z0:s-.3,z1:s+2.1,door:!0});else if(D?l()<.45:u.okno||u.duzeOkna||tt||l()<.86){let e=D?.8:le*(u.okno||u.duzeOkna||tt||l()<.75?1:.62),t=D?.7:ue;_.push({u0:a-e/2,u1:a+e/2,z0:s+de,z1:Math.min(s+de+t,A-.25)})}}}}if(o){t.quad(me,g(0,I),g(c,I),g(c,A),g(0,A),j);for(let e of[..._,...b])t.quad(e.door?`plastik`:`szyba`,g(e.u0,Math.max(I,e.z0),.03),g(e.u1,Math.max(I,e.z0),.03),g(e.u1,e.z1,.03),g(e.u0,e.z1,.03),e.door?ee:`#ffffff`);return}let C=[...new Set([I,A,..._.flatMap(e=>[Math.max(I,e.z0),e.z1])])].sort((e,t)=>e-t),w=[...new Set([0,c,..._.flatMap(e=>[e.u0,e.u1])])].sort((e,t)=>e-t);for(let e=0;e<w.length-1;e++)for(let r=0;r<C.length-1;r++){let a=(w[e]+w[e+1])/2,o=(C[r]+C[r+1])/2;if(_.some(e=>a>e.u0&&a<e.u1&&o>e.z0&&o<e.z1))continue;let s=u.podzial&&Ce(i)?x_(ye+u.podzial[0]*(be-ye)-ve(n),w[e],w[e+1]):w[e];s>w[e]&&t.quad(me,g(w[e],C[r]),g(s,C[r]),g(s,C[r+1]),g(w[e],C[r+1]),u.podzial[1],[w[e],C[r]]),s<w[e+1]&&t.quad(me,g(s,C[r]),g(w[e+1],C[r]),g(w[e+1],C[r+1]),g(s,C[r+1]),j,[s,C[r]])}for(let e of b){let n=(e,n,r,i,a,o,s)=>t.quad(e,g(n,i,o),g(r,i,o),g(r,a,o),g(n,a,o),s);n(`plastik`,e.u0,e.u1,e.z0,e.z1,.036,ee);let r=e.u1-e.u0>1?2:1,i=(e.u1-e.u0)/r;for(let t=0;t<r;t++)n(`szyba`,e.u0+i*t+.06,e.u0+i*(t+1)-.06,e.z0+.06,e.z1-.06,.04,`#ffffff`)}for(let e of _){if(ay(t,g,e,ee,j,l,tt&&!!e.door),e.rama){let n=e.z0,r=`#2d3032`,i=e.u0-.08,a=e.u1+.08;for(let e of[.08,1])t.tube(`metal`,g(i,n+e,.09),g(a,n+e,.09),.018,.018,6,r);let o=Math.round((a-i)/.12);for(let e=0;e<=o;e++)t.tube(`metal`,g(i+(a-i)*e/o,n+.08,.09),g(i+(a-i)*e/o,n+1,.09),.008,.008,4,r,!1)}if(z&&!e.door&&!e.balkon){let n=.018,r=(e,r,i,a)=>t.fine?t.listwa(`tynk`,(e,t,n)=>g(e,t,n),e,r,i,a,0,.028,z):t.quad(`tynk`,g(e,i,n),g(r,i,n),g(r,a,n),g(e,a,n),z);r(e.u0-.13,e.u0,e.z0-.13,e.z1+.13),r(e.u1,e.u1+.13,e.z0-.13,e.z1+.13),r(e.u0,e.u1,e.z1,e.z1+.13),r(e.u0,e.u1,e.z0-.13,e.z0)}if(e.balkon){let n=Ce(i)?u.balkonSzer:void 0,r=n?n[0]*c:Math.max(.2,e.u0-1),a=n?n[1]*c:Math.min(c-.2,e.u1+1),o=1.25,s=e.z0-.05,d=(e=>u.listwy??e)(l()<.6?`#2d3032`:`#6b4a30`);t.quad(`beton`,g(r,s,o),g(a,s,o),g(a,s,0),g(r,s,0),`#b7b2a8`),t.quad(`beton`,g(r,s-.16,0),g(a,s-.16,0),g(a,s-.16,o),g(r,s-.16,o),`#c9c5bb`),t.quad(`beton`,g(r,s-.16,o),g(a,s-.16,o),g(a,s,o),g(r,s,o),`#c2beb4`),t.quad(`beton`,g(r,s-.16,0),g(r,s-.16,o),g(r,s,o),g(r,s,0),`#c2beb4`),t.quad(`beton`,g(a,s-.16,o),g(a,s-.16,0),g(a,s,0),g(a,s,o),`#c2beb4`);let f=(e,n)=>{let r=Math.hypot(n[0]-e[0],n[1]-e[1]),i=Math.round(r/.13);if(u.listwy){for(let r=0;r<7;r++){let i=g(e[0],s+.1+r*.145,e[1]),a=g(n[0],s+.1+r*.145,n[1]),o=e=>[e[0],e[1]+.085,e[2]];t.quad(`plastik`,i,a,o(a),o(i),d),t.quad(`plastik`,a,i,o(i),o(a),d)}let i=Math.max(1,Math.round(r/1.3));for(let r=0;r<=i;r++){let a=e[0]+(n[0]-e[0])*r/i,o=e[1]+(n[1]-e[1])*r/i;t.tube(`metal`,g(a,s,o),g(a,s+1.07,o),.02,.02,6,d)}}else{for(let r of[.1,1.02])t.tube(`metal`,g(e[0],s+r,e[1]),g(n[0],s+r,n[1]),r>1?.024:.014,r>1?.024:.014,6,d);for(let r=0;r<=i;r++){let a=r/i,o=e[0]+(n[0]-e[0])*a,c=e[1]+(n[1]-e[1])*a;t.tube(`metal`,g(o,s+.02,c),g(o,s+1.02,c),.009,.009,4,d,!1)}}};if(f([r+.04,0],[r+.04,1.2]),f([r+.04,1.2],[a-.04,1.2]),f([a-.04,1.2],[a-.04,0]),l()<.6&&!u.listwy)for(let e=0;e<3;e++){let n=r+.6+e*.75,i=g(n,s+.8,1.31),a=g(n+.55,s+.8,1.31);t.tube(`plastik`,i,a,.075,.075,7,`#8a4a34`);for(let e=0;e<5;e++){let r=g(n+.05+e*.11,s+.86,1.31),i=[`#c4263a`,`#d9546a`,`#f0e9ea`][Math.floor(l()*3)];t.tube(`mat`,r,[r[0],r[1]+.13,r[2]],.075,.03,6,e%2?`#4c6b2c`:i)}}}}if(a&&!D&&!u.szyld&&c>5&&l()<.22){let e=.8+l()*(c-1.6),n=A-.55-l()*.5,r=g(e,n,.42),i=g(e+.04,n+.03,.48);t.tube(`metal`,g(e,n-.1,0),r,.018,.018,6,`#8b8f91`),t.tube(`plastik`,r,i,.12,.36,20,`#b9bcbc`),t.tube(`plastik`,i,g(e+.1,n+.02,.8),.012,.012,5,`#777`)}if(u.cyfry&&Ce(i)&&a){let e=u.numer??d[`addr:housenumber`]??``,n=u.cyfry[0]*c-e.length*.36/2;for(let r of e){let e=ny[r];if(e)for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r];t.tube(`metal`,g(n+i[0]*.26,I+u.cyfry[1]+i[1]*.42,.03),g(n+a[0]*.26,I+u.cyfry[1]+a[1]*.42,.03),.026,.026,6,`#1f2123`)}n+=.36}}if(u.lizeny&&c>8)for(let e of[.32,.5,.68]){let n=e;for(let e=0;e<40&&_.some(e=>c*n+.2>e.u0&&c*n-.2<e.u1);e++)n+=.1/c;t.quad(`tynk`,g(c*n-.14,I,.012),g(c*n+.14,I,.012),g(c*n+.14,A-.3,.012),g(c*n-.14,A-.3,.012),u.lizeny)}if(i===fe&&a){let n=[g(1,0)[0]-g(0,0)[0],0,g(1,0)[2]-g(0,0)[2]],i=u.numer??as(d),a=_.find(e=>e.door),o=a?a.u1+(tt?.75:.45):Array.from({length:Math.floor(c/.2)},(e,t)=>.3+t*.2).find(e=>!_.some(t=>e>t.u0-.3&&e<t.u1+.3))??c/2;if(e.napis&&!u.szyld){let i=r.text(e.napis,Sv(e.napis)),a=Math.min(c-.6,.62*i.ratio),o=a/i.ratio,s=Math.min(A-.35-o/2,I+2.75+o/2);c>2.6&&(t.quad(`plastik`,g(c/2-a/2-.05,s-o/2-.05,.07),g(c/2+a/2+.05,s-o/2-.05,.07),g(c/2+a/2+.05,s+o/2+.05,.07),g(c/2-a/2-.05,s+o/2+.05,.07),`#3b3f42`),r.panel(t,i.uv,g(c/2,s,.09),n,a,o))}if(i&&r.plate(t,i,g(o,I+1.75,.03),n),a&&!et){let e=(a.u0+a.u1)/2,i=tt?1.9:.85,o=(t,n,r)=>g(e+t,n,r),s=(e,n,r,i,a,s)=>{t.quad(a,o(-e,n,i),o(e,n,i),o(e,r,i),o(-e,r,i),s),t.quad(a,o(-e,r,i),o(e,r,i),o(e,r,0),o(-e,r,0),s),t.quad(a,o(e,n,i),o(e,n,0),o(e,r,0),o(e,r,i),s),t.quad(a,o(-e,n,0),o(-e,n,i),o(-e,r,i),o(-e,r,0),s),n>I&&t.quad(a,o(-e,n,0),o(e,n,0),o(e,n,i),o(-e,n,i),s)};s(i,S,I-.02,tt?1.7:1.1,`beton`,`#b9b4aa`),s(i+.3,S,I-.18,tt?2.05:1.45,`beton`,`#aca79d`);let c=I-.2-x;if(!tt&&c>.35){let e=Math.ceil(c/.17);for(let t=0;t<e;t++)s(i,S,I-.2-c*t/e,1.45+.28*t,`beton`,`#a8a49b`);let n=I-.2-c,r=1.45+.28*e;for(let a of[-1,1]){t.tube(`metal`,o(a*i,I+.85,.1),o(a*i,I+.85,1.4),.02,.02,7,`#6b3f2f`),t.tube(`metal`,o(a*i,I+.85,1.4),o(a*i,n+.9,r),.02,.02,7,`#6b3f2f`);for(let n=0;n<=e;n++){let s=n/e;t.tube(`metal`,o(a*i,I-.2-c*s,1.4+(r-1.4)*s),o(a*i,I+.85-(c-.05)*s,1.4+(r-1.4)*s),.012,.012,5,`#6b3f2f`)}}}if(u.ganek){let e=1.35,n=i+.35,r=a.z1+.3,s=r+.62;for(let a of[-1,1]){t.tube(`drewnoL`,o(a*(i+.05),I-.1,1.23),o(a*(i+.05),r,1.23),.055,.055,6,`#5b4030`);let c=o(a*n,r-.05,0),l=o(a*n,r-.05,e),u=o(0,s,e),d=o(0,s,0),f=e=>[e[0],e[1]+.07,e[2]];a>0?(t.quad(F,f(l),f(c),f(d),f(u),P),t.quad(`drewnoL`,c,l,u,d,`#6d4d38`)):(t.quad(F,f(c),f(l),f(u),f(d),P),t.quad(`drewnoL`,l,c,d,u,`#6d4d38`)),t.tube(`drewnoL`,o(a*n,r-.02,e),o(0,s+.03,e),.05,.05,6,`#5b4030`)}t.tri(`drewnoL`,o(-i,r,1.29),o(i,r,1.29),o(0,s-.05,1.29),[0,0],[2,0],[1,.6],`#6d4d38`)}else me!==`deski`&&a.z1+.45<A-.3&&s(i+.15,a.z1+.3,a.z1+.42,tt?1.9:1.2,`plastik`,tt?`#7b3a28`:`#e4e2dc`);if(tt){for(let e of[-1,1])t.tube(`metal`,o(e*(i-.05),I,1.6),o(e*(i-.05),a.z1+.3,1.6),.05,.05,10,`#d8d8d4`);for(let[e,i]of[`Biblioteka`,`Filia MBM w Śledziejowicach`].entries()){let o=r.text(i,{bg:`#f4f1e8`,fg:`#23303a`,px:e?48:64});r.panel(t,o.uv,g(a.u0-1.75,I+1.8-e*.2,.03),n,e?1.3:.2*o.ratio,e?1.3/o.ratio:.2)}for(let e of[-1,1])t.tube(`metal`,o(e*.42,I+.75,-.06),o(e*.42,I+1.35,-.06),.014,.014,8,`#c9cccd`);let e=i+.3,s=e+5;t.quad(`beton`,o(e,I-.02,1.5),o(s,x+.02,1.5),o(s,x+.02,.15),o(e,I-.02,.15),`#b4afa5`),t.quad(`beton`,o(e,S,1.5),o(s,S,1.5),o(s,x+.02,1.5),o(e,I-.02,1.5),`#a39e94`);for(let n of[.5,.95])t.tube(`metal`,o(e,I+n,1.45),o(s,x+n,1.45),.022,.022,8,`#c9cccd`);for(let n=0;n<=4;n++){let r=n/4,i=I+(x-I)*r;t.tube(`metal`,o(e+5*r,i,1.45),o(e+5*r,i+.95,1.45),.022,.022,8,`#c9cccd`)}}}}}),oe){let e=A+.25;for(let n of Tv(y))t.quad(u.dach?.pokrycie===`blacha`||u.dach?`blacha`:`beton`,v(n.u0-.12,n.v0-.12,e),v(n.u1+.12,n.v0-.12,e),v(n.u1+.12,n.v1+.12,e+.12),v(n.u0-.12,n.v1+.12,e+.12),u.dach?.kolor??`#8f9294`);return y.forEach((n,r)=>{let i=y[(r+1)%y.length],a=Math.hypot(i[0]-n[0],i[1]-n[1])||1,o=[(i[1]-n[1])/a*.14,-(i[0]-n[0])/a*.14];t.quad(`plastik`,v(n[0]+o[0],n[1]+o[1],A-.05),v(i[0]+o[0],i[1]+o[1],A-.05),v(i[0]+o[0],i[1]+o[1],e+.16),v(n[0]+o[0],n[1]+o[1],e+.16),ne)}),{eave:A,ridge:e,cx:p,cy:m}}let nt=A,rt=D?.3:.55;return re.forEach((n,r)=>{let i=n.kalenica===`u`,s=i?n.u0:n.v0,c=i?n.u1:n.v1,d=i?n.v0:n.u0,f=i?n.v1:n.u1,p=(f-d)/2,m=(d+f)/2,h=Math.tan((n.kat??ie)*Math.PI/180),g=A+p*h;nt=Math.max(nt,g);let _=(e,t,n)=>i?v(e,t,n):v(t,e,n),y=!i,b=(e,n,r,i,a,o)=>y?t.quad(e,r,n,a,i,o):t.quad(e,n,r,i,a,o),S=(e,n,r,i,a,o,s,c)=>y?t.tri(e,r,n,i,o,a,s,c):t.tri(e,n,r,i,a,o,s,c),C=A-rt*h,w=n.typ===`kopertowy`&&c-s>2*p-.5,T=w?Math.min(p,(c-s)/2-.02):0,E=rt,O=s-E,k=c+E,M=w?s+T:O,N=w?c-T:k,L=Math.hypot(p,g-A),R=Math.hypot(E,E*h),z=.16/Math.cos(Math.atan(h)),B=e=>re.some((t,n)=>{if(n===r)return!1;let i=t.typ===`kopertowy`?n<r?E:0:E+.4,a=t.typ===`kopertowy`&&n>r?0:E,o=t.kalenica===`u`,s=o?i:a,c=o?a:i;return e[0]>t.u0-s&&e[0]<t.u1+s&&e[1]>t.v0-c&&e[1]<t.v1+c}),te=(e,n,r,i,o,s,c,l)=>{let u=Math.max(1,Math.round((i-r)/.15)),d=e=>r+(i-r)*e/u,f=e=>!B(n(e,.3)),p=-1,m=(e,n,r,i,a,o,s)=>{let[l,u,d,f]=c===y?[r,n,a,i]:[n,r,i,a];if(s){let n=c===y?[s[1],s[0],s[3],s[2]]:s;t.tri(e,l,u,d,n[0],n[1],n[2],o),t.tri(e,l,d,f,n[0],n[2],n[3],o)}else t.quad(e,l,u,d,f,o)};for(let n=0;n<=u;n++){let r=n<u&&f(d(n+.5));if(r&&p<0&&(p=n),!r&&p>=0){let r=d(p),i=d(n),c=Math.max(r,o),l=Math.min(i,s);if(p=-1,m(F,e(r,E,C+z),e(i,E,C+z),e(l,0,A+z),e(c,0,A+z),P,[[r,0],[i,0],[l,R],[c,R]]),m(`drewnoL`,e(i,E,C),e(r,E,C),e(c,0,A),e(l,0,A),`#8a7a68`),m(`plastik`,e(r,E,C),e(i,E,C),e(i,E,C+z),e(r,E,C+z),ne),t.fine&&F===`dachowka`){let n=Math.max(1,Math.round((i-r)/.3));for(let a=0;a<n;a++){let o=r+(a+.5)*(i-r)/n;t.tube(`dachowka`,e(o,E+.03,C+z-.03*h-.034),e(o,E-.2,C+z+.2*h-.045),.06,.045,10,P)}}a&&t.tube(`plastik`,e(r,E+.07,C+z-.07),e(i,E+.07,C+z-.07),.07,.07,7,ne)}}if(a&&!D)for(let n of l)f(n)&&(t.tube(`plastik`,e(n,E+.05,C+z-.1),e(n,.07,C-.35),.045,.045,7,ne),t.tube(`plastik`,e(n,.07,C-.35),e(n,.07,x-.1),.045,.045,7,ne))},ae=(e,t)=>i?[e,t]:[t,e],oe=w?s:O,se=w?c:k;for(let e of[-1,1]){let t=m+e*p,n=[[_(oe,t,A+z),[oe,R]],[_(se,t,A+z),[se,R]],[_(N,m,g+z),[N,R+L]],[_(M,m,g+z),[M,R+L]]],r=e<0?n:[n[1],n[0],n[3],n[2]];if(S(F,r[0][0],r[1][0],r[2][0],r[0][1],r[1][1],r[2][1],P),S(F,r[0][0],r[2][0],r[3][0],r[0][1],r[2][1],r[3][1],P),!w){let n=e<0?[_(se,t,A),_(oe,t,A),_(M,m,g),_(N,m,g)]:[_(oe,t,A),_(se,t,A),_(N,m,g),_(M,m,g)];b(`drewnoL`,n[0],n[1],n[2],n[3],`#8a7a68`)}te((n,r,i)=>_(n,t+e*r,i),(n,r)=>ae(n,t+e*r),O,k,oe,se,e<0,[s+.15,c-.15])}if(w)for(let e of[-1,1]){let n=e<0?O:k,r=e<0?s:c,i=e<0?M:N,a=p+E,o=_(r,m+p,A+z),l=_(r,m-p,A+z),u=_(i,m,g+z);if(e<0?S(F,o,l,u,[0,R],[2*p,R],[p,R+L],P):S(F,l,o,u,[0,R],[2*p,R],[p,R+L],P),te((t,n,i)=>_(r+e*n,m+t,i),(t,n)=>ae(r+e*n,m+t),-a,a,-p,p,e>0,[]),!B(ae(n,m)))for(let e of[-1,1])t.tube(F===`blacha`?`plastik`:`gasior`,_(n,m+e*a,C+z+.02),u,.09,.09,7,P,!1)}else for(let n of[-1,1]){let r=n<0?s:c,l=n<0?O:k,d=_(r,m-p,A),f=_(r,m+p,A),v=_(r,m,g),x=_(r-n*.5,m-p,A),w=_(r-n*.5,m+p,A);n<0?b(`tynk`,w,x,d,f,j):b(`tynk`,x,w,f,d,j);let T=u.szczyt?.[0]??me,M=u.szczyt?.[1]??j;n<0?S(T,f,d,v,[0,0],[2*p,0],[p,g-A],M):S(T,d,f,v,[0,0],[2*p,0],[p,g-A],M);for(let e of[-1,1]){let t=m+e*(p+E),r=[_(l,t,C-.02),_(l,m,g-.02),_(l,m,g+z+.03),_(l,t,C+z+.03)];n<0==e<0?b(`plastik`,r[1],r[0],r[3],r[2],ne):b(`plastik`,r[0],r[1],r[2],r[3],ne)}let N=we.find(e=>i?e.s.FU===n:e.s.FV===n);if(N&&!o)for(let[r,a,o,l,u]of N.l){let{FU:d,FV:f,f0:v,f1:y}=N.s,b=I+l,x=b+u,S=v+a*(y-v),C=i?S*d:-S*f,w=p-(Math.min(u,1.5)+.35+Math.max(0,b-A))/h-o/2,T=x_(C,m-Math.max(0,w),m+Math.max(0,w)),E=i?d:-f;if(x<=A-.1||r===`d`||r===`g`)continue;let D=Math.min(x,g-.35-(Math.abs(T-m)+o/2)*h);if(D-b<.35){ty.push([e.id,r,`szczyt`]);continue}let O=(e,r,i,a,o,l,u)=>{let d=_(ry(s,c,n)+n*l,T+E*r,a),f=_(ry(s,c,n)+n*l,T+E*i,a),p=_(ry(s,c,n)+n*l,T+E*i,o),m=_(ry(s,c,n)+n*l,T+E*r,o);t.quad(e,d,f,p,m,u)};O(`plastik`,-o/2-.08,o/2+.08,b-.08,D+.08,.02,ee);let k=o>1?2:1;for(let e=0;e<k;e++)O(`szyba`,-o/2+o*e/k+.05,-o/2+o*(e+1)/k-.05,b+.04,D-.04,.032,`#ffffff`);if(r===`r`||r===`b`){let e=(e,t,r)=>_(ry(s,c,n)+n*r,T+E*e,t),r=o/2+.1;for(let n of[.06,1])t.tube(`metal`,e(-r,b+n,.14),e(r,b+n,.14),.018,.018,6,`#2d3032`);for(let n=0;n<=8;n++)t.tube(`metal`,e(-r+2*r*n/8,b+.06,.14),e(-r+2*r*n/8,b+1,.14),.009,.009,4,`#2d3032`,!1)}}if(a&&!N&&g-A>2.3&&!D&&u.okna!==!1){let a=n*.02,o=A+.35,s=o+1.25,c=ee,l=(e,t,i=0)=>_(r+a+n*i,m+e*n,t),u=(e,n,r,i,a,o)=>y?t.quad(e,r,n,a,i,o):t.quad(e,n,r,i,a,o);u(`plastik`,l(-.64,o-.09),l(.64,o-.09),l(.64,s+.09),l(-.64,s+.09),c),u(`szyba`,l(-.55,o,.012),l(-.04,o,.012),l(-.04,s,.012),l(-.55,s,.012),`#ffffff`),u(`szyba`,l(.04,o,.012),l(.55,o,.012),l(.55,s,.012),l(.04,s,.012),`#ffffff`);let d=ey(l(0,o-.12,.06));t.box(`plastik`,d[0],d[1],d[2],i?.14:1.35,.05,i?1.35:.14,e.theta,`#d9d6cf`)}}if(r===0&&u.zadaszenie&&!w){let[e,n,r]=u.zadaszenie,a=he(e),o=i?a.FV:a.FU;if(o){let e=m+o*(p+E),i=m+o*(p+n),a=A-n*h,l=(e,t,n,r,i,a)=>{o<0?b(e,t,n,r,i,a):b(e,n,t,i,r,a)};l(F,_(O,i,a+z),_(k,i,a+z),_(k,e,C+z),_(O,e,C+z),P),l(`drewnoL`,_(k,i,a),_(O,i,a),_(O,e,C),_(k,e,C),`#4a4542`),l(`plastik`,_(O,i,a),_(k,i,a),_(k,i,a+z),_(O,i,a+z),ne);for(let l of[-1,1]){let u=l<0?O:k,d=[_(u,i,a),_(u,e,C),_(u,e,C+z),_(u,i,a+z)];t.quad(`plastik`,d[0],d[1],d[2],d[3],ne),t.quad(`plastik`,d[1],d[0],d[3],d[2],ne);let f=l<0?s:c,h=_(f,m+o*p,a),g=_(f,i,a),v=_(f,m+o*p,A);t.tri(`deski`,h,g,v,[0,0],[n,0],[0,A-a],r),t.tri(`deski`,g,h,v,[n,0],[0,0],[0,A-a],r)}for(let e of[.02,.5,.98]){let n=s+(c-s)*e,r=i-o*.2;t.tube(`drewnoL`,_(n,r,x-.1),_(n,r,a+.15),.07,.07,6,`#3a3634`)}}}let ce=i?_e:ge;if(r===0&&u.przod!==void 0&&ce&&a){let e=e=>{let t=ye+e*(be-ye);return i?-_e*t:ge*t},n=(e,t,n)=>_(e,m+ce*t,g+z-t*h+n),r=i?-_e:ge,a=(e,r,i,a,o,s,c)=>t.quad(e,n(+r,o,s),n(i,o,s),n(i,a,s),n(r,a,s),c);for(let t of u.polaciowe??[]){let n=e(t),i=r*.39,o=p*.5,s=.59*Math.cos(Math.atan(h));a(`plastik`,n-i,n+i,o-s,o+s,.07,`#3a3b3c`),a(`szyba`,n-i*.82,n+i*.82,o-s*.86,o+s*.86,.085,`#ffffff`)}if(u.podzial&&!w){let n=r>0?O:k,i=e(u.podzial[0]);for(let e of[ce,-ce]){let r=(t,n)=>_(t,m+e*n,g+z-n*h+.02),a=e===ce?[r(n,p+E),r(i,p+E),r(i,0),r(n,0)]:[r(i,p+E),r(n,p+E),r(n,0),r(i,0)];t.quad(u.podzial[3],a[0],a[1],a[2],a[3],u.podzial[2])}}if(typeof u.facjatka==`number`){let n=e(u.facjatka);oy(t,(e,t,i)=>_(n+r*e,m+ce*p-ce*t,i),{u0:-1,u1:1,v0:0,v1:1,typ:`dwuspadowy`,kalenica:`u`},A,Math.atan(h)*57.2958,P,u.lukMat?.[1]??j,F,ee,0,u.facjatkaPol??1.7,u.balkon,u.lukMat?.[0],u.kolumny,I)}for(let n of u.lukarny??[]){let[i,a]=typeof n==`number`?[n,1.05]:n,o=e(i);oy(t,(e,t,n)=>_(o+r*e,m+ce*p-ce*t,n),{u0:-1,u1:1,v0:0,v1:1,typ:`dwuspadowy`,kalenica:`u`},A,Math.atan(h)*57.2958,P,u.lukMat?.[1]??j,F,ee,0,a,!1,u.lukMat?.[0])}}let V=i?ge:_e;if(r===0&&w&&u.przod!==void 0&&!ce&&V&&a){let e=V>0?c:s,n=i?ge:-_e,r=e=>n*(ye+e*(be-ye)),a=t=>(r,i,a)=>_(e-V*i,t+n*r,a),o={u0:-1,u1:1,v0:0,v1:1,typ:`dwuspadowy`,kalenica:`u`};typeof u.facjatka==`number`&&oy(t,a(r(u.facjatka)),o,A,Math.atan(h)*57.2958,P,u.lukMat?.[1]??j,F,ee,0,u.facjatkaPol??1.7,u.balkon,u.lukMat?.[0],u.kolumny,I);for(let e of u.lukarny??[])oy(t,a(r(typeof e==`number`?e:e[0])),o,A,Math.atan(h)*57.2958,P,u.lukMat?.[1]??j,F,ee,0,typeof e==`number`?1.05:e[1],!1,u.lukMat?.[0])}if(t.fine&&F===`dachowka`&&N-M>.6){let e=Math.round((N-M)/.36),n=t=>M+(N-M)*t/e;for(let r=0;r<e;r++)t.tube(`gasior`,_(n(r)-.02,m,g+z+.028),_(n(r+1)+.02,m,g+z+.028),.122,.1,12,P)}else N-M>.2&&t.tube(F===`blacha`?`plastik`:`gasior`,_(M,m,g+z+.03),_(N,m,g+z+.03),.1,.1,8,P);if(!D&&!u.czesc&&a&&(r===0||u.dach?.bryly&&r<3)){let n=r===0?2:1,a=u.przod!==void 0&&ce?u.kominy:void 0;if(a)for(let n of a.poz){let r=ye+n*(be-ye),o=_(i?-_e*r:ge*r,m-ce*.2,g-.7);t.box(`tynk`,o[0],o[1],o[2],.6,1.5,.6,e.theta,a.kolor),t.box(`beton`,o[0],o[1]+1.5,o[2],.72,.09,.72,e.theta,`#4a4b4c`)}else for(let r=0;r<n;r++){let n=_(M+(N-M)*(r?.72:.26+l()*.1),m+(l()-.5)*p*.5,g-.9),i=l()<.6?`#9c5a44`:`#cfc6b6`;t.box(i===`#9c5a44`?`klinkier`:`tynk`,n[0],n[1],n[2],.55,1.75,.75,e.theta,i),t.box(`beton`,n[0],n[1]+1.75,n[2],.7,.08,.9,e.theta,`#8f8b84`),t.tube(`metal`,[n[0],n[1]+1.8,n[2]],[n[0],n[1]+2.15,n[2]],.09,.09,8,`#77706a`)}}a&&r===0&&(u.pv??(!u.dach&&!!e.m?.[6]))&&p>2.5&&function(e,t,n,r,i,a,o,s,c,l,u){let d=x_(Math.floor(c/1.08),1,7);for(let c=0;c<2;c++)for(let f=0;f<d;f++){let p=s-d/2*1.08+f*1.08+.02,m=.35+c*1.42,h=m+1.38;if(h>r-.2)continue;let g=(e,t)=>i+o-e*a+t,_=e=>n+l*e,v=t(p,_(h),g(h,.1)),y=t(p+1.03,_(h),g(h,.1)),b=t(p+1.03,_(m),g(m,.1)),x=t(p,_(m),g(m,.1));u?e.quad(`pv`,y,v,x,b):e.quad(`pv`,v,y,b,x)}}(t,_,m,p,g,h,z,(M+N)/2,Math.min(N-M-.6,7),e.m?.[6]||-1,y)}),u.facjatka===!0&&oy(t,v,re[0],A,ie,P,j,F,ee,e.theta),{eave:A,ridge:nt,cx:p,cy:m}}var ey=e=>e,ty=[],ny={0:[[.2,0],[.8,0],[1,.25],[1,.75],[.8,1],[.2,1],[0,.75],[0,.25],[.2,0]],1:[[.2,.78],[.6,1],[.6,0]],2:[[0,.78],[.2,1],[.8,1],[1,.75],[0,0],[1,0]],3:[[0,1],[1,1],[.45,.58],[.85,.5],[1,.25],[.8,0],[.2,0],[0,.18]],4:[[.75,0],[.75,1],[0,.3],[1,.3]],5:[[.95,1],[.15,1],[.08,.55],[.7,.6],[1,.32],[.75,0],[.2,0],[0,.15]],6:[[.85,1],[.2,.65],[0,.3],[.2,0],[.8,0],[1,.3],[.8,.55],[.1,.5]],7:[[0,1],[1,1],[.35,0]],8:[[.5,.53],[.12,.72],[.25,1],[.75,1],[.88,.72],[.5,.53],[0,.25],[.2,0],[.8,0],[1,.25],[.5,.53]],9:[[.15,0],[.8,.35],[1,.7],[.8,1],[.2,1],[0,.7],[.2,.45],[.9,.5]]},ry=(e,t,n)=>n<0?e:t;function iy(e){let t=[1,3,5].map(t=>parseInt((e??`#ffffff`).slice(t,t+2),16));return t[0]+t[1]+t[2]>450?`#dcdcd8`:`#`+t.map(e=>Math.round(e*.62+(t[0]+t[1]+t[2])/3*.38).toString(16).padStart(2,`0`)).join(``)}function ay(e,t,n,r,i,a,o){let s=-.15,c=(n,r,i,a,o,s,c)=>e.quad(n,t(r,a,s),t(i,a,s),t(i,o,s),t(r,o,s),c),l=(n,r,i,a,o,l,u)=>e.fine?e.listwa(n,(e,n,r)=>t(e,n,r),r,i,a,o,s,l+.012,u):c(n,r,i,a,o,l,u);e.quad(`tynk`,t(n.u0,n.z0,0),t(n.u0,n.z0,s),t(n.u0,n.z1,s),t(n.u0,n.z1,0),i),e.quad(`tynk`,t(n.u1,n.z0,s),t(n.u1,n.z0,0),t(n.u1,n.z1,0),t(n.u1,n.z1,s),i),e.quad(`tynk`,t(n.u0,n.z1,s),t(n.u1,n.z1,s),t(n.u1,n.z1,0),t(n.u0,n.z1,0),i),e.quad(`tynk`,t(n.u0,n.z0,0),t(n.u1,n.z0,0),t(n.u1,n.z0,s),t(n.u0,n.z0,s),i);let u=n.u1-n.u0,d=n.z1-n.z0;if(n.door&&u>2.3){let e=a(),t=n.kol??(e<.5?`#7a5a40`:`#dcdcd8`);for(let e=0;e<5;e++)c(`plastik`,n.u0,n.u1,n.z0+d*e/5+.015,n.z0+d*(e+1)/5-.015,-.12,t),c(`plastik`,n.u0,n.u1,n.z0+d*e/5,n.z0+d*(e+1)/5,-.13999999999999999,`#4a4640`);return}if(n.door&&!o){let r=a()<.6?`#6b4128`:`#39424a`;if(c(`drewnoL`,n.u0,n.u1,n.z0,n.z1,-.13,r),e.fine)for(let[i,a,o,c]of[[n.u0,n.u0+.09,n.z0,n.z1],[n.u1-.09,n.u1,n.z0,n.z1],[n.u0+.09,n.u1-.09,n.z1-.09,n.z1],[n.u0+.09,n.u1-.09,n.z0+d*.42,n.z0+d*.47],[n.u0+.09,n.u1-.09,n.z0,n.z0+.4]])e.listwa(`drewnoL`,(e,n,r)=>t(e,n,r),i,a,o,c,s,-.105,r);c(`szyba`,n.u0+u*.3,n.u1-u*.3,n.z0+d*.5,n.z0+d*.88,-.12,`#ffffff`);let i=t(n.u1-.12,n.z0+1.25,-.07999999999999999);e.box(`metal`,i[0],i[1],i[2],.05,.16,.05,0,`#c8c8c4`);return}let f=.065,p=o?`#7b4a30`:r;l(`plastik`,n.u0,n.u1,n.z0,n.z0+f,-.09999999999999999,p),l(`plastik`,n.u0,n.u1,n.z1-f,n.z1,-.09999999999999999,p),l(`plastik`,n.u0,n.u0+f,n.z0,n.z1,-.09999999999999999,p),l(`plastik`,n.u1-f,n.u1,n.z0,n.z1,-.09999999999999999,p);let m=u>1.6?3:u>.9?2:1;if(e.fine&&!o)for(let r=1;r<m;r++){let i=t(n.u0+u*r/m,n.z0+d*.45,-.06499999999999999),a=t(n.u0+u*r/m,n.z0+d*.45-.11,-.05499999999999999);e.tube(`plastik`,i,a,.009,.007,8,`#e8e8e4`)}for(let e=1;e<m;e++)l(`plastik`,n.u0+u*e/m-f*.7,n.u0+u*e/m+f*.7,n.z0,n.z1,-.095,p);o&&(c(`plastik`,n.u0,n.u1,n.z0,n.z0+.35,-.098,p),c(`plastik`,n.u0,n.u1,n.z0+1.15,n.z0+1.22,-.097,p));let h=.75+a()*.25,g=u>2.2||o?`#dbe3e8`:`rgb(${h*255|0},${h*255|0},${h*255|0})`;for(let r=0;r<m;r++){let i=n.u0+u*r/m,a=i+u/m,c=o?.35:r/m,l=o?.65:(r+1)/m,d=[[c,0],[l,0],[l,1],[c,1]],f=t(i,n.z0,s),p=t(a,n.z0,s),h=t(a,n.z1,s),_=t(i,n.z1,s);e.tri(`szyba`,f,p,h,d[0],d[1],d[2],g),e.tri(`szyba`,f,h,_,d[0],d[2],d[3],g)}!n.door&&e.fine&&e.listwa(`plastik`,(e,n,r)=>t(e,n,r),n.u0-.06,n.u1+.06,n.z0-.045,n.z0+.012,0,.085,`#d5d2ca`),n.door||(e.quad(`plastik`,t(n.u0-.06,n.z0-.04,.07),t(n.u1+.06,n.z0-.04,.07),t(n.u1+.06,n.z0,.07),t(n.u0-.06,n.z0,.07),`#cfccc4`),e.quad(`plastik`,t(n.u0-.06,n.z0,.07),t(n.u1+.06,n.z0,.07),t(n.u1+.06,n.z0+.02,-.09999999999999999),t(n.u0-.06,n.z0+.02,-.09999999999999999),`#d5d2ca`))}function oy(e,t,n,r,i,a,o,s,c,l,u=1.7,d=!1,f=`tynk`,p,m=0){let h=(n.u0+n.u1)/2,g=Math.tan(i*Math.PI/180),_=n.v0-.02,v=r+1.15,y=v+u*.75,b=Math.min(1.9,u/1.7),x=n.v0+(y-r)/g+.2;e.quad(f,t(h-u,_,r-(f===`tynk`||d?.6:.05)),t(h+u,_,r-(f===`tynk`||d?.6:.05)),t(h+u,_,v),t(h-u,_,v),o),e.tri(f,t(h-u,_,v),t(h+u,_,v),t(h,_,y),[0,0],[3.4,0],[1.7,1.2],o);for(let n of[-1,1]){let i=t(h+n*u,_,r-.4),c=t(h+n*u,x,r-.4),l=t(h+n*u,x,v),d=t(h+n*u,_,v);n>0?e.quad(f,i,c,l,d,o):e.quad(f,c,i,d,l,o);let p=t(h+n*(u+.3),_-.4,v-.3*.75),m=t(h+n*(u+.3),x,v-.3*.75),g=t(h,x,y),b=t(h,_-.4,y),S=e=>[e[0],e[1]+.12,e[2]];n>0?e.quad(s,S(p),S(m),S(g),S(b),a):e.quad(s,S(m),S(p),S(b),S(g),a),n>0?e.quad(`drewnoL`,m,p,b,g,`#8a7a68`):e.quad(`drewnoL`,p,m,g,b,`#8a7a68`)}if(p)for(let n of[-1,1])for(let[i,a,o,s]of[[.4,.02,c,`plastik`],[.32,.03,`#ffffff`,`szyba`]]){let c=h+n*.44,l=r+1.05;e.quad(s,t(c-i,_-a,r-.3+(.4-i)),t(c+i,_-a,r-.3+(.4-i)),t(c+i,_-a,l),t(c-i,_-a,l),o);for(let n=0;n<6;n++){let r=e=>t(c+Math.cos(e*Math.PI/6)*i,_-a,l+Math.sin(e*Math.PI/6)*i);e.tri(s,t(c,_-a,l),r(n),r(n+1),[.5,.5],[1,.5],[.5,1],o)}}else{e.quad(`plastik`,t(h-.72*b,_-.02,r-.05),t(h+.72*b,_-.02,r-.05),t(h+.72*b,_-.02,r+1.2),t(h-.72*b,_-.02,r+1.2),c);for(let n of[-1,1])e.quad(`szyba`,t(h+(n*.34-.3)*b,_-.03,r+.03),t(h+(n*.34+.3)*b,_-.03,r+.03),t(h+(n*.34+.3)*b,_-.03,r+1.12),t(h+(n*.34-.3)*b,_-.03,r+1.12))}if(d){if(p)for(let n of[-1,1]){let i=t(h+n*(u-.4),_-.85,m),a=t(h+n*(u-.4),_-.85,r-.4);e.tube(`tynk`,i,a,.17,.15,12,`#efeae0`);for(let i of[m,r-.6])e.tube(`tynk`,t(h+n*(u-.4),_-.85,i),t(h+n*(u-.4),_-.85,i+.2),.24,.24,12,`#efeae0`)}let n=u-.15,i=_-1.05,a=r-.42,o=r-.26,s=r+.68;e.quad(`beton`,t(h-n,i,o),t(h+n,i,o),t(h+n,_,o),t(h-n,_,o),`#cfcac0`),e.quad(`beton`,t(h-n,_,a),t(h+n,_,a),t(h+n,i,a),t(h-n,i,a),`#a8a39a`),e.quad(`beton`,t(h-n,i,a),t(h+n,i,a),t(h+n,i,o),t(h-n,i,o),`#cfcac0`),e.quad(`beton`,t(h-n,_,a),t(h-n,i,a),t(h-n,i,o),t(h-n,_,o),`#cfcac0`),e.quad(`beton`,t(h+n,i,a),t(h+n,_,a),t(h+n,_,o),t(h+n,i,o),`#cfcac0`);let c=p??`#2c2a28`,l=(n,r)=>e.tube(p?`drewnoL`:`metal`,t(n,r,o),t(n,r,s),p?.045:.012,p?.045:.012,4,c);e.tube(`metal`,t(h-n,i,s),t(h+n,i,s),.025,.025,5,c);for(let r of[-1,1])e.tube(`metal`,t(h+r*n,i,s),t(h+r*n,_,s),.025,.025,5,c);let d=p?24:16;for(let e=0;e<=d;e++)l(h-n+2*n*e/d,i);for(let e of[-1,1])for(let t=1;t<5;t++)l(h+e*n,i+1.05*t/5)}}var sy=`way/214481181`,cy=`way/203696347`,ly=`way/336153598`,uy=`way/328491487`,dy=`way/328491772`,fy=`way/777349532`,py=`way/319262697`,my=`way/203696346`;function hy(e,t,n,r,i,a,o){let s=e.ring.length,c=e.ring.reduce((e,t)=>e+t[0],0)/s,l=e.ring.reduce((e,t)=>e+t[1],0)/s,u=Math.cos(e.theta),d=Math.sin(e.theta),f=Math.max(...e.ring.map(e=>n(e[0],e[1]))),p=(e,t,n)=>[c+e*u-t*d,n,-(l+e*d+t*u)],m=e.ring.map(([e,t])=>[(e-c)*u+(t-l)*d,-(e-c)*d+(t-l)*u]),h=(n,r,i,a,o,s,c,l)=>{let u=p(r,i,a);t.box(n,u[0],u[1],u[2],o,s,c,e.theta,l,!0)},g=(e,n,r,i,a,o)=>{t.quad(e,n,r,i,a,o),t.quad(e,r,n,a,i,o)},_=(e,n,r,i,a)=>{let o=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),s=o(n,r),c=[0,0],l=[s,0],u=[s/2,o(n,i)*.8];t.tri(e,n,r,i,c,l,u,a),t.tri(e,r,n,i,l,c,u,a)},v=e=>{let t=m[e],n=m[(e+1)%s],r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=(n[0]-t[0])/r,a=(n[1]-t[1])/r,o=(e,n,r=0)=>p(t[0]+i*e+a*r,t[1]+a*e-i*r,n),c=o(0,0),l=o(1,0);return{L:r,P:o,r:[l[0]-c[0],0,l[2]-c[2]]}},y=(e,n,r,i,a,o,s,c)=>{let{P:l}=e;t.quad(n,l(r,a,s),l(i,a,s),l(i,o,s),l(r,o,s),c),t.quad(n,l(r,o,s),l(i,o,s),l(i,o,0),l(r,o,0),c),t.quad(n,l(i,a,s),l(i,a,0),l(i,o,0),l(i,o,s),c),t.quad(n,l(r,a,0),l(r,a,s),l(r,o,s),l(r,o,0),c),t.quad(n,l(r,a,0),l(i,a,0),l(i,a,s),l(r,a,s),c)},b=(e,t,n,r,i,a)=>{let o=v(e);y(o,`beton`,t-r/2-.2,t+r/2+.2,n,n+i+.2,.07,`#d8d2c4`);for(let e of[-1,1]){let s=e<0?t-r/2:t+.015,c=e<0?t-.015:t+r/2;y(o,`drewnoL`,s,c,n,n+i,.1,a);for(let[e,t]of[[.08,.42],[.5,.92]])y(o,`drewnoL`,s+.12,c-.12,n+i*e,n+i*t,.125,a)}};if(e.id===`way/367965805`){let e=f+1.15,n=`#f1eadb`,r=-.09999999999999987;h(`tynk`,-8.2,r,f-.5,6.200000000000001,1.63,6.9,`#c9bfa9`),h(`beton`,-8.2,r,e-.03,6.320000000000001,.05,6.4+.62,`#b9b2a4`);for(let e=0;e<7;e++)h(`beton`,-11.47-e*.32,r,f-.5,.36,.5+1.15*(1-(e+1)/8),4.4+e*.12,e%2?`#b4ad9f`:`#bab3a5`);for(let e of[-1,1]){h(`tynk`,-12.450000000000001,r+e*2.95,f-.5,2.3,1.25,.42,`#cfc5af`),h(`beton`,-13.75,r+e*2.95,f-.5,.8,1.75,.8,`#c4bba8`),h(`beton`,-13.75,r+e*2.95,f+1.25,.95,.09,.95,`#b5ad9c`),t.tube(`drewnoL`,p(-13.75,r+e*2.95,f+1.34),p(-13.75,r+e*2.95,f+1.8),.24,.32,14,`#6d5138`);for(let n=0;n<14;n++){let i=n*.449,a=.55+n%3*.12,o=p(-13.75,r+e*2.95,f+1.75),s=[o[0]+Math.cos(i)*a*.55,o[1]+.62,o[2]+Math.sin(i)*a*.55],c=[o[0]+Math.cos(i)*a,o[1]+.35,o[2]+Math.sin(i)*a];t.tube(`mat`,o,s,.035,.03,4,`#4f7030`,!1),t.tube(`mat`,s,c,.03,.006,4,`#5d8038`,!1)}}for(let r of[0,1,2,3]){let o=-3.1999999999999997+6.2*r/3,s=-10.850000000000001,c=a-.55;h(`beton`,s,o,e,.72,.12,.72,`#cfc8b8`),t.tube(`tynk`,p(s,o,e+.12),p(s,o,e+.24),.34,.31,20,n),t.tube(`tynk`,p(s,o,e+.24),p(s,o,e+.24+(c-e)*.35),.28,.275,20,n),t.tube(`tynk`,p(s,o,e+.24+(c-e)*.35),p(s,o,c-.2),.275,.232,20,n),t.tube(`tynk`,p(s,o,c-.32),p(s,o,c-.28),.255,.255,20,n),t.tube(`tynk`,p(s,o,c-.2),p(s,o,c-.1),.24,.33,20,n),h(`tynk`,s,o,c-.1,.68,.1,.68,n);let l=p(s,o,0);i.circle([l[0],-l[2]],.34)}h(`tynk`,-10.850000000000001,r,a-.55,.62,.55,6.95,n);for(let e of[-3.3499999999999996,3.15])h(`tynk`,-9.825000000000001,e,a-.55,2.05,.55,.5,n);h(`beton`,-11,r,a,1.1,.13,6.4+1.15,`#d9d1c0`);{let e=a+.13,i=e+2.35;_(`tynk`,p(-11.180000000000001,3.4000000000000004,e),p(-11.180000000000001,-3.5999999999999996,e),p(-11.180000000000001,r,i-.2),`#e9e0cb`);for(let a of[-1,1]){g(`dachowka`,p(-11.5,r+a*3.85,e-.02),p(-4.6,r+a*3.85,e-.02),p(-4.6,r,i),p(-11.5,r,i),`#a8523a`);let o=p(-11.45,r+a*3.75,e),s=p(-11.45,r,i-.1);t.tube(`tynk`,o,s,.13,.13,6,n,!1)}t.tube(`gasior`,p(-11.5,r,i+.02),p(-4.6,r,i+.02),.1,.1,8,`#a8523a`),t.tube(`tynk`,p(-11.180000000000001,r,e+.95),p(-11.280000000000001,r,e+.95),.38,.38,20,n),t.tube(`szyba`,p(-11.270000000000001,r,e+.95),p(-11.31,r,e+.95),.28,.28,20,`#ffffff`)}let o=m.findIndex((e,t)=>Math.abs(e[0]+5.1)<.3&&Math.abs(m[(t+1)%s][0]+5.1)<.3);if(o>=0){let n=v(o);b(o,n.L/2,e,1.5,2.7,`#4e3524`),t.quad(`szyba`,n.P(n.L/2-.7,e+2.95,.04),n.P(n.L/2+.7,e+2.95,.04),n.P(n.L/2+.7,e+3.4,.04),n.P(n.L/2-.7,e+3.4,.04))}let c=Math.tan(38*Math.PI/180);for(let e of[-7.2,7])for(let n of[-1,1]){let r=n<0?-8.8+3:5.6,i=a+3*c+.15,o=n;h(`tynk`,r+o*.35,e,i-.55,1.1,.95,1.15,`#e3d9c4`),t.quad(`szyba`,...n<0?[p(r+o*.92,e+.38,i-.1),p(r+o*.92,e-.38,i-.1),p(r+o*.92,e-.38,i+.3),p(r+o*.92,e+.38,i+.3)]:[p(r+o*.92,e-.38,i-.1),p(r+o*.92,e+.38,i-.1),p(r+o*.92,e+.38,i+.3),p(r+o*.92,e-.38,i+.3)]),g(`dachowka`,p(r+o*1.15,e-.75,i+.38),p(r+o*1.15,e+.75,i+.38),p(r-o*.75,e+.75,i+.95),p(r-o*.75,e-.75,i+.95),`#a8523a`)}}else if(e.id===`way/328490855`){let e=(e,t,n)=>[e,f+n,-t],n=e=>-6.1+(4-e)*.086,r=-7.9,i=`#c9623c`,a=e(n(4.3)+.1,4.3,5.75),o=e(n(r)+.1,r,5.75),s=e(n(4.3)-2.3,4.3,3.05),c=e(n(r)-2.3,r,3.05),l=e(n(4.3)+.1,4.3,2.9699999999999998),u=e(n(r)+.1,r,2.9699999999999998),d=e(n(4.3)-2.3,4.3,2.8899999999999997),p=e(n(r)-2.3,r,2.8899999999999997);t.quad(`dachowka`,s,c,o,a,i),g(`drewnoL`,d,p,c,s,`#6d3a28`),g(`drewnoL`,l,u,p,d,`#8a5a3c`),_(`tynk`,l,d,a,`#ecd9a0`),_(`tynk`,u,p,o,`#ecd9a0`);for(let r of[3.6,.2,-3.8,-7.2])t.tube(`drewnoL`,e(n(r)-2.3+.25,r,-.1),e(n(r)-2.3+.25,r,2.9499999999999997),.09,.09,8,`#6d3a28`);let m=-1.8,h=(t,r,i)=>e(n(m)+i,m+Math.cos(t)*3*r,6.15+Math.sin(t)*1.35*r);for(let r=0;r<12;r++){let a=r/12*Math.PI,o=(r+1)/12*Math.PI,s=e(n(m)+.35,m,6.15);t.tri(`szyba`,s,h(a,.82,.35),h(o,.82,.35),[0,0],[.5,0],[.5,.5],`#ffffff`),g(`drewnoL`,h(a,.82,.33),h(a,1,.33),h(o,1,.33),h(o,.82,.33),`#6d3a28`),g(`dachowka`,h(a,1.03,.2),h(o,1.03,.2),h(o,1.03,3),h(a,1.03,3),i)}for(let r of[-.9,.9])t.tube(`drewnoL`,e(n(m)+.32,m+r,6.15),e(n(m)+.32,m+r,7.15),.05,.05,5,`#6d3a28`)}else if(e.id===`dod/szkola-lacznik`){let e=(e,t,n)=>[e,f+n,-t],n=e(-20,64.2,3.6),r=e(-20.1,61.4,3.6),i=e(-22.6,61.4,2.75),a=e(-23.5,64.2,2.75);g(`dachowka`,a,i,r,n,`#a8403a`),g(`drewnoL`,e(-23.5,64.2,2.6),e(-22.6,61.4,2.6),i,a,`#7a3a30`),t.tube(`metal`,e(-22.5,61.6,-.1),e(-22.5,61.6,2.7),.045,.045,8,`#c9c6bd`)}}var gy=`way/863343736`,_y=`way/1272082097`,vy=new Set([fy,dy,uy,gy,_y]),Z=(e,t,n,r,i=`#f2f2ef`,a=2,o=1)=>({x:e,w:t,z:n,h:r,rama:i,n:a,m:o});function Q(e,t,n,r,i,a,o,s,c,l=[],u=0,d){let f=(e,r,i=0)=>t.P(e,n+r,u+i),p=e=>[...new Set(e.map(e=>Math.round(e*1e3)/1e3))].sort((e,t)=>e-t),m=p([r,i,...l.flatMap(e=>[e.x-e.w/2,e.x+e.w/2])]).filter(e=>e>=r-.002&&e<=i+.002),h=p([a,o,...l.flatMap(e=>[e.z,e.z+e.h])]).filter(e=>e>=a-.002&&e<=o+.002),g=(e,t)=>[d[0]+(e-r)/(i-r)*(d[2]-d[0]),d[1]+(t-a)/(o-a)*(d[3]-d[1])];for(let t=0;t<m.length-1;t++)for(let n=0;n<h.length-1;n++){let r=m[t],i=m[t+1],a=h[n],o=h[n+1],u=(r+i)/2,p=(a+o)/2;l.some(e=>Math.abs(u-e.x)<e.w/2&&p>e.z&&p<e.z+e.h)||(d?(e.tri(`napisy`,f(r,a),f(i,a),f(i,o),g(r,a),g(i,a),g(i,o)),e.tri(`napisy`,f(r,a),f(i,o),f(r,o),g(r,a),g(i,o),g(r,o))):e.quad(s,f(r,a),f(i,a),f(i,o),f(r,o),c,[r,a]))}for(let r of l){let i=r.x-r.w/2,a=r.x+r.w/2,o=-(r.d??.14),l=r.z+r.h,p=r.glif??c,m=r.rama??`#f2f2ef`,h=d?`tynk`:s===`siding`?`plastik`:s;e.quad(h,f(i,r.z),f(i,r.z,o),f(i,l,o),f(i,l),p),e.quad(h,f(a,r.z,o),f(a,r.z),f(a,l),f(a,l,o),p),e.quad(h,f(i,l,o),f(a,l,o),f(a,l),f(i,l),p),e.quad(h,f(i,r.z),f(a,r.z),f(a,r.z,o),f(i,r.z,o),p);let g=(r,i,a,s,c,l)=>X(e,t,`plastik`,r,i,n+a,n+s,u+o,u+o+c,l);if(r.pelne){e.quad(`plastik`,f(i,r.z,o+.02),f(a,r.z,o+.02),f(a,l,o+.02),f(i,l,o+.02),r.pelne);let t=r.n??1;for(let e=0;e<t;e++){let n=i+r.w*e/t,a=r.w/t;if(g(n+.02,n+a-.02,r.z+.03,l-.02,.05,r.pelne),(r.m??1)>1)for(let e=1;e<r.m;e++)g(n+.02,n+a-.02,r.z+r.h*e/r.m-.012,r.z+r.h*e/r.m+.012,.062,`#1d2022`)}g(a-.2,a-.14,r.z+.95,r.z+1.12,.1,`#c9cac8`);continue}let _=r.n??2,v=r.m??1;for(let t=0;t<_;t++)e.quad(`szyba`,f(i+r.w*t/_,r.z,o+.02),f(i+r.w*(t+1)/_,r.z,o+.02),f(i+r.w*(t+1)/_,l,o+.02),f(i+r.w*t/_,l,o+.02),r.szklo);g(i,a,r.z,r.z+.06,.07,m),g(i,a,l-.06,l,.07,m);for(let e=0;e<=_;e++){let t=i+.03+(r.w-.06)*e/_;g(t-.03,t+.03,r.z,l,.07,m)}for(let e=1;e<v;e++){let t=r.z+r.h*e/v;g(i,a,t-.03,t+.03,.06,m)}r.z>.5&&r.d===void 0&&X(e,t,`metal`,i-.04,a+.04,n+r.z-.03,n+r.z,u,u+.05,m)}}function yy(e,t,n,r,i,a,o,s,c,l,u=.45){let d=(r[0]+r[1])/2,f=(r[1]-r[0])/2,p=i+f*a,m=e=>p-Math.abs(e-d)*a,h=n[0]-.35,g=n[1]+.35,_=(n,r,i,a)=>{let s=i<a,c=(o,c,l,u)=>{let d=[t(n,i,m(i)+c),t(r,i,m(i)+c),t(r,a,m(a)+c),t(n,a,m(a)+c)];s===u?e.quad(o,d[0],d[1],d[2],d[3],l):e.quad(o,d[1],d[0],d[3],d[2],l)};c(`blacha`,.14,o,!0),c(`drewnoL`,0,`#8a7a68`,!1)},v=(n,r,i)=>{let a=m(i),o=i<d?1:-1,c=[t(n,i,a),t(r,i,a),t(r,i,a+.14),t(n,i,a+.14)];o>0?e.quad(`plastik`,c[0],c[1],c[2],c[3],s):e.quad(`plastik`,c[1],c[0],c[3],c[2],s),e.tube(`plastik`,t(n,i-o*.07,a+.14-.07),t(r,i-o*.07,a+.14-.07),.065,.065,7,s)};l?(l.u[0]>n[0]+.1&&(_(h,l.u[0],r[0]-u,d),v(h,l.u[0],r[0]-u)),_(l.u[0],g,l.v,d)):(_(h,g,r[0]-u,d),v(h,g,r[0]-u)),_(h,g,r[1]+u,d),v(h,g,r[1]+u),e.tube(`plastik`,t(h,d,p+.14),t(g,d,p+.14),.09,.09,7,o,!1);for(let a of[0,1]){let o=n[a],_=a?g:h,v=t(o,r[+!a],i),y=t(o,r[+!!a],i),b=t(o,d,p);e.tri(`tynk`,v,y,b,[0,0],[f*2,0],[f,p-i],c);for(let n of[0,1]){if(l&&a&&!n)continue;let i=n?r[1]+u:r[0]-u,o=t(_,i,m(i)-.03),c=t(_,d,p-.03),f=t(_,d,p+.14+.03),h=t(_,i,m(i)+.14+.03);!!a==!n?e.quad(`plastik`,o,c,f,h,s):e.quad(`plastik`,c,o,h,f,s)}}return{top:p,z:m}}var by=`"Segoe UI",Arial,sans-serif`,xy=(e,t,n,r,i,a,o=999,s=800)=>{e.font=`${s} ${i}px ${by}`,e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,o)},Sy=(e,t,n,r,i,a=.45)=>{let o=r,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=[`#d8342b`,`#f08a24`,`#f2c62f`,`#6aa838`,`#8c2f4f`,`#3f8a3a`];for(let r=0;r<i;r++){let r=s()*t,i=n*(a+s()*(1-a)),o=n*(.09+s()*.1),l=c[Math.floor(s()*c.length)],u=e.createRadialGradient(r-o*.35,i-o*.4,o*.1,r,i,o);u.addColorStop(0,`#ffffffcc`),u.addColorStop(.25,l),u.addColorStop(1,l),e.fillStyle=u,e.beginPath(),e.arc(r,i,o,0,7),e.fill(),e.strokeStyle=`#2f5a24`,e.lineWidth=Math.max(1,o*.12),e.beginPath(),e.moveTo(r,i-o*.9),e.lineTo(r+o*.25,i-o*1.3),e.stroke()}};function Cy(e,t,n,r,i){let a=e.ring,o=(e,t=e+1)=>Y(a[e%a.length],a[t%a.length]),s=a.map(e=>n(e[0],e[1])),c=Math.min(...s)-.6,l=(e,t,n)=>{let r=e.P(t,0,n);return[r[0],-r[2]]},u=(e,n,i,a,o,s,c,l,u)=>{u&&X(t,e,`plastik`,a-s/2-.04,a+s/2+.04,i+o-c/2-.04,i+o+c/2+.04,0,l,u),r.panel(t,n,e.P(a,i+o,l+.008),e.r,s,c)},d=(e,r,a=.09,o=.8)=>{let s=n(e[0],e[1]);t.tube(`beton`,[e[0],s-.1,-e[1]],[e[0],s+o,-e[1]],a,a,12,r),i.circle(e,a)};if(e.id===`way/777349532`){let s=-24.55,f=`#8e9498`,p=`#454b50`,m=`#e8742a`,h=`#3b4045`,g=`#1f8a4c`,_=`#f2f2ef`,v=o(5),y=o(4),b=o(6),x=o(3),S=v.L,C=y.L,w=r.cell(`kropka|owal`,420,220,e=>{e.beginPath(),e.ellipse(210,110,207,107,0,0,7),e.fillStyle=g,e.fill(),e.beginPath(),e.ellipse(210,110,192,93,0,0,7),e.fillStyle=`#ffffff`,e.fill(),xy(e,`kropka`,210,92,98,g,330),xy(e,`DELIKATESY`,210,158,34,`#3c4246`,250,700)}),T=r.cell(`kropka|pas`,760,76,e=>{e.fillStyle=g,e.fillRect(0,0,760,76),xy(e,`D E L I K A T E S Y`,380,41,52,`#ffffff`,640)}),E=[0,1].map(e=>r.cell(`kropka|wit${e}`,300,150,t=>{t.clearRect(0,0,300,150),Sy(t,300,150,77+e*31,26,.5)})),D=[`Owoce i warzywa`,`Świeże pieczywo`,`Nabiał i wędliny`].map((e,t)=>r.cell(`kropka|r${t}`,500,244,n=>{let r=n.createLinearGradient(0,0,500,244);if(r.addColorStop(0,[`#6f9d3c`,`#8a5a34`,`#4f8f58`][t]),r.addColorStop(1,[`#2f6a33`,`#4a2f1d`,`#28563a`][t]),n.fillStyle=r,n.fillRect(0,0,500,244),t===1)for(let e=0;e<7;e++){n.save(),n.translate(50+e*68,178+e%2*20),n.rotate(-.5+e%3*.2),n.fillStyle=[`#d79a4e`,`#c78338`,`#e0ac62`][e%3],n.beginPath(),n.ellipse(0,0,52,24,0,0,7),n.fill(),n.strokeStyle=`#8f5a24`,n.lineWidth=3;for(let e of[-22,0,22])n.beginPath(),n.moveTo(e-7,-15),n.lineTo(e+7,15),n.stroke();n.restore()}else Sy(n,500,244,11+t*97,t?14:30,.5);xy(n,e,250,58,54,`#ffffff`,460)})),O=12.3,k=e=>S-e,A=[5,10.8,15.8,20.9,26.2].map(e=>Z(k(e),3,4.95,1.65,_,3)),j=[10.6,15.8,20.9,26.1].map(e=>Z(k(e),3.4,2.02,.62,`#3a3f43`,4));A[0]=Z(k(3),3,4.95,1.65,_,3),Q(t,v,s,O,S,0,7.6,`siding`,f,[...A,...j]),Q(t,v,s,-.35,O,0,7.75,`plastik`,h,[...[1.35,4,6.65,9.3].map(e=>Z(e,2.45,.12,2.85,`#1c2023`,2)),...[1.9,5.5,9.1].map(e=>Z(e,3.1,4.75,2.1,`#1c2023`,3))],.35);for(let[e,n]of[1.35,4,6.65,9.3].entries())r.panel(t,E[e%2],v.P(n,-23.830000000000002,.245),v.r,2.3,1.15);X(t,v,`plastik`,12.280000000000001,O,s,-16.8,0,.35,h),X(t,v,`plastik`,11.15,12.350000000000001,s,-16.1,.24999999999999997,.55,m),X(t,v,`plastik`,-.55,O,-16.830000000000002,-16.1,0,.55,m),X(t,v,`plastik`,-.57,11.15,-21.25,-20.3,0,.57,g),r.panel(t,T,v.P(5.4,-20.77,.58),v.r,7.6,.76),X(t,v,`plastik`,O,S,-16.950000000000003,-16.15,-.1,.06,p);for(let[e,n]of[23.6,18.4,13.2].entries()){let i=k(n);X(t,v,`metal`,i-2.12,i+2.12,-21.75,-19.71,0,.1,`#d9dad8`),r.panel(t,D[e],v.P(i,-20.73,.108),v.r,4.08,1.9);for(let e of[-1.2,0,1.2])t.tube(`metal`,v.P(i+e,-19.69,.05),v.P(i+e,-19.62,.5),.014,.014,6,`#2a2d30`),X(t,v,`metal`,i+e-.13,i+e+.13,-19.69,-19.59,.44,.6,`#2a2d30`)}u(v,w,s,k(5),3.42,4.4,2.3,.1),Q(t,y,s,0,4.3,0,7.6,`siding`,f,[Z(2.2,2.9,4.95,1.65,_,3)]),X(t,y,`plastik`,0,4.3,-16.950000000000003,-16.15,-.1,.06,p),Q(t,y,s,4.3,C+.35,0,7.75,`plastik`,h,[{x:7.4,w:2.9,z:0,h:2.75,rama:`#1c2023`,n:2,d:.3},Z(12.3,2.9,.12,2.85,`#1c2023`,2),Z(15.7,2.9,.12,2.85,`#1c2023`,2),Z(16,4,4.75,2.1,`#1c2023`,4),Z(10.6,3.1,4.75,2.1,`#1c2023`,3)],.35),X(t,y,`plastik`,4.3,4.319999999999999,s,-16.8,0,.35,h);for(let[e,n]of[12.3,15.7].entries())r.panel(t,E[e],y.P(n,-23.77,.245),y.r,2.75,1.3);X(t,y,`plastik`,4.3,C+.35+.2,-16.830000000000002,-16.1,0,.55,m),X(t,y,`plastik`,4.25,5.2,s,-16.1,.24999999999999997,.55,m),X(t,y,`plastik`,5.2,C+.35+.22,-21.25,-20.3,0,.57,g),r.panel(t,T,y.P(14.1,-20.77,.58),y.r,7.6,.76),u(y,w,s,7.6,3.8,3,1.55,.61),X(t,y,`beton`,5.6,9.2,-24.95,-24.52,.2,2.2,`#8d8b85`),Q(t,b,s,0,b.L,0,7.6,`siding`,f,[{x:1.5,w:1.1,z:.05,h:2.1,pelne:`#e8e8e5`},Z(5.7,1,4.95,.9,_,1),Z(7.2,1,4.95,.9,_,1)]),X(t,b,`plastik`,0,b.L,-18.25,-17.5,0,.05,`#e08a58`),X(t,b,`plastik`,0,b.L,-16.950000000000003,-16.15,-.1,.06,p),Q(t,x,s,0,x.L,0,7.6,`siding`,f,[...Array(7)].flatMap((e,t)=>[Z(4+t*5.4,2.4,4.95,1.5,_,2),...t%2?[Z(4+t*5.4,1.2,2.02,.7,_,1)]:[]])),X(t,x,`plastik`,0,x.L,-16.950000000000003,-16.15,-.1,.06,p);let M=r.cell(`kropka|mozaika`,620,500,e=>{let t=[`#e98a3a`,`#4f8fc4`,`#7fb04a`,`#f0cf52`,`#f1e7cf`,`#e39ab4`,`#8d6cae`,`#d9603c`,`#a8cfe2`,`#f4efe2`],n=41,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=[...Array(90)].map((e,t)=>{let n=t%10,i=Math.floor(t/10);return[(n+(n&&n<9?r()*.8-.4:0))*(620/9),(i+(i&&i<8?r()*.8-.4:0))*62.5]}),a=-1;for(let n=0;n<8;n++)for(let o=0;o<9;o++){let s=i[n*10+o],c=i[n*10+o+1],l=i[(n+1)*10+o+1],u=i[(n+1)*10+o];for(let n of r()<.5?[[s,c,l],[s,l,u]]:[[s,c,u],[c,l,u]]){let i=Math.floor(r()*t.length);i===a&&(i=(i+1)%t.length),a=i,e.fillStyle=e.strokeStyle=t[i],e.lineWidth=1.5,e.beginPath(),n.forEach(t=>e.lineTo(t[0],t[1])),e.closePath(),e.fill(),e.stroke()}}});for(let e of[7,0,1,2]){let n=o(e);Q(t,n,s,0,n.L,0,7.3,`tynk`,`#f1e7cf`,e===0?[Z(1.35,1.5,3.8,2.5,_,2,2),Z(5.05,2.3,2.35,3.8,_,2,4),{x:1.35,w:1.5,z:.05,h:2.2,rama:_,n:2,d:.2},{x:5.05,w:2.1,z:.05,h:2,rama:_,n:2,d:.2}]:[],0,e===0?M:[M[0],M[1],M[0]+(M[2]-M[0])*Math.min(1,n.L/9),M[3]]),X(t,n,`plastik`,0,n.L,-17.25,-16.450000000000003,0,.06,`#e08a58`)}for(let e=0;e<a.length;e++){let n=o(e);t.quad(`beton`,n.P(0,c,0),n.P(n.L,c,0),n.P(n.L,s,0),n.P(0,s,0),`#77756f`)}let N=(e,t)=>[e[0],s+t,-e[1]];t.quad(`blacha`,N(a[3],8.370000000000001),N(a[4],8.370000000000001),N(a[5],8.370000000000001),N(a[6],8.370000000000001),`#a6aaac`),t.quad(`blacha`,N(a[0],8.05),N(a[1],8.05),N(a[2],8.05),N(a[7],8.05),`#a6aaac`),t.quad(`plastik`,v.P(-.35,-16.12,.35),v.P(O,-16.12,.35),v.P(O,-16.12,-.5),v.P(-.35,-16.12,-.5),`#8d9092`),t.quad(`plastik`,y.P(4.3,-16.12,.35),y.P(C+.35,-16.12,.35),y.P(C+.35,-16.12,-.5),y.P(4.3,-16.12,-.5),`#8d9092`);for(let[n,r]of[[8,6],[12,10],[27,7]]){let i=v.P(n,0,-r);t.box(`plastik`,i[0],-16.2,i[2],1.5,1,1.1,e.theta,`#c9ccca`)}for(let e=1.2;e<11;e+=1.65)d(l(v,e,2.6),`#b9b6ae`,.11);for(let e=10.4;e<18.5;e+=1.65)d(l(y,e,2.6),`#b9b6ae`,.11);(function(e,t,n,r,i){let a=e.n*.46,o=e.az*Math.PI/180,s=[-Math.cos(o),Math.sin(o)],c=Y([e.p[0]-s[0]*a/2,e.p[1]-s[1]*a/2],[e.p[0]+s[0]*a/2,e.p[1]+s[1]*a/2]),l=h1[e.m],u=(e,t)=>{let n=c.P(e,0,t);return[n[0],-n[2]]},d=[u(0,0),u(a,0),u(0,.62),u(a,.62)].map(e=>n(e[0],e[1])),f=Math.max(...d)+.1,p=Math.min(...d)-.2;if(X(t,c,`plastik`,0,a,f,f+p1,0,.62,l.bok),t.quad(`plastik`,c.P(a,f,0),c.P(0,f,0),c.P(0,f+p1,0),c.P(a,f+p1,0),l.bok),!i)return;X(t,c,`beton`,-.12,a+.12,p,f,-.1,.76,`#a7a49c`);for(let n=0;n<e.n;n++){let i=r.sign(n===e.ekran?`ekran|${e.m}`:`skrytki|${(n*7+e.n)%3?1:0}`);r.panel(t,i.uv,c.P((n+.5)*.46,f+p1/2,.626),c.r,.46,2.08)}if(t.fine)for(let n=0;n<=e.n;n++)X(t,c,`plastik`,Math.max(0,n*.46-.012),Math.min(a,n*.46+.012),f,f+p1,.62,.634,l.bok);let m=r.sign(`pas|${e.m}`),h=f+p1;if(e.daszek?(X(t,c,`plastik`,-.1,a+.1,h,h+.2,-.05,1.24,`#f1f1ef`),X(t,c,`swiatlo`,a*.2,a*.8,h-.02,h,.87,.95,`#ffffff`),r.panel(t,m.uv,c.P(a/2,h+.1,1.245),c.r,1.9,.18)):(X(t,c,`plastik`,-.02,a+.02,h,h+.24,0,.67,l.pas),r.panel(t,m.uv,c.P(a/2,h+.12,.676),c.r,2.1,.2)),e.slupki)for(let e=.3;e<a;e+=1.5){let r=u(e,1.77),a=n(r[0],r[1]);t.tube(`metal`,[r[0],a-.1,-r[1]],[r[0],a+.85,-r[1]],.055,.055,12,`#e3b51c`),t.tube(`metal`,[r[0],a+.55,-r[1]],[r[0],a+.68,-r[1]],.057,.057,12,`#22262a`),i.circle(r,.07)}i.line([u(0,.31),u(a,.31)],.31)})({p:l(b,5.6,.12),az:Math.atan2(b.d[1],-b.d[0])*180/Math.PI,n:7,ekran:3,m:`inpost`},t,n,r,i)}else if(e.id===`way/328491772`){let s=-12.28,d=`#eddac6`,f=`#5a3a2c`,p=`#5a3d3a`,m=o(5),h=m.L,g=(e,t,n)=>m.P(e,s+n,-t),_=1.9943019943019957,v=(e,n,r=[],i=0)=>{Q(t,e,s,0,e.L,i,n,`tynk`,d,r),X(t,e,`klinkier`,0,e.L,c,-11.879999999999999,0,.05,`#8e6250`)};Q(t,m,s,0,h,0,4.3,`tynk`,d,[{x:1.55,w:2.1,z:.03,h:2.3,pelne:`#4d5154`,n:1,m:5},{x:6.85,w:2.5,z:.03,h:2.35,rama:`#25292c`,n:3,d:.45},Z(9.9,2,.6,1.75,`#25292c`,2),Z(12.3,1.9,1.1,1.25,`#25292c`,2)]);for(let[e,n]of[[0,.5],[2.6,5.6],[8.1,h]])X(t,m,`klinkier`,e,n,c,-11.879999999999999,0,.05,`#8e6250`);t.quad(`beton`,m.P(0,c),m.P(h,c),m.P(h,-12.25),m.P(0,-12.25),`#8f8b83`),Q(t,m,s,0,4.6,4.3,5.1,`tynk`,d),Q(t,m,s,4.6,h,4.3,6.15,`tynk`,d,[5.4,11.7,14.4,16.8,19.2,21.7].map(e=>Z(e,1.1,4.72,1.05,f,2))),X(t,m,`tynk`,0,h,-7.999999999999999,-7.72,0,.06,`#6b4238`);let y=yy(t,g,[0,h],[0,13],5.1,.7265,p,`#4a3532`,d,{u:[4.6,h],v:_}),b=e=>6.15+e*.2;t.quad(`blacha`,g(4.3999999999999995,-.5,b(-.5)+.1),g(h+.35,-.5,b(-.5)+.1),g(h+.35,2.0943019943019956,b(2.0943019943019956)+.14),g(4.3999999999999995,2.0943019943019956,b(2.0943019943019956)+.14),p),t.quad(`drewnoL`,g(h+.35,-.5,b(-.5)),g(4.3999999999999995,-.5,b(-.5)),g(4.3999999999999995,0,b(0)),g(h+.35,0,b(0)),`#8a7a68`),t.quad(`plastik`,g(4.3999999999999995,-.5,b(-.5)),g(h+.35,-.5,b(-.5)),g(h+.35,-.5,b(-.5)+.12),g(4.3999999999999995,-.5,b(-.5)+.12),`#4a3532`),t.tube(`plastik`,g(4.3999999999999995,-.5-.07,b(-.5)+.04),g(h+.35,-.5-.07,b(-.5)+.04),.065,.065,8,`#4a3532`);for(let e of[4.6,h]){let n=g(e,0,5.1),r=g(e,_,y.z(_)),i=g(e,0,6.15),a=[[0,0],[_,1.5],[0,1.0500000000000007]];e===4.6?t.tri(`tynk`,r,n,i,a[1],a[0],a[2],d):t.tri(`tynk`,n,r,i,a[0],a[1],a[2],d)}for(let e of[.2,h-.25])t.tube(`plastik`,m.P(e,-12.18,.08),m.P(e,s+(e>5?6:4.8),.08),.05,.05,8,`#5a3d33`);for(let e of[8,12.4,16.8,21.2]){let n=4.45,r=e=>y.z(e)+.2;t.quad(`plastik`,g(e-.45,3.2399999999999998,r(3.2399999999999998)),g(e+.45,3.2399999999999998,r(3.2399999999999998)),g(e+.45,4.51,r(4.51)),g(e-.45,4.51,r(4.51)),`#4a4f52`),t.quad(`szyba`,g(e-.38,3.3,r(3.3)+.02),g(e+.38,3.3,r(3.3)+.02),g(e+.38,n,r(n)+.02),g(e-.38,n,r(n)+.02))}{let n=g(18.5,7.6,y.top-1.2);t.box(`klinkier`,n[0],n[1],n[2],.6,2,.6,e.theta,`#9a6a56`),t.box(`beton`,n[0],n[1]+2,n[2],.72,.08,.72,e.theta,`#8d8a84`)}v(o(6),5.1,[Z(3.6,1.1,1,1.3,f),Z(9,1.1,1,1.3,f)]),v(o(4),5.1),v(o(7),5.1),v(o(8),5.1),v(o(0),4.199999999999999),v(o(1),3.8),v(o(3),5);{let e=o(2);t.quad(`tynk`,e.P(0,c),e.P(e.L,c),e.P(e.L,-7.2299999999999995),e.P(0,-8.48),d)}t.quad(`blacha`,g(9.4,15.2,3.75),g(-2.2,15.2,3.75),g(-2.2,9.4,5.2),g(9.4,9.4,5.2),p);{let e=o(4);for(let[n,r]of[2,3.4,5].entries()){X(t,e,`plastik`,r-.45,r+.45,-9.78+n%2*.1,-9.129999999999999+n%2*.1,.08,.42,`#e6e7e4`);let i=e.P(r+.1,-9.45+n%2*.1,.42),a=e.P(r+.1,-9.45+n%2*.1,.435);t.tube(`plastik`,i,a,.25,.25,18,`#4b4f52`)}}let x=r.cell(`carr|szyld`,620,176,e=>{e.fillStyle=`#2b2f32`,e.fillRect(0,0,620,176),xy(e,`Carrefour`,250,92,92,`#45b25a`,420,700),xy(e,`express`,535,100,46,`#ffffff`,150,600)}),S=r.cell(`carr|baner`,640,200,e=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,640,200),e.fillStyle=`#cf2a2f`,e.beginPath(),e.moveTo(0,140),e.quadraticCurveTo(320,90,640,150),e.lineTo(640,200),e.lineTo(0,200),e.fill(),e.strokeStyle=`#f2b824`,e.lineWidth=7;for(let t=0;t<12;t++){let n=t*.5236;e.beginPath(),e.moveTo(82+Math.cos(n)*42,72+Math.sin(n)*42),e.lineTo(82+Math.cos(n)*60,72+Math.sin(n)*60),e.stroke()}e.fillStyle=`#f2b824`,e.beginPath(),e.arc(82,72,34,0,7),e.fill(),xy(e,`Przedszkole`,370,42,50,`#cf2a2f`,400,700),xy(e,`SOLANDIA`,380,98,74,`#cf2a2f`,460)});u(m,x,s,6.7,3.5,4.1,1.16,.28,`#2b2f32`),X(t,m,`plastik`,4.9,8.8,-9.66,-9.54,0,.9,`#33383b`),u(m,S,s,19.7,3.4,5.6,1.74,.05,`#efefec`),X(t,m,`plastik`,3.68,4.34,-11.58,-10.33,0,.16,`#2f6fb0`),X(t,m,`swiatlo`,3.8,4.18,-10.879999999999999,-10.559999999999999,.16,.17,`#a9c8da`),X(t,m,`metal`,3.85,4.15,-11.229999999999999,-11.1,.16,.2,`#24282b`),X(t,m,`metal`,2.85,3.4,-11.229999999999999,-10.43,0,.05,`#8d9194`),X(t,m,`plastik`,2.9,3.35,-11.18,-10.479999999999999,.05,.055,`#f3f2ee`),X(t,m,`beton`,5.3,8.4,-12.68,-12.26,0,1.4,`#9b988f`);{let r=l(m,11.9,.55),i=n(r[0],r[1]);t.box(`drewnoL`,r[0],i+.42,-r[1],1.8,.06,.4,e.theta,`#8a5f3c`,!0);for(let n of[-.7,.7]){let r=l(m,11.9+n,.55);t.box(`beton`,r[0],i-.05,-r[1],.12,.48,.38,e.theta,`#a5a29a`)}}{let r=a[6],o=m.d,s=Y([r[0]+o[0]*.15,r[1]+o[1]*.15],[r[0]+o[0]*5,r[1]+o[1]*5]),c=n(r[0],r[1]);for(let e=0;e<9;e++)X(t,s,`plastik`,.05,s.L-.05,c+.08+e*.2,c+.26+e*.2,-.03,.03,`#4a352b`),X(t,Y(l(s,s.L,0),l(s,0,0)),`plastik`,.05,s.L-.05,c+.08+e*.2,c+.26+e*.2,-.03,.03,`#4a352b`);for(let n of[0,s.L]){let r=l(s,n,0);t.box(`metal`,r[0],c-.2,-r[1],.12,2.2,.12,e.theta,`#3a2c24`)}i.line([l(s,0,0),l(s,s.L,0)])}{let e=[486.4,437.6],a=n(e[0],e[1]),o=Y([e[0]-m.d[1]*.75,e[1]-m.d[0]*-.75],[e[0]+m.d[1]*.75,e[1]+m.d[0]*-.75]),s=Y(l(o,o.L,0),l(o,0,0));t.tube(`metal`,[e[0],a-.2,-e[1]],[e[0],a+2.7,-e[1]],.06,.06,10,`#8f9497`);for(let e of[o,s])X(t,e,`plastik`,0,e.L,a+2.7,a+3.3,-.05,.06,`#2b2f32`),r.panel(t,x,e.P(e.L/2,a+3,.066),e.r,1.42,.42);i.circle(e,.07)}}else if(e.id===`way/328491487`){let a=o(1),s=o(0),d=o(2),f=o(3),p=-14.65,m=(e,t,n)=>a.P(e,p+n,-t),h=7.25,g=`#dccac2`,_=`#f2e6ca`,v=`#f2f2ef`,y=`#b3211c`,b=s.L,x=e=>X(t,a,`plastik`,e-.68,e+.68,-10.41,-9.870000000000001,-.12,-.085,`#4f8fc4`);Q(t,a,p,0,a.L,0,h,`tynk`,g,[...[2.55,6.05,9.6,13].map(e=>Z(e,1.5,4.15,2.05,v,2)),{x:2.5,w:1.6,z:.08,h:2.4,rama:`#1f2326`,n:2,d:.2},{x:7.75,w:3.4,z:.02,h:2.8,pelne:y,n:2,m:4,d:.22},{x:12.85,w:1,z:.08,h:2.3,pelne:`#eeeeeb`,d:.16}]);for(let e of[2.55,6.05,9.6,13])x(e);Q(t,s,p,0,b,0,h,`tynk`,_,[{x:1.8,w:2.9,z:.02,h:2.45,pelne:`#22262a`,m:7,d:.45}]),Q(t,d,p,0,d.L,0,h,`tynk`,g,[3,8,13].flatMap(e=>[Z(e,1.4,1.1,1.5,v),Z(e,1.4,4.2,1.6,v)])),Q(t,f,p,0,f.L,0,h,`tynk`,_,[2.4,6,9.6,13.2].flatMap((e,t)=>[Z(e,1.5,4.2,1.7,v),...t===1?[{x:e,w:1.5,z:.1,h:2.2,rama:`#7a4a32`,n:2,d:.18}]:[Z(e,1.5,1.05,1.6,v)]]));for(let[e,n]of[[a,`#b98f88`],[s,`#c9b48f`],[d,`#b98f88`],[f,`#c9b48f`]]){t.quad(`cokol`,e.P(0,c),e.P(e.L,c),e.P(e.L,p),e.P(0,p),n);let r=e===a?[[0,1.7],[3.3,6.05],[9.45,12.35],[13.35,e.L]]:e===s?[[3.25,e.L]]:e===f?[[0,5.25],[6.75,e.L]]:[[0,e.L]];for(let[i,a]of r)X(t,e,`cokol`,i,a,c,-13.9,0,.04,n)}yy(t,m,[0,a.L],[0,b],h,.344,`#8a3a32`,`#7a3327`,_);let S=(e,t,n,i,a)=>r.cell(`puch|${e.join()}`,t,n,r=>{r.fillStyle=i,r.fillRect(0,0,t,n),e.forEach((i,o)=>xy(r,i,t/2,n*(o+.54)/e.length,n/e.length*.72,a,t*.94))});u(a,S([`PRZEDSZKOLE`],460,90,`#2556a4`,`#f4d33a`),p,4.55,6.7,3.2,.62,.07,`#2556a4`),u(a,S([`PUCHATEK`],430,90,`#2556a4`,`#f4d33a`),p,7.85,6.7,3,.62,.07,`#2556a4`);{let e=r.cell(`puch|osp`,420,116,e=>{e.clearRect(0,0,420,116),xy(e,`112  OSP  998`,210,30,46,y,410),xy(e,`KOKOTÓW`,210,86,54,y,410)});r.panel(t,e,a.P(7.75,-11.27,.012),a.r,3.3,.91)}{let e=r.cell(`puch|mis`,200,260,e=>{let t=(t,n,r,i,a=r)=>{e.fillStyle=i,e.beginPath(),e.ellipse(t,n,r,a,0,0,7),e.fill()},n=`#b9793c`,r=`#e9c48c`;e.clearRect(0,0,200,260),t(58,42,24,n),t(142,42,24,n),t(58,42,12,r),t(142,42,12,r),t(60,240,32,n,18),t(140,240,32,n,18),t(100,178,58,n,66),t(100,186,36,r,44),t(38,160,20,n,38),t(162,160,20,n,38),t(100,82,56,n,50),t(100,100,26,r,20),t(78,74,6,`#22180f`),t(122,74,6,`#22180f`),t(100,90,9,`#22180f`,6)});r.panel(t,e,a.P(4.75,-12.9,.012),a.r,1.05,1.36)}X(t,a,`plastik`,12,13.7,-12.030000000000001,-11.93,0,1,`#8d9396`),X(t,a,`metal`,.35,1.2,-13.450000000000001,-12.55,0,.05,`#e4e3de`);for(let e of[11,14.8]){let r=l(a,e,1.5),o=l(a,e,.6),s=n(r[0],r[1]);for(let e of[.45,.95])t.tube(`metal`,[r[0],s+e,-r[1]],[o[0],s+e,-o[1]],.03,.03,8,`#e3b51c`);for(let e of[r,o])t.tube(`metal`,[e[0],s-.1,-e[1]],[e[0],s+.95,-e[1]],.03,.03,8,`#e3b51c`),i.circle(e,.05)}u(s,S([`PRZEDSZKOLE`,`PUCHATEK`],300,90,y,`#ffffff`),p,1.9,2.98,2.5,.75,.07,y),u(s,S([`PUCHATEK `],360,120,`#2b3034`,`#f4e9c8`),p,6.5,6.75,2.5,.83,.08,`#2b3034`),t.tube(`metal`,s.P(4.1,-14.55,.09),s.P(4.1,-7.65,.09),.05,.05,8,`#7a3327`);{let n=m(9.5,b*.45,9.45);t.box(`klinkier`,n[0],n[1],n[2],.6,2,.6,e.theta,`#96604c`),t.box(`beton`,n[0],n[1]+2,n[2],.72,.08,.72,e.theta,`#8d8a84`)}}else if(e.id===`way/863343736`){let e=7.42,r=`#f0efea`,s=`#fafaf8`,u=[`#8fc47c`,`#f2d163`,`#efa05c`],d=[.6,3.75,6.9],f=a.length,p=(n,r,i,a)=>{let o=d[a],s=r-i/2,c=r+i/2,l=u[a],f=(r,i,a,o)=>X(t,n,`tynk`,r,i,e+a,e+o,0,.035,l);f(s-.32,s,o-.3,o+1.95),f(c,c+.32,o-.3,o+1.95),f(s,c,o-.3,o),f(s,c,o+1.65,o+1.95)},m=(n,i,a=[],o=()=>!1)=>{let c=[...a];for(let[e,t]of i)for(let r of[0,1,2])o(e,r)||(c.push(Z(e,t,d[r],1.65,s,t>1.6?3:2)),p(n,e,t,r));Q(t,n,e,0,n.L,0,9.2,`tynk`,r,c)},h=o(5,8);m(h,[[1.1,1.1],[3.2,1.2],[5.7,1.3],[8.5,2.5],[11.25,1.2]],[{x:5.7,w:1.3,z:.03,h:2.25,rama:`#e9e9e6`,n:2,d:.2}],(e,t)=>e===5.7&&t===0);for(let[n,r,i,a]of[[4.550000000000001,5.05,0,2.95],[6.3500000000000005,6.85,0,2.95],[5.05,6.3500000000000005,2.28,2.95]])X(t,h,`tynk`,n,r,e+i,e+a,0,.16,`#ec8a3c`);X(t,h,`plastik`,7.050000000000001,7.550000000000001,8.82,9.17,0,.03,`#b3211c`);for(let e=0;e<9;e++){let n=.35+e/9*2.44,r=.35+(e+1)/9*2.44,i=(e,t)=>h.P(5.7-Math.cos(e)*1.45,9.870000000000001+Math.sin(e)*.75,t),a=[i(n,1.5),i(r,1.5),i(r,0),i(n,0)];t.quad(`przezr`,a[0],a[1],a[2],a[3],`#b9d3dc`),t.quad(`przezr`,a[1],a[0],a[3],a[2],`#b9d3dc`),t.tube(`metal`,i(n,1.5),i(r,1.5),.025,.025,7,`#d4d6d5`)}for(let n of[-1,1])t.tube(`metal`,h.P(5.7+n*1.36,e,1.45),h.P(5.7+n*1.36,10.120000000000001,1.45),.035,.035,9,`#d4d6d5`);X(t,h,`beton`,4.1,7.300000000000001,6.92,7.45,0,1.7,`#a9a69e`);for(let n=0;n<f;n++){let i=o(n);if(t.quad(`cokol`,i.P(0,c),i.P(i.L,c),i.P(i.L,7.77,.02),i.P(0,7.77,.02),`#9f9b92`),X(t,i,`plastik`,-.05,i.L+.05,16.57,16.97,-.1,.12,`#4f9a58`),n>=5&&n<8)continue;if(n>=8&&n<13){Q(t,i,e,0,i.L,0,9.2,`tynk`,r,i.L>.6?[1,2].map(e=>Z(i.L/2,i.L-.16,d[e],1.65,s,1)):[]);for(let n of[1,2])for(let r of[-.3,1.65])X(t,i,`tynk`,0,i.L,e+d[n]+r,e+d[n]+r+.3,0,.035,u[n]);continue}let a=i.L>3?Math.floor(i.L/3.1):0;m(i,[...Array(a)].map((e,t)=>[(t+.5)/a*i.L,1.6]))}let g=a.reduce((e,t)=>e+t[0],0)/f,_=a.reduce((e,t)=>e+t[1],0)/f,v=[g,16.95,-_];a.forEach((e,n)=>{let r=a[(n+1)%f];t.tri(`beton`,v,[e[0],16.95,-e[1]],[r[0],16.95,-r[1]],[0,0],[e[0]-g,e[1]-_],[r[0]-g,r[1]-_],`#9c9d9a`)});{let e=[-744,-1763.5],r=n(e[0],e[1]);t.kula(`plastik`,[e[0],r+.85,-e[1]],[1.1,1.15,1.1],`#cf2f2f`,20,12);for(let n=0;n<7;n++){let i=n*.8976;t.tri(`plastik`,[e[0],r+2.12,-e[1]],[e[0]+Math.cos(i)*1.05,r+1.75,-e[1]+Math.sin(i)*1.05],[e[0]+Math.cos(i-.5)*.45,r+2,-e[1]+Math.sin(i-.5)*.45],[0,0],[1,0],[0,1],`#4a9a3f`)}t.tube(`plastik`,[e[0],r+1.95,-e[1]],[e[0],r+2.3,-e[1]],.08,.05,8,`#4a9a3f`);let a=l(h,-5,0),o=Math.atan2(a[1]-e[1],a[0]-e[0]);t.box(`plastik`,e[0]+Math.cos(o)*.95,r,-(e[1]+Math.sin(o)*.95),.35,1,.6,o,`#3a2a22`),i.circle(e,1)}}else if(e.id===`way/1272082097`){let e=`#dcd9d0`,n=`#4a4f53`,r=`#e88a3c`,i=o(2);Q(t,i,15.85,0,i.L,0,7.3,`tynk`,e,[Z(1.85,3,1.1,2.2,n,3),Z(1.85,3,5,1.45,n,3),{x:10,w:2.6,z:.05,h:2.6,rama:n,n:3,d:.5},Z(14.6,3.2,1.1,2.1,n,3),Z(14.5,3,5,1.45,n,3),Z(19.2,1.5,1.1,2,n,1),Z(19.2,1.5,5,1.45,n,1),Z(6,2.4,5,1.45,n,2),Z(10,2.4,5,1.45,n,2)]),X(t,i,`tynk`,.35,3.35,19.2,20.8,0,.05,r),X(t,i,`tynk`,13,16,19.2,20.8,0,.05,r),X(t,i,`plastik`,8.3,11.7,18.65,18.8,0,1.3,n);for(let r of[0,1,3]){let i=o(r),a=Math.floor(i.L/3.6);Q(t,i,15.85,0,i.L,0,7.3,`tynk`,e,[...Array(a)].flatMap((e,t)=>[1.1,5].map(e=>Z((t+.5)/a*i.L,2,e,e<2?1.7:1.45,n,2))))}for(let e=0;e<4;e++){let r=o(e);t.quad(`cokol`,r.P(0,c),r.P(r.L,c),r.P(r.L,16.25,.02),r.P(0,16.25,.02),`#7d7f80`),X(t,r,`plastik`,-.1,r.L+.1,23.15-.12,23.47,-.1,.1,n)}let s=e=>[a[e][0],23.45,-a[e][1]];t.quad(`beton`,s(0),s(1),s(2),s(3),`#8f9294`)}}function wy(e,t,n,r,i){if(e.id!==`way/969306452`)return;let a=(e,t)=>[e[0],t,-e[1]],o=[1098.9,403.9],s=(e,t,n)=>[o[0]+Math.sin(e)*t,-23.02+n,-(o[1]+Math.cos(e)*t)];t.tube(`tynk`,a(o,-23.52),a(o,-16.02),2.5,2.5,40,`#a9cbdd`,!1),t.tube(`cokol`,a(o,-23.52),a(o,-22.669999999999998),2.53,2.53,40,`#b9b4aa`,!1),t.tube(`tynk`,a(o,-18.47),a(o,-18.27),2.56,2.56,40,`#f4f3ee`),t.tube(`dachowka`,a(o,-16.14),a(o,-13.12),2.95,.04,40,`#6a4a3a`,!1),t.tube(`drewnoL`,a(o,-16.22),a(o,-16.14),2.9,2.95,40,`#4c3a30`),t.tube(`metal`,a(o,-16.02+2.8),a(o,-12.42),.03,.015,8,`#4c3a30`);for(let e of[232,280,328]){let n=e*Math.PI/180,r=a([o[0]+Math.sin(n)*2.38,o[1]+Math.cos(n)*2.38],-17.27),i=a([o[0]+Math.sin(n)*2.57,o[1]+Math.cos(n)*2.57],-17.27),c=a([o[0]+Math.sin(n)*2.575,o[1]+Math.cos(n)*2.575],-17.27),l=a([o[0]+Math.sin(n)*2.585,o[1]+Math.cos(n)*2.585],-17.27);t.tube(`plastik`,r,i,.6,.58,28,`#f4f4f2`),t.tube(`autoszyba`,c,l,.47,.47,28,`#ffffff`);for(let e=-2;e<2;e++){let r=n+e*.24/2,i=n+(e+1)*.24/2,a=(e,n,a,o,c,l=r,u=i)=>t.quad(o,s(u,2.5+a,e),s(l,2.5+a,e),s(l,2.5+a,n),s(u,2.5+a,n),c);a(1,3.6,.03,`szyba`,`#ffffff`),a(.92,1,.045,`plastik`,`#f4f4f2`),a(3.6,3.7,.045,`plastik`,`#f4f4f2`),a(2.7,2.77,.045,`plastik`,`#f4f4f2`),e%2==0&&a(1,3.6,.045,`plastik`,`#f4f4f2`,r-.012,r+.012),e===1&&a(1,3.6,.045,`plastik`,`#f4f4f2`,i-.024,i)}}i.circle(o,2.5);let c=Y([1100.7,402.6],[1105.3,395.2]),l=(e,t)=>{let n=c.P(e,0,t);return[n[0],-n[2]]},u=Math.atan2(c.d[1],c.d[0]);for(let e of[3,7.3]){let n=l(e,1.75);t.box(`kamienie`,n[0],-23.32,-n[1],.55,3.2,.55,u,`#cbb99c`),t.box(`beton`,n[0],-20.12,-n[1],.68,.1,.68,u,`#b9b2a4`),i.circle(n,.3)}X(t,c,`drewnoL`,2.6,7.7,-20.02,-19.8,0,2.1,`#6a4a3a`);for(let[e,n,r]of[[2.4,7.9,`#6a4a3a`]])t.quad(`dachowka`,c.P(e,-19.8,2.3),c.P(n,-19.8,2.3),c.P(n,-18.92,0),c.P(e,-18.92,0),r),t.tri(`drewnoL`,c.P(n,-19.8,2.3),c.P(n,-19.8,0),c.P(n,-18.92,0),[0,0],[1,0],[1,1],`#5a3f32`),t.tri(`drewnoL`,c.P(e,-19.8,0),c.P(e,-19.8,2.3),c.P(e,-18.92,0),[0,0],[1,0],[0,1],`#5a3f32`);let d=r.cell(`alladyn|szyld`,560,130,e=>{e.fillStyle=`#f7f3e4`,e.fillRect(0,0,560,130),e.strokeStyle=`#4f8fc4`,e.lineWidth=8,e.strokeRect(4,4,552,122),xy(e,`przedszkole`,280,27,30,`#4a5560`,300,700);let t=[`#d8342b`,`#f08a24`,`#e0b21f`,`#5a9e3a`,`#2f77c0`,`#7d4fa0`,`#d8508a`];[...`Alladyn`].forEach((n,r)=>xy(e,n,86+r*65,82,86,t[r]))});X(t,c,`plastik`,3.1,7.2,-19.97,-19,2.1,2.2,`#f7f3e4`),r.panel(t,d,c.P(5.15,-19.485,2.21),c.r,4.05,.93),X(t,c,`drewnoL`,3.9,5.55,-22.97,-20.77,0,.09,`#7a4e30`);for(let e of[4.1,4.8])X(t,c,`drewnoL`,e,e+.55,-22.72,-21.919999999999998,.09,.12,`#6a4128`);for(let e of[4.15,4.85])t.quad(`szyba`,c.P(e,-21.72,.1),c.P(e+.45,-21.72,.1),c.P(e+.45,-20.97,.1),c.P(e,-20.97,.1));X(t,c,`beton`,2.5,7.8,-23.419999999999998,-22.98,0,2.3,`#b3aea2`);let f=e=>n(e[0],e[1]),p=(e,r,i,a)=>{for(let o=e;o<i;o+=2)for(let e=r;e<a;e+=2){let r=Math.min(i,o+2),s=Math.min(a,e+2),c=(e,t)=>[e,n(e,t)+.035,-t];t.quad(`tynk`,c(o,e),c(r,e),c(r,s),c(o,s),`#d8c08c`)}};p(1124,380,1137,391),p(1139,408,1149,417);{let e=[1116,377],n=f(e),r=[`#c8342e`,`#f0e6cc`,`#e8b93a`,`#f0e6cc`],a=(t,r,i)=>[e[0]+Math.cos(t*Math.PI/4)*r,n+i,-(e[1]+Math.sin(t*Math.PI/4)*r)];for(let e=0;e<8;e++){t.tube(`drewnoL`,a(e,4.6,-.2),a(e,4.6,2.6),.08,.08,9,`#8a5f3c`);let n=a(e,5.05,2.45),o=a(e+1,5.05,2.45);for(let i=0;i<4;i++){let s=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],c=a(0,0,5.4),l=i/4,u=(i+1)/4,d=(e,t)=>{let n=s(e,c,t);return n[1]-=Math.sin(t*Math.PI)*.45,n},f=r[(e+i)%4],p=d(n,l),m=d(o,l),h=d(o,u),g=d(n,u);t.quad(`mat`,p,m,h,g,f),t.quad(`mat`,m,p,g,h,f)}t.quad(`mat`,a(e,5.05,2.1),a(e+1,5.05,2.1),o,n,r[e%4]),t.quad(`mat`,a(e+1,5.05,2.1),a(e,5.05,2.1),n,o,r[e%4]),e>0&&e<4&&(t.quad(`mat`,a(e,4.6,0),a(e+1,4.6,0),a(e+1,4.6,2.5),a(e,4.6,2.5),`#3f7fb8`),t.quad(`mat`,a(e+1,4.6,0),a(e,4.6,0),a(e,4.6,2.5),a(e+1,4.6,2.5),`#3f7fb8`));let s=a(e,4.6,0);i.circle([s[0],-s[2]],.1)}t.tube(`metal`,a(0,0,5.3),a(0,0,5.9),.03,.02,8,`#c8342e`)}let m=(e,n,r,a)=>{let o=f(e),s=Math.cos(a),c=Math.sin(a),l=(t,n,r)=>[e[0]+t*s-n*c,o+r,-(e[1]+t*c+n*s)];for(let e of[-.75,.75])for(let n of[-.75,.75])t.tube(`metal`,l(e,n,-.2),l(e,n,3.3),.05,.05,9,`#2f77c0`);let u=(e,n,r,i,o,s,c,u)=>{let d=l(e,n,r);t.box(c,d[0],d[1],d[2],i,o,s,a,u,!0)};u(0,0,1.6,1.6,.08,1.6,`drewnoL`,`#a9794a`);for(let e of[-.75,.75])u(0,e,1.75,1.4,.65,.04,`plastik`,e<0?`#e8b93a`:`#5a9e3a`);let d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>l(e,t,3.2)),p=l(0,0,4.4);d.forEach((e,r)=>{let i=d[(r+1)%4];t.tri(`plastik`,e,i,p,[0,0],[1,0],[.5,1],n),t.tri(`plastik`,i,e,p,[0,0],[1,0],[.5,1],`#8a8378`)});let m=l(.8,0,1.75);for(let e=1;e<=16;e++){let n=e/16*7.2,i=l(2-Math.cos(n)*.95,Math.sin(n)*.95,1.75-e/16*1.45);t.tube(`plastik`,m,i,.36,.36,12,r,!1),m=i}t.tube(`metal`,l(2,0,-.1),l(2,0,2.4),.05,.05,9,`#8f9497`);for(let e=.3;e<1.6;e+=.3)t.tube(`metal`,l(-1-(1.6-e)*.3,-.35,e),l(-1-(1.6-e)*.3,.35,e),.025,.025,7,`#8f9497`);for(let e of[-.35,.35])t.tube(`metal`,l(-1.5,e,0),l(-.8,e,2.3),.025,.025,7,`#8f9497`);i.circle(e,1.1)};m([1129,385],`#e8752c`,`#c8302b`,.5),m([1133.5,388],`#e8752c`,`#c8302b`,3.4),m([1143,412],`#e39ab4`,`#7d4fa0`,1.2);{let e=[[[1137,396],3.6],[[1144,398],2.7],[[1142.5,405],3.6],[[1135.5,403],2.7]],n=e.map(([e,t])=>a(e,f(e)+t)),r=(e,t)=>{let r=e/8,i=t/8,a=[0,1,2].map(e=>n[0][e]*(1-r)*(1-i)+n[1][e]*r*(1-i)+n[2][e]*r*i+n[3][e]*(1-r)*i);return a[1]-=Math.sin(r*Math.PI)*Math.sin(i*Math.PI)*.25,a};for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.quad(`mat`,r(e,n),r(e+1,n),r(e+1,n+1),r(e,n+1),`#d9c9a4`),t.quad(`mat`,r(e+1,n),r(e,n),r(e,n+1),r(e+1,n+1),`#d9c9a4`);for(let[n,r]of e)t.tube(`metal`,a(n,f(n)-.2),a(n,f(n)+r),.055,.05,10,`#8f9497`),i.circle(n,.08)}{let e=[1121,391],n=f(e);t.box(`deski`,e[0],n,-e[1],2.2,1.5,1.8,.4,`#d9a85a`),t.box(`plastik`,e[0],n+.05,-e[1],.6,1.05,1.86,.4,`#7a4e30`);let r=(t,r,i)=>[e[0]+t*Math.cos(.4)-r*Math.sin(.4),n+i,-(e[1]+t*Math.sin(.4)+r*Math.cos(.4))];for(let e of[-1,1]){let n=[r(-1.3,e*1.15,1.4),r(1.3,e*1.15,1.4),r(1.3,0,2.3),r(-1.3,0,2.3)];t.quad(`blacha`,n[0],n[1],n[2],n[3],`#b8402f`),t.quad(`blacha`,n[1],n[0],n[3],n[2],`#b8402f`)}for(let e of[-1.1,1.1])t.tri(`deski`,r(e,-.9,1.5),r(e,.9,1.5),r(e,0,2.2),[0,0],[1.8,0],[.9,.7],`#d9a85a`),t.tri(`deski`,r(e,.9,1.5),r(e,-.9,1.5),r(e,0,2.2),[1.8,0],[0,0],[.9,.7],`#d9a85a`);i.circle(e,1.3)}}var Ty=new Set([cy,sy]);function Ey(e,t,n,r){let i=e.ring,a=i.length,o=i.reduce((e,t)=>e+t[0],0)/a,s=i.reduce((e,t)=>e+t[1],0)/a,c=Math.cos(e.theta),l=Math.sin(e.theta),u=i.map(e=>n(e[0],e[1])),d=Math.min(...u)-.6,f=(e,t)=>[o+e*c-t*l,s+e*l+t*c],p=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],m=Math.max(...u),h=(e,t,n)=>{let r=f(e,t);return[r[0],m+n,-r[1]]},g=(e,t,n,r)=>{let i=p(t,e),a=p(n,e),o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]],s=[r[0]*c-r[1]*l,r[2],-(r[0]*l+r[1]*c)];return o[0]*s[0]+o[1]*s[1]+o[2]*s[2]>0},_=(e,n,r,i,a,o,s)=>{g(n,r,i,s)?t.quad(e,n,r,i,a,o):t.quad(e,r,n,a,i,o)},v=(e,n,r,i,a,o)=>{let s=Math.hypot(...p(r,n)),c=p(i,n),l=p(r,n),u=(c[0]*l[0]+c[1]*l[1]+c[2]*l[2])/s,d=Math.sqrt(Math.max(0,c[0]**2+c[1]**2+c[2]**2-u*u));g(n,r,i,o)?t.tri(e,n,r,i,[0,0],[s,0],[u,d],a):t.tri(e,r,n,i,[s,0],[0,0],[u,d],a)},y=(n,r,i,a,o,s,c,l)=>{let u=h((r+i)/2,(a+o)/2,s);t.box(n,u[0],u[1],u[2],i-r,c-s,o-a,e.theta,l,!0)},b=(e,t,n,r,i,a,o,s)=>{let c=Math.hypot(i[0]-r[0],i[1]-r[1]),l=-(i[1]-r[1])/c*(a/2),u=(i[0]-r[0])/c*(a/2),d=[[r[0]+l,r[1]+u],[i[0]+l,i[1]+u],[i[0]-l,i[1]-u],[r[0]-l,r[1]-u]].map(e=>[h(t,e[0],e[1]),h(t+n*o,e[0],e[1])]);_(e,d[0][1],d[1][1],d[2][1],d[3][1],s,[n,0,0]),_(e,d[0][0],d[1][0],d[1][1],d[0][1],s,[0,l,u]),_(e,d[3][0],d[2][0],d[2][1],d[3][1],s,[0,-l,-u])},x=(e,t,n,r)=>Y(f(e,t),f(n,r)),S=(e,t,n,r,i,a,o,s=!1)=>{y(a,e-i,e+i,t-i,t+i,n,n+r,o),s?y(a,e-r*.3,e+r*.3,t-i,t+i,n+r*.6,n+r*.6+i*2,o):y(a,e-i,e+i,t-r*.3,t+r*.3,n+r*.6,n+r*.6+i*2,o)},C=(e,n)=>{for(let r=0;r<e.length;r++){let i=e[r];t.tube(`metal`,i,[i[0],i[1]+.95,i[2]],.022,.022,6,n);let a=e[r+1];if(a)for(let e of[.5,.95])t.tube(`metal`,[i[0],i[1]+e,i[2]],[a[0],a[1]+e,a[2]],.02,.02,6,n)}};if(e.id===`way/203696347`){let i=`#a3a5a4`,a=`#8f9291`,o=`#dcdcd6`,s=`#6e6b69`,f=`#b9c2c7`,g=6.25,w=1.15;m=Math.max(...u)-.1;let T=d-m;for(let[e,n,r,a,c,l]of[[-5.9,10,-21.3,10,8,1],[2,8.7,-5.9,8.7,0,0],[10,9.6,2,9.6,3,1],[-21.3,-9.8,-5.9,-9.8,8,1],[-5.9,-8.5,2,-8.5,0,0],[2,-9.8,10,-9.8,3,1]]){let u=x(e,n,r,a),f=Math.round(u.L/1.42),p=u.L/f,h=[];if(c)for(let t=0;t<c;t++){let n=r<e?c===3?t+1:t+f-c-1:c===3?f-2-t:f-c-t;h.push({x:(Math.max(0,Math.min(f-1,n))+.5)*p,w:.86,z:2.6,h:3.3,rama:`#e6e8ea`,n:1,m:3,d:.16,szklo:`#9fc3ea`})}Q(t,u,m,0,u.L,w,g,`tynk`,i,h),X(t,u,`cokol`,-.1,u.L+.1,d,m+w,0,.12,s);for(let e=+!l;e<=f-+!l;e++){let n=Math.max(.18,Math.min(u.L-.18,e*p));X(t,u,`tynk`,n-.18,n+.18,m+w,m+g,0,.34,o)}}for(let[e,n,r,a]of[[-5.9,8.7,-5.9,10],[2,9.6,2,8.7],[-5.9,-9.8,-5.9,-8.5],[2,-8.5,2,-9.8]]){let o=x(e,n,r,a);Q(t,o,m,0,o.L,T,g,`tynk`,i)}for(let e of[[-9.8,-3.7],[3.6,9.5]]){let n=x(10,e[0],10,e[1]);Q(t,n,m,0,n.L,w,g,`tynk`,i),X(t,n,`cokol`,0,n.L,d,m+w,0,.12,s);for(let e=0;e<=4;e++){let r=Math.max(.18,Math.min(n.L-.18,e*n.L/4));X(t,n,`tynk`,r-.18,r+.18,m+w,m+g,0,.34,o)}}{let e=x(8.7,-3.7,8.7,3.6);Q(t,e,m,0,e.L,T,g,`tynk`,i);for(let e of[-3.7,3.6]){let n=e<0?x(10,e,8.7,e):x(8.7,e,10,e);Q(t,n,m,0,n.L,T,g,`tynk`,i)}}let E=x(-21.3,10,-21.3,-9.8),D=7.05,O=12.75;Q(t,E,m,0,D,w,g,`tynk`,i),Q(t,E,m,O,E.L,w,g,`tynk`,i),X(t,E,`cokol`,-.1,D,d,m+w,0,.12,s),X(t,E,`cokol`,O,E.L+.1,d,m+w,0,.12,s);for(let[e,n]of[[.18,6.87],[12.93,E.L-.18]])for(let r=0;r<5;r++){let i=e+(n-e)*r/4;X(t,E,`tynk`,i-.18,i+.18,m+w,m+g,0,.34,o)}let k=(e,t,n)=>E.P(e,m+t,n);t.quad(`tynk`,k(D,w,0),k(D,w,-1.7),k(D,g,-1.7),k(D,g,0),a),t.quad(`tynk`,k(O,w,-1.7),k(O,w,0),k(O,g,0),k(O,g,-1.7),a),t.quad(`beton`,k(D,w,0),k(O,w,0),k(O,w,-1.7),k(D,w,-1.7),`#a9a69f`),t.quad(`tynk`,k(D,6.23,-1.7),k(O,6.23,-1.7),k(O,6.23,0),k(D,6.23,0),`#c6c6c1`),Q(t,E,m,D,O,w,g,`tynk`,a,[],-1.7);for(let e=0;e<4;e++){let n=7.5+e*1.2,r=m+w+.02;X(t,E,`drewnoL`,n+.015,n+1.185,r,m+5.1,-1.7,-1.7+.08,`#8a4f28`);for(let e=0;e<4;e++)X(t,E,`drewnoL`,n+.14,n+1.06,r+.16+e*.96,r+.98+e*.96,-1.7+.08,-1.585,e%2?`#9a5a2e`:`#93542b`);t.tube(`metal`,k(n+(e%2?.12:1.06),2.1,-1.53),k(n+(e%2?.12:1.06),2.6,-1.53),.02,.02,6,`#d5d2c8`)}y(`tynk`,-22.75,-5.7,-10.55,10.6,g,6.9,o),y(`tynk`,-5.9,2,-9,9.2,g,6.9,o),y(`tynk`,1.8,10.9,-10.4,10.4,g,6.9,o);let A=16.1/7.6;for(let e of[-1,1])_(`blacha`,h(-22.9,e*7.72,6.800000000000001),h(10.85,e*7.72,6.800000000000001),h(10.85,0,23.15),h(-22.9,0,23.15),f,[0,e*A,1]);t.tube(`blacha`,h(-22.9,0,23.14),h(10.85,0,23.14),.12,.12,8,f);for(let e of[-1,1]){let t=e<0?-22.65:10.6,n=15.05/A-1.75,r=2*n/6;v(`tynk`,h(t,-7.6,6.9),h(t,7.6,6.9),h(t,0,23),a,[e,0,0]);for(let n of[-1,1])b(`tynk`,t,e,[n*7.05,6.9],[0,23-.55*A],1.15,.4,o);b(`tynk`,t,e,[-7.25,7.32],[7.25,7.32],.84,.42,o);for(let i of[-1,1])for(let a=0;a<6;a++){let s=i*(-5.354347826086956+a*r),c=(n*2-a*r)/2;b(`tynk`,t,e,[s,7.95],[s+i*c,7.95+c*A],.34,.26,o)}if(e<0)for(let e=-1;e<=1;e++){let n=13.621381578947368,i=r/2-.08;_(`szyba`,h(t-.03,e*r-i,n),h(t-.03,e*r,n-i*A),h(t-.03,e*r+i,n),h(t-.03,e*r,15.342368421052631),`#3f78b8`,[-1,0,0])}S(t,0,22.9,1.55,.13,`beton`,`#b5b3ac`)}for(let e of[1,-1])for(let[t,n,r,a,s]of[[-21.55,-5.9,-22.5,16.1,15],[10.1,2,10.7,16.1,14.7]]){let u=e>0?10.35:-10.25,d=Math.sign(t-n),f=e*(23-s+.1)/A,m=e*7.6,g=h(t,u,a),v=h(r,u,6.9),y=h(n,u,s),b=h(n,u,6.9),x=h(t,f,a-.75),S=h(n,f,s-.35),C=h(r,m,6.9),w=h(n,m,6.9);_(`tynk`,b,v,g,y,i,[0,e,0]),_(`tynk`,v,C,x,g,i,[d,0,0]),_(`tynk`,w,b,y,S,i,[-d,0,0]),_(`blacha`,g,y,S,x,`#8d9497`,[0,0,1]);let T=(e,t,n,r,i,a=.42,s=.24)=>{let u=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],d=Math.hypot(...p(n,e)),f=Math.hypot(...p(r,t)),m=h(i[0],i[1],0),g=h(0,0,0),v=e=>[e[0]+(m[0]-g[0])*s,e[1],e[2]+(m[2]-g[2])*s],y=u(e,n,a/d),b=u(t,r,a/f);_(`tynk`,v(e),v(t),v(b),v(y),o,i);let x=p(e,y);_(`tynk`,e,t,v(t),v(e),o,[x[0]*c-x[2]*l,-x[0]*l-x[2]*c,x[1]]),_(`tynk`,y,b,v(b),v(y),o,[-x[0]*c+x[2]*l,x[0]*l+x[2]*c,-x[1]])};T(v,g,b,y,[0,e,0],.5),T(b,y,v,g,[0,e,0],.6),T(g,y,v,b,[0,e,0],.38),T(v,g,C,x,[d,0,0],.5),T(g,x,v,C,[d,0,0],.38)}for(let e of[1,-1]){let n=e>0?8.75:-8.55,r=e>0?x(2,n,-5.9,n):x(-5.9,n,2,n),s=1.2999999999999998,c=1.4500000000000002;Q(t,r,m,0,r.L,6.9,15.6,`tynk`,a,[{x:3.95,w:5.199999999999999,z:7.1,h:5.800000000000001,rama:`#e8e9e6`,n:4,m:4,d:.32,szklo:`#8fb2dc`}]),X(t,r,`tynk`,0,r.L,m+14.05,m+14.12,0,.05,i),X(t,r,`tynk`,-.02,r.L+.02,m+15.5,m+15.72,-.05,.12,o);let l=(e,n,i,a)=>{let o=Math.hypot(i-e,a-n),s=-(a-n)/o*.09,c=(i-e)/o*.09,l=(e,t,n)=>r.P(e,m+t,n),u=-.27,d=-.12;t.quad(`tynk`,l(e-s,n-c,d),l(i-s,a-c,d),l(i+s,a+c,d),l(e+s,n+c,d),`#eceeec`),t.quad(`tynk`,l(e+s,n+c,d),l(i+s,a+c,d),l(i+s,a+c,u),l(e+s,n+c,u),`#eceeec`),t.quad(`tynk`,l(e-s,n-c,u),l(i-s,a-c,u),l(i-s,a-c,d),l(e-s,n-c,d),`#eceeec`)};for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=1.35+e*s,r=7.1+t*c;l(n+.08,r+(t%2?0:c),n+s/2,r+(t%2?c:0)),l(n+s/2,r+(t%2?c:0),n+s-.08,r+(t%2?0:c))}let u=e*7.4/A;_(`blacha`,h(-5.9,n,15.6),h(2,n,15.6),h(2,u,15.6),h(-5.9,u,15.6),`#8d9497`,[0,0,1])}let j=`#6d9183`,M=(e,n,r,i,a,o=8)=>t.tube(`blacha`,h(-2,0,e),h(-2,0,n),r,i,o,a);M(20.4,26,1.5,1.05,j),M(26,27.7,1.05,2.35,`#44605a`),M(27.7,28,2.45,2.45,j),M(28,30.1,1.75,1.75,`#33443f`),M(30.1,30.35,2.3,2.3,j),M(30.35,31.3,2.1,.75,j),M(31.3,37.6,.7,.05,j),S(-2,0,37.4,2.5,.05,`metal`,`#3c4a45`);for(let n=0;n<8;n++){let r=(n+.5)*Math.PI/4,i=Math.cos(r),a=Math.sin(r),o=(e,t)=>h(-2+i*e,a*e,t);if(t.tube(`blacha`,o(2.2,28),o(2.2,30.1),.13,.13,6,j),n%2==0){let n=o(2.62,28.2);t.box(`plastik`,n[0],n[1],n[2],.16,1.9,.34,e.theta+r,`#aeb6b3`,!0),t.tube(`metal`,o(2.35,28.6),o(2.62,28.6),.03,.03,5,`#6e7a76`)}}let N=Math.min(...[2,9.9,17].map(e=>{let t=E.P(e,0,4.6);return n(t[0],-t[2])}))-m,P=(w-N)/7,F=`#b3b0a8`;X(t,E,`beton`,5.300000000000001,14.5,d,m+w,0,1.75,F);for(let e=1;e<7;e++)X(t,E,`beton`,5.300000000000001-e*.12,14.5+e*.12,d,m+w-e*P,0,1.75+e*.36,e%2?`#aaa79f`:F);for(let e of[7.2,12.600000000000001])C([0,3,6].map(t=>k(e,w-t*P,1.6+t*.36)),`#c3c6c7`);{let e=14.5,n=E.L+.4,r=(e,t,n)=>k(e,n,t),i=N+.05;t.quad(`beton`,r(e,1.7,w),r(n,1.7,i+.35),r(n,.3,i+.35),r(e,.3,w),`#a9a69f`),t.quad(`cokol`,r(e,1.7,T),r(n,1.7,T),r(n,1.7,i+.35),r(e,1.7,w),s),t.quad(`cokol`,r(n,1.7,T),r(n,.3,T),r(n,.3,i+.35),r(n,1.7,i+.35),s),C([0,.5,1].map(t=>r(e+(n-e)*t,1.6,w+(i+.35-w)*t)),`#c3c6c7`)}(function(e,t,n){let r=[[1182.4,238.9],[1187.2,240],[1186.2,244.2],[1181.4,243.1]],i=Math.max(...r.map(e=>t(e[0],e[1])))+.05,a=r.map((e,t)=>Y(e,r[(t+1)%4])),o=a[0].L,s=a[1].L,c=`#b7b5ae`,l=`#6f4a36`,u=(e,t,n)=>a[0].P(e,i+t,-n);Q(e,a[0],i,0,o,-.6,2.8,`tynk`,c,[{x:o/2,w:o-.7,z:1,h:1.3,rama:`#d7d8d4`,n:4,m:1,d:.1,szklo:`#dfe6e2`}]),Q(e,a[2],i,0,o,-.6,2.8,`tynk`,c);for(let t of[1,3])Q(e,a[t],i,0,s,-.6,2.8,`tynk`,c),e.tri(`tynk`,a[t].P(0,i+2.8),a[t].P(s,i+2.8),a[t].P(s/2,i+6.2),[0,0],[s,0],[s/2,3.4000000000000004],c);let d=2.8-.45*(3.4000000000000004/(s/2));for(let t of[0,1]){let n=t?s+.45:-.45,r=u(-.35,d+.08,n),i=u(o+.35,d+.08,n),a=u(o+.35,6.28,s/2),c=u(-.35,6.28,s/2),f=e=>[e[0],e[1]-.09,e[2]];t?(e.quad(`blacha`,i,r,c,a,l),e.quad(`drewnoL`,f(r),f(i),f(a),f(c),`#8a7560`)):(e.quad(`blacha`,r,i,a,c,l),e.quad(`drewnoL`,f(i),f(r),f(c),f(a),`#8a7560`))}e.tube(`blacha`,u(-.35,6.3,s/2),u(o+.35,6.3,s/2),.09,.09,7,l),n.poly([...r,r[0]])})(t,n,r),function(e,t,n){let r=.3226,i=t(1229.5,255.5),a=(e,t,n)=>[1229.5+e*Math.cos(r)-t*Math.sin(r),i+n,-(255.5+e*Math.sin(r)+t*Math.cos(r))],o=`#4a3a30`,s=`#a9b0b3`,c=[[-1,-1],[1,-1],[1,1],[-1,1]],l=e=>1.75-e*.06;for(let[t,r]of c){e.tube(`drewnoL`,a(t*l(0),r*l(0),-.3),a(t*l(10),r*l(10),10),.14,.12,8,o);let i=a(t*l(0),r*l(0),0);n.circle([i[0],-i[2]],.16)}for(let t=0;t<4;t++){let[n,r]=c[t],[i,s]=c[(t+1)%4];for(let t of[3.2,6.4,8.2,9.9])e.tube(`drewnoL`,a(n*l(t),r*l(t),t),a(i*l(t),s*l(t),t),.08,.08,6,o);for(let[t,c]of[[.4,3.2],[3.2,6.4]])e.tube(`drewnoL`,a(n*l(t),r*l(t),t),a(i*l(c),s*l(c),c),.05,.05,6,o),e.tube(`drewnoL`,a(i*l(t),s*l(t),t),a(n*l(c),r*l(c),c),.05,.05,6,o)}e.tube(`metal`,a(0,0,8),a(0,0,8.75),.42,.2,16,`#6b5a32`),e.tube(`metal`,a(0,0,8.75),a(0,0,9.9),.04,.04,6,o);for(let t of[-1,1]){let n=a(-1.9,t*1.85,9.9),r=a(1.9,t*1.85,9.9),i=a(1.9,0,13),c=a(-1.9,0,13);t<0?(e.quad(`blacha`,n,r,i,c,s),e.quad(`drewnoL`,r,n,c,i,o)):(e.quad(`blacha`,r,n,c,i,s),e.quad(`drewnoL`,n,r,i,c,o));let l=t*1.85,u=a(l,-1.8,9.95),d=a(l,1.8,9.95),f=a(l,0,12.9);t>0?(e.tri(`blacha`,u,d,f,[0,0],[3.6,0],[1.8,3],s),e.tri(`drewnoL`,d,u,f,[0,0],[3.6,0],[1.8,3],o)):(e.tri(`blacha`,d,u,f,[0,0],[3.6,0],[1.8,3],s),e.tri(`drewnoL`,u,d,f,[0,0],[3.6,0],[1.8,3],o))}e.tube(`metal`,a(0,0,12.9),a(0,0,14.1),.035,.035,6,`#3a3f40`),e.tube(`metal`,a(-.3,0,13.75),a(.3,0,13.75),.03,.03,6,`#3a3f40`)}(t,n,r);return}let w=`#ece0c4`,T=`#c99a92`,E=`#b5423a`,D=`#c9c3b4`,O=i[6],k=i[7],A=i[8],j=Y(O,k),M=Y(k,A),N=5.45,P=9.5065;m=(n(O[0],O[1])+n(k[0],k[1]))/2+.12;let F=d-m,I=(e,t,n)=>j.P(e,m+t,-n),L=M.L,ee=9.5065-(L-N)*.57,R=(e,n,r,i,a,o,s)=>{let c=p(r,n),l=p(i,n),u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=p(n,s);u[0]*d[0]+u[1]*d[1]+u[2]*d[2]>0?t.quad(e,n,r,i,a,o):t.quad(e,r,n,a,i,o)},z=I(14,3,6),B=(e,n,r,i,a,o,s,c=.05)=>{let l=e=>i+a*(1-(2*e-1)**2);for(let i=0;i<10;i++){let a=i/10,u=(i+1)/10,d=n-r/2+r*a,f=n-r/2+r*u;t.quad(`tynk`,e.P(d,m+l(a),c),e.P(f,m+l(u),c),e.P(f,m+l(u)+o,c),e.P(d,m+l(a)+o,c),s),t.quad(`tynk`,e.P(d,m+l(a)+o,c),e.P(f,m+l(u)+o,c),e.P(f,m+l(u)+o,0),e.P(d,m+l(a)+o,0),s),t.quad(`tynk`,e.P(d,m+l(a),-.1),e.P(f,m+l(u),-.1),e.P(f,m+l(u),c),e.P(d,m+l(a),c),s)}},te=(e,n,r,i,a)=>{B(e,n,r,i+a-.32,.3,.2,T);for(let o=0;o<10;o++){let s=e=>i+a-.32+.3*(1-(2*e-1)**2),c=(t,i)=>e.P(n-r/2+r*t,m+i,-.1);t.quad(`tynk`,c(o/10,s(o/10)),c((o+1)/10,s((o+1)/10)),c((o+1)/10,i+a),c(o/10,i+a),T)}for(let o of[-1,1])X(t,e,`tynk`,n+o*r/2-(o<0?.2:0),n+o*r/2+(o<0?0:.2),m+i,m+i+a-.32,0,.05,T);X(t,e,`tynk`,n-r/2-.25,n+r/2+.25,m+i-.14,m+i,0,.09,T)},ne=(e,n,r,i)=>{let a=(t,i,a)=>e.P(n+Math.cos(t)*i,m+r+Math.sin(t)*i,a);for(let o=0;o<24;o++){let s=o*2*Math.PI/24,c=(o+1)*2*Math.PI/24;t.tri(`szyba`,e.P(n,m+r,.02),a(s,i,.02),a(c,i,.02),[0,0],[.5,0],[.5,.5],`#9db3b8`),t.quad(`tynk`,a(s,i,.07),a(s,i+.12,.07),a(c,i+.12,.07),a(c,i,.07),D),t.quad(`tynk`,a(s,i+.12,.07),a(s,i+.12,0),a(c,i+.12,0),a(c,i+.12,.07),D)}for(let e of[0,Math.PI/2])t.tube(`metal`,a(e,i,.05),a(e+Math.PI,i,.05),.018,.018,5,`#6b6a62`)},re=[8.2,11.9,18.9,22.6],ie=(e,n,r,i)=>{if(X(t,e,`tynk`,n,r,m+i-.62,m+i-.5,0,.07,D),X(t,e,`tynk`,n,r,m+i-.5,m+i-.34,0,.13,`#c2b18c`),t.fine)for(let a=n+.1;a<r-.15;a+=.28)X(t,e,`tynk`,a,a+.13,m+i-.34,m+i-.2,0,.17,`#b3a27e`);X(t,e,`tynk`,n,r,m+i-.2,m+i,0,.24,D)};Q(t,j,m,0,j.L,F,6.4,`tynk`,w,[...re.map(e=>({x:e,w:1.7,z:1.15,h:2.75,rama:`#5b4426`,n:3,m:4,d:.18,szklo:`#d8a94c`})),{x:15.4,w:1.4,z:.3,h:2.35,pelne:`#a8733c`,n:2,d:.2}]);for(let e of re){te(j,e,1.7,1.15,2.75),B(j,e,2.2,4.32,0,.1,T,.06),B(j,e,2.2,4.4,.62,.14,T,.06);for(let n=0;n<10;n++){let r=e=>4.4+.64*(1-(2*e-1)**2),i=n/10,a=(n+1)/10;t.quad(`tynk`,j.P(e-1.1+2.2*i,m+4.4,.03),j.P(e-1.1+2.2*a,m+4.4,.03),j.P(e-1.1+2.2*a,m+r(a),.03),j.P(e-1.1+2.2*i,m+r(i),.03),`#dbb5ab`)}}for(let e of[4.6,15.4,26.2])ne(j,e,4.95,.42);X(t,j,`tynk`,3.5,j.L,m+4.14,m+4.24,0,.07,D),X(t,j,`cokol`,0,j.L,d,m+.42,0,.06,`#b9837a`),ie(j,3.4,j.L+.05,6.4);for(let e of[3.65,13.4,27.45])t.tube(`metal`,I(e,0,-.2),I(e,6.300000000000001,-.2),.05,.05,8,`#6d4a40`);for(let e of[14.3,16.5])t.tube(`tynk`,I(e,F,-1.38),I(e,2.95,-1.38),.11,.11,10,`#efe6d2`);for(let e of[-1,1]){let n=15.4+e*1.4,r=I(n,2.83,-1.65),i=I(15.4,3.75,-1.65),a=I(15.4,3.75,0),o=I(n,2.83,0);t.quad(`dachowka`,...e<0?[r,i,a,o]:[i,r,o,a],E),t.quad(`drewnoL`,...(e<0?[i,r,o,a]:[r,i,a,o]).map(e=>[e[0],e[1]-.07,e[2]]),`#8a5a34`)}t.tri(`tynk`,I(14.3,2.95,-1.5),I(16.5,2.95,-1.5),I(15.4,3.65,-1.5),[0,0],[2.2,0],[1.1,.7],`#efe6d2`),X(t,j,`beton`,14,16.8,d,m+.3,0,1.6,`#b7b1a5`),X(t,j,`beton`,14,16.8,d,m+.15,0,1.95,`#aca699`);let ae=e=>P-Math.abs(e-N)*.57,oe=(e,t,n,r)=>{for(let[i,a]of t<N&&n>N?[[t,N],[N,n]]:[[t,n]])R(`tynk`,I(e,F,i),I(e,F,a),I(e,ae(a),a),I(e,ae(i),i),w,I(e-r,3,6))};oe(j.L,0,L,1);{let e=L-.6,n=4.75,i=(e,t,n)=>I(j.L+e,t,n),a=Y(se(i(0,0,.75)),se(i(2.5,0,.75))),o=Y(se(i(2.5,0,.75)),se(i(2.5,0,e)));Q(t,a,m,0,2.5,F,3.5,`tynk`,w,[{x:1.2,w:1.1,z:.25,h:2.3,pelne:`#6d4a30`,n:1}]),t.tri(`tynk`,i(0,3.5,.75),i(2.5,3.5,.75),i(0,n,.75),[0,0],[2.5,0],[0,1.1],w),Q(t,o,m,0,o.L,F,3.6,`tynk`,w,[2.4,6.4,10.4].map(e=>({x:e,w:1,z:1.3,h:1.2,rama:`#6d4a30`,n:2}))),R(`tynk`,i(0,F,e),i(2.5,F,e),i(2.5,3.6,e),i(0,n,e),w,z),R(`dachowka`,i(0,n,.45),i(0,n,e+.3),i(2.9,3.45,e+.3),i(2.9,3.45,.45),E,i(0,-40,6)),t.tube(`metal`,i(2.95,3.4,.45),i(2.95,3.4,e+.3),.06,.06,7,`#6d4a40`),r.line([se(i(1.25,0,2)),se(i(1.25,0,e-1.25))],1.25)}function se(e){return[e[0],-e[2]]}let ce=Math.hypot(i[2][0]-O[0],i[2][1]-O[1]),V=Y(i[2],O),le=Y(ue(j.L,L),ue(3.1,L));function ue(e,t){return se(I(e,0,t))}Q(t,le,m,0,le.L,F,ee,`tynk`,w,[3,7,11,15,19].map(e=>({x:e,w:1.5,z:1.15,h:2.1,rama:`#5b4426`,n:3,m:3,d:.18,szklo:`#d8a94c`}))),X(t,le,`cokol`,0,le.L,d,m+.42,0,.06,`#b9837a`),oe(3.1,0,L,-1);let de=e=>ae(e)-.75;{let e=Y(ue(3.1,ce),ue(0,ce));Q(t,e,m,0,e.L,F,de(ce),`tynk`,w)}let fe=(e,t,n=0)=>V.P(e,m+t,n),pe=ce-N,me=de(ce)-.02;Q(t,V,m,0,ce,F,me,`tynk`,w,[{x:pe-.2,w:2.9,z:.85,h:2.95,d:.9,pelne:`#6a3f26`,n:4,m:2}]);{let e=me,n=[0,pe,ce],r=e=>de(ce-e),i=[n[0],pe-.2-1.05,pe-.2+1.05,ce],a=(e,n,i)=>{for(let[a,o]of e<pe&&n>pe?[[e,pe],[pe,n]]:[[e,n]])t.quad(`tynk`,fe(a,i(a)),fe(o,i(o)),fe(o,r(o)),fe(a,r(a)),w)};a(i[0],i[1],()=>e),a(i[2],i[3],()=>e),Q(t,V,m,i[1],i[2],e,6.85,`tynk`,w,[{x:pe-.2,w:2.1,z:5.2,h:1.65,rama:`#7a3d2a`,n:3,m:2,d:.2,szklo:`#8a5f45`}]),a(i[1],i[2],()=>6.85),B(V,pe-.2,2.3000000000000003,6.8,.3,.14,T)}for(let e of[-1,1])X(t,V,`tynk`,pe-.2+e*1.75-.22,pe-.2+e*1.75+.22,m+.85,m+4,0,.6,`#efe6d2`);X(t,V,`tynk`,pe-2.35,pe+1.95,m+4,m+4.35,0,.75,T),t.quad(`dachowka`,fe(pe-2.5,4.35,.95),fe(pe+2.1,4.35,.95),fe(pe+2.1,4.85,0),fe(pe-2.5,4.85,0),E),X(t,V,`cokol`,0,ce,d,m+.42,0,.06,`#b9837a`);for(let e=0;e<6;e++)X(t,V,`beton`,pe-3-e*.1,pe+2.5+e*.1,d,m+.85-e*.15,0,1.5+e*.34,e%2?`#b0aa9e`:`#bab4a8`);for(let e of[pe-2.9,pe+2.4])C([0,2.5,5].map(t=>fe(e,.85-t*.15,1.35+t*.34)),`#4a4d4e`);let he=(e,n,r,i,a)=>{for(let[o,s]of[[-a,1],[r+.4,-1]]){let r=ae(o)-i+.12,a=P-i+.12;R(`dachowka`,I(e,r,o),I(n,r,o),I(n,a,N),I(e,a,N),E,I(e,-60,N)),R(`drewnoL`,I(e,r-.12,o),I(n,r-.12,o),I(n,a-.12,N),I(e,a-.12,N),`#8a7560`,I(e,90,N)),R(`plastik`,I(e,r-.14,o),I(n,r-.14,o),I(n,r,o),I(e,r,o),`#7a3a32`,I(e,r,N));for(let[t,i]of[[e,1],[n,-1]])R(`plastik`,I(t,r-.16,o),I(t,a-.16,N),I(t,a+.03,N),I(t,r+.03,o),`#8f2f2a`,I(t+i,r,o));t.tube(`metal`,I(e,r-.05,o-.06*s),I(n,r-.05,o-.06*s),.065,.065,7,`#6d4a40`)}t.tube(`gasior`,I(e,P-i+.14,N),I(n,P-i+.14,N),.1,.1,8,E)};he(2.85,j.L+.3,L,0,.32),he(-.2,3.1,ce,.75,-3.3);let ge=14.2;[Y(ue(0,3.3),ue(0,0)),Y(ue(0,0),ue(3.3,0)),Y(ue(3.3,0),ue(3.3,3.3)),Y(ue(3.3,3.3),ue(0,3.3))].forEach((e,n)=>{let r=[{x:1.65,w:.8,z:10.4,h:2.15,rama:`#5b6460`,n:1,m:3,d:.25}];n===0&&r.push({x:1.65,w:.6,z:6.6,h:.65,rama:`#5b4426`,n:1}),n===1&&r.push({x:1.1,w:.55,z:2.7,h:.75,rama:`#5b4426`,n:1}),Q(t,e,m,-.06,3.36,n<2?F:5,ge,`tynk`,`#e9e1cd`,r,.06),B(e,1.65,.8,12.25,.3,.34,`#e9e1cd`,.072),X(t,e,`tynk`,-.16,3.46,m+ge-.2,m+ge,0,.2,D),n<2&&X(t,e,`cokol`,-.1,3.4,d,m+.42,0,.12,`#b9837a`)});{let e=[[-.42,-.42],[3.7199999999999998,-.42],[3.7199999999999998,3.7199999999999998],[-.42,3.7199999999999998]].map(([e,t])=>I(e,ge,t)),n=I(1.65,16.15,1.65);e.forEach((r,i)=>{let a=e[(i+1)%4],o=Math.hypot(...p(a,r));t.tri(`dachowka`,r,a,n,[0,0],[o,0],[o/2,2.8],E),t.quad(`plastik`,[r[0],r[1]-.16,r[2]],[a[0],a[1]-.16,a[2]],a,r,`#7a3a32`),t.tube(`gasior`,r,n,.07,.07,6,E)}),t.quad(`drewnoL`,e[3],e[2],e[1],e[0],`#8a7560`);let r=(e,t)=>I(1.65,t,1.65+e);t.kula(`metal`,r(0,16.25),[.16,.16,.16],`#5a4a30`),t.tube(`metal`,r(0,16.099999999999998),r(0,18.2),.045,.04,8,`#4a3a26`),t.tube(`metal`,r(-.55,17.55),r(.55,17.55),.04,.04,8,`#4a3a26`)}}var e2=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],t2=e=>`way/${e}`,n2=t2(319262644),r2=t2(394732138),i2=t2(319329643),a2=t2(670316524),o2=t2(328491746),s2=t2(336153502),c2=t2(328481636),l2=t2(319262517),u2=t2(394757732),d2=t2(953189124),f2=t2(394746892),p2=t2(301556453),m2=t2(328491555),h2=t2(394737698),g2=t2(301554372),_2=t2(301556709),v2=t2(394746007),y2=t2(863343733),b2=t2(319262658),x2={[ly]:5,[n2]:2,[r2]:0,[i2]:0,[a2]:9,[o2]:2,[s2]:0,[c2]:1,[l2]:0,[u2]:8,[d2]:1,[f2]:2,[p2]:0,[m2]:3,[h2]:0,[g2]:7,[_2]:4,[v2]:3,[y2]:3,[b2]:0,[py]:0,[my]:0},S2=new Set(Object.keys(x2));function C2(e,t,n,r,i){let a=e.ring,o=a.length,s=a.map(e=>n(e[0],e[1])),c=x2[e.id],l=Math.max(s[c%o],s[(c+1)%o])+.05,u=Math.min(...s)-.7,d=function(e,t,n){let r=(e,t,n,r)=>{let i=e2(t,e),a=e2(n,e),o=e2(e,r);return(i[1]*a[2]-i[2]*a[1])*o[0]+(i[2]*a[0]-i[0]*a[2])*o[1]+(i[0]*a[1]-i[1]*a[0])*o[2]>0},i=(t,n,i,a,o,s,c)=>{r(n,i,a,c)?e.quad(t,n,i,a,o,s):e.quad(t,i,n,o,a,s)},a=(t,n,i,a,o,s)=>{let c=Math.hypot(...e2(i,n)),l=e2(a,n),u=e2(i,n),d=(l[0]*u[0]+l[1]*u[1]+l[2]*u[2])/c,f=Math.sqrt(Math.max(0,l[0]**2+l[1]**2+l[2]**2-d*d));r(n,i,a,s)?e.tri(t,n,i,a,[0,0],[c,0],[d,f],o):e.tri(t,i,n,a,[c,0],[0,0],[d,f],o)};return{q4:i,t3:a,rama:e=>(n,r,i)=>e.P(n,t+i,-r),xy:e=>[e[0],-e[2]],dwu:(t,n,r,o,s,c,l={})=>{let{e:u=.5,g:d=.4,obr:f=`#4a3b34`,mat:p=`blacha`,th:m=.13,rynna:h=f,szczyty:g=[!0,!0]}=l,_=(r[0]+r[1])/2,v=o+(r[1]-r[0])/2*s,y=n[0]-(g[0]?d:0),b=n[1]+(g[1]?d:0),x=(n[0]+n[1])/2,S=o-u*s;for(let n of[-1,1]){let a=n<0?r[0]-u:r[1]+u,o=(e,n)=>t(e,a,S+n),s=(e,n)=>t(e,_,v+n);i(p,o(y,m),o(b,m),s(b,m),s(y,m),c,t(x,_,-60)),i(`drewnoL`,o(y,0),o(b,0),s(b,0),s(y,0),`#8a7560`,t(x,_,90)),i(`plastik`,o(y,-.02),o(b,-.02),o(b,m),o(y,m),f,t(x,_,S)),e.tube(`metal`,t(y,a+n*.06,S+.05),t(b,a+n*.06,S+.05),.062,.062,7,h);for(let[e,n,r]of[[y,1,g[0]],[b,-1,g[1]]])if(r){let r=(t,n)=>t?s(e,n):o(e,n);i(`plastik`,r(0,-.06),r(1,-.06),r(1,m+.03),r(0,m+.03),f,t(e+n,a,S)),i(`plastik`,r(0,-.06),r(1,-.06),r(1,m+.03),r(0,m+.03),f,t(e-n,a,S))}}if(p===`dachowka`?e.tube(`gasior`,t(y,_,v+m),t(b,_,v+m),.1,.1,8,c):e.tube(p,t(y,_,v+m),t(b,_,v+m),.07,.07,7,c),l.sciana)for(let[e,i,s]of[[n[0],1,g[0]],[n[1],-1,g[1]]])s&&a(`tynk`,t(e,r[0],o),t(e,r[1],o),t(e,_,v),l.sciana,t(e+i,_,o));return{top:v,z:e=>v-Math.abs(e-_)*s+m}},kop:(t,n,r,o,s,c,l={})=>{let{e:u=.55,obr:d=`#4a3b34`,mat:f=`blacha`,th:p=.14,rynna:m=d}=l,h=n[0]-u,g=n[1]+u,_=r[0]-u,v=r[1]+u,y=g-h,b=v-_,x=Math.min(y,b)/2,S=o-u*s,C=S+x*s,w=(h+g)/2,T=(_+v)/2,E=[t(h,_,S+p),t(g,_,S+p),t(g,v,S+p),t(h,v,S+p)],D=y>=b?[t(h+x,T,C+p),t(g-x,T,C+p)]:[t(w,_+x,C+p),t(w,v-x,C+p)],O=t(w,T,-60),[k,A]=D;y>=b?(i(f,E[0],E[1],A,k,c,O),i(f,E[2],E[3],k,A,c,O),a(f,E[1],E[2],A,c,O),a(f,E[3],E[0],k,c,O)):(i(f,E[1],E[2],A,k,c,O),i(f,E[3],E[0],k,A,c,O),a(f,E[0],E[1],k,c,O),a(f,E[2],E[3],A,c,O));let j=f===`dachowka`?`gasior`:f,M=f===`dachowka`?.1:.06;e.tube(j,k,A,M,M,8,c);for(let[t,n]of y>=b?[[0,k],[3,k],[1,A],[2,A]]:[[0,k],[1,k],[2,A],[3,A]])e.tube(j,E[t],n,M,M,7,c);i(`drewnoL`,t(h,_,S),t(g,_,S),t(g,v,S),t(h,v,S),`#8a7560`,t(w,T,90));for(let n=0;n<4;n++){let r=E[n],a=E[(n+1)%4],o=e=>[e[0],e[1]-p-.03,e[2]];i(`plastik`,o(r),o(a),a,r,d,t(w,T,S)),e.tube(`metal`,[r[0],r[1]-.09,r[2]],[a[0],a[1]-.09,a[2]],.06,.06,7,m)}return{top:C,z:e=>S+p+Math.min(e-_,v-e)*s}},opaska:(n,r,i,a,o,s,c=.16,l=.05,u=!1)=>{let d=r-i/2,f=r+i/2;if(X(e,n,`tynk`,d-c,f+c,t+a+o,t+a+o+c,0,l,s),X(e,n,`tynk`,d-c-.04,f+c+.04,t+a-.12,t+a,0,l+.05,s),!u){X(e,n,`tynk`,d-c,d,t+a,t+a+o,0,l,s),X(e,n,`tynk`,f,f+c,t+a,t+a+o,0,l,s);return}let p=Math.max(3,Math.round(o/.32));for(let r=0;r<p;r++){let i=r%2?c:c*1.7,u=t+a+o*r/p,m=t+a+o*(r+1)/p;X(e,n,`tynk`,d-i,d,u,m,0,l,s),X(e,n,`tynk`,f,f+i,u,m,0,l,s)}},naklad:(n,r,i,a,o,s,c,l,u=`#ffffff`,d=0)=>{let f=r-i/2,p=r+i/2,m=(e,r)=>n.P(e,t+r,d+.025);e.quad(`szyba`,m(f,a),m(p,a),m(p,a+o),m(f,a+o),u);let h=(r,i,a,o)=>X(e,n,`plastik`,r,i,t+a,t+o,d,d+.06,l);h(f-.07,p+.07,a-.07,a),h(f-.07,p+.07,a+o,a+o+.07),h(f-.07,f,a,a+o),h(p,p+.07,a,a+o);for(let e=1;e<s;e++)h(f+i*e/s-.035,f+i*e/s+.035,a,a+o);for(let e=1;e<c;e++)h(f,p,a+o*e/c-.025,a+o*e/c+.025)},lukowe:(n,r,i,a,o,s,c,l=`#b9c4c0`,u=.16,d=.07)=>{let f=i/2,p=a+o-f,m=(e,i,a)=>n.P(r+e,t+i,a),h=(e,t,n)=>m(Math.cos(e)*t,p+Math.sin(e)*t,n);e.quad(`szyba`,m(-f,a,.02),m(f,a,.02),m(f,p,.02),m(-f,p,.02),l);for(let t=0;t<14;t++){let n=t/14*Math.PI,r=(t+1)/14*Math.PI;e.tri(`szyba`,m(0,p,.02),h(n,f,.02),h(r,f,.02),[0,0],[.5,0],[.5,.5],l),e.quad(`tynk`,h(n,f,d),h(n,f+u,d),h(r,f+u,d),h(r,f,d),c),e.quad(`tynk`,h(n,f+u,d),h(n,f+u,0),h(r,f+u,0),h(r,f+u,d),c),e.quad(`tynk`,h(n,f,.02),h(n,f,d),h(r,f,d),h(r,f,.02),c)}for(let i of[-1,1])X(e,n,`tynk`,r+(i<0?-f-u:f),r+(i<0?-f:f+u),t+a,t+p,0,d,c);X(e,n,`tynk`,r-f-u-.05,r+f+u+.05,t+a-.13,t+a,0,d+.05,c),X(e,n,`plastik`,r-.03,r+.03,t+a,t+p+f,.02,.05,s);for(let i of[-1,1])X(e,n,`plastik`,r+i*(f-.03)-.03,r+i*(f-.03)+.03,t+a,t+p,.02,.055,s);for(let i of[a+.03,a+(p-a)/2,p])X(e,n,`plastik`,r-f,r+f,t+i-.03,t+i+.03,.02,.05,s)},cokol:(r,i,a,o,s,c=`cokol`,l=.06)=>X(e,r,c,i,a,n,t+o,0,l,s),rura:(n,r,i,a)=>{e.tube(`metal`,n.P(r,t+.1,.09),n.P(r,t+i,.09),.05,.05,8,a);for(let o of[.6,i*.6])X(e,n,`metal`,r-.07,r+.07,t+o,t+o+.04,0,.12,a)},komin:(t,n,r,i,a,o,s,c=`klinkier`,l=.55)=>{let u=t(r,i,a);e.box(c,u[0],u[1],u[2],l,o-a,l,n,s),e.box(`beton`,u[0],u[1]+o-a,u[2],l+.14,.08,l+.14,n,`#8d8a84`),e.tube(`metal`,[u[0],u[1]+o-a,u[2]],[u[0],u[1]+o-a+.22,u[2]],.09,.09,8,`#5a5c5e`)},klima:(n,r,i)=>{X(e,n,`plastik`,r-.42,r+.42,t+i,t+i+.58,.08,.38,`#e7e8e6`),e.tube(`plastik`,n.P(r-.1,t+i+.29,.37),n.P(r-.1,t+i+.29,.395),.23,.23,18,`#3a3d3f`)},barierka:(t,n,r=1,i=.13)=>{for(let a=0;a<t.length;a++){let o=t[a],s=t[a+1];if(e.tube(`metal`,o,[o[0],o[1]+r,o[2]],.025,.025,7,n),!s)continue;for(let t of[.08,r])e.tube(`metal`,[o[0],o[1]+t,o[2]],[s[0],s[1]+t,s[2]],.022,.022,7,n);let c=Math.hypot(s[0]-o[0],s[2]-o[2]),l=e.fine?Math.round(c/i):Math.round(c/(i*2));for(let t=1;t<l;t++){let i=t/l,a=[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i,o[2]+(s[2]-o[2])*i];e.tube(`metal`,[a[0],a[1]+.08,a[2]],[a[0],a[1]+r,a[2]],.009,.009,4,n,!1)}}},krzyz:(t,n,r,i,a=.035)=>{e.tube(`metal`,t,[t[0],t[1]+r,t[2]],a,a,7,i),e.tube(`metal`,[t[0]-n[0]*r*.28,t[1]+r*.68,t[2]+n[1]*r*.28],[t[0]+n[0]*r*.28,t[1]+r*.68,t[2]-n[1]*r*.28],a,a,7,i)},schody:(r,i,a,o,s,c,l,u,d=`beton`)=>{for(let f=0;f<s;f++)X(e,r,d,i,a,n,t+o*(1-f/s),0,c+f*l,u)},plaski:(e,t,n,r,a,o=`blacha`)=>i(o,e(t[0],n[0],r),e(t[1],n[0],r),e(t[1],n[1],r),e(t[0],n[1],r),a,e(t[0],n[0],r-50)),lico:Y}}(t,l,u),{opaska:f,naklad:p,lukowe:m,cokol:h,rura:g,komin:_,klima:v,barierka:y,krzyz:b,schody:x,rama:S}=d,C=Y(a[0],a[1]),w=(e,t)=>{let n=C.P(e,0,-t);return[n[0],-n[2]]},T=(e,t,n,r)=>Y(w(e,t),w(n,r)),E=e=>Y(a[e%o],a[(e+1)%o]),D=e.theta,O=(e,t,n)=>{let r=e.P(t,0,n);return[r[0],-r[2]]},k=(e,t,r,i=0)=>{let a=O(e,t,r);return[a[0],n(a[0],a[1])+i,-a[1]]},A=(e,n,r,i={},a=[],s=[.4,`#8a8278`])=>{for(let c=0;c<o;c++){let o=E(c);if(a.includes(c)||Q(t,o,l,0,o.L,0,e,n,r,i[c]??[]),h(o,-.05,o.L+.05,.02,s[1]),s[0]>.05){let e=(i[c]??[]).filter(e=>e.z<s[0]).sort((e,t)=>e.x-t.x),n=-.05;for(let r of e)X(t,o,`cokol`,n,r.x-r.w/2,l,l+s[0],0,.06,s[1]),n=r.x+r.w/2;X(t,o,`cokol`,n,o.L+.05,l,l+s[0],0,.06,s[1])}}},j=(e,n,i,a,o,s,c,u,d=`#e9e9e6`,f=90)=>{let p=Math.min(900,Math.round(o*f)),m=Math.max(8,Math.round(p*s/o)),h=r.cell(`publ|${n}`,p,m,e=>{d?(e.fillStyle=d,e.fillRect(0,0,p,m)):e.clearRect(0,0,p,m),u(e,p,m)});d&&X(t,e,`plastik`,i-o/2-.03,i+o/2+.03,l+a-s/2-.03,l+a+s/2+.03,Math.max(0,c-.1),c,d),r.panel(t,h,e.P(i,l+a,c+.012),e.r,o,s)},M=(e,t,n,r,i,a,o,s,c,l=.62)=>j(e,`${t}|${s}|${i}|${a}`,n,r,i,a,o,(e,n,r)=>{let i=t.split(`
`);i.forEach((t,a)=>xy(e,t,n/2,r*(a+.54)/i.length,r*l/i.length,c,n*.94))},s),N=(e,t,n,r,i,a,o=.06)=>j(e,`plakat${t%6}`,n,r,i,a,o,(e,n,r)=>{let i=[`#f2efe6`,`#e8c23a`,`#d8e4ea`,`#c9402f`,`#f4f4f2`,`#3f8a52`][t%6],a=t%6==3||t%6==5?`#ffffff`:`#34383c`;e.fillStyle=i,e.fillRect(0,0,n,r),e.fillStyle=a;for(let i=0;i<7;i++)e.fillRect(n*.12,r*(.3+i*.085),n*(.74-(i*37+t*13)%30/100),Math.max(1.5,r*.022));e.fillRect(n*.12,r*.1,n*.6,r*.09)}),P=(e,n,r,i,a,o,s=`#a9a9a4`)=>{X(t,e,`plastik`,r-a/2,r+a/2,l+i-o/2,l+i+o/2,0,.09,s),N(e,n,r,i,a-.12,o-.12,.1)},F=(e,t,n,r)=>({x:e,w:t,z:.02,h:n,pelne:r,n:1,m:Math.round(n/.42),d:.22}),I=(e,n,r,i,a)=>{let o=e.P(n,l+r,.05),s=e.P(n+a*.35,l+r+1.05,.85);t.tube(`metal`,o,s,.018,.018,6,`#c9c6bd`);let c=e=>[o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e,o[2]+(s[2]-o[2])*e];for(let n=0;n<4;n++){let r=.45+n*.13,o=r+.13,s=(t,n,r)=>{let i=c(t);return[i[0]+e.r[0]*a*.12*r,i[1]-n,i[2]+e.r[2]*a*.12*r]};for(let[e,a,c]of[[0,.42,i[0]],[.42,.84,i[1]]])for(let i of[0,1]){let l=[s(r,e,n%2),s(o,e,(n+1)%2),s(o,a,(n+1)%2),s(r,a,n%2)];i?t.quad(`mat`,l[3],l[2],l[1],l[0],c):t.quad(`mat`,l[0],l[1],l[2],l[3],c)}}},L=(e,n,r)=>{t.tube(`beton`,e,[e[0],e[1]+.42,e[2]],.2,.27,14,r);for(let r=0;r<22;r++){let i=r*2.4,a=r/21,o=.42+a*n*2.6,s=n*.62*Math.sqrt(1-a*.93);t.kula(`mat`,[e[0]+Math.cos(i)*s*.6,e[1]+o+.08,e[2]+Math.sin(i)*s*.6],[s*.55+.03,n*.3,s*.55+.03],[`#33502a`,`#3d5c31`,`#2c4726`][r%3],7,5)}},ee=(e,n,r,a,o=.06,s=.9)=>{for(let c of n){let n=k(e,c,r,-.1);t.tube(`metal`,n,[n[0],n[1]+s+.1,n[2]],o,o,10,a),a!==`#e3b51c`&&t.tube(`metal`,[n[0],n[1]+s*.62,n[2]],[n[0],n[1]+s*.84,n[2]],o+.003,o+.003,10,`#f2f2ef`),i.circle([n[0],-n[2]],o)}},R=(e,n,r)=>{X(t,e,`metal`,n-.07,n+.07,l+r,l+r+.22,0,.12,`#2b2e30`),X(t,e,`swiatlo`,n-.05,n+.05,l+r-.01,l+r+.02,.02,.1,`#fff4d8`)},z=(e,n,r,i)=>{for(let a of n){let n=i(a);t.box(`metal`,n[0],n[1],n[2],.34,.12,.05,Math.atan2(r.d[1],r.d[0]),e)}};if(e.id===`way/336153598`){let e=E(5),n=S(e),r=`#e9d3a2`,a=`#f1ede0`,s=`#46322d`,c=`#6a3a34`,u=(e,t,n,r,i=2)=>Z(e,t,n,r,`#f4f4f1`,2,i),p=[u(2.5,2,4.75,2),u(6.7,1.85,4.75,2),u(10.85,1.9,4.75,2)],_=[u(2.5,1.85,1.5,1.75),u(6.6,2,1.5,1.75)],v={...F(10.9,3.05,3.3,s),m:1},y=F(16.4,3.4,3.35,s),b=F(22.7,4.2,3.6,`#4d4541`);Q(t,e,l,0,13.7,0,7.6,`tynk`,r,[...p,..._,v]),Q(t,e,l,13.7,19.4,0,4.05,`tynk`,r,[y]),Q(t,e,l,19.4,26,0,4.05,`pustak`,`#c6c6c1`,[b]),Q(t,e,l,13.7,26,4.05,7.6,`klinkier`,`#bd8a72`,[u(16.35,1.9,4.75,1.95),u(21.3,2,4.75,1.95),u(24,2,4.75,1.95)]);for(let t of[...p,..._])f(e,t.x,t.w,t.z,t.h,a,.17,.06,!0);f(e,10.9,3.05,.05,3.27,a,.18,.06),f(e,16.4,3.4,.05,3.32,a,.16,.06),X(t,e,`beton`,13.7,26,l+3.78,l+4.08,0,.05,`#b4afa5`);for(let n of[16.35,21.3,24])X(t,e,`beton`,n-1.3,n+1.3,l+6.7,l+6.95,0,.04,`#aaa59b`);if(X(t,e,`tynk`,0,13.7,l+7.6-.3,l+7.6,0,.14,a),t.fine)for(let n=0;n<46;n++){let r=4.2+n*7%11*.3,i=13.9+n*131%119/10;![16.35,21.3,24].some(e=>Math.abs(e-i)<1.35)&&r<7.3&&X(t,e,`beton`,i,i+.3,l+r,l+r+.035,0,.022,`#a9988a`)}for(let n of _){for(let r=0;r<=12;r++){let i=n.x-n.w/2+n.w*r/12;t.tube(`metal`,e.P(i,l+n.z,.03),e.P(i,l+n.z+n.h,.03),.011,.011,5,`#2e3032`,!1)}for(let r of[.15,.85,1.6])t.tube(`metal`,e.P(n.x-n.w/2,l+n.z+r,.03),e.P(n.x+n.w/2,l+n.z+r,.03),.013,.013,5,`#2e3032`,!1)}for(let[n,r,i,a]of[[10.45,11.45,2.2,2.27],[10.45,10.52,.1,2.27],[11.38,11.45,.1,2.27]])X(t,e,`plastik`,n,r,l+i,l+a,-.2,-.13,`#d9d6cd`);for(let n=9.45;n<12.4;n+=.3)X(t,e,`plastik`,n,n+.02,l+.1,l+3.25,-.2,-.165,`#2c1f1c`);M(e,`1`,11,1.5,.22,.32,-.12,null,`#f2efe6`,.9),M(e,`2`,16.5,1.7,.28,.4,-.1,null,`#f2efe6`,.9),t.tube(`metal`,e.P(13.1,l+1.2,.24),e.P(13.1,l+7.3,.24),.16,.16,12,`#a9adae`),t.tube(`metal`,e.P(13.1,l+7.2,.24),e.P(12.75,l+7.2,.24),.16,.16,12,`#a9adae`),X(t,e,`metal`,12.95,13.35,l+1,l+1.5,0,.4,`#9a9ea0`),g(e,13.55,7.6,`#5a3a33`),g(e,.12,7.6,`#5a3a33`),g(e,25.88,7.6,`#5a3a33`),m(e,10.9,.42,3.95,.72,`#3a2a22`,`#e6d2a4`,`#4a3a30`,.06,.03),X(t,e,`drewnoL`,8.35,9.05,l+3.85,l+4.3,0,.05,`#5b3b2b`),I(e,5.05,4.35,[`#2d55a5`,`#2d55a5`],-1),I(e,5.25,4.35,[`#f4f4f2`,`#d0202c`],1),M(e,`Wiejski Dom Kultury`,.72,4.35,.95,.42,.05,`#a72a2a`,`#ffffff`,.4),M(e,`OSP`,.72,3.75,.6,.6,.05,`#f0efe9`,`#b3211c`,.5),j(e,`baner osp`,20.1,4.75,2.9,.72,.1,(e,t,n)=>{xy(e,`OCHOTNICZA STRAŻ`,t/2,n*.32,n*.34,`#ffffff`,t*.92),xy(e,`POŻARNA CZARNOCHOWICE`,t/2,n*.7,n*.3,`#ffe9a8`,t*.92)},`#c3262a`),h(e,0,9.3,.55,c),h(e,12.5,14.7,.55,c),h(e,18.1,19.4,.55,c),h(e,0,26,.02,`#6d6a66`);for(let e=0;e<o;e++){if(e===5)continue;let n=E(e),i=[];if(n.L>9)for(let e=2.4;e<n.L-1.2;e+=4)for(let t of[1.5,4.75])i.push(u(e,1.6,t,1.7));Q(t,n,l,0,n.L,0,e===6||e===7?5.4:7.6,e===6||e===7?`klinkier`:`tynk`,e===6||e===7?`#bd8a72`:r,i),h(n,0,n.L,.5,c)}let x=`#54363a`,C=14.7,w=(e,t,r,i,a)=>[n(e,r,a),n(t,r,a),n(t,i,a),n(e,i,a)],T=w(-.4,26.4,-.45,15.149999999999999,7.55),D=w(.95,25.05,.95,13.75,9.75),O=n(13,C/2,-40);for(let e=0;e<4;e++){let r=(e+1)%4,i=e=>[e[0],e[1]-.18,e[2]];d.q4(`blacha`,T[e],T[r],D[r],D[e],x,O),d.q4(`plastik`,i(T[e]),i(T[r]),T[r],T[e],`#3d2a2a`,n(13,C/2,7.6)),t.tube(`metal`,T[e],T[r],.07,.07,7,`#4a3030`)}d.q4(`drewnoL`,...w(-.4,26.4,-.45,15.149999999999999,7.369999999999999),`#7a5a4c`,n(13,C/2,90)),d.kop(n,[.95,25.05],[.95,13.75],9.75,.14,`#5c4043`,{e:.12,obr:`#4a3030`}),d.kop(n,[26,29.4],[3.6,C],5.4,.2,x,{e:.5,obr:`#4a3030`});{let e=n(10.2,2.4,9.75);t.tube(`metal`,e,[e[0],e[1]+1.5,e[2]],.13,.13,10,`#24272a`),t.tube(`metal`,[e[0],e[1]+1.5,e[2]],[e[0],e[1]+1.75,e[2]],.28,.05,10,`#24272a`)}for(let n of[27.2,28.9,30.6]){let r=k(e,n,1.2,-.1);t.tube(`metal`,r,[r[0],r[1]+8,r[2]],.055,.035,8,`#e3e4e2`),t.kula(`metal`,[r[0],r[1]+8,r[2]],[.07,.07,.07],`#d9b64a`,8,6),i.circle([r[0],-r[2]],.06)}{let t=k(e,.6,2.1,0),n=(n,r,i)=>[t[0]+e.r[0]*n+e.d[1]*i,t[1]+r,t[2]+e.r[2]*n+e.d[0]*i],r=(e,t)=>n(.832*Math.sin(e)**3,.95+.052*(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)),t),a=n(0,.9,0);for(let e=0;e<28;e++){let t=e/28*6.2832,i=(e+1)/28*6.2832;d.q4(`metal`,r(t,-.22),r(i,-.22),r(i,.22),r(t,.22),`#c4252b`,a);for(let e of[-.2,.2])d.t3(`metal`,n(0,.85,e),r(t,e),r(i,e),`#8f2a2c`,n(0,.85,0))}i.circle([t[0],-t[2]],.7)}}else if(e.id===n2){let e=`#dc9f72`,r=`#bb7858`,o=`#97463f`,s=`#f4f4f1`,c=E(2),p=E(4),m=E(3),v=Y(a[6],a[8]),b=E(5),x=5.85,C=(e,t,n,r)=>Z(e,t,n,r,s,2);Q(t,c,l,0,c.L,0,x,`tynk`,e,[C(1.95,1.75,3.35,1.55),C(5.7,1.85,3.35,1.55),...[1.6,3.9,6.4].map(e=>Z(e,1,1.15,.42,s,1))]),X(t,c,`cokol`,-.05,c.L+.05,u,l+.95,0,.05,r),X(t,c,`tynk`,0,c.L,l+2.55,l+2.68,0,.05,r),Q(t,m,l,0,m.L,0,x,`tynk`,e),Q(t,p,l,0,p.L,0,x,`tynk`,e,[{x:1.5,w:1.35,z:2.35,h:2.3,rama:`#3b2c26`,n:2},C(3.55,1.1,3.35,1.3)]),Q(t,b,l,0,b.L,0,8.3,`tynk`,e),Q(t,v,l,0,v.L,0,8.3,`tynk`,e,[F(2.05,2.75,2.85,`#8f3236`),Z(2.05,1.85,4.15,1.6,s,2)]),X(t,v,`cokol`,0,.6,u,l+.95,0,.05,r),X(t,v,`cokol`,3.5,v.L,u,l+.95,0,.05,r),f(v,2.05,2.75,.05,2.82,r,.14,.05),M(v,`OSP ZABAWA`,2.05,3.4,2.5,.42,.06,null,`#8f3236`,.85);{let n=S(v);for(let n of[Y(O(v,v.L,-3.4),O(v,0,-3.4)),Y(O(v,0,-3.4),O(v,0,0)),Y(O(v,v.L,0),O(v,v.L,-3.4))])Q(t,n,l,0,n.L,7.2,8.3,`tynk`,e);d.kop(n,[0,v.L],[0,3.4],8.35,.12,o,{e:.28,obr:o});for(let r of[.7,3.2]){let i=n(r,1.2,8.4);t.box(`tynk`,i[0],i[1],i[2],.75,1.15,.7,Math.atan2(v.d[1],v.d[0]),e),t.box(`beton`,i[0],i[1]+1.15,i[2],.9,.1,.85,Math.atan2(v.d[1],v.d[0]),`#8a3a34`);for(let e of[-.2,.2]){let n=v.P(r+e,l+7.4+1.55,-.84);t.box(`mat`,n[0],n[1],n[2],.22,.4,.02,Math.atan2(v.d[1],v.d[0]),`#3a2622`)}}}{let n=p.L;X(t,p,`klinkier`,.05,n-.05,u,l+2.3,0,1.35,`#a8705c`);for(let e=1;e<13;e++)X(t,p,`klinkier`,.3,n-.4,u,l+2.3-e*.1769230769230769,0,1.35+e*.29,e%2?`#a46b57`:`#9c6350`);for(let e of[.3,n-.4])y([p.P(e,l+2.3,.2),p.P(e,l+2.3,1.35),p.P(e,l+.25,4.99)],`#7a2a28`,.95);let r=n-.55;X(t,p,`tynk`,r,r+.42,l+2.3,l+x,1.6,2.02,e),X(t,p,`tynk`,0,n,l+x-.55,l+x,1.55,2.05,e),d.q4(`tynk`,p.P(0,l+x-.02,0),p.P(n,l+x-.02,0),p.P(n,l+x-.02,2.05),p.P(0,l+x-.02,2.05),`#e9e2d4`,p.P(1,l+20,1)),N(p,4,2.65,3.75,.5,.7),R(p,.6,4.7),M(p,`BIBLIOTEKA`,1.5,4.98,1.7,.34,.06,`#f1efe8`,`#7a2a28`),i.poly([O(p,.3,0),O(p,.3,4.75),O(p,n-.4,4.75),O(p,n-.4,0),O(p,.3,0)])}{let e=Y(a[2],O(c,c.L+p.L+.1,0)),n=S(e),r=e.L,i=5.7299999999999995;d.q4(`dachowka`,n(-.45,-.55,i),n(r,-.55,i),n(r,2.5,6.35),n(-.45,2.5,6.35),o,n(3,1,-40)),d.q4(`plastik`,n(-.45,-.55,5.529999999999999),n(r,-.55,5.529999999999999),n(r,-.55,i),n(-.45,-.55,i),`#8f2a28`,n(3,3,i)),d.q4(`drewnoL`,n(-.45,-.55,5.529999999999999),n(r,-.55,5.529999999999999),n(r,.05,5.529999999999999),n(-.45,.05,5.529999999999999),`#a85a4a`,n(3,0,60)),d.q4(`plastik`,n(-.45,-.55,5.529999999999999),n(-.45,2.5,6.1499999999999995),n(-.45,2.5,6.35),n(-.45,-.55,i),`#8f2a28`,n(3,1,i)),t.tube(`metal`,n(-.45,-.62,5.67),n(r,-.62,5.67),.065,.065,7,`#8f2a28`),g(c,.15,5.6499999999999995,`#8f2a28`),g(c,c.L-.15,5.6499999999999995,`#8f2a28`),Q(t,Y(O(e,0,-2.5),O(e,r,-2.5)),l,0,r,5.9,7.65,`blacha`,`#a8403a`)}let w=E(1);{let n=Y(a[1],O(w,w.L-2.5,0));Q(t,n,l,0,n.L,0,7.65,`tynk`,e,[3.5,7.5,11.5].map(e=>C(e,1.6,3.35,1.5))),Q(t,w,l,n.L,w.L,0,x,`tynk`,e),h(w,0,w.L,.95,r)}for(let n of[0])Q(t,E(n),l,0,E(n).L,0,7.65,`tynk`,e,[3,7,11].map(e=>C(e,1.6,3.35,1.5))),h(E(n),0,E(n).L,.95,r);h(b,0,b.L,.95,r);{let e=S(w),t=w.L-2.45;d.kop(e,[0,t],[0,16.6],7.7,.07,`#9a4a46`,{e:.25,obr:o}),_(e,D,6,9,8,9.4,`#a8604a`)}{let e=O(c,-3.5,13.5),r=O(c,.6,14.4),a=Y(e,r),o=n((e[0]+r[0])/2,(e[1]+r[1])/2)-l;for(let e of[0,a.L])t.tube(`metal`,a.P(e,l+o-.2,0),a.P(e,l+o+1.7,0),.05,.05,8,`#6a3a30`);j(a,`baner zabawa`,a.L/2,o+1,a.L-.2,1.25,.06,(e,t,n)=>{xy(e,`OSP Zabawa`,t*.36,n*.38,n*.38,`#ffffff`,t*.62),xy(e,`dołącz do nas`,t*.36,n*.74,n*.2,`#e9b93a`,t*.6,600),e.strokeStyle=`#7f93bd`,e.lineWidth=n*.02;for(let r=0;r<5;r++)e.beginPath(),e.arc(t*.82,n*.5,n*(.12+r*.07),.3*r,4+.3*r),e.stroke()},`#22345f`),i.line([e,r],.08)}}else if(e.id===r2){let e=E(0),n=S(e),r=`#5b4340`;A(3.3,`tynk`,`#e9e8e4`,{4:[Z(2.2,.8,1.2,1.1,`#5a4438`,1),Z(5,1.6,1.2,1.1,`#5a4438`,2),{x:8.4,w:1,z:.03,h:2.1,pelne:`#6b4a3a`}],2:[],1:[Z(4.5,1.2,1.4,.9,`#5a4438`,2)]},[],[.35,`#9b9a94`]),M(e,`OSP`,2.35,2.42,1.7,.72,.07,null,`#c3262a`,1.02),M(e,`SUŁKÓW`,2.75,1.62,3.4,.72,.07,null,`#c3262a`,1.02);{let e=(e,t,r)=>n(e,t,r+.02*t),t=[e(-.55,-.55,3.32),e(5.8+.1,-.55,3.32),e(5.8+.1,11.4,3.32),e(-.55,11.4,3.32)];d.q4(`blacha`,...t.map(e=>[e[0],e[1]+.22,e[2]]),`#6d5552`,n(3,5,-30)),d.q4(`drewnoL`,...t,`#8a7560`,n(3,5,60));for(let e=0;e<4;e++){let i=t[e],a=t[(e+1)%4];d.q4(`plastik`,i,a,[a[0],a[1]+.24,a[2]],[i[0],i[1]+.24,i[2]],r,n(3,5,3.3))}}g(e,.15,3.3,r);{let e=n(5.2,2.2,3.5);t.tube(`metal`,e,[e[0],e[1]+1.5,e[2]],.045,.045,8,`#4a4d4f`);for(let n=0;n<6;n++){let r=n*Math.PI/3,i=[e[0],e[1]+1.05,e[2]];t.tube(`metal`,i,[i[0]+Math.cos(r)*.5,i[1],i[2]+Math.sin(r)*.5],.05,.17,10,`#4a4d4f`)}t.tube(`metal`,[e[0],e[1]+1.12,e[2]],[e[0],e[1]+1.3,e[2]],.34,.04,12,`#3c3f41`),t.tube(`metal`,e,[e[0],e[1]+2.4,e[2]],.02,.015,6,`#6a6d6f`)}}else if(e.id===i2){let e=`#e2e4e8`,n=E(0),r=S(n),a=`#6f86a8`;A(3.05,`tynk`,e,{0:[Z(2.3,1.15,1.05,1.2,a,2),Z(6.9,1.15,1.05,1.2,a,2),Z(11.6,1.25,1.05,1.2,a,2),Z(18.6,1,1,1.3,a,1)],1:[{x:3,w:1.6,z:.05,h:2.2,rama:`#e9e9e6`,n:2,d:.2},Z(6.8,2,.9,1.3,`#e9e9e6`,2)],2:[4,8,12].map(e=>Z(e,1.2,1.05,1.2,a,2))},[],[.35,`#a5a6a6`]);let o=d.dwu(r,[0,22.6],[0,10.6],3.05,.47,`#7a5953`,{e:.5,g:.35,obr:`#54403c`,sciana:e,rynna:`#4c3a36`});_(r,D,8.2,5.1,o.top-.5,o.top+.55,`#8f4a3a`),_(r,D,14.6,5.4,o.top-.5,o.top+.6,`#8f4a3a`);{let e=r(14.9,5.3,o.top);t.tube(`metal`,e,[e[0],e[1]+2.6,e[2]],.02,.015,6,`#5a5d5f`);for(let n of[1.6,2,2.4])t.tube(`metal`,[e[0]-.4,e[1]+n,e[2]],[e[0]+.4,e[1]+n,e[2]],.01,.01,5,`#5a5d5f`)}M(E(1),`SKLEP SPOŻYWCZY`,4.9,2.68,4.2,.5,.07,`#f3f1ea`,`#2f5f3a`);for(let e of[.15,22.4])g(n,e,2.8499999999999996,`#54403c`);let s=e=>k(n,e,3.1)[1]-l,c=[[3.2,2.5,`#2b2622`,`#e9e2d2`,`MIÓD
z pasieki`],[8,1.8,`#e2b53a`,`#7a2a1c`,`ŚWIEŻE
warzywa`],[13.4,5.2,`#f2f2ef`,`#22282e`,`WORKI · KASTRY · WIADRA
PLANDEKI · AKCESORIA OGRODNICZE`]];for(let[e,t,r,i,a]of c)j(n,`sulkow ${a}`,e,s(e)+1.15,t,1.35,3.15,(e,t,n)=>a.split(`
`).forEach((r,a)=>xy(e,r,t/2,n*(.34+a*.34),n*.24,i,t*.9)),r);for(let[e,r]of c)for(let a of[e-r/2,e+r/2]){let e=k(n,a,3.1,-.2);t.tube(`metal`,e,[e[0],e[1]+2.15,e[2]],.03,.03,7,`#8f9494`),i.circle([e[0],-e[2]],.05)}}else if(e.id===a2){let e=T(-10.7,10.7,-10.7,-11.2),n=S(e),r=`#b9924c`,a=`#99563f`,s=`#6a452e`,c=e.L,p=(e,t=1.4)=>Z(e,t,.95,1.35,s,2),g={1:[1.8,5,8].map(e=>p(e)),2:[3,6.5,10].map(e=>p(e)),11:[3,7].map(e=>p(e)),10:[3,7.5].map(e=>p(e)),0:[],9:[p(1.9,1.5),p(4.4,1.2)],5:[],4:[{x:2,w:1.1,z:.1,h:2.1,pelne:s},p(4.6,1.8)],7:[p(1.4,1),{x:3.2,w:1.5,z:.1,h:2.2,rama:s,n:2,d:.2}]};for(let e=0;e<o;e++){let n=E(e),i=e>=6&&e<=8;Q(t,n,l,0,n.L,0,i?3.7:3.1,`tynk`,i?r:`#ece6d6`,(g[e]??[]).filter(e=>e.x+e.w/2<n.L)),h(n,0,n.L,.1,`#8b7a66`)}let v=d.kop(n,[0,c],[0,11.8],3.1,.62,a,{e:.65,mat:`dachowka`,obr:`#6a3a2a`}),y=15.9;Y(O(e,y,-7),O(e,y,2.1));let b=S(Y(O(e,10.2,-7),O(e,10.2,2.1)));{d.dwu(b,[0,9.1],[0,5.700000000000001],3.7,.72,a,{e:.5,g:.55,mat:`dachowka`,obr:`#6a3a2a`,sciana:r,szczyty:[!1,!0]});let t=Y(O(e,10.2,2.1),O(e,y,2.1));m(t,2.85,1.7,3.55,1.25,s,`#e9dfc4`,`#8b98a0`,.12),M(t,`DOM KULTURY`,2.85,3.05,3,.4,.05,null,`#5a3a24`,.9);for(let e of[.75,4.95])f(t,e,.02,.1,3.4,`#cdb27a`,.12,.04)}{let n=3.15,r=2.55;d.q4(`dachowka`,e.P(-.6,l+r,3.5),e.P(9.4,l+r,3.5),e.P(9.4,l+n,0),e.P(-.6,l+n,0),a,e.P(4,l-30,1)),d.q4(`drewnoL`,e.P(-.6,l+r-.1,3.5),e.P(9.4,l+r-.1,3.5),e.P(9.4,l+n-.12,0),e.P(-.6,l+n-.12,0),`#8a5a3a`,e.P(4,l+40,1)),X(t,e,`drewnoL`,-.6,9.4,l+r-.2,l+r+.02,3.46,3.54,`#6a3a2a`),X(t,e,`beton`,-.3,9.4,u,l+.08,0,3.4,`#a9a59b`);for(let n of[0,3.1,6.2,9.2])t.tube(`drewnoL`,e.P(n,l,3.1),e.P(n,l+r,3.1),.09,.09,8,`#7a4a2e`),i.circle(O(e,n,3.1),.1);for(let n of[2,5]){X(t,e,`drewnoL`,n-.9,n+.9,l+.72,l+.77,1.2,1.95,`#8f6038`);for(let r of[.85,2.15])X(t,e,`drewnoL`,n-.9,n+.9,l+.42,l+.46,r,r+.28,`#8f6038`)}I(e,9,2.2,[`#f4f4f2`,`#d0202c`],1)}for(let[e,r]of[[18.6,2.6],[20,2.6]]){let i=e=>v.z(e)+.05,a=n(e-.4,r,i(r)),o=n(e+.4,r,i(r)),s=n(e+.4,r+1,i(r+1)),c=n(e-.4,r+1,i(r+1));d.q4(`szyba`,a,o,s,c,`#b9c9d4`,n(e,r,-20));for(let[e,n]of[[a,o],[o,s],[s,c],[c,a]])t.tube(`plastik`,e,n,.05,.05,6,`#4a3a32`)}_(n,D,16.8,6.5,v.top-.9,v.top+.6,`#c9805a`),x(Y(O(e,10.2,2.1),O(e,y,2.1)),1.9,4.5,.1,1,1.4,.3,`#a9a59b`)}else if(e.id===o2){let e=`#eeece6`,n=E(2),r=S(n),i=`#5a3630`,a=`#c3beb1`;A(3,`tynk`,e,{0:[Z(1.6,.9,1,1.55,i,2)],2:[Z(.95,1,1,1.6,i,2),Z(5.2,1.05,1,1.6,i,2),{x:8.55,w:1.25,z:.05,h:2.35,pelne:`#4d3a34`,n:1,m:3},{x:11.75,w:1.95,z:.05,h:2.45,pelne:`#4d3a34`,n:2,m:3}],3:[Z(2.5,1.2,1,1.4,i,2),Z(6,1.2,1,1.4,i,2)],4:[2.5,6.5,10.5,14.5].map(e=>Z(e,1.2,1,1.5,i,2))},[],[.3,`#a39f96`]);for(let[e,r,i]of[[8.55,1.25,2.4],[11.75,1.95,2.5]]){let o=e-r/2,s=e+r/2;for(let[e,r]of[[o-.32,o],[s,s+.32]])for(let o=0;o<7;o++)X(t,n,`beton`,e+(o%2?.03:0),r-(o%2?0:.03),l+i*o/7,l+i*(o+1)/7-.015,0,.06,o%2?a:`#b5afa2`);for(let e=0;e<6;e++){let s=(r+.64)/6;X(t,n,`beton`,o-.32+s*e,o-.32+s*(e+1)-.015,l+i,l+i+.28,0,.06,e%2?`#b5afa2`:a)}R(n,e,i+.32)}let o=d.dwu(r,[-3.2,14.75],[-0,8.6],3,.66,`#7a5c56`,{e:.6,g:.4,obr:`#5f3733`,sciana:e,rynna:`#6b3f3a`});for(let e of[.6,1.5])z(`#6b3a36`,Array.from({length:20},(t,n)=>-2.8+n*.9+(e>1?.45:0)),n,t=>r(t,e,o.z(e)));_(r,D,4,5.2,o.top-.6,o.top+.6,`#a86a52`),M(n,`DOM LUDOWY`,3.15,2.45,1.9,.34,.05,`#f3f1ea`,`#5a3630`),M(n,`Strumiany 254`,10.15,2.2,.5,.2,.05,`#1d3f8f`,`#ffffff`,.5),g(n,7.2,3,`#6b3f3a`);for(let e of[2.1,6.9])L(k(n,e,.7),.42,`#9a6a4a`)}else if(e.id===s2){let e=E(0),r=e.L,o=`#c98060`,s=`#1f5a37`,c=S(Y(a[3],a[0])),f=`#33383b`;for(let e=0;e<4;e++){let n=E(e),r=e===0?[]:e===2?[Z(3,1.4,1,1.3,f,2),Z(7.4,1.4,1,1.3,f,2)]:[Z(4,1.4,1,1.3,f,2),Z(9,1.4,1,1.3,f,2)];Q(t,n,l,0,n.L,0,2.9,`tynk`,`#bcc5a6`,r),Q(t,n,l,0,n.L,2.9,4.2,`tynk`,o),X(t,n,`tynk`,-.02,n.L+.02,l+2.86,l+2.98,0,.05,`#e9e2d0`),h(n,0,n.L,.3,`#7d7f7c`)}d.dwu(c,[0,14.5],[0,r],4.2,.8,`#5b4038`,{e:.55,g:.55,obr:`#46302a`,sciana:o,mat:`dachowka`});for(let t of[3.95,6.2])p(e,t,.8,3.72,2.05,1,1,`#3a3f42`,`#8fa3ad`);R(e,5.15,6.9);{let n=[[1.95,0],[2.95,1.75],[6.65,1.75],[7.95,0]],r=3.55,a=n.map(([t,n])=>O(e,t,n));for(let e=0;e<3;e++){let n=Y(a[e],a[e+1]);Q(t,n,l,0,n.L,0,r,`tynk`,`#aeb0ae`,e===1?[{x:1.95,w:1.75,z:.05,h:2.25,rama:`#202426`,n:2,d:.25},Z(.6,.55,.5,1.8,`#202426`,1)]:[]),h(n,0,n.L,.25,`#7d7f7c`),X(t,n,`plastik`,-.06,n.L+.06,l+r,l+r+.22,-.1,.12,`#3b4144`),e===1?(j(n,`abc pas`,n.L/2,2.95,n.L-.1,.78,.14,(e,t,n)=>{xy(e,`Green`,t*.42,n*.42,n*.62,`#ffffff`,t*.5),xy(e,`świeżo i lokalnie`,t*.42,n*.84,n*.2,`#e3c93a`,t*.6,600),e.fillStyle=`#d23b2f`,e.beginPath(),e.arc(t*.86,n*.5,n*.3,0,7),e.fill(),xy(e,`%`,t*.86,n*.53,n*.4,`#ffffff`)},s),X(t,n,`plastik`,0,n.L,l+2.5,l+2.56,0,.3,`#3b4144`),N(n,0,3.35,1.5,.45,.65),N(n,3,3.35,.85,.45,.5)):j(n,`abc plakat${e}`,n.L/2,1.45,1.05,1.9,.06,w2,s)}t.tri(`blacha`,[a[0][0],l+r+.2,-a[0][1]],[a[1][0],l+r+.2,-a[1][1]],[a[2][0],l+r+.2,-a[2][1]],[0,0],[1,0],[1,1],`#6d7274`),t.tri(`blacha`,[a[0][0],l+r+.2,-a[0][1]],[a[2][0],l+r+.2,-a[2][1]],[a[3][0],l+r+.2,-a[3][1]],[0,0],[1,1],[0,1],`#6d7274`),i.poly([...a,a[0]])}j(e,`abc plakat0`,1,1.55,1.15,2.05,.05,w2,s),v(e,9.1,1.6),X(t,e,`metal`,8.5,8.95,l+.7,l+1.35,0,.18,`#d9d9d4`);{let n=Y(O(e,7.95,0),O(e,10.3,0));X(t,n,`beton`,0,2.4,u,l+.12,0,1.3,`#a5a29a`),y([n.P(.3,l+.12,1.25),n.P(2.3,l+.02,1.25)],`#4f7a4a`,.9,.3)}for(let t of[2.7,7.3])L(k(e,t,2.1),.33,`#8a5a3c`);{let r=O(e,-3.4,9.6),a=n(r[0],r[1]),o=Y([r[0]-e.d[0]*.9,r[1]-e.d[1]*.9],[r[0]+e.d[0]*.9,r[1]+e.d[1]*.9]);t.tube(`metal`,[r[0],a-.2,-r[1]],[r[0],a+4.6,-r[1]],.07,.07,10,`#5a5d5f`);for(let t of[o,Y([r[0]+e.d[0]*.9,r[1]+e.d[1]*.9],[r[0]-e.d[0]*.9,r[1]-e.d[1]*.9])])j(t,`abc pylon`,.9,a-l+3.7,1.6,1.15,.1,(e,t,n)=>{e.fillStyle=`#e3c93a`,e.beginPath(),e.moveTo(t*.5,n*.08),e.lineTo(t*.84,n*.56),e.lineTo(t*.16,n*.56),e.fill(),xy(e,`ABC`,t/2,n*.78,n*.34,`#ffffff`,t*.9)},s);i.circle(r,.1)}}else if(e.id===c2){let e=E(1),n=E(0),r=S(e),a=`#8f464a`,s=`#24282b`,c=`#3c9148`,f=e.L,p=n.L,m=[Z(1.95,3.5,4.65,1.95,s,4),Z(7.1,1.15,4.65,1.95,s,1),Z(10.7,3.9,4.65,1.95,s,4),Z(6.9,2.1,.5,2.6,s,2),Z(9.4,1.7,.5,2.6,s,1),{x:11.6,w:1.5,z:.05,h:2.6,rama:s,n:2,d:.2}],_=[Z(p-1.95,3.5,4.65,1.95,s,4),Z(6.6,1.3,4.65,1.4,s,1),Z(2.6,1.3,4.65,1.4,s,1),Z(5.6,2.2,.5,2.4,s,2),Z(2.2,1.6,.9,1.5,s,2)];for(let e=0;e<o;e++){let n=E(e),r=e===1?m:e===0?_:e===2?[Z(2.6,1.6,4.65,1.4,s,2),Z(2.6,1.6,1,1.5,s,2)]:n.L>4?[Z(n.L/2,1.5,4.65,1.4,s,2),Z(n.L/2,1.5,1,1.4,s,2)]:[];Q(t,n,l,0,n.L,0,6.9,`siding`,`#53575b`,r),h(n,0,n.L,.25,`#3c3f42`);for(let[e,r]of[[3.25,3.75],[4.05,4.42]])X(t,n,`plastik`,-.03,n.L+.03,l+e,l+r,0,.05,a);for(let[r,i]of e===0?[[3.4,5.8],[7.4,p-3.8]]:e===1?[[3.75,6.45],[7.75,8.7]]:[])for(let e of[4.75,5.35,5.95])X(t,n,`plastik`,r,i,l+e,l+e+.4,0,.045,a)}d.kop(r,[0,f],[0,14.3],6.9,.36,`#454b50`,{e:.95,obr:`#2f3437`});{let e=r(10.4,8,9);t.box(`tynk`,e[0],e[1]-.8,e[2],.7,1.4,.5,D,`#5d6063`)}{for(let n of[.7,5.2])X(t,e,`plastik`,n,n+.3,u,l+3.35,0,1.25,`#3a3e41`);X(t,e,`plastik`,.58,5.62,l+3.35,l+4.5,0,1.37,c),M(e,`Żabka`,3.3,3.93,3,.95,1.3900000000000001,c,`#ffffff`,.86);let n=Y(O(e,1,1.1),O(e,5.2,1.1));Q(t,n,l,0,n.L,0,3.35,`plastik`,s,[Z(.75,1.3,.15,2.95,s,1),{x:2.1,w:1.25,z:.04,h:3.05,rama:s,n:2,d:.16},Z(3.45,1.3,.15,2.95,s,1)]),N(n,1,.75,1.25,.9,1.25,.02),N(n,5,3.45,1.25,.9,1.25,.02),X(t,e,`beton`,.49999999999999994,5.7,u,l+.04,0,1.85,`#9a9890`),i.poly([O(e,.7,0),O(e,.7,1.25),O(e,5.5,1.25),O(e,5.5,0),O(e,.7,0)])}X(t,e,`plastik`,5.75,10.35,l+3.35,l+4.4,0,.3,c),M(e,`sklep · kawa · przekąski`,8.05,3.9,4,.55,.32,c,`#ffffff`,.74),M(e,`USŁUGI`,11.85,3.9,2.4,.85,.25,`#3f6194`,`#ffffff`,.5),M(n,`Żabka`,p-2.2,3.9,3,.95,.2,c,`#ffffff`,.86);for(let[t,r]of[[e,1.95],[n,p-1.95]])for(let e=0;e<4;e++)M(t,[`STUDIO`,`URODY`,`FRYZJER`,`KOSMETYKA`][e],r-1.3+e*.87,5.35+e%2*.5,.74,.4,-.08,`#1e2123`,`#e9e7e0`,.42);for(let t=0;t<4;t++)N(e,t,9.25+t*.97,5.6,.7,1.3,-.07);v(n,9,3),g(e,13.2,6.6000000000000005,`#2f3437`),g(n,.2,6.6000000000000005,`#2f3437`)}else if(e.id===l2){let e=Y(a[0],w(14.4,0)),n=S(e),r=`#f1efea`,o=`#77604f`,s=`#ad7347`,c=`#6d5648`,f=3.95;A(f,`tynk`,r,{0:[((e,t,n,r,i=2)=>({...Z(e,t,n,r,s,i),szklo:`#79c93f`}))(1.8,1.15,1.05,1.5),{x:5.6,w:1.6,z:.05,h:2.2,pelne:s,n:2,m:3}],12:[],11:[{x:e.L*0+6.6,w:.95,z:.05,h:2.1,pelne:`#8a5a34`,m:3},{x:9.2,w:.95,z:.05,h:2.1,pelne:`#8a5a34`,m:3},Z(3,1.2,1.1,1.2,s,2),Z(13,1.2,1.1,1.2,s,2)],3:[],6:[{x:2.2,w:3.2,z:.15,h:2.5,rama:s,n:3}],8:[{x:2.4,w:3.8,z:.15,h:2.5,rama:s,n:3}],9:[{x:2.6,w:3.6,z:.15,h:2.5,rama:s,n:3},{x:6,w:1.6,z:.05,h:2.5,rama:s,n:2,d:.22},{x:8.9,w:2.4,z:.15,h:2.5,rama:s,n:2}]},[],[.42,o]),d.kop(n,[0,14.4],[0,14.1],f,.62,c,{e:.95,mat:`dachowka`,obr:`#3f332c`,rynna:`#2b2826`});{let e=S(Y(w(0,16.5),w(0,13.5)));d.dwu(e,[0,3],[0,3.45],f,.5,c,{e:.35,g:.35,mat:`dachowka`,obr:`#3f332c`,sciana:r,szczyty:[!0,!1]})}{let e=S(Y(w(3,8),w(3,0))),n=Y(w(3,0),w(8.6,0));Q(t,n,l,0,5.6,f,5.75,`tynk`,r);for(let[e,n]of[[w(3,5),w(3,0)],[w(8.6,0),w(8.6,5)]]){let i=Y(e,n);Q(t,i,l,0,i.L,f,5.75,`tynk`,r)}d.dwu(e,[0,8],[0,5.6],5.75,.72,c,{e:.65,g:.75,mat:`dachowka`,obr:`#3f332c`,sciana:r,szczyty:[!1,!0]});for(let e of[1.85,3.9])p(n,e,1,3.95,2.05,1,1,s,`#8fa39a`);R(n,2.9,6.6);let a=(e,t,r=2.55)=>n.P(2.8-Math.cos(e)*r,l+t,Math.sin(e)*r*.86);for(let e=0;e<18;e++){let i=e/18*Math.PI,o=(e+1)/18*Math.PI;t.quad(`tynk`,a(i,3.55),a(o,3.55),a(o,3.8),a(i,3.8),r),t.tri(`beton`,n.P(2.8,l+3.8,0),a(i,3.8),a(o,3.8),[0,0],[1,0],[1,1],`#b9b4a8`),t.tri(`tynk`,n.P(2.8,l+3.55,0),a(o,3.55),a(i,3.55),[0,0],[1,0],[1,1],r)}if(y(Array.from({length:19},(e,t)=>a(t/18*Math.PI,3.8,2.4699999999999998)),`#1f2224`,.95,.14),t.fine)for(let e=1;e<18;e+=2){let r=a(e/18*Math.PI,4.3,2.4899999999999998),i=n.r;for(let e=0;e<10;e++){let n=e/10*6.2832,a=(e+1)/10*6.2832;t.tube(`metal`,[r[0]+i[0]*Math.cos(n)*.15,r[1]+Math.sin(n)*.15,r[2]+i[2]*Math.cos(n)*.15],[r[0]+i[0]*Math.cos(a)*.15,r[1]+Math.sin(a)*.15,r[2]+i[2]*Math.cos(a)*.15],.01,.01,4,`#1f2224`,!1)}}t.tube(`tynk`,n.P(1.4999999999999998,l-.3,1.55),n.P(1.4999999999999998,l+3.55,1.55),.19,.19,18,r),t.tube(`cokol`,n.P(1.4999999999999998,l-.3,1.55),n.P(1.4999999999999998,l+.4,1.55),.22,.22,18,o),i.circle(O(n,1.4999999999999998,1.55),.22)}for(let[e,n]of[[12.7,.5],[14.1,1.6]]){let a=w(e,n);t.tube(`tynk`,[a[0],u,-a[1]],[a[0],l+f,-a[1]],.19,.19,16,r),i.circle(a,.2)}for(let[e,n,r]of[[8,2.4,4.2],[9,5.6,9.4]]){let i=E(e);X(t,i,`plastik`,n-r/2,n+r/2,l+2.85,l+3.6,0,.22,`#3c9148`),M(i,`Żabka`,n,3.23,2.1,.66,.24,`#3c9148`,`#ffffff`,.86)}for(let e of[1.6,3.6])N(E(9),e>2?5:1,e,1.3,.8,1.1,-.09);_(n,D,5.2,7.8,7.6,9.2,`#7a5a48`),_(n,D,7.6,9,7.2,8.9,`#7a5a48`),g(e,.12,3.5500000000000003,`#2b2826`)}else if(e.id===d2){let e=Y(a[0],a[2]),n=`#4c5359`,r=4.55,i=`#1f2326`,s=[{x:2.6,w:1.75,z:.1,h:2.45,rama:i,n:2},{x:4.5,w:1.9,z:.04,h:2.5,rama:i,n:2,d:.3},{x:6.2,w:1.3,z:.1,h:2.45,rama:i,n:1}],c=[Z(13.6,2.4,.1,2.5,i,2),{x:16.4,w:1.7,z:.04,h:2.5,rama:i,n:2,d:.25},Z(19.2,2.4,.1,2.5,i,2)];Q(t,e,l,0,1.6,0,r,`plastik`,`#c9c9c6`),Q(t,e,l,1.6,e.L,0,r,`plastik`,n,[...s,...c]);for(let e=2;e<o;e++){let r=E(e),a=[];for(let e=4;e<r.L-3;e+=7)a.push(Z(e,2.6,.9,1.7,i,2));e===2&&a.push({x:21.5,w:1.6,z:.04,h:2.4,rama:i,n:2,d:.2},{x:28.5,w:1.6,z:.04,h:2.4,rama:i,n:2,d:.2}),Q(t,r,l,0,r.L,0,5.75,`plastik`,n,a.filter((e,t)=>!a.some((n,r)=>r>t&&Math.abs(e.x-n.x)<(e.w+n.w)/2+.1)))}let f=(e,n)=>{for(let r=1.6;r<e.L;r+=2.4)X(t,e,`plastik`,r-.012,r+.012,l+2.75,l+n,0,.006,`#30353a`);for(let n of[2.72,3.6])X(t,e,`plastik`,0,e.L,l+n,l+n+.024,0,.006,`#30353a`);X(t,e,`plastik`,-.05,e.L+.05,l+n,l+n+.16,-.25,.08,`#2c3135`),h(e,0,e.L,.02,`#33383c`)};f(e,r);for(let e=2;e<o;e++)f(E(e),5.75);X(t,e,`plastik`,7,12.2,l,l+1.15,0,.03,`#363c41`);{let e=a.map((e,t)=>[e[0],l+(t<3?r:5.75)+.05,-e[1]]);d.q4(`blacha`,e[0],e[2],e[3],e[4],`#8d9294`,[e[0][0],l-60,e[0][2]])}j(e,`lewiatan qp`,4.85,3.72,5.9,.92,.22,(e,t,n)=>{xy(e,`LEWIATAN`,t*.6,n*.54,n*.72,`#2456a5`,t*.62,900),e.fillStyle=`#2456a5`,e.beginPath(),e.ellipse(t*.14,n*.5,t*.1,n*.44,0,0,7),e.fill(),xy(e,`L`,t*.14,n*.54,n*.72,`#e9c22e`,t,900)},`#e9c22e`);for(let t=0;t<4;t++)N(e,4,2.05+t%2*.75,.75+Math.floor(t/2)*.95,.6,.85,-.1);N(e,1,6.2,1.9,.6,.5,-.1),X(t,e,`beton`,1.5,7.2,u,l+.03,0,1.3,`#a09d95`),ee(e,[1.3,7.4,8.9,10.4,11.9],1.1,`#c62f2b`,.07,.95);{let e=E(2);j(e,`pizza`,21.5,3.25,3,.75,.12,(e,t,n)=>{xy(e,`MeM Pizza`,t/2,n*.54,n*.6,`#ffffff`,t*.9)},`#9c2f2a`),M(e,`STOMATOLOGIA`,28.5,3.25,3.4,.6,.1,`#eceeee`,`#2f6a86`,.6)}}else if(e.id===u2){let e=`#e9e9e6`,n=`#1e2225`,r=3.45,a=[0,1,2].map(e=>4.25+e*r),s=15.450000000000001;for(let c=0;c<o;c++){let o=E(c),d=o.L>5.5,f=o.L>9;if(!d){Q(t,o,l,0,o.L,0,s,`tynk`,e),h(o,0,o.L,.3,`#77797a`);continue}let p=Math.max(2,Math.round((o.L-1.6)/1.15)),m=[];if(c===6||c===5)for(let e=2;e<o.L-1.6;e+=3.4)m.push({x:e,w:2.7,z:.15,h:2.65,rama:n,n:2,d:.2});else for(let e=2.2;e<o.L-1.4;e+=4.6)m.push(Z(e,1.8,1.1,1.3,`#d9dad8`,3));Q(t,o,l,0,o.L,0,4.1,`tynk`,e,m),h(o,0,o.L,.3,`#77797a`);for(let[i,s]of a.entries())if(Q(t,o,l,0,o.L,i?a[i-1]+r-0:4.1,s+0,`tynk`,e),Q(t,o,l,0,o.L,s,s+r,`plastik`,f?`#4a4d50`:e,[{x:o.L/2,w:o.L-1.4,z:s+.12,h:1.95,rama:n,n:p,d:.12,szklo:`#5e8ed6`}]),f)for(let e=3;e<o.L-1;e+=2.3)X(t,o,`plastik`,e-.01,e+.01,l+s+2.12,l+s+r,0,.006,`#303336`);Q(t,o,l,0,o.L,14.600000000000001,s,`tynk`,e),X(t,o,`tynk`,-.02,o.L+.02,l+s-.9,l+s,0,.14,e);for(let n of[.35,o.L-.35])X(t,o,`tynk`,n-.37,n+.37,l+4.1,l+s,0,.1,e);if(X(t,o,`metal`,-.05,o.L+.05,l+s,l+s+.07,-.3,.18,`#8d9092`),c===8)for(let e=1.2;e<o.L;e+=4.2){let n=o.P(e,0,.55);t.tube(`metal`,[n[0],u,n[2]],[n[0],l+4.1-.1,n[2]],.24,.24,18,`#5a5e61`),i.circle([n[0],-n[2]],.25)}c===8&&X(t,o,`tynk`,0,o.L,l+4.1-.7,l+4.1+.15,0,.85,e)}{let e=l+s-.35;for(let[t,n,r,i]of[[-12.9,.9,-15.2,12.3],[.9,7.6,-15.7,12.5],[7.6,20,-17.5,-4.9],[20,28.3,-20,-3.4],[1.8,7.6,-17.4,-15.7]]){let a=[w(t,r),w(n,r),w(n,i),w(t,i)].map(t=>[t[0],e,-t[1]]);d.q4(`blacha`,...a,`#9a9d9f`,[a[0][0],e-50,a[0][2]])}let n=w(-6,-3),r=w(14,-11);for(let[i,a]of[n,r])t.box(`tynk`,i,e,-a,6,2.6,5,D,`#d9d9d6`)}{let e=E(6),n=E(5);j(e,`lewiatan gr`,4.6,3.45,5.6,.85,.16,(e,t,n)=>{xy(e,`LEWIATAN`,t/2,n*.54,n*.74,`#2456a5`,t*.9,900)},`#e9c22e`),M(e,`APTEKA`,12.1,3.45,3.4,.75,.14,`#2f8a4a`,`#ffffff`,.7),M(n,`PRZYCHODNIA`,16,3.45,5,.75,.14,`#eef0ef`,`#2a6a8a`,.66),j(n,`lewiatan gr`,n.L-4.5,3.45,5.6,.85,.16,()=>{},`#e9c22e`);for(let[n,r]of[[0,1]]){let i=e.P(15.1,l+4.6,.75+n*r);for(let[n,r]of[[.9,.3],[.3,.9]])t.box(`swiatlo`,i[0],i[1]-r/2,i[2],n,r,.14,Math.atan2(e.d[1],e.d[0]),`#35b35a`,!0);t.tube(`metal`,e.P(15.1,l+4.6,0),i,.03,.03,6,`#7d8082`)}for(let t=2;t<13;t+=3.4)N(e,Math.round(t),t+.6,1.3,.9,1.2,-.13)}}else if(e.id===f2){let e=E(2),n=E(3),r=S(e),a=`#dccaa2`,o=`#5f9f50`,s=`#97564c`,c=`#4a3328`,f=e.L,p=e=>Z(e,.55,.4,2.3,c,1,3);A(4.2,`tynk`,a,{2:[p(2.8),p(5.2),p(8.9),p(11),p(12.8),{x:15,w:1.75,z:.45,h:1.7,pelne:`#9d9484`,m:9,d:.08},{x:18.95,w:1.6,z:.42,h:2.05,rama:`#33383b`,n:2,d:.2}],1:[Z(3,1.3,1,1.4,c,2),Z(7,1.3,1,1.4,c,2)],0:[Z(2.5,1.3,1,1.4,c,2),Z(7,1.3,1,1.4,c,2)],5:[Z(3,1.3,1,1.4,c,2),Z(7,1.3,1,1.4,c,2)]},[],[.4,`#8c7f6a`]),d.dwu(r,[0,f],[0,10.1],4.2,.74,s,{e:.6,g:.75,mat:`dachowka`,obr:`#7a3a30`,sciana:a,rynna:`#6a3a2f`});{let e=S(Y(w(.1,-10.35),w(.1,4.9)));d.dwu(e,[0,15.25],[0,10.4],4.2,.7,s,{e:.55,g:.55,mat:`dachowka`,obr:`#7a3a30`,sciana:a,rynna:`#6a3a2f`,szczyty:[!0,!1]})}{let n=S(Y(O(e,13.7,-6),O(e,13.7,0)));d.dwu(n,[0,6],[0,8.600000000000001],4.2,.72,s,{e:.7,g:1.1,mat:`dachowka`,obr:`#7a3a30`,sciana:a,rynna:`#6a3a2f`,szczyty:[!1,!0]}),m(e,18,2.9,4.05,1.45,c,`#cbb68a`,`#54606a`,.12);for(let n of[13.899999999999999,22.1])t.tube(`drewnoL`,e.P(n,l+3.3,.05),e.P(n+(n<18?.55:-.55),l+4.55,1),.07,.07,6,`#6a3a2a`)}for(let[r,i,a]of[[e,13.3,f+.06],[n,-.06,5.4]])X(t,r,`plastik`,i,a,l+2.95,l+3.85,0,.14,o);j(e,`delikatesy`,18,3.4,4.4,.78,.16,(e,t,n)=>{e.fillStyle=`#ffffff`,e.beginPath(),e.roundRect(t*.04,n*.08,t*.92,n*.84,n*.35),e.fill(),xy(e,`Delikatesy Centrum`,t/2,n*.54,n*.5,`#2f8a34`,t*.84)},o),M(n,`Delikatesy Centrum`,2.7,3.4,4.2,.6,.16,o,`#ffffff`,.7),X(t,n,`tynk`,0,5.4,l+.4,l+2.95,0,.03,`#f0efeb`);for(let e=0;e<4;e++)N(n,[3,1,4,3][e],.85+e*1.25,1.75,.95,1.25,.07);j(n,`silownia`,5.2,5.75,1.9,1.5,.12,(e,t,n)=>{xy(e,`SIŁOWNIA`,t/2,n*.36,n*.26,`#ffffff`,t*.9),xy(e,`I PIĘTRO`,t/2,n*.68,n*.2,`#e9b93a`,t*.8)},`#22262a`),v(n,2.9,4.3),v(n,2.9,5.05),M(e,`strefa piękna`,20.95,2.25,1.35,.42,.06,`#e6eef2`,`#5b6f7a`,.5),P(e,0,21.5,1.5,.7,.9),M(e,`WEJŚCIE`,17.45,1.7,.5,.3,.05,`#ffffff`,`#2f8a34`,.4);{let n=13.5;X(t,e,`beton`,n,21.4,u,l+.42,0,1.7,`#a8a49a`),x(e,21.38,22.4,.42,3,1.2,0,`#a8a49a`),y([e.P(13.55,l+.42,.1),e.P(13.55,l+.42,1.64),e.P(21.299999999999997,l+.42,1.64)],`#3a3d3f`,1,.5),[`Świeże owoce`,`Mięso i wędliny`,`Gazetka tygodnia`].forEach((t,n)=>j(e,`delik baner${n}`,14.85+n*2.55,.9199999999999999,2.3,.85,1.72,(e,r,i)=>{if(n<1)Sy(e,r,i,19,16,.4);else{e.fillStyle=n===1?`#5a241c`:`#f0c33a`,e.fillRect(0,0,r,i);for(let t=0;t<6;t++)e.fillStyle=n===1?[`#c9685a`,`#e39a88`][t%2]:[`#c9402f`,`#ffffff`][t%2],e.beginPath(),e.ellipse(r*(.1+t*.16),i*.72,r*.07,i*.18,.3,0,7),e.fill()}xy(e,t,r/2,i*.26,i*.3,n===1?`#ffffff`:`#8a1f1a`,r*.9)},`#d8402f`)),i.poly([O(e,n,0),O(e,n,1.7),O(e,21.4,1.7),O(e,21.4,0),O(e,n,0)])}_(r,D,9,6,6.8,8.6,`#a8604a`);for(let t of[.15,13.2])g(e,t,3.9000000000000004,`#6a3a2f`)}else if(e.id===p2){let e=E(0),n=S(e),r=`#f0eee8`,a=`#c67d56`,o=3.15;A(o,`tynk`,r,{0:[Z(2.7,2,.75,1.5,`#e9e9e6`,2),{x:6.95,w:1.75,z:.05,h:2.45,rama:`#26292b`,n:2,d:.25},Z(11.8,1.6,.75,1.5,`#e9e9e6`,2)],1:[Z(3,1.2,1.1,1.1,`#e9e9e6`,2),Z(7,1.2,1.1,1.1,`#e9e9e6`,2)],2:[Z(4,1.2,1.1,1.1,`#e9e9e6`,2),Z(9,1.2,1.1,1.1,`#e9e9e6`,2)],3:[Z(5,1.2,1.1,1.1,`#e9e9e6`,2)]},[],[.22,`#a89f8f`]);let s=d.kop(n,[0,e.L],[0,10.1],o,.78,a,{e:.8,mat:`dachowka`,obr:`#6a4232`,rynna:`#5a3c30`});{let t=S(Y(O(e,3.67,-5),O(e,3.67,1.75)));d.dwu(t,[0,6.75],[0,6.6],o,.62,a,{e:.35,g:0,mat:`dachowka`,obr:`#6a4232`,rynna:`#5a3c30`,szczyty:[!1,!0],sciana:r});let n=S(e);d.q4(`dachowka`,n(3.2199999999999998,-2.2,2.9499999999999997),n(10.719999999999999,-2.2,2.9499999999999997),n(7.87,-1.1,4.7),n(6.069999999999999,-1.1,4.7),a,n(6.97,1,-20))}for(let n of[4.05,9.9])t.tube(`tynk`,e.P(n,u,1.5),e.P(n,l+o,1.5),.17,.17,16,`#f4f2ec`),i.circle(O(e,n,1.5),.18);X(t,e,`drewnoL`,3.6,10.35,l+o-.22,l+o-.02,1.35,1.65,`#6a4232`),j(e,`zak`,6.95,2.84,3.6,.5,1.78,(e,t,n)=>{xy(e,`DELIKATESY`,t*.34,n*.55,n*.56,`#ffffff`,t*.5,600),xy(e,`ŻAK`,t*.82,n*.55,n*.66,`#ffffff`,t*.25),[`#d9402f`,`#e9b93a`,`#3f7ac0`].forEach((r,i)=>{e.fillStyle=r,e.beginPath(),e.arc(t*(.62+i*.025),n*(.42+i%2*.2),n*.17,0,7),e.fill()})},`#33363a`),j(e,`zak2`,12.7,2.6,1.9,.4,.12,(e,t,n)=>{xy(e,`TOP`,t*.24,n*.55,n*.7,`#d9402f`,t*.35),xy(e,`MARKET`,t*.68,n*.55,n*.5,`#ffffff`,t*.5,600)},`#2f6a4a`),j(e,`zak witr`,2.7,1.5,1.8,1.3,-.06,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#f3f5f1`),r.addColorStop(1,`#cfe3bd`),e.fillStyle=r,e.fillRect(0,0,t,n),Sy(e,t,n,5,9,.66);for(let[r,i]of[[.42,`#e0705a`],[.58,`#f0a84a`],[.74,`#8fbf4f`]])e.fillStyle=i,e.fillRect(t*r,n*.28,t*.1,n*.42),e.fillStyle=`#ffffffaa`,e.fillRect(t*r,n*.28,t*.03,n*.42)}),j(e,`zak witr`,11.8,1.5,1.45,1.3,-.06,()=>{});for(let[t,n]of[4.55,5.25,8.35,9.05,9.6].entries())P(e,t,n,1.55,.62,.85);N(e,3,6.45,1.4,.4,.55,-.16),N(e,1,6.45,.8,.4,.4,-.16);{let n=k(e,10.4,.6);t.tube(`metal`,n,[n[0],n[1]+.85,n[2]],.17,.21,14,`#d8743a`);let r=k(e,5.6,.75);for(let n of[-1,1])t.box(`plastik`,r[0]+e.r[0]*.02,r[1],r[2]+n*.12,.5,.75,.03,Math.atan2(e.d[1],e.d[0]),`#f2f2ef`)}for(let e of[2.9,9.8]){let r=e=>s.z(e)+.04,i=n(e-.4,2,r(2)),a=n(e+.4,2,r(2)),o=n(e+.4,2.9,r(2.9)),c=n(e-.4,2.9,r(2.9));d.q4(`szyba`,i,a,o,c,`#aebfc9`,n(e,2,-20));for(let[e,n]of[[i,a],[a,o],[o,c],[c,i]])t.tube(`plastik`,e,n,.05,.05,6,`#7a7d7f`)}_(n,D,8.4,3.3,5,7.5,`#b8583a`),_(n,D,4.2,6.6,5.4,7.4,`#b8583a`)}else if(e.id===m2){let e=E(3),n=S(e),r=e.L,a=`#e2cfa6`,o=`#6a4038`,s=`#6a4030`,c=`#efe8d6`,u=2.65,f=r-3,p=(e,t,n,r)=>m(e,t,.85,n,r,s,c,`#7d8c92`,.13);Q(t,e,l,u,f,0,7.8,`tynk`,a,[Z(4.4,2.1,.7,2.1,`#3a2f2a`,2),{x:7.3,w:1.75,z:.05,h:2.6,rama:`#3a2f2a`,n:2,d:.25},Z(9.95,2.1,.7,2.1,`#3a2f2a`,2),Z(4.1,1.35,3.85,2.35,s,2),Z(7.25,1.85,3.85,2.35,s,2),Z(10.15,1.85,3.85,2.35,s,2)]);for(let[n,s]of[[0,u],[f,r]]){let r=[[n,0],[n,.55],[n+.55,1.1],[s-.55,1.1],[s,.55],[s,0]].map(([t,n])=>O(e,t,n));for(let e=0;e<5;e++){let n=Y(r[e],r[e+1]);n.L<.1||(Q(t,n,l,0,n.L,0,7.8,`tynk`,a),h(n,0,n.L,.45,`#8a6a54`),e===2&&(p(n,n.L/2,.95,1.95),p(n,n.L/2,4.55,1.65)),X(t,n,`plastik`,-.05,n.L+.05,l+3.55,l+3.72,0,.3,`#5b2f2a`))}let c=(t,n,r)=>e.P(t,l+r,n);d.q4(`dachowka`,c(n-.25,1.5,3.1),c(s+.25,1.5,3.1),c(s,1.05,3.62),c(n,1.05,3.62),o,c(n+1,0,-20)),d.q4(`drewnoL`,c(n-.25,1.5,3.07),c(s+.25,1.5,3.07),c(s,0,3.4),c(n,0,3.4),`#7a5a44`,c(n+1,0,30)),i.poly([...r,r[0]])}for(let e of[0,1,2]){let n=E(e);Q(t,n,l,0,n.L,0,7.8,`tynk`,a,[3,8,13].filter(e=>e<n.L-1).flatMap(e=>[Z(e,1.4,.95,1.5,s,2),Z(e,1.4,4.2,1.5,s,2)])),h(n,0,n.L,.45,`#8a6a54`)}h(e,u,6.3,.3,`#8a6a54`),h(e,8.3,f,.3,`#8a6a54`);let v=d.kop(n,[0,r],[-.7,16.1],7.8,.52,o,{e:.8,mat:`dachowka`,obr:`#4a2c26`});{let n=S(Y(O(e,4.7,-7),O(e,4.7,.3))),r=Y(O(e,4.7,.3),O(e,9.9,.3));Q(t,r,l,0,5.2,7.5,9.3,`tynk`,a,[{x:2.6,w:1.5,z:7.75,h:1.5,rama:s,n:2,m:1}]);for(let[n,r]of[[4.7,0],[9.9,1]]){let i=r?Y(O(e,n,.3),O(e,n,-4)):Y(O(e,n,-4),O(e,n,.3));Q(t,i,l,0,i.L,7.5,9.3,`tynk`,a)}d.dwu(n,[0,7.3],[0,5.2],9.3,.5,o,{e:.45,g:.45,mat:`dachowka`,obr:`#4a2c26`,sciana:a,szczyty:[!1,!0]}),m(r,2.6,.7,9.45,.7,s,c,`#4a5257`,.08),X(t,r,`beton`,.4,4.8,l+7.55,l+7.72,0,1,`#c9bfa8`),y([r.P(.45,l+7.72,.05),r.P(.45,l+7.72,.95),r.P(4.75,l+7.72,.95),r.P(4.75,l+7.72,.05)],`#33302c`,.95);for(let[e,t]of[1.55,3.6].entries())M(r,[`biuro`,`nieruchomości`][e],t,8.22,1.9,.72,1,`#f1f1ee`,`#3a5a78`,.4)}X(t,e,`beton`,2.6,f+.05,l+3.45,l+3.65,0,1.05,`#c9bfa8`),y([e.P(u,l+3.65,1),e.P(f,l+3.65,1)],`#33302c`,1),[[`STUDIO FRYZUR`,`#e9f0ee`,`#2f8a86`],[`KOSMETYKA`,`#3f8fae`,`#ffffff`],[`FIZJOTERAPIA`,`#f1f1ee`,`#4a7a3a`],[`MASAŻ`,`#f4f2ea`,`#8a4a6a`]].forEach(([t,n,r],i)=>M(e,t,3.8+i*2.24,4.18,2.05,.8,1.04,n,r,.36)),M(e,`uroda i zdrowie`,5.8,6.45,3,.45,.07,`#c63a78`,`#ffffff`,.62),M(e,`APTEKA`,4.95,3.08,4.3,.62,.2,`#b52f2c`,`#ffffff`,.8),M(e,`ALKOHOLE`,9.35,3.08,4.1,.62,.2,`#22356f`,`#ffffff`,.74);for(let t of[3.75,5])N(e,t<4?4:2,t,1.75,.7,1.1,-.07);for(let t of[9.4,10.5])N(e,t<10?2:1,t,1.75,.7,1.1,-.07);x(e,5.9,8.7,.05,1,1.5,.3,`#a5a199`);for(let[e,t]of[[2.2,4],[r-2.4,5],[7,9]])_(n,D,e,t,8.6,v.top+.5,`#8a4a3a`);for(let t of[2.77,f-.12])g(e,t,7.3999999999999995,`#4a2c26`)}else if(e.id===h2){let e=T(0,0,14.4,0),n=S(e),r=`#ece4d2`,a=`#b79c7e`,o=`#5f4b40`,s=e=>Z(e,1,2.15,.55,`#4a3a30`,2);Q(t,e,l,0,14.4,0,4.1,`tynk`,r,[s(2.6),s(5.6),s(8.4),{x:4.1,w:1,z:.05,h:2.1,pelne:`#6a3f28`,m:4},{x:8.9,w:1,z:.05,h:2,pelne:`#6a3f28`,m:4}]);for(let e of[5,6,7]){let n=E(e);Q(t,n,l,0,n.L,0,4.1,`tynk`,r,Array.from({length:4},(e,t)=>s(2.5+t*4)).filter(e=>e.x<n.L-1))}for(let n of[e,E(5),E(6),E(7)]){h(n,0,n.L,.1,`#7a6a58`);for(let r of[.35,.95,1.55,2.9]){let i=n===e?[[3.6,4.6],[8.4,9.4]]:[],o=0;for(let[e,s]of r<2?i:[])X(t,n,`tynk`,o,e,l+r,l+r+.26,0,.03,a),o=s;X(t,n,`tynk`,o,n.L,l+r,l+r+.26,0,.03,a)}}d.kop(n,[0,14.4],[0,18.5],4.1,.42,o,{e:.75,mat:`dachowka`,obr:`#4a3a30`});{let n=10.2,r=13.4,a=Y(O(e,n,2.4),O(e,r,2.4)),s=Y(O(e,n,0),O(e,n,2.4)),c=Y(O(e,r,2.4),O(e,r,0));Q(t,a,l,0,3.2,0,2.75,`kamienie`,`#ddd5c9`,[{x:1.6,w:2,z:.04,h:2.25,rama:`#5a3524`,n:2,d:.2}]);for(let e of[s,c])Q(t,e,l,0,2.4,0,2.75,`kamienie`,`#ddd5c9`,[Z(1.2,.9,.9,1.2,`#5a3524`,1)]);d.kop(S(a),[0,3.2],[0,3.2],2.75,.5,o,{e:.55,mat:`dachowka`,obr:`#4a3a30`}),M(a,`SKLEP SPOŻYWCZY`,1.6,2.5,2.6,.32,.06,`#6a3a24`,`#f3e6c8`,.7),N(a,1,1.1,1.3,.45,.6,-.12),X(t,a,`beton`,-.2,3.4,u,l+.04,0,.9,`#9d978c`),i.poly([O(e,n,0),O(e,n,2.4),O(e,r,2.4),O(e,r,0),O(e,n,0)])}M(e,`MOTO · SKUTERY`,6.4,1.3,1.9,.5,.06,`#e9e4d8`,`#33383c`,.5)}else if(e.id===g2){let e=Y(a[8],a[0]),n=S(e),r=`#ead9a6`,i=`#6e3d36`,s=`#94735f`;for(let e=0;e<o;e++){let n=E(e),i=[];if(n.L>5)for(let e=2.2;e<n.L-1.2;e+=3.6)i.push(Z(e,1.35,1,1.4,`#5a2f28`,2));e===8&&(i.splice(2,1),i.push({x:8.9,w:1.5,z:.05,h:2.3,rama:`#5a2f28`,n:2,d:.2})),Q(t,n,l,0,n.L,0,3.95,`tynk`,r,i.filter((e,t)=>!i.some((n,r)=>r>t&&Math.abs(e.x-n.x)<(e.w+n.w)/2+.1))),h(n,0,n.L,.35,`#8a6a54`)}let c=d.kop(n,[0,17],[0,11.6],3.95,.46,s,{e:.75,obr:i});d.kop(S(Y(w(11.3,9.8),w(11.2,20.2))),[0,10.3],[0,4.6],3.95,.4,s,{e:.5,obr:i});{let n=Y(O(e,3.9,.12),O(e,9.3,.12)),a=S(Y(O(e,3.9,-6.5),O(e,3.9,.12)));Q(t,n,l,0,5.4,3.0500000000000003,5.5,`tynk`,r);for(let[n,i]of[[3.9,0],[9.3,1]]){let a=i?Y(O(e,n,.12),O(e,n,-4)):Y(O(e,n,-4),O(e,n,.12));Q(t,a,l,0,a.L,3.45,5.5,`tynk`,r)}d.dwu(a,[0,6.6],[0,5.4],5.5,.68,s,{e:.55,g:.6,obr:i,sciana:r,szczyty:[!1,!0]}),p(n,2.85,1.75,3.95,1.85,1,1,`#5a2a26`,`#3c4347`,.02),X(t,n,`drewnoL`,1.7,1.95,l+3.9,l+5.85,0,.07,i),X(t,n,`drewnoL`,3.76,4,l+3.9,l+5.85,0,.07,i),v(n,1,4.7),y([n.P(1.9,l+3.85,.18),n.P(3.8,l+3.85,.18)],`#33302c`,.85)}{let e=n(13,3.2,c.z(3.2));t.tube(`metal`,e,[e[0],e[1]+1.4,e[2]],.14,.14,12,`#c3c6c7`),t.tube(`metal`,[e[0],e[1]+1.4,e[2]],[e[0],e[1]+1.6,e[2]],.24,.06,12,`#c3c6c7`);for(let e of[11.4,12.3])_(n,D,e,5.8,c.top-.4,c.top+.5,`#8a4a38`,`klinkier`,.4)}M(e,`pizzeria pod Lasem`,12.6,3.3,3.8,.55,.08,`#6e3d36`,`#f5e6b8`,.62);for(let n of[5,9.3,1.4]){let r=k(e,n,3.3);t.tube(`metal`,r,[r[0],r[1]+2.6,r[2]],.03,.03,7,`#9a9d9f`);let i=1.55,a=(e,t,n)=>[r[0]+Math.cos(e*6.2832/8)*n,r[1]+t,r[2]+Math.sin(e*6.2832/8)*n];for(let e=0;e<8;e++)d.t3(`mat`,a(e,2.15,i),a(e+1,2.15,i),[r[0],r[1]+2.75,r[2]],e%2?`#efe8d4`:`#f6f1e2`,[r[0],r[1],r[2]]),d.t3(`mat`,a(e,2.14,i),a(e+1,2.14,i),[r[0],r[1]+2.74,r[2]],`#d9d2be`,[r[0],r[1]+9,r[2]]);t.tube(`drewnoL`,[r[0],r[1]+.7,r[2]],[r[0],r[1]+.74,r[2]],.5,.5,16,`#8f6038`);for(let e=0;e<3;e++){let n=e*2.1,i=[r[0]+Math.cos(n)*.95,r[1],r[2]+Math.sin(n)*.95];t.box(`drewnoL`,i[0],i[1]+.4,i[2],.42,.05,.42,n,`#7a4a2e`,!0),t.tube(`metal`,i,[i[0],i[1]+.4,i[2]],.03,.03,6,`#3a3d3f`)}}}else if(e.id===_2){let e=`#e3b487`,n=`#8fc07a`,r=`#7f5750`,i=`#f4f4f1`,a=(e,t=1.5)=>Z(e,t,1.05,1.7,i,2);A(4.3,`tynk`,e,{4:[a(2.4,1.8),a(6.2,1.8)],5:[a(1.5,1.1)],7:[a(2.4,1.8),a(6.9,1.8)],1:[a(2.6),a(7)],9:[a(2.3),{x:6.6,w:1.6,z:.1,h:2.4,rama:i,n:2,d:.2}],10:[a(2.5,1.8),a(6.6,1.8)],11:[a(3),a(6)]},[],[.45,`#9a8f80`]);for(let e=0;e<o;e++){let r=E(e);for(let e of r.L>2.5?[.2,r.L-.2]:[])X(t,r,`tynk`,e-.2,e+.2,l+.45,l+4.3,0,.045,n)}for(let[e,t]of[[4,[2.4,6.2]],[7,[2.4,6.9]],[1,[2.6,7]],[10,[2.5,6.6]]])for(let n of t)f(E(e),n,e===1?1.5:1.8,1.05,1.7,`#f6e3c4`,.13,.04);let s=Y(w(-9.1,13.1),w(-9.1,-8.4));{let t=Y(w(-9.1,13.1),w(-9.1,-8.4));d.dwu(S(t),[0,21.5],[0,9],4.3,.7,r,{e:.5,g:.45,obr:`#6a3430`,sciana:e});let n=Y(w(-11,.3),w(1.6,.3));d.dwu(S(n),[0,12.6],[0,9.6],4.3,.64,r,{e:.5,g:.45,obr:`#7fae6a`,sciana:e})}{let e=E(4);m(e,4.45,1,4.9,1.2,i,n,`#8fa3ad`,.14),M(e,`PRZEDSZKOLE`,4.35,3.55,3.9,.5,.06,`#fff6dc`,`#c05a2c`,.72),m(E(7),4.65,.9,5,1.05,i,n,`#8fa3ad`,.14),j(E(9),`kredki`,4.4,3.45,2.6,.55,.05,(e,t,n)=>[`#d9402f`,`#e9b93a`,`#3f8a52`,`#3f7ac0`,`#8a4a9a`,`#e07a2c`].forEach((r,i)=>{e.fillStyle=r;let a=t*(.06+i*.155),o=n*.28,s=t*.12;e.fillRect(a,o,s*.7,n*.45),e.beginPath(),e.moveTo(a+s*.7,o),e.lineTo(a+s,o+n*.22),e.lineTo(a+s*.7,o+n*.45),e.fill()}),`#fdf6e4`)}{let e=S(s),n=e=>4.46+e*.7;if(t.fine)for(let t=0;t<6;t++)for(let r=0;r<2;r++){let i=1.1+t*1.08,a=.8+r*1.75,o=e(i,a,n(a)+.07),s=e(i+1.02,a,n(a)+.07),c=e(i+1.02,a+1.35,n(a+1.35)+.07),l=e(i,a+1.35,n(a+1.35)+.07);(i<2.6||i>13)&&d.q4(`szyba`,o,s,c,l,`#22304a`,e(i,a,-20))}}_(S(s),D,11,4.2,7,8.6,`#a8604a`)}else if(e.id===v2){let e=E(3),n=`#ece8da`,r=`#8a5c38`,i=`#7a4438`;A(5.3,`tynk`,n,{3:[{x:3.3,w:3.7,z:.03,h:2.85,pelne:`#eceeee`,n:4,m:2,d:.15},{x:3.9,w:1.8,z:3.3,h:1.75,rama:r,n:2,m:1},Z(1.2,.9,3.9,.95,r,1)],1:[Z(2,1.5,3.5,1.3,r,2),{x:6.4,w:1,z:.05,h:2.05,pelne:`#7a4a2c`,m:4},Z(2.4,1.1,1.1,1.1,r,2)],4:[Z(2,1.2,3.6,1.3,r,2),Z(6,1.2,3.6,1.3,r,2),Z(6,1.2,1,1.2,r,2),{x:2.4,w:1,z:.4,h:2.1,pelne:`#8a4a34`,m:4}],7:[Z(2.2,1.4,1,1.3,r,2),Z(5.5,1.4,3.6,1.3,r,2)],9:[Z(3,1.4,3.6,1.3,r,2)]},[],[.3,`#b3aea0`]),f(e,3.3,3.7,.03,2.85,`#a5825c`,.12,.05),X(t,e,`beton`,-.15,e.L+.1,l+3.05,l+3.25,0,1.35,`#b9b4a8`),y([e.P(-.1,l+3.25,.05),e.P(-.1,l+3.25,1.3),e.P(e.L+.05,l+3.25,1.3),e.P(e.L+.05,l+3.25,.05)],`#3a4a44`,1),R(e,5.7,2.6),d.dwu(S(Y(w(-1.5,16.3),w(-1.5,0))),[0,16.3],[0,8],5.3,.26,i,{e:.55,g:.4,obr:`#4a3028`,sciana:n}),d.dwu(S(Y(w(3,15.1),w(3,8.4))),[0,6.7],[0,9],5.6499999999999995,.26,i,{e:.55,g:.6,obr:`#4a3028`,sciana:n});{let r=S(e);X(t,e,`tynk`,0,e.L,l+5.3-.01,l+5.3+.36,-.2,0,n),_(r,D,2.8,5.5,6.4,7.9,`#a86a52`)}for(let[n,r]of[1.4,2.3,4.9].entries()){let i=e.P(r,l+3.25,1.1);t.tube(`beton`,i,[i[0],i[1]+.2,i[2]],.1,.13,10,`#8a4a34`),t.kula(`mat`,[i[0],i[1]+.34,i[2]],[.2,.17,.2],[`#c9406a`,`#6d9a45`,`#d8743a`][n],9,6)}}else if(e.id===y2){let e=E(3),n=`#8e6252`,r=(e,t,n,r,i)=>j(e,`zaslony`,t,r+i/2,n-.16,i-.16,-.1,(e,t,n)=>{let r=[`#c9857c`,`#dcc08a`,`#93b88e`,`#8aa9c4`,`#b39abb`,`#d9a888`];for(let i=0;i<18;i++)e.fillStyle=i>3&&i<14?`#9fb2ba`:r[i%6],e.fillRect(t*i/18,0,t/18+1,n)},`#d9dfe0`),i={3:[[4.7,1.45,3.9,1.45,2],[4.7,1.45,.95,1.25,2]],2:[[2.5,1.3,3.9,1.45,2],[2.5,1.3,.95,1.25,2]],1:[[1.6,1.6,3.5,2.05,2],[4.4,1.3,3.9,1.45,2],[1.6,1.6,.3,2.1,2],[4.4,1.3,.95,1.4,2]],4:[[2.6,1.3,3.9,1.45,2],[7.8,1.3,3.9,1.45,2],[2.6,1.3,.95,1.4,2],[7.8,1.3,.95,1.4,2]],5:[[3,1.3,3.9,1.45,2],[3,1.3,.95,1.4,2]],6:[[3,1.3,3.9,1.45,2],[3,1.3,.95,1.4,2]],7:[[3.4,1.3,3.9,1.45,2],[3.4,1.3,.95,1.4,2]]};A(6.3,`tynk`,`#d5d6d6`,Object.fromEntries(Object.entries(i).map(([e,t])=>[e,t.map(([e,t,n,r,i])=>Z(e,t,n,r,`#f3f3f0`,i))])),[],[.4,`#8d8f8e`]);for(let e of[1,2,3])for(let[t,n,a,o]of i[e])r(E(e),t,n,a,o);{let e=E(1);X(t,e,`beton`,.4,3,l+3.25,l+3.42,0,1.1,`#c4c4bf`),y([e.P(.45,l+3.42,.05),e.P(.45,l+3.42,1.05),e.P(2.95,l+3.42,1.05),e.P(2.95,l+3.42,.05)],`#e9e9e6`,1)}let a=S(e);{d.kop(S(Y(w(-3.9,6.4),w(6.95,6.4))),[0,10.85],[0,6.6],6.3,.62,n,{e:.6,mat:`dachowka`,obr:`#5a3a30`});let r=Y(O(e,2.2,-1.1),O(e,4.5,-1.1));d.kop(S(Y(w(-10,0),w(2.4,0))),[0,12.4],[0,6.7],6.3,.6,n,{e:.55,mat:`dachowka`,obr:`#5a3a30`}),Q(t,r,l,0,r.L,6.6,7.75,`drewnoL`,`#8a5a40`,[Z(r.L/2,1.5,6.95,.7,`#5a3a30`,2)]);let i=S(r);d.q4(`dachowka`,i(-.3,-.35,7.7),i(r.L+.3,-.35,7.7),i(r.L+.3,1.6,8.35),i(-.3,1.6,8.35),n,i(1,0,-20)),d.q4(`drewnoL`,i(-.3,-.35,7.62),i(r.L+.3,-.35,7.62),i(r.L+.3,1.6,8.27),i(-.3,1.6,8.27),`#6a4434`,i(1,0,40));for(let e of[0,r.L])d.t3(`drewnoL`,i(e,0,6.6),i(e,0,7.72),i(e,1.9,8.2),`#8a5a40`,i(e?0:3,1,7))}_(a,D,1.4,3.4,7.8,9.2,`#a8604a`),_(a,D,5,3.6,7.8,9.2,`#a8604a`),M(e,`PRZEDSZKOLE`,2,2.75,2.8,.45,.06,`#f6f1df`,`#c0563a`,.7)}else if(e.id===b2){let e=`#7d7468`,n=`#645b50`,r=`#a97560`,a=E(0);for(let r=0;r<o;r++){let i=E(r);X(t,i,`beton`,0,i.L,u,l+.12,-.1,.05,`#8f8b82`),Q(t,i,l,0,i.L,.1,2.5,`deski`,r%2?e:`#867c6f`,r===0?[{x:7.8,w:2.7,z:.12,h:2.2,pelne:n,n:2,d:.06}]:[]);for(let e of[.08,i.L-.08])X(t,i,`drewnoL`,e-.08,e+.08,l,l+2.5,0,.05,n)}let s=Y(w(11.25,0),w(11.25,7.9)),c=S(Y(w(0,0),w(11.2,0)));d.dwu(c,[4.1,11.25],[0,7.9],2.5,.72,r,{e:.6,g:.45,mat:`dachowka`,obr:`#5a5046`,rynna:`#8a8f90`}),d.dwu(c,[0,5],[0,4.5],2.5,.6,r,{e:.4,g:.4,mat:`dachowka`,obr:`#5a5046`,szczyty:[!0,!1],sciana:`#8f8577`});for(let[n,r]of[[s,7.9],[Y(w(4.1,7.9),w(4.1,0)),7.9]])for(let i=0;i<26;i++){let a=r*i/26,o=r*(i+1)/26-.02,s=e=>l+2.5+(3.95-Math.abs(e-3.95))*.72;t.quad(`deski`,n.P(a,l+2.5-.05,.02),n.P(o,l+2.5-.05,.02),n.P(o,s(o),.02),n.P(a,s(a),.02),i%3?e:`#6f665b`)}{let e=k(a,-.9,.2);for(let n=0;n<7;n++)for(let r=0;r<5;r++)t.box(`klinkier`,e[0]+a.r[0]*(r*.27)+(n*3+r)%3*.02,e[1]+n*.16,e[2]+a.r[2]*(r*.27),.25,.145,.5,D+(n+r)%4*.05,[`#b99482`,`#a98573`,`#c7a390`][(n+r)%3]);i.circle([e[0],-e[2]],.6)}}else if(e.id===`way/319262697`){let e=E(0),n=E(1),r=E(7),a=S(n),s=`#f4e4bd`,c=`#bf7d42`,f=`#8a5f4a`,p=`#984a50`,_=`#6a452c`;Q(t,e,l,0,e.L,0,4.8,`tynk`,s,[{x:2.6,w:1.65,z:.5,h:2.45,pelne:`#91512a`,n:2,m:4,d:.2}]);for(let e=1;e<o;e++){let n=E(e);Q(t,n,l,0,n.L,0,4.8,`tynk`,s)}for(let e=0;e<o;e++){let n=E(e);e?h(n,-.05,n.L+.05,.55,f):(h(n,-.05,1.75,.55,f),h(n,3.45,n.L+.05,.55,f)),n.L>3&&(X(t,n,`tynk`,-.05,n.L+.05,l+4.8-.42,l+4.8-.28,0,.08,`#e3cc98`),X(t,n,`tynk`,-.05,n.L+.05,l+4.8-.28,l+4.8-.05,0,.16,`#d9b981`))}for(let e of[2.2,4.3,7.8,11.2,14.4])m(n,e,.85,1.35,1.65,_,c,`#a9a37c`,.16,.08);for(let e of[2.5,6,9.5,13,15.2])e<r.L-1&&m(r,e,.85,1.35,1.65,_,c,`#a9a37c`,.16,.08);for(let[i,a]of[[n,[.25,6.05,9.5,12.8,17.5]],[r,[.25,4.25,7.75,11.2,16.1]],[e,[.25,4.95]]])for(let e of a)X(t,i,`tynk`,e-.24,e+.24,l+.55,l+4.8-.42,0,.13,`#f8ecce`),X(t,i,`cokol`,e-.28,e+.28,u,l+.6,0,.18,f),X(t,i,`tynk`,e-.29,e+.29,l+4.8-.58,l+4.8-.42,0,.18,`#d9b981`);let v=d.dwu(a,[0,17.8],[0,5.2],4.8,1.03,`#5f4238`,{e:.5,g:.75,mat:`dachowka`,obr:`#4a3128`,sciana:s,rynna:`#4a3a32`});m(e,2.6,1,5,1.45,_,c,`#6f7d80`,.16,.08),X(t,e,`tynk`,0,e.L,l+4.8-.05,l+4.8+.08,0,.12,`#d9b981`);{let n=v.top+.1,r=(e,t,n)=>a(4.4+e,2.6+t,n),i=r(0,0,n-.45);t.box(`blacha`,i[0],i[1],i[2],.8,1.1,.8,D,p);let o=r(0,0,n+.65);t.box(`blacha`,o[0],o[1],o[2],.98,.07,.98,D,`#7f3f45`);for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.tube(`drewnoL`,r(e*.3,i*.3,n+.7),r(e*.3,i*.3,n+1.35),.05,.05,6,p);t.tube(`metal`,r(0,0,n+.85),r(0,0,n+1.2),.2,.09,12,`#8a6a34`);let s=[[-.58,-.58],[.58,-.58],[.58,.58],[-.58,.58]].map(([e,t])=>r(e,t,n+1.35)),c=r(0,0,n+2.6);s.forEach((e,t)=>d.t3(`blacha`,e,s[(t+1)%4],c,p,r(0,0,n))),d.q4(`blacha`,s[0],s[1],s[2],s[3],`#7f3f45`,r(0,0,n+9)),b([c[0],c[1]-.1,c[2]],e.d,.85,`#2f2620`,.028)}{let n=2.35,r=(t,n,r)=>e.P(2.6+t,l+r,n),a=2.95,o=1.45,s=[`#a5735f`,`#9c6a56`];X(t,e,`cokol`,.6500000000000001,4.55,u,l+.5-.04,0,3,`#9a5a46`),X(t,e,`klinkier`,.6000000000000001,4.6,l+.5-.04,l+.5,0,3.05,s[0]);for(let n=1;n<4;n++)X(t,e,`klinkier`,.6500000000000001,4.55,u,l+.5-n*.13,0,3.05+n*.33,s[n%2]);for(let s of[-1,1])t.tube(`drewnoL`,r(s*1.85,2.75,.5),r(s*1.85,2.75,a),.1,.1,4,`#8a5a34`),i.circle(O(e,2.6+s*1.85,2.75),.12),X(t,e,`drewnoL`,2.6+s*1.85-.08,2.6+s*1.85+.08,l+a-.18,l+a,0,3,`#7a4c2c`),d.q4(`blacha`,r(s*n,0,a),r(s*n,3.35,a),r(0,o,4.45),r(0,0,4.45),p,r(0,1,0)),d.q4(`plastik`,r(s*n,0,2.81),r(s*n,3.35,2.81),r(s*n,3.35,a),r(s*n,0,a),`#7f3f45`,r(0,1,a)),t.tube(`blacha`,r(s*n,3.35,2.97),r(0,o,4.47),.05,.05,6,p);X(t,e,`drewnoL`,.6500000000000001,4.55,l+a-.18,l+a,2.67,2.83,`#7a4c2c`),d.t3(`blacha`,r(-2.35,3.35,a),r(n,3.35,a),r(0,o,4.45),p,r(0,0,0)),d.q4(`plastik`,r(-2.35,3.35,2.81),r(n,3.35,2.81),r(n,3.35,a),r(-2.35,3.35,a),`#7f3f45`,r(0,0,a)),d.q4(`drewnoL`,r(-2.35,0,2.93),r(n,0,2.93),r(n,3.35,2.93),r(-2.35,3.35,2.93),`#a06a3c`,r(0,1,30)),t.tube(`blacha`,r(0,0,4.47),r(0,o,4.47),.06,.06,6,p),y([r(-1.9,.1,.5),r(-1.9,2.65,.5)],`#3a3d3f`,.95,.4),R(e,2.6,3.05)}for(let[t,n]of[.95,4.3].entries())P(e,t?4:0,n,1.95,.85,1.15,`#5a4a3c`);for(let[e,t]of[[n,.62],[n,17.2],[r,15.7]])g(e,t,4.3999999999999995,`#4a3a32`)}else if(e.id===`way/203696346`){let e=E(0),r=E(1),a=E(3),o=S(r),s=`#6d5049`,c=`#5a4438`,f=3.05;A(f,`tynk`,`#ece7da`,{0:[{x:3.3,w:1.7,z:.12,h:2.35,pelne:`#6a4630`,n:2,m:4,d:.2}]},[],[.45,`#8d8378`]);for(let e of[r,a])for(let t of[2.4,6,9.6])m(e,t,.8,1.05,1.45,c,`#d5cbb6`,`#a9b0a4`,.14,.06);for(let e=0;e<4;e++){let n=E(e);for(let e of[.2,n.L-.2])X(t,n,`tynk`,e-.22,e+.22,l+.45,l+f,0,.07,`#dcd4c2`);X(t,n,`tynk`,0,n.L,l+f-.3,l+f-.14,0,.1,`#dcd4c2`)}let p=d.kop(o,[0,12],[0,6.6],f,1.08,s,{e:.7,obr:`#4a3732`});m(e,3.3,.02,2.62,.3,c,`#d5cbb6`,`#a9b0a4`,.1,.05);{let e=(e,t,n)=>o(3.6+e,3.3+t,n),n=p.top+.05,r=e(0,0,n-.35);t.box(`blacha`,r[0],r[1],r[2],.62,.85,.62,D,`#7a5c54`);let i=[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45]].map(([t,r])=>e(t,r,n+.5)),a=e(0,0,n+1.5);i.forEach((t,r)=>d.t3(`blacha`,t,i[(r+1)%4],a,s,e(0,0,n)))}X(t,e,`beton`,1.9,4.7,u,l+.1,0,1.6,`#a9a59b`);for(let t of[2.05,4.55])L(k(e,t,1.1),.34,`#8f8b82`),R(e,t<3?2.15:4.45,2.1);T2(t,n,i),M(e,`KAPLICA`,.95,1.6,.9,.3,.05,`#efece2`,`#4a3a30`,.6)}}var w2=(e,t,n)=>{e.fillStyle=`#e3c93a`,e.beginPath(),e.moveTo(t*.5,n*.2),e.lineTo(t*.8,n*.46),e.lineTo(t*.2,n*.46),e.fill(),e.fillStyle=`#1f5a37`,e.beginPath(),e.arc(t*.5,n*.38,t*.09,0,7),e.fill(),xy(e,`zakupy`,t/2,n*.62,n*.09,`#ffffff`,t*.8),xy(e,`blisko domu`,t/2,n*.73,n*.075,`#e9e7c8`,t*.8,600)},T2=(e,t,n)=>{let r=[[1154,-266],[1218,-277],[1267,-282],[1270,-234],[1265,-207],[1258,-174],[1191,-160]],i=[[[1221,-203],[1246,-228]],[[1239,-254],[1235,-278]],[[1162,-239],[1189,-245],[1209,-249],[1239,-254]],[[1226,-171],[1219,-203],[1209,-249],[1204,-274]],[[1177,-195],[1200,-199],[1219,-203],[1227,-205]]],a=[.978,-.208],o=[.208,.978],s=[`#4b4d50`,`#6d6a66`,`#8a7f76`,`#39393c`,`#9a948a`,`#5e4a44`],c=[`#d8c24a`,`#c9566a`,`#e9e4da`,`#b06aa8`],l=Math.atan2(a[1],a[0]);for(let u=0;u<24;u++)for(let d=0;d<40;d++){let f=[1160+a[0]*u*3.6+o[0]*d*2.9,-268+a[1]*u*3.6+o[1]*d*2.9],p=(u*73+d*151+u*d%7*31)%97;if(p%9<2||!w_(f[0],f[1],r)||lr(f,[...r,r[0]])<3||i.some(e=>lr(f,e)<2.4)||f[0]>1237&&f[0]<1254&&f[1]>-258&&f[1]<-226)continue;let m=s[p%6],h=t(f[0],f[1]),g=(e,t,n)=>[f[0]+a[0]*e+o[0]*n,h+t,-(f[1]+a[1]*e+o[1]*n)],_=(t,n,r,i,a,o,s,c)=>{let u=g(n,r,i);e.box(t,u[0],u[1],u[2],a,o,s,l,c)};_(`beton`,0,-.2,0,2.3,.38,1.15,`#a9a59c`),_(`plastik`,.12,.18,0,1.75,.16,.8,m);let v=.75+p%5*.09;if(p%4==1?(_(`plastik`,-.88,.18,0,.2,.35,.5,m),_(`plastik`,-.88,.5,0,.1,1.05,.12,m),_(`plastik`,-.88,1.12,0,.1,.12,.6,m)):_(`plastik`,-.88,.18,0,.16,v,.78,m),e.fine){for(let[t,n]of[[.7,.2],[-.55,-.22]]){let r=g(t,.34,n);e.tube(`plastik`,r,[r[0],r[1]+.16,r[2]],.05,.05,7,p%2?`#a23a34`:`#d8b45a`)}let t=g(-.4,.42,.18);e.kula(`mat`,t,[.13,.1,.13],c[p%4],7,5)}d%2&&n.circle(f,.55)}};function E2(e,t,n,r,i){let a=(t,n)=>e.ring.reduce((e,r)=>Math.hypot(r[0]-t,r[1]-n)<Math.hypot(e[0]-t,e[1]-n)?r:e),o=a(-48.5,306),s=a(-24,312),c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=[(s[0]-o[0])/c,(s[1]-o[1])/c],u=[-l[1],l[0]],d=(e,t)=>[o[0]+l[0]*e+u[0]*t,o[1]+l[1]*e+u[1]*t],f=Math.max(n(...d(4,-1)),n(...d(20,-1)))+.06,p=(e,t,n)=>{let r=d(e,t);return[r[0],f+n,-r[1]]},m=Math.atan2(l[1],l[0]),h=e=>[(e[0]-o[0])*l[0]+(e[1]-o[1])*l[1],(e[0]-o[0])*u[0]+(e[1]-o[1])*u[1]],g=h(a(-53,327))[1],_=h(a(-8.3,328)),v=h(a(-10.2,336)),y=h(a(-26.5,323.8))[1],b=g,x=_[0],S=`#efede6`,C=`#c9c8c4`,w=`#3c4043`,T=`#b4c71c`,E=`#2c2f32`;t.at(-36,-318);let D=(e,n,r,i,a,o,s,c)=>{let l=p(n,r,i);t.box(e,l[0],l[1],l[2],a,o,s,m,c,!0)},O=(e,n,r,i,a,o=[])=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]),c=[(n[0]-e[0])/s,(n[1]-e[1])/s],l=(t,n,r=0)=>p(e[0]+c[0]*t+c[1]*r,e[1]+c[1]*t-c[0]*r,n),u=[...new Set([0,s,...o.flatMap(e=>[e.a,e.b])])].sort((e,t)=>e-t),d=[...new Set([.45,r,...o.flatMap(e=>[Math.max(.45,e.z0),e.z1])])].sort((e,t)=>e-t);for(let e=1;e<u.length;e++){let n=(u[e-1]+u[e])/2;o.some(e=>n>e.a&&n<e.b&&e.z0<.4)||(t.quad(`cokol`,l(u[e-1],-.8,.03),l(u[e],-.8,.03),l(u[e],.45,.03),l(u[e-1],.45,.03),a),t.quad(`cokol`,l(u[e-1],.45,.03),l(u[e],.45,.03),l(u[e],.45,0),l(u[e-1],.45,0),a));for(let r=1;r<d.length;r++){let a=(d[r-1]+d[r])/2;o.some(e=>n>e.a&&n<e.b&&a>e.z0&&a<e.z1)||t.quad(`tynk`,l(u[e-1],d[r-1]),l(u[e],d[r-1]),l(u[e],d[r]),l(u[e-1],d[r]),i,[u[e-1],d[r-1]])}}return l},k=e=>{let t=e(0,0),n=e(1,0);return[n[0]-t[0],0,n[2]-t[2]]},A=(e,n,r)=>{let i=-.18;t.quad(`tynk`,e(n.a,n.z0),e(n.a,n.z0,i),e(n.a,n.z1,i),e(n.a,n.z1),C),t.quad(`tynk`,e(n.b,n.z0,i),e(n.b,n.z0),e(n.b,n.z1),e(n.b,n.z1,i),C),t.quad(`tynk`,e(n.a,n.z1,i),e(n.b,n.z1,i),e(n.b,n.z1),e(n.a,n.z1),C),t.quad(`metal`,e(n.a,n.z0),e(n.b,n.z0),e(n.b,n.z0+.02,i),e(n.a,n.z0+.02,i),`#9a9d9e`),t.quad(`szyba`,e(n.a,n.z0,i),e(n.b,n.z0,i),e(n.b,n.z1,i),e(n.a,n.z1,i));for(let i=0;i<=r;i++){let a=n.a+(n.b-n.a)*i/r;t.quad(`plastik`,e(a-.04,n.z0,-.15),e(a+.04,n.z0,-.15),e(a+.04,n.z1,-.15),e(a-.04,n.z1,-.15),w)}for(let r of[n.z0+.03,n.z1-.03])t.quad(`plastik`,e(n.a,r-.03,-.15),e(n.b,r-.03,-.15),e(n.b,r+.03,-.15),e(n.a,r+.03,-.15),w)},j=Math.tan(37*Math.PI/180),M=3.9+9.3*j,N=(M-3.7)/(b-9.3),P={a:3.7,b:6.9,z0:0,z1:2.75},F={a:14.6,b:16.2,z0:1.35,z1:2.55},I=O([0,0],[c,0],3.9,C,`#8c8b87`,[P,F]);A(I,F,2),O([c,0],[c,y],3.9,C,`#8c8b87`),O([c,b],[0,b],3.7,S,`#8c8b87`);let L=O([0,b],[0,0],3.7,S,`#8c8b87`),ee=(e,n)=>{let r=p(e,0,3.7),i=p(e,b,3.7),a=p(e,9.3,M),o=p(e,0,3.9);n<0?(t.tri(`tynk`,i,r,a,[0,0],[b,0],[b-9.3,M-3.7],S),t.tri(`tynk`,r,o,a,[0,0],[0,.2],[9.3,M-3.7],S)):(t.tri(`tynk`,r,i,a,[0,0],[b,0],[9.3,M-3.7],C),t.tri(`tynk`,o,r,a,[0,.2],[0,0],[9.3,M-3.7],C))};ee(0,-1),ee(c,1);let R=e=>{let n=e<0?0:b,r=(e<0?3.9:3.7)-.55*(e<0?j:N),i=n+e*.55,a=-.55,o=c+.55,s=(n,r,i,a,o,s,c)=>{e<0?t.quad(n,r,i,a,o,s):t.quad(n,i,r,o,a,s)};s(`blacha`,p(a,i,r+.24),p(o,i,r+.24),p(o,9.3,M+.24),p(a,9.3,M+.24),`#383c40`),s(`drewnoL`,p(o,i,r),p(a,i,r),p(a,9.3,M),p(o,9.3,M),`#b9b4a8`),s(`plastik`,p(a,i,r),p(o,i,r),p(o,i,r+.24),p(a,i,r+.24),E),t.tube(`plastik`,p(a,i+e*.08,r+.24-.08),p(o,i+e*.08,r+.24-.08),.085,.085,8,E);for(let e of[a,o]){let n=p(e,i,r-.04),a=p(e,9.3,M-.04),o=p(e,9.3,M+.24+.05),s=p(e,i,r+.24+.05);t.quad(`plastik`,n,a,o,s,E),t.quad(`plastik`,a,n,s,o,E)}for(let a of[c*.36,c-.4])t.tube(`plastik`,p(a,i+e*.05,r+.1),p(a,n+e*.1,r-.5),.055,.055,8,E),t.tube(`plastik`,p(a,n+e*.1,r-.5),p(a,n+e*.1,-.1),.055,.055,8,E)};R(-1),R(1),t.tube(`plastik`,p(-.55,9.3,M+.24+.03),p(c+.55,9.3,M+.24+.03),.12,.12,8,E);for(let e of[3,9,15,21])t.tube(`metal`,p(e,10,M-.2),p(e,10,M+.75),.09,.09,10,`#53585b`);let z=Math.floor((c-.6)/1.08),B=Math.hypot(9.3,9.3*j),te=Math.floor((B-.7)/1.74),ne=9.3/B,re=9.3*j/B,ie=(e,t,n)=>p(e,t*ne-n*re,3.9+t*re+.24/ne+n*ne),ae=new Set([`3|2`,`10|2`,`12|3`,`17|2`]);for(let e=0;e<z;e++)for(let n=0;n<te;n++){let r=.35+e*1.08,i=.55+n*1.74,a=r+1.08-.025,o=i+1.74-.03;ae.has(`${e}|${n}`)?(t.quad(`plastik`,ie(r+.05,i+.1,.06),ie(a-.05,i+.1,.06),ie(a-.05,o-.1,.06),ie(r+.05,o-.1,.06),`#5a5f63`),t.quad(`szyba`,ie(r+.14,i+.2,.075),ie(a-.14,i+.2,.075),ie(a-.14,o-.2,.075),ie(r+.14,o-.2,.075))):(t.quad(`pv`,ie(r,i,.1),ie(a,i,.1),ie(a,o,.1),ie(r,o,.1)),n||t.quad(`metal`,ie(r,i,.02),ie(a,i,.02),ie(a,i,.1),ie(r,i,.1),`#8a9095`))}for(let e of[.1,.17])t.tube(`metal`,ie(0,.28,e),ie(c,.28,e),.014,.014,6,`#7d8386`);let oe=(y+v[1])/2,se=(v[1]-y)/2,ce=3.5+se*.52;O([c,y],[x,y],3.5,`#d9d6cd`,`#8c8b87`),O([x,y],[x,v[1]],3.5,`#d9d6cd`,`#8c8b87`),O([x,v[1]],[c,v[1]],3.5,`#d9d6cd`,`#8c8b87`),t.tri(`tynk`,p(x,y,3.5),p(x,v[1],3.5),p(x,oe,ce),[0,0],[2*se,0],[se,2],`#d9d6cd`);for(let e of[-1,1]){let n=oe+e*(se+.5),r=p(c-3,n,3.4400000000000004),i=p(x+.5,n,3.4400000000000004),a=p(x+.5,oe,ce+.2),o=p(c-3,oe,ce+.2),s=e=>[e[0],e[1]-.2,e[2]];e<0?(t.quad(`dachowka`,r,i,a,o,`#4a3b36`),t.quad(`drewnoL`,s(i),s(r),s(o),s(a),`#b9b4a8`),t.quad(`plastik`,s(r),s(i),i,r,E)):(t.quad(`dachowka`,i,r,o,a,`#4a3b36`),t.quad(`drewnoL`,s(r),s(i),s(a),s(o),`#b9b4a8`),t.quad(`plastik`,s(i),s(r),r,i,E)),t.quad(`plastik`,s(i),s(a),a,i,E),t.quad(`plastik`,s(a),s(i),i,a,E)}{let e=y-4.2;D(`blacha`,(c+x)/2+1.5,y-2.1,3.05,x-c-4,.09,4.3,`#eceded`),D(`metal`,(c+x)/2+1.5,e,2.9099999999999997,x-c-4,.2,.08,`#dfe1e1`);for(let n of[c+4,(c+x)/2+1.5,x-1])t.tube(`metal`,p(n,e+.1,-.1),p(n,e+.1,3.05),.06,.06,10,`#d5d8d8`);D(`plastik`,c+8,y-.04,.1,2.6,2.6,.1,`#8f979c`);for(let e=0;e<6;e++)D(`plastik`,c+8,y-.1,.25+e*.42,2.6,.025,.02,`#6f777b`);for(let e=0;e<5;e++)for(let t=0;t<2+e%3;t++)D(`drewnoL`,c+11.5+e*1.25,y-1,.05+t*.16,1.15,.13,.85,`#a98253`)}let V=k(I),le=(P.a+P.b)/2,ue=r.cell(`wnetrze`,420,340,e=>{e.fillStyle=`#171a1a`,e.fillRect(0,0,420,340);let t=e.createLinearGradient(0,0,0,340);t.addColorStop(0,`#59605c`),t.addColorStop(.5,`#33393a`),t.addColorStop(1,`#4a4e4b`),e.fillStyle=t,e.fillRect(0,0,420,340),e.fillStyle=`#f4fbf3`;for(let t=0;t<6;t++){let n=24+t*16,r=250-t*34;e.globalAlpha=.85-t*.1,e.fillRect(210-r/2,n,r*.4,5),e.fillRect(210+r*.12,n,r*.4,5)}e.globalAlpha=1;let n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let[t,n,i,a,o]of[[8,150,120,290,5],[270,412,120,290,5],[165,255,140,220,4]])for(let s=0;s<o;s++)for(let c=t;c<n;c+=7)e.fillStyle=`hsl(${r()*360},${40+r()*30}%,${30+r()*28}%)`,e.fillRect(c,i+(a-i)*s/o,6,(a-i)/o*(.55+r()*.25));e.fillStyle=`#23292b`,e.fillRect(100,0,6,340),e.fillRect(207,0,7,340),e.fillRect(314,0,6,340),e.fillStyle=`#c4141c`,e.fillRect(222,150,84,112),e.fillStyle=`#ffd400`,e.fillRect(116,150,82,112),e.textAlign=`center`,e.font=`800 26px "Segoe UI",Arial`,e.fillStyle=`#fff`,e.fillText(`SUPER`,264,192,76),e.fillText(`CENA`,264,222,76),e.fillStyle=`#b3131a`,e.fillText(`Świeże`,157,192,74),e.fillText(`pieczywo`,157,222,74),e.fillStyle=`#ffffff30`,e.beginPath(),e.moveTo(0,340),e.lineTo(150,0),e.lineTo(200,0),e.lineTo(50,340),e.fill()});r.panel(t,ue,I(le,1.32,-.12),V,P.b-P.a,2.86);for(let e of[P.a,P.b]){let n=I(e,-.1,0),r=I(e,-.1,-.12),i=I(e,2.75,-.12),a=I(e,2.75,0);t.quad(`plastik`,n,r,i,a,w),t.quad(`plastik`,r,n,a,i,w)}for(let e of[-1,1])D(`plastik`,le+e*1.78,-.28,-.05,.34,3.12,.62,T);D(`plastik`,le,-.28,2.77,3.9,.32,.62,T),D(`metal`,le,-.75,-.02,2.6,.03,1.1,`#3b3e40`),t.quad(`plastik`,I(0,.45,.015),I(3.7,.45,.015),I(3.7,3.06,.015),I(0,3.06,.015),w),t.quad(`plastik`,I(6.9,.45,.015),I(9.2,.45,.015),I(9.2,3.06,.015),I(6.9,3.06,.015),w),D(`plastik`,4.35,-.85,3.12,10.1,.2,1.9,`#f1f1ed`),D(`plastik`,-.75,2.9,3.12,1.5,.2,6,`#f1f1ed`);for(let[e,n]of[[-1.35,-1.6],[-1.35,5.7],[-1.35,2.4]])t.tube(`metal`,p(e,n,-.1),p(e,n,3.12),.05,.05,10,E);t.quad(`plastik`,L(b-6,.45,.015),L(b,.45,.015),L(b,3.06,.015),L(b-6,3.06,.015),w);let de=k(L),fe=(e,n,i,a,o,s,c,l)=>r.panel(t,r.banner(a,n,i,c/l),o,s,c,l);fe(`a`,`#ffd400`,`#b3131a`,[`Codziennie`,`niskie ceny`],L(b-1.6,1.9,.05),de,1.9,1.3),fe(`b`,`#2f7d32`,`#ffffff`,[`Warzywa`,`i owoce`],L(b-4.1,1.9,.05),de,1.9,1.3),fe(`c`,`#c4141c`,`#ffffff`,[`Czynne`,`6–22`],I(1.6,1.95,.05),V,1.5,1.1);let pe=e.tags.name??`Biedronka`,me=e=>r.cell(`szyld|${e}`,e?640:520,e?300:170,t=>{let n=e?150:4,r=e?78:4,i=e?484:512;if(t.fillStyle=`#c4141c`,t.beginPath(),t.roundRect(n,r,i,162,34),t.fill(),t.fillStyle=`#ffd200`,t.beginPath(),t.roundRect(n+7,r+7,i-14,148,28),t.fill(),t.textAlign=`center`,t.fillStyle=`#c4141c`,t.font=`italic 800 86px "Segoe UI",Arial`,t.fillText(pe,n+i/2+(e?14:0),r+90,i-60),t.font=`italic 700 34px "Segoe UI",Arial`,t.fillText(`Codziennie niskie ceny`,n+i/2+(e?14:0),r+134,i-70),e){t.save(),t.translate(92,178),t.fillStyle=`#1a1512`,t.beginPath(),t.ellipse(0,0,80,98,0,0,7),t.fill(),t.fillStyle=`#c81c1c`,t.beginPath(),t.ellipse(0,6,73,88,0,0,7),t.fill(),t.fillStyle=`#1a1512`,t.fillRect(-3,-84,6,178);for(let[e,n,r]of[[-36,-26,15],[36,-26,15],[-42,26,14],[42,26,14],[-20,62,11],[20,62,11]])t.beginPath(),t.arc(e,n,r,0,7),t.fill();t.beginPath(),t.arc(0,-100,48,0,7),t.fill(),t.fillStyle=`#fff`,t.beginPath(),t.arc(0,-94,36,0,7),t.fill(),t.fillStyle=`#1a1512`;for(let e of[-1,1])t.beginPath(),t.ellipse(e*13,-102,5,8,0,0,7),t.fill();t.lineWidth=4,t.strokeStyle=`#1a1512`,t.beginPath(),t.arc(0,-90,17,.35,2.8),t.stroke(),t.lineWidth=5;for(let e of[-1,1])t.beginPath(),t.moveTo(e*14,-140),t.quadraticCurveTo(e*24,-166,e*44,-168),t.stroke();t.restore()}});D(`plastik`,le-.1,-1.72,3.36,3.3,1.02,.16,`#c4141c`),r.panel(t,me(!1),I(le-.1,3.87,1.815),V,3.36,1.1);{let e=me(!0),n=(e,t)=>p(-.22,9.8-(e*Math.cos(.17)*5.6-t*Math.sin(.17)*2.625),6.7+e*Math.sin(.17)*5.6+t*Math.cos(.17)*2.625),r=n(-.5,-.5),i=n(.5,-.5),a=n(.5,.5),o=n(-.5,.5);t.tri(`napisy`,r,i,a,[e[0],e[1]],[e[2],e[1]],[e[2],e[3]]),t.tri(`napisy`,r,a,o,[e[0],e[1]],[e[2],e[3]],[e[0],e[3]]);for(let[e,r]of[[-.1,-.05],[.35,-.05]]){let i=n(e,r);t.tube(`metal`,i,p(0,h([i[0],-i[2]])[1],i[1]-f),.03,.03,6,`#777`)}}let he=(e,n,r,i,a,o,s)=>{t.quad(`lakier`,e(n,r,.06),e(n+i,r,.06),e(n+i,r+a,.06),e(n,r+a,.06),s);for(let s=0;s<=o;s++){let c=n+i*s/o;t.quad(`metal`,e(c-.03,r,.075),e(c+.03,r,.075),e(c+.03,r+a,.075),e(c-.03,r+a,.075),`#6f7678`)}for(let o of[r,r+a])t.quad(`metal`,e(n,o-.03,.075),e(n+i,o-.03,.075),e(n+i,o+.03,.075),e(n,o+.03,.075),`#6f7678`)};he(L,2.4,1.1,5.2,3.1,3,`#8fa5a3`),he(I,18.8,.9,4.6,2.2,3,`#93999c`),r.panel(t,r.sign(`D-18`).uv,I(11.2,1.9,.05),V,.5,.5);for(let e of[6,9.4]){D(`plastik`,e,b+.4,.5,1,1.35,.45,`#dfe1df`);let n=p(e,b+.64,1.18);t.tube(`metal`,n,p(e,b+.66,1.18),.4,.4,20,`#4a4e50`)}r.panel(t,r.address(`${e.tags[`addr:place`]??e.tags[`addr:street`]??`Kokotów`} ${e.tags[`addr:housenumber`]??`468`}`),I(13.2,2.3,.04),V,.42,.273);let ge=(e,n)=>{let r=`#a9afb3`,i=(t,r,i)=>p(e+r,n+t,i);for(let[e,n]of[[-.24,.05],[.24,.05],[-.18,.82],[.18,.82]])t.tube(`guma`,i(e,n,.06),i(e+.03,n,.06),.055,.055,9,`#26282a`);for(let e of[-1,1]){t.tube(`metal`,i(e*.24,.02,.12),i(e*.2,.86,.12),.013,.013,6,r),t.tube(`metal`,i(e*.24,.02,.12),i(e*.25,-.06,.98),.013,.013,6,r);let n=[i(e*.25,0,.5),i(e*.18,.86,.56),i(e*.2,.9,.9),i(e*.26,-.03,.94)];t.quad(`panel`,n[0],n[1],n[2],n[3],`#c3c8cb`),t.quad(`panel`,n[1],n[0],n[3],n[2],`#c3c8cb`)}let a=[i(-.18,.86,.56),i(.18,.86,.56),i(.2,.9,.9),i(-.2,.9,.9)];t.quad(`panel`,a[0],a[1],a[2],a[3],`#c3c8cb`),t.quad(`panel`,a[1],a[0],a[3],a[2],`#c3c8cb`),t.tube(`plastik`,i(-.27,-.08,.99),i(.27,-.08,.99),.018,.018,8,`#c4141c`)};for(let e=0;e<7;e++)ge(.9+e*.24,-.95),ge(.9+e*.24,-1.65);for(let e of[-.6,-2])t.tube(`metal`,p(.6,e,.55),p(3.4,e,.55),.025,.025,8,`#d5d8d8`);for(let e=0;e<6;e++){let n=8.6+e*.75;for(let e of[-.18,.18])t.tube(`metal`,p(n,-.6+e,-.05),p(n,-.6+e,.72),.02,.02,7,`#b6bbbd`);t.tube(`metal`,p(n,-.78,.72),p(n,-.42,.72),.02,.02,7,`#b6bbbd`)}for(let e=0;e<9;e++)D(`mat`,7.6+e%3*.42,-.75-Math.floor(e/3)*.02,.02+Math.floor(e/3)*.17,.4,.16,.62,[`#d9dcd6`,`#cfd6cf`,`#b9c4a8`][e%3]);for(let e of[2.6,3.4,7.2,8])t.tube(`metal`,p(e,-2.5,-.1),p(e,-2.5,.85),.055,.055,10,`#ffd200`),t.tube(`metal`,p(e,-2.5,.5),p(e,-2.5,.66),.057,.057,10,`#1b1b1b`);{let e=d(-3.4,10.8);D(`beton`,-3.4,10.8,-.1,1,.25,.56,`#a9a69e`),D(`metal`,-3.4,10.8,.15,.9,1.55,.45,`#2f6049`),D(`metal`,-3.4,10.8,1.7,1,.06,.55,`#274f3c`);for(let e of[-1,1]){let t=e*.235;D(`metal`,-3.4,10.8+t,.2,.012,1.44,.012,`#16281f`),D(`metal`,-3.28,10.8+t,.9,.03,.16,.03,`#c9cccb`);for(let e=0;e<4;e++)for(let n of[-.22,.22])D(`metal`,-3.4+n,10.8+t,1.42+e*.05,.28,.018,.014,`#1d3b2c`);D(`plastik`,-3.62,10.8+t,1.1,.12,.12,.012,`#f2c81a`)}i.circle(e,.45)}return i.poly([...e.ring,e.ring[0]]),i.line([d(.6,-1.3),d(3.1,-1.3)],.5),{xy:d}}var e4=class e{seg=new Map;polys=[];line(e,t=.05){for(let n=1;n<e.length;n++)this.put(e[n-1],e[n],t)}circle(e,t){this.put(e,e,t)}poly(e){this.line(e,.02),this.polys.push(e)}static from(t){let n=new e;for(let e=0;e<t.length;e+=5)n.put([t[e],t[e+1]],[t[e+2],t[e+3]],t[e+4]);return n}log=null;put(e,t,n){if(this.log){this.log.push(e[0],e[1],t[0],t[1],n);return}let r={a:e,b:t,r:n},i=n+.6;for(let n=Math.floor((Math.min(e[0],t[0])-i)/8);n<=Math.floor((Math.max(e[0],t[0])+i)/8);n++)for(let a=Math.floor((Math.min(e[1],t[1])-i)/8);a<=Math.floor((Math.max(e[1],t[1])+i)/8);a++){let e=`${n},${a}`,t=this.seg.get(e);t?t.push(r):this.seg.set(e,[r])}}inside(e,t){return this.polys.some(n=>w_(e,t,n))}hit(e,t,n){let r=null;for(let i of this.seg.get(`${Math.floor(e/8)},${Math.floor(t/8)}`)??[]){let a=o([e,t],i.a,i.b),s=e-a[0],c=t-a[1],l=Math.hypot(s,c),u=n+i.r-l;u>0&&(!r||u>r.d)&&(r={nx:s/(l||1),ny:c/(l||1),d:u})}return r}},t4=(e,t)=>({...e,z:Array.from(new Int16Array(t),e=>e/100)}),n4=new Set([dy,`way/367965805`,my,py,sy,cy,fy,ly,uy,`way/328490855`,`way/969306452`,gy,_y,...S2]);async function r4(e){let t=async t=>{let n=await fetch(e+t);if(!n.ok)throw Error(`${t}: ${n.status}`);return n},n=async e=>(await t(e)).json(),r=e=>n(e).catch(()=>({})),[a,s,c,l,u,d,f,p,m,h]=await Promise.all([n(`data/osm.geojson`),n(`data/teren.json`),t(`data/teren.bin`).then(e=>e.arrayBuffer()),n(`data/detale.json`),n(`overrides.json`),r(`data/domy.json`),r(`data/szerokosci.json`),r(`data/budynki.json`),r(`data/grunt.json`),t(`data/grunt.bin`).then(async e=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream(`deflate-raw`))).arrayBuffer())).catch(()=>null)]),g=wl(a);S0(f),function(e,t){for(let n of t.usun??[]){let t=e.paths.findIndex(e=>e.id===n);t>=0&&e.paths.splice(t,1)}for(let n of e.paths){let e=t.utnij?.[n.id];e&&(n.pts=nv(n.pts,2).filter(t=>t[1]>=e[0]&&t[1]<=e[1]))}for(let n of t.dodaj??[]){let t=e.roads.find(e=>e.id===n.droga);if(!t)continue;let r=ov(t,3),i=[0];r.forEach((e,t)=>{t&&i.push(i[t-1]+Math.hypot(e[0]-r[t-1][0],e[1]-r[t-1][1]))});let a=sv(r,n.bok*(C0(t)/2+(n.odsun??0)+n.szer/2)).filter((e,t)=>(n.s?i[t]>=n.s[0]&&i[t]<=n.s[1]:r[t][1]>=(n.od??-1e9)&&r[t][1]<=(n.do??1e9))&&r[t][0]>=(n.xod??-1e9));a.length>1&&e.paths.push({...t,id:`${t.id}/chodnik`,tags:{highway:`footway`,footway:`sidewalk`,surface:n.rodzaj===`asfalt`?`asphalt`:`paving_stones`,width:String(n.szer),...n.zatoka?{zatoka:n.rodzaj??`1`,bok:String(n.bok),...n.linia?{linia:String(-n.bok)}:{}}:{}},pts:a})}}(g,await r(`data/chodniki.json`)),E0([...l.chodniki.map(e=>e.droga),...l.oznakowanie.map(e=>`droga`in e?e.droga:void 0)].filter(e=>!!e));let _=function(e,t){let n=t.map(({pts:t,w:n})=>{let r=[0];t.forEach((e,n)=>{n&&r.push(r[n-1]+Math.hypot(e[0]-t[n-1][0],e[1]-t[n-1][1]))});let i=t[0],a=t.at(-1),o=n/2+1.2;return{pts:t,s:r,r:o,h0:e(i[0],i[1]),h1:e(a[0],a[1]),x0:Math.min(...t.map(e=>e[0]))-o,x1:Math.max(...t.map(e=>e[0]))+o,y0:Math.min(...t.map(e=>e[1]))-o,y1:Math.max(...t.map(e=>e[1]))+o}});return(t,r)=>{for(let i of n)if(!(t<i.x0||t>i.x1||r<i.y0||r>i.y1))for(let n=1;n<i.pts.length;n++){let a=i.pts[n-1],o=i.pts[n],s=o[0]-a[0],c=o[1]-a[1],l=s*s+c*c,u=((t-a[0])*s+(r-a[1])*c)/l;if(u<0||u>1||Math.hypot(a[0]+u*s-t,a[1]+u*c-r)>i.r)continue;let d=(i.s[n-1]+u*Math.sqrt(l))/i.s.at(-1);return Math.max(e(t,r),i.h0+(i.h1-i.h0)*d)}return e(t,r)}}(function(e){if(!e)return()=>0;let t=Float32Array.from(e.z);for(let n=0;n<2;n++){let n=new Float32Array(t.length);for(let r=0;r<e.ny;r++)for(let i=0;i<e.nx;i++){let a=0,o=0;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let c=x_(i+s,0,e.nx-1),l=x_(r+n,0,e.ny-1),u=(s?1:2)*(n?1:2);a+=t[l*e.nx+c]*u,o+=u}n[r*e.nx+i]=a/o}t=n}return(n,r)=>{let i=x_((n-e.x0)/e.step,0,e.nx-1.001),a=x_((r-e.y0)/e.step,0,e.ny-1.001),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c)*.5+c*.5,l=l*l*(3-2*l)*.5+l*.5;let u=(n,r)=>t[r*e.nx+n];return(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l}}(t4(s,c)),[...g.roads,...g.paths].filter(e=>e.tags.bridge&&e.pts.length>1).map(e=>({pts:e.pts,w:C0(e)}))),[v,y]=b0.map(e=>g.roads.find(t=>t.id===e)),b=nv([...v.pts,...y.pts.slice(1)],1),x=function(e,t){let n=e=>({...e,linia:e.linia??t(e.os)});return{...e,zywoploty:e.zywoploty.map(n),ploty:e.ploty.map(n),nawierzchnie:e.nawierzchnie.map(e=>e.os?{...e,linia:t(e.os)}:e)}}(l,([e,t,n])=>sv(b.filter(n=>n[1]>=e-.5&&n[1]<=t+.5),n)),S=i(g),C=uv(g,x,h&&m.w?{...m,a:h}:null),w=g.roads.filter(e=>!/track|construction/.test(e.tags.highway)),T=(Array.isArray(p)?p:[]).map(e=>{let t=0,n=[0,0];for(let r of w)for(let i=1;i<r.pts.length;i++)for(let a of e.obrys){let e=o(a,r.pts[i-1],r.pts[i]),s=Math.hypot(a[0]-e[0],a[1]-e[1]),c=C0(r)/2+.5-s;c>t&&s>.2&&(t=c,n=[(a[0]-e[0])/s*c,(a[1]-e[1])/s*c])}return t?{...e,obrys:e.obrys.map(e=>[e[0]+n[0],e[1]+n[1]])}:e}),E=function(e,t,n){let r=new Map(t.filter(e=>e.zastepuje).map(e=>[e.zastepuje,e.id])),i=new Map(e.buildings.map(e=>[e.id,e]));return[...e.buildings.filter(e=>!r.has(e.id)),...t.map(e=>({id:e.id,tags:e.zastepuje?i.get(e.zastepuje)?.tags??{}:{},rings:[e.obrys]}))].map(e=>{let t=e.rings[0].slice();t[0][0]===t.at(-1)[0]&&t[0][1]===t.at(-1)[1]&&t.pop(),t.reduce((e,n,r)=>e+n[0]*t[(r+1)%t.length][1]-t[(r+1)%t.length][0]*n[1],0)<0&&(t=t.reverse());let r=0,i=0;return t.forEach((e,n)=>{let a=t[(n+1)%t.length],o=Math.atan2(a[1]-e[1],a[0]-e[0])*4,s=Math.hypot(a[0]-e[0],a[1]-e[1]);r+=Math.cos(o)*s,i+=Math.sin(o)*s}),{id:e.id,tags:e.tags,ring:t,o:n[e.id]??{},theta:Math.atan2(i,r)/4}}).filter(e=>e.ring.length>2)}(g,[...x.budynki,...T],u),D=await r(`data/elewacje.json`);for(let e of E){e.id===`way/969306452`&&e.ring.length===14&&e.ring.splice(3,4),e.m=d[e.id];let t=D[e.id];t&&(e.o={...e.o,kolor:t[0]??e.o.kolor,dachKolor:t[1]??void 0,pokrycie:t[2]??e.o.pokrycie,cokol:t[3]??e.o.cokol,...t[4]})}let O=E.filter(e=>!e.o.usuniety).flatMap(xv).filter(e=>!__([e.ring.reduce((e,t)=>e+t[0],0)/e.ring.length,e.ring.reduce((e,t)=>e+t[1],0)/e.ring.length])),k={convenience:`Sklep spożywczy`,supermarket:`Sklep spożywczy`,florist:`Kwiaciarnia`,alcohol:`Alkohole`,antiques:`Antyki`,bakery:`Piekarnia`,butcher:`Sklep mięsny`,hairdresser:`Fryzjer`},A=e=>e.name??k[e.shop??``],j=e=>!!A(e)&&(!!e.shop||/kindergarten|fire_station|community_centre|restaurant|cafe|fast_food|pharmacy|post_office|library|bank|doctors|clinic|dentist|veterinary|car_wash/.test(e.amenity??``)),M=e=>!n4.has(e.id)&&!e.napis&&!e.o.szyld&&!e.o.czesc&&e.id!==`way/328491162`,N=(e,t)=>w_(e[0],e[1],t.ring)?0:lr(e,[...t.ring,t.ring[0]]);for(let e of O)j(e.tags)&&M(e)&&(e.napis=A(e.tags),e.sklep=!!e.tags.shop);for(let e of g.points)if(j(e.tags)){let t=18,n=null;for(let r of O){if(Math.abs(r.ring[0][0]-e.p[0])>70||Math.abs(r.ring[0][1]-e.p[1])>70||r.o.czesc)continue;let i=N(e.p,r);i<t&&(t=i,n=r)}n&&M(n)&&(n.napis=A(e.tags),n.sklep=!!e.tags.shop)}for(let e of g.areas)if(j(e.tags)&&!e.tags.building){let t=60,n=null;for(let r of O){let i=r.ring[0];if(r.o.czesc||!w_(i[0],i[1],e.rings[0]))continue;let a=Math.abs(r.ring.reduce((e,t,n)=>{let i=r.ring[(n+1)%r.ring.length];return e+t[0]*i[1]-i[0]*t[1]},0))/2;a>t&&(t=a,n=r)}n&&M(n)&&(n.napis=A(e.tags),n.sklep=!!e.tags.shop)}let P=new Set(O.filter(e=>e.id===`way/328491162`||e.id in u||e.id.startsWith(`dod/`)||e.ring.some(e=>lr(e,S.pts)<60)).map(e=>e.id));return{d:g,H:_,det:x,surf:C,houses:O,route:S,granica:a.granica,hand:e=>P.has(e.id)}}function i4(e,t){let n=((t+(e===`A`?0:29))%58+58)%58;return n<21?`zielone`:n<24?`zolte`:n<57?`czerwone`:`czerwono-zolte`}function a4(e,t){let n=((t+(e===`A`?0:29))%58+58)%58;return n<14?`zielone`:n<18?n%1<.5?`zielone`:`ciemne`:`czerwone`}var o4=(e,t)=>{let n=t*Math.PI/180,r=[Math.sin(n),0,-Math.cos(n)];return{c:e,n:r,r:[r[2],0,-r[0]]}},$=(e,t,n,r)=>[e.c[0]+e.r[0]*t+e.n[0]*r,e.c[1]+n,e.c[2]+e.r[2]*t+e.n[2]*r],s4=(e,t,n,r,i,a,o,s,c,l)=>{let u=$(n,r,i,a);e.box(t,u[0],u[1],u[2],o,s,c,Math.atan2(n.n[0],n.n[2]),l,!0)},c4=/^(E-17a|B-|F-14|zwolnij|D-18)/;function l4(e,t,n,r,i){let a=o4(t(i.p,0),i.kat),o=`#2f5a45`,s=i.dl/2;for(let t of[-s,0,s])e.tube(`metal`,$(a,t,0,-.7),$(a,t,2.35,-.7),.035,.035,8,o);for(let t of[-s,s])e.tube(`metal`,$(a,t,0,.42),$(a,t,2.45,.42),.035,.035,8,o);s4(e,`blacha`,a,0,2.4,.05,i.dl+.35,.07,1.75,`#6d8579`),s4(e,`metal`,a,0,2.3,.88,i.dl+.35,.16,.05,o);for(let[t,n]of[[-s,0],[0,s]])for(let r of[1,-1]){let i=[$(a,t+.05,.25,-.7),$(a,n-.05,.25,-.7),$(a,n-.05,2.2,-.7),$(a,t+.05,2.2,-.7)];r>0?e.quad(`przezr`,i[0],i[1],i[2],i[3],`#b9d3c8`):e.quad(`przezr`,i[1],i[0],i[3],i[2],`#b9d3c8`)}for(let t of[-s,s]){let n=[$(a,t,.25,-.7),$(a,t,.25,.385),$(a,t,2.2,.385),$(a,t,2.2,-.7)];e.quad(`przezr`,n[0],n[1],n[2],n[3],`#b9d3c8`),e.quad(`przezr`,n[1],n[0],n[3],n[2],`#b9d3c8`)}for(let t of[-.42,-.28,-.14])s4(e,`drewnoL`,a,0,.45,t,i.dl-.5,.035,.11,`#9a6a42`);for(let t of[-s*.6,s*.6])s4(e,`metal`,a,t,0,-.28,.05,.45,.36,o);let c=n.text(`Rozkład jazdy`,{bg:`#f4f3ec`,fg:`#1d2a33`,px:30,pad:70});n.panel(e,c.uv,$(a,s*.55,1.5,-.7+.03),a.r,.7,.7/c.ratio),r.line([[i.p[0]+a.r[0]*s-a.n[0]*.7,i.p[1]-a.r[2]*s+a.n[2]*.7],[i.p[0]-a.r[0]*s-a.n[0]*.7,i.p[1]+a.r[2]*s+a.n[2]*.7]],.1)}function u4(e,t,n,r,i,a,o){let s=(e,t)=>[e[0],n(e[0],e[1])+r(e[0],e[1])+t,-e[1]],c=`#3b564d`,l=e.sygnalizacja,u=new Map,d={czerwone:`#ff2a16`,zolte:`#ffae14`,zielone:`#1dff9a`},f=(e,n,r,i,a,o)=>{let s=$(e,0,n,r),c=u.get(o)??[];u.set(o,c),t.tube(`swiatlo`,s,$(e,0,n,r+.012),i,i,20,a===`czerwone`?`#3a0a08`:a===`zolte`?`#3a2605`:`#062a1c`);for(let t=0;t<18;t++){let a=t/18*6.2832,o=(t+1)/18*6.2832,s=i*.95;c.push(...$(e,0,n,r+.016),...$(e,Math.cos(a)*s,n+Math.sin(a)*s,r+.016),...$(e,Math.cos(o)*s,n+Math.sin(o)*s,r+.016))}for(let a=0;a<9;a++){let o=(t,a)=>{let o=-.25+t/9*(Math.PI+.5);return $(e,Math.cos(o)*(i+.012),n+Math.sin(o)*(i+.012),r+a*(.35+.65*Math.max(0,Math.sin(o))))},s=o(a,0),c=o(a+1,0),l=o(a+1,.24),u=o(a,.24);t.quad(`plastik`,s,c,l,u,`#17191a`),t.quad(`plastik`,c,s,u,l,`#0c0d0e`)}},p=(e,n,r)=>{s4(t,`plastik`,e,0,-.5,0,.34,1,.2,`#15181a`),r&&(s4(t,`plastik`,e,0,-.62,-.05,.62,1.24,.03,`#f2f2ee`),s4(t,`plastik`,e,0,-.58,-.03,.54,1.16,.03,`#101213`)),[`czerwone`,`zolte`,`zielone`].forEach((t,r)=>f(e,.33-r*.33,.1,.135,t,`${n}|${t}`))},m=(e,n)=>{s4(t,`plastik`,e,0,-.33,0,.28,.66,.18,`#15181a`),f(e,.16,.09,.095,`czerwone`,`p${n}|czerwone`),f(e,-.15,.09,.095,`zielone`,`p${n}|zielone`)},h=(e,n,r,a,o=!1)=>{let c=i.sign(n);if(!c)throw Error(`Nieznany znak ${n}`);for(let n of o?[1,-1]:[1]){let l=o4(s(e,0),r+(n<0?180:0));if(i.panel(t,c.uv,$(l,0,a,.09),l.r,c.w,c.h),!o){let n=o4(s(e,0),r+180),i=c.h/2-.03,o=c.w/2-.03;t.quad(`metal`,$(n,-o,a-i,-.085),$(n,o,a-i,-.085),$(n,o,a+i,-.085),$(n,-o,a+i,-.085),`#8d9193`)}}return c.h};{let{a:e,b:n,h:r,glowice:i}=l.brama,o=s(e,0),u=s(n,0),d=(o[1]+u[1])/2+r,f=Math.hypot(u[0]-o[0],u[2]-o[2]),m=[(u[0]-o[0])/f,0,(u[2]-o[2])/f],h=[[o[0],o[1]-.2,o[2]]];for(let e=0;e<=10;e++){let t=e/10*Math.PI/2;h.push([o[0]+m[0]*2.3*(1-Math.cos(t)),d-2.3+2.3*Math.sin(t),o[2]+m[2]*2.3*(1-Math.cos(t))])}for(let e=10;e>=0;e--){let t=e/10*Math.PI/2;h.push([u[0]-m[0]*2.3*(1-Math.cos(t)),d-2.3+2.3*Math.sin(t),u[2]-m[2]*2.3*(1-Math.cos(t))])}h.push([u[0],u[1]-.2,u[2]]);for(let e=1;e<h.length;e++)t.tube(`metal`,h[e-1],h[e],.115,.115,12,c,!1);for(let r of[e,n]){let e=s(r,0);t.tube(`metal`,e,[e[0],e[1]+.9,e[2]],.15,.15,12,c),t.box(`metal`,e[0],e[1],e[2],.42,.03,.42,0,`#4b5f58`),a.circle(r,.2)}for(let e of i){let n=[o[0]+m[0]*f*e.t,d-.12,o[2]+m[2]*f*e.t],r=o4(n,e.patrzy);p({...r,c:$(r,0,0,.24)},e.grupa,!0),t.tube(`metal`,n,$(r,0,0,.16),.035,.035,8,c)}for(let e of[.42,.53,.66]){let n=[o[0]+m[0]*f*e,d+.1,o[2]+m[2]*f*e];t.tube(`metal`,n,[n[0],n[1]+.22,n[2]],.02,.02,6,`#c9cccd`),t.box(`plastik`,n[0],n[1]+.2,n[2],.12,.11,.34,e*9,`#e2e4e3`)}}for(let e of l.maszty){let n=s(e.p,0);a.circle(e.p,.1);let r=2.3,o=(e,t,r)=>{let i=o4([n[0],n[1]+e,n[2]],t);return{...i,c:$(i,0,0,r)}};if(e.piesi&&m(o(2.45,e.piesi.patrzy,.2),e.piesi.grupa),e.auto?.ramie){let r=o4([n[0],n[1]+5.9,n[2]],e.auto.patrzy),i=$(r,e.auto.ramie,0,0);t.tube(`metal`,[n[0],n[1]+3,n[2]],[n[0],n[1]+6,n[2]],.08,.07,12,c),t.tube(`metal`,$(r,0,0,0),i,.06,.045,10,c),p({...r,c:$(r,e.auto.ramie,-.15,.2)},e.auto.grupa,!0)}e.auto?(p(o(3.05,e.auto.patrzy,.2),e.auto.grupa,!1),r=3.55):r=2.85;for(let t of e.znaki??[]){let n=i.sign(t.kod);h(e.p,t.kod,t.patrzy,r+n.h/2+.05,t.kod===`D-6`),r+=n.h+.04}t.tube(`metal`,[n[0],n[1]-.1,n[2]],[n[0],n[1]+r+.05,n[2]],.055,.05,12,c),s4(t,`plastik`,o4(n,e.auto?.patrzy??0),0,1.05,.08,.1,.16,.07,`#d8b21c`)}for(let n of e.znaki)if(c4.test(n.kod)){let e=i.sign(n.kod),r=e.w>.85,o=o4(s(n.p,0),n.patrzy),c=e.w>1.5?2.55:2.2+e.h/2;h(n.p,n.kod,n.patrzy,c);for(let n of r?[-e.w*.3,e.w*.3]:[0]){t.tube(`metal`,$(o,n,-.1,0),$(o,n,c+e.h/2,0),.032,.032,10,`#a5a8a9`);let r=$(o,n,0,0);a.circle([r[0],-r[2]],.05)}}{let n=o4(s(e.kapliczka,0),205),r=`#96523c`;a.circle(e.kapliczka,.75),s4(t,`beton`,n,0,-.2,0,1.7,.36,1.6,`#b7b2a6`),s4(t,`klinkier`,n,0,.16,0,1.24,.75,1.1,r),s4(t,`beton`,n,0,.91,0,1.32,.06,1.18,`#c7c1b3`);for(let e of[-1,1])s4(t,`klinkier`,n,e*.42,.97,0,.2,1.62,.94,r);s4(t,`klinkier`,n,0,.97,-.36,.7,1.62,.2,r),s4(t,`klinkier`,n,0,2.35,.1,.7,.24,.72,r),s4(t,`tynk`,n,0,.97,-.24,.64,1.4,.04,`#b9d2dd`),t.tube(`tynk`,$(n,0,1,.05),$(n,0,1.72,.03),.15,.085,14,`#eef0ee`),t.tube(`tynk`,$(n,0,1.72,.03),$(n,0,1.92,.03),.08,.05,12,`#f3ece2`),t.tube(`tynk`,$(n,0,1.55,.02),$(n,0,1.9,-.02),.13,.085,14,`#7fa9c4`);let i=2.59,o=[$(n,-.72,i,.62),$(n,0,3.2,.62),$(n,0,3.2,-.62),$(n,-.72,i,-.62)],c=[$(n,.72,i,.62),$(n,0,3.2,.62),$(n,0,3.2,-.62),$(n,.72,i,-.62)];t.quad(`dachowka`,o[3],o[0],o[1],o[2],`#8a3324`),t.quad(`dachowka`,c[0],c[3],c[2],c[1],`#8a3324`),t.tri(`klinkier`,$(n,-.6,i,.5),$(n,.6,i,.5),$(n,0,3.14,.5),[0,0],[1.2,0],[.6,.5],r),t.tri(`klinkier`,$(n,.6,i,-.5),$(n,-.6,i,-.5),$(n,0,3.14,-.5),[0,0],[1.2,0],[.6,.5],r),t.quad(`beton`,o[0],c[0],c[3],o[3],`#9d5a48`),t.tube(`metal`,$(n,0,3.2,.3),$(n,0,3.8200000000000003,.3),.018,.018,7,`#26282a`),t.tube(`metal`,$(n,-.17,3.62,.3),$(n,.17,3.62,.3),.016,.016,7,`#26282a`)}for(let n of e.wiaty)l4(t,s,i,a,n);for(let n of e.banery){let e=s(n.a,n.h0),r=s(n.b,n.h0),a=Math.hypot(r[0]-e[0],r[2]-e[2]),o=[(r[0]-e[0])/a,0,(r[2]-e[2])/a],c=[-o[2],0,o[0]],l=n.h1-n.h0,u=[(e[0]+r[0])/2+c[0]*.24,(e[1]+r[1])/2+l/2,(e[2]+r[2])/2+c[2]*.24];i.panel(t,i.banner(n.t,n.bg,n.fg,a/l),u,o,a,l);let d=(e,t)=>[u[0]+o[0]*a*e-c[0]*.012,u[1]+l*t,u[2]+o[2]*a*e-c[2]*.012];if(t.quad(`plastik`,d(.5,-.5),d(-.5,-.5),d(-.5,.5),d(.5,.5),`#b9b9b4`),n.h0>1.5)for(let r of[-.46,0,.46]){let i=d(r,.5);t.tube(`metal`,[i[0]-c[0]*.04,e[1]-n.h0-.1,i[2]-c[2]*.04],[i[0]-c[0]*.04,i[1],i[2]-c[2]*.04],.03,.03,8,`#6d7275`)}}for(let n of e.kontenery){let e=o4(s(n.p,0),n.kat);s4(t,`blacha`,e,0,.12,0,n.dl,2.45,2.4,n.kolor),s4(t,`metal`,e,0,2.57,0,n.dl+.08,.1,2.48,`#2a3b52`),s4(t,`metal`,e,0,.02,0,n.dl+.04,.12,2.44,`#2a3b52`),s4(t,`plastik`,e,-n.dl*.2,.2,1.19,.9,2.05,.05,`#dfe2e2`),s4(t,`plastik`,e,n.dl*.22,1,1.19,1.3,1,.05,`#e9ebea`);let r=[$(e,n.dl*.22-.58,1.07,1.23),$(e,n.dl*.22+.58,1.07,1.23),$(e,n.dl*.22+.58,1.93,1.23),$(e,n.dl*.22-.58,1.93,1.23)];t.quad(`szyba`,r[0],r[1],r[2],r[3]);let i=(t,n)=>{let r=$(e,t,0,n);return[r[0],-r[2]]},o=n.dl/2;a.line([i(-o,1.2),i(o,1.2),i(o,-1.2),i(-o,-1.2),i(-o,1.2)],.05)}let g=[...u].map(([e,t])=>{let n=new xo;n.setAttribute(`position`,new oo(t,3));let r=e.split(`|`)[1],i=new ws(n,new os({color:new bi(d[r]).multiplyScalar(2.4),fog:!1,side:2}));return i.name=e,i.matrixAutoUpdate=!1,o.add(i),{m:i,g:e.replace(`p`,``)[0],ped:e[0]===`p`,c:r}});return e=>{for(let t of g){let n=t.ped?a4(t.g,e):i4(t.g,e);t.m.visible=n===t.c||n===`czerwono-zolte`&&t.c!==`zielone`}}}var d4=[`asfalt_kolor.jpg`,`asfalt_relief.jpg`,`beton_kolor.jpg`,`beton_relief.jpg`,`deski_kolor.jpg`,`deski_relief.jpg`,`klinkier_kolor.jpg`,`klinkier_relief.jpg`,`tynk_kolor.jpg`,`tynk_relief.jpg`,`zwir_kolor.jpg`,`zwir_relief.jpg`];function f4(e,t){let n=b_(t),r=new Float32Array(e*e).map(()=>n());return(t,n)=>{let i=(t%1+1)%1*e,a=(n%1+1)%1*e,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(t,n)=>r[n%e*e+t%e];return(f(o,s)*(1-u)+f(o+1,s)*u)*(1-d)+(f(o,s+1)*(1-u)+f(o+1,s+1)*u)*d}}function p4(e,t,n){let r=b_(n),i=new Float32Array(e*t).map(()=>r());return(n,r)=>{let a=(n%1+1)%1*e,o=(r%1+1)%1*t,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(n,r)=>i[r%t*e+n%e];return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f}}var m4=(e,t,n=4)=>{let r=Array.from({length:n},(n,r)=>f4(e*2**r,t+r*17));return(e,t)=>{let n=0,i=.5,a=0;for(let o of r)n+=o(e,t)*i,a+=i,i*=.5;return n/a}};function h4(e,t){let n=b_(t),r=new Float32Array(e*e*3).map(()=>n()),i={d:0,id:0};return(t,n)=>{let a=t*e,o=n*e,s=Math.floor(a),c=Math.floor(o),l=9,u=9,d=0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let i=(((c+t)%e+e)%e*e+((s+n)%e+e)%e)*3,f=s+n+r[i]-a,p=c+t+r[i+1]-o,m=f*f+p*p;m<l?(u=l,l=m,d=r[i+2]):m<u&&(u=m)}return i.d=Math.min(1,(Math.sqrt(u)-Math.sqrt(l))*1.6),i.id=d,i}}function g4(e,t){return e.wrapS=e.wrapT=s,e.anisotropy=8,e.colorSpace=t?ft:``,e.needsUpdate=!0,e}function _4(e,t,n){let r=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=(n,r)=>e[(r+t)%t*t+(n+t)%t],s=(o(a-1,i)-o(a+1,i))*n,c=(o(a,i-1)-o(a,i+1))*n,l=Math.hypot(s,c,1),u=(i*t+a)*4;r[u]=(s/l*.5+.5)*255,r[u+1]=(c/l*.5+.5)*255,r[u+2]=(1/l*.5+.5)*255,r[u+3]=x_(o(a,i),0,1)*255}let i=new Es(r,t,t,j);return i.generateMipmaps=!0,i.minFilter=h,i.magFilter=p,g4(i,!1)}function v4(e,t,n,r,i){let a=new Uint8Array(t*t*4),o=new Float32Array(t*t);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=i((n+.5)/t,(e+.5)/t),s=(e*t+n)*4;for(let e=0;e<3;e++)a[s+e]=x_(r.c[e],0,1)*255;a[s+3]=255,o[e*t+n]=r.h}let s=new Es(a,t,t,j);s.generateMipmaps=!0,s.minFilter=h,s.magFilter=p;let c={map:g4(s,!0),normal:_4(o,t,r),size:n},l=d4.find(t=>t.replace(/\.\w+$/,``)===e);return l&&new lu().load(`./textures/${l}`,e=>{let n=document.createElement(`canvas`);n.width=n.height=t;let i=n.getContext(`2d`,{willReadFrequently:!0});i.drawImage(e,0,0,t,t);let a=i.getImageData(0,0,t,t).data,o=new Float32Array(t*t);for(let e=0;e<t*t;e++)o[e]=(a[e*4]*.3+a[e*4+1]*.6+a[e*4+2]*.1)/255;c.map.image.data.set(a),c.map.needsUpdate=!0,c.normal.image.data.set(_4(o,t,r).image.data),c.normal.needsUpdate=!0}),d4.includes(`${e}_kolor.jpg`)&&function(e,t,n){let r=y4[e];if(!r)return;let i=e=>e.image.data;n.size=r.size;let a=n=>new lu().loadAsync(`./textures/${e}_${n}.jpg`).then(e=>{let n=document.createElement(`canvas`);n.width=n.height=t;let i=n.getContext(`2d`,{willReadFrequently:!0});return i.imageSmoothingQuality=`high`,i.translate(0,t),i.scale(1,-1),r.obrot&&(i.translate(t,0),i.rotate(Math.PI/2)),i.drawImage(e,0,0,t,t),i.getImageData(0,0,t,t).data});b4.push(Promise.all([a(`kolor`),a(`relief`)]).then(([e,a])=>{r.bezRys&&function(e,t,n){let r=n>>3,i=S4(e,n,8),a=S4(e,n,r),o=new Float32Array(n*n),s=Uint8Array.from(e),c=Uint8Array.from(t);for(let e=0;e<n;e++)for(let t=0;t<n;t++)o[e*n+t]=C_(.9,.8,a(t,e)/i(t,e));let l=[[.31,.47],[.63,.19],[.17,.71],[.5,.5],[.83,.37],[.41,.87],[.73,.67],[.09,.29]].map(([e,t])=>[Math.round(e*n),Math.round(t*n)]);for(let r=0;r<n;r++)for(let i=0;i<n;i++){let a=r*n+i,u=o[a];if(u<.02)continue;let d=a,f=u;for(let[e,t]of l){let a=(r+t)%n*n+(i+e)%n;if(o[a]<f-.05&&(f=o[a],d=a,f<.01))break}for(let n=0;n<3;n++)e[a*4+n]=s[a*4+n]*(1-u)+s[d*4+n]*u,t[a*4+n]=c[a*4+n]*(1-u)+c[d*4+n]*u}}(e,a,t),r.rowno&&function(e,t,n){let r=S4(e,t,8),i=0;for(let n=0;n<t*t;n++)i+=x4(e,n)/(t*t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let s=(a*t+o)*4,c=1+(i/r(o,a)-1)*n;for(let t=0;t<3;t++)e[s+t]=Math.min(255,e[s+t]*c)}}(e,t,r.rowno);let o=i(n.map),s=i(n.normal),c=t*t,l=[0,0,0],u=[0,0,0];for(let t=0;t<c;t++)for(let n=0;n<3;n++)l[n]+=o[t*4+n]/c,u[n]+=e[t*4+n]/c;let d=u[0]*.3+u[1]*.6+u[2]*.1,f=r.k??1;for(let t=0;t<c;t++){let n=t*4,i=(e[n]*.3+e[n+1]*.6+e[n+2]*.1)/d;for(let t=0;t<3;t++)o[n+t]=x_(l[t]*(1+((r.szare?i:e[n+t]/u[t])-1)*f),0,255);s[n]=r.obrot?a[n+1]:a[n],s[n+1]=r.obrot?255-a[n]:a[n+1],s[n+2]=a[n+2],s[n+3]=x_((i-.5)*255,0,255)}n.map.needsUpdate=n.normal.needsUpdate=!0}).catch(t=>console.warn(`tekstura`,e,t)))}(e,t,c),c}var y4={asfalt:{size:3,k:.8,rowno:.85,bezRys:!0},zwir:{size:2.3},tynk:{size:2,szare:!0,k:.5,rowno:1,bezRys:!0},klinkier:{size:1.4,k:.9},deski:{size:1.8,szare:!0,obrot:!0},beton:{size:1.8,szare:!0,k:.8,rowno:.6}},b4=[],x4=(e,t)=>e[t*4]*.3+e[t*4+1]*.6+e[t*4+2]*.1;function S4(e,t,n){let r=new Float32Array(n*n),i=t/n;for(let a=0;a<t;a++)for(let o=0;o<t;o++)r[Math.floor(a/i)*n+Math.floor(o/i)]+=x4(e,a*t+o)/(i*i);return(e,t)=>{let a=e/i-.5+n,o=t/i-.5+n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=(e,t)=>r[t%n*n+e%n];return(d(s,c)*(1-l)+d(s+1,c)*l)*(1-u)+(d(s,c+1)*(1-l)+d(s+1,c+1)*l)*u}}var C4=e=>[e,e,e],w4=new Float32Array(4096).map(b_(77)),T4=(e,t)=>w4[((e*73+t*151)%4096+4096)%4096];function E4(e,t,n=512){let r=document.createElement(`canvas`);r.width=r.height=n;let i=r.getContext(`2d`),a=b_(t),o=n/512,l=document.createElement(`canvas`);l.width=l.height=n;let u=l.getContext(`2d`),d=b_(t+50);if(u.fillStyle=`rgb(128,128,128)`,u.fillRect(0,0,n,n),e===`igla`){let e=(t,n,r,s,c)=>{let l=Math.round(s/5);for(let e=0;e<=l;e++){let c=e/l,u=t+Math.cos(r)*s*c,d=n+Math.sin(r)*s*c;for(let e of[-1,1]){let t=(17+a()*9)*o*(1-c*.35),n=r+e*(.75+a()*.5),s=38+a()*46;i.strokeStyle=`rgb(${s*.62},${+s},${s*.62})`,i.lineWidth=2.3*o,i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(n)*t,d+Math.sin(n)*t),i.stroke()}}if(c>1)for(let i=1;i<9;i++)for(let a of[-1,1]){let o=i/9;e(t+Math.cos(r)*s*o,n+Math.sin(r)*s*o,r+a*.85,s*(.46-o*.33),1)}};e(6*o,n/2,0,n*.95,2)}else{let t=e===`lisc`?4300:3200,r=Array.from({length:58},()=>{let e=a()*6.283,t=Math.sqrt(a())*.36;return{x:.5+Math.cos(e)*t,y:.5+Math.sin(e)*t,s:.014+a()*.024}});for(let s=0;s<t;s++){let c=a()*6.283,l=Math.sqrt(a())*(e===`lisc`?.44:.7)*n,f=n/2+Math.cos(c)*l,p=n/2+Math.sin(c)*l;if(e===`lisc`){let e=r[Math.floor(a()*r.length)],t=Math.sqrt(-2*Math.log(1-a()*.995))*e.s,i=a()*6.283;f=n*Math.min(.97,Math.max(.03,e.x+Math.cos(i)*t)),p=n*Math.min(.97,Math.max(.03,e.y+Math.sin(i)*t))}let m=(e===`lisc`?4.2+a()*4.4:5+a()*4.5)*o,h=.5+a()*.45+s/t*.35,g=a()*6.283,_=a()<.04?1.35:1;u.save(),u.translate(f,p),u.rotate(g),u.fillStyle=`rgb(${40+d()*176},${40+d()*176},${40+d()*176})`,u.beginPath(),u.moveTo(-m,0),u.quadraticCurveTo(0,-m*.75,m,0),u.quadraticCurveTo(0,m*.75,-m,0),u.fill(),u.restore(),i.save(),i.translate(f,p),i.rotate(g),i.fillStyle=`rgb(${(66+a()*18)*h*_},${(92+a()*10)*h},${(36+a()*8)*h})`,i.beginPath(),i.moveTo(-m,0),i.quadraticCurveTo(0,-m*.75,m,0),i.quadraticCurveTo(0,m*.75,-m,0),i.fill(),i.strokeStyle=`rgba(150,175,95,${.25*h})`,i.lineWidth=o,i.beginPath(),i.moveTo(-m,0),i.lineTo(m,0),i.stroke(),i.restore()}}let f=i.getImageData(0,0,n,n),m=[0,0,0,0];for(let e=0;e<f.data.length;e+=4)if(f.data[e+3]>200){for(let t=0;t<3;t++)m[t]+=f.data[e+t];m[3]++}let g=new Uint8Array(f.data.length);for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=((n-1-e)*n+t)*4,i=(e*n+t)*4,a=f.data[r+3];for(let e=0;e<3;e++)g[i+e]=a>60?f.data[r+e]:m[e]/m[3];g[i+3]=a}let _=new Es(g,n,n,j);_.generateMipmaps=!0,_.minFilter=h,_.magFilter=p;let v=new gc(l);return g4(v,!1),v.anisotropy=2,v.wrapS=v.wrapT=s,_.userData.tilt=e===`igla`?null:v,g4(_,!0),_.wrapS=_.wrapT=e===`zywoplot`?s:c,_}var e3=e=>{let t=new xo;return t.setAttribute(`position`,new oo(e.p,3)),t.setAttribute(`normal`,new oo(e.n,3)),t.setAttribute(`uv`,new oo(e.uv,2)),t.setAttribute(`color`,new oo(e.c,3)),t},t3=()=>({p:[],n:[],uv:[],c:[]});function n3(e,t,n,r,i,a,o=!1){let s=(e,i)=>t.clone().addScaledVector(n,e).addScaledVector(r,i),c=o?[s(0,-.5),s(1,-.5),s(1,.5),s(0,.5)]:[s(-.5,-.5),s(.5,-.5),s(.5,.5),s(-.5,.5)],l=[[0,0],[1,0],[1,1],[0,1]];for(let t of[0,1,2,0,2,3])e.p.push(...c[t].toArray()),e.n.push(i.x,i.y,i.z),e.uv.push(...l[t]),e.c.push(a,a,a)}function r3(e,t,n,r,i,a=7){let o=n.clone().sub(t),s=o.length();o.normalize();let c=new q(+(Math.abs(o.y)>.9),Math.abs(o.y)>.9?0:1,0).cross(o).normalize(),l=o.clone().cross(c),u=e=>{let t=e/a*6.2832;return c.clone().multiplyScalar(Math.cos(t)).addScaledVector(l,Math.sin(t))};for(let o=0;o<a;o++){let c=u(o),l=u(o+1),d=t.clone().addScaledVector(c,r),f=t.clone().addScaledVector(l,r),p=n.clone().addScaledVector(l,i),m=n.clone().addScaledVector(c,i);for(let[t,n,r,i]of[[d,c,o,0],[f,l,o+1,0],[p,l,o+1,s],[d,c,o,0],[p,l,o+1,s],[m,c,o,s]])e.p.push(t.x,t.y,t.z),e.n.push(n.x,n.y,n.z),e.uv.push(r/a,i*6),e.c.push(1,1,1)}}function i3(e,t,n){let r=b_(t*97+e.length),i=t3(),a=t3(),o=(e,t,n)=>new q(e,t,n),s=()=>o(r()-.5,r()-.5,r()-.5).normalize();if(e===`swierk`){n<2&&r3(a,o(0,0,0),o(0,.97,0),.02,.003,n?5:8);let e=[28,24,16][n],t=[9,6,5][n];for(let a=0;a<e;a++){let s=a/(e-1),c=.1+s*.86,l=.24*(1-s)**.85+.02;for(let e=0;e<t;e++){let u=e/t*6.283+a*1.9+r()*.5,d=o(Math.cos(u),-.28-r()*.22+s*.35,Math.sin(u)).normalize(),f=o(-Math.sin(u),(r()-.5)*.5,Math.cos(u)).normalize(),p=l*(.85+r()*.35),m=.62+.5*s+r()*.2,h=o(d.x,.55,d.z).normalize(),g=d.clone().cross(f).normalize();n3(i,o(0,c,0),d.clone().multiplyScalar(p),f.multiplyScalar(p*[.85,1.05,1.3][n]),h,m,!0),(e%2==0||n)&&n3(i,o(0,c-p*.06,0),d.clone().multiplyScalar(p),g.multiplyScalar(p*.8),h,m*.85,!0)}}return{leaf:e3(i),wood:e3(a)}}if(e===`tuja`){let e=[150,60,22][n],t=[.17,.27,.44][n];for(let n=0;n<e;n++){let a=(n+r())/e,s=r()*6.283,c=.03+a*.95,l=.21*Math.min(1,(1-a)*2.4+.12)*Math.min(1,.7+a*2),u=o(Math.cos(s),.25+a*.5,Math.sin(s)).normalize(),d=o(-Math.sin(s),(r()-.5)*.4,Math.cos(s)),f=u.clone().cross(d).normalize().negate();n3(i,o(Math.cos(s)*l,c,Math.sin(s)*l),d.multiplyScalar(t),f.multiplyScalar(t*1.1),u,.7+r()*.4)}return{leaf:e3(i),wood:e3(a)}}let c=e===`krzew`,l=c?.38:.6,u=[],d=c?5:11;for(let e=0;e<d;e++){let t=e*2.4+r(),n=e?.1+r()*.13:0;u.push({c:o(Math.cos(t)*n*(c?1.8:1),l+(r()-.42)*(c?.3:.42),Math.sin(t)*n*(c?1.8:1)),r:(c?.26:.15)+r()*.06})}if(n<2){let e=o((r()-.5)*.03,c?.08:.3,(r()-.5)*.03);r3(a,o(0,-.02,0),e,c?.012:.0165,c?.01:.0125,n?6:16),c||r3(a,o(0,-.02,0),o(0,.035,0),.025,.0158,n?6:16);for(let t of u){let i=e.clone().lerp(t.c,.5).add(o((r()-.5)*.04,.01,(r()-.5)*.04));r3(a,e,i,.0095,.006,n?5:10),r3(a,i,t.c,.006,.002,n?4:7)}}let f=o3.dense*[1,.7,.6][n],p=Math.round([44,34,11][n]*f),m=[.125,.14,.23][n]*(c?1.5:1)/f**.3,h=o(0,l-.06,0);for(let e of u)for(let t=0;t<p;t++){let t=s(),n=e.c.clone().addScaledVector(t,e.r*(.55+.45*Math.sqrt(r())));n.y<.03&&(n.y=.03);let a=n.clone().sub(h).normalize().lerp(t,.45).normalize(),o=s().lerp(t,.4).normalize(),c=o.clone().cross(s()).normalize(),l=o.clone().cross(c),u=m*(.8+r()*.5),d=n.clone().sub(h).length()/.36;n3(i,n,c.multiplyScalar(u),l.multiplyScalar(u),a,.5+.5*Math.min(1,d)+.12*t.y+r()*.14)}return{leaf:e3(i),wood:e3(a)}}var a3={value:0},o3={on:!1,dense:1},s3=`
float lH(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} float lN(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lH(i),lH(i+vec2(1,0)),f.x),mix(lH(i+vec2(0,1)),lH(i+1.),f.x),f.y);}`;function c3(e,t,n=0){let r=new sl({map:e,alphaTest:.42,side:2,roughness:.78,metalness:0,vertexColors:!0});return r.onBeforeCompile=r=>{r.uniforms.uT=a3;let i=e.userData.tilt;i&&(r.uniforms.uTilt={value:i}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec3 ip=instanceMatrix[3].xyz; float hs=length(instanceMatrix[1].xyz);
      #else
      vec3 ip=position*.3; float hs=1.;
      #endif
      float g=sin(uT*1.1+ip.x*.13+ip.z*.17)*.5+.5, q=position.y*hs;
      transformed.x+=(sin(uT*1.7+ip.x+q*.4)*.012*g+sin(uT*5.3+position.x*37.+position.y*29.)*.0035*g)*float(${t.toFixed(2)})*min(1.,q*.5)*1.;
      transformed.z+=(cos(uT*1.4+ip.z+q*.4)*.010*g+cos(uT*4.7+position.z*41.)*.0035*g)*float(${t.toFixed(2)})*min(1.,q*.5);${n?`
      transformed*=smoothstep(${n.toFixed(1)},${(n*.62).toFixed(1)},distance(cameraPosition.xz,ip.xz)+fract(ip.x*7.3+ip.z*3.1)*${(n*.2).toFixed(1)});`:``}`),r.fragmentShader=r.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize(vNormal); ${i?`normal=normalize(normal+(texture2D(uTilt,vMapUv).rgb-.5)*1.5);`:``} vec3 nonPerturbedNormal=normal; float faceDirection=1.;`).replace(`#include <common>`,`#include <common>
${i?`uniform sampler2D uTilt;`:``}${s3}`).replace(`#include <map_fragment>`,t!==1||o3.dense<2?`diffuseColor*=texture2D(map,vMapUv,-.6);`:`vec4 lt=texture2D(map,vMapUv,-.6); { // Gdy liście tekstury schodzą poniżej piksela, zastępują je plamki stałej wielkości na ekranie (dwie oktawy z płynnym przejściem).
      float px=max(length(dFdx(vMapUv)),length(dFdy(vMapUv))), il=smoothstep(1.3,3.2,px*${e.image.width.toFixed(1)}), o=log2(.30/px), fo=floor(o), F=exp2(fo); vec2 lu=vMapUv+vColor.gr*7.; float d=mix(lN(lu*F),lN(lu*F*2.),o-fo)-.5;
      lt.a+=d*.75*il*smoothstep(.02,.35,lt.a)*(1.-.6*smoothstep(.8,1.,lt.a)); lt.rgb*=1.+d*1.15*il; } diffuseColor*=vec4(lt.rgb,clamp(lt.a,0.,1.));`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColor*=.3; material.specularColorBlended*=.3;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=${t===.25?`2.1`:`1.3`};
      #if NUM_DIR_LIGHTS > 0
      { float th=pow(max(dot(-directionalLights[0].direction,normalize(vViewPosition)),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.1,.45)*directionalLights[0].color*th*.09*vColor.g; }
      #endif`)},r.customProgramCacheKey=()=>`leaf${t}${!!e.userData.tilt}${n}`,r.alphaToCoverage=o3.on,r}var l3={lisc:`#ffffff`,swierk:`#e8f4ee`,tuja:`#d9efc6`,krzew:`#f2ffd6`,bordo:`#ffffff`},u3=[1,.27,.62],d3=[`lisc`,`swierk`,`tuja`,`krzew`,`bordo`],f3=3e4,p3=[1100,3500,6e3],m3=class{near;sets=new Map;cienie=[];last=new q(1e9,0,0);dir=1e9;mats;cells=new Map;imp;cien;constructor(e,t,n,r,i,a,o,s){this.near=i;let c=c3(E4(`lisc`,3,a),1),l=c3(E4(`igla`,4,a),.6),u=c3(E4(`zywoplot`,5,a),.5);u.alphaTest=.3,l.alphaTest=.16,c.alphaTest=.34;let d=e=>e===`swierk`?l:e===`tuja`?u:c,f=a>512?320:224,p=Math.round(f*1.4),m=new sr(f*5,p*3,{generateMipmaps:!0,minFilter:h,colorSpace:``}),g=new sr(f*5,p*3,{generateMipmaps:!0,minFilter:h,colorSpace:``,type:C}),_=new Cu(-.5,.5,1.03,-.02,-2,2),v=o.getRenderTarget(),y=o.toneMapping,b=o.autoClear,x=o.getClearColor(new bi),S=o.getClearAlpha();o.toneMapping=0,o.setRenderTarget(g),o.setClearColor(new bi().setRGB(.5,.55,.9),0),o.setRenderTarget(m),o.clear(),o.setRenderTarget(g),o.setClearColor(`#33431c`,0),o.clear();let w=(e,t)=>new al({side:2,toneMapped:!1,uniforms:{tM:{value:e}},vertexShader:`varying vec3 vN;varying vec2 vU;void main(){vN=normal;vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vN;varying vec2 vU;uniform sampler2D tM;void main(){${e?`if(texture2D(tM,vU).a<${t.toFixed(2)})discard;`:``}gl_FragColor=vec4(normalize(vN)*.5+.5,1.);}`});o.autoClear=!1,d3.forEach((t,i)=>{for(let a=0;a<3;a++){let s=e.filter(e=>e.sp===t&&e.v===a).length,c=[0,1,2].map(e=>i3(t,a+1,e));for(let e=0;e<3;e++){let l=c[e];if(!e){let e=new Ci;e.add(new ws(l.leaf,new os({map:d(t).map,alphaTest:d(t).alphaTest,side:2,vertexColors:!0}))),l.wood.attributes.position.count&&e.add(new ws(l.wood,new os({color:`#4a4034`}))),g.viewport.set(i*f,a*p,f,p),g.scissor.set(i*f,a*p,f,p),g.scissorTest=!0,o.setRenderTarget(g),o.render(e,_),e.children[0].material=w(d(t).map,d(t).alphaTest),e.children[1]&&(e.children[1].material=w(null,0)),m.viewport.set(i*f,a*p,f,p),m.scissor.set(i*f,a*p,f,p),m.scissorTest=!0,o.setRenderTarget(m),o.render(e,_)}let u=Math.min(s,p3[e]);if(!u)continue;let h=new cc(l.leaf,d(t),u),v=[h];l.wood.attributes.position.count&&v.push(new cc(l.wood,r,u));for(let t of v)t.frustumCulled=!1,t.castShadow=e<2&&t!==h,t.receiveShadow=e<2,t.count=0,n.add(t);if(h.instanceColor=new ec(new Float32Array(u*3).fill(1),3),e<2){let r=new cc(c[e+1].leaf,d(t),0);r.instanceMatrix=h.instanceMatrix,r.frustumCulled=!1,r.castShadow=!0,r.receiveShadow=!1,n.add(r),r.onBeforeRender=()=>{r.count=0},r.onAfterRender=()=>{r.count=h.count},this.cienie.push([r,h])}this.sets.set(`${t}${a}${e}`,{m:v,k:0,cap:u})}}}),g.scissorTest=!1,o.setRenderTarget(v),o.toneMapping=y,o.autoClear=b,o.setClearColor(x,S);let T=new Eu;T.setAttribute(`position`,new oo([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),T.setAttribute(`normal`,new oo([0,0,1,0,0,1,0,0,1,0,0,1],3)),T.setAttribute(`uv`,new oo([0,.02,1,.02,1,.98,0,.98],2)),T.setIndex([0,1,2,0,2,3]),T.instanceCount=0;let E=e=>{let t=new ec(new Float32Array(f3*e),e);return t.setUsage(vt),t};this.imp={g:T,p:E(4),s:E(3),c:E(3)},T.setAttribute(`aP`,this.imp.p),T.setAttribute(`aS`,this.imp.s),T.setAttribute(`aC`,this.imp.c);let D=new sl({map:g.texture,alphaTest:.4,roughness:.9});D.onBeforeCompile=e=>{e.uniforms.uNm={value:m.texture},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aP; attribute vec3 aS,aC; varying vec3 vC,vDr;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv=(uv+aS.yz)/vec2(5.,3.); vC=aC;`).replace(`#include <beginnormal_vertex>`,`vec3 dr=cameraPosition-aP.xyz; dr.y=0.; dr=normalize(dr); vec3 rg=vec3(dr.z,0.,-dr.x); vDr=dr; vec3 objectNormal=dr;`).replace(`#include <begin_vertex>`,`vec3 transformed=aP.xyz+rg*position.x*aS.x+vec3(0.,position.y*aP.w,0.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC,vDr; uniform sampler2D uNm;
float hL(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} float nL(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hL(i),hL(i+vec2(1,0)),f.x),mix(hL(i+vec2(0,1)),hL(i+1.),f.x),f.y);} float lisc;`).replace(`#include <color_fragment>`,`diffuseColor.rgb*=vC;`).replace(`#include <map_fragment>`,`vec4 im=texture2D(map,vMapUv,-.5); im.rgb/=max(im.a,.05); vec2 lp=vMapUv*vec2(150.,126.); float lw=max(fwidth(lp.x),fwidth(lp.y)); lisc=(nL(lp+vC.xy*91.)-.5)*(1.-smoothstep(.5,1.4,lw))+(nL(lp*2.3+vC.yz*57.)-.5)*.8*(1.-smoothstep(.22,.6,lw)); im.a+=lisc*.95*smoothstep(.02,.3,im.a)*(1.-.75*smoothstep(.75,1.,im.a)); diffuseColor*=vec4(im.rgb,clamp(im.a,0.,1.)); diffuseColor.rgb*=1.+lisc*.9; // tło atlasu jest czarne: bez dzielenia drzewo ma ciemną obwódkę
`).replace(`#include <normal_fragment_begin>`,`vec4 nq=texture2D(uNm,vMapUv); vec3 nm=nq.xyz/max(nq.a,.05)*2.-1.,dw=normalize(vDr); nm.xy+=lisc*vec2(.9,1.3); vec3 normal=normalize((viewMatrix*vec4(vec3(dw.z,0.,-dw.x)*nm.x+vec3(0.,nm.y+.08,0.)+dw*nm.z,0.)).xyz); vec3 nonPerturbedNormal=normal; float faceDirection=1.;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColor*=.3; material.specularColorBlended*=.3;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=1.3; reflectedLight.directDiffuse*=.9;`)},D.customProgramCacheKey=()=>`impostor`;let O=new ws(T,D);O.frustumCulled=!1,O.matrixAutoUpdate=!1,n.add(O),this.mats=[c,l,u,D];let k=new Eu,A=Math.hypot(s.x,s.z),j=-s.x/A,M=-s.z/A,N=Math.min(2.4,A/s.y);k.setAttribute(`position`,new oo([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),k.setIndex([0,2,1,0,3,2]),k.instanceCount=0,this.cien={g:k,p:E(4),s:E(2)},k.setAttribute(`aP`,this.cien.p),k.setAttribute(`aS`,this.cien.s);let P=new ws(k,new al({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60,toneMapped:!1,uniforms:{uD:{value:new q(j,M,N)}},vertexShader:`attribute vec4 aP;attribute vec2 aS;uniform vec3 uD;varying vec2 vQ;varying float vA;void main(){vQ=position.xz;float h=aP.w,L=h*.33*uD.z+aS.x*.36,c=h*.62*uD.z,f=c+position.z*L;vec3 p=vec3(aP.x+uD.x*f+uD.y*position.x*aS.x*.46,mix(aP.y,aS.y,f/(h*uD.z+.01))+.12,aP.z+uD.y*f-uD.x*position.x*aS.x*.46);float d=distance(cameraPosition,p);vA=.5*exp(-d*d*4e-6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vQ;varying float vA;void main(){float a=smoothstep(1.,.45,length(vQ))*vA;if(a<.01)discard;gl_FragColor=vec4(.012,.018,.016,a);}`}));P.frustumCulled=!1,P.matrixAutoUpdate=!1,P.renderOrder=-1,n.add(P);let F=new q(0,1,0),I=new mn,L=new ur;e.forEach((e,n)=>{let r=e.h*(e.r?e.r/e.h*2.4:e.sp===`lisc`||e.sp===`bordo`?1.12:e.sp===`krzew`?1.1:e.sp===`tuja`?e.h<2.2?1.5:.95:1),i=t(e.x,e.y)-.05,a=`${Math.floor(e.x/64)}|${Math.floor(e.y/64)}`,o=this.cells.get(a);o||this.cells.set(a,o={x:Math.floor(e.x/64)*64+32,z:-Math.floor(e.y/64)*64-32,n:0,t:[]}),e.h>4&&o.n++,L.compose(new q(e.x,i,-e.y),I.setFromAxisAngle(F,e.rot),new q(r,e.h,r)),o.t.push({x:e.x,z:-e.y,low:e.h<4,odd:n%2==1,m:Float32Array.from(L.elements),c:e.tint,key:`${e.sp}${e.v}`,imp:[i,e.h,r,d3.indexOf(e.sp),e.v,t(e.x+j*e.h*N,e.y-M*e.h*N)-.05]})})}update(e,t=!1){let n=e.position,r=e.matrixWorld.elements,i=-r[8],a=-r[10],o=Math.atan2(i,a),s=Math.abs(Math.atan2(Math.sin(o-this.dir),Math.cos(o-this.dir)));if(!t&&n.distanceToSquared(this.last)<16&&s<.14)return;this.last.copy(n),this.dir=o;let c=Math.atan(Math.tan(e.fov*Math.PI/360)*e.aspect)+.24,l=Math.cos(Math.min(c,3)),u=Math.hypot(i,a)||1,d=i/u,f=a/u,p=this.imp.p.array,m=this.imp.s.array,h=this.imp.c.array,g=this.cien.p.array,_=this.cien.s.array,v=0,y=0;for(let e of this.sets.values())e.k=0;for(let e of this.cells.values()){let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r);if(i>950||i>110&&(t*d+r*f+46)/i<l-46/i)continue;let a=e.n>13;for(let t of e.t){let e=t.x-n.x,r=t.z-n.z,i=Math.hypot(e,r);if(t.low&&i>260||i>34&&(e*d+r*f)/i<l)continue;let o=t.low?i*1.7:i,s=o<this.near?0:o<this.near*2.4?1:o<Math.max(this.near*3.6,70)?2:3,c=s<3?this.sets.get(t.key+s):void 0;if(s>1&&y<f3&&i<700&&!t.low&&!a){let e=t.imp;g[y*4]=t.x,g[y*4+1]=e[0],g[y*4+2]=t.z,g[y*4+3]=e[1],_[y*2]=e[2],_[y*2+1]=e[5],y++}if(c&&c.k<c.cap){let e=c.k++;for(let n of c.m)n.instanceMatrix.array.set(t.m,e*16);t.c.toArray(c.m[0].instanceColor.array,e*3);continue}let u=i>480;if(u&&t.odd||v>=f3)continue;let b=t.imp;p[v*4]=t.x,p[v*4+1]=b[0],p[v*4+2]=t.z,p[v*4+3]=b[1],m[v*3]=b[2]*(u?1.35:1),m[v*3+1]=b[3],m[v*3+2]=b[4],t.c.toArray(h,v*3),v++}}for(let e of this.sets.values())for(let t of e.m)t.count=e.k,t.visible=e.k>0,e.k&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,e.k*16),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.clearUpdateRanges(),t.instanceColor.addUpdateRange(0,e.k*3),t.instanceColor.needsUpdate=!0));for(let[e,t]of this.cienie)e.count=t.count,e.visible=t.visible;this.imp.g.instanceCount=v,this.cien.g.instanceCount=y;for(let[e,t,n]of[[this.imp.p,4,v],[this.imp.s,3,v],[this.imp.c,3,v],[this.cien.p,4,y],[this.cien.s,2,y]])e.clearUpdateRanges(),e.addUpdateRange(0,n*t),e.needsUpdate=!0}},h3=(e,t)=>{let n=e.p.length/3;if(!n)return null;let r={mat:t,p:Float32Array.from(e.p),n:new Int8Array(n*4),uv:Float32Array.from(e.uv),c:new Uint16Array(n*4)};for(let t=0;t<n;t++){for(let n=0;n<3;n++)r.n[t*4+n]=Math.round(e.n[t*3+n]*127),r.c[t*4+n]=Math.min(65535,e.c[t*3+n]/2*65535);r.c[t*4+3]=65535}return r};function g3(e,t,n,r,i,a=1.25){let o=e.typ===`bordo`?new bi(1.9,.42,.9):new bi(e.typ===`lisc`||e.typ===`krzaki`?`#f4ffd8`:`#c4dcae`);if(n.line(e.linia,e.w/2),e.typ===`tuje`||e.typ===`krzaki`){let n=e.typ===`krzaki`,a=.3;for(let s=1;s<e.linia.length;s++){let c=e.linia[s-1],l=e.linia[s],u=Math.hypot(l[0]-c[0],l[1]-c[1]),d=a;for(;d<u;d+=n?e.w*(.9+r()*1.5):e.w*(.92+r()*.16)){let a=c[0]+(l[0]-c[0])*d/u,s=c[1]+(l[1]-c[1])*d/u,f=t(a,s)-.05,p=n?Math.min(2.3,e.h)*(.45+r()*.6):e.h*(.88+r()*.24),m=n?e.w*(.5+r()*.35):e.w*.56,[h,g]=i(c),_=e=>n?m*Math.sqrt(Math.max(0,1-(e*1.55-.55)**2)):m*Math.min(1,.55+e*3)*(1-e)**.62;for(let e=0;e<7;e++)for(let[t,r]of[[0,.2],[.2,.6],[.6,.98]]){let i=(e,t)=>{let r=e/7*6.283;return new q(a+Math.cos(r)*_(t)*(n?.6:.62),f+t*p*(n?.8:.95),-s-Math.sin(r)*_(t)*(n?.6:.62))},o=i(e,t),c=i(e+1,t),l=i(e+1,r),u=i(e,r),d=c.clone().sub(o).cross(u.clone().sub(o)).normalize();for(let e of[o,c,l,o,l,u])g.p.push(e.x,e.y,e.z),g.n.push(d.x,d.y,d.z),g.uv.push(0,0),g.c.push(1,1,1)}for(let e=Math.round(n?24+46*p*m:46*p);e>0;e--){let e=n?.05+r()*.93:1-Math.sqrt(r())*.99,t=r()*6.283,i=new q(Math.cos(t),.3,-Math.sin(t)).normalize(),c=n?.3+r()*.2:(.2+r()*.1)*(.6+.5*(1-e)),l=i.clone().add(new q((r()-.5)*.5,(r()-.5)*.4,(r()-.5)*.5)).normalize(),u=new q(0,1,0).addScaledVector(l,-l.y).normalize(),d=u.clone().cross(l),m=h.c.length;n3(h,new q(a+Math.cos(t)*_(e),f+.04+e*p,-s-Math.sin(t)*_(e)),d.multiplyScalar(c),u.multiplyScalar(c*1.35),i,(.6+.4*e)*(.85+r()*.3));for(let e=m;e<h.c.length;e+=3)h.c[e]*=o.r,h.c[e+1]*=o.g,h.c[e+2]*=o.b}}a=d-u}}else for(let n=1;n<e.linia.length;n++){let s=e.linia[n-1],c=e.linia[n],l=Math.hypot(c[0]-s[0],c[1]-s[1]);if(l<.01)continue;let[u,d]=i(s),f=(c[0]-s[0])/l,p=(c[1]-s[1])/l,m=p,h=-f,g=e.w/2-.12,_=e.h-.12,v=(e,n,r)=>{let i=s[0]+f*e+m*n,a=s[1]+p*e+h*n;return new q(i,t(i,a)+r,-a)},y=new q(0,1,0),b=new q(m,0,-h),x=new q(f,0,-p),S=e=>{let t=s[0]+f*e,n=s[1]+p*e;return .6*Math.sin(t*1.9+n*2.7)+.4*Math.sin(t*.83-n*1.31)},C=(t,n)=>{let r=s[0]+f*t,i=s[1]+p*t;return Math.sin(r*2.3+i*1.7+n/e.h*4)},w=[[1,-.1],[1.03,.5],[.97,.76],[.8,.91],[.45,.985],[0,1],[-.45,.985],[-.8,.91],[-.97,.76],[-1.03,.5],[-1,-.1]],T=Math.max(1,Math.round(l/.8)),E=(e,t)=>{let n=l*e/T,[r,i]=w[t],a=s[0]+f*n,o=s[1]+p*n,c=1+.09*Math.sin(a*2.3+o*1.7+i*4)+.05*Math.sin(a*5.1-o*4.3);return v(n,r*g*c,i<0?i:i*_*(1+.04*S(n)))},D=e=>{let[t,n]=w[e];return b.clone().multiplyScalar(t).addScaledVector(y,Math.max(0,n-.55)*2.4).normalize()},O=(e,t,n,r,i)=>{let a=t.clone().sub(e).cross(r.clone().sub(e)).normalize();for(let[o,s]of[e,t,n,e,n,r].entries()){let e=i?i[[0,1,2,0,2,3][o]]:a;d.p.push(s.x,s.y,s.z),d.n.push(e.x,e.y,e.z),d.uv.push(0,0),d.c.push(1,1,1)}};for(let e=0;e<T;e++)for(let t=0;t<10;t++)O(E(e,t),E(e+1,t),E(e+1,t+1),E(e,t+1),[D(t),D(t),D(t+1),D(t+1)]);for(let[t,r,i]of[[n===1,0,-1],[n===e.linia.length-1,T,1]])if(t){let e=x.clone().multiplyScalar(i),t=[e,e,e,e];for(let e=0;e<5;e++){let n=E(r,10-e),a=E(r,e),o=E(r,e+1),s=E(r,9-e);i<0?O(n,a,o,s,t):O(a,n,s,o,t)}}let k=(t,n,i,a,s=1,c=0)=>{let l=i*(1+.04*S(t)),d=n*(1+.1*C(t,i)),f=1+.1*C(t*.45+7,i)+.07*S(t*.6+3)+c*.22,p=(.36+r()*.2)*s*Math.sqrt(15/A),m=a.clone().add(new q((r()-.5)*.7,(r()-.5)*.7,(r()-.5)*.7)).normalize(),h=m.clone().cross(new q(r()-.5,1,r()-.5)).normalize(),g=m.clone().cross(h),_=u.c.length;n3(u,v(t,d,l),h.multiplyScalar(p),g.multiplyScalar(p),a.clone().add(new q(0,.35,0)).normalize(),(.55+.45*(l/e.h))*(.85+r()*.3));for(let e=_;e<u.c.length;e+=3)u.c[e]*=o.r*f*(1+c*.12),u.c[e+1]*=o.g*f,u.c[e+2]*=o.b*f},A=(e.gest??15)*a,j=t=>1-.3*Math.max(0,(t/e.h-.62)/.38)**2,M=new q(m,0,-h),N=e=>{let t=e*A;return Math.floor(t)+ +(r()<t%1)};for(let t of[-1,1])for(let n=N(l*e.h);n>0;n--){let n=.08+r()*(e.h-.14);k(r()*l,t*((e.w/2-.05)*j(n)+(r()-.5)*.12),n,M.clone().multiplyScalar(t).addScaledVector(y,Math.max(0,n/e.h-.6)*1.6).normalize())}for(let t=N(l*e.w);t>0;t--){let t=r()*2-1;k(r()*l,t*e.w*.44,e.h-.05-.17*Math.abs(t)**3+(r()-.5)*.12,new q(0,1,0))}for(let t=N(l*.16);t>0;t--)k(r()*l,(r()-.5)*e.w*.7,e.h+r()*.07,M.clone().multiplyScalar(r()<.5?1:-1).addScaledVector(y,.35).normalize(),.62,1);for(let t=N(l*e.h*.1);t>0;t--){let t=r()<.5?1:-1;k(r()*l,t*(e.w/2+.04),e.h*(.35+r()*.6),new q(f*(r()-.5),.8,-p*(r()-.5)).normalize(),.6,1)}for(let[t,i]of[[0,-1],[l,1]])if(t===0&&n===1||t===l&&n===e.linia.length-1)for(let n=N(e.w*e.h);n>0;n--)k(t+i*.05,(r()-.5)*e.w,r()*e.h,new q(f*i,0,-p*i))}}function _3(e,t,n,r,i,{mat:a,core:o}){let s=b_(11),c=new Map,l=e=>{let t=`${Math.floor(e[0]/40)}|${Math.floor(e[1]/40)}`,n=c.get(t);return n||c.set(t,n=[t3(),t3()]),n};for(let n of e.zywoploty)if(n.rzad){r.line(n.linia,n.w/2);let e=0;for(let t=1;t<n.linia.length;t++){let r=n.linia[t-1],a=n.linia[t];if((e+=Math.hypot(a[0]-r[0],a[1]-r[1]))>=n.rzad){e=0;let t=(n.typ===`bordo`?new bi(...u3):new bi(l3.tuja)).multiplyScalar(.85+s()*.25);i.push({x:a[0]+(s()-.5)*.1,y:a[1],h:n.h*(.9+s()*.2),r:n.w*.5,sp:n.typ===`bordo`?`krzew`:`tuja`,v:Math.floor(s()*3),rot:s()*6,tint:t})}}}else g3(n,t,r,s,l);for(let e of c.values())for(let[t,r]of[a,o].entries()){let i=h3(e[t],``);if(!i)continue;let a=new ws(y1(i),r);a.castShadow=a.receiveShadow=!0,a.matrixAutoUpdate=!1,n.add(a)}}var v3=class{group;far;cells=new Set;mat;g;constructor(e,t){this.group=e,this.far=t;let n=b_(8),r=t3();for(let e=0;e<(t>30?26:18);e++){let e=n()*6.283,t=(n()-.5)*.44,i=(n()-.5)*.44,a=.03+n()*.035,o=.004+n()*.003,s=n()<.12,c=(n()-.5)*.05,l=(n()-.5)*.05,u=s?[.24,.2,.085]:[.105+n()*.03,.165+n()*.02,.034];for(let[n,s]of[[[t-Math.cos(e)*o,0,i-Math.sin(e)*o],.55],[[t+Math.cos(e)*o,0,i+Math.sin(e)*o],.55],[[t+c,a,i+l],1.15]])r.p.push(...n),r.n.push(0,1,0),r.uv.push(0,0),r.c.push(u[0]*s,u[1]*s,u[2]*s)}for(let e=0;e<(t>30?9:5);e++){let e=n()*6.283,t=(n()-.5)*.4,i=(n()-.5)*.4,a=.05+n()*n()*.075,o=.004+n()*.003,s=Math.cos(e)*o,c=Math.sin(e)*o,l=(n()-.5)*.1,u=(n()-.5)*.1,d=[[t-s,0,i-c],[t+s,0,i+c],[t+l*.4+s*.7,a*.6,i+u*.4+c*.7],[t+l*.4-s*.7,a*.6,i+u*.4-c*.7],[t+l,a,i+u]];for(let[e,t]of[[0,.5],[1,.5],[2,.85],[0,.5],[2,.85],[3,.85],[3,.85],[2,.85],[4,1.15]])r.p.push(...d[e]),r.n.push(0,1,0),r.uv.push(0,0),r.c.push(.115*t,.18*t,.036*t)}this.g=e3(r);let i=new Es(new Uint8Array([255,255,255,255]),1,1);i.needsUpdate=!0,this.mat=c3(i,3,t)}add(e){let t=e.map(e=>{let t=new cc(this.g,this.mat,0);t.instanceMatrix=new ec(e.m,16),t.instanceColor=new ec(e.c,3),t.count=e.m.length/16,t.boundingSphere=new uo(new q(e.x,e.m[13],-e.y),13),t.receiveShadow=!0,t.visible=!1,this.group.add(t);let n={m:t,n:t.count,x:e.x,z:-e.y};return this.cells.add(n),n});return()=>{for(let e of t)this.group.remove(e.m),e.m.dispose(),this.cells.delete(e)}}update(e){for(let t of this.cells){let n=Math.max(0,Math.hypot(t.x-e.x,t.z-e.z)-8);t.m.visible=n<this.far,t.m.count=Math.ceil(t.n*Math.min(1,Math.max(.16,1.15-n/this.far*1.5)))}}},y3=(e,t,n)=>{for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r],o=Math.hypot(a[0]-i[0],a[1]-i[1]),s=Math.max(1,Math.round(o/t));for(let t=0;t<s;t++)n([i[0]+(a[0]-i[0])*t/s,i[1]+(a[1]-i[1])*t/s],[i[0]+(a[0]-i[0])*(t+1)/s,i[1]+(a[1]-i[1])*(t+1)/s],t,r===e.length-1&&t===s-1)}},b3=(e,t)=>{let n=[e[0]];for(let r of e)Math.hypot(r[0]-n.at(-1)[0],r[1]-n.at(-1)[1])>=t&&n.push(r);let r=e.at(-1);return Math.hypot(r[0]-n.at(-1)[0],r[1]-n.at(-1)[1])>.4&&n.push(r),n},x3={hatch:{L:4.1,W:1.77,H:1.47,ws:1.02,rf:1.78,rr:3.5,rb:3.98,belt:.95,nose:.74,wb:2.56,fo:.82,wr:.315,sill:.2,win:[[.09,.475],[.505,.83]],lean:.17},suv:{L:4.42,W:1.85,H:1.66,ws:1.12,rf:1.8,rr:3.92,rb:4.32,belt:1.07,nose:.88,wb:2.67,fo:.88,wr:.355,sill:.27,win:[[.08,.41],[.435,.735],[.765,.925]],lean:.17},kombi:{L:4.68,W:1.82,H:1.47,ws:1.2,rf:1.96,rr:4.16,rb:4.56,belt:.95,nose:.74,wb:2.7,fo:.92,wr:.325,sill:.19,win:[[.08,.41],[.435,.735],[.765,.93]],lean:.17},van:{L:5.4,W:1.98,H:2.32,ws:.62,rf:1.5,rr:5.22,rb:5.36,belt:1.2,nose:.98,wb:3.3,fo:.95,wr:.345,sill:.24,win:[[.05,.27]],lean:.1}};function S3(e,t,n,r,i,a,o,s=0){let c=x3[t],l=Math.sin(a),u=Math.cos(a),d=c.L/2,f=c.W/2,p=t===`van`,m=e=>[n+l*e[0]+u*e[1],r+e[2]+e[0]*s,i-u*e[0]+l*e[1]],h=e=>[l*e[0]+u*e[1],e[2],-u*e[0]+l*e[1]],g=(e,t,n)=>e+(t-e)*n,_=e=>Math.min(1,Math.max(0,e)),v=e=>(e=_(e))*e*(3-2*e),y=[d-c.fo,d-c.fo-c.wb],b=c.wr+.065,x=(t,n,r,i,a)=>{let o=[],s=[];for(let e=0;e<=r;e++){o.push([]);for(let t=0;t<=i;t++)o[e].push(a(e/r,t/i))}for(let e=0;e<=r;e++){s.push([]);for(let t=0;t<=i;t++){let n=o[Math.max(0,e-1)][t],a=o[Math.min(r,e+1)][t],c=o[e][Math.max(0,t-1)],l=o[e][Math.min(i,t+1)],u=[a[0]-n[0],a[1]-n[1],a[2]-n[2]],d=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],f=o[e][t],p=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],m=Math.hypot(...p);p=m<1e-9?[Math.sign(f[0])*.7,Math.sign(f[1])*.7,.3]:[p[0]/m,p[1]/m,p[2]/m],p[0]*f[0]*.45+p[1]*f[1]+p[2]*(f[2]-.45)<0&&(p=[-p[0],-p[1],-p[2]]),s[e].push(p)}}let c=(r,i,a,o,s,c)=>{let l=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],u=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=[0,0];d[0]*(o[0]+s[0]+c[0])+d[1]*(o[1]+s[1]+c[1])+d[2]*(o[2]+s[2]+c[2])>0?e.tri(t,m(r),m(a),m(i),f,f,f,n,[h(o),h(c),h(s)]):e.tri(t,m(r),m(i),m(a),f,f,f,n,[h(o),h(s),h(c)])};for(let e=0;e<r;e++)for(let t=0;t<i;t++)c(o[e][t],o[e+1][t],o[e+1][t+1],s[e][t],s[e+1][t],s[e+1][t+1]),c(o[e][t],o[e+1][t+1],o[e][t+1],s[e][t],s[e+1][t+1],s[e][t+1])},S=p?.22:.42,C=d-.62,w=-d+S,T=e=>{if(e<1){let t=_(e)*Math.PI/2;return[C+.62*Math.cos(t)**.68,f*Math.sin(t)**.68,Math.cos(t)**.8,0]}if(e<=2)return[g(C,w,e-1),f,0,0];let t=(3-e)*Math.PI/2;return[w-S*Math.max(0,Math.cos(t))**.52,f*Math.max(0,Math.sin(t))**.52,0,Math.max(0,Math.cos(t))**.8]},E=e=>1+(C-e)/(C-w),D=e=>{let t=_((d-e)/c.ws);return g(c.nose,c.belt,v(t*.92+.04)*.6+t*.4)-(e<-d+.12?.02:0)},O=(e,t,n=0)=>{let[r,i,a,o]=T(e),s=.06*v((.42-t)/.25)+.05*v((t-c.belt+.2)/.22)-.012*Math.exp(-(((t-c.belt+.2)/.05)**2)),l=(f-s+n)/f;return[r*(1+n*(a+o)/d)+a*(t>.5?-(t-.5)*.42:-(.5-t)*.12)-o*(t>.55?-(t-.55)*(p?.02:.16):-(.55-t)*.14),i*l,t]},k=e=>{let t=c.sill;for(let n of y){let r=Math.abs(e-n);r<b&&(t=Math.max(t,c.wr+Math.sqrt(b*b-r*r)))}return t},A=[];for(let e=0;e<=9;e++)A.push(e/9);for(let e of y)for(let t=0;t<=12;t++)A.push(E(e+b*.999*Math.cos(t/12*Math.PI)));for(let e=1;e<8;e++)A.push(1+e/8);for(let e=0;e<=7;e++)A.push(2+e/7);let j=[...new Set(A.map(e=>+e.toFixed(4)))].sort((e,t)=>e-t),M=e=>j[Math.round(e*(j.length-1))];for(let n of[1,-1]){let r=e=>[e[0],e[1]*n,e[2]];x(`lakier`,o,j.length-1,7,(e,t)=>{let n=M(e),i=T(n)[0],a=k(i);return r(O(n,g(a,D(i),t)))});let i=(e,t,n,i,a,o,s,c=6,l=1)=>x(e,t,c,l,(e,t)=>{let c=g(n,i,e);return r(O(c,g(typeof a==`number`?a:a(c),typeof o==`number`?o:o(c),t),s))}),s=`#1b1d1f`,l=t===`suv`?.17:.07;i(`plastik`,s,E(y[0]-b-.01),E(y[1]+b+.01),c.sill-.03,c.sill+l,.012,6),i(`plastik`,s,0,.62,c.sill-.02,.32,.012,7),i(`plastik`,s,2.4,3,c.sill-.02,p?.42:.37,.014,6);for(let r of y){for(let i=0;i<12;i++){let a=(e,t,i)=>{let a=e/12*Math.PI,o=r+t*Math.cos(a),s=Math.max(c.sill,c.wr+t*Math.sin(a)),l=O(E(o),s,i);return m([l[0],l[1]*n,s])},o=a(i,b,.004),l=a(i+1,b,.004),u=a(i+1,b,-.3),d=a(i,b,-.3);if(n<0?e.quad(`guma`,o,d,u,l,`#0b0b0c`):e.quad(`guma`,o,l,u,d,`#0b0b0c`),t===`suv`||p){let t=a(i,b+.05,.008),r=a(i+1,b+.05,.008);n<0?e.quad(`plastik`,t,o,l,r,s):e.quad(`plastik`,o,t,r,l,s)}}let i=O(E(r),c.wr)[1]-.29,a=[[r+.34,c.sill],[r-.34,c.sill],[r-.34,c.wr+.34],[r+.34,c.wr+.34]].map(([e,t])=>m([e,i*n,t]));n<0?e.quad(`guma`,a[0],a[1],a[2],a[3],`#070707`):e.quad(`guma`,a[1],a[0],a[3],a[2],`#070707`)}let u=(e,t)=>i(`plastik`,`#0d0e0f`,E(e),E(e-.011),t,D(e)-.01,.003,1,5),h=p?d-2.15:d-g(c.ws,c.rb,.49),_=d-c.ws-(p?.42:.12),v=y[1]+(p?-.6:.33);u(_,c.sill+l),u(h,c.sill+l),p||u(v,Math.max(c.sill+l,.62));for(let t of p?[h+.22]:[h+.2,v+.2]){let n=m(r(O(E(t),c.belt-.13,.012)));e.box(`lakier`,n[0],n[1],n[2],.03,.03,.19,-a,o),i(`plastik`,`#141516`,E(t+.1),E(t-.06),c.belt-.15,c.belt-.09,.002,1)}let S=c.nose;i(`plastik`,`#15171a`,.3,.86,S-.2,e=>S-.055+.05*(e-.3),.004,6),i(`reflektor`,`#eef4f7`,.36,.8,S-.175,e=>S-.075+.045*(e-.3),.009,6),i(`plastik`,`#101113`,.3,.52,.36,.45,.006,3),i(`reflektor`,`#dfe6ea`,.36,.47,.375,.435,.011,2),i(`swiatlo`,`#8e0f0e`,p?2.62:2.32,p?2.78:2.72,c.belt-(p?.35:.23),c.belt-(p?-.05:.07),.006,5),p||i(`swiatlo`,`#d9d4cf`,2.52,2.7,c.belt-.19,c.belt-.145,.01,2);let A=d-c.ws-.2,N=O(E(A),c.belt)[1];e.tube(`plastik`,m([A,(N-.03)*n,c.belt+.03]),m([A,(N+.1)*n,c.belt+.08]),.022,.022,6,s),e.tube(`lakier`,m([A+.05,(N+.15)*n,c.belt+.11]),m([A-.01,(N+.15)*n,c.belt+.11]),.05,.088,12,o),e.tube(`plastik`,m([A-.01,(N+.15)*n,c.belt+.11]),m([A-.03,(N+.15)*n,c.belt+.11]),.088,.08,12,`#23272a`);let P=d-c.ws,F=d-c.rf,I=d-c.rr,L=d-c.rb,ee=f-.05-c.lean,R=(e,t,r=0)=>{let i=g(g(P,L,e),g(F,I,e),t),a=Math.min(f-.045,O(E(Math.min(C,Math.max(w,i))),c.belt)[1])-(p&&i<w?.02:0);return[i,(g(a,ee,t**1.25)+.02*Math.sin(t*Math.PI)+r)*n,g(D(g(P,L,e))-.015,c.H-.075-.05*(2*e-.75)**2,t)]};x(`lakier`,o,12,5,(e,t)=>R(e,t));let z=c.win[0][0],B=c.win.at(-1)[1];x(`plastik`,`#0f1113`,10,4,(e,t)=>R(g(z-.025,B+.02,e),g(.03,.9,t),.004));for(let[e,t]of c.win)x(`autoszyba`,`#ffffff`,5,4,(n,r)=>R(g(e,t,n),g(.085,.85,r),.008))}let N=(e,t,n,r,i,a,o=0,s=1)=>x(e,t,i,8,(e,t)=>{let i=g(n,r,e),c=T(i)[0],l=O(i,D(c)),u=(t*2-1)*s;return[l[0],l[1]*u,l[2]+a*(1-u*u)*v(l[1]/f+.15)+o]});N(`lakier`,o,0,E(d-c.ws-.03),11,.055),N(`lakier`,o,E(Math.max(w,d-c.rb+.05)),3,5,.015);let P=d-c.ws,F=d-c.rf,I=d-c.rr,L=d-c.rb,ee=f-.05-c.lean,R=e=>O(E(Math.min(C,Math.max(w,e))),c.belt)[1]-.005,z=c.H-.075-.028125,B=c.H-.075-.078125,te=(e,t,n,r,i,a,s)=>{let c=(o,c,l)=>{let u=g(n,ee,o**1.25),d=c*2-1,f=1-d*d;return[g(e,t,o)+s*(a*f+l*.7),d*u,g(r,i,o)+(.05*o+.03*(1-o))*f+l*.7]};x(`lakier`,o,6,10,(e,t)=>c(e,t,0)),x(`plastik`,`#0d0f10`,6,10,(e,t)=>c(g(.02,.96,e),g(.045,.955,t),.004)),x(`autoszyba`,`#ffffff`,6,10,(e,t)=>c(g(s>0?.05:.1,.92,e),g(.065,.935,t),.009))};if(te(P,F,R(P),D(P)-.015,z,.1,1),p?x(`lakier`,o,3,8,(e,t)=>[g(L,I,e),(t*2-1)*g(R(L)-.02,ee,e**1.25),g(D(L)-.015,B,e)+.05*e*(1-(t*2-1)**2)]):te(L,I,R(L),D(L)-.015,B,.05,-1),x(`lakier`,o,8,10,(e,t)=>{let n=t*2-1;return[g(F,I,e)+(1-e)*.1*(1-n*n)-(p?0:e*.05*(1-n*n)),n*ee,c.H-.075-.05*(2*e-.75)**2+.05*(1-n*n)+.02*(1-n**6)]}),t===`suv`||t===`kombi`)for(let t of[1,-1])e.tube(`metal`,m([F-.25,(ee-.05)*t,c.H-.02]),m([I+.2,(ee-.05)*t,c.H-.05]),.016,.016,6,`#3a3d3f`);e.quad(`guma`,m([d-.3,-f+.12,c.sill]),m([-d+.2,-f+.12,c.sill]),m([-d+.2,f-.12,c.sill]),m([d-.3,f-.12,c.sill]),`#0c0c0c`),e.quad(`guma`,m([d-.3,f-.12,c.sill]),m([-d+.2,f-.12,c.sill]),m([-d+.2,-f+.12,c.sill]),m([d-.3,-f+.12,c.sill]),`#0c0c0c`);let ne=(e,t,n,r,i,a,o,s,c=6)=>x(e,t,c,1,(e,t)=>{let c=g(-i,i,e),l=g(n,r,Math.abs(c)/i),u=g(a,o,t),d=O(l,u,s);return[d[0],d[1]*Math.sign(c||1),u]});ne(`plastik`,`#121315`,0,.27,1,c.nose-.18,c.nose-.085,.006,8),ne(`plastik`,`#121315`,0,.26,1,.33,.47,.006,8),ne(`metal`,`#aeb3b5`,0,.26,1,c.nose-.14,c.nose-.125,.011,8);let re=(t,n)=>{let r=O(t>0?0:3,n,.03)[0],i=O(t>0?0:3,n+.11,.03)[0],a=.26*t,o=m([r,a,n]),s=m([r,-a,n]),c=m([i,-a,n+.11]),l=m([i,a,n+.11]);e.quad(`plastik`,s,o,l,c,`#eceded`),e.quad(`plastik`,o,s,c,l,`#eceded`)};re(1,.42),re(-1,p?.62:.58);let ie=Math.floor(Math.abs(n*13.7+i*7.3))%2,ae=ie?`#b9bdc0`:`#8b9094`;for(let t of[1,-1])for(let n of y){let r=f-.045,i=(e,i,a)=>m([n+Math.cos(i)*e,(r+a)*t,c.wr+Math.sin(i)*e]),a=(n,r,i,a,o,s)=>t<0?e.quad(n,i,r,o,a,s):e.quad(n,r,i,a,o,s);e.tube(`guma`,m([n,(r-.2)*t,c.wr]),m([n,r*t,c.wr]),c.wr,c.wr*.985,24,`#191a1b`);for(let e=0;e<24;e++){let t=e/24*6.2832,n=(e+1)/24*6.2832;a(`guma`,i(c.wr*.72,t,.004),i(c.wr*.985,t,.001),i(c.wr*.985,n,.001),i(c.wr*.72,n,.004),`#1e1f20`),a(`metal`,i(c.wr*.655,t,.006),i(c.wr*.73,t,.01),i(c.wr*.73,n,.01),i(c.wr*.655,n,.006),ae),a(`guma`,i(.001,t,.002),i(c.wr*.66,t,.002),i(c.wr*.66,n,.002),i(.001,n,.002),`#060606`)}for(let e=0;e<5;e++)for(let t of ie?[-.15,.15]:[0]){let n=e/5*6.2832+.3,r=ie?.05:.15;a(`metal`,i(c.wr*.12,n+t*2.2-r*2.4,.016),i(c.wr*.68,n+t-r,.011),i(c.wr*.68,n+t+r,.011),i(c.wr*.12,n+t*2.2+r*2.4,.016),ae)}for(let e=0;e<10;e++)a(`metal`,i(.001,e/10*6.2832,.02),i(c.wr*.19,e/10*6.2832,.017),i(c.wr*.19,(e+1)/10*6.2832,.017),i(.001,(e+1)/10*6.2832,.02),`#7d8285`)}}var C3={x:0,y:0,gaz:0,ham:0},w3=()=>Object.assign(C3,{x:0,y:0,gaz:0,ham:0}),T3=/^(metal|siatka|panel|napisy|zeliwo|mat|guma|reflektor|swiatlo|krawez|szklo|lustro|przezr)$/,E3=/^(tynk|dachowka|blacha|klinkier|deski|siding|pustak|eternit|lakier|beton|drewnoL|kamienie|kamienieD|c)$/,e6=/^(napisy|chodnik|krawez|zeliwo|siatka|panel|reflektor|swiatlo|przezr|kabel)$/,t6=(e,t)=>e===`l`?t<70:t<125||!T3.test(e),n6=(e,t)=>!e6.test(e)&&(t<45||E3.test(e)),r6=(e,t=!0)=>{let n=new ir(e);return n.flipY=!1,n.premultiplyAlpha=!1,n.colorSpace=``,n.generateMipmaps=t,n.minFilter=t?h:p,n.anisotropy=8,n.needsUpdate=!0,n},i6=class{group;gl;world;hedge;grass;r;onError;wk;tiles=new Map;cells=new Map;slots=[];busy=0;inbox=[];fresh=[];show=[];act;shared;cx=1e9;cy=1e9;mats=[];farU;far;lite;constructor(e,t,n,r,i,a,o,s){this.group=e,this.gl=t,this.world=r,this.hedge=i,this.grass=a,this.r=o,this.onError=s;let c=new Es(new Uint8Array(4),1,1);c.needsUpdate=!0,this.act=new Es(new Uint8Array(hv.n*hv.n),hv.n,hv.n,P),this.act.needsUpdate=!0,this.shared={uLand:{value:c},uAct:{value:this.act}};let l=e=>{let t=0,n=Math.ceil(e/64)+1;for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)Math.hypot(Math.max(0,Math.abs(r)-1),Math.max(0,Math.abs(i)-1))*64<e&&t++;return t};for(let e=0;e<l(o.half)+6;e++){let e={uMask:{value:c},uPaint:{value:c},uRect:{value:new ar(0,0,64,64)}},t=gv(n,e,this.shared,!0);this.slots.push({u:e,m:t,used:!1}),this.mats.push(t)}this.farU={uMask:{value:c},uPaint:{value:c},uRect:{value:new ar(mv.x0,mv.y0,mv.x1-mv.x0,mv.y1-mv.y0)}},this.far=gv(n,this.farU,this.shared,!1),this.lite=new sl({vertexColors:!0,roughness:.75}),this.mats.push(this.far,this.lite),this.wk=new Worker(new URL(new URL(`worker-DB3aEpgH.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}init(e,t,n){return new Promise((r,i)=>{this.wk.onerror=e=>i(Error(`worker: ${e.message}`)),this.wk.onmessage=e=>{let t=e.data;if(t.t===`blad`)this.busy=Math.max(0,this.busy-1),this.onError(t.msg),i(Error(t.msg));else if(t.t!==`ready`){this.busy--;let e=t.t===`tile`?t.full?`kafel`:`kafel½`:`komórka${t.lvl}`,n=this.czas[e]??=[0,0];n[0]++,n[1]+=t.ms,this.inbox.push(t)}else{this.farU.uMask.value=r6(t.mask),this.shared.uLand.value=r6(t.land);for(let e of t.blocks){let t=new ws(_v(e.geo),this.far);t.receiveShadow=!0,t.matrixAutoUpdate=!1,this.group.add(t)}for(let e of t.far)this.group.add(this.mesh(e,this.world[e.mat],!1));r(t.trees)}},this.send({t:`init`,base:e,info:t,q:n})})}send(e){this.wk.postMessage(e)}mesh(e,t,n){let r=new ws(y1(e),t);return r.castShadow=n,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name=e.mat,r}update(e,t,n=!1){Math.hypot(e-this.cx,t-this.cy)>8&&(this.cx=e,this.cy=t,this.plan(e,t));for(let e=n?1e9:1;e>0&&this.inbox.length;e--)this.take(this.inbox.shift());for(let e of this.fresh)e.frustumCulled=!0;this.fresh=[];let r=0;for(;this.show.length&&(n||r++<3);)this.show.shift()();this.busy<2&&this.order(e,t)}czas={};get idle(){return!this.busy&&!this.inbox.length&&!this.show.length&&!this.next(this.cx,this.cy)}get stats(){return{kafle:this.tiles.size,komorki:this.cells.size,kolejka:this.busy+this.inbox.length+this.show.length}}plan(e,t){let n=(n,r,i)=>Math.hypot(Math.max(n*i-e,0,e-(n+1)*i),Math.max(r*i-t,0,t-(r+1)*i)),r=this.r,i=Math.ceil(r.half/64)+1,a=Math.floor(e/64),o=Math.floor(t/64);for(let e=a-i;e<=a+i;e++)for(let t=o-i;t<=o+i;t++)if(n(e,t,64)<r.half){let i=`${e}|${t}`,a=this.tiles.get(i);a?n(e,t,64)<r.full?a.want=!0:n(e,t,64)>r.full+40&&(a.want=!1):this.tiles.set(i,{i:e,j:t,want:n(e,t,64)<r.full,full:null,tex:[]})}for(let[e,t]of this.tiles)n(t.i,t.j,64)>r.half+40&&(this.dropTile(t),this.tiles.delete(e));let s=Math.ceil(r.far/128)+1,c=Math.floor(e/128),l=Math.floor(t/128);for(let e=c-s;e<=c+s;e++)for(let t=l-s;t<=l+s;t++){let i=n(e,t,128);if(i>r.far||e*128>mv.x1||(e+1)*128<mv.x0||t*128>mv.y1||(t+1)*128<mv.y0)continue;let a=`${e}|${t}`,o=this.cells.get(a);o||this.cells.set(a,o={i:e,j:t,want:1,d:i,g:[null,null,null],col:null}),o.d=i,o.want=i<r.blisko||o.want===3&&i<r.blisko+14?3:i<r.near||o.want>1&&i<r.near+30?2:1,o.want<3&&o.g[2]&&o.g[1]&&this.drop(o,2),o.want===1&&o.g[1]&&o.g[0]&&(this.drop(o,2),this.drop(o,1)),this.vis(o)}for(let[e,t]of this.cells)n(t.i,t.j,128)>r.far+90&&(this.drop(t,0),this.drop(t,1),this.drop(t,2),this.cells.delete(e))}asked=new Set;next(e,t){let n=1/0,r=null,i=(n,r,i)=>Math.hypot((n+.5)*i-e,(r+.5)*i-t);for(let e of this.tiles.values()){let t=e.want;if(e.full===t||e.full&&!t||this.asked.has(`t${e.i}|${e.j}`))continue;let a=i(e.i,e.j,64)+(e.full===null?0:60);a<n&&(n=a,r={t:`tile`,i:e.i,j:e.j,full:t})}for(let e of this.cells.values())for(let t of[1,2,3]){if(e.g[t-1]||t>1&&e.want<t||t===3&&!e.g[1]||this.asked.has(`c${e.i}|${e.j}|${t}`))continue;let a=i(e.i,e.j,128)+(t===1?e.g[1]?900:120:t===3?30:0);a<n&&(n=a,r={t:`cell`,i:e.i,j:e.j,lvl:t})}return r}id(e){return e.t===`tile`?`t${e.i}|${e.j}`:`c${e.i}|${e.j}|${e.lvl}`}order(e,t){for(;this.busy<2;){let n=this.next(e,t);if(!n||n.t===`init`)return;this.asked.add(this.id(n)),this.busy++,this.send(n)}}take(e){if(this.asked.delete(this.id(e)),e.t===`tile`){let t=this.tiles.get(`${e.i}|${e.j}`),n=this.slots.find(e=>!e.used);if(!t||!n){e.mask.close(),e.paint.close();return}let r=r6(e.mask),i=r6(e.paint);n.used=!0,this.show.push(()=>{this.gl.initTexture(r),e.mask.close()},()=>{this.gl.initTexture(i),e.paint.close()},()=>{if(this.tiles.get(`${e.i}|${e.j}`)!==t){r.dispose(),i.dispose(),n.used=!1;return}this.dropTile(t),n.u.uMask.value=r,n.u.uPaint.value=i,n.u.uRect.value.set(e.i*64,e.j*64,64,64);let a=new ws(_v(e.geo),n.m);a.receiveShadow=!0,a.matrixAutoUpdate=!1,this.group.add(a),t.mesh=a,t.slot=n,t.tex=[r,i],t.full=e.full,e.grass.length&&(t.grass=this.grass.add(e.grass)),this.mark(t,255)});return}let t=this.cells.get(`${e.i}|${e.j}`);if(!t)return;let n=e.lvl-1,r=[];for(let t of e.packs)r.push(this.mesh(t,n?this.world[t.mat]??this.fail(t.mat):this.lite,!1));if(e.hedges)for(let[t,n]of[[e.hedges.leaf,this.hedge.mat],[e.hedges.core,this.hedge.core]])t&&r.push(this.mesh(t,n,!1));n===1&&(t.col=e4.from(e.col)),t.g[n]=r;for(let e of r)e.visible=!1;for(let e of r)this.show.push(()=>{t.g[n]===r&&(n&&(e.visible=!0,e.frustumCulled=!1,this.fresh.push(e)),this.group.add(e))});this.show.push(()=>{t.g[n]===r&&this.vis(t)})}fail(e){throw Error(`Brak materiału: ${e}`)}vis(e){let t=e.g[2]?2:+!!e.g[1];e.g.forEach((n,r)=>n?.forEach(n=>{n.visible=r===t&&(!r||t6(n.name,e.d)),n.castShadow=r>0&&n6(n.name,e.d)}))}mark(e,t){let n=e.i-hv.x0/64,r=e.j-hv.y0/64;n<0||r<0||n>=hv.n||r>=hv.n||(this.act.image.data[r*hv.n+n]=t,this.act.needsUpdate=!0)}dropTile(e){e.mesh&&(this.mark(e,0),this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.forEach(e=>e.dispose()),e.grass?.(),e.grass=void 0,e.slot.used=!1,e.mesh=void 0,e.full=null)}drop(e,t){for(let n of e.g[t]??[])this.group.remove(n),n.geometry.dispose();e.g[t]=null,t===1&&(e.col=null)}hit(e,t,n){let r=null,i=Math.floor(e/128),a=Math.floor(t/128);for(let o=i-1;o<=i+1;o++)for(let i=a-1;i<=a+1;i++){let a=this.cells.get(`${o}|${i}`)?.col?.hit(e,t,n);a&&(!r||a.d>r.d)&&(r=a)}return r}},a6={niski:{px:1.6,mask:768,tex:256,sky:512,chm:24,casc:2,shadow:1024,far:70,near:14,grass:0,grassFar:0,aa:!0,ao:0,ms:0,cap:5e6,r:{full:40,half:90,blisko:-1,near:70,far:380},ground:2048},sredni:{px:1,mask:1536,tex:512,sky:1024,chm:48,casc:3,shadow:1536,far:130,near:18,grass:16,grassFar:26,aa:!0,ao:8,ms:2,cap:21e5,r:{full:50,half:110,blisko:14,near:75,far:560},ground:4096},wysoki:{px:1.5,mask:2048,tex:1024,sky:2048,chm:120,casc:3,shadow:3072,far:260,near:34,grass:30,grassFar:40,aa:!0,ao:16,ms:4,cap:5e6,r:{full:80,half:160,blisko:40,near:140,far:740},ground:4096}},o6=new URLSearchParams(location.search),s6=matchMedia(`(pointer:coarse)`).matches,c6=(()=>{try{let e=document.createElement(`canvas`).getContext(`webgl2`,{powerPreference:`high-performance`}),t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n}catch{return``}})(),l6=/\bRTX|GTX 1[06]\d\d|Radeon RX|Arc\(TM\) [AB]\d|Apple M\d (Pro|Max|Ultra)/i.test(c6),u6=o6.get(`jakosc`)||(s6?`niski`:l6?`wysoki`:`sredni`),d6=a6[u6]??a6.sredni,f6=e=>document.getElementById(e),p6=()=>new Promise(e=>setTimeout(e,0));(async function(){let e=new URL(`./`,location.href).href,t=await r4(e),{d:n,H:r,det:i,surf:o,houses:c,route:l}=t,u=performance.now(),d=new n0(n),f=function(e,t,n){let r=[],i=new Map,a=e=>[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length];for(let e of n.roads){let n=e.tags.name;if(!n)continue;let r=Ec(e.pts),a=e.pts[e.pts.length>>1],o=w_(a[0],a[1],t),s=i.get(n);(!s||o&&!s.w||o===s.w&&r>s.l)&&i.set(n,{p:a,l:r,w:o})}for(let[e,t]of i)r.push({nazwa:`ul. ${e}`,opis:t.w?`Śledziejowice`:`sąsiednia wieś`,p:t.p});let o=(e,n)=>{let i=e.name;i&&(e.shop||e.amenity||e.leisure||e.community_centre||e.historic||e.highway===`bus_stop`)&&r.push({nazwa:e.highway===`bus_stop`?`przystanek ${i}`:i,opis:w_(n[0],n[1],t)?`Śledziejowice`:`okolica`,p:n})};for(let t of[...e.buildings,...e.areas])o(t.tags,a(t.rings[0]));for(let t of e.points)o(t.tags,t.p);for(let t of e.buildings){let e=as(t.tags);e&&r.push({nazwa:e,opis:`adres`,p:a(t.rings[0])})}for(let t of e.points){let e=as(t.tags);e&&r.push({nazwa:e,opis:`adres`,p:t.p})}let s=new Set;return r.filter(e=>!s.has(e.nazwa)&&s.add(e.nazwa)).sort((e,t)=>Number(e.opis===`adres`)-Number(t.opis===`adres`)||Number(t.opis===`Śledziejowice`)-Number(e.opis===`Śledziejowice`)||e.nazwa.localeCompare(t.nazwa,`pl`,{numeric:!0}))}(n,t.granica,d),m=nv(b0.flatMap((e,t)=>n.roads.find(t=>t.id===e).pts.slice(t)),1),h=new f_({canvas:f6(`gl`),antialias:d6.aa&&!d6.ao,powerPreference:`high-performance`});o3.on=d6.ms>0,o3.dense=d6.ms>2?2.2:1.15,h.setPixelRatio(Math.min(devicePixelRatio,d6.px)),h.setSize(h.domElement.clientWidth,h.domElement.clientHeight,!1),h.shadowMap.enabled=!0,h.shadowMap.type=1,h.toneMapping=4,h.toneMappingExposure=1.08;let g=new Ci,_=new Su(70,h.domElement.clientWidth/h.domElement.clientHeight,.06,1400),v=function(e){let t=50.0096*Math.PI/180,n=21.5*Math.PI/180,r=(e-2-12+20.0848/15-.1)*Math.PI/12,i=Math.asin(Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r)),a=Math.atan2(-Math.sin(r)*Math.cos(n),Math.sin(n)*Math.cos(t)-Math.cos(n)*Math.sin(t)*Math.cos(r));return{alt:i*180/Math.PI,az:(a*180/Math.PI+360)%360}}(Number(o6.get(`godzina`)??16)),y=function(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return new q(Math.sin(r)*Math.cos(n),Math.sin(n),-Math.cos(r)*Math.cos(n))}(v.alt,v.az),b=function(e,t,n,r){let i=b_(5),a=new Uint8Array(65536).map(()=>i()*255),o=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(e*256+t)*4;o[n+1]=a[e*256+t],o[n]=a[(e+239)%256*256+(t+37)%256]}let c=new Es(o,256,256);c.wrapS=c.wrapT=s,c.magFilter=c.minFilter=p,c.needsUpdate=!0;let l=(n,i)=>{let a=new Ci,o=new ws(new bc(10,10,10),(e=>new al({side:1,depthWrite:!1,uniforms:{uSun:{value:t},uN:{value:c}},defines:e?{DISC:1,STEPS:r}:{STEPS:16},vertexShader:`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 vDir; uniform vec3 uSun; uniform sampler2D uN;
// Szum 3D z jednej próbki tekstury (kanały przesunięte o warstwę).
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 r=textureLod(uN,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/256.,0.).yx;return mix(r.x,r.y,f.z);}
const float LO=1300.,HI=2500.;
float dens(vec3 p,int o){
  float h=(p.y-LO)/(HI-LO);if(h<0.||h>1.)return 0.;vec3 q=p*.001;
  float cov=n3(vec3(q.xz*.30+vec2(4.3,1.7),.5))*.65+n3(vec3(q.xz*.85+9.,3.5))*.35;
  float top=smoothstep(.42,.80,cov);if(top<=0.)return 0.;
  float s=0.,a=.5;vec3 w=q*2.1;for(int i=0;i<o;i++){s+=a*n3(w);w=w*2.07+vec3(3.1,1.7,5.3);a*=.5;}
  s/=1.-a*2.;
  float body=top*smoothstep(0.,.06,h)*(1.-smoothstep(top*.55,top*1.05,h));
  return clamp((s-(1.-body*.72))*3.4,0.,1.);
}
vec3 sky(vec3 d){
  float y=max(d.y,0.),s=max(dot(d,uSun),0.);
  vec3 zen=vec3(.045,.145,.46),mid=vec3(.135,.335,.78),hor=vec3(.47,.63,.83);
  vec3 c=mix(hor,mid,smoothstep(0.,.30,y));c=mix(c,zen,smoothstep(.20,1.,y));
  c+=vec3(1.,.84,.62)*(pow(s,6.)*.10+pow(s,70.)*.35)+vec3(.10,.07,.03)*(1.-smoothstep(0.,.18,y))*(.4+.6*s);
  return c;
}
void main(){
  vec3 d=normalize(vDir),c=sky(d);
  if(d.y>.03){
    float t0=LO/d.y,t1=min(HI/d.y,t0+7000.),dt=(t1-t0)/float(STEPS),j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453),T=1.,mu=dot(d,uSun);vec3 L=vec3(0.);
    float ph=.55+.45*pow(max(mu,0.),3.)+1.1*pow(max(mu,0.),24.);
    for(int i=0;i<STEPS;i++){
      vec3 p=d*(t0+(float(i)+j)*dt);float a=dens(p,5);if(a<.01)continue;
      float l=0.;for(int q=1;q<=4;q++)l+=dens(p+uSun*float(q*q)*38.,3)*float(q)*62.;
      float lit=exp(-l*.0085)*.82+exp(-l*.0018)*.24,h=(p.y-LO)/(HI-LO),e=1.-exp(-a*dt*.012);
      L+=T*e*(vec3(1.34,1.24,1.10)*lit*ph*(1.-.35*exp(-a*7.))*1.35+vec3(.27,.35,.48)*(.55+.75*h));T*=1.-e;if(T<.02)break;
    }
    float fa=smoothstep(.03,.17,d.y);
    c=mix(c,c*T+L,fa);
  }
  if(d.y<0.)c=mix(vec3(.47,.63,.83),vec3(.25,.25,.185),smoothstep(0.,-.12,d.y));
  #ifndef DISC
  // Światło otoczenia mniej niebieskie niż samo niebo: odbicia od murów, drogi i liści.
  c=mix(c,vec3(dot(c,vec3(.25,.6,.15)))*vec3(1.05,1.,.93),.62)*1.12;
  #endif
  #ifdef DISC
  c+=vec3(14.,12.5,10.)*smoothstep(.99985,.99993,dot(d,uSun));
  #endif
  gl_FragColor=vec4(c,1.);
}`,toneMapped:!1}))(n));a.add(o);let s=new vd(i,{type:C,generateMipmaps:!1}),l=e.toneMapping;return e.toneMapping=0,new nd(.1,100,s).update(e,a),e.toneMapping=l,o.geometry.dispose(),o.material.dispose(),s},u=l(!0,n),d=l(!1,128),f=new yf(e).fromCubemap(d.texture).texture;return d.dispose(),c.dispose(),{background:u.texture,env:f}}(h,y,d6.sky,d6.chm);g.background=b.background,g.environment=b.env,g.environmentIntensity=.95,g.fog=new Si(t0.clone().multiplyScalar(.95),92e-5);let x=new f1({camera:_,parent:g,cascades:d6.casc,maxFar:d6.far,mode:`custom`,customSplitsCallback:(e,t,n,r)=>{r.push(...e===2?[.22,1]:d6.far>200?[.055,.22,1]:[.09,.33,1])},shadowMapSize:d6.shadow,lightDirection:y.clone().negate(),lightIntensity:5.2,lightNear:1,lightFar:420,lightMargin:160,shadowBias:-12e-5});x.fade=!0,x.lights.forEach(e=>{e.color.set(`#fff0d9`),e.shadow.normalBias=.035,e.shadow.radius=2}),await p6();let S=function(e){let t=m4(8,1),n=m4(64,2,3),r=f4(128,3),i=m4(4,9),a=f4(256,5),o=p4(18,5,61),s=p4(41,9,62),c=h4(Math.round(e/3.4),21),l=h4(Math.round(e/2.2),22),u=h4(56,23),d=v4(`asfalt`,e,2.2,1.1,(e,n)=>{let r=a(e,n)*.55+a(e*2+.31,n*2+.17)*.45,o=C_(.012,0,((e,n,r)=>Math.abs(t(e+r,n)-.5)+Math.abs(i(e,n+r)-.5)*.25)(e,n,.13))*C_(.45,.6,i(e+.4,n)),s=c(e,n),u=C_(.05,.45,s.d),d=s.id,f=l(e,n),p=C_(.1,.5,f.d),m=d>.45?u:0,h=p*(.35+f.id*.45),g=m?.4+d*d*.15:.39+h*.08,_=.365*(1-Math.max(m,h))+g*Math.max(m,h)+(r-.5)*.09+(t(e,n)-.5)*.04-o*.2,v=d*7.3%1;return{c:[_*(.99+v*.03),_*.995,_*(.975-v*.03)],h:m*.42+h*.2+.25+r*.12-o*.5}}),f=v4(`kostka`,e,1.6,3,(e,n)=>{let i=n*16,a=Math.floor(i),o=e*8+a%2*.5,s=o-Math.floor(o),c=i-a,l=T4((Math.floor(o)%8+8)%8,a),u=C_(.02,.11,Math.min(s*2,(1-s)*2,c,1-c));return{c:C4((.7+(l-.5)*.11+(r(e,n)-.5)*.12+(t(e,n)-.5)*.12)*(.7+.3*u)),h:u*.8+r(e,n)*.12}}),p=v4(`trawa`,e,2.5,2.5,(e,r)=>{let o=n(+e,+r),s=a(e,r),c=t(e,r),l=.55+o*.35+s*.35+(c-.5)*.3,u=C_(.55,.8,i(e,r))*.35;return{c:[l*(.36+u*.2),l*(.47+u*.05),l*(.2+u*.05)],h:s*.6+o*.4}}),m=v4(`beton`,e>>1,2,1.1,(e,n)=>{let r=a(e,n);return{c:C4(.9+(r-.5)*.07+(t(e,n)-.5)*.09),h:r}});d4.some(e=>e.startsWith(`trawa.`))||function(e,t){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=b_(404),a=t/1024;r.fillStyle=`rgb(52,58,28)`,r.fillRect(0,0,t,t),r.lineCap=`round`;for(let e=0;e<26e3;e++){let n=e/26e3,o=i()*t,s=i()*t,c=i()*6.283,l=(12+i()*22)*a,u=(i()-.5)*.9,d=i()<.09,f=.5+n*.55+(i()-.5)*.25,p=!d&&i()<.05;r.strokeStyle=r.fillStyle=d?`rgb(${168*f},${150*f},${88*f})`:`rgb(${(96+i()*26)*f},${(122+i()*18)*f},${(48+i()*14)*f})`,r.lineWidth=(1.3+i()*1.5)*a;for(let e of[0,o<40*a?t:o>t-40*a?-t:0])for(let n of[0,s<40*a?t:s>t-40*a?-t:0]){let i=o+e,d=s+n;if(r.beginPath(),p){for(let e=0;e<3;e++){let t=c+e*2.094;r.moveTo(i,d),r.arc(i+Math.cos(t)*4*a,d+Math.sin(t)*4*a,3.6*a,0,6.283)}r.fill()}else r.moveTo(i,d),r.quadraticCurveTo(i+Math.cos(c)*l*.6,d+Math.sin(c)*l*.6,i+Math.cos(c+u)*l,d+Math.sin(c+u)*l),r.stroke();if(!n&&s>=40*a&&s<=t-40*a)break}}let o=r.getImageData(0,0,t,t).data,s=new Float32Array(t*t);for(let e=0;e<t*t;e++)s[e]=(o[e*4]*.35+o[e*4+1]*.65)/190;e.map.image.data.set(o),e.map.needsUpdate=!0;let c=_4(s,t,2.2);e.normal.image.data.set(c.image.data),e.normal.needsUpdate=!0}(p,e);let h=v4(`zwir`,e,1.5,3,(e,t)=>{let n=u(e+(a(e,t)-.5)*.004,t),r=C_(.03,.4,n.d),i=a(e,t),o=n.id*9.1%1,s=(.16+r*(.36+n.id*.34))*(.88+i*.24);return{c:[s,s*(.93+o*.05),s*(.8+o*.17)],h:r*(.5+n.id*.4)+i*.1}}),g=h4(13,71),_=h4(29,72),v=v4(`kamien`,e,1.5,7,(e,r)=>{let o=e+(t(e,r)-.5)*.05,s=r+(i(e,r)-.5)*.05,c=g(o,s),l=c.d,u=c.id,d=_(o,s),f=C_(.06,.3,l),p=C_(.1,.4,d.d)*(1-C_(.02,.12,l))*.6,m=Math.sqrt(Math.min(1,l*1.15)),h=(a(e,r)-.5)*.1+(n(e,r)-.5)*.22,v=u<.3?[.57,.51,.42]:u<.55?[.5,.48,.45]:u<.78?[.66,.6,.5]:u<.9?[.46,.39,.33]:[.72,.69,.63],y=.4+h*.7+p*.12,b=(.62+.38*m)*(1+h);return{c:[y*(1-f)+v[0]*b*f,y*.97*(1-f)+v[1]*b*f,y*.91*(1-f)+v[2]*b*f],h:f*m*.75+p*.15+a(e,r)*.06}}),y=v4(`tynk`,e>>1,2,1.1,(e,n)=>{let r=a(e,n);return{c:C4(.9+(r-.5)*.07+(t(e,n)-.5)*.09),h:r}}),b=v4(`dachowka`,e,2,5,(e,n)=>{let r=e*8,i=n*8,a=r-Math.floor(r),o=i-Math.floor(i),s=T4(Math.floor(r),Math.floor(i)),c=.5+.5*Math.cos((a-.4)*Math.PI*2),l=1-o;return{c:C4((.8+(s-.5)*.13+(t(e,n)-.5)*.2)*(.72+.28*c)*(.62+.38*C_(0,.12,o))),h:c*.45+l*.5}}),x=v4(`blacha`,e>>1,2,5,(e,n)=>{let r=e*8,a=r-Math.floor(r),o=C_(0,.08,a)*C_(.3,.2,a);return{c:C4(.8+(t(e,n)-.5)*.16+(i(e,n)-.5)*.1+o*.05),h:o*.7}}),S=v4(`klinkier`,e>>1,1,3,(e,t)=>{let n=t*13,i=Math.floor(n),a=e*4+i%2*.5,o=a-Math.floor(a),s=n-i,c=T4((Math.floor(a)%4+4)%4+9,i),l=C_(.03,.09,Math.min(o*3.2,(1-o)*3.2,s,1-s)),u=.75+c*.35+(r(e,t)-.5)*.15;return{c:C4(l>.5?u*.85:.62),h:l}}),C=v4(`kora`,e>>1,1,5,(e,n)=>{let a=(t(e,n)-.5)*.07,c=1-Math.abs(o(e+a,n)*2-1),l=1-Math.abs(s(e-a,n)*2-1),u=x_(c*.65+l*.35,0,1),d=.17+u*.3+(r(e,n)-.5)*.09,f=C_(.52,.72,i(e+.2,n))*.3;return{c:[d*(1-f*.25),d*(.93+f*.05),d*(.84-f*.25)],h:u}}),w=v4(`drewno`,e>>1,1,2,(e,t)=>{let i=n(e,t*.12);return{c:C4(.72+(i-.5)*.5+(r(e,t)-.5)*.08),h:i}}),T=v4(`siding`,e>>1,1.2,3,(e,n)=>{let i=n*8-Math.floor(n*8);return{c:C4(.86+(t(e,n)-.5)*.07+(r(e,n)-.5)*.03-.34*C_(.09,0,i)-.05*i),h:(1-i)*.6*C_(0,.06,i)}}),E=v4(`deski`,e>>1,1.3,4,(e,t)=>{let r=e*8,a=Math.floor(r),o=r-a,s=T4(a,3),c=n(e*2,t*.1+s),l=C_(0,.05,Math.min(o,1-o)),u=(.62+s*.24+(c-.5)*.5+(i(e,t)-.5)*.18)*(.3+.7*l);return{c:[u,u*.985,u*.96],h:l*.6+c*.35}}),D=v4(`pustak`,e>>1,2,4,(e,t)=>{let n=t*8,i=Math.floor(n),o=e*4+i%2*.5,s=o-Math.floor(o),c=n-i,l=T4((Math.floor(o)%4+4)%4+31,i),u=C_(.02,.07,Math.min(s*2,(1-s)*2,c,1-c)),d=u>.5?.62+l*.24+(a(e,t)-.5)*.24+(r(e,t)-.5)*.14:.82+(a(e,t)-.5)*.12;return{c:[d,d*.965,d*.89],h:u*.5+a(e,t)*.3}}),O=v4(`eternit`,e>>1,1.6,3,(e,n)=>{let r=(e+n)*4,i=(e-n)*4+16,a=r-Math.floor(r),o=i-Math.floor(i),s=T4(Math.floor(r)%4+5,Math.floor(i)%4+11),c=Math.min(a,1-o);return{c:C4((.82+s*.1+(t(e,n)-.5)*.12)*(.62+.38*C_(0,.06,c))),h:C_(0,.06,c)*.5}}),k=v4(`_makro`,256,60,0,(e,r)=>({c:[i(e,r),t(e,r),n(e,r)],h:0}));return g4(k.map,!1),{asphalt:d,paving:f,grass:p,gravel:h,plaster:y,tile:b,sheet:x,brick:S,bark:C,wood:w,concrete:m,siding:T,boards:E,block:D,rhomb:O,macro:k,stones:v}}(d6.tex);await Promise.all(b4),await p6();let w=new g1(4096,3584),T=function(e,t){let n=(e,t,n=1,r=1/e.size,i=0)=>{let a=e.map.clone(),o=e.normal.clone();for(let e of[a,o])e.repeat.set(r,r),e.needsUpdate=!0;return new sl({map:a,normalMap:o,normalScale:new pn(n,n),roughness:t,metalness:i,vertexColors:!0})},r=(e,t=0,n={})=>new sl({roughness:e,metalness:t,vertexColors:!0,...n}),i=document.createElement(`canvas`);i.width=i.height=128;let a=i.getContext(`2d`),o=a.createLinearGradient(0,0,0,128);o.addColorStop(0,`#5a6468`),o.addColorStop(.5,`#2c3336`),o.addColorStop(1,`#1d2224`),a.fillStyle=o,a.fillRect(0,0,128,128);for(let e of[0,1])for(let t=0;t<9;t++){a.fillStyle=`rgba(215,212,204,${.5-t*.03+t%2*.12})`;let n=t*3.4;a.fillRect(e?124.6-n:n,0,3.4,128)}a.fillStyle=`rgba(225,223,216,.4)`,a.fillRect(0,0,128,20);let c=new gc(i);c.colorSpace=ft;let l=document.createElement(`canvas`);l.width=128,l.height=128;let u=l.getContext(`2d`);u.fillStyle=`#0f1a33`,u.fillRect(0,0,128,128),u.strokeStyle=`#2b3c62`,u.lineWidth=1.5;for(let e=0;e<=6;e++)u.beginPath(),u.moveTo(e*128/6,0),u.lineTo(e*128/6,128),u.stroke();for(let e=0;e<=8;e++)u.beginPath(),u.moveTo(0,e*16),u.lineTo(128,e*16),u.stroke();u.strokeStyle=`#aeb6bd`,u.lineWidth=4,u.strokeRect(1,1,126,126);let d=new gc(l);d.colorSpace=ft,d.wrapS=d.wrapT=s,d.repeat.set(1/1.03,.625);let f=(e,t,n,r)=>{let i=document.createElement(`canvas`);i.width=i.height=256;let a=i.getContext(`2d`);if(a.clearRect(0,0,256,256),a.strokeStyle=`#fff`,a.lineWidth=n,r)for(let e=-4;e<=8;e++)a.beginPath(),a.moveTo(e*64,0),a.lineTo(e*64+256,256),a.moveTo(e*64,0),a.lineTo(e*64-256,256),a.stroke();else{for(let e=0;e<4;e++)a.beginPath(),a.moveTo(e*64+32,0),a.lineTo(e*64+32,256),a.stroke();a.beginPath(),a.moveTo(0,128),a.lineTo(256,128),a.stroke()}let o=new gc(i);return o.wrapS=o.wrapT=s,o.repeat.set(1/e,1/t),o.anisotropy=8,o.colorSpace=ft,o},p=e=>new sl({map:e,transparent:!0,depthWrite:!1,alphaTest:.02,roughness:.5,vertexColors:!0}),m=(t,n,r=``)=>(t.onBeforeCompile=t=>{t.uniforms.uMac={value:e.macro.map},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp; uniform sampler2D uMac;
`+(r===`kostka`?fv:r===`dach`||r===`krawez`?dv:``)).replace(`#include <color_fragment>`,`#include <color_fragment>
{ float hz=vWp.x+vWp.z; vec3 a=texture2D(uMac,vec2(hz,vWp.y)/11.).rgb, b=texture2D(uMac,vec2(hz/2.6,vWp.y/26.)+.3).rgb; diffuseColor.rgb*=1.-${n.toFixed(2)}*(.55*smoothstep(.45,.75,b.b)+.5*smoothstep(.5,.8,a.g)); diffuseColor.rgb*=.965+.07*a.b; ${pv[r].replace(`ROZM`,e.plaster.size.toFixed(2))} }`)},t.customProgramCacheKey=()=>`grime${n}${r}`,t),h=(e,t)=>{for(let n of[`map`,`normalMap`,`roughnessMap`]){let r=e[n];if(r){let i=r.clone();i.repeat.multiplyScalar(t),i.needsUpdate=!0,e[n]=i}}return e},g=(e,t=!1)=>(e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWo,vNo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWo=(modelMatrix*vec4(position,1.)).xyz;vNo=mat3(modelMatrix)*normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vWo,vNo;
        float oh(float x){return fract(sin(x*127.1)*43758.5);} float on(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(oh(i),oh(i+1.),f);}
        vec3 otoczenie(vec3 r,vec3 e){ float a=atan(r.z,r.x)*3.2+(vWo.x+vWo.z)*.03,t=.07+on(a*2.)*.13+on(a*9.)*.04+on(a*31.)*.018,k=smoothstep(t+.012,t-.012,r.y),g=smoothstep(-.02,-.14,r.y);
          return mix(e,mix(mix(vec3(.075,.105,.05)*(.6+.8*on(a*23.)),vec3(.42,.39,.34)*(.7+.5*on(a*5.)),smoothstep(.62,.7,on(a*4.+9.))*smoothstep(t*.8,t*.5,r.y)),vec3(.20,.20,.185),g),k); }${t?`
  vec3 wnetrze(vec2 uv,vec3 vc){
    float dom=1.-step(.004,abs(vc.r-vc.b)), nr=floor((1.055*pow(vc.g,1./2.4)-.055)*255.+.5), s=oh(nr+.5), s2=oh(nr+7.5), s3=oh(nr+19.5);
    vec3 Nw=normalize(vNo), Vw=normalize(cameraPosition-vWo); if(dot(Nw,Vw)<0.)Nw=-Nw; vec3 T=floor(normalize(cross(vec3(0.,1.,0.),Nw)+vec3(1e-5))*256.+.5)/256.; float vn=max(dot(Vw,Nw),.22); vec2 pq=vec2(dot(Vw,T),Vw.y)/vn;
    float hz=dot(vWo,T), blisko=smoothstep(60.,12.,length(cameraPosition-vWo));
    // Pokój 2,2 m za szybą: jaśniejsza ściana, ciemne meble przy podłodze, smuga światła spod okna.
    vec2 q=vec2(hz,vWo.y)-pq*2.2; float sc=on(q.x*.9+s*40.),me=smoothstep(.1,-.1,uv.y-pq.y*.9-.12-.45*on(q.x*1.7+s2*30.));
    vec3 pokoj=mix(vec3(.085,.080,.072),vec3(.15,.138,.12),sc)*mix(1.,.38,me)*(.75+.5*uv.y);
    if(dom<.5) return mix(pokoj*1.2,vc*.22,.35);
    vec2 u=uv-pq*vec2(.05,.03); float f=mix(.5,.5+.5*sin((hz-pq.x*.07)*(62.+s2*30.)+sin(hz*21.)*1.4),blisko), a=0.; vec3 t=vec3(.62,.615,.59)*(.70+.30*f);
    if(s<.38) a=.80+.12*f;                                             // firanka na całe okno
    else if(s<.60){ float b=.13+.10*s2, w=min(u.x,1.-u.x); a=max(smoothstep(b+.015,b-.015,w)*.95,smoothstep(.72,.76,u.y+.05*sin(u.x*9.+s3*6.))*.75); t=mix(t,t*mix(vec3(.75,.55,.42),vec3(.55,.62,.68),step(.5,s3)),step(.45,s2)*smoothstep(b+.015,b-.015,w)); }
    else if(s<.78){ float d=.22+.6*s2; a=smoothstep(1.-d-.008,1.-d+.008,u.y); t=mix(vec3(.60,.57,.50),vec3(.42,.43,.44),step(.55,s3))*(.94+.06*sin(u.y*mix(0.,110.,step(.3,s3)*blisko))); }
    else { a=smoothstep(.80,.83,u.y)*.55*step(.5,s2); float k=length((u-vec2(.3+.4*s3,.13))*vec2(1.,1.5)); t=mix(t,vec3(.10,.16,.05)*(.7+.6*on(u.x*60.+u.y*40.)),step(k,.16)); a=max(a,smoothstep(.17,.13,k+.04*on(atan(u.y-.13,u.x-.5)*7.))*step(s2,.5)); } // roślina na parapecie
    return mix(pokoj,t,a)*(1.-.35*smoothstep(.88,1.,uv.y));
  }`:``}`).replace(`#include <map_fragment>`,t?`diffuseColor.rgb=wnetrze(vMapUv,vColor.rgb);`:`#include <map_fragment>`).replace(`#include <color_fragment>`,t?``:`#include <color_fragment>`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
        #ifdef USE_ENVMAP
        { vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
          radiance=mix(radiance,otoczenie(rw,radiance),1.-smoothstep(.1,.5,material.roughness));
          #ifdef USE_CLEARCOAT
          clearcoatRadiance=otoczenie(rw,clearcoatRadiance);
          #endif
        }
        #endif`)},e.customProgramCacheKey=()=>`odbicia${t}`,e);return{siding:m(n(e.siding,.6,1),.12),deski:n(e.boards,.9,1),pustak:n(e.block,.95,1),kamienie:n(e.stones,.92,1),kamienieD:h(n(e.stones,.92,1),.6),eternit:m(n(e.rhomb,.9,1),.25),tynk:m(n(e.plaster,.95,.55),.06,`mur`),cokol:m(n(e.plaster,.95,1.4),.2),dachowka:m(n(e.tile,.72,1.3),.35,`dach`),blacha:m(n(e.sheet,.45,1,.5,.25),.2),klinkier:n(e.brick,.85),kora:n(e.bark,.95,1,1),beton:m(n(e.concrete,.92,.6),.26),chodnik:m(n(e.paving,.88),.1,`kostka`),krawez:m(n(e.plaster,.9,.4),.3,`krawez`),drewnoL:n(e.wood,.75,.6,1),plastik:r(.5),metal:r(.42,.55),zeliwo:r(.62,.6),guma:r(.85),kabel:r(.7),gasior:r(.65),szyba:g(new cl({map:c,roughness:.04,metalness:0,vertexColors:!0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.5,specularIntensity:1}),!0),autoszyba:g(new sl({color:`#262e31`,roughness:.05,metalness:.35,envMapIntensity:2.1,side:2})),lakier:g(new cl({vertexColors:!0,roughness:.42,metalness:.25,clearcoat:1,clearcoatRoughness:.04,side:2})),reflektor:r(.12,.6),swiatlo:r(.18),szklo:r(.2),mat:r(.9),przezr:new sl({vertexColors:!0,transparent:!0,opacity:.28,roughness:.06,metalness:.1,depthWrite:!1,envMapIntensity:1.6}),lustro:new sl({color:`#dfe6ea`,roughness:.03,metalness:1}),pv:new cl({map:d,vertexColors:!0,roughness:.2,clearcoat:1,clearcoatRoughness:.05}),panel:p(f(.2,.4,7,!1)),siatka:p(f(.24,.24,4,!0)),napisy:t.mat}}(S,w),E=new pi;g.add(E);let D=[...Object.values(T)],O=new e4,k=new b1,A=new pi;E.add(A);let j=(e,i)=>{{let t=o.walks.slice(0,o.hand),n=r,i=e;for(let e of t){let t=(e,t)=>[e[0],n(e[0],e[1])+t,-e[1]],r=(t,n)=>[e.left[t][0]+(e.right[t][0]-e.left[t][0])*n,e.left[t][1]+(e.right[t][1]-e.left[t][1])*n],a=Math.hypot(e.left[0][0]-e.right[0][0],e.left[0][1]-e.right[0][1]),o=.15/a,s=(n,o,s,c,l,u,d,f=!0)=>{let p=t(r(o,s),e.h[o]+l),m=t(r(o,c),e.h[o]+u),h=t(r(o+1,c),e.h[o+1]+u),g=t(r(o+1,s),e.h[o+1]+l),_=t=>f&&n===`krawez`?[e.s[o]+(t===h||t===g?e.s[o+1]-e.s[o]:0),40+(t===p||t===g?s:c)*a]:f?[t[0],-t[2]]:[e.s[o]+(t===h||t===g?e.s[o+1]-e.s[o]:0),t[1]],v=e.side>0?[p,m,h,g]:[m,p,g,h];i.tri(n,v[0],v[1],v[2],_(v[0]),_(v[1]),_(v[2]),d),i.tri(n,v[0],v[2],v[3],_(v[0]),_(v[2]),_(v[3]),d)};for(let t=0;t<e.s.length-1;t++){let n=`#b5857a`,r=`#c9c6be`,i=`#b9b6ad`,a=Math.min(.04,e.h[t]*.4);s(`krawez`,t,0,0,-e.h[t]-.05,-e.h[t]+a,`#7f7b70`,!1),e.h[t]>a+.04&&s(`krawez`,t,0,0,-e.h[t]+a,-.034,`#aba79c`,!1),s(`krawez`,t,0,o*.07,-.034,-.014,i),s(`krawez`,t,o*.07,o*.2,-.014,-.002,i),s(`krawez`,t,o*.2,o,-.002,0,i),s(`chodnik`,t,o,.52,0,0,e.red[t]?n:r),s(`chodnik`,t,.52,1-o*.5,0,0,e.red[t]?n:r),s(`krawez`,t,1-o*.5,1,.005,.005,`#aaa8a2`),s(`krawez`,t,1,1,.005,-e.h[t]-.1,`#aaa8a2`,!1)}}}let a=e=>n.roads.reduce((t,n)=>{if(!/tertiary|residential|unclassified|primary/.test(n.tags.highway))return t;let r=lr(e,n.pts);return r<t.e?{e:r,r:n.pts}:t},{e:1/0,r:m}).r;for(let o of c){if(!t.hand(o))continue;if(o.id===`way/328491162`){E2(o,e,r,w,i);continue}if(Ty.has(o.id)){Ey(o,e,r,i),i.poly([...o.ring,o.ring[0]]);continue}if(S2.has(o.id)){C2(o,e,r,w,i),i.poly([...o.ring,o.ring[0]]);continue}if(vy.has(o.id)){Cy(o,e,r,w,i),i.poly([...o.ring,o.ring[0]]);continue}w.makeGlyphsOnce(n);let s=lr(o.ring[0],m)>90?a(o.ring[0]):m,c=Ev(o,e,r,w,s,!0);e.firanki=!1,hy(o,e,r,w,i,c.eave,c.ridge),wy(o,e,r,w,i),i.poly([...o.ring,o.ring[0]])}};j(k,O),await p6();let M=function(e){let t=[],n=[],r=b_(31),i=Array.from({length:12},()=>r()*6.283);for(let[e,r,a,o]of[[0,1290,1,`#9fb5c8`],[1,1120,.62,`#93a9b1`],[2,900,.34,`#84998a`]]){let s=new bi(o),c=t=>{let n=t/360*6.283,r=.5-.5*Math.sin(n),o=0;for(let t=0;t<6;t++)o+=Math.sin(n*(3+t*5+e)+i[t+e*2])/(1.6+t);return(16+62*r**1.6+o*(9+10*r)+(e===2?Math.abs(Math.sin(t*2.7)+Math.sin(t*1.31))*3:Math.abs(Math.sin(t*1.9))*1.5))*a};for(let e=0;e<360;e++){let i=(e,t)=>{let n=e/360*6.283;return[Math.cos(n)*r,0+t,-Math.sin(n)*r]},a=i(e,-30),o=i(e+1,-30),l=i(e+1,c(e+1)),u=i(e,c(e));for(let[e,r]of[[a,.94],[l,1],[o,.94],[a,.94],[u,1],[l,1]])t.push(...e),n.push(s.r*r,s.g*r,s.b*r)}}let a=new xo;a.setAttribute(`position`,new oo(t,3)),a.setAttribute(`color`,new oo(n,3));let o=new ws(a,new os({vertexColors:!0,side:2,fog:!1}));return o.frustumCulled=!1,e.add(o),o}(E),N=function(e,t){let n=1e9;for(let e=mv.x0;e<=mv.x1;e+=80)for(let r=mv.y0;r<=mv.y1;r+=80)n=Math.min(n,t(e,r));let r=new ws(new xc(9e3,64),new os({color:`#6d7d50`}));return r.rotation.x=-Math.PI/2,r.position.set((mv.x0+mv.x1)/2,n-3,-(mv.y0+mv.y1)/2),r.visible=!1,e.add(r),r}(E,r),P=new b1,F=(i.sygnalizacja.maszty.push(...o.stopy.map(e=>{let t=[Math.cos(e.a),-Math.sin(e.a)],n=e.w+.9;return{p:[e.p[0]+t[0]*n,e.p[1]+t[1]*n],auto:{patrzy:e.a*180/Math.PI+180,grupa:e.main?`A`:`B`,...e.main?{ramie:-(e.w-.6)}:{}}}})),u4)(i,P,r,(e,t)=>o.at(e,t).h,w,O,A),I=new b1,L=(e,t)=>{(function(e,t,n,r,i){let a=b_(42),o=(e,t)=>[e[0],n(e[0],e[1])+t,-e[1]],s=(e,n,r,i,a,o)=>{t.quad(e,n,r,i,a,o),t.quad(e,r,n,a,i,o)},c={cegla:[`klinkier`,`#9c5b45`,`#8d8880`],bialy:[`tynk`,`#e9e6de`,`#b9b5ab`],szary:[`tynk`,`#a39f97`,`#6f6d69`],kamien:[`kamienieD`,`#efe6cf`,`#8d8576`],grafit:[`beton`,`#9b9d9f`,`#6a6c6e`],roz:[`tynk`,`#e0bcae`,`#7d3a33`],stal:[`metal`,`#3a3d40`,`#3a3d40`],bloczek:[`beton`,`#e2e1dc`,`#8f8e8a`],jasna:[`beton`,`#ded8cb`,`#9a958a`],zolta:[`beton`,`#e0c680`,`#9a4a34`]},l=(e,n,r,i,a)=>{let s=o(e,-.2),[l,u,d]=c[a];if(t.box(l,s[0],s[1],s[2],r,n+.2,r,i,u),a===`jasna`||a===`zolta`)for(let e=.08;e<n;e+=.085)t.box(`beton`,s[0],s[1]+e+.2,s[2],r+.008,.01,r+.008,i,`#a39c8c`);if(a===`bloczek`||a===`grafit`)for(let e=.35;e<n;e+=.22)t.box(`beton`,s[0],s[1]+e,s[2],r+.012,.012,r+.012,i,a===`grafit`?`#5f6163`:`#a5a49f`);t.box(`beton`,s[0],s[1]+n+.2,s[2],r+.08,.07,r+.08,i,d)},u=(e,n,r)=>{let i=o(e,0),a=o(n,0),c=Math.atan2(n[1]-e[1],n[0]-e[0]),l=Math.hypot(n[0]-e[0],n[1]-e[1]);t.box(`kamienie`,(i[0]+a[0])/2,Math.min(i[1],a[1])-.2,(i[2]+a[2])/2,l,r+.2,.34,c,`#d8cfba`);for(let t of[-1,1]){let i=[-(n[1]-e[1])/l*.18*t,(n[0]-e[0])/l*.18*t],a=[e[0]+i[0],e[1]+i[1]],c=[n[0]+i[0],n[1]+i[1]];s(`panel`,o(a,0),o(c,0),o(c,r),o(a,r),`#8d9194`)}};for(let r of e.ploty){let e=r.kolor??`#777`,a=b3(r.linia,2.45);i.line(a,.08),y3(a,r.typ===`klinkier`?2.6:2.5,(i,a,d,f)=>{let p=Math.hypot(a[0]-i[0],a[1]-i[1]),m=Math.atan2(a[1]-i[1],a[0]-i[0]),h=(e,n,r,i,a)=>{let s=o(e,-.2);t.box(i,s[0],s[1],s[2],r,n+.2,r,m,a)},g=e=>[i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e],_=(e,r,s,c,l)=>{let u=o(g(.5),e);n(a[0],a[1])-n(i[0],i[1]),t.box(c,u[0],u[1],u[2],p,r,s,m,l)};if(r.typ===`gabion`)return u(i,a,r.h);let v=r.slupek&&/sztachety|panel|prety|siatka/.test(r.typ)?r.slupek:void 0;if(v&&(_(-.25,.5,.22,c[v][0],c[v][1]),l(i,r.h+.08,.4,m,v),f&&l(a,r.h+.08,.4,m,v)),r.typ===`mata`)h(i,r.h+.05,.06,`metal`,`#4a4f4c`),f&&h(a,r.h+.05,.06,`metal`,`#4a4f4c`),_(.05,r.h-.12,.012,`mat`,e);else if(r.typ===`prety`){h(i,r.h+.04,.06,`metal`,e),f&&h(a,r.h+.04,.06,`metal`,e),v||_(-.2,.32,.16,`beton`,`#aba79d`);for(let t of[.3,r.h-.16])_(t,.035,.03,`metal`,e);let n=Math.floor(p/.125);for(let i=0;i<n;i++){let a=o(g((i+.5)/n),.2);t.box(`metal`,a[0],a[1],a[2],.02,r.h-.2,.02,m,e)}}else if(r.typ===`panel`||r.typ===`siatka`){h(i,r.h+.08,.06,`metal`,e),f&&h(a,r.h+.08,.06,`metal`,e);let n=r.typ===`panel`?`panel`:`siatka`,c=o(i,.12),l=o(a,.12),u=o(a,r.h),d=o(i,r.h);if(s(n,c,l,u,d,e),r.typ===`panel`){_(-.12,.24,.05,`beton`,`#b5b2aa`);for(let t of[.3,.85,r.h-.1])_(t,.035,.035,`metal`,e)}else for(let n of[.15,r.h-.03])t.tube(`metal`,o(i,n),o(a,n),.012,.012,5,e)}else if(r.typ===`sztachety`){h(i,r.h,.1,`drewnoL`,e);for(let t of[.35,r.h-.35])_(t,.07,.04,`drewnoL`,e);let n=Math.floor(p/.14);for(let i=0;i<n;i++){let a=o(g((i+.5)/n),.08);t.box(`drewnoL`,a[0],a[1],a[2],.09,r.h-.12+i%2*.02,.022,m,e)}}else if(r.typ===`klinkier`){let n=r.slupek??`cegla`;_(-.25,.65,.24,c[n][0],c[n][1]),_(.4,.05,.3,`beton`,`#a9a49a`),l(i,r.h+.1,.38,m,n),f&&l(a,r.h+.1,.38,m,n);for(let t of[.55,r.h-.12])_(t,.035,.03,`metal`,e);let s=Math.floor((p-.4)/.13);for(let n=0;n<s;n++){let i=o(g((.24+(n+.5)*.13)/p),.5);t.box(`metal`,i[0],i[1],i[2],.018,r.h-.42-.1*Math.abs((n+.5)/s*2-1),.018,m,e)}}else if(r.typ===`zolty`){for(let e of f?[i,a]:[i])t.tube(`metal`,o(e,-.1),o(e,r.h),.03,.03,8,r.kolor??`#e0b414`);for(let e of[r.h-.03,r.h*.5])t.tube(`metal`,o(i,e),o(a,e),.028,.028,8,r.kolor??`#e0b414`)}else if(r.typ===`lamele`){let t=r.slupek??`szary`;if(t===`stal`){for(let t of f?[i,a]:[i])h(t,r.h+.04,.07,`metal`,e);let t=Math.floor((r.h-.1)/.165);for(let n=0;n<t;n++)_(.08+n*.165,.135,.028,`plastik`,e);return}_(-.25,.6,.2,c[t][0],c[t][1]),_(.35,.04,.26,`beton`,`#8d8a84`);for(let e of f?[i,a]:[i])l(e,r.h+.06,.36,m,t);let n=Math.floor((r.h-.5)/.165);for(let t=0;t<n;t++)_(.46+t*.165,.135,.028,`plastik`,e)}else if(r.kolor&&r.slupek===void 0&&r.typ===`beton`&&r.h>1.3&&r.h<1.8){h(i,r.h+.05,.13,`beton`,e),f&&h(a,r.h+.05,.13,`beton`,e),_(-.3,r.h-.12,.05,`beton`,e);for(let e of[.42,.84])_(e,.02,.062,`beton`,`#6f665e`);_(r.h-.08,.08,.06,`beton`,e);let n=Math.max(2,Math.floor(p/.2));for(let i=0;i<n;i++){let a=o(g((i+.5)/n),r.h-.42);t.box(`beton`,a[0],a[1],a[2],.055,.36,.045,m,e)}_(r.h-.26,.04,.045,`beton`,e)}else _(-.3,r.h+.3,.2,`beton`,`#a7a49c`)})}for(let n of e.bramy){let e=n.typ===`gabion`?`lamele`:n.typ??`panel`,r=Math.hypot(n.b[0]-n.a[0],n.b[1]-n.a[1]),a=Math.atan2(n.b[1]-n.a[1],n.b[0]-n.a[0]),c=n.slupek===`stal`?void 0:n.slupek??(e===`klinkier`?`cegla`:e===`lamele`?`szary`:void 0),u=e===`sztachety`,d=u?n.h:n.h+.12,f=(n.otwarta??0)*r;f||i.line([n.a,n.b],.08);for(let r of[n.a,n.b])if(c)l(r,n.h+.25,.42,a,c),i.circle(r,.25);else{let i=o(r,-.2);t.box(u?`drewnoL`:e===`beton`?`beton`:`metal`,i[0],i[1],i[2],u?.14:.1,d+.2,u?.14:.1,a,n.kolor)}let p=c?.25:.09,m=e=>[n.a[0]+(n.b[0]-n.a[0])*(e+f)/r,n.a[1]+(n.b[1]-n.a[1])*(e+f)/r],h=r-2*p,g=(e,r,i,s,c=0,l=h)=>{let u=o(m(p+(c+l)/2),e);t.box(s,u[0],u[1],u[2],l-c,r,i,a,n.kolor)},_=(e,r,i,s,c,l)=>{let u=o(m(p+e),s);t.box(r,u[0],u[1],u[2],i,c-s,l,a,n.kolor)},v=e===`lamele`?[0,h]:h>2.6?[0,h/2,h]:[0,h];for(let t=1;t<v.length;t++){let r=v[t-1]+.02,i=v[t]-.02,a=u?`drewnoL`:`metal`;for(let e of[r+.025,i-.025])_(e,a,.05,.08,n.h-.02,.045);if(g(.08,.05,.045,a,r,i),g(n.h-.07,.05,.045,a,r,i),e===`lamele`){let e=Math.floor((n.h-.2)/.165);for(let t=0;t<e;t++)g(.15+t*.165,.135,.028,`plastik`,r,i)}else if(u){g(n.h*.72,.07,.035,a,r,i);let e=Math.floor((i-r)/.13);for(let t=0;t<e;t++)_(r+(t+.5)/e*(i-r),a,.09,.1,n.h+t%2*.02,.022)}else if(e===`siatka`){let e=m(p+r),t=m(p+i);s(`siatka`,o(e,.1),o(t,.1),o(t,n.h-.05),o(e,n.h-.05),n.kolor),g(n.h*.5,.03,.03,a,r,i)}else{g(n.h*.55,.035,.035,a,r,i);let e=Math.floor((i-r)/.12);for(let t=1;t<e;t++)_(r+t/e*(i-r),a,.02,.1,n.h-.04,.02)}}let y=o(n.a,1);e!==`siatka`&&t.box(`metal`,y[0]+.24,y[1],y[2],.12,.34,.28,a,`#3b4046`)}let d=e.slupy.map(e=>{let n=o(e.p,0);if(e.typ===`duch`)return[-.68,-.25,.25,.68].map(t=>[n[0]+t,n[1]+e.h-.27,n[2]]);let r=e.typ===`beton`?`#a5a29a`:`#84715d`,s=e.typ===`beton`?`beton`:`drewnoL`;if(i.circle(e.p,.2),t.tube(s,o(e.p,-.3),o(e.p,e.h),.15,.1,10,r),e.typ===`trafo`){let n=[e.p[0]+1.7,e.p[1]+.3];i.circle(n,.2),t.tube(s,o(n,-.3),o(n,e.h),.15,.1,10,r);let a=o(e.p,e.h-.25),c=o(n,e.h-.25);t.tube(`metal`,[a[0]-.7,a[1],a[2]],[c[0]+.7,a[1],c[2]],.06,.06,8,`#5d6163`),t.tube(`metal`,o(e.p,e.h-1.6),o(n,e.h-1.6),.05,.05,8,`#5d6163`),t.tube(s,o(e.p,2.5),o(n,e.h-1.8),.05,.05,6,r);for(let e of[-.5,.85,2.2])t.tube(`plastik`,[a[0]+e,a[1],a[2]-e*.17],[a[0]+e,a[1]+.38,a[2]-e*.17],.07,.04,8,`#7a3b26`);return[0,1,2,3].map(()=>[a[0],a[1],a[2]])}if(e.typ===`A`){let n=[e.p[0]+.2,e.p[1]+1.9];t.tube(s,o(n,-.3),o(e.p,e.h-.15),.14,.09,10,r),i.circle(n,.2),t.tube(s,o([e.p[0]+.08,e.p[1]+.95],e.h*.45),o(e.p,e.h*.45),.05,.05,6,r)}t.box(`metal`,n[0],n[1]+e.h-.5,n[2],1.5,.09,.09,0,`#6c6f70`);let c=[-.68,-.25,.25,.68].map(r=>(t.tube(`plastik`,[n[0]+r,n[1]+e.h-.42,n[2]],[n[0]+r,n[1]+e.h-.26,n[2]],.045,.03,7,`#e9e6df`),[n[0]+r,n[1]+e.h-.27,n[2]]));if(e.lampa!==void 0){let r=e.lampa*Math.PI/180,i=Math.sin(r),a=-Math.cos(r),o=(e,t)=>[n[0]+i*e,n[1]+t,n[2]+a*e],s=e.h-1.5;t.tube(`metal`,o(.05,s-.5),o(1.5,s+.35),.03,.025,8,`#8c9092`),t.tube(`metal`,o(1.45,s+.33),o(2.15,s+.44),.075,.11,10,`#aab0b2`),t.tube(`szklo`,o(1.6,s+.28),o(2.1,s+.36),.06,.08,10,`#e8ecea`)}return a()<.3&&t.box(`metal`,n[0]-.02,n[1]+1.3,n[2]+.2,.28,.4,.18,0,`#b9bdbd`),c}),f=(e,n,r,i=.011)=>{let a=e;for(let o=1;o<=12;o++){let s=o/12,c=[e[0]+(n[0]-e[0])*s,e[1]+(n[1]-e[1])*s-r*4*s*(1-s),e[2]+(n[2]-e[2])*s];t.tube(`kabel`,a,c,i,i,4,`#1c1c1c`,!1),a=c}};for(let t of e.przewody)for(let e=1;e<t.length;e++)for(let n=0;n<4;n++){let r=d[t[e-1]][n],i=d[t[e]][n];f(r,i,.35+Math.hypot(r[0]-i[0],r[2]-i[2])*.014+n*.03)}for(let[t,r,i,a]of e.przylacza)f(d[t][1],[r,n(r,i)+a,-i],.5,.016);for(let n of e.znaki){if(c4.test(n.kod))continue;let e=n.patrzy*Math.PI/180,a=[Math.sin(e),0,-Math.cos(e)],s=[a[2],0,-a[0]],c=o(n.p,0);if(i.circle(n.p,.05),n.kod===`lustro`){t.tube(`metal`,o(n.p,-.1),o(n.p,2.6),.03,.03,10,`#9a9d9e`);let e=[c[0]+a[0]*.06,c[1]+2.75,c[2]+a[2]*.06],r=[e[0]+a[0]*.05,e[1],e[2]+a[2]*.05];t.tube(`plastik`,e,r,.42,.42,28,`#e8e8e6`),t.tube(`lustro`,r,[r[0]+a[0]*.012,r[1],r[2]+a[2]*.012],.37,.37,28);continue}let l=r.sign(n.kod);if(!l)throw Error(`Nieznany znak ${n.kod}`);t.tube(`metal`,o(n.p,-.1),o(n.p,3.05),.03,.03,10,`#a5a8a9`);for(let e of n.kod===`D-6`?[1,-1]:[1]){let n=c[1]+2.75;for(let i=l;i;i=i.under)r.panel(t,i.uv,[c[0]+a[0]*.045*e,n,c[2]+a[2]*.045*e],[s[0]*e,0,s[2]*e],i.w,i.h),n-=.62}if(n.kod!==`D-6`){let n=(e,t)=>[c[0]+a[0]*.04+s[0]*e,c[1]+t,c[2]+a[2]*.04+s[2]*e];t.quad(`metal`,n(.3,2.45),n(-.3,2.45),n(-.3,3.05),n(.3,3.05),`#8d9091`),t.box(`metal`,c[0]+a[0]*.05,c[1]+1.35,c[2]+a[2]*.05,.3,.42,.02,e,`#e9e9e6`)}}for(let n of e.kosze){let e=o(n.p,.02);i.circle(n.p,n.typ===`kubel`?.33:.6);let r=(a()-.5)*.3;if(n.typ===`kubel`){t.box(`plastik`,e[0],e[1]+.06,e[2],.5,.92,.55,r,n.kolor),t.box(`plastik`,e[0],e[1]+.98,e[2],.58,.07,.62,r,n.kolor);for(let n of[-1,1])t.tube(`guma`,[e[0]+.2*n,e[1]+.09,e[2]+.25],[e[0]+.26*n,e[1]+.09,e[2]+.25],.1,.1,10,`#222`)}else t.box(`plastik`,e[0],e[1]+.15,e[2],1.3,.95,1,0,n.kolor),t.box(`plastik`,e[0],e[1]+1.1,e[2],1.38,.1,1.08,0,n.kolor)}for(let n of e.studzienki){let e=o(n,.002);for(let[n,r,i]of[[.36,0,`#77746d`],[.305,.0015,`#3d3c3a`],[.295,.003,`#6b6964`],[.21,.0045,`#54524e`],[.195,.006,`#6b6964`],[.09,.0075,`#54524e`],[.075,.009,`#6b6964`]])t.tube(`zeliwo`,[e[0],e[1]-.02,e[2]],[e[0],e[1]+r,e[2]],n,n,24,i)}})(i,e,r,w,t),function(e,t,n,r,i){for(let a of e.auta){let e=a.kat*Math.PI/180,o=x3[a.typ??`hatch`],s=Math.sin(e),c=Math.cos(e),l=c,u=-s,d=n(a.p[0],a.p[1])+r(a.p[0],a.p[1]);t.at(a.p[0],-a.p[1]),S3(t,a.typ??`hatch`,a.p[0],d,-a.p[1],e,a.kolor,(n(a.p[0]+s,a.p[1]+c)-n(a.p[0]-s,a.p[1]-c))/2);let f=(e,t)=>[a.p[0]+s*e+l*t,a.p[1]+c*e+u*t],p=o.L/2,m=o.W/2;i.poly([f(p,m),f(p,-m),f(-p,-m),f(-p,m),f(p,m)])}}(i,e,r,(e,t)=>o.at(e,t).h,t)};L(I,O);let ee=new Set([`napisy`,`chodnik`,`krawez`,`zeliwo`,`siatka`,`panel`,`reflektor`,`swiatlo`,`przezr`]),R=(e,t)=>{let n=new pi,r=0;for(let t of e)r+=t.build(T,n,{noCast:ee});for(let e of[...n.children])e.userData.lod=t,A.add(e);return r};if(d6.r.blisko>0){let e=new b1,t=new b1,n=new e4;e.fine=t.fine=!0,j(e,n),L(t,n),R([e,t],2),await p6()}let z=R([k,I],1)+P.build(T,A,{noCast:ee}),B=function(e){let t=c3(E4(`zywoplot`,8,e),.25);t.alphaTest=.3;let n=new sl({color:`#3f5a29`,roughness:1});return t.color.setRGB(2.3,2,2.3),n.onBeforeCompile=e=>{e.uniforms.uL={value:t.map},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp,vLn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLp=position; vLn=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp,vLn; uniform sampler2D uL;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ vec3 q=vLp*1.7,a=abs(vLn); vec4 t=a.y>.7?texture2D(uL,q.xz):a.x>a.z?texture2D(uL,q.zy):texture2D(uL,q.xy); diffuseColor.rgb=t.rgb*mix(.45,1.55,t.a)*vec3(.98,.93,.90); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=1.9;`)},n.customProgramCacheKey=()=>`rdzen`,{mat:t,core:n}}(d6.tex),te=function(e,t,n){let r=b_(2024),i=[],a=(e,t,n,a)=>{let o=.82+r()*.3,s=new bi(l3[n]);s.r*=o*(.9+r()*.25),s.g*=o,s.b*=o*(.85+r()*.25),n===`bordo`&&(s.r*=u3[0],s.g*=u3[1],s.b*=u3[2]),i.push({x:e[0],y:e[1],h:t,r:a,sp:n,v:Math.floor(r()*3),rot:r()*6.283,tint:s})};for(let t of e.drzewa)a(t.p,t.h,t.typ,t.r),(t.typ===`lisc`||t.typ===`swierk`)&&n.circle(t.p,t.h*.025);let o=(e,i,o,s,c)=>{let l=e.map(e=>e[0]),u=e.map(e=>e[1]);for(let d=Math.min(...l);d<Math.max(...l);d+=i)for(let l=Math.min(...u);l<Math.max(...u);l+=i){let u=[d+(r()-.5)*i*.9,l+(r()-.5)*i*.9];Math.hypot(u[0],u[1]-150)>620||!w_(u[0],u[1],e)||t.at(u[0],u[1]).kind!==`trawa`||n.inside(u[0],u[1])||n.hit(u[0],u[1],2)||a(u,o+r()*(s-o),c())}};for(let t of e.lasy)o(t,4.6,9,14,()=>r()<.08?`swierk`:`lisc`),o(t,5.5,1.5,3,()=>`krzew`);return i}(i,o,O);_3(i,r,A,O,te,B);let ne=A.children.flatMap(e=>!(e instanceof ws)||e.name.includes(`|`)?[]:(e.geometry.computeBoundingSphere(),[[e,e.geometry.boundingSphere]]));D.push(B.mat,B.core);let re=new v3(E,d6.grassFar),ie=new i6(E,h,S,T,B,re,d6.r,e=>console.error(e));D.push(...ie.mats,re.mat),f6(`msg`).textContent=`Układam wieś z mapy…`;let ae=function(e){let t=[],n=[`lisc`,`swierk`,`tuja`,`krzew`,`bordo`];for(let r=0;r<e.length;r+=6){let i=n[e[r+3]],a=.82+e[r+5]*.3,o=e[r+4],s=new bi(l3[i]);s.r*=a*(.9+o*7.3%1*.25),s.g*=a,s.b*=a*(.85+o*13.7%1*.25),i===`bordo`&&(s.r*=u3[0],s.g*=u3[1],s.b*=u3[2]),t.push({x:e[r],y:e[r+1],h:e[r+2],sp:i,v:Math.floor(o),rot:o%1*6.283,tint:s})}return t}(await ie.init(e,w.info([...m1,`U-3`,`D-15`,`B-20`,`A-7`,`D-6s`,`D-6`,`D-18`],[`Rozkład jazdy`],[...new Set([...v_,...c.flatMap(e=>e.napis??[]),...n.roads.filter(e=>e.tags.name&&/tertiary|secondary|residential|unclassified|living_street/.test(e.tags.highway)).map(e=>(e=>/^(al\.|aleja|plac|pl\.|os\.|rondo)/i.test(e)?e:`ul. ${e}`)(e.tags.name))])],e=>v_.includes(e)?y_:e.startsWith(`ul. `)||/^(al|pl|os|rondo)/i.test(e)?T_:Sv(e)),{mask:d6.mask>>1,paint:Math.round(d6.mask*.8),grass:d6.grass,far:d6.ground}));for(let e of ae)e.h>4.5&&O.circle([e.x,e.y],Math.min(.32,e.h*.02));te.push(...ae);let oe=new m3(te,r,E,T.kora,d6.near,d6.tex,h,y);D.push(...oe.mats);let se=new m0,ce=new h_;g.add(se.root,ce.root),D.push(...se.mats,...ce.mats);for(let e of new Set(D)){let t=e.onBeforeCompile;x.setupMaterial(e);let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{t.call(e,r,i),n.call(e,r,i)}}let V=new c0({height:r,surface:o.at,collide:(e,t,n)=>{let r=O.hit(e,t,n),i=ie.hit(e,t,n);return r&&i?r.d>i.d?r:i:r??i}}),le=(e,t)=>Math.atan2(t[0]-e[0],t[1]-e[1]),ue=()=>V.reset(l.start[0],l.start[1],le(l.pts[0],l.pts[1]));ue();let de=null,fe=new r0(l.pts),pe=0,me=0,he=!1,ge=0,_e=0,ve=()=>{if(pe=0,he=!1,!de)return;let e=d.path([V.x,V.y],de.p);e&&e.length>1?fe=new r0(e):de=null},ye=e=>{de=e,ve()},be=()=>fe.at([V.x,V.y],pe),xe=()=>fe.len,Se=(e=[V.x,V.y])=>{let t=d.near(e,900,e=>e.tags.service!==`driveway`);if(!t)return ue();let n=t.r.pts[t.i-1],r=t.r.pts[t.i],i=le(n,r);Math.cos(i-V.heading)<0&&(i+=Math.PI),V.reset(t.p[0]+Math.cos(i)*1.2,t.p[1]-Math.sin(i)*1.2,i),wt=!0},Ce=new yv(n,t.granica,f6(`mini`),f6(`mapa`),e=>{it(!1),Te?(we.start(e[0],e[1],we.kurs,Math.max(28,we.h-r(we.x,we.y))),wt=!0):Se(e)}),we=new m_(r,function(e){let t=new Map;for(let n of e){let e=n.ring.map(e=>e[0]),r=n.ring.map(e=>e[1]),i=Math.min(...e),a=Math.max(...e),o=Math.min(...r),s=Math.max(...r),c=Number(n.m?.[0]??5),l=Number(n.m?.[1]??35),u=/church|chapel|tower/.test(n.tags.building??``)||n.tags.amenity===`place_of_worship`?30:c+Math.min(7,Math.tan(Math.min(l,55)*Math.PI/180)*Math.min(a-i,s-o)/2)+1.8;for(let e=Math.floor((i-1.2)/3);e<=Math.floor((a+1.2)/3);e++)for(let n=Math.floor((o-1.2)/3);n<=Math.floor((s+1.2)/3);n++){let r=`${e},${n}`;t.set(r,Math.max(t.get(r)??0,u))}}return(e,n)=>t.get(`${Math.floor(e/3)},${Math.floor(n/3)}`)??0}(t.houses)),Te=!1,Ee=!1,et=()=>Te?[we.x,we.y]:[V.x,V.y],tt={rower:[[`W`,`pedałuj`],[`Shift + W`,`pedałuj mocniej`],[`A D`,`skręcaj`],[`S`,`hamuj tyłem, na postoju cofaj`],[`Spacja`,`hamuj oboma hamulcami`],[`R`,`wróć na drogę`],[`L`,`zamień się w ptaka`]],ptak:[[`W`,`leć szybciej`],[`S`,`leć wolniej`],[`A D`,`skręcaj`],[`Spacja`,`w górę`],[`Shift`,`w dół`],[`L`,`wyląduj i wsiądź na rower`]]},nt=!0,rt=()=>{let e=nt?[...tt[Te?`ptak`:`rower`],[`C`,`zmień widok`],[`Mysz`,`przeciągnij, żeby się rozejrzeć`],[`M`,`mapa i przenoszenie`],[`H`,`ukryj legendę`]]:[[`H`,`pokaż klawisze`]];f6(`keys`).innerHTML=e.map(([e,t])=>`<dt>${e===`A D`?`<kbd>A</kbd><kbd>D</kbd>`:e.split(` + `).map(e=>`<kbd>${e}</kbd>`).join(``)}</dt><dd>${t}</dd>`).join(``);for(let[e,t]of[[`gaz`,Te?`Szybciej`:`Przyspiesz`],[`ham`,Te?`Wolniej`:`Hamuj`]])f6(`przyciski`).querySelector(`[data-d=${e}]`).textContent=t;f6(`polecenia`).querySelector(`[data-k=KeyL]`).textContent=Te?`Rower`:`Ptak`,f6(`polecenia`).querySelector(`[data-k=KeyR]`).hidden=Te},H=e=>{e!==Te&&(e?(we.start(V.x,V.y,V.heading),we.dist=0):(V.heading=we.kurs,Se([we.x,we.y])),Te=e,wt=!0,rt())},it=e=>{Ce.toggle(e,...et()),f6(`mapaOpis`).hidden=!e,f6(`mapaOpis`).firstElementChild.textContent=s6?`Dotknij miejsca, żeby się tam przenieść. Dwa palce przybliżają.`:`Kliknij miejsce, żeby się tam przenieść. Kółko myszy przybliża, przeciąganie przesuwa, M zamyka.`},at=new Set,ot=!0,U=!1,st=0,ct=0,lt=!1,ut=!0,dt=e=>{e===`KeyC`&&(Te?Ee=!Ee:ot=!ot,wt=!0),e===`KeyL`&&U&&!Ce.open&&H(!Te),e===`KeyR`&&U&&!Te&&Se(),e===`KeyM`&&U&&it(!Ce.open)};for(let e of document.querySelectorAll(`#polecenia button`))e.onclick=()=>{dt(e.dataset.k),e.blur()};f6(`mapaZamknij`).onclick=()=>it(!1),function(e){let t=document.getElementById(`ster`),n=t.firstElementChild,r=-1,i=r=>{let i=t.getBoundingClientRect(),a=i.width/2,o=a*.62,s=e=>Math.max(-1,Math.min(1,e/o)),c=s(r.clientX-i.left-a),l=s(r.clientY-i.top-i.height/2),u=e=>Math.abs(e)<.08?0:Math.sign(e)*Math.abs(e)**1.35;C3.x=u(c);let d=C3.y;C3.y=Math.abs(l)<.25?0:u(l),C3.y>0&&d<=0&&e(),n.style.transform=`translate(${c*o}px,${l*o}px)`},a=e=>{e.pointerId===r&&(r=-1,C3.x=C3.y=0,n.style.transform=``)};t.addEventListener(`pointerdown`,e=>{r=e.pointerId,t.setPointerCapture(r),i(e)}),t.addEventListener(`pointermove`,e=>{e.pointerId===r&&i(e)}),t.addEventListener(`pointerup`,a),t.addEventListener(`pointercancel`,a);for(let t of document.querySelectorAll(`#dotyk [data-d]`)){let n=t.dataset.d,r=()=>{C3[n]=0,t.classList.remove(`wcisniety`)};t.addEventListener(`pointerdown`,r=>{t.setPointerCapture(r.pointerId),C3[n]=1,t.classList.add(`wcisniety`),n===`ham`&&e()}),t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),t.addEventListener(`contextmenu`,e=>e.preventDefault())}addEventListener(`blur`,w3)}(()=>{Math.abs(V.v)<.2&&(ht=!0)}),addEventListener(`keydown`,e=>{e.target.tagName!==`INPUT`&&((e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),e.repeat||(at.add(e.code),(e.code===`KeyS`||e.code===`ArrowDown`)&&Math.abs(V.v)<.2&&(ht=!0),dt(e.code),e.code===`KeyH`&&U&&(nt=!nt,rt()),e.code===`KeyV`&&(ut=!ut),e.code===`Escape`&&Ce.open&&it(!1)))}),addEventListener(`keyup`,e=>at.delete(e.code)),addEventListener(`blur`,()=>at.clear());let pt=h.domElement;pt.addEventListener(`pointerdown`,e=>{lt=!0,pt.setPointerCapture(e.pointerId)}),pt.addEventListener(`pointerup`,()=>lt=!1),pt.addEventListener(`pointermove`,e=>{lt&&(st=x_(st-e.movementX*.004,-2.7,2.7),ct=x_(ct-e.movementY*.003,-.7,.6))});let mt={power:0,front:0,rear:0,steer:0,back:0},ht=!1,gt=null,_t=(...e)=>+!!e.some(e=>at.has(e)),vt=e=>{let t=x_(_t(`KeyD`,`ArrowRight`)-_t(`KeyA`,`ArrowLeft`)+C3.x,-1,1),n=Math.max(_t(`KeyW`,`ArrowUp`)*(at.has(`ShiftLeft`)?1:.72),C3.gaz,-C3.y*.72),r=Math.max(_t(`KeyS`,`ArrowDown`)*.8,_t(`Space`),C3.ham*.85,C3.y*.8),i=Math.max(_t(`Space`)*.75,C3.ham*.35),a=navigator.getGamepads?.().find(e=>e?.connected);if(a){let e=a.axes[0]??0;Math.abs(e)>.12&&(t=e),n=Math.max(n,a.buttons[7]?.value??0),r=Math.max(r,a.buttons[6]?.value??0),i=Math.max(i,a.buttons[0]?.value??0)}let o=1-Math.exp(-e*9);mt.steer+=(t-mt.steer)*(1-Math.exp(-e*(t?6.5:9))),_t(`KeyS`,`ArrowDown`)||C3.ham||C3.y>0||(ht=!1),ht&&(r=i=0),mt.back=+!!ht,mt.power+=(n-mt.power)*o,mt.rear+=(r-mt.rear)*o,mt.front+=(i-mt.front)*o,gt&&Object.assign(mt,{power:0,front:0,rear:0,steer:0},gt(V))},yt=new q,bt=new q,xt=new q,St=new br(0,0,0,`YXZ`),Ct=0,W=0,G=0,wt=!0,Tt=(e,t=62)=>x_(Math.atan(Math.tan(e*Math.PI/360)/_.aspect)*360/Math.PI,46,t),Et=f6(`speed`).firstElementChild,en=f6(`street`),tn=f6(`left`),nn=d6.ms>2?[1,2,5]:[1,3,7],rn=!0,an=0,K=0,on=null,sn=(e,t,n)=>new q(e,r(e,t)+n,-t),cn={p:sn(-19.6,2.2,1.7),t:sn(-6,2.2,3),f:74};function ln(e){bn(),a3.value+=e,fn+=e,F(fn);let t=U&&!Ce.open;if(t&&Te)we.krok(e,{gaz:_t(`KeyW`,`ArrowUp`)-_t(`KeyS`,`ArrowDown`)+C3.gaz-C3.ham,skret:_t(`KeyD`,`ArrowRight`)-_t(`KeyA`,`ArrowLeft`)+C3.x,gora:_t(`Space`)-_t(`ShiftLeft`,`ShiftRight`)+C3.y});else if(t)for(_e+=e,vt(e),K=Math.min(K+e,.1);K>=1/120;)V.step(mt,1/120),K-=1/120;let n=on??(U?null:cn),i=ot&&!n&&!Te;se.update(V,i,V.dist),ce.update(we,Te&&!Ee),n?(_.position.copy(n.p),_.fov=n.f,_.lookAt(n.t),_.updateProjectionMatrix(),wt=!0):function(e){if(!lt){let t=Math.exp(-e*(Math.abs(V.v)>1?1.6:.2));st*=t,ct*=t}if(Te){let t=we.kurs-st,n=Ee?-.9:4.2,i=Math.min(.42,Math.max(0,we.h-r(we.x,we.y)-60)/900),a=Ee?.12:1.25-ct*3+4.4*Math.tan(i);bt.set(we.x-Math.sin(t)*n,we.h+a,-(we.y-Math.cos(t)*n)),bt.y=Math.max(bt.y,r(bt.x,-bt.z)+1),wt||Ee?_.position.copy(bt):_.position.lerp(bt,1-Math.exp(-e*14)),_.quaternion.setFromEuler(St.set(-.2-i+ct+Math.atan2(we.wznos,we.v)*.45,-t,-we.przechyl*(Ee?.6:.25))),_.fov=Tt(78),wt&&(rn=!0),wt=!1,_.updateProjectionMatrix()}else{if(G=wt?0:G+(x_(V.yaw*.2,-.3,.3)-G)*(1-Math.exp(-e*5)),ot){let t=Math.sin(-V.heading),n=Math.cos(-V.heading);W+=(V.lean-W)*(1-Math.exp(-e*7));let r=ut?Math.sin(V.crank*2)*.007*V.pedalling+V.bump*.45:0,i=Math.sin(W)*1.62+(ut?Math.sin(V.crank)*.006*V.pedalling:0),a=1.6*Math.cos(W)+r;yt.set(V.x+n*i+t*.2,V.z+a,-V.y-t*i+n*.2),_.position.copy(yt),_.quaternion.setFromEuler(St.set(-.28+ct+V.pitch*.7,-V.heading+st-G,-W*.55)),_.fov=Tt(82,_.aspect<1?74:64)}else{Ct=wt?V.heading:Ct+Math.atan2(Math.sin(V.heading-Ct),Math.cos(V.heading-Ct))*(1-Math.exp(-e*3.2));let t=Ct-st,n=V.x-Math.sin(t)*3.5,i=V.y-Math.cos(t)*3.5;bt.set(n,Math.max(V.z,r(n,i))+1.75-ct,-i),wt?_.position.copy(bt):_.position.lerp(bt,1-Math.exp(-e*10)),xt.set(V.x+Math.sin(Ct)*1.4,V.z+1.05,-V.y-Math.cos(Ct)*1.4),_.lookAt(xt),_.fov=Tt(S_(70,77,x_(V.v/11,0,1)),58)}wt&&(rn=!0),wt=!1,_.updateProjectionMatrix()}}(e);let a=Te&&!n?Math.max(0,we.h-r(we.x,we.y)-40):0;g.fog.density=92e-5/(1+a/200),M.scale.y=Math.max(.01,1-a/90),M.visible=a<88,N.visible=a>0;let o=1400*(1+a/170);Math.abs(_.far-o)>20&&(_.far=o,_.near=a>20?.4:.06,_.updateProjectionMatrix(),hn=0);let s=Math.min(d6.far*(1+a/45),Math.max(d6.far,620));Math.abs(x.maxFar-s)>15&&(x.maxFar=s,hn=0),ie.update(n?n.p.x:et()[0],n?-n.p.z:et()[1]),M.position.set(_.position.x,dn+=(r(_.position.x,-_.position.z)-4-dn)*(wt?1:.01),_.position.z);for(let[e,t]of ne){let n=Math.hypot(_.position.x-t.center.x,_.position.z-t.center.z),r=e.userData.k,i=e.userData.lod,o=n<900+3*a+t.radius&&t6(e.name,n-t.radius);if(i&&r&&d6.r.blisko>0){let e=Math.hypot(Math.max(r[0]*100-_.position.x,0,_.position.x-r[0]*100-100),Math.max(r[1]*100-_.position.z,0,_.position.z-r[1]*100-100))<d6.r.blisko&&a<5;o&&=e===(i===2)}e.visible=o,e.castShadow=n6(e.name||`c`,n-t.radius)}if(_.updateMatrixWorld(),(_.fov!==hn||_.aspect!==gn)&&(x.updateFrustums(),hn=_.fov,gn=_.aspect),x.update(),_n++,x.lights.forEach((e,t)=>{e.shadow.autoUpdate=!1,(rn||_n%nn[t]===[0,1,3][t]%nn[t])&&(e.shadow.needsUpdate=!0)}),rn=!1,oe.update(_),re.update(_.position),(an-=e)<0){an=.12,Et.textContent=String(Math.round(Math.abs(Te?we.v:V.v)*3.6)),en.textContent=d.street(et());let e=Te?`${Math.round(we.h-r(we.x,we.y))} m nad ziemią`:`${un(V.dist)} przejechane`;if(de){let t=be();if(pe=t.s,t.d>45&&(me-=.12)<0&&U&&(me=1.5,ve(),de&&(t=be())),de){let n=Math.max(0,xe()-t.s);n<9&&t.d<12&&!he&&U&&(he=!0,f6(`meta`).textContent=`Cel osiągnięty: ${de.nazwa}. ${un(V.dist)} w ${Math.floor(_e/60)}:${String(Math.floor(_e%60)).padStart(2,`0`)}, średnio ${(V.dist/Math.max(1,_e)*3.6).toFixed(1).replace(`.`,`,`)} km/h. Naciśnij M, żeby wybrać następny.`,f6(`meta`).hidden=!1,ge=_e),e+=he?``:` · ${un(n)} do: ${de.nazwa}`}}he&&_e-ge>9&&(f6(`meta`).hidden=!0,he=!1,de=null),tn.textContent=e,Ce.draw(...et(),Te?we.kurs:V.heading,de?fe.pts:null,de?.p??null)}mn?mn.render(g,_):h.render(g,_)}let un=e=>e<1e3?`${Math.round(e)} m`:`${(e/1e3).toFixed(2).replace(`.`,`,`)} km`,dn=0,fn=6,mn=d6.ao?new e0(h,d6.ms,d6.ao,d6.cap):null;mn?.resize();let hn=0,gn=0,_n=0,vn=1,yn=``,bn=()=>{let e=pt.clientWidth,t=pt.clientHeight,n=`${e} ${t} ${devicePixelRatio}`;e&&t&&n!==yn&&(yn=n,h.setPixelRatio(Math.min(devicePixelRatio,d6.px)*(mn?1:vn)),h.setSize(e,t,!1),_.aspect=e/t,_.updateProjectionMatrix(),mn?.resize(),rn=!0)},xn=f6(`go`);xn.onclick=()=>{ue(),wt=!0,V.dist=0,_e=0,ye(null),xn.blur(),f6(`start`).hidden=!0,f6(`hud`).classList.add(`on`),U=!0,Te=!1,rt()},f6(`lec`).onclick=()=>{xn.click(),H(!0)};for(let e=0;e<4e3&&(ie.update(l.start[0],l.start[1],!0),!ie.idle);e++)await new Promise(e=>setTimeout(e,8)),e%20==0&&(f6(`msg`).textContent=`Buduję domy i ulice: ${ie.stats.kafle+ie.stats.komorki}…`);_.updateMatrixWorld(),oe.update(_,!0);{let e=[];g.traverse(t=>{t.isMesh&&(e.push([t,t.frustumCulled,t.visible,t.isInstancedMesh?t.count:-1]),t.frustumCulled=!1,t.visible=!0,t.isInstancedMesh&&!t.count&&(t.count=1))}),mn?mn.render(g,_):h.render(g,_);for(let[t,n,r,i]of e)t.frustumCulled=n,t.visible=r,i>=0&&(t.count=i);rn=!0}ln(.016),f6(`msg`).textContent=`Ruszasz spod Domu Ludowego. Wybierz, jak zwiedzasz.`,xn.disabled=!1,f6(`lec`).disabled=!1,xn.focus(),rt();let Sn=0,Cn=0,wn=0,Tn=6,En=0,er=0,tr=e=>{vn=x_(e,.8,1),mn?(mn.scale=vn,mn.resize()):h.setPixelRatio(Math.min(devicePixelRatio,d6.px)*vn)},nr=e=>{if(e>90||!U){Sn=Cn=0;return}if(Sn+=e,++Cn<60)return;let t=Sn/Cn;Sn=Cn=0,En?(t>En*.95&&(tr(1),er=45),En=0):er>0?er--:t>17.8&&vn>.8?(wn<3&&(Tn=Math.min(Tn*2,60)),En=t,tr(vn-.1),wn=0):t<17.1&&++wn>=Tn&&vn<1&&(tr(vn+.05),wn=0)},rr=performance.now(),ir=!1,ar=e=>{ir||(nr(e-rr),ln(x_((e-rr)/1e3,0,.1)),rr=e),requestAnimationFrame(ar)};requestAnimationFrame(ar);let or=new Uint8Array(4),sr=h.getContext();window.gra={bike:V,ptak:we,lec:H,przenies:(e,t)=>Se([e,t]),gl:h,scene:g,cam:_,col:O,houses:c,trees:te,tris:z,ms:Math.round(performance.now()-u),jakosc:u6,sun:v,nav:d,lista:f,stream:ie,wies:t,mapa:Ce,cel:e=>{let t=function(e,t,n){let r=bv(t);if(!r)return null;let i=/^\d+\s*[a-z]?$/.test(r)?`sledziejowice ${r.replace(/\s/g,``)}`:r;for(let t of[e=>bv(e.nazwa)===i,e=>bv(e.nazwa).startsWith(i),e=>bv(e.nazwa).includes(i)]){let r=e.filter(t);if(r.length)return r.sort((e,t)=>a(e.p,n)-a(t.p,n))[0]}return null}(f,e,[V.x,V.y]);return ye(t),t&&[t.nazwa,Math.round(xe())]},trasa:()=>fe,forest:oe,manual:(e=!0)=>{ir=e,rr=performance.now()},play:()=>xn.click(),view:e=>{ot=e,wt=!0},zegar:e=>{fn=e},input:e=>{gt=e},progress:be,address:as,skala:e=>(e&&tr(e),vn),post:mn,kroki:(e,t=1/60)=>{let n=performance.now();for(let n=0;n<e;n++)ln(t);return sr.readPixels(0,0,1,1,sr.RGBA,sr.UNSIGNED_BYTE,or),+((performance.now()-n)/e).toFixed(2)},postaw:(e,t,n,r=0)=>{V.reset(e,t,n*Math.PI/180),V.v=r,wt=!0},kamera:(e,t,n=60)=>{rn=!0,on=e&&t?{p:sn(...e),t:sn(...t),f:n}:null},bot:(e=18,t=1.2)=>n=>l0(fe,be().s,n,e,t)}})().catch(e=>{f6(`msg`).textContent=`Nie udało się uruchomić: ${e.message}`,console.error(e)});